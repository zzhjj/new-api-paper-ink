# Gemini Prism · 非官方 New API 定制版接入与验收

本说明沿用历史文件名 `PAPER-INK.md`，当前界面为 **Gemini Prism**，不是旧「纸墨 · 山水刊」。核心网关、后端及绝大多数前端代码来自 [QuantumNous/new-api](https://github.com/QuantumNous/new-api) 与其贡献者；本 fork 并非从零原创，也不是 New API 或 Google/Gemini 官方产品或认可版本。

当前操作指南：[简体中文](PRISM-JADE.zh_CN.md) · [English](PRISM-JADE.md)。以下保留旧文件名，以兼容已有链接。

## 当前发布：Prism 青玉（2026-12-01）

前端已通过隔离及正式站点验收；共享页脚署名随青玉版上线。相对上一版不改后端、鉴权及依赖。以下为上一版 Prism 的历史记录。

## 来源与改动边界

- 已向上游核对标签 `v1.0.0-rc.51` 对应提交 `c9c6da2786b6a0912215127e78e28fbc6650c85f`。这是固定基线，不声称它永远是最新发布；本仓库的初始快照 `8e893ee` 与该提交的文件树一致。
- 此次以已部署 Prism 前端源码为准完整同步 `web/`，包括修复及旧山水资源的删除；不包含依赖目录、构建产物、缓存、部署脚本、私有配置或用户数据。同步前逐文件核对了 1552 个前端文件，线上源码与待同步源码 SHA-256 全部一致。
- 本次相对 `c0f1f18` 不修改后端。此前部署核验的 1299 个非前端跟踪文件保持一致。**整个 fork 仍包含此前的后端扩展**，不能把本次纯前端升级误写成整个项目从未改过后端。
- 原有 `LICENSE`、`NOTICE`、`THIRD-PARTY-LICENSES.md` 和源文件版权声明保留，不另设许可。AGPLv3 及原附加条款继续适用，提供网络服务时须满足对应源码提供等义务。
- NOTICE 要求显著 UI 位置保留原文 **“Frontend design and development by New API contributors.”** 及可见的 <https://github.com/QuantumNous/new-api> 链接。部署源码已有上游链接，但通用贡献者文案不等于这句指定原文，因此本次只在共享页脚补充明确原文并提高其可读性，覆盖默认和自定义页脚。

## 安装与构建

使用 Bun **1.4.4**（见 `web/package.json`）、与根 `go.mod` 匹配的 Go 工具链，以及支持符号链接的文件系统。官方 `Dockerfile` 固定构建工具链版本。Prism 同步不修改 `package.json` 或 `bun.lock`，没有额外引入依赖。

```sh
git clone https://github.com/zzhjj/new-api-paper-ink.git
cd new-api-paper-ink
git switch main
cd web
bun install --frozen-lockfile
bun run typecheck
bun run build
cd ..
go run .
```

前端构建输出为 `web/dist`，由 Go 服务嵌入；必须先构建前端。开发时在另一终端进入 `web` 执行 `bun run dev -- --port 5173`；开发代理默认连接本地 3000 端口后端。生产应按实际环境配置 HTTPS、持久化和认证，不使用示例密钥或真实用户数据做测试。

也可从本仓库根目录构建完整镜像：

```sh
docker build -t new-api:gemini-prism .
```

使用 Compose 时须显式将服务的 `image` 改为自己构建的镜像，或为该服务配置本地 `build`。上游预构建镜像和原 compose 默认镜像**不包含本 fork 的 Prism 定制**。不要依赖历史补丁文件；本仓库未承诺提供完整且持续更新的 `paper-ink.patch`。

## 已有接口与功能差异（不是本次新增）

- `GET /api/token/search` 增加可选且可重复的 `status`，例如 `?status=1&status=3`。省略时维持原查询；后端先按当前用户和有效状态筛选，再统计、分页。不新增表、列，不修改状态持久值或鉴权。该扩展位于 `controller/token.go` 和 `model/token.go`，旧上游后端不会执行新增筛选，需成对使用兼容前后端。
- 生图台在 Playground 中与聊天分栏。仅用户点击生成时使用账户 API 密钥向同源 `POST /v1/images/generations` 提交；不替换聊天接口，不自动重试计费请求。模型或别名须配置生图渠道并获密钥授权，预览不是持久相册。
- 渠道列表、手机卡片与成功测试结果按毫秒显示时延：≤500 绿、≤1000 蓝、≤2000 黄、其余红；无有效测量为中性灰。这不是渠道可用性保证。
- 后续升级上游应先 `git fetch upstream --tags`，在独立分支选择版本并审查差异，不能无条件覆盖 `web/`。重点回归密钥筛选、认证、路由、Playground 与上述后端扩展；当前快照来源不等于保证可无冲突 rebase 到任意上游版本。

## 验证证据与边界

2026-11-28 的已部署前端验证记录：

| 检查 | 结果与边界 |
| --- | --- |
| 类型检查 | 通过 |
| 变更 JS/TS 文件 lint | 通过，不代表仓库全量 lint 通过 |
| 定向回归 | 19 个测试文件、137 项通过，覆盖首页、布局、主题、认证和相关路由 |
| 前端生产构建与整包镜像构建 | 通过；记录对应部署版，不包括本次新增页脚署名 |
| 全量 lint | 基线已有 156 errors / 67 warnings；已上传版本未增加诊断，后续修复了 11 个变更文件内既有错误；不能宣称全量通过 |
| 全量测试 | 在无关失败后中断，未通过完整套件，不作为全量验收结论 |
| 真实计费、所有渠道与数据库矩阵 | 本次未执行，不作已验证声明 |

可在隔离开发环境复跑同范围测试（从 `web/` 执行；新增页脚回归也在 layout 目录）：

```sh
bun run test src/features/home src/components/layout \
  src/components/ui/__tests__/dialog-layout.test.tsx \
  src/context/__tests__/theme-preferences.test.tsx \
  src/context/__tests__/theme-boot-script.test.ts \
  src/lib/auth-session.test.ts src/features/auth \
  src/hooks/__tests__/sidebar-config.test.tsx \
  src/lib/legacy-route.test.ts --maxWorkers=2
```

历史脚本 `sh scripts/paper-ink/verify.sh` 还覆盖密钥、生图台、时延及部分 Go 测试，但不是完整验收，也不是本次声明全部通过的范围。正式上线仍应在测试实例检查状态组合筛选、跨用户隔离、分页、窄屏、深色模式、长文案、键盘操作和默认/自定义页脚署名；未授权不得发出真实计费请求。旧山水和上游截图仅作历史参考，不当作当前 Prism 截图。
