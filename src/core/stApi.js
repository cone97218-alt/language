// 只读读取 ST-API (extensionSettings['apiVault'].profiles)，并通过酒馆服务端代理发起 LLM 请求
import { getHostWindow, getSillyTavernContext } from './host.js';

const GENERATE_URL = '/api/backends/chat-completions/generate';

function normalizeBaseUrl(url) {
  const u = String(url || '').trim().replace(/\/+$/, '');
  if (!u) return '';
  if (/\/chat\/completions$/i.test(u)) return u.replace(/\/chat\/completions$/i, '');
  if (/^https?:\/\/[^/?#]+$/i.test(u)) return `${u}/v1`;
  return u;
}

export function listStApiProfiles() {
  const ctx = getSillyTavernContext();
  const raw = ctx?.extensionSettings?.apiVault?.profiles;
  if (!Array.isArray(raw)) return [];
  const out = [];
  const seen = new Set();
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const id = String(item.id || '').trim();
    const url = String(item.url || '').trim();
    if (!id || !url || seen.has(id)) continue;
    seen.add(id);
    const models = Array.isArray(item.models)
      ? Array.from(new Set(item.models.filter((m) => typeof m === 'string' && m.trim()).map((m) => m.trim())))
      : [];
    const model = String(item.model || '').trim() || models[0] || '';
    out.push({
      id,
      name: String(item.name || url).trim(),
      url,
      key: String(item.key || '').trim(),
      model,
      models,
    });
  }
  return out;
}

export function resolveStApiChannel(config) {
  const profiles = listStApiProfiles();
  if (!profiles.length) return null;
  const route = getSillyTavernContext()?.extensionSettings?.apiVault?.extensionRoutes?.language;
  const routePid = typeof route?.profileId === 'string' ? route.profileId.trim() : '';
  const routeModel = typeof route?.model === 'string' ? route.model.trim() : '';
  const stApiCfg = config?.stApi || {};
  const id = routePid || String(stApiCfg.profileId || '').trim();
  const profile = (id ? profiles.find((p) => p.id === id) : null) || profiles[0];
  const model = routeModel || String(stApiCfg.model || '').trim() || profile.model || profile.models[0] || '';
  return {
    id: profile.id,
    name: profile.name,
    url: profile.url,
    key: profile.key,
    model,
  };
}

export async function requestStApiCompletion(messages, config, { temperature = 0.2, maxTokens = 2048 } = {}) {
  const ctx = getSillyTavernContext();
  if (!ctx) throw new Error('SillyTavern 上下文不可用');
  const ch = resolveStApiChannel(config);
  if (!ch) throw new Error('未检测到 ST-API 渠道，请先在 ST-API 中添加渠道');
  if (!ch.url || !ch.model) {
    throw new Error('所选 ST-API 渠道缺少地址或模型，请在设置或 ST-API 中选择模型');
  }

  const hostWin = getHostWindow();
  const headers = typeof ctx.getRequestHeaders === 'function'
    ? ctx.getRequestHeaders()
    : { 'Content-Type': 'application/json' };

  const resp = await hostWin.fetch(GENERATE_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      chat_completion_source: 'openai',
      reverse_proxy: normalizeBaseUrl(ch.url),
      proxy_password: ch.key || '',
      model: ch.model,
      messages,
      temperature,
      max_tokens: maxTokens,
      stream: false,
    }),
  });
  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    const keyHint = resp.status === 401 && !ch.key ? '（该 ST-API 渠道缺少明文密钥，请在 ST-API 中补填）' : '';
    throw new Error(`ST-API 请求失败 (${resp.status})${keyHint}：${errText.slice(0, 200)}`);
  }
  const data = await resp.json().catch(() => null);
  if (data?.error) throw new Error(data.error.message || 'ST-API 返回错误');
  const msg = data?.choices?.[0]?.message;
  const content =
    (typeof msg?.content === 'string' ? msg.content : '') ||
    (typeof data?.choices?.[0]?.text === 'string' ? data.choices[0].text : '') ||
    (typeof data?.content === 'string' ? data.content : '') ||
    (typeof msg?.reasoning === 'string' ? msg.reasoning : '') ||
    (typeof msg?.reasoning_content === 'string' ? msg.reasoning_content : '');
  const trimmed = content.trim();
  if (!trimmed) throw new Error('ST-API 未返回内容');
  return trimmed;
}

export function pushLanguageRouteToStApi(stApiCfg) {
  const ctx = getSillyTavernContext();
  const vault = ctx?.extensionSettings?.apiVault;
  if (!vault || typeof vault !== 'object') return;
  if (!vault.extensionRoutes || typeof vault.extensionRoutes !== 'object') vault.extensionRoutes = {};
  const nextPid = String(stApiCfg?.profileId || '').trim();
  const nextModel = String(stApiCfg?.model || '').trim();
  const prev = vault.extensionRoutes.language;
  if (prev?.profileId === nextPid && prev?.model === nextModel) return;
  vault.extensionRoutes.language = { profileId: nextPid, model: nextModel };
  ctx?.saveSettingsDebounced?.();
  try {
    getHostWindow().dispatchEvent(new CustomEvent('stapi:route-updated-from-ext', {
      detail: { extId: 'language', profileId: nextPid, model: nextModel },
    }));
  } catch { /* ignore */ }
}

export function registerLanguageStApiConsumer({ getConfig, updateConfig, syncConfigToState }) {
  const host = getHostWindow();
  const ctx = getSillyTavernContext();
  const route = ctx?.extensionSettings?.apiVault?.extensionRoutes?.language;
  if (route && typeof route === 'object') {
    const rPid = typeof route.profileId === 'string' ? route.profileId.trim() : '';
    const rModel = typeof route.model === 'string' ? route.model.trim() : '';
    if (rPid || rModel) {
      updateConfig({ stApi: { profileId: rPid, model: rModel } });
      syncConfigToState?.();
    }
  }
  const reg = (host.__STAPI_CONSUMERS__ ||= {});
  const entry = {
    id: 'language',
    name: '外语学习',
    desc: '语境翻译 · AI 精讲词典',
    icon: 'fa-language',
    order: 50,
    getRoute: () => {
      const cfg = getConfig()?.stApi || {};
      return {
        profileId: String(cfg.profileId || '').trim(),
        model: String(cfg.model || '').trim(),
      };
    },
    onRouteChange: (next) => {
      const profileId = typeof next?.profileId === 'string' ? next.profileId.trim() : '';
      const model = typeof next?.model === 'string' ? next.model.trim() : '';
      updateConfig({ stApi: { profileId, model } });
      syncConfigToState?.();
    },
  };
  reg.language = entry;
  try { host.dispatchEvent(new CustomEvent('stapi:consumers-changed')); } catch { /* ignore */ }
  return () => {
    if (host.__STAPI_CONSUMERS__?.language === entry) {
      delete host.__STAPI_CONSUMERS__.language;
      try { host.dispatchEvent(new CustomEvent('stapi:consumers-changed')); } catch { /* ignore */ }
    }
  };
}
