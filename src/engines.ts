import axios from 'axios';
import * as crypto from 'crypto';

// 翻译引擎接口
export interface TranslationEngine {
  name: string;
  translate(text: string, from: string, to: string): Promise<string>;
}

// Ollama 本地引擎
export class OllamaEngine implements TranslationEngine {
  name = 'Ollama';

  constructor(
    private endpoint: string,
    private model: string
  ) {}

  async translate(text: string, from: string, to: string): Promise<string> {
    try {
      const targetLang = this.getLanguageName(to);
      const prompt = `请将以下文本翻译成${targetLang}，只返回翻译结果，不要有任何解释：\n\n${text}`;

      const response = await axios.post(this.endpoint, {
        model: this.model,
        prompt: prompt,
        stream: false
      }, { timeout: 30000 });

      return response.data.response || '翻译失败';
    } catch (error: any) {
      throw new Error(`Ollama 翻译失败: ${error.message}`);
    }
  }

  private getLanguageName(code: string): string {
    const langMap: { [key: string]: string } = {
      'zh': '中文', 'en': '英文', 'ja': '日文',
      'ko': '韩文', 'fr': '法文', 'de': '德文', 'ru': '俄文'
    };
    return langMap[code] || '中文';
  }
}

// LM Studio 引擎
export class LMStudioEngine implements TranslationEngine {
  name = 'LM Studio';

  constructor(
    private endpoint: string,
    private model: string
  ) {}

  async translate(text: string, from: string, to: string): Promise<string> {
    try {
      const targetLang = this.getLanguageName(to);

      const response = await axios.post(this.endpoint, {
        model: this.model,
        messages: [
          {
            role: 'user',
            content: `请将以下文本翻译成${targetLang}，只返回翻译结果：\n\n${text}`
          }
        ],
        temperature: 0.3
      }, { timeout: 30000 });

      return response.data.choices[0].message.content || '翻译失败';
    } catch (error: any) {
      throw new Error(`LM Studio 翻译失败: ${error.message}`);
    }
  }

  private getLanguageName(code: string): string {
    const langMap: { [key: string]: string } = {
      'zh': '中文', 'en': '英文', 'ja': '日文',
      'ko': '韩文', 'fr': '法文', 'de': '德文', 'ru': '俄文'
    };
    return langMap[code] || '中文';
  }
}

// OpenAI 兼容引擎 (支持官方/中转站/DeepSeek/千问等)
export class OpenAICompatibleEngine implements TranslationEngine {
  name = 'OpenAI Compatible';
  private fullEndpoint: string;

  constructor(
    private endpoint: string,
    private apiKey: string,
    private model: string
  ) {
    // 自动补全路径：如果以 /v1 结尾，自动添加 /chat/completions
    if (endpoint.endsWith('/v1') || endpoint.endsWith('/v1/')) {
      this.fullEndpoint = endpoint.replace(/\/*$/, '') + '/chat/completions';
    } else if (!endpoint.includes('/chat/completions')) {
      // 如果完全没有 /chat/completions，也自动添加
      this.fullEndpoint = endpoint.replace(/\/*$/, '') + '/v1/chat/completions';
    } else {
      this.fullEndpoint = endpoint;
    }
    console.log('OpenAI 兼容引擎初始化，原始地址:', endpoint, '实际地址:', this.fullEndpoint);
  }

  async translate(text: string, from: string, to: string): Promise<string> {
    try {
      const targetLang = this.getLanguageName(to);

      console.log('发送请求到:', this.fullEndpoint);
      console.log('使用模型:', this.model);

      const response = await axios.post(this.fullEndpoint, {
        model: this.model,
        messages: [
          {
            role: 'system',
            content: '你是一个专业的翻译助手，只返回翻译结果，不要有任何解释。'
          },
          {
            role: 'user',
            content: `请将以下文本翻译成${targetLang}：\n\n${text}`
          }
        ],
        temperature: 0.3
      }, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        timeout: 30000
      });

      console.log('API 响应:', JSON.stringify(response.data, null, 2));

      // 检查响应格式
      if (!response.data) {
        throw new Error('API 返回空数据');
      }

      if (!response.data.choices || !Array.isArray(response.data.choices)) {
        throw new Error(`API 返回格式错误，期望 choices 数组，实际收到: ${JSON.stringify(response.data)}`);
      }

      if (response.data.choices.length === 0) {
        throw new Error('API 返回的 choices 数组为空');
      }

      const choice = response.data.choices[0];
      if (!choice.message || !choice.message.content) {
        throw new Error(`API 返回格式错误，缺少 message.content: ${JSON.stringify(choice)}`);
      }

      return choice.message.content.trim() || '翻译失败';
    } catch (error: any) {
      console.error('翻译错误:', error);
      if (error.response) {
        const errorMsg = error.response.data?.error?.message || error.response.data?.message || JSON.stringify(error.response.data);
        throw new Error(`API 错误 (${error.response.status}): ${errorMsg}`);
      }
      throw new Error(`请求失败: ${error.message}`);
    }
  }

  private getLanguageName(code: string): string {
    const langMap: { [key: string]: string } = {
      'zh': '中文', 'en': '英文', 'ja': '日文',
      'ko': '韩文', 'fr': '法文', 'de': '德文', 'ru': '俄文'
    };
    return langMap[code] || '中文';
  }
}

// 百度翻译引擎
export class BaiduEngine implements TranslationEngine {
  name = '百度翻译';

  constructor(
    private appId: string,
    private secretKey: string
  ) {}

  async translate(text: string, from: string, to: string): Promise<string> {
    try {
      const salt = Date.now().toString();
      const sign = crypto
        .createHash('md5')
        .update(this.appId + text + salt + this.secretKey)
        .digest('hex');

      const response = await axios.get('https://fanyi-api.baidu.com/api/trans/vip/translate', {
        params: {
          q: text,
          from: from === 'auto' ? 'auto' : from,
          to: to,
          appid: this.appId,
          salt: salt,
          sign: sign
        },
        timeout: 10000
      });

      if (response.data && response.data.trans_result) {
        return response.data.trans_result.map((item: any) => item.dst).join('\n');
      } else {
        throw new Error('百度翻译返回格式错误');
      }
    } catch (error: any) {
      throw new Error(`百度翻译失败: ${error.message}`);
    }
  }
}

// 模拟翻译引擎 (当配置为空时使用)
export class MockEngine implements TranslationEngine {
  name = '模拟翻译';

  async translate(text: string, from: string, to: string): Promise<string> {
    return `[模拟翻译] ${text}\n\n提示：请配置翻译服务以使用真实翻译。\n\n配置步骤：\n1. 按 Ctrl+Shift+P\n2. 输入 "配置翻译服务"\n3. 或在设置中搜索 "Simple Translator"`;
  }
}
