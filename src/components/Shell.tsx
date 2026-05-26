import Link from "next/link";
import type { ReactNode } from "react";
import { Bot, Cpu, LogIn, MonitorUp, Share2, Sparkles } from "lucide-react";

const nav = [
  { href: "/builder", label: "DIY Builder", icon: Cpu },
  { href: "/ai", label: "AI 推荐", icon: Bot },
  { href: "/share", label: "社区分享", icon: Share2 }
];

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/72 shadow-[0_1px_0_rgba(255,255,255,0.03)] backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-md border border-blue-400/35 bg-blue-500/10 text-blue-300 shadow-[0_0_20px_rgba(59,130,246,0.24)]">
              <MonitorUp size={20} />
            </span>
            <span className="leading-tight">
              <span className="block text-base font-black tracking-tight text-white">CoreCN</span>
              <span className="block text-xs text-zinc-500">AI PC Builder China</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-zinc-400 transition hover:bg-white/[0.06] hover:text-white">
                <item.icon size={16} />
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/ai" className="hidden items-center gap-2 rounded-md bg-blue-600 px-3 py-2 text-sm font-bold text-white shadow-[0_0_20px_rgba(59,130,246,0.3)] transition hover:bg-blue-500 sm:flex">
              <Sparkles size={16} />
              一键装机
            </Link>
            <Link href="/login" className="flex h-10 w-10 items-center justify-center rounded-md border border-zinc-800/80 bg-zinc-900/45 text-zinc-400 transition hover:border-blue-500/40 hover:text-white" aria-label="登录">
              <LogIn size={18} />
            </Link>
          </div>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
