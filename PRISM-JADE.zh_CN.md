# Prism 青玉：安装与验收

[English](PRISM-JADE.md) · [项目概览](README.zh_CN.md)

青玉是本 [New API](https://github.com/QuantumNous/new-api) 非官方定制分支于 2026 年 12 月 1 日上线的界面。页面容器透明，网页底层仍是浅色或深色实底；追光与轻微倾斜只作用于玻璃面板。旧「纸墨」截图不代表青玉版。

## 在本机体验线上同版源码

准备 Git 和 Docker，按下面的命令构建固定的青玉源码版本。上游预构建镜像不含此界面。示例使用独立数据卷，端口只绑定本机，不复用生产数据库。

```sh
git clone https://github.com/zzhjj/new-api-paper-ink.git
cd new-api-paper-ink
git checkout 2855c84
docker build -t new-api:prism-jade .
docker run --name prism-jade-demo -p 127.0.0.1:3030:3000 \
  -v prism-jade-demo-data:/data new-api:prism-jade
```

打开 <http://127.0.0.1:3030>，若出现初始化向导，按提示完成设置。容器在前台运行，下方检查请另开终端执行。如果已有 Compose 部署，先备份数据库和配置、保留旧镜像，再仅将应用服务的镜像改为本地构建的标签。保留原挂载、环境变量及端口映射，不要用演示命令替换生产配置。

## 从源码开发

在仓库根目录开始，使用 [Dockerfile](Dockerfile) 固定的 Bun 1.4.4 和 Go 1.26.10。先构建前端，因为 Go 程序会嵌入 `web/dist`。开发时请使用独立测试数据库。

```sh
cd web
bun install --frozen-lockfile
bun run typecheck
bun run build
cd ..
go run .
```

需要实时预览修改时，在第二个终端进入 `web/` 执行 `bun run dev`，打开终端打印的地址。开发代理默认连接 `http://localhost:3000`。

## 兼容性与上线检查

- 青玉版改的是界面，不改 API 和登录鉴权契约。建议搭配本分支后端：`GET /api/token/search` 支持重复传入可选 `status` 参数，原版上游后端不保证执行该筛选。
- Playground 生图台调用 `POST /v1/images/generations`，可能产生费用，不用于部署冒烟测试。渠道时延徽章显示测量结果，不是可用性保证。
- 不带凭据执行下方只读检查：状态 JSON 应含 `success: true`，当前用户接口应返回 HTTP `401`。再用浏览器检查首页、登录入口、明暗主题和键盘焦点。若仍显示旧界面，先检查实际应用镜像及 HTML 缓存，不必改数据库。

```sh
base=http://127.0.0.1:3030
curl -fsS "$base/api/status"
curl -sS -o /dev/null -w '%{http_code}\n' "$base/api/user/self"
```

12 月 1 日的隔离及公网验收确认了青玉静态资源、状态响应和匿名鉴权拒绝；不是浏览器、数据库及计费链路的全量测试。[历史记录](PAPER-INK.md)中的 11 月测试数量属于上一版。

## 来源与署名

核心网关及绝大多数前端代码来自 QuantumNous 与 New API contributors。请保留 [LICENSE](LICENSE)、[NOTICE](NOTICE)、[第三方许可](THIRD-PARTY-LICENSES.md)及可见的上游链接。共享页脚保留指定原文：**Frontend design and development by New API contributors.**
