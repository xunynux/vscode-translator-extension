# 快速开始指南

## 1. 安装插件

从 GitHub Releases 下载 `.vsix` 文件，或从源码编译：

```bash
git clone https://github.com/yourusername/vscode-translator-extension.git
cd vscode-translator-extension
npm install
npm run compile
```

在 VSCode 中按 F5 启动调试。

## 2. 配置翻译服务（3 种方式）

### 方式 1：使用配置向导（推荐）

1. 按 `Ctrl+Shift+P`
2. 输入 "配置翻译服务"
3. 选择引擎并按提示填写

### 方式 2：在设置界面配置

1. 按 `Ctrl+,` 打开设置
2. 搜索 "Simple Translator"
3. 填写配置项

### 方式 3：编辑 settings.json

按 `Ctrl+Shift+P` → "首选项：打开设置(JSON)"，添加：

```json
{
  "simpleTranslator.engine": "openai-compatible",
  "simpleTranslator.apiEndpoint": "https://api.example.com/v1",
  "simpleTranslator.apiKey": "your-key",
  "simpleTranslator.model": "gpt-4o-mini"
}
```

## 3. 开始翻译

1. 按 `Ctrl+Shift+P` → "打开翻译面板"
2. 输入或粘贴文本
3. 点击"翻译"或按 `Ctrl+Enter`

## 常用引擎配置示例

### Ollama（本地，免费）
```json
{
  "simpleTranslator.engine": "ollama",
  "simpleTranslator.apiEndpoint": "http://localhost:11434/api/generate",
  "simpleTranslator.model": "qwen2.5:7b"
}
```

### DeepSeek（云端，便宜）
```json
{
  "simpleTranslator.engine": "openai-compatible",
  "simpleTranslator.apiEndpoint": "https://api.deepseek.com/v1/chat/completions",
  "simpleTranslator.apiKey": "sk-xxxxx",
  "simpleTranslator.model": "deepseek-chat"
}
```

### 中转站（适合国内用户）
```json
{
  "simpleTranslator.engine": "openai-compatible",
  "simpleTranslator.apiEndpoint": "https://your-proxy.com/v1",
  "simpleTranslator.apiKey": "your-key",
  "simpleTranslator.model": "gpt-4o-mini"
}
```

## 提示

- API 地址以 `/v1` 结尾会自动补全为 `/v1/chat/completions`
- 配置修改后立即生效，无需重启
- 面板右上角可快速打开配置
- 查看调试控制台可以看到详细日志

## 需要帮助？

- 查看完整 [README.md](README.md)
- 提交 [Issue](https://github.com/yourusername/vscode-translator-extension/issues)
