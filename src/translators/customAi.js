import { registerTranslator } from './registry.js';
import { requestStApiCompletion } from '../core/stApi.js';

export const stApiTranslator = registerTranslator({
  id: 'st-api',
  name: 'ST-API 语境翻译',
  description: '使用 ST-API 渠道进行高质量语境翻译',
  async translate(text, { from, to = '简体中文', context, config }) {
    const systemPrompt = `You are a literary translator. Translate the user's ${from || 'foreign'} text into natural, fluent ${to === 'zh-CN' ? 'Simplified Chinese' : to}. Preserve tone, emotion, and character voice. Output ONLY the translation without explanation.`;
    const userPrompt = context && context !== text
      ? `Context:\n${context}\n\nTranslate this text:\n${text}`
      : text;

    return await requestStApiCompletion(
      [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      config,
      { temperature: 0.2, maxTokens: 2048 }
    );
  },
});
