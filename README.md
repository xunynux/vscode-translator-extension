# Simple Translator - 多引擎翻译插件

一个功能强大的 VSCode 翻译插件，支持本地 AI、云端 AI、传统翻译 API，以侧栏形式显示在编辑器右侧的辅助栏,不占用文件资源管理器。

## 📸 功能展示

<div align="center">

### 命令面板
![命令面板](screenshots/01-command-palette.png)

### 选择翻译引擎
![选择引擎](screenshots/02-select-engine.png)

### 配置界面
![配置界面](screenshots/03-settings.png)

### 翻译侧栏（右侧辅助栏）
![翻译面板](screenshots/04-translation-panel.png)

</div>

## ✨ 功能特性

- 🖥️ **右侧辅助栏** - 翻译器显示在右侧辅助栏，左边写代码和看文件，右边翻译
- 🤖 **支持本地 AI** - Ollama、LM Studio 等（完全免费）
- ☁️ **支持云端 AI** - OpenAI、DeepSeek、通义千问等
- 🔄 **支持中转站** - API2D、OpenAI-SB 等第三方服务
- 🌍 **传统翻译** - 百度翻译、有道翻译
- ⚙️ **可视化配置** - 无需修改代码，图形化配置向导
- 🔐 **安全存储** - API 密钥安全保存在 VSCode 配置中
- ⚡ **快捷键** - Ctrl+Enter 快速翻译

## 📋 使用要求

- VSCode **1.142.0 及以上**
- 右侧辅助栏使用的是未公开的 `secondarySidebar` 贡献点，目前只在 1.142.0 验证过，后续 VSCode 更新可能导致行为变化

## 📦 安装

### 方法 1：开发模式测试

1. 克隆或下载项目到本地
2. 在项目目录下安装依赖：
   ```bash
   cd ~/vscode-translator-extension
   npm install
   npm run compile
   ```
3. 在 VSCode 中打开项目文件夹
4. 按 `F5` 启动调试窗口
5. 在新窗口中使用插件

### 方法 2：打包安装

```bash
# 1. 克隆项目
git clone https://github.com/xunynux/vscode-translator-extension.git
cd vscode-translator-extension

# 2. 安装依赖
npm install

# 3. 安装打包工具
npm install -g @vscode/vsce

# 4. 打包
vsce package

# 5. 在 VSCode 中安装
# 扩展面板 → 右上角 ··· → 从 VSIX 安装
```

## 🚀 快速开始

### 1. 配置翻译服务

按 `Ctrl+Shift+P`，输入 "配置翻译服务"，选择引擎类型：

#### 🖥️ 本地 AI（推荐新手）

**Ollama (完全免费)**
```bash
# 安装 Ollama
curl -fsSL https://ollama.com/install.sh | sh

# 下载模型（推荐）
ollama pull qwen2.5:7b

# 启动服务
ollama serve
```

然后在配置向导中选择 "Ollama 本地模型" 即可。

**LM Studio**
1. 下载 [LM Studio](https://lmstudio.ai/)
2. 下载任意模型
3. 启动本地服务器（默认端口 1234）
4. 在配置向导中选择 "LM Studio 本地模型"

#### ☁️ 云端 AI

**OpenAI 兼容（支持官方/中转站）**

官方 API：
```json
API 地址: https://api.openai.com/v1/chat/completions
API Key: sk-xxxxx (从 OpenAI 获取)
模型: gpt-4o-mini
```

中转站（国内用户推荐）：
```json
// API2D
API 地址: https://oa.api2d.net/v1/chat/completions
API Key: fk-xxxxx (从 API2D 获取)
模型: gpt-4o-mini

// OpenAI-SB
API 地址: https://api.openai-sb.com/v1/chat/completions
API Key: sb-xxxxx (从 OpenAI-SB 获取)
模型: gpt-4o-mini
```

**DeepSeek（性价比之王）**
1. 访问 https://platform.deepseek.com/
2. 注册并获取 API Key
3. 在配置向导中选择 "DeepSeek 官方"
4. 输入 API Key

**通义千问（国内速度快）**
1. 访问 https://dashscope.aliyun.com/
2. 阿里云账号登录
3. 创建 API Key
4. 在配置向导中选择 "通义千问官方"

#### 🌍 传统翻译

**百度翻译**
1. 访问 https://fanyi-api.baidu.com/
2. 注册并创建应用
3. 获取 APP ID 和密钥
4. 在配置向导中填写

## 💡 使用方法

### 打开翻译面板
- `Ctrl+Shift+P` → "打开翻译面板"
- 面板显示在右侧辅助栏。首次安装后辅助栏默认收起，运行该命令后才会出现

### 翻译文本
1. 在输入框中粘贴或输入文本
2. 选择源语言和目标语言
3. 点击 "翻译" 按钮或按 `Ctrl+Enter`

### 更换引擎
- `Ctrl+Shift+P` → "配置翻译服务"
- 或点击面板右上角的 "⚙️ 配置" 按钮

### 手动配置（高级）

打开 VSCode 设置（`Ctrl+,`），搜索 "Simple Translator"：

```json
{
  // 引擎类型
  "simpleTranslator.engine": "ollama",
  
  // API 配置
  "simpleTranslator.apiEndpoint": "http://localhost:11434/api/generate",
  "simpleTranslator.apiKey": "",
  "simpleTranslator.model": "qwen2.5:7b",
  
  // 百度翻译配置（仅当使用百度时需要）
  "simpleTranslator.baiduAppId": "",
  "simpleTranslator.baiduSecretKey": ""
}
```

## 🔧 支持的引擎

| 引擎 | 类型 | 费用 | 配置难度 | 推荐场景 |
|------|------|------|----------|----------|
| **Ollama** | 本地 AI | 免费 | ⭐ 简单 | 隐私要求高，不想花钱 |
| **LM Studio** | 本地 AI | 免费 | ⭐ 简单 | 图形化界面，新手友好 |
| **OpenAI 官方** | 云端 AI | 付费 | ⭐⭐ 中等 | 追求最佳质量 |
| **OpenAI 中转站** | 云端 AI | 便宜 | ⭐ 简单 | 国内用户，性价比 |
| **DeepSeek** | 云端 AI | 便宜 | ⭐ 简单 | 高性价比，质量好 |
| **通义千问** | 云端 AI | 便宜 | ⭐ 简单 | 国内访问快 |
| **百度翻译** | 传统 API | 便宜 | ⭐⭐ 中等 | 简单文本翻译 |

## 🌟 常见中转站推荐

如果无法访问 OpenAI 官方，可以使用中转站：

| 中转站 | 地址 | 特点 |
|--------|------|------|
| **API2D** | https://api2d.com/ | 支持多模型，稳定 |
| **OpenAI-SB** | https://openai-sb.com/ | 专注 OpenAI 模型 |
| **CloseAI** | https://console.closeai-asia.com/ | 亚洲节点，速度快 |

配置方法：
1. 在中转站注册并充值
2. 获取 API Key
3. 在插件中选择 "OpenAI 兼容 API"
4. 填入中转站的 API 地址和密钥

## 📝 配置示例

### 示例 1：本地 Ollama
```json
{
  "simpleTranslator.engine": "ollama",
  "simpleTranslator.apiEndpoint": "http://localhost:11434/api/generate",
  "simpleTranslator.model": "qwen2.5:7b"
}
```

### 示例 2：DeepSeek 官方
```json
{
  "simpleTranslator.engine": "openai-compatible",
  "simpleTranslator.apiEndpoint": "https://api.deepseek.com/v1/chat/completions",
  "simpleTranslator.apiKey": "sk-xxxxx",
  "simpleTranslator.model": "deepseek-chat"
}
```

### 示例 3：API2D 中转站
```json
{
  "simpleTranslator.engine": "openai-compatible",
  "simpleTranslator.apiEndpoint": "https://oa.api2d.net/v1/chat/completions",
  "simpleTranslator.apiKey": "fk-xxxxx",
  "simpleTranslator.model": "gpt-4o-mini"
}
```

### 示例 4：自建反向代理
```json
{
  "simpleTranslator.engine": "openai-compatible",
  "simpleTranslator.apiEndpoint": "https://your-proxy.com/v1/chat/completions",
  "simpleTranslator.apiKey": "your-key",
  "simpleTranslator.model": "gpt-4"
}
```

## 🛠️ 开发说明

```bash
# 克隆项目
git clone <your-repo>

# 安装依赖
npm install

# 编译
npm run compile

# 监听模式（自动编译）
npm run watch

# 调试
# 在 VSCode 中按 F5
```

## 📂 项目结构

```
vscode-translator-extension/
├── src/
│   ├── extension.ts      # 主扩展逻辑
│   └── engines.ts        # 翻译引擎实现
├── out/                  # 编译输出
├── package.json          # 插件配置和依赖
├── tsconfig.json         # TypeScript 配置
└── README.md            # 说明文档
```

## ❓ 常见问题

**Q: 本地 AI 模型翻译质量如何？**  
A: 使用 Qwen2.5 7B 或更大的模型，翻译质量接近 GPT-3.5，完全够用。

**Q: 中转站安全吗？**  
A: 选择知名中转站通常没问题，但避免翻译敏感信息。对隐私要求高请用本地模型。

**Q: 翻译速度慢怎么办？**  
A: 本地模型取决于电脑性能，云端 API 取决于网络。可以尝试更换引擎或使用更小的模型。

**Q: 如何切换引擎？**  
A: 随时按 `Ctrl+Shift+P` → "配置翻译服务" 切换，配置立即生效。

**Q: 支持其他语言吗？**  
A: 目前支持中英日韩法德俄，AI 模型理论上支持所有语言，可在设置中自定义。

**Q: 如何查看当前使用的引擎？**  
A: 翻译面板左上角显示当前引擎名称。

## 📄 许可证

MIT

## 👨‍💻 作者

xuny

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**享受翻译！如有问题请提 Issue。**
