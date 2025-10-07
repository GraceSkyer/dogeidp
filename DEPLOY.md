# 部署指南

本文档介绍如何将 DogeIDP 部署到生产环境。

## Vercel 部署（推荐）

### 一键部署

1. 访问 [Vercel](https://vercel.com)
2. 导入您的 Git 仓库
3. Vercel 会自动检测 Next.js 项目并配置构建设置
4. 点击 "Deploy" 即可

### 手动部署

```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录
vercel login

# 部署
vercel
```

## 其他平台部署

### Netlify

```bash
# 构建命令
npm run build

# 发布目录
.next
```

### Docker 部署

创建 `Dockerfile`:

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000
CMD ["node", "server.js"]
```

构建并运行:

```bash
docker build -t dogeidp .
docker run -p 3000:3000 dogeidp
```

### 传统服务器部署

```bash
# 构建生产版本
npm run build

# 启动服务器
npm start
```

## 环境变量配置

在部署平台中设置以下环境变量：

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## 性能优化建议

1. **启用 CDN**: 使用 Vercel Edge Network 或 Cloudflare CDN
2. **图片优化**: Next.js 自动优化图片
3. **代码分割**: 已自动配置
4. **缓存策略**: 配置适当的缓存头

## SSL/HTTPS

- Vercel、Netlify 等平台自动提供免费 SSL 证书
- 自托管需要配置 Let's Encrypt 或购买证书

## 监控和分析

建议集成：
- Vercel Analytics
- Google Analytics
- Sentry (错误监控)

## 备份和恢复

定期备份：
- 源代码（Git）
- 配置文件
- 环境变量

## 更新流程

```bash
# 拉取最新代码
git pull origin main

# 安装依赖
npm install

# 重新构建
npm run build

# 重启服务
pm2 restart dogeidp
```

