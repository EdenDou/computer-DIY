"use client";

import { useState } from "react";
import Link from "next/link";
import { Github, LogIn, ShieldCheck, Smartphone } from "lucide-react";
import { Shell } from "@/components/Shell";

export default function LoginPage() {
  const [phone, setPhone] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <Shell>
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.85fr_1.15fr]">
        <section>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-neon">Account</p>
          <h1 className="text-3xl font-black tracking-normal md:text-5xl">登录后保存配置、收藏晒单、关注玩家</h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-white/58">
            MVP 先提供前端登录体验与 Auth.js/Clerk 接入位。生产环境建议使用手机号验证码 + 微信生态 + GitHub 三种入口。
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {["收藏配置", "价格提醒", "社区互动"].map((item) => (
              <div key={item} className="rounded-md border border-line bg-panel p-4">
                <ShieldCheck className="mb-3 text-neon" />
                <p className="font-bold">{item}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-md border border-line bg-panel p-5 shadow-panel">
          {loggedIn ? (
            <div className="py-10 text-center">
              <ShieldCheck className="mx-auto text-neon" size={46} />
              <h2 className="mt-4 text-2xl font-black">已进入演示账号</h2>
              <p className="mt-2 text-sm text-white/55">手机号：{phone || "13800000000"}</p>
              <Link href="/builder" className="mt-6 inline-flex rounded-md bg-neon px-5 py-3 font-black text-carbon transition hover:bg-volt">
                去保存第一套配置
              </Link>
            </div>
          ) : (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setLoggedIn(true);
              }}
            >
              <h2 className="text-2xl font-black">手机号快捷登录</h2>
              <p className="mt-2 text-sm text-white/50">当前为本地演示，不会发送短信。</p>
              <label className="mt-6 block rounded-md border border-line bg-carbon px-3 py-3">
                <span className="mb-2 flex items-center gap-2 text-xs text-white/45">
                  <Smartphone size={15} />
                  中国大陆手机号
                </span>
                <input
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="138 0000 0000"
                  className="w-full bg-transparent text-lg font-bold text-white outline-none"
                />
              </label>
              <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-md bg-neon px-4 py-3 font-black text-carbon transition hover:bg-volt">
                <LogIn size={18} />
                登录演示账号
              </button>
              <button type="button" className="mt-3 flex w-full items-center justify-center gap-2 rounded-md border border-line px-4 py-3 font-bold text-white/75 transition hover:bg-white/[0.08]">
                <Github size={18} />
                GitHub 登录接入位
              </button>
            </form>
          )}
        </section>
      </div>
    </Shell>
  );
}
