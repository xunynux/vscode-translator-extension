import * as vscode from 'vscode';
import {
  TranslationEngine,
  OllamaEngine,
  LMStudioEngine,
  OpenAICompatibleEngine,
  BaiduEngine,
  MockEngine
} from './engines';

export function activate(context: vscode.ExtensionContext) {
  console.log('Simple Translator 插件已激活');

  // 打开翻译面板命令
  let openPanelCommand = vscode.commands.registerCommand('simpleTranslator.openPanel', () => {
    TranslatorPanel.createOrShow(context.extensionUri);
  });

  // 配置翻译服务命令
  let configureCommand = vscode.commands.registerCommand('simpleTranslator.configureEngine', async () => {
    await showConfigurationWizard();
  });

  context.subscriptions.push(openPanelCommand, configureCommand);
}

export function deactivate() {}

// 配置向导
async function showConfigurationWizard() {
  const engineChoice = await vscode.window.showQuickPick([
    {
      label: '$(server) Ollama 本地模型',
      description: '免费，需本地运行 Ollama',
      value: 'ollama'
    },
    {
      label: '$(server) LM Studio 本地模型',
      description: '免费，需本地运行 LM Studio',
      value: 'lmstudio'
    },
    {
      label: '$(cloud) OpenAI 兼容 API',
      description: '支持官方/中转站/自建代理',
      value: 'openai-compatible'
    },
    {
      label: '$(cloud) DeepSeek 官方',
      description: '需 API Key，性价比高',
      value: 'deepseek'
    },
    {
      label: '$(cloud) 通义千问官方',
      description: '需 API Key，国内访问快',
      value: 'qwen'
    },
    {
      label: '$(globe) 百度翻译',
      description: '传统翻译 API',
      value: 'baidu'
    }
  ], {
    placeHolder: '选择翻译引擎类型'
  });

  if (!engineChoice) return;

  const config = vscode.workspace.getConfiguration('simpleTranslator');

  switch (engineChoice.value) {
    case 'ollama':
      await config.update('engine', 'ollama', vscode.ConfigurationTarget.Global);
      await config.update('apiEndpoint', 'http://localhost:11434/api/generate', vscode.ConfigurationTarget.Global);
      await config.update('model', 'qwen2.5:7b', vscode.ConfigurationTarget.Global);
      vscode.window.showInformationMessage('已配置 Ollama。确保 Ollama 已启动：ollama serve');
      break;

    case 'lmstudio':
      await config.update('engine', 'lmstudio', vscode.ConfigurationTarget.Global);
      await config.update('apiEndpoint', 'http://localhost:1234/v1/chat/completions', vscode.ConfigurationTarget.Global);
      await config.update('model', 'local-model', vscode.ConfigurationTarget.Global);
      vscode.window.showInformationMessage('已配置 LM Studio。确保 LM Studio 服务器已启动。');
      break;

    case 'openai-compatible':
      const endpoint = await vscode.window.showInputBox({
        prompt: '输入 API 地址',
        placeHolder: 'https://api.openai.com/v1/chat/completions 或中转站地址',
        value: 'https://api.openai.com/v1/chat/completions'
      });
      if (!endpoint) return;

      const apiKey = await vscode.window.showInputBox({
        prompt: '输入 API Key',
        placeHolder: 'sk-xxxxxx',
        password: true
      });
      if (!apiKey) return;

      const model = await vscode.window.showInputBox({
        prompt: '输入模型名称',
        placeHolder: 'gpt-4o-mini',
        value: 'gpt-4o-mini'
      });
      if (!model) return;

      await config.update('engine', 'openai-compatible', vscode.ConfigurationTarget.Global);
      await config.update('apiEndpoint', endpoint, vscode.ConfigurationTarget.Global);
      await config.update('apiKey', apiKey, vscode.ConfigurationTarget.Global);
      await config.update('model', model, vscode.ConfigurationTarget.Global);
      vscode.window.showInformationMessage('已配置 OpenAI 兼容 API');
      break;

    case 'deepseek':
      const deepseekKey = await vscode.window.showInputBox({
        prompt: '输入 DeepSeek API Key (访问 https://platform.deepseek.com/ 获取)',
        placeHolder: 'sk-xxxxxx',
        password: true
      });
      if (!deepseekKey) return;

      await config.update('engine', 'openai-compatible', vscode.ConfigurationTarget.Global);
      await config.update('apiEndpoint', 'https://api.deepseek.com/v1/chat/completions', vscode.ConfigurationTarget.Global);
      await config.update('apiKey', deepseekKey, vscode.ConfigurationTarget.Global);
      await config.update('model', 'deepseek-chat', vscode.ConfigurationTarget.Global);
      vscode.window.showInformationMessage('已配置 DeepSeek');
      break;

    case 'qwen':
      const qwenKey = await vscode.window.showInputBox({
        prompt: '输入通义千问 API Key (访问 https://dashscope.aliyun.com/ 获取)',
        placeHolder: 'sk-xxxxxx',
        password: true
      });
      if (!qwenKey) return;

      await config.update('engine', 'openai-compatible', vscode.ConfigurationTarget.Global);
      await config.update('apiEndpoint', 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions', vscode.ConfigurationTarget.Global);
      await config.update('apiKey', qwenKey, vscode.ConfigurationTarget.Global);
      await config.update('model', 'qwen-turbo', vscode.ConfigurationTarget.Global);
      vscode.window.showInformationMessage('已配置通义千问');
      break;

    case 'baidu':
      const appId = await vscode.window.showInputBox({
        prompt: '输入百度翻译 APP ID',
        placeHolder: '访问 https://fanyi-api.baidu.com/ 获取'
      });
      if (!appId) return;

      const secretKey = await vscode.window.showInputBox({
        prompt: '输入百度翻译密钥',
        password: true
      });
      if (!secretKey) return;

      await config.update('engine', 'baidu', vscode.ConfigurationTarget.Global);
      await config.update('baiduAppId', appId, vscode.ConfigurationTarget.Global);
      await config.update('baiduSecretKey', secretKey, vscode.ConfigurationTarget.Global);
      vscode.window.showInformationMessage('已配置百度翻译');
      break;
  }
}

// 创建翻译引擎
function createEngine(): TranslationEngine {
  const config = vscode.workspace.getConfiguration('simpleTranslator');
  const engineType = config.get<string>('engine') || 'ollama';
  const apiKey = config.get<string>('apiKey') || '';
  const apiEndpoint = config.get<string>('apiEndpoint') || '';
  const model = config.get<string>('model') || '';

  switch (engineType) {
    case 'ollama':
      return new OllamaEngine(
        apiEndpoint || 'http://localhost:11434/api/generate',
        model || 'qwen2.5:7b'
      );

    case 'lmstudio':
      return new LMStudioEngine(
        apiEndpoint || 'http://localhost:1234/v1/chat/completions',
        model || 'local-model'
      );

    case 'openai-compatible':
    case 'deepseek':
    case 'qwen':
      if (!apiKey) {
        vscode.window.showWarningMessage('请先配置 API Key');
        return new MockEngine();
      }
      return new OpenAICompatibleEngine(apiEndpoint, apiKey, model);

    case 'baidu':
      const baiduAppId = config.get<string>('baiduAppId') || '';
      const baiduSecretKey = config.get<string>('baiduSecretKey') || '';
      if (!baiduAppId || !baiduSecretKey) {
        vscode.window.showWarningMessage('请先配置百度翻译');
        return new MockEngine();
      }
      return new BaiduEngine(baiduAppId, baiduSecretKey);

    default:
      return new MockEngine();
  }
}

class TranslatorPanel {
  public static currentPanel: TranslatorPanel | undefined;
  private readonly _panel: vscode.WebviewPanel;
  private _disposables: vscode.Disposable[] = [];
  private _engine: TranslationEngine;

  public static createOrShow(extensionUri: vscode.Uri) {
    const column = vscode.ViewColumn.Two;

    if (TranslatorPanel.currentPanel) {
      TranslatorPanel.currentPanel._panel.reveal(column);
      return;
    }

    const panel = vscode.window.createWebviewPanel(
      'simpleTranslator',
      '翻译器',
      column,
      {
        enableScripts: true,
        retainContextWhenHidden: true
      }
    );

    TranslatorPanel.currentPanel = new TranslatorPanel(panel);
  }

  private constructor(panel: vscode.WebviewPanel) {
    this._panel = panel;
    this._engine = createEngine();
    this._panel.webview.html = this._getHtmlContent();

    this._panel.onDidDispose(() => this.dispose(), null, this._disposables);

    this._panel.webview.onDidReceiveMessage(
      async (message) => {
        console.log('收到消息:', message);
        switch (message.command) {
          case 'translate':
            try {
              this._engine = createEngine(); // 每次翻译时重新加载配置
              const result = await this._engine.translate(message.text, message.from, message.to);
              console.log('翻译结果:', result);
              this._panel.webview.postMessage({
                command: 'showResult',
                text: result
              });
            } catch (error: any) {
              console.error('翻译出错:', error);
              this._panel.webview.postMessage({
                command: 'showResult',
                text: `❌ ${error.message}`
              });
            }
            return;

          case 'configure':
            vscode.commands.executeCommand('simpleTranslator.configureEngine');
            return;
        }
      },
      null,
      this._disposables
    );
  }

  private _getHtmlContent(): string {
    const config = vscode.workspace.getConfiguration('simpleTranslator');
    const engineType = config.get<string>('engine') || 'ollama';
    const engineName = this.getEngineName(engineType);

    return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>翻译器</title>
  <style>
    body {
      padding: 20px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background-color: var(--vscode-editor-background);
      color: var(--vscode-editor-foreground);
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      padding-bottom: 10px;
      border-bottom: 1px solid var(--vscode-panel-border);
    }

    h2 {
      margin: 0;
      color: var(--vscode-editor-foreground);
    }

    .engine-info {
      font-size: 12px;
      color: var(--vscode-descriptionForeground);
    }

    .config-btn {
      padding: 5px 15px;
      font-size: 12px;
      background-color: var(--vscode-button-secondaryBackground);
      color: var(--vscode-button-secondaryForeground);
      border: none;
      border-radius: 3px;
      cursor: pointer;
    }

    .config-btn:hover {
      background-color: var(--vscode-button-secondaryHoverBackground);
    }

    .container {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    .language-selector {
      display: flex;
      gap: 10px;
      align-items: center;
    }

    select {
      padding: 5px 10px;
      background-color: var(--vscode-input-background);
      color: var(--vscode-input-foreground);
      border: 1px solid var(--vscode-input-border);
      border-radius: 3px;
      font-size: 14px;
    }

    textarea {
      width: 100%;
      min-height: 150px;
      padding: 10px;
      font-size: 14px;
      font-family: inherit;
      background-color: var(--vscode-input-background);
      color: var(--vscode-input-foreground);
      border: 1px solid var(--vscode-input-border);
      border-radius: 3px;
      resize: vertical;
      box-sizing: border-box;
    }

    textarea:focus {
      outline: 1px solid var(--vscode-focusBorder);
    }

    button.translate-btn {
      padding: 10px 20px;
      font-size: 14px;
      background-color: var(--vscode-button-background);
      color: var(--vscode-button-foreground);
      border: none;
      border-radius: 3px;
      cursor: pointer;
      transition: background-color 0.2s;
    }

    button.translate-btn:hover {
      background-color: var(--vscode-button-hoverBackground);
    }

    .result-area {
      background-color: var(--vscode-editor-background);
      border: 1px solid var(--vscode-panel-border);
      border-radius: 3px;
      padding: 15px;
      min-height: 100px;
      white-space: pre-wrap;
      word-wrap: break-word;
    }

    .label {
      font-weight: bold;
      margin-bottom: 5px;
      color: var(--vscode-foreground);
    }

    .arrow {
      font-size: 20px;
      color: var(--vscode-descriptionForeground);
    }

    .shortcut-hint {
      font-size: 12px;
      color: var(--vscode-descriptionForeground);
      margin-top: 5px;
    }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <h2>🌐 翻译器</h2>
      <div class="engine-info">当前引擎: ${engineName}</div>
    </div>
    <button class="config-btn" onclick="configure()">⚙️ 配置</button>
  </div>

  <div class="container">
    <div class="language-selector">
      <select id="fromLang">
        <option value="auto">自动检测</option>
        <option value="en">英文</option>
        <option value="zh">中文</option>
        <option value="ja">日文</option>
        <option value="ko">韩文</option>
        <option value="fr">法文</option>
        <option value="de">德文</option>
        <option value="ru">俄文</option>
      </select>

      <span class="arrow">→</span>

      <select id="toLang">
        <option value="zh">中文</option>
        <option value="en">英文</option>
        <option value="ja">日文</option>
        <option value="ko">韩文</option>
        <option value="fr">法文</option>
        <option value="de">德文</option>
        <option value="ru">俄文</option>
      </select>
    </div>

    <div>
      <div class="label">输入文本：</div>
      <textarea id="inputText" placeholder="在此输入或粘贴要翻译的文本..."></textarea>
      <div class="shortcut-hint">💡 提示：Ctrl+Enter 快速翻译</div>
    </div>

    <button class="translate-btn" onclick="doTranslate()">翻译</button>

    <div>
      <div class="label">翻译结果：</div>
      <div id="outputText" class="result-area">翻译结果将显示在这里...</div>
    </div>
  </div>

  <script>
    const vscode = acquireVsCodeApi();

    function doTranslate() {
      console.log('翻译函数被调用');
      const text = document.getElementById('inputText').value.trim();
      const from = document.getElementById('fromLang').value;
      const to = document.getElementById('toLang').value;

      console.log('输入文本:', text, '从:', from, '到:', to);

      if (!text) {
        document.getElementById('outputText').innerText = '请输入要翻译的文本';
        return;
      }

      document.getElementById('outputText').innerText = '翻译中...';

      console.log('准备发送消息到扩展');
      vscode.postMessage({
        command: 'translate',
        text: text,
        from: from,
        to: to
      });
      console.log('消息已发送');
    }

    function configure() {
      vscode.postMessage({ command: 'configure' });
    }

    document.getElementById('inputText').addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.key === 'Enter') {
        doTranslate();
      }
    });

    window.addEventListener('message', event => {
      const message = event.data;
      if (message.command === 'showResult') {
        document.getElementById('outputText').innerText = message.text;
      }
    });
  </script>
</body>
</html>`;
  }

  private getEngineName(type: string): string {
    const names: { [key: string]: string } = {
      'ollama': 'Ollama (本地)',
      'lmstudio': 'LM Studio (本地)',
      'openai-compatible': 'OpenAI 兼容',
      'deepseek': 'DeepSeek',
      'qwen': '通义千问',
      'baidu': '百度翻译'
    };
    return names[type] || '未配置';
  }

  public dispose() {
    TranslatorPanel.currentPanel = undefined;
    this._panel.dispose();
    while (this._disposables.length) {
      const disposable = this._disposables.pop();
      if (disposable) {
        disposable.dispose();
      }
    }
  }
}
