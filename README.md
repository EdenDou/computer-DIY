# CoreCN

中国版 BuildCores + PCPartPicker + AI 智能装机顾问。

## MVP 已实现

- 中文深色科技风首页
- DIY Builder 配件选择系统
- Three.js / React Three Fiber 3D 透明主机与风扇/RGB 动画
- 本地硬件数据库与中国电商价格源占位
- CPU/主板接口、内存代数、电源余量、显卡长度、散热器高度、主板尺寸兼容检测
- AI 推荐页面，本地规则引擎可解释生成配置
- 性能/FPS/功耗/温度/噪音估算
- 登录演示页、配置分享社区页
- Prisma PostgreSQL schema
- API 路由：`/api/parts`、`/api/recommend`、`/api/compatibility`

## 技术栈

- Next.js App Router
- React + TypeScript
- TailwindCSS
- Three.js + React Three Fiber
- Framer Motion
- Prisma + PostgreSQL

## 本地运行

```bash
npm install
npm run dev
```

默认访问：

```text
http://localhost:3000
```

## 目录

```text
src/app                页面与 API 路由
src/components         通用 UI 与 3D 组件
src/data               MVP 种子配件数据
src/lib                兼容检测、性能预测、推荐逻辑
prisma/schema.prisma   数据库模型
docs                   PRD、架构、ER 图、路线图
```

## 后续接入点

- 大模型：在 `/api/recommend` 中接入 OpenAI、DeepSeek 或 Claude，保留本地规则作为兜底。
- 电商价格：将 `Part.offers` 替换为价格聚合服务，接京东联盟、淘宝联盟、拼多多、抖音商城。
- 登录：将 `/login` 演示体验替换为 Auth.js、Clerk、手机号验证码或微信登录。
- 社区：将 `/share` 静态数据接入 `Build`、`Comment`、`Like`、`Favorite` 表。
