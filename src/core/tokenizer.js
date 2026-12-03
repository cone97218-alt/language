import { getConfig, getEffectiveExcludeSelectors } from '../config.js';
import { getLanguage } from '../languages/registry.js';
import { getHostDocument } from './host.js';

/**
 * 安全判断元素是否命中用户或系统的排除名单（兼容任意标签名与 CSS 选择器）
 */
export function isElementExcluded(el, selectors) {
  if (!el || el.nodeType !== 1) return false;
  const tagLower = el.tagName ? el.tagName.toLowerCase() : '';
  for (const rawSel of selectors) {
    if (!rawSel) continue;
    if (/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(rawSel)) {
      if (tagLower === rawSel.toLowerCase()) return true;
      continue;
    }
    try {
      if (el.matches(rawSel)) return true;
    } catch {
      // ignore invalid selector
    }
  }
  return false;
}

export function isInsideExcluded(node, root, selectors) {
  let cur = node.nodeType === 1 ? node : node.parentElement;
  while (cur && cur !== root) {
    if (isElementExcluded(cur, selectors)) return true;
    cur = cur.parentElement;
  }
  return false;
}

/**
 * 清理旧版遗留的 span.tl-word，100% 还原酒馆原生 DOM
 */
export function untokenizeElement(root) {
  if (!root) return;
  if (!root.dataset?.tlTokenizedLang && !root.querySelector('span.tl-word')) return;
  const words = root.querySelectorAll('span.tl-word');
  for (const span of words) {
    const textNode = root.ownerDocument.createTextNode(span.textContent || '');
    span.replaceWith(textNode);
  }
  root.normalize();
  delete root.dataset.tlTokenizedLang;
  delete root.dataset.tlExcludeHash;
}

/**
 * 获取屏幕坐标 (x, y) 处的文本节点与字符偏移（参考 Yomitan / 10ten 零 DOM 侵入架构）
 */
function getCaretAtPoint(doc, x, y) {
  if (typeof doc.caretPositionFromPoint === 'function') {
    const pos = doc.caretPositionFromPoint(x, y);
    if (pos && pos.offsetNode) {
      return { node: pos.offsetNode, offset: pos.offset };
    }
  }
  if (typeof doc.caretRangeFromPoint === 'function') {
    const range = doc.caretRangeFromPoint(x, y);
    if (range && range.startContainer) {
      return { node: range.startContainer, offset: range.startOffset };
    }
  }
  return null;
}

/**
 * 在单个文本节点中，根据点击偏移定位命中的单词区间 [start, end]
 */
function findWordTokenAtOffset(text, offset, langDef) {
  const tokens = langDef.tokenize(text);
  if (!tokens || tokens.length === 0) return null;

  let cursor = 0;
  let prevWord = null;

  for (const token of tokens) {
    const len = token.text.length;
    const start = cursor;
    const end = cursor + len;
    cursor = end;

    if (token.isWord) {
      // 命中词内部或左边界
      if (offset >= start && offset < end) {
        return { text: token.text, lookup: token.lookup || token.text, start, end };
      }
      // 命中词右边界（用户手指点在单词最后一个字母右侧边缘）
      if (offset === end) {
        prevWord = { text: token.text, lookup: token.lookup || token.text, start, end };
      }
    }
  }

  return prevWord;
}

/**
 * 提取命中文本区间所在的完整句子（用于整句朗读 / 整句翻译）
 */
export function extractSentenceAroundRange(textNode, wordStart, wordEnd) {
  if (!textNode) return '';
  const parentEl = textNode.parentElement;
  const block =
    parentEl?.closest('p, li, blockquote, div.mes_text, h1, h2, h3, h4, h5, h6') ||
    parentEl;
  if (!block) return textNode.nodeValue || '';

  let fullText = '';
  let targetStart = -1;
  let targetEnd = -1;

  const walker = block.ownerDocument.createTreeWalker(block, 4 /* NodeFilter.SHOW_TEXT */, {
    acceptNode(node) {
      if (node.parentElement?.closest('.tl-trans-block, .tl-mes-footer')) return 2;
      return 1;
    },
  });

  let n;
  while ((n = walker.nextNode())) {
    const val = n.nodeValue || '';
    if (n === textNode && targetStart === -1) {
      targetStart = fullText.length + Math.max(0, wordStart);
      targetEnd = fullText.length + Math.min(val.length, wordEnd);
    }
    fullText += val;
  }

  if (targetStart === -1) return fullText.trim();

  const boundaryRe = /[.!?。！？\n]/;
  let start = targetStart;
  while (start > 0 && !boundaryRe.test(fullText[start - 1])) {
    start--;
  }
  let end = targetEnd;
  while (end < fullText.length && !boundaryRe.test(fullText[end])) {
    end++;
  }
  if (end < fullText.length && /[.!?。！？]/.test(fullText[end])) {
    end++;
  }

  return fullText.slice(start, end).replace(/\s+/g, ' ').trim();
}

/**
 * 零 DOM 侵入坐标取词：
 * 直接根据点击坐标 (clientX, clientY) 从原生文本节点定位单词，
 * 页面 0 额外 span 节点，彻底消除长对话手机端卡顿与漏分词问题。
 */
export function extractWordAtPoint(clientX, clientY) {
  const cfg = getConfig();
  if (!cfg.enabled) return null;

  const doc = getHostDocument();
  const targetEl = doc.elementFromPoint(clientX, clientY);
  if (!targetEl) return null;

  const mesText = targetEl.closest?.('#chat .mes .mes_text');
  if (!mesText) return null;

  // 排除交互控件、译文块、底部图标栏与用户自定义排除选择器
  const selectors = [...getEffectiveExcludeSelectors(cfg), 'a'];
  if (isInsideExcluded(targetEl, mesText, selectors)) return null;

  const caret = getCaretAtPoint(doc, clientX, clientY);
  if (!caret || caret.node.nodeType !== 3 /* TEXT_NODE */) return null;
  if (!mesText.contains(caret.node)) return null;
  if (isInsideExcluded(caret.node, mesText, selectors)) return null;

  const text = caret.node.nodeValue || '';
  if (!text.trim()) return null;

  const langCode = cfg.targetLang || 'en';
  const langDef = getLanguage(langCode);
  if (!langDef) return null;

  const hit = findWordTokenAtOffset(text, caret.offset, langDef);
  if (!hit || !hit.lookup.trim()) return null;

  // 测量精确词框，并校验点击点确实落在单词附近（防止点到行尾大片空白时误触发末尾词）
  const range = doc.createRange();
  range.setStart(caret.node, hit.start);
  range.setEnd(caret.node, hit.end);
  const rect = range.getBoundingClientRect();
  if (!rect || (rect.width === 0 && rect.height === 0)) return null;

  const padX = 14;
  const padY = 12;
  if (
    clientX < rect.left - padX ||
    clientX > rect.right + padX ||
    clientY < rect.top - padY ||
    clientY > rect.bottom + padY
  ) {
    return null;
  }

  return {
    word: hit.text,
    lookup: hit.lookup,
    lang: langCode,
    rect,
    range,
    contextSentence: extractSentenceAroundRange(caret.node, hit.start, hit.end),
  };
}
