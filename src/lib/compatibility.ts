import { requiredCategories } from "@/data/parts";
import type { BuildSelection, CompatibilityIssue } from "@/types";

export function checkCompatibility(selection: BuildSelection): CompatibilityIssue[] {
  const issues: CompatibilityIssue[] = [];
  const cpu = selection.CPU;
  const motherboard = selection.MOTHERBOARD;
  const memory = selection.MEMORY;
  const gpu = selection.GPU;
  const psu = selection.PSU;
  const cooler = selection.COOLER;
  const pcCase = selection.CASE;

  for (const category of requiredCategories) {
    if (!selection[category]) {
      issues.push({
        code: `missing-${category}`,
        title: "配置未完整",
        detail: `还没有选择 ${category} 类配件。`,
        severity: "info",
        category
      });
    }
  }

  if (cpu && motherboard && cpu.specs.socket !== motherboard.specs.socket) {
    issues.push({
      code: "socket-mismatch",
      title: "CPU 与主板接口不匹配",
      detail: `${cpu.shortName} 是 ${cpu.specs.socket}，${motherboard.shortName} 是 ${motherboard.specs.socket}。`,
      severity: "blocker",
      category: "MOTHERBOARD",
      suggestion: "更换同接口主板，或选择对应平台 CPU。"
    });
  }

  if (motherboard && memory && motherboard.specs.memoryType !== memory.specs.memoryType) {
    issues.push({
      code: "memory-mismatch",
      title: "内存代数不匹配",
      detail: `${motherboard.shortName} 支持 ${motherboard.specs.memoryType}，当前内存是 ${memory.specs.memoryType}。`,
      severity: "blocker",
      category: "MEMORY",
      suggestion: "选择与主板一致的 DDR4/DDR5 内存。"
    });
  }

  if (gpu && pcCase && gpu.specs.lengthMm && pcCase.specs.maxGpuLengthMm && gpu.specs.lengthMm > pcCase.specs.maxGpuLengthMm) {
    issues.push({
      code: "gpu-too-long",
      title: "显卡长度超出机箱限制",
      detail: `${gpu.shortName} 长度 ${gpu.specs.lengthMm}mm，机箱最多支持 ${pcCase.specs.maxGpuLengthMm}mm。`,
      severity: "blocker",
      category: "CASE",
      suggestion: "换更大机箱，或选择短卡版本。"
    });
  }

  if (cooler && pcCase && cooler.specs.coolerHeightMm && pcCase.specs.maxCoolerHeightMm && cooler.specs.coolerHeightMm > pcCase.specs.maxCoolerHeightMm) {
    issues.push({
      code: "cooler-too-high",
      title: "散热器高度超出机箱限制",
      detail: `${cooler.shortName} 高度 ${cooler.specs.coolerHeightMm}mm，机箱最多支持 ${pcCase.specs.maxCoolerHeightMm}mm。`,
      severity: "blocker",
      category: "COOLER",
      suggestion: "选择更矮的风冷，或改用水冷方案。"
    });
  }

  const estimatedPower = estimatePower(selection);
  if (psu && psu.specs.wattage && estimatedPower > psu.specs.wattage * 0.82) {
    issues.push({
      code: "psu-headroom",
      title: "电源余量偏低",
      detail: `整机峰值功耗预计 ${estimatedPower}W，建议电源长期负载不要超过额定功率 80%左右。`,
      severity: "warning",
      category: "PSU",
      suggestion: "升级到更高瓦数或 ATX 3.0 金牌电源。"
    });
  }

  if (motherboard && pcCase) {
    const order = ["ITX", "M-ATX", "ATX", "E-ATX"];
    const boardSize = order.indexOf(motherboard.specs.formFactor ?? "ATX");
    const caseSize = order.indexOf(pcCase.specs.formFactor ?? "ATX");
    if (boardSize > caseSize) {
      issues.push({
        code: "board-form-factor",
        title: "主板尺寸可能无法装入机箱",
        detail: `${motherboard.shortName} 是 ${motherboard.specs.formFactor}，机箱标称支持 ${pcCase.specs.formFactor}。`,
        severity: "blocker",
        category: "CASE",
        suggestion: "选择更大机箱或更小规格主板。"
      });
    }
  }

  if (issues.every((issue) => issue.severity !== "blocker" && issue.severity !== "warning") && requiredCategories.every((category) => selection[category])) {
    issues.push({
      code: "compatible",
      title: "兼容性通过",
      detail: "核心接口、尺寸、电源余量均未发现明显问题。",
      severity: "info"
    });
  }

  return issues;
}

export function estimatePower(selection: BuildSelection) {
  const base = 55;
  return Math.round(
    base +
      Object.entries(selection).reduce((sum, [category, part]) => {
        if (category === "PSU" || category === "MONITOR") {
          return sum;
        }
        const wattage = part?.specs.wattage ?? 0;
        return sum + wattage;
      }, 0)
  );
}
