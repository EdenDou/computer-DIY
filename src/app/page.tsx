"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bot,
  ChevronRight,
  Cpu,
  Flame,
  Gamepad2,
  LineChart,
  MessageSquareText,
  PackageSearch,
  Share2,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  Zap
} from "lucide-react";

import { Metric } from "@/components/Metric";
import { Section } from "@/components/Section";
import { Shell } from "@/components/Shell";
import { ThreePcSceneShell } from "@/components/ThreePcSceneShell";
import { categoryLabels, parts } from "@/data/parts";
import { yuan } from "@/lib/build";
import { recommendBuild } from "@/lib/recommender";

const presets = [
  { title: "游戏主机", desc: "2K 高刷，黑神话悟空 / CS2 / 永劫无间", budget: 8500, icon: Gamepad2, tone: "text-neon" },
  { title: "AI 深度学习", desc: "CUDA、显存、本地模型与 Stable Diffusion", budget: 14500, icon: Bot, tone: "text-cyber" },
  { title: "视频剪辑", desc: "多核 CPU、NVMe、高速内存与稳定散热", budget: 10000, icon: LineChart, tone: "text-volt" },
  { title: "学生党预算", desc: "够用、耐用、性价比优先", budget: 5500, icon: Flame, tone: "text-danger" },
  { title: "电竞高性能", desc: "低延迟、高帧率、可升级平台", budget: 12000, icon: Trophy, tone: "text-neon" }
];

const rankingCategories = ["CPU", "GPU", "CASE", "COOLER"] as const;

const rankings = rankingCategories.map((category) => ({
  category,
  title: categoryLabels[category],
  items: parts
    .filter((part) => part.category === category)
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 3)
}));

const aiPreview = recommendBuild({
  prompt: "我预算 8000，要打黑神话悟空，2K，高颜值",
  budget: 8000,
  useCase: "游戏",
  resolution: "2K",
  aesthetic: "白色海景房"
});

const communityCards = [
  { title: "晒单广场", desc: "查看真实装机成品、灯效和桌面布局。", icon: Share2 },
  { title: "配置分享", desc: "把 Builder 清单生成可传播的装机卡片。", icon: PackageSearch },
  { title: "跑分记录", desc: "沉淀 3DMark、游戏帧率和温度噪音数据。", icon: Zap },
  { title: "桌搭入口", desc: "围绕显示器、外设、收纳和灯光继续扩展。", icon: Users }
];

export default function HomePage() {
  return (
    <Shell>
      <div className="relative min-h-screen overflow-hidden bg-zinc-950 text-zinc-100 [&_section>div>div>div>p:first-child]:text-blue-400 [&_section>div>div>p]:text-zinc-400">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(24,44,101,0.3),transparent_50%),radial-gradient(circle_at_78%_12%,rgba(88,28,135,0.22),transparent_34rem),linear-gradient(180deg,rgba(9,9,11,0)_0%,#09090b_46%,#09090b_100%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:72px_72px] opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
        <div className="relative z-10">
          <Hero />
          <Section eyebrow="Presets" title="热门配置" description="从典型预算和用途切入，先给用户一个能落地的方向，再进入 Builder 微调。">
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-5">
              {presets.map((preset) => (
                <Link
                  key={preset.title}
                  href={`/ai?budget=${preset.budget}&useCase=${encodeURIComponent(preset.title)}`}
                  className="group rounded-md border border-zinc-800/80 bg-zinc-900/40 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_18px_60px_rgba(0,0,0,0.35)] backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-zinc-900/55 hover:shadow-[0_0_28px_rgba(59,130,246,0.14),0_24px_80px_rgba(0,0,0,0.45)]"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-md border border-zinc-700/70 bg-zinc-950/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                      <preset.icon className={`${preset.tone} drop-shadow-[0_0_10px_rgba(59,130,246,0.35)]`} size={20} />
                    </span>
                    <span className="text-xs font-black text-blue-300">{yuan.format(preset.budget)}</span>
                  </div>
                  <h3 className="text-lg font-black text-white">{preset.title}</h3>
                  <p className="mt-2 min-h-12 text-sm leading-6 text-zinc-400">{preset.desc}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-blue-300">
                    生成方案
                    <ChevronRight size={15} className="transition group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </Section>

          <Section eyebrow="AI Advisor" title="AI 装机助手" description="把自然语言需求转换为完整配置、价格、兼容解释和性能预测。">
            <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="rounded-md border border-zinc-800/80 bg-zinc-900/40 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_18px_60px_rgba(0,0,0,0.35)] backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-[0_0_28px_rgba(59,130,246,0.14),0_24px_80px_rgba(0,0,0,0.45)]">
                <div className="mb-4 flex items-center gap-2 text-sm font-bold text-zinc-300">
                  <MessageSquareText size={17} className="text-blue-300 drop-shadow-[0_0_10px_rgba(59,130,246,0.45)]" />
                  输入示例
                </div>
                <p className="rounded-md border border-blue-500/25 bg-blue-500/10 p-4 text-sm leading-7 text-zinc-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                  我预算 8000，要打黑神话悟空，2K，高颜值，最好是白色海景房，不想踩兼容坑。
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3 [&>div]:border-zinc-800/80 [&>div]:bg-zinc-950/35 [&>div]:backdrop-blur-md [&>div>p:first-child]:text-zinc-500 [&>div>p:last-child]:text-blue-100">
                  <Metric label="预算" value="¥8,000" tone="good" />
                  <Metric label="用途" value="2K 游戏" />
                  <Metric label="偏好" value="白色海景房" />
                  <Metric label="入口" value="AI 推荐" />
                </div>
                <Link href="/ai" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-3 font-black text-white shadow-[0_0_20px_rgba(59,130,246,0.3)] transition duration-300 hover:bg-blue-500 hover:shadow-[0_0_28px_rgba(59,130,246,0.42)]">
                  <Sparkles size={18} />
                  打开 AI 装机助手
                </Link>
              </div>

              <div className="rounded-md border border-zinc-800/80 bg-zinc-900/40 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_18px_60px_rgba(0,0,0,0.35)] backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-[0_0_28px_rgba(59,130,246,0.14),0_24px_80px_rgba(0,0,0,0.45)]">
                <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-400">Result Preview</p>
                    <h3 className="mt-1 text-2xl font-black tracking-tight text-white">{aiPreview.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">{aiPreview.summary}</p>
                  </div>
                  <Link href="/builder" className="inline-flex items-center justify-center gap-2 rounded-md border border-blue-500/35 bg-blue-500/10 px-4 py-2 text-sm font-bold text-blue-200 transition duration-300 hover:border-blue-400/60 hover:bg-blue-500/15 hover:text-white">
                    进入 Builder
                    <ChevronRight size={15} />
                  </Link>
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  {Object.entries(aiPreview.selection)
                    .filter(([, part]) => Boolean(part))
                    .slice(0, 6)
                    .map(([category, part]) => (
                      <div key={category} className="rounded-md border border-zinc-800/80 bg-zinc-950/35 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-sm transition duration-300 hover:border-blue-500/35 hover:bg-zinc-900/50">
                        <p className="text-xs text-zinc-500">{categoryLabels[category as keyof typeof categoryLabels]}</p>
                        <div className="mt-2 flex items-center justify-between gap-3">
                          <span className="truncate text-sm font-black text-white">{part?.shortName}</span>
                          <span className="text-sm font-black text-blue-300">{part ? yuan.format(part.price) : "-"}</span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </Section>

          <Section eyebrow="Ranking" title="热门硬件榜单" description="先覆盖用户最关心的 CPU、GPU、机箱和散热器，后续可接入真实价格与热度数据。">
            <div className="grid gap-4 lg:grid-cols-4">
              {rankings.map((group) => (
                <div key={group.category} className="rounded-md border border-zinc-800/80 bg-zinc-900/40 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_18px_60px_rgba(0,0,0,0.35)] backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-[0_0_28px_rgba(59,130,246,0.14),0_24px_80px_rgba(0,0,0,0.45)]">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-lg font-black text-white">{group.title}</h3>
                    <span className="rounded-md border border-zinc-700/70 bg-zinc-950/55 px-2 py-1 text-xs font-bold text-zinc-400">{group.category}</span>
                  </div>
                  <div className="space-y-3">
                    {group.items.map((part, index) => (
                      <div key={part.id} className="flex items-center gap-3 rounded-md border border-zinc-800/80 bg-zinc-950/35 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition duration-300 hover:border-blue-500/35 hover:bg-zinc-900/50">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-blue-400/20 bg-blue-500/10 text-sm font-black text-blue-300 shadow-[0_0_16px_rgba(59,130,246,0.14)]">{index + 1}</span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-black text-white">{part.shortName}</span>
                          <span className="text-xs text-zinc-500">{part.brand} · 热度 {part.popularity}</span>
                        </span>
                        <span className="text-sm font-black text-zinc-100">{yuan.format(part.price)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section eyebrow="Community" title="用户社区" description="把配置单从工具结果变成可讨论、可收藏、可复用的社区内容。">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {communityCards.map((card) => (
                <Link key={card.title} href="/share" className="group rounded-md border border-zinc-800/80 bg-zinc-900/40 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_18px_60px_rgba(0,0,0,0.35)] backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-zinc-900/55 hover:shadow-[0_0_28px_rgba(59,130,246,0.14),0_24px_80px_rgba(0,0,0,0.45)]">
                  <span className="flex h-10 w-10 items-center justify-center rounded-md border border-zinc-700/70 bg-zinc-950/55 text-blue-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_0_16px_rgba(59,130,246,0.14)]">
                    <card.icon size={22} />
                  </span>
                  <h3 className="mt-4 text-lg font-black text-white">{card.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">{card.desc}</p>
                </Link>
              ))}
            </div>
          </Section>
        </div>
      </div>
    </Shell>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-zinc-950">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(24,44,101,0.3),transparent_50%),radial-gradient(ellipse_at_60%_35%,rgba(37,99,235,0.18),transparent_38rem),radial-gradient(ellipse_at_90%_10%,rgba(88,28,135,0.22),transparent_32rem)]" />
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-8 px-4 pb-12 pt-10 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="relative z-10 flex flex-col justify-center lg:col-span-7">
          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="mb-5 inline-flex items-center gap-2 rounded-md border border-blue-400/25 bg-blue-500/10 px-3 py-1 text-sm font-medium text-blue-200 shadow-[0_0_20px_rgba(59,130,246,0.18)] backdrop-blur-md">
              <Sparkles className="h-4 w-4 text-blue-300" />
              <span>AI 驱动的中国 DIY 装机平台</span>
            </div>
            <h1 className="max-w-4xl bg-gradient-to-br from-white via-zinc-200 to-blue-200 bg-clip-text text-4xl font-extrabold tracking-tighter text-transparent sm:text-5xl md:text-6xl">
              让电脑组装从经验活
              <span className="block bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">变成可解释的配置系统</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
              面向国内 DIY 玩家和小白用户，整合配件库、价格参考、兼容检测、性能预测与 AI 推荐，让每一张配置单都能说明为什么这样选。
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href="/builder" className="inline-flex items-center justify-center gap-2 rounded-md bg-blue-600 px-6 py-3 text-base font-black text-white shadow-[0_0_20px_rgba(59,130,246,0.3)] transition duration-300 hover:bg-blue-500 hover:shadow-[0_0_28px_rgba(59,130,246,0.42)]">
                <Cpu size={19} />
                开始装机
              </Link>
              <Link href="/ai" className="inline-flex items-center justify-center gap-2 rounded-md border border-zinc-700/80 bg-zinc-900/55 px-6 py-3 text-base font-black text-zinc-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-md transition duration-300 hover:border-blue-500/40 hover:bg-zinc-900/80 hover:text-white hover:shadow-[0_0_20px_rgba(59,130,246,0.16)]">
                <Bot size={19} />
                AI 装机助手
              </Link>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.6 }} className="mt-12 grid grid-cols-3 gap-4 border-t border-zinc-800/80 pt-8 [&>div]:border-zinc-800/80 [&>div]:bg-zinc-900/40 [&>div]:shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_18px_60px_rgba(0,0,0,0.35)] [&>div]:backdrop-blur-md [&>div>p:first-child]:text-zinc-500 [&>div>p:last-child]:text-blue-100">
            <Metric value="99.9%" label="兼容性目标" tone="good" />
            <Metric value="1.2M+" label="硬件数据愿景" />
            <Metric value="50k+" label="配置分享目标" />
          </motion.div>
        </div>

        <div className="relative z-10 lg:col-span-5">
          <div className="absolute -inset-8 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.35),transparent_58%),radial-gradient(ellipse_at_bottom,rgba(109,40,217,0.22),transparent_55%)] blur-3xl" />
          <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.2 }}>
            <div className="absolute inset-x-8 bottom-6 h-32 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.26),transparent_62%)] blur-3xl" />
            <ThreePcSceneShell />
          </motion.div>
          <div className="pointer-events-none absolute bottom-4 left-4 right-4 grid grid-cols-2 gap-2 sm:bottom-6 sm:left-6 sm:right-6 sm:gap-3">
            <div className="rounded-md border border-zinc-800/80 bg-zinc-950/70 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_18px_48px_rgba(0,0,0,0.52),0_0_24px_rgba(59,130,246,0.12)] backdrop-blur-xl sm:p-4">
              <div className="flex items-center gap-2 text-[11px] font-bold text-zinc-400 sm:text-xs">
                <ShieldCheck size={14} className="text-blue-300" />
                兼容检测
              </div>
              <p className="mt-1 text-base font-black tracking-tight text-white sm:text-2xl">实时联动</p>
            </div>
            <div className="rounded-md border border-zinc-800/80 bg-zinc-950/70 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_18px_48px_rgba(0,0,0,0.52),0_0_24px_rgba(59,130,246,0.12)] backdrop-blur-xl sm:p-4">
              <div className="flex items-center gap-2 text-[11px] font-bold text-zinc-400 sm:text-xs">
                <PackageSearch size={14} className="text-indigo-300" />
                价格聚合
              </div>
              <p className="mt-1 text-base font-black tracking-tight text-white sm:text-2xl">多平台参考</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
