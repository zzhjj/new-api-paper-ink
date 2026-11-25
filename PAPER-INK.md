# 纸墨版 New API · 接入与验收

基线为官方 GitHub Latest Release `v1.0.0-rc.51`（`c9c6da2786b6a0912215127e78e28fbc6650c85f`），不是滚动的默认分支。保留官方许可证与原项目构建方式，没有新增运行时依赖。

## 两种接入方式

完整源码包解压后可直接开发。已有官方仓库的维护者更适合使用随附补丁，可保留上游提交历史：

```sh
git switch -c paper-ink v1.0.0-rc.51
git apply --check /path/to/paper-ink.patch
git apply --index /path/to/paper-ink.patch
git commit -m 'Add paper and ink console and image studio'
```

以后同步上游时，在测试分支上 `git fetch upstream --tags` 后 rebase 到选定发布标签，不要直接覆盖 `web/`。重点复核 `controller/token.go`、`model/token.go`、密钥列表和 playground，再执行 `sh scripts/paper-ink/verify.sh`。需要官方构建环境版本（Bun 1.4.4、Go 见 go.mod）、正常的网络与支持符号链接的文件系统。也可用官方 Dockerfile 构建整包：`docker build -t new-api:paper-ink .`。默认 compose 引用的是镜像；未切换镜像就不会得到本版。

## 接口差异

* 仅 `GET /api/token/search` 增加可选且可重复的 `status`，例如 `?status=1&status=3`。省略时维持官方查询。后端先按当前用户和有效状态筛选，再统计、分页；不新增表、列，不修改状态持久值或鉴权。请成对部署前后端，旧后台并不会执行新增筛选。
* 生图台位于 Playground 原入口，与聊天分栏。点击生成才使用账户的 API 密钥向同源 `POST /v1/images/generations` 提交；不替换聊天接口，不新建服务端会话，不自动重试计费请求。模型名称须是该密钥有权限且已配置生图渠道的模型或别名。结果是本次页面内预览，不是持久相册。
* 渠道列表、手机卡片与成功测试结果使用毫秒划分：≤500 绿、≤1000 蓝、≤2000 黄、其余红；没有有效测量用中性灰。这是响应时间提示，不是渠道可用性判断。

## 上线前验收

1. 在测试实例运行回归脚本；不要仅替换静态文件。确认旧客户端不带 status 的查询与升级前一致。
2. 用多页密钥检查名称/状态组合、停用、到期、额度用尽及无限额度，总数及翻页应一致；核对不返回他人密钥。
3. 以测试账号在窄屏、深色模式、长文案语言下打开首页、侧栏、密钥表和生图台；确认聊天仍可切换回来。
4. 需要真实图像渠道验收时，用低额度密钥单次提交，核对消费日志与生成结果。本交付未发出真实计费请求。上线时保留原镜像，若需回退将前后端一同切回。
