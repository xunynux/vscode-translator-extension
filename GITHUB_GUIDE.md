# 如何上传到 GitHub

## 步骤 1：在 GitHub 创建新仓库

1. 访问 https://github.com/new
2. 填写仓库信息：
   - **Repository name**: `vscode-translator-extension`（或你喜欢的名字）
   - **Description**: `多引擎翻译插件，支持本地AI、云端AI和传统翻译API`
   - **Public** 或 **Private**（建议 Public 开源）
   - ✅ **不要**勾选 "Initialize this repository with a README"
3. 点击 "Create repository"

## 步骤 2：关联远程仓库并推送

复制 GitHub 给出的仓库 URL，然后在终端执行：

```bash
cd ~/vscode-translator-extension

# 添加远程仓库（替换为你的 GitHub 用户名）
git remote add origin https://github.com/你的用户名/vscode-translator-extension.git

# 推送代码
git branch -M main
git push -u origin main
```

## 步骤 3：创建 Release（可选）

在 GitHub 仓库页面：

1. 点击 "Releases" → "Create a new release"
2. Tag version: `v1.0.0`
3. Release title: `v1.0.0 - 初始版本`
4. 描述：
   ```
   ## 首次发布 🎉
   
   ### 功能特性
   - ✨ 多引擎支持（Ollama、LM Studio、OpenAI 兼容、DeepSeek、通义千问、百度翻译）
   - 🖥️ 独立翻译面板
   - ⚙️ 可视化配置系统
   - 🌍 多语言支持
   - ⚡ 快捷键支持
   
   ### 安装
   下载 `.vsix` 文件，在 VSCode 中安装
   ```
5. 上传打包好的 `.vsix` 文件（如果有）
6. 点击 "Publish release"

## 步骤 4：添加图标（可选但推荐）

由于没有 ImageMagick，你需要手动创建 `icon.png`：

1. 在线转换 `icon.svg` 为 PNG：
   - 访问 https://cloudconvert.com/svg-to-png
   - 上传 `icon.svg`
   - 设置尺寸为 128x128
   - 下载 `icon.png` 并放到项目根目录

2. 提交图标：
   ```bash
   git add icon.png
   git commit -m "chore: add icon"
   git push
   ```

## 步骤 5：更新 package.json 中的 URL

编辑 `package.json`，将所有 `xunynux` 替换为你的 GitHub 用户名：

```bash
# 自动替换（将 YOUR_USERNAME 改为你的用户名）
sed -i 's/xunynux/YOUR_USERNAME/g' package.json README.md README_EN.md QUICKSTART.md

# 提交更改
git add .
git commit -m "docs: update repository URLs"
git push
```

## 步骤 6：添加徽章到 README（可选）

在 `README.md` 顶部添加：

```markdown
# Simple Translator

[![GitHub release](https://img.shields.io/github/v/release/你的用户名/vscode-translator-extension)](https://github.com/你的用户名/vscode-translator-extension/releases)
[![License](https://img.shields.io/github/license/你的用户名/vscode-translator-extension)](LICENSE)
[![CI](https://github.com/你的用户名/vscode-translator-extension/workflows/CI/badge.svg)](https://github.com/你的用户名/vscode-translator-extension/actions)
```

## 完成！✅

你的项目已经成功上传到 GitHub 并可以被其他人使用了！

## 后续维护

### 修复 Bug
```bash
git checkout -b fix/bug-description
# 修改代码
git add .
git commit -m "fix: bug description"
git push origin fix/bug-description
# 在 GitHub 上创建 Pull Request
```

### 添加新功能
```bash
git checkout -b feature/feature-name
# 添加功能
git add .
git commit -m "feat: feature description"
git push origin feature/feature-name
# 在 GitHub 上创建 Pull Request
```

### 发布新版本
```bash
# 更新版本号
npm version patch  # 1.0.0 -> 1.0.1
# 或
npm version minor  # 1.0.0 -> 1.1.0
# 或
npm version major  # 1.0.0 -> 2.0.0

# 推送
git push && git push --tags

# 在 GitHub 上创建新的 Release
```

## 推广你的项目

1. 在 README 中添加截图或 GIF 演示
2. 分享到社交媒体、论坛
3. 发布到 VSCode Marketplace（需要注册发布者账号）
4. 添加到 awesome-vscode 等列表

祝你的开源项目成功！🚀
