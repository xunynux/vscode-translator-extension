# 贡献指南

感谢你考虑为 Simple Translator 做出贡献！

## 如何贡献

### 报告 Bug

如果你发现了 bug，请通过 GitHub Issues 报告，并包含：

- 详细的复现步骤
- 预期行为和实际行为
- 使用的引擎类型和配置
- VSCode 版本和操作系统
- 控制台的错误日志（如果有）

### 提出新功能

我们欢迎新功能建议！请先创建一个 Issue 讨论：

- 功能的使用场景
- 预期的用户体验
- 可能的实现方式

### 提交代码

1. **Fork 本仓库**

2. **创建功能分支**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **本地开发**
   ```bash
   npm install
   npm run compile
   # 按 F5 在 VSCode 中调试
   ```

4. **遵循代码规范**
   - 使用 TypeScript
   - 添加必要的注释
   - 保持代码风格一致

5. **测试你的更改**
   - 确保编译通过
   - 测试新功能或修复
   - 确保没有破坏现有功能

6. **提交更改**
   ```bash
   git add .
   git commit -m "feat: 添加新功能描述"
   ```

   提交信息格式：
   - `feat:` 新功能
   - `fix:` 修复 bug
   - `docs:` 文档更新
   - `refactor:` 代码重构
   - `style:` 代码格式调整
   - `test:` 测试相关
   - `chore:` 构建或辅助工具变动

7. **推送到 GitHub**
   ```bash
   git push origin feature/your-feature-name
   ```

8. **创建 Pull Request**
   - 清晰描述你的更改
   - 链接相关的 Issue
   - 等待代码审查

## 添加新的翻译引擎

如果你想添加新的翻译引擎支持：

1. 在 `src/engines.ts` 中创建新的引擎类，实现 `TranslationEngine` 接口
2. 在 `src/extension.ts` 的 `createEngine()` 函数中添加对应的 case
3. 在 `package.json` 的 `configuration.properties` 中添加配置项
4. 更新 `README.md` 添加使用说明
5. 提交 PR

示例：
```typescript
export class NewEngine implements TranslationEngine {
  name = 'New Engine';
  
  constructor(private apiKey: string) {}
  
  async translate(text: string, from: string, to: string): Promise<string> {
    // 实现翻译逻辑
  }
}
```

## 开发环境

- Node.js 16+
- VSCode 1.60+
- TypeScript 4.5+

## 问题？

如有任何问题，欢迎通过以下方式联系：

- 创建 GitHub Issue
- 发起 Discussion

再次感谢你的贡献！ 🎉
