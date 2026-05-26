# CoreCN 架构

## 前端

- `src/app/page.tsx`：首页，负责品牌、热门配置、AI 预览、榜单、社区入口。
- `src/app/builder/page.tsx`：DIY Builder 主流程。
- `src/app/ai/page.tsx`：AI 推荐配置页。
- `src/app/share/page.tsx`：配置分享社区。
- `src/app/login/page.tsx`：登录演示与认证接入位。
- `src/components/ThreePcScene.tsx`：React Three Fiber 3D 主机。

## 业务层

- `src/data/parts.ts`：MVP 配件种子数据。
- `src/lib/compatibility.ts`：兼容检测。
- `src/lib/performance.ts`：性能、功耗、温度、噪音预测。
- `src/lib/recommender.ts`：AI 推荐本地规则引擎。

## API

- `GET /api/parts`：返回配件库。
- `POST /api/recommend`：根据预算/用途/提示词生成配置。
- `POST /api/compatibility`：检测传入配置的兼容性。

## 生产架构建议

```mermaid
flowchart LR
  User["用户"] --> Web["Next.js Web"]
  Web --> API["Next.js API / NestJS"]
  API --> DB["PostgreSQL + Prisma"]
  API --> Cache["Redis"]
  API --> AI["OpenAI / DeepSeek / Claude"]
  API --> Price["价格聚合服务"]
  Price --> JD["京东联盟"]
  Price --> TB["淘宝联盟"]
  Price --> PDD["拼多多"]
  Price --> DY["抖音商城"]
  Web --> CDN["Cloudflare / Vercel Edge"]
  API --> Images["Cloudinary"]
```

## 可扩展边界

- 配件数据和价格数据分离，避免价格刷新影响核心 SKU。
- 兼容规则可从代码迁移到 `CompatibilityRule.expression`，支持运营后台配置。
- AI 推荐使用 provider 适配器，统一 OpenAI、DeepSeek、Claude 请求和兜底规则。
- 社区内容独立于配置清单，支持图文、跑分、桌搭、RGB profile。
