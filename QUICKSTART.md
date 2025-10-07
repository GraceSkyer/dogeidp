# 快速开始指南

欢迎使用 DogeIDP！本指南将帮助您在 5 分钟内启动项目。

## 📋 前置要求

- Node.js 18.0 或更高版本
- npm 或 yarn 包管理器
- Git

## 🚀 快速启动

### 1. 克隆项目

```bash
git clone <repository-url>
cd dogeidp
```

### 2. 安装依赖

```bash
npm install
```

### 3. 启动开发服务器

```bash
npm run dev
```

### 4. 访问应用

打开浏览器访问：**http://localhost:3000**

## 🎮 使用演示

### 方式一：使用演示地址（推荐）

1. 点击首页的 **"连接钱包"**
2. 点击 **"使用演示地址"** 按钮
3. 自动填入演示钱包地址并连接
4. 查看用户仪表板

### 方式二：手动输入地址

1. 点击 **"连接钱包"**
2. 输入有效的狗狗币地址（格式：D 开头，34 个字符）
3. 示例地址：`DH5yaieqoZN36fDVciNyRueRGvGLR3mr7L`
4. 点击 **"连接钱包"** 完成认证

## 📁 项目结构

```
dogeidp/
├── src/
│   ├── app/              # 页面路由
│   │   ├── page.tsx      # 首页
│   │   ├── dashboard/    # 仪表板
│   │   └── about/        # 关于页面
│   ├── components/       # React 组件
│   │   ├── WalletConnect.tsx
│   │   ├── Footer.tsx
│   │   └── Navbar.tsx
│   └── app/globals.css   # 全局样式
├── public/               # 静态资源
└── package.json          # 项目配置
```

## 🛠 可用命令

```bash
# 开发模式
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm start

# 代码检查
npm run lint
```

## 🎨 主要功能

✅ **钱包连接** - 输入狗狗币地址进行认证  
✅ **用户仪表板** - 查看钱包信息和活动日志  
✅ **响应式设计** - 支持手机、平板、桌面  
✅ **现代 UI** - 基于 Tailwind CSS 的精美界面  

## 🔧 自定义配置

### 修改主题颜色

编辑 `tailwind.config.ts` 中的颜色配置：

```typescript
colors: {
  doge: {
    400: '#f3ac29',  // 主色调
    500: '#ed8f12',  // 深色
    // ...
  }
}
```

### 添加新页面

在 `src/app/` 下创建新目录和 `page.tsx` 文件：

```tsx
// src/app/new-page/page.tsx
export default function NewPage() {
  return <div>新页面内容</div>
}
```

访问：`http://localhost:3000/new-page`

### 添加新组件

在 `src/components/` 下创建新组件：

```tsx
// src/components/MyComponent.tsx
export default function MyComponent() {
  return <div>我的组件</div>
}
```

## 🐛 常见问题

### 端口被占用

```bash
# 使用其他端口
PORT=3001 npm run dev
```

### 依赖安装失败

```bash
# 清除缓存重新安装
rm -rf node_modules package-lock.json
npm install
```

### 构建错误

```bash
# 检查 Node.js 版本
node -v  # 应该 >= 18.0

# 更新依赖
npm update
```

## 📚 进一步学习

- [Next.js 文档](https://nextjs.org/docs)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)
- [TypeScript 文档](https://www.typescriptlang.org/docs)
- [Dogecoin 官网](https://dogecoin.com)

## 🤝 需要帮助？

- 查看 [README.md](README.md) 了解更多信息
- 查看 [CONTRIBUTING.md](CONTRIBUTING.md) 了解如何贡献
- 提交 [Issue](../../issues) 报告问题

## 🎉 下一步

现在您已经成功运行了 DogeIDP！您可以：

1. ✨ 探索现有功能
2. 🔨 自定义界面和功能
3. 📦 集成真实的区块链钱包
4. 🚀 部署到生产环境

祝您使用愉快！🐕

