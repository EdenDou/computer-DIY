import { Heart, MessageCircle, Share2, Star, Trophy } from "lucide-react";
import { Shell } from "@/components/Shell";
import { Section } from "@/components/Section";
import { yuan } from "@/lib/build";

const posts = [
  {
    title: "白色海景房 2K 电竞主机",
    author: "广州装机玩家 Luna",
    price: 8799,
    score: "Time Spy 19840",
    tags: ["RTX 4070S", "7800X3D", "ARGB"],
    likes: 382,
    comments: 47
  },
  {
    title: "宿舍静音小钢炮",
    author: "上海大学生 Jason",
    price: 5599,
    score: "CS2 280 FPS",
    tags: ["R5 7500F", "M-ATX", "静音"],
    likes: 221,
    comments: 31
  },
  {
    title: "Stable Diffusion 创作站",
    author: "AI 设计师 Echo",
    price: 14999,
    score: "SDXL 9.8 it/s",
    tags: ["RTX 4080S", "64GB", "AI"],
    likes: 516,
    comments: 68
  }
];

export default function SharePage() {
  return (
    <Shell>
      <Section eyebrow="Community" title="配置分享社区" description="MVP 阶段先完成公开配置流，后续接入上传实拍图、评论、点赞、收藏、关注和桌搭标签。">
        <div className="mb-6 grid gap-3 sm:grid-cols-4">
          <Stat label="公开配置" value="1,248" />
          <Stat label="今日晒单" value="86" />
          <Stat label="收藏动作" value="9,402" />
          <Stat label="热门标签" value="白色海景房" />
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {posts.map((post, index) => (
            <article key={post.title} className="rounded-md border border-line bg-panel p-4">
              <div className="mb-4 flex h-52 items-center justify-center rounded-md border border-line bg-[linear-gradient(135deg,rgba(54,242,180,0.15),rgba(255,77,109,0.13),rgba(69,167,255,0.12))]">
                <Trophy className="text-neon" size={42 + index * 8} />
              </div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-black">{post.title}</h2>
                  <p className="mt-1 text-sm text-white/45">{post.author}</p>
                </div>
                <p className="rounded-md bg-neon/10 px-2 py-1 text-sm font-black text-neon">{yuan.format(post.price)}</p>
              </div>
              <p className="mt-4 rounded-md border border-line bg-white/[0.04] p-3 text-sm font-bold text-white/70">{post.score}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="rounded-md border border-line px-2 py-1 text-xs text-white/58">{tag}</span>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-sm text-white/48">
                <span className="inline-flex items-center gap-1"><Heart size={15} /> {post.likes}</span>
                <span className="inline-flex items-center gap-1"><MessageCircle size={15} /> {post.comments}</span>
                <span className="inline-flex items-center gap-1"><Share2 size={15} /> 分享</span>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </Shell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-line bg-panel p-4">
      <p className="text-xs text-white/45">{label}</p>
      <p className="mt-2 flex items-center gap-2 text-xl font-black">
        <Star size={17} className="text-neon" />
        {value}
      </p>
    </div>
  );
}
