# Simple Translator - Multi-Engine Translation Plugin

[中文文档](README.md) | English

A powerful VSCode translation plugin that supports local AI, cloud AI, and traditional translation APIs, shown as a sidebar view in the Secondary Side Bar on the right, without taking space from the file explorer.

## 📸 Screenshots

<div align="center">

### Command Palette
![Command Palette](screenshots/01-command-palette.png)

### Select Translation Engine
![Select Engine](screenshots/02-select-engine.png)

### Settings Interface
![Settings](screenshots/03-settings.png)

### Translation Sidebar (Secondary Side Bar)
![Translation Panel](screenshots/04-translation-panel.png)

</div>

## ✨ Features

- 🖥️ **Secondary Side Bar** - The translator lives in the right-hand Secondary Side Bar: code and files on the left, translation on the right
- 🤖 **Local AI Support** - Ollama, LM Studio (completely free)
- ☁️ **Cloud AI Support** - OpenAI, DeepSeek, Qwen, etc.
- 🔄 **Proxy Service Support** - API2D, OpenAI-SB, and other third-party services
- 🌍 **Traditional Translation** - Baidu Translate, Youdao Translate
- ⚙️ **Visual Configuration** - No code modification required, GUI wizard
- 🔐 **Secure Storage** - API keys safely stored in VSCode settings
- ⚡ **Shortcuts** - Ctrl+Enter for quick translation

## 📋 Requirements

- VSCode **1.142.0 or later**
- The Secondary Side Bar uses the undocumented `secondarySidebar` contribution point. It has only been verified on 1.142.0 and may change in future VSCode releases.

## 📦 Installation

### Method 1: From Source

```bash
git clone https://github.com/xunynux/vscode-translator-extension.git
cd vscode-translator-extension
npm install
npm run compile
```

Open in VSCode and press `F5` to launch debug window.

### Method 2: Install from VSIX

```bash
# 1. Clone the repository
git clone https://github.com/xunynux/vscode-translator-extension.git
cd vscode-translator-extension

# 2. Install dependencies
npm install

# 3. Install packaging tool
npm install -g @vscode/vsce

# 4. Package
vsce package
```

Then in VSCode: Extensions → `···` → Install from VSIX

## 🚀 Quick Start

### 1. Configure Translation Service

Press `Ctrl+Shift+P`, type "Configure Translation Service", and select an engine:

#### Local AI (Free)

**Ollama**
```bash
# Install Ollama
curl -fsSL https://ollama.com/install.sh | sh

# Download model
ollama pull qwen2.5:7b

# Start service
ollama serve
```

Then select "Ollama Local Model" in the configuration wizard.

#### Cloud AI

**OpenAI Compatible (supports official/proxy/self-hosted)**

Official:
```json
API Endpoint: https://api.openai.com/v1/chat/completions
API Key: sk-xxxxx
Model: gpt-4o-mini
```

Proxy (for users without access to OpenAI):
```json
API Endpoint: https://api.yourproxy.com/v1
API Key: your-proxy-key
Model: gpt-4o-mini
```

### 2. Open Translation Panel

Press `Ctrl+Shift+P` → "Open Translation Panel"

The panel is shown in the Secondary Side Bar. After a fresh install the Secondary Side Bar is collapsed by default, so it only appears after you run this command.

### 3. Translate

1. Paste or type text in the input box
2. Select source and target languages
3. Click "Translate" or press `Ctrl+Enter`

## 🔧 Supported Engines

| Engine | Type | Cost | Difficulty | Use Case |
|--------|------|------|------------|----------|
| **Ollama** | Local AI | Free | ⭐ Easy | Privacy-focused, no cost |
| **LM Studio** | Local AI | Free | ⭐ Easy | GUI-based, beginner-friendly |
| **OpenAI Official** | Cloud AI | Paid | ⭐⭐ Medium | Best quality |
| **OpenAI Proxy** | Cloud AI | Cheap | ⭐ Easy | For restricted regions |
| **DeepSeek** | Cloud AI | Cheap | ⭐ Easy | High cost-performance |
| **Qwen** | Cloud AI | Cheap | ⭐ Easy | Fast in China |
| **Baidu Translate** | Traditional | Cheap | ⭐⭐ Medium | Simple text translation |

## 📝 Configuration Examples

### Example 1: Local Ollama
```json
{
  "simpleTranslator.engine": "ollama",
  "simpleTranslator.apiEndpoint": "http://localhost:11434/api/generate",
  "simpleTranslator.model": "qwen2.5:7b"
}
```

### Example 2: DeepSeek Official
```json
{
  "simpleTranslator.engine": "openai-compatible",
  "simpleTranslator.apiEndpoint": "https://api.deepseek.com/v1/chat/completions",
  "simpleTranslator.apiKey": "sk-xxxxx",
  "simpleTranslator.model": "deepseek-chat"
}
```

### Example 3: Proxy Service
```json
{
  "simpleTranslator.engine": "openai-compatible",
  "simpleTranslator.apiEndpoint": "https://api.yourproxy.com/v1",
  "simpleTranslator.apiKey": "your-key",
  "simpleTranslator.model": "gpt-4o-mini"
}
```

## 🛠️ Development

```bash
# Clone repository
git clone <your-repo>

# Install dependencies
npm install

# Compile
npm run compile

# Watch mode (auto compile)
npm run watch

# Debug: Press F5 in VSCode
```

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) first.

## 📄 License

[MIT License](LICENSE)

## 🙏 Acknowledgments

Thanks to all AI model providers and open-source community contributors.

## ❓ FAQ

**Q: How is the translation quality of local AI models?**  
A: Using Qwen2.5 7B or larger models, the quality is close to GPT-3.5, sufficient for most cases.

**Q: Are proxy services safe?**  
A: Choose reputable proxy services, but avoid translating sensitive information. Use local models for privacy-critical content.

**Q: Slow translation speed?**  
A: Local models depend on computer performance, cloud APIs depend on network. Try switching engines or using smaller models.

**Q: How to switch engines?**  
A: Press `Ctrl+Shift+P` → "Configure Translation Service" anytime. Changes take effect immediately.

---

**Enjoy translating! Please submit Issues for any problems.**
