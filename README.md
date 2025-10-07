# DogeIDP - 狗狗币统一认证平台

🐕 基于狗狗币（Dogecoin）区块链的去中心化身份认证平台

## 项目简介

DogeIDP 是一个演示级别的去中心化身份认证平台，使用 Next.js 15 构建，提供基于狗狗币钱包地址的身份验证功能。

## 功能特性

✨ **核心功能**
- 🔐 狗狗币钱包地址认证
- 👤 用户身份仪表板
- 📊 活动日志追踪
- 🔒 安全的会话管理
- 📱 完全响应式设计

🎨 **设计特点**
- 现代化的 UI/UX 设计
- 狗狗币主题色彩方案
- 流畅的动画效果
- 友好的用户交互

## 技术栈

- **框架**: Next.js 15 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **图标**: Lucide React
- **部署**: 支持 Vercel 一键部署

## 快速开始

### 环境要求

- Node.js 18.0 或更高版本
- npm 或 yarn 包管理器

### 安装步骤

1. **克隆项目**
   ```bash
   git clone <repository-url>
   cd dogeidp
   ```

2. **安装依赖**
   ```bash
   npm install
   # 或
   yarn install
   ```

3. **启动开发服务器**
   ```bash
   npm run dev
   # 或
   yarn dev
   ```

4. **访问应用**
   
   打开浏览器访问 [http://localhost:3000](http://localhost:3000)

### 构建生产版本

```bash
npm run build
npm start
```

## 使用说明

### 连接钱包

1. 在首页点击"连接钱包"
2. 输入有效的狗狗币地址（以 D 开头，34 个字符）
3. 或使用"使用演示地址"快速体验

### 演示地址

```
DH5yaieqoZN36fDVciNyRueRGvGLR3mr7L
```

### 查看仪表板

连接成功后，您将自动跳转到用户仪表板，可以查看：
- 钱包信息
- 认证状态
- 活动日志
- 身份统计

## 项目结构

```
dogeidp/
├── src/
│   ├── app/
│   │   ├── dashboard/
│   │   │   └── page.tsx         # 仪表板页面
│   │   ├── layout.tsx            # 根布局
│   │   ├── page.tsx              # 首页
│   │   └── globals.css           # 全局样式
│   └── components/
│       ├── WalletConnect.tsx     # 钱包连接组件
│       └── Footer.tsx            # 页脚组件
├── public/                       # 静态资源
├── tailwind.config.ts            # Tailwind 配置
├── next.config.ts                # Next.js 配置
├── tsconfig.json                 # TypeScript 配置
└── package.json                  # 项目依赖
```

## 友情链接

- [Dogecoin 官网](https://dogecoin.com)
- [Dogecoin GitHub](https://github.com/dogecoin/dogecoin)
- [区块链浏览器](https://dogechain.info)
- [Dogecoin 社区](https://reddit.com/r/dogecoin)

## 安全说明

⚠️ **重要提示**

- 本项目为演示和学习目的，不应在生产环境中直接使用
- 实际应用需要集成真实的区块链钱包连接（如 MetaMask、WalletConnect）
- 需要实现真实的签名验证机制
- 建议进行完整的安全审计后再用于生产

## 待完善功能

实际生产环境建议添加：

- [ ] 真实的钱包集成（MetaMask、Trust Wallet 等）
- [ ] 区块链交易签名验证
- [ ] 后端 API 集成
- [ ] 数据库存储
- [ ] OAuth 2.0 / OpenID Connect 协议支持
- [ ] 多链支持
- [ ] 会话管理和刷新机制
- [ ] 国际化支持

## 开源协议

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！

---

Made with ❤️ for the Doge community

