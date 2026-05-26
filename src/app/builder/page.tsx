"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { AlertTriangle, CheckCircle2, ExternalLink, Gauge, PackageCheck, Share2, ShoppingCart, SlidersHorizontal, Zap } from "lucide-react";
import { categoryLabels, partsByCategory, requiredCategories } from "@/data/parts";
import { calculateTotal, yuan } from "@/lib/build";
import { checkCompatibility } from "@/lib/compatibility";
import { predictPerformance } from "@/lib/performance";
import { cn } from "@/lib/cn";
import type { BuildSelection, PartCategory } from "@/types";
import { Shell } from "@/components/Shell";
import { Metric } from "@/components/Metric";
import { ThreePcSceneShell } from "@/components/ThreePcSceneShell";

const categories: PartCategory[] = ["CPU", "GPU", "MOTHERBOARD", "MEMORY", "SSD", "PSU", "COOLER", "FAN", "CASE", "MONITOR"];

const initialSelection: BuildSelection = {
  CPU: partsByCategory("CPU")[1],
  GPU: partsByCategory("GPU")[0],
  MOTHERBOARD: partsByCategory("MOTHERBOARD")[0],
  MEMORY: partsByCategory("MEMORY")[0],
  SSD: partsByCategory("SSD")[0],
  PSU: partsByCategory("PSU")[0],
  COOLER: partsByCategory("COOLER")[0],
  CASE: partsByCategory("CASE")[0]
};

export default function BuilderPage() {
  const [activeCategory, setActiveCategory] = useState<PartCategory>("CPU");
  const [selection, setSelection] = useState<BuildSelection>(initialSelection);
  const issues = useMemo(() => checkCompatibility(selection), [selection]);
  const performance = useMemo(() => predictPerformance(selection), [selection]);
  const total = useMemo(() => calculateTotal(selection), [selection]);
  const blockers = issues.filter((issue) => issue.severity === "blocker").length;
  const warnings = issues.filter((issue) => issue.severity === "warning").length;
  const selectedPart = selection[activeCategory];

  function choose(category: PartCategory, id: string) {
    const part = partsByCategory(category).find((item) => item.id === id);
    setSelection((current) => ({ ...current, [category]: part }));
  }

  function clear(category: PartCategory) {
    setSelection((current) => {
      const next = { ...current };
      delete next[category];
      return next;
    });
  }

  return (
    <Shell>
      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_at_top,rgba(24,44,101,0.3),transparent_55%),radial-gradient(circle_at_80%_12%,rgba(88,28,135,0.22),transparent_32rem)]" />
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-blue-400">DIY Builder</p>
            <h1 className="bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-3xl font-extrabold tracking-tighter text-transparent md:text-5xl">像游戏配装一样组一台 PC</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400">选择配件后实时更新总价、兼容性、功耗、性能评分和 3D 机箱预览。</p>
          </div>
          <div className="grid grid-cols-3 gap-3 md:min-w-[420px]">
            <Metric label="总价" value={yuan.format(total)} tone="good" />
            <Metric label="警告" value={`${warnings}`} tone={warnings ? "warn" : "default"} />
            <Metric label="阻断" value={`${blockers}`} tone={blockers ? "warn" : "good"} />
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-[260px_1fr_360px]">
          <aside className="rounded-md border border-zinc-800/80 bg-zinc-900/40 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_24px_80px_rgba(0,0,0,0.38)] backdrop-blur-md">
            <div className="mb-3 flex items-center gap-2 px-2 text-sm font-bold text-zinc-300">
              <SlidersHorizontal size={16} className="text-blue-300" />
              配件清单
            </div>
            <div className="space-y-2">
              {categories.map((category) => {
                const part = selection[category];
                const required = requiredCategories.includes(category);
                return (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={cn(
                      "w-full rounded-md border px-3 py-3 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] transition duration-300 hover:-translate-y-0.5",
                      activeCategory === category ? "border-blue-500/55 bg-blue-500/10 shadow-[0_0_20px_rgba(59,130,246,0.16)]" : "border-zinc-800/60 bg-zinc-950/35 hover:border-blue-500/35 hover:bg-zinc-900/55"
                    )}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="text-sm font-black text-zinc-100">{categoryLabels[category]}</span>
                      {part ? <CheckCircle2 size={15} className="text-blue-300" /> : required ? <AlertTriangle size={15} className="text-danger" /> : null}
                    </span>
                    <span className="mt-1 block truncate text-xs text-zinc-500">{part ? part.shortName : required ? "必选" : "可选"}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          <section className="space-y-5">
            <div className="rounded-md border border-zinc-800/80 bg-zinc-900/40 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_24px_80px_rgba(0,0,0,0.38)] backdrop-blur-md">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs text-zinc-500">当前分类</p>
                  <h2 className="text-2xl font-black tracking-tight text-white">{categoryLabels[activeCategory]}</h2>
                </div>
                {selectedPart ? (
                  <button onClick={() => clear(activeCategory)} className="rounded-md border border-zinc-800/80 bg-zinc-950/35 px-3 py-2 text-sm text-zinc-400 transition hover:border-blue-500/40 hover:text-white">
                    移除
                  </button>
                ) : null}
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {partsByCategory(activeCategory).map((part) => (
                  <button
                    key={part.id}
                    onClick={() => choose(activeCategory, part.id)}
                    className={cn(
                      "rounded-md border p-4 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition duration-300 hover:-translate-y-1",
                      selectedPart?.id === part.id ? "border-blue-500/60 bg-blue-500/10 shadow-[0_0_24px_rgba(59,130,246,0.2)]" : "border-zinc-800/80 bg-zinc-950/35 hover:border-blue-500/40 hover:bg-zinc-900/55 hover:shadow-[0_0_22px_rgba(59,130,246,0.12)]"
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs text-zinc-500">{part.brand}</p>
                        <h3 className="mt-1 font-black text-white">{part.name}</h3>
                      </div>
                      <p className="rounded-md border border-blue-400/20 bg-blue-500/10 px-2 py-1 text-sm font-black text-blue-300">{part.score}</p>
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-zinc-500">
                      <span>热度 {part.popularity}</span>
                      <span>{part.specs.socket ?? part.specs.memoryType ?? part.specs.formFactor ?? part.specs.resolution ?? part.specs.efficiency ?? "DIY"}</span>
                      <span>{part.specs.wattage ? `${part.specs.wattage}W` : part.specs.lengthMm ? `${part.specs.lengthMm}mm` : "低功耗"}</span>
                      <span>{part.offers[0].merchant} 参考</span>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-xl font-black text-white">{yuan.format(part.price)}</p>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-300">
                        <ShoppingCart size={14} />
                        选入配置
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Panel title="兼容性检测" icon={<PackageCheck size={18} className="text-blue-300" />}>
                <div className="space-y-3">
                  {issues.map((issue) => (
                    <div key={issue.code} className={cn("rounded-md border p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]", issue.severity === "blocker" ? "border-danger/40 bg-danger/10" : issue.severity === "warning" ? "border-amber-300/40 bg-amber-300/10" : "border-zinc-800/80 bg-zinc-950/35")}>
                      <p className="font-bold">{issue.title}</p>
                      <p className="mt-1 text-sm leading-5 text-zinc-400">{issue.detail}</p>
                      {issue.suggestion ? <p className="mt-2 text-xs font-bold text-blue-300">{issue.suggestion}</p> : null}
                    </div>
                  ))}
                </div>
              </Panel>
              <Panel title="性能预测" icon={<Gauge size={18} className="text-blue-300" />}>
                <div className="grid grid-cols-2 gap-3">
                  <Metric label="2K FPS" value={`${performance.fps1440p}`} tone="good" />
                  <Metric label="4K FPS" value={`${performance.fps4k}`} />
                  <Metric label="游戏评分" value={`${performance.gamingScore}`} />
                  <Metric label="AI 评分" value={`${performance.aiScore}`} />
                  <Metric label="峰值功耗" value={`${performance.powerWatt}W`} />
                  <Metric label="温度估算" value={`${performance.temperature}°C`} />
                </div>
              </Panel>
            </div>
          </section>

          <aside className="space-y-5">
            <div className="relative overflow-hidden rounded-md border border-zinc-800/80 bg-zinc-900/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-md">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.22),transparent_58%),radial-gradient(ellipse_at_bottom,rgba(88,28,135,0.16),transparent_55%)]" />
              <ThreePcSceneShell compact />
            </div>
            <Panel title="中国价格聚合" icon={<Zap size={18} className="text-blue-300" />}>
              <div className="space-y-3">
                {Object.values(selection)
                  .filter(Boolean)
                  .slice(0, 6)
                  .map((part) => {
                    const best = part?.offers.slice().sort((a, b) => a.price - b.price)[0];
                    return part && best ? (
                      <a key={part.id} href={best.url} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-md border border-zinc-800/80 bg-zinc-950/35 px-3 py-3 transition duration-300 hover:border-blue-500/40 hover:bg-zinc-900/55">
                        <span>
                          <span className="block text-sm font-bold">{part.shortName}</span>
                          <span className="text-xs text-zinc-500">{best.merchant} · {best.couponNote}</span>
                        </span>
                        <span className="flex items-center gap-1 text-sm font-black text-blue-300">
                          {yuan.format(best.price)}
                          <ExternalLink size={13} />
                        </span>
                      </a>
                    ) : null;
                  })}
              </div>
            </Panel>
            <button className="flex w-full items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-3 font-black text-white shadow-[0_0_20px_rgba(59,130,246,0.3)] transition hover:bg-blue-500">
              <Share2 size={18} />
              分享当前配置
            </button>
          </aside>
        </div>
      </div>
    </Shell>
  );
}

function Panel({ title, icon, children }: { title: string; icon: ReactNode; children: ReactNode }) {
  return (
    <div className="rounded-md border border-zinc-800/80 bg-zinc-900/40 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_24px_80px_rgba(0,0,0,0.38)] backdrop-blur-md transition duration-300 hover:border-blue-500/40">
      <h3 className="mb-4 flex items-center gap-2 text-lg font-black text-white">
        {icon}
        {title}
      </h3>
      {children}
    </div>
  );
}
