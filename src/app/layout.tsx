import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "CoreCN | AI 智能装机平台",
  description: "面向中国大陆 DIY 玩家和小白用户的 AI 驱动 PC 装机平台。",
  keywords: ["装机", "DIY电脑", "电脑配置", "显卡", "AI装机", "中国 PCPartPicker"],
  openGraph: {
    title: "CoreCN | AI 智能装机平台",
    description: "中国版 BuildCores + PCPartPicker + AI 智能装机顾问",
    type: "website",
    locale: "zh_CN"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07080d"
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
