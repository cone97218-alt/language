import { registerDictionary, normalizePos } from './registry.js';
import { requestStApiCompletion } from '../core/stApi.js';

async function requestAiDict(prompt, config) {
  return await requestStApiCompletion(
    [
      {
        role: 'system',
        content:
          'You are a concise multilingual dictionary. Respond ONLY in valid JSON: {"phonetic":"","reading":"","pos":"noun|verb|adjective|adverb|expression|other","briefCn":"","definitions":[{"cn":"","text":"","example":""}]}',
      },
      { role: 'user', content: prompt },
    ],
    config,
    { temperature: 0.2, maxTokens: 1024 }
  );
}

export const aiContextDictionary = registerDictionary({
  id: 'ai-context',
  name: 'AI 精讲',
  description: '使用 ST-API 结合当前句子解析词性与语境含义',
  languages: ['*'],
  async lookup(word, { langDef, context, config }) {
    const prompt = [
      `Language: ${langDef?.name || 'Foreign'} (${langDef?.nativeName || ''})`,
      `Word: ${word}`,
      context ? `Sentence context: "${context}"` : '',
      'Give the base form/reading/IPA, part of speech, exact Chinese meaning in this context, a concise explanation, and one short example.',
    ]
      .filter(Boolean)
      .join('\n');

    const raw = await requestAiDict(prompt, config);
    const jsonMatch = String(raw).match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('AI 词典返回格式无法解析');
    const parsed = JSON.parse(jsonMatch[0]);

    const defs = Array.isArray(parsed.definitions)
      ? parsed.definitions.slice(0, 3).map((d) => ({
          cn: d.cn || '',
          text: d.text || '',
          example: d.example || '',
        }))
      : [{ cn: parsed.briefCn || '', text: '', example: '' }];

    return {
      word,
      phonetic: parsed.phonetic || '',
      reading: parsed.reading || '',
      audioUrl: '',
      briefCn: parsed.briefCn || defs[0]?.cn || '',
      tags: ['AI 语境解析'],
      meanings: [
        {
          pos: parsed.pos || 'expression',
          posInfo: normalizePos(parsed.pos),
          definitions: defs,
        },
      ],
    };
  },
});
