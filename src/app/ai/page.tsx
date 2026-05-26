"use client";

import { Suspense, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Bot, BrainCircuit, CheckCircle2, Cpu, Gamepad2, Palette, Send, Sparkles } from "lucide-react";
import { categoryLabels } from "@/data/parts";
import { calculateTotal, yuan } from "@/lib/build";
import { recommendBuild } from "@/lib/recommender";
import type { Part, PartCategory, RecommendationInput } from "@/types";
import { Shell } from "@/components/Shell";
import { Metric } from "@/components/Metric";
import { ThreePcSceneShell } from "@/components/ThreePcSceneShell";

export default function AiPage() {
  return (
    <Suspense fallback={<Shell><div className="mx-auto max-w-7xl px-4 py-16 text-white/60 sm:px-6">正在加载 AI 装机助手...</div></Shell>}>
      <AiAdvisor />
    </Suspense>
  );
}

function AiAdvisor() {
  const params = useSearchParams();
  const [input, setInput] = useState<RecommendationInput>({
    prompt: params.get("useCase") ? `我想要${params.get("useCase")}，预算 ${params.get("budget") ?? 8000}` : "我预算8000，要打黑神话悟空，2K，要白色海景房",
    budget: Number(params.get("budget") ?? 8000),
    useCase: params.get("useCase") ?? "游戏",
    resolution: "2K",
    aesthetic: "白色海景房"
  });
  const [submitted, setSubmitted] = useState(input);
  const result = useMemo(() => recommendBuild(submitted), [submitted]);
  const selectedParts = useMemo(
    () => Object.entries(result.selection).filter(([, part]) => Boolean(part)) as Array<[PartCategory, Part]>,
    [result.selection]
  );
  const total = useMemo(() => calculateTotal(result.selection), [result.selection]);

  return (
    <Shell>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-neon">AI Advisor</p>
            <h1 className="text-3xl font-black tracking-normal md:text-5xl">AI 智能装机顾问</h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/58">
              直接用自然语言描述预算、游戏、用途、分辨率和颜值偏好。当前 MVP 使用可解释规则引擎，保留 OpenAI/DeepSeek/Claude 接入位。
            </p>
            <form
              className="mt-6 rounded-md border border-line bg-panel p-4"
              onSubmit={(event) => {
                event.preventDefault();
                setSubmitted(input);
              }}
            >
              <label className="text-sm font-bold text-white/70" htmlFor="prompt">
                你想怎么装？
              </label>
              <textarea
                id="prompt"
                value={input.prompt}
                onChange={(event) => setInput((current) => ({ ...current, prompt: event.target.value }))}
                rows={5}
                className="mt-2 w-full resize-none rounded-md border border-line bg-carbon p-3 text-sm leading-6 text-white outline-none transition focus:border-neon/60"
              />
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <Field icon={<Cpu size={16} />} label="预算">
                  <input
                    value={input.budget}
                    onChange={(event) => setInput((current) => ({ ...current, budget: Number(event.target.value) }))}
                    type="number"
                    min={3000}
                    step={500}
                    className="w-full bg-transparent text-sm font-bold text-white outline-none"
                  />
                </Field>
                <Field icon={<Gamepad2 size={16} />} label="用途">
                  <select value={input.useCase} onChange={(event) => setInput((current) => ({ ...current, useCase: event.target.value }))} className="w-full bg-transparent text-sm font-bold text-white outline-none">
                    <option className="bg-carbon">游戏</option>
                    <option className="bg-carbon">AI训练</option>
                    <option className="bg-carbon">视频剪辑</option>
                    <option className="bg-carbon">学生党</option>
                  </select>
                </Field>
                <Field icon={<BrainCircuit size={16} />} label="分辨率">
                  <select value={input.resolution} onChange={(event) => setInput((current) => ({ ...current, resolution: event.target.value }))} className="w-full bg-transparent text-sm font-bold text-white outline-none">
                    <option className="bg-carbon">1080P</option>
                    <option className="bg-carbon">2K</option>
                    <option className="bg-carbon">4K</option>
                  </select>
                </Field>
                <Field icon={<Palette size={16} />} label="颜值">
                  <select value={input.aesthetic} onChange={(event) => setInput((current) => ({ ...current, aesthetic: event.target.value }))} className="w-full bg-transparent text-sm font-bold text-white outline-none">
                    <option className="bg-carbon">白色海景房</option>
                    <option className="bg-carbon">黑色低调</option>
                    <option className="bg-carbon">RGB 拉满</option>
                    <option className="bg-carbon">静音实用</option>
                  </select>
                </Field>
              </div>
              <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-md bg-neon px-4 py-3 font-black text-carbon transition hover:bg-volt">
                <Send size={18} />
                生成配置
              </button>
            </form>
          </div>
          <div className="rounded-md border border-line bg-panel">
            <ThreePcSceneShell />
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <section className="rounded-md border border-line bg-panel p-5">
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-neon">Result</p>
                <h2 className="mt-1 text-2xl font-black">{result.title}</h2>
                <p className="mt-2 text-sm leading-6 text-white/55">{result.summary}</p>
              </div>
              <Link href="/builder" className="inline-flex items-center justify-center gap-2 rounded-md border border-neon/35 px-4 py-2 text-sm font-bold text-neon transition hover:bg-neon/10">
                <Sparkles size={16} />
                进入 Builder 微调
              </Link>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {selectedParts.map(([category, part]) => (
                <div key={category} className="rounded-md border border-line bg-white/[0.04] p-4">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <p className="text-xs text-white/42">{categoryLabels[category]}</p>
                    <CheckCircle2 size={16} className="text-neon" />
                  </div>
                  <h3 className="font-black">{part.name}</h3>
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span className="text-white/45">{part.brand}</span>
                    <span className="font-black text-neon">{yuan.format(part.price)}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-md border border-line bg-carbon/55">
              <div className="flex flex-col gap-2 border-b border-line px-4 py-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-neon">Summary</p>
                  <h3 className="mt-1 text-xl font-black">配置总表</h3>
                </div>
                <p className="text-sm text-white/55">已选 {selectedParts.length} 件配件</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-left text-sm">
                  <thead className="text-xs text-white/42">
                    <tr className="border-b border-line">
                      <th className="px-4 py-3 font-bold">类别</th>
                      <th className="px-4 py-3 font-bold">配件</th>
                      <th className="px-4 py-3 text-right font-bold">人民币价格</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedParts.map(([category, part]) => (
                      <tr key={part.id} className="border-b border-line/70 last:border-b-0">
                        <td className="px-4 py-3 text-white/55">{categoryLabels[category]}</td>
                        <td className="px-4 py-3 font-bold text-white">{part.name}</td>
                        <td className="px-4 py-3 text-right font-black text-neon">{yuan.format(part.price)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-line px-4 py-4">
                <span className="text-sm font-bold text-white/60">总价格</span>
                <span className="text-2xl font-black text-neon">{yuan.format(total)}</span>
              </div>
            </div>
          </section>

          <aside className="space-y-5">
            <div className="rounded-md border border-line bg-panel p-5">
              <h3 className="mb-4 flex items-center gap-2 text-lg font-black">
                <Bot size={18} className="text-neon" />
                AI 解释
              </h3>
              <div className="space-y-3">
                {result.reasons.map((reason) => (
                  <p key={reason} className="rounded-md border border-line bg-white/[0.04] p-3 text-sm leading-6 text-white/62">{reason}</p>
                ))}
              </div>
            </div>
            <div className="rounded-md border border-line bg-panel p-5">
              <h3 className="mb-4 text-lg font-black">性能预测</h3>
              <div className="grid grid-cols-2 gap-3">
                <Metric label="2K FPS" value={`${result.performance.fps1440p}`} tone="good" />
                <Metric label="4K FPS" value={`${result.performance.fps4k}`} />
                <Metric label="AI 评分" value={`${result.performance.aiScore}`} />
                <Metric label="剪辑评分" value={`${result.performance.creatorScore}`} />
                <Metric label="功耗" value={`${result.performance.powerWatt}W`} />
                <Metric label="噪音" value={`${result.performance.noiseDb}dB`} />
              </div>
            </div>
            <div className="rounded-md border border-line bg-panel p-5">
              <h3 className="mb-4 text-lg font-black">兼容状态</h3>
              <div className="space-y-3">
                {result.warnings.map((issue) => (
                  <div key={issue.code} className="rounded-md border border-line bg-white/[0.04] p-3">
                    <p className="font-bold">{issue.title}</p>
                    <p className="mt-1 text-sm text-white/55">{issue.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </Shell>
  );
}

function Field({ label, icon, children }: { label: string; icon: ReactNode; children: ReactNode }) {
  return (
    <label className="rounded-md border border-line bg-white/[0.04] px-3 py-2">
      <span className="mb-1 flex items-center gap-2 text-xs text-white/45">
        {icon}
        {label}
      </span>
      {children}
    </label>
  );
}
