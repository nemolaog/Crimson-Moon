# 绯月纪行上线指南

## 1. 导入 Vercel

只部署 `crimson-moon` 目录。若导入整个仓库，把 Root Directory 设为 `crimson-moon`。使用 Other 框架预设，保留 `vercel.json` 的构建设置。构建会将前端文件复制到 `public`，后端登录接口位于 `/api/auth`。单独上传 `public` 无法使用登录功能。

也可以在本目录中用 Vercel CLI 执行 `npx vercel --prod`。首次部署可以不填登录配置，先取得稳定的生产域名。未配置时仍可使用游客模式。

## 2. 设置 Google 身份验证

在 [Google Auth Platform](https://console.cloud.google.com/auth/clients) 选择或创建项目，填写应用名称、支持邮箱和受众。若面向外部且处于测试状态，按控制台要求添加测试用户。

创建 OAuth 客户端，应用类型选 **Web application**。在已获授权的 JavaScript 来源中填写生产网址，例如 `https://your-project.vercel.app`。仅填协议和域名，不含路径。自定义域名需单独添加。本站使用弹窗回调，不需要填写重定向 URI，也不使用 Google Client Secret。

## 3. 配置生产环境

在 Vercel 项目 Settings → Environment Variables 中为 Production 设置下列值。

| 变量 | 值 |
| --- | --- |
| `GOOGLE_CLIENT_ID` | Google 创建的 Web 客户端 ID，以 `.apps.googleusercontent.com` 结尾 |
| `SESSION_SECRET` | 此项目独用的高强度随机密钥，建议在 Vercel 标为 Sensitive |

在自己的终端生成密钥，直接粘贴到 Vercel，勿发到聊天或提交到仓库。

```powershell
node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"
```

保存后重新部署。在生产域名访问 `/api/auth`，游客状态应返回 `{"enabled":true,"user":null}`。用正常浏览器登录、刷新、退出，确认游客与账号进度独立。会话有效期七天。正式对外开放前按 Google 控制台提示完成发布配置、隐私声明和必要验证。

## 4. 存档边界

在项目 Storage 中创建 Private Vercel Blob，连接 Production 并保留默认 BLOB_STORE_ID，使用 Vercel OIDC，无需永久读写令牌。重新部署后登录，检查页脚的同步状态。保留现有存储连接，更换存储需要迁移数据。

账号进度和最近 30 份记录会同步至私有存储，游客存档仅保存在浏览器。旧版账号存档首次登录时自动迁移，冲突由玩家选择。退出不会清除本机副本。云端只保留最新版本。

直接打开本地 `index.html` 仍可离线游戏。运行 `npm ci`、`npm test`、`npm run build` 可以复查本地测试与构建。

参考 [Google 客户端配置](https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid)、[Google 凭据验证](https://developers.google.com/identity/gsi/web/guides/verify-google-id-token)、[Vercel Functions](https://vercel.com/docs/functions/runtimes/node-js) 和 [Vercel 环境变量](https://vercel.com/docs/environment-variables)。
