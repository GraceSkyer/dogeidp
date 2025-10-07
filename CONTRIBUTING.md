# 贡献指南

感谢您对 DogeIDP 项目的关注！我们欢迎所有形式的贡献。

## 如何贡献

### 报告问题

如果您发现 bug 或有功能建议：

1. 检查 [Issues](../../issues) 是否已存在相同问题
2. 如果没有，创建新 Issue，详细描述问题或建议
3. 使用适当的标签（bug、enhancement、question 等）

### 提交代码

1. **Fork 项目**
   ```bash
   # Fork 后克隆到本地
   git clone https://github.com/your-username/dogeidp.git
   cd dogeidp
   ```

2. **创建分支**
   ```bash
   git checkout -b feature/your-feature-name
   # 或
   git checkout -b fix/your-bug-fix
   ```

3. **开发**
   - 遵循项目的代码风格
   - 编写清晰的提交信息
   - 确保代码通过 lint 检查

4. **测试**
   ```bash
   npm run lint
   npm run build
   ```

5. **提交更改**
   ```bash
   git add .
   git commit -m "feat: 添加新功能描述"
   ```

6. **推送到 GitHub**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **创建 Pull Request**
   - 详细描述您的更改
   - 关联相关的 Issue（如果有）
   - 等待代码审查

## 代码规范

### 提交信息规范

使用 [Conventional Commits](https://www.conventionalcommits.org/) 格式：

- `feat`: 新功能
- `fix`: Bug 修复
- `docs`: 文档更新
- `style`: 代码格式调整
- `refactor`: 代码重构
- `test`: 测试相关
- `chore`: 构建/工具相关

示例：
```
feat: 添加多钱包支持
fix: 修复地址验证问题
docs: 更新 README
```

### TypeScript 规范

- 使用 TypeScript 类型注解
- 避免使用 `any` 类型
- 导出接口和类型定义

### React 规范

- 使用函数组件和 Hooks
- 组件文件使用 PascalCase 命名
- 保持组件职责单一

### CSS 规范

- 使用 Tailwind CSS 实用类
- 自定义样式使用 `@layer` 指令
- 保持响应式设计

## 开发流程

### 环境准备

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 在浏览器打开
# http://localhost:3000
```

### 项目结构

```
src/
├── app/              # Next.js App Router 页面
├── components/       # React 组件
└── styles/          # 样式文件
```

### 添加新页面

1. 在 `src/app/` 下创建目录
2. 添加 `page.tsx` 文件
3. 使用 TypeScript 和 React

### 添加新组件

1. 在 `src/components/` 下创建组件文件
2. 导出默认组件
3. 在需要的地方导入使用

## 优先级任务

当前高优先级任务：

- [ ] 真实钱包集成（MetaMask、WalletConnect）
- [ ] 签名验证机制
- [ ] 后端 API 开发
- [ ] 单元测试
- [ ] E2E 测试

## 获取帮助

- 加入我们的 [Discord](https://discord.gg/dogecoin)
- 在 Issue 中提问
- 查看 [文档](README.md)

## 行为准则

- 尊重所有贡献者
- 保持友好和专业
- 欢迎新手参与
- 遵循开源精神

感谢您的贡献！🚀

