import { parts } from "@/data/parts";
import { calculateTotal } from "@/lib/build";
import { checkCompatibility } from "@/lib/compatibility";
import { predictPerformance } from "@/lib/performance";
import type { BuildSelection, Part, PartCategory, RecommendationInput, RecommendationResult } from "@/types";

const pick = (category: PartCategory, filter: (part: Part) => boolean) =>
  parts
    .filter((part) => part.category === category)
    .filter(filter)
    .sort((a, b) => b.score - a.score)[0];

const pickBestUnder = (category: PartCategory, budget: number, prefer?: (part: Part) => number) =>
  parts
    .filter((part) => part.category === category && part.price <= budget)
    .sort((a, b) => (prefer?.(b) ?? b.score) - (prefer?.(a) ?? a.score))[0] ??
  parts.filter((part) => part.category === category).sort((a, b) => a.price - b.price)[0];

export function recommendBuild(input: RecommendationInput): RecommendationResult {
  const prompt = input.prompt.toLowerCase();
  const isAi = /ai|训练|stable|diffusion|深度学习|4090|显存/.test(prompt + input.useCase);
  const is4k = /4k|超清|2160/.test(prompt + input.resolution);
  const wantsWhite = /白|海景房|颜值|纯白/.test(prompt + input.aesthetic);
  const isBudget = input.budget > 0 && input.budget <= 6500;
  const isCreator = /剪辑|视频|blender|渲染|生产力/.test(prompt + input.useCase);

  const selection: BuildSelection = {};
  selection.GPU = is4k || isAi ? pick("GPU", (part) => part.id === "gpu-4080s") : isBudget ? pick("GPU", (part) => part.id === "gpu-4060ti") : pick("GPU", (part) => part.id === "gpu-4070s");
  selection.CPU = isCreator ? pick("CPU", (part) => part.id === "cpu-14700kf") : isBudget ? pick("CPU", (part) => part.id === "cpu-7500f") : pick("CPU", (part) => part.id === "cpu-7800x3d");
  selection.MOTHERBOARD = selection.CPU?.specs.socket === "LGA1700" ? pick("MOTHERBOARD", (part) => part.id === "mb-z790") : pick("MOTHERBOARD", (part) => part.id === "mb-b650m");
  selection.MEMORY = pick("MEMORY", (part) => part.id === "mem-ddr5-32");
  selection.SSD = pick("SSD", () => true);
  selection.PSU = (selection.GPU?.specs.recommendedPsu ?? 650) >= 850 ? pick("PSU", (part) => part.id === "psu-850") : pickBestUnder("PSU", 700);
  selection.COOLER = isCreator || !isBudget ? pick("COOLER", (part) => part.id === "cooler-aio360") : pick("COOLER", (part) => part.id === "cooler-pa120");
  const compactCase = pick("CASE", (part) => part.id === "case-compact");
  const gpuNeedsLargerCase = (selection.GPU?.specs.lengthMm ?? 0) > (compactCase?.specs.maxGpuLengthMm ?? 0);
  selection.CASE = wantsWhite || gpuNeedsLargerCase ? pick("CASE", (part) => part.id === "case-seaview") : compactCase;
  selection.FAN = wantsWhite || !isBudget ? pick("FAN", () => true) : undefined;
  selection.MONITOR = is4k ? undefined : pick("MONITOR", () => true);

  trimToBudget(selection, input.budget);

  const performance = predictPerformance(selection);
  const warnings = checkCompatibility(selection).filter((issue) => issue.severity !== "info" || issue.code === "compatible");
  const total = calculateTotal(selection);
  if (input.budget > 0 && total > input.budget) {
    warnings.unshift({
      code: "budget-exceeded",
      title: "预算不足以覆盖完整主机",
      detail: `在当前可选配件中，已压缩到 ${total} 元，仍超过 ${input.budget} 元预算。`,
      severity: "warning",
      suggestion: "提高预算，或补充更低价的显卡、主板与存储配件后重新生成。"
    });
  }
  const title = isAi ? "AI 创作与训练主机" : is4k ? "4K 高画质游戏主机" : isBudget ? "学生党高性价比主机" : "2K 电竞性能主机";

  return {
    title,
    summary: `按 ${input.budget ? `${input.budget} 元` : "开放预算"}、${input.resolution || "2K"}、${input.useCase || "游戏/日常"} 生成，当前估算总价 ${total} 元。`,
    selection,
    performance,
    reasons: [
      "优先保证 CPU/主板/内存平台一致，减少小白踩坑。",
      isAi ? "AI 场景优先显存和 CUDA 生态，兼顾 Stable Diffusion 与本地模型实验。" : "游戏场景优先显卡和高帧率表现。",
      wantsWhite ? "已偏向白色海景房、ARGB 与桌搭颜值。" : "已偏向散热、稳定性和性价比。"
    ],
    warnings
  };
}

function trimToBudget(selection: BuildSelection, budget: number) {
  if (!budget || calculateTotal(selection) <= budget) {
    return;
  }

  if (calculateTotal(selection) > budget) {
    delete selection.MONITOR;
  }
  if (calculateTotal(selection) > budget) {
    delete selection.FAN;
  }
  if (calculateTotal(selection) > budget && selection.CASE?.id === "case-compact") {
    selection.CASE = pick("CASE", (part) => part.id === "case-seaview");
  }
  if (calculateTotal(selection) > budget) {
    selection.COOLER = pick("COOLER", (part) => part.id === "cooler-pa120");
  }
  if (calculateTotal(selection) > budget && selection.GPU?.id === "gpu-4080s") {
    selection.GPU = pick("GPU", (part) => part.id === "gpu-4070s");
  }
  if (calculateTotal(selection) > budget && selection.GPU?.id === "gpu-4070s") {
    selection.GPU = pick("GPU", (part) => part.id === "gpu-4060ti");
  }
  if ((selection.GPU?.specs.recommendedPsu ?? 650) < 850) {
    selection.PSU = pickBestUnder("PSU", 700);
  }
  if (calculateTotal(selection) > budget && selection.CPU?.id !== "cpu-7500f") {
    selection.CPU = pick("CPU", (part) => part.id === "cpu-7500f");
    selection.MOTHERBOARD = pick("MOTHERBOARD", (part) => part.id === "mb-b650m");
  }
}
