/**
 * Tavern Language v2.5.0 (Vue 3)
 * SillyTavern 酒馆助手沉浸式外语学习插件
 * Repo: https://github.com/cone97218-alt/language
 */
var vm=Object.defineProperty;var _m=(e,t)=>{for(var n in t)vm(e,n,{get:t[n],enumerable:!0})};function Q(){try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return window}function he(){return Q().document}function Hn(){let e=Q();return window.TavernHelper||e.TavernHelper||null}function da(){let e=Q();return{eventOn:window.eventOn||e.eventOn||null,eventRemoveListener:window.eventRemoveListener||e.eventRemoveListener||null,tavern_events:window.tavern_events||e.tavern_events||null,iframe_events:window.iframe_events||e.iframe_events||null}}function Ne(e,t="info"){let n=Q(),o=window.toastr||n.toastr;o&&typeof o[t]=="function"?o[t](e,"\u9152\u9986\u5916\u8BED\u5B66\u4E60"):console.log(`[TavernLanguage][${t}] ${e}`)}var tr="2.5.0",ha="tavern_language_config_v1",ym=["script","style","noscript","iframe","svg","canvas","audio","video",".tl-ignore",".tl-trans-block",".tl-mes-footer",".tl-word",".tl-popover",".tl-sel-bar",".tl-modal-backdrop","#tl-vue-root"],ms={enabled:!0,targetLang:"en",promptInjection:{enabled:!0,level:"B1",promptText:"",depth:0},theme:"tavern",excludeSelectors:["code","pre","kbd","math","summary","button","input","textarea","select"],dictionaryChains:{en:["offline-en","google-dict","free-dict","wiktionary","ai-context"],ja:["google-dict","jotoba","wiktionary","ai-context"],fr:["google-dict","wiktionary","ai-context"]},autoTranslateDict:!0,autoSpeakWord:!1,translator:"google",customAi:{baseUrl:"https://api.openai.com/v1",apiKey:"",model:"gpt-4o-mini"},tts:{engine:"auto",rate:1,enAccent:"us"},ui:{showWordUnderline:!0,autoShowMesButtons:!0,autoTranslateNewMessage:!1}};function _o(e,t){if(!t||typeof t!="object")return e;let n=Array.isArray(e)?[...e]:{...e};for(let o of Object.keys(t)){let r=t[o];r&&typeof r=="object"&&!Array.isArray(r)&&e[o]&&typeof e[o]=="object"&&!Array.isArray(e[o])?n[o]=_o(e[o],r):r!==void 0&&(n[o]=Array.isArray(r)?[...r]:r)}return n}var Ae=_o(ms,{}),ma=new Set;function af(){try{let e=Q().localStorage.getItem(ha);if(e){let t=JSON.parse(e);Ae=_o(ms,t);let n=!1;if(!t._migratedGoogleDict){for(let o of["en","ja","fr"]){let r=Ae.dictionaryChains?.[o];Array.isArray(r)&&!r.includes("google-dict")&&(Ae.dictionaryChains[o]=["google-dict",...r])}Ae._migratedGoogleDict=!0,n=!0}if(!t._migratedOfflineEn){let o=Ae.dictionaryChains?.en;Array.isArray(o)&&!o.includes("offline-en")&&(Ae.dictionaryChains.en=["offline-en",...o]),Ae._migratedOfflineEn=!0,n=!0}if(n)try{Q().localStorage.setItem(ha,JSON.stringify(Ae))}catch{}}else Ae=_o(ms,{}),Ae._migratedGoogleDict=!0,Ae._migratedOfflineEn=!0}catch(e){console.warn("[TavernLanguage] \u8BFB\u53D6\u914D\u7F6E\u5931\u8D25\uFF0C\u4F7F\u7528\u9ED8\u8BA4\u914D\u7F6E:",e),Ae=_o(ms,{})}return Ae}function q(){return Ae}function gs(e){Ae=_o(Ae,e);try{Q().localStorage.setItem(ha,JSON.stringify(Ae))}catch(t){console.warn("[TavernLanguage] \u4FDD\u5B58\u914D\u7F6E\u5931\u8D25:",t)}return ma.forEach(t=>{try{t(Ae)}catch(n){console.error("[TavernLanguage] \u914D\u7F6E\u76D1\u542C\u56DE\u8C03\u5F02\u5E38:",n)}}),Ae}function lf(e){return ma.add(e),()=>ma.delete(e)}function nr(e){return Array.isArray(e)?e.map(t=>String(t).trim()).filter(Boolean):String(e||"").split(/[\n,;，；]+/).map(t=>t.trim()).filter(Boolean)}function Es(e=Ae){let t=nr(e.excludeSelectors);return[...new Set([...ym,...t])]}var or=new Map;function xn(e){if(!e||!e.code)throw new Error("[TavernLanguage] registerLanguage \u9700\u8981\u5305\u542B code \u5B57\u6BB5");return or.set(e.code,e),e}function ot(e){return or.get(e)||or.get("en")||[...or.values()][0]||null}function yo(){return[...or.values()]}var cf="tavern-language-immersive-prompt",vs=null;function rr(e,t){let n=ot(e);return n?n.buildPrompt(t,""):""}function ga(e=q()){let t=String(e.promptInjection?.promptText||"").trim();return t||rr(e.targetLang,e.promptInjection?.level)}function Ea(){if(typeof vs=="function"){try{vs()}catch{}vs=null}let e=Hn();if(e&&typeof e.uninjectPrompts=="function")try{e.uninjectPrompts([cf])}catch{}}function va(){Ea();let e=q();if(!e.enabled||!e.promptInjection?.enabled)return!1;let t=Hn();if(!t||typeof t.injectPrompts!="function")return!1;let n=ga(e);if(!n)return!1;try{let o=t.injectPrompts([{id:cf,role:"system",content:n,position:"in_chat",depth:Number.isFinite(Number(e.promptInjection.depth))?Number(e.promptInjection.depth):0,should_scan:!1}]);return o&&typeof o.uninject=="function"&&(vs=o.uninject),!0}catch(o){return console.warn("[TavernLanguage] injectPrompts \u6CE8\u5165\u5931\u8D25:",o),!1}}function _a(e,t){if(!e||e.nodeType!==1)return!1;let n=e.tagName?e.tagName.toLowerCase():"";for(let o of t)if(o){if(/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(o)){if(n===o.toLowerCase())return!0;continue}try{if(e.matches(o))return!0}catch{}}return!1}function sr(e,t,n){let o=e.nodeType===1?e:e.parentElement;for(;o&&o!==t;){if(_a(o,n))return!0;o=o.parentElement}return!1}function ya(e){if(!e||!e.dataset?.tlTokenizedLang&&!e.querySelector("span.tl-word"))return;let t=e.querySelectorAll("span.tl-word");for(let n of t){let o=e.ownerDocument.createTextNode(n.textContent||"");n.replaceWith(o)}e.normalize(),delete e.dataset.tlTokenizedLang,delete e.dataset.tlExcludeHash}function bm(e,t,n){if(typeof e.caretPositionFromPoint=="function"){let o=e.caretPositionFromPoint(t,n);if(o&&o.offsetNode)return{node:o.offsetNode,offset:o.offset}}if(typeof e.caretRangeFromPoint=="function"){let o=e.caretRangeFromPoint(t,n);if(o&&o.startContainer)return{node:o.startContainer,offset:o.startOffset}}return null}function Nm(e,t,n){let o=n.tokenize(e);if(!o||o.length===0)return null;let r=0,s=null;for(let i of o){let a=i.text.length,l=r,f=r+a;if(r=f,i.isWord){if(t>=l&&t<f)return{text:i.text,lookup:i.lookup||i.text,start:l,end:f};t===f&&(s={text:i.text,lookup:i.lookup||i.text,start:l,end:f})}}return s}function Sm(e,t,n){if(!e)return"";let o=e.parentElement,r=o?.closest("p, li, blockquote, div.mes_text, h1, h2, h3, h4, h5, h6")||o;if(!r)return e.nodeValue||"";let s="",i=-1,a=-1,l=r.ownerDocument.createTreeWalker(r,4,{acceptNode(p){return p.parentElement?.closest(".tl-trans-block, .tl-mes-footer")?2:1}}),f;for(;f=l.nextNode();){let p=f.nodeValue||"";f===e&&i===-1&&(i=s.length+Math.max(0,t),a=s.length+Math.min(p.length,n)),s+=p}if(i===-1)return s.trim();let u=/[.!?。！？\n]/,c=i;for(;c>0&&!u.test(s[c-1]);)c--;let d=a;for(;d<s.length&&!u.test(s[d]);)d++;return d<s.length&&/[.!?。！？]/.test(s[d])&&d++,s.slice(c,d).replace(/\s+/g," ").trim()}function ba(e,t){let n=q();if(!n.enabled)return null;let o=he(),r=o.elementFromPoint(e,t);if(!r)return null;let s=r.closest?.("#chat .mes .mes_text");if(!s)return null;let i=[...Es(n),"a"];if(sr(r,s,i))return null;let a=bm(o,e,t);if(!a||a.node.nodeType!==3||!s.contains(a.node)||sr(a.node,s,i))return null;let l=a.node.nodeValue||"";if(!l.trim())return null;let f=n.targetLang||"en",u=ot(f);if(!u)return null;let c=Nm(l,a.offset,u);if(!c||!c.lookup.trim())return null;let d=o.createRange();d.setStart(a.node,c.start),d.setEnd(a.node,c.end);let p=d.getBoundingClientRect();if(!p||p.width===0&&p.height===0)return null;let v=14,m=12;return e<p.left-v||e>p.right+v||t<p.top-m||t>p.bottom+m?null:{word:c.text,lookup:c.lookup,lang:f,rect:p,range:d,contextSentence:Sm(a.node,c.start,c.end)}}var _s=new Map,$t=new Map,Sa="tavern_language_trans_cache_v1",uf=300,ff=!1,Na=null;function pf(){if(!ff){ff=!0;try{let e=Q().localStorage.getItem(Sa);if(!e)return;let t=JSON.parse(e);if(Array.isArray(t))for(let[n,o]of t)n&&o&&$t.set(n,o)}catch{}}}function xm(){Na||(Na=setTimeout(()=>{Na=null;try{let e=[...$t.entries()].slice(-uf);Q().localStorage.setItem(Sa,JSON.stringify(e))}catch{}},800))}function Tm(e,t){if(pf(),$t.has(e)&&$t.delete(e),$t.size>=uf){let n=$t.keys().next().value;$t.delete(n)}$t.set(e,t),xm()}function nn(e){if(!e||!e.id)throw new Error("[TavernLanguage] registerTranslator \u9700\u8981 id \u5B57\u6BB5");return _s.set(e.id,e),e}function ys(){return[..._s.values()]}function df(){$t.clear();try{Q().localStorage.removeItem(Sa)}catch{}}async function mt(e,t={}){let n=String(e||"").trim();if(!n)return"";pf();let o=q(),r=t.from||o.targetLang||"auto",s=t.to||"zh-CN",i=t.providerId||o.translator||"google",a=`${i}|${r}|${s}|${n}`;if(!t.bypassCache&&$t.has(a))return $t.get(a);let l=[i,"google","mymemory"].filter((c,d,p)=>p.indexOf(c)===d&&_s.has(c)),f=null,u=!1;for(let c of l){let d=_s.get(c);try{let p=await d.translate(n,{from:r,to:s,context:t.context||"",config:o});if(p&&p.trim())return Tm(a,p.trim()),p.trim()}catch(p){f=p,String(p?.message||"").includes("429")&&(u=!0),console.warn(`[TavernLanguage] \u7FFB\u8BD1\u6E90 ${c} \u5931\u8D25\uFF0C\u5C1D\u8BD5\u4E0B\u4E00\u4E2A:`,p?.message||p)}}throw u?new Error("\u514D\u8D39\u7FFB\u8BD1\u9650\u6D41\uFF08429\uFF09\uFF0C\u53EF\u7A0D\u540E\u91CD\u8BD5\u6216\u5207\u6362\u4E3A\u300C\u9152\u9986 API\u300D/\u300C\u81EA\u5B9A\u4E49 AI\u300D"):f||new Error("\u6240\u6709\u7FFB\u8BD1\u6E90\u5747\u4E0D\u53EF\u7528")}var gt=null,Wt=0;function bo(){if(Wt++,gt){try{gt.onended=null,gt.onerror=null,gt.pause(),gt.currentTime=0}catch{}gt=null}let e=Q();if(e.speechSynthesis)try{e.speechSynthesis.cancel()}catch{}}function bs(e,t=1){let n=Q().Audio||Audio,o=new n(e);return o.preload="auto",o.playbackRate=Math.max(.5,Math.min(2,t||1)),o}function xa(e,t){return new Promise((n,o)=>{if(t!==Wt){n(!1);return}gt=e,e.onended=()=>{gt===e&&(gt=null),n(!0)},e.onerror=s=>{gt===e&&(gt=null),o(s||new Error("\u97F3\u9891\u64AD\u653E\u5931\u8D25"))};let r=e.play();r&&typeof r.catch=="function"&&r.catch(s=>{gt===e&&(gt=null),o(s)})})}function Ta(e,t,n="us"){let o=encodeURIComponent(e);if(t==="en")return`https://dict.youdao.com/dictvoice?audio=${o}&type=${n==="uk"?1:2}`;let s={ja:"jap",fr:"fr",ko:"ko",de:"de",es:"es"}[t]||t;return`https://dict.youdao.com/dictvoice?audio=${o}&le=${encodeURIComponent(s)}`}function wm(e,t=140){let n=String(e||"").replace(/\s+/g," ").trim();if(!n)return[];if(n.length<=t)return[n];let o=n.split(/(?<=[.!?。！？\n])\s*/).map(s=>s.trim()).filter(Boolean),r=[];for(let s of o){if(s.length<=t){r.length>0&&r[r.length-1].length+1+s.length<=t?r[r.length-1]+=" "+s:r.push(s);continue}let i=s.split(/(?<=[,;，；：—])\s*/).map(l=>l.trim()).filter(Boolean),a="";for(let l of i)if(l.length>t){a&&(r.push(a),a="");let f=l;for(;f.length>t;){let u=f.lastIndexOf(" ",t);u<Math.floor(t*.5)&&(u=t),r.push(f.slice(0,u).trim()),f=f.slice(u).trim()}f&&(a=f)}else a?a.length+1+l.length<=t?a+=" "+l:(r.push(a),a=l):a=l;a&&r.push(a)}return r.filter(Boolean)}function Om(e,t){if(!Array.isArray(e)||e.length===0)return null;let n=t.toLowerCase(),o=n.split("-")[0],r=e.filter(i=>i.lang&&i.lang.toLowerCase().startsWith(o));if(r.length===0)return null;let s=/(natural|neural|google|online|enhanced|premium|wavenet|siri)/i;return r.sort((i,a)=>{let l=i.lang.toLowerCase()===n?2:0,f=a.lang.toLowerCase()===n?2:0,u=s.test(i.name||"")?4:0,c=s.test(a.name||"")?4:0;return f+c-(l+u)}),r[0]}function Ns(e,t,n=1,o=Wt){return new Promise((r,s)=>{if(o!==Wt){r(!1);return}let i=Q(),a=i.speechSynthesis,l=i.SpeechSynthesisUtterance||window.SpeechSynthesisUtterance;if(!a||!l){s(new Error("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 Web Speech"));return}try{a.cancel()}catch{}let u=ot(t)?.bcp47||t||"en-US",c=new l(e);c.lang=u,c.rate=Math.max(.5,Math.min(2,n||1));let d=a.getVoices?a.getVoices():[],p=Om(d,u);p&&(c.voice=p),c.onend=()=>r(!0),c.onerror=v=>s(v),a.speak(c)})}async function Cm(e,t,n,o,r){if(e.length===0)return;let s=bs(Ta(e[0],t,n),o);for(let i=0;i<e.length;i++){if(r!==Wt)return;let a=s;s=i+1<e.length?bs(Ta(e[i+1],t,n),o):null;try{await xa(a,r)}catch{if(r!==Wt)return;try{await Ns(e[i],t,o,r)}catch{}}}}async function jn(e,t={}){let n=String(e||"").trim();if(!n)return;bo();let o=Wt,r=q(),s=t.lang||r.targetLang||"en",i=t.rate??r.tts?.rate??1;if((r.tts?.engine||"auto")==="webspeech")return Ns(n,s,i,o);if(t.audioUrl)try{await xa(bs(t.audioUrl,i),o);return}catch{if(o!==Wt)return}try{let l=Ta(n,s,r.tts?.enAccent||"us");await xa(bs(l,i),o);return}catch{if(o!==Wt)return}return Ns(n,s,i,o)}async function on(e,t={}){let n=String(e||"").replace(/\s+/g," ").trim();if(!n)return;bo();let o=Wt,r=q(),s=t.lang||r.targetLang||"en",i=t.rate??r.tts?.rate??1;if((r.tts?.engine||"auto")==="webspeech")return Ns(n,s,i,o);let l=wm(n,140);await Cm(l,s,r.tts?.enAccent||"us",i,o)}var ir=null;function hf(e){return Es(e).filter(t=>t!==".tl-word")}function Ss(e,t,n){let o="",r=e.ownerDocument.createTreeWalker(e,4,{acceptNode(i){return i.parentElement?.closest(".tl-trans-block, .tl-mes-footer")||sr(i,t,n)?2:1}}),s;for(;s=r.nextNode();)o+=s.nodeValue||"";return o.replace(/\s+/g," ").trim()}function Am(e,t){let n=[...e.querySelectorAll("p, li, blockquote")].filter(r=>r.closest(".tl-mes-footer, .tl-trans-block")||_a(r,t)||sr(r,e,t)||r.parentElement?.closest("p, li, blockquote")?!1:Ss(r,e,t).length>0);return n.length>0?n:Ss(e,e,t)?[e]:[]}async function mf(e,t){let n=e.querySelector(".mes_text");if(!n)return;let o=[...n.querySelectorAll(".tl-trans-block")];if(o.length>0){let v=o[0].classList.contains("tl-hidden");o.forEach(m=>m.classList.toggle("tl-hidden",!v)),t.classList.toggle("tl-active",v);return}let r=q(),s=hf(r),i=Am(n,s);if(i.length===0)return;t.classList.add("tl-active"),t.innerHTML='<i class="fa-solid fa-spinner fa-spin"></i>';let a=n.ownerDocument,l=r.targetLang||"en",f=n.querySelector(".tl-mes-footer"),u=i.map(v=>{let m=Ss(v,n,s),N=a.createElement("div");return N.className="tl-trans-block tl-trans-loading tl-ignore",N.textContent="\u7FFB\u8BD1\u4E2D...",v===n?f?f.insertAdjacentElement("beforebegin",N):n.appendChild(N):v.insertAdjacentElement("afterend",N),{text:m,transDiv:N}}),c=[],d=[],p=0;for(let v of u){let m=v.text.replace(/\r?\n+/g," ");d.length>0&&p+m.length+1>1500&&(c.push(d),d=[],p=0),d.push({...v,lineText:m}),p+=m.length+1}d.length>0&&c.push(d);for(let v of c){if(v.length===1){try{let m=await mt(v[0].lineText,{from:l,to:"zh-CN"});v[0].transDiv.classList.remove("tl-trans-loading"),v[0].transDiv.textContent=m}catch(m){v[0].transDiv.classList.remove("tl-trans-loading"),v[0].transDiv.textContent=`\u7FFB\u8BD1\u5931\u8D25\uFF1A${m?.message||"\u8BF7\u91CD\u8BD5"}`}continue}try{let m=v.map(b=>b.lineText).join(`
`),w=(await mt(m,{from:l,to:"zh-CN"})).split(/\r?\n/).map(b=>b.trim()).filter(Boolean);if(w.length===v.length){v.forEach((b,E)=>{b.transDiv.classList.remove("tl-trans-loading"),b.transDiv.textContent=w[E]});continue}}catch(m){if(String(m?.message||"").includes("429")){v.forEach(N=>{N.transDiv.classList.remove("tl-trans-loading"),N.transDiv.textContent=`\u7FFB\u8BD1\u5931\u8D25\uFF1A${m.message}`});continue}}for(let m of v)try{let N=await mt(m.lineText,{from:l,to:"zh-CN"});m.transDiv.classList.remove("tl-trans-loading"),m.transDiv.textContent=N}catch(N){m.transDiv.classList.remove("tl-trans-loading"),m.transDiv.textContent=`\u7FFB\u8BD1\u5931\u8D25\uFF1A${N?.message||"\u8BF7\u91CD\u8BD5"}`}}t.innerHTML='<i class="fa-solid fa-language"></i>'}function ar(e,t){e.classList.toggle("tl-active",t),e.innerHTML=t?'<i class="fa-solid fa-stop"></i>':'<i class="fa-solid fa-volume-high"></i>'}async function Dm(e,t){if(ir===e){bo(),ir=null,ar(t,!1);return}let n=e.querySelector(".mes_text");if(!n)return;let o=q(),r=hf(o),s=Ss(n,n,r);if(s){e.ownerDocument.querySelectorAll('.tl-footer-icon[data-tl-mes-action="speak"].tl-active').forEach(i=>ar(i,!1)),ir=e,ar(t,!0);try{await on(s,{lang:o.targetLang||"en"})}catch{}finally{ir===e&&(ir=null),ar(t,!1)}}}function wa(e){e?.querySelectorAll(".tl-mes-btn").forEach(a=>a.remove());let t=q();if(!t.enabled||t.ui?.autoShowMesButtons===!1){e?.querySelector(".tl-mes-footer")?.remove();return}let n=e?.querySelector(".mes_text");if(!n||n.querySelector(".tl-mes-footer")||!n.textContent||!n.textContent.trim())return;let o=e.ownerDocument,r=o.createElement("div");r.className="tl-mes-footer tl-ignore";let s=o.createElement("button");s.type="button",s.className="tl-footer-icon",s.dataset.tlMesAction="translate",s.title="\u53CC\u8BED\u5BF9\u7167",s.innerHTML='<i class="fa-solid fa-language"></i>',s.addEventListener("click",a=>{a.stopPropagation(),mf(e,s)});let i=o.createElement("button");i.type="button",i.className="tl-footer-icon",i.dataset.tlMesAction="speak",i.title="\u6717\u8BFB",ar(i,!1),i.addEventListener("click",a=>{a.stopPropagation(),Dm(e,i)}),r.appendChild(s),r.appendChild(i),n.appendChild(r)}async function gf(e){if(!e)return;let t=e.querySelector(".mes_text");if(!t||t.querySelector(".tl-trans-block")||e.dataset.tlAutoTranslating==="1")return;wa(e);let n=e.querySelector('.tl-footer-icon[data-tl-mes-action="translate"]');e.dataset.tlAutoTranslating="1";try{await mf(e,n||{classList:{add(){},toggle(){}},innerHTML:""})}finally{delete e.dataset.tlAutoTranslating}}var lr=null,Wn=null,sn=!1,Oa=[];function Im(){return[...he().querySelectorAll("#chat .mes")]}function Ef(e){if(!e)return;let t=e.querySelector(".mes_text");t&&(ya(t),wa(e))}function Ca(e={}){let t=Im();for(let n of t)Ef(n,e)}function Aa(){let e=he();e.querySelectorAll("#chat .mes .mes_text").forEach(t=>ya(t)),e.querySelectorAll("#chat .mes .tl-trans-block").forEach(t=>t.remove()),e.querySelectorAll("#chat .mes .tl-mes-btn").forEach(t=>t.remove()),e.querySelectorAll("#chat .mes .tl-mes-footer").forEach(t=>t.remove())}function km(){let e=q();if(!e.enabled||!e.ui?.autoTranslateNewMessage)return;let n=[...he().querySelectorAll("#chat .mes")].filter(r=>r.getAttribute("is_user")!=="true"),o=n[n.length-1];o&&(Ef(o),gf(o).catch(()=>{}))}function rn(e=280,t=!1){Wn&&clearTimeout(Wn),Wn=setTimeout(()=>{Wn=null,!sn&&q().enabled&&(Ca(),t&&km())},e)}function Tn(e,t){let{eventOn:n,eventRemoveListener:o}=da();if(!(!n||!e))try{let r=n(e,t);Oa.push(()=>{try{r&&typeof r.stop=="function"?r.stop():typeof o=="function"&&o(e,t)}catch{}})}catch{}}function vf(){Da();let t=he().getElementById("chat");t&&(lr=new MutationObserver(r=>{if(sn||!q().enabled)return;r.some(i=>{let a=i.target;return!(a?.nodeType===1&&(a.classList?.contains("tl-word")||a.classList?.contains("tl-trans-block")||a.classList?.contains("tl-mes-btn")||a.classList?.contains("tl-mes-footer")||a.closest?.(".tl-popover, .tl-sel-bar, .tl-modal-backdrop, .tl-mes-footer, #tl-vue-root")))})&&rn(320)}),lr.observe(t,{childList:!0,subtree:!0}));let{tavern_events:n,iframe_events:o}=da();n&&(Tn(n.GENERATION_STARTED,()=>{sn=!0}),Tn(n.GENERATION_STOPPED,()=>{sn=!1,rn(200)}),Tn(n.GENERATION_ENDED,()=>{sn=!1,rn(220,!0)}),Tn(n.MESSAGE_RECEIVED,()=>{sn=!1,rn(240,!0)}),Tn(n.MESSAGE_UPDATED,()=>{rn(200)}),Tn(n.MESSAGE_SWIPED,()=>{rn(260,!0)}),Tn(n.CHAT_CHANGED,()=>{sn=!1,rn(350)})),o&&Tn(o.STREAM_TOKEN_RECEIVED_FULLY,()=>{sn=!1,rn(260,!0)}),rn(150)}function Da(){for(Wn&&(clearTimeout(Wn),Wn=null),lr&&(lr.disconnect(),lr=null);Oa.length>0;)Oa.pop()();sn=!1}var _f=18,Rm=600,Vm=120,Ia=0,ka=0,xs=0,cr=!1,fr=!1,Ra=!1,yf=0,Ts=!1,ws=null,Os=null,No=null,Cs=null,So=null;function bf(){if(Ts)return;let e=he(),t=Q();ws=n=>{n.button&&n.button!==0||(cr=!0,Ia=n.clientX,ka=n.clientY,xs=Date.now(),fr=!1,Ra=!1)},Os=n=>{if(!cr||fr)return;let o=n.clientX-Ia,r=n.clientY-ka;Math.hypot(o,r)>_f&&(fr=!0)},No=()=>{cr=!1},Cs=n=>{n.touches&&n.touches.length>1&&(Ra=!0)},So=()=>{yf=Date.now(),cr&&(fr=!0)},e.addEventListener("pointerdown",ws,{passive:!0,capture:!0}),e.addEventListener("pointermove",Os,{passive:!0,capture:!0}),e.addEventListener("pointerup",No,{passive:!0,capture:!0}),e.addEventListener("pointercancel",No,{passive:!0,capture:!0}),e.addEventListener("touchstart",Cs,{passive:!0,capture:!0}),t.addEventListener("scroll",So,{passive:!0,capture:!0}),e.addEventListener("scroll",So,{passive:!0,capture:!0}),Ts=!0}function Nf(){if(!Ts)return;let e=he(),t=Q();ws&&e.removeEventListener("pointerdown",ws,!0),Os&&e.removeEventListener("pointermove",Os,!0),No&&(e.removeEventListener("pointerup",No,!0),e.removeEventListener("pointercancel",No,!0)),Cs&&e.removeEventListener("touchstart",Cs,!0),So&&(t.removeEventListener("scroll",So,!0),e.removeEventListener("scroll",So,!0)),cr=!1,Ts=!1}function Sf(e){let t=Date.now();if(Ra||fr||t-yf<Vm||xs>0&&t-xs>Rm)return!1;if(e&&typeof e.clientX=="number"&&xs>0){let o=e.clientX-Ia,r=e.clientY-ka;if(Math.hypot(o,r)>_f)return!1}let n=Q().getSelection();return!(n&&n.toString().trim().length>0)}var Va="tl-injected-styles",Pm=`
/* ========== Tavern Language: \u7EDF\u4E00 Design Tokens \u4E0E\u4E3B\u9898\u53D8\u91CF ========== */
:root[data-tl-theme="tavern"] {
  --tl-bg: var(--SmartThemeBlurTintColor, rgba(24, 26, 34, 0.96));
  --tl-bg: rgb(from var(--SmartThemeBlurTintColor, #1c1e26) r g b / 0.97);
  --tl-surface: color-mix(in srgb, var(--SmartThemeBodyColor, #e8eaf0) 5%, var(--tl-bg));
  --tl-surface-soft: color-mix(in srgb, var(--SmartThemeBodyColor, #e8eaf0) 6%, transparent);
  --tl-text: var(--SmartThemeBodyColor, #e8eaf0);
  --tl-text-muted: color-mix(in srgb, var(--SmartThemeBodyColor, #e8eaf0) 64%, transparent);
  --tl-accent: var(--SmartThemeQuoteColor, var(--SmartThemeEmColor, #7aa2f7));
  --tl-accent-soft: color-mix(in srgb, var(--SmartThemeQuoteColor, var(--SmartThemeEmColor, #7aa2f7)) 14%, transparent);
  --tl-border: color-mix(in srgb, var(--SmartThemeBodyColor, #e8eaf0) 12%, transparent);
  --tl-divider: color-mix(in srgb, var(--SmartThemeBodyColor, #e8eaf0) 8%, transparent);
  --tl-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);
  --tl-blur: 18px;
  --tl-radius-lg: 14px;
  --tl-radius-md: 9px;
  --tl-radius-sm: 6px;
  --tl-pos-noun: #3b82f6;
  --tl-pos-verb: #10b981;
  --tl-pos-adj: #d97706;
  --tl-pos-adv: #9333ea;
  --tl-pos-other: #64748b;
}

:root[data-tl-theme="light"] {
  --tl-bg: #ffffff;
  --tl-surface: #f7f8fb;
  --tl-surface-soft: rgba(15, 23, 42, 0.045);
  --tl-text: #1e2433;
  --tl-text-muted: #647087;
  --tl-accent: #4668f2;
  --tl-accent-soft: rgba(70, 104, 242, 0.1);
  --tl-border: rgba(15, 23, 42, 0.1);
  --tl-divider: rgba(15, 23, 42, 0.07);
  --tl-shadow: 0 12px 32px rgba(15, 23, 42, 0.12);
  --tl-blur: 16px;
  --tl-radius-lg: 14px;
  --tl-radius-md: 9px;
  --tl-radius-sm: 6px;
  --tl-pos-noun: #2563eb;
  --tl-pos-verb: #059669;
  --tl-pos-adj: #d97706;
  --tl-pos-adv: #9333ea;
  --tl-pos-other: #64748b;
}

:root[data-tl-theme="dark"] {
  --tl-bg: #1b1d24;
  --tl-surface: #232631;
  --tl-surface-soft: rgba(255, 255, 255, 0.06);
  --tl-text: #e7eaf2;
  --tl-text-muted: #98a2b8;
  --tl-accent: #7aa2f7;
  --tl-accent-soft: rgba(122, 162, 247, 0.16);
  --tl-border: rgba(255, 255, 255, 0.1);
  --tl-divider: rgba(255, 255, 255, 0.07);
  --tl-shadow: 0 14px 36px rgba(0, 0, 0, 0.45);
  --tl-blur: 16px;
  --tl-radius-lg: 14px;
  --tl-radius-md: 9px;
  --tl-radius-sm: 6px;
  --tl-pos-noun: #60a5fa;
  --tl-pos-verb: #34d399;
  --tl-pos-adj: #fbbf24;
  --tl-pos-adv: #c084fc;
  --tl-pos-other: #94a3b8;
}

/* \u7EDF\u4E00\u76D2\u6A21\u578B\uFF0C\u9632\u6B62\u79FB\u52A8\u7AEF\u4EFB\u4F55\u5B50\u5143\u7D20\u6491\u7834\u5BB9\u5668 */
.tl-popover,
.tl-popover *,
.tl-sel-bar,
.tl-sel-bar *,
.tl-modal-backdrop,
.tl-modal-backdrop * {
  box-sizing: border-box;
}

/* ========== \u539F\u751F\u6D88\u606F\u5185\u5355\u8BCD\u4EA4\u4E92 ========== */
.tl-word {
  cursor: pointer;
  border-radius: 3px;
  transition: background-color 0.14s ease, color 0.14s ease;
  -webkit-tap-highlight-color: transparent;
}

:root[data-tl-underline="1"] .tl-word:hover {
  background-color: var(--tl-accent-soft);
  text-decoration: underline;
  text-decoration-style: dotted;
  text-decoration-color: var(--tl-accent);
  text-underline-offset: 3px;
}

:root[data-tl-underline="0"] .tl-word:hover {
  background-color: var(--tl-accent-soft);
}

.tl-word.tl-word-active {
  background-color: var(--tl-accent-soft);
  box-shadow: 0 0 0 1px var(--tl-accent);
}

/* \u96F6 DOM \u4FB5\u5165\u5750\u6807\u53D6\u8BCD\u7684\u539F\u751F\u9AD8\u4EAE\uFF08CSS Custom Highlight API\uFF09 */
::highlight(tl-active-word) {
  background-color: var(--tl-accent-soft, rgba(59, 130, 246, 0.22));
  text-decoration: underline;
  text-decoration-color: var(--tl-accent, #3b82f6);
}

/* ========== \u6BB5\u843D\u5185\u5D4C\u53CC\u8BED\u8BD1\u6587\u5757 ========== */
.tl-trans-block {
  margin: 5px 0 10px 0;
  padding: 6px 10px;
  border-left: 2px solid var(--tl-accent);
  background: color-mix(in srgb, var(--tl-accent) 6%, transparent);
  color: var(--tl-text-muted);
  font-size: 0.9em;
  line-height: 1.6;
  border-radius: 0 var(--tl-radius-sm) var(--tl-radius-sm) 0;
  user-select: text;
  word-break: break-word;
}

.tl-trans-block.tl-trans-loading {
  opacity: 0.72;
  font-style: italic;
}

.tl-trans-block.tl-hidden {
  display: none;
}

/* ========== \u6D88\u606F\u6B63\u6587\u5E95\u90E8\u7EAF\u56FE\u6807\u5FAE\u680F ========== */
.tl-mes-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
  margin-top: 6px;
  opacity: 0.45;
  transition: opacity 0.16s ease;
  user-select: none;
}

.mes:hover .tl-mes-footer,
.tl-mes-footer:hover,
.tl-mes-footer:has(.tl-active) {
  opacity: 0.95;
}

.tl-footer-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 26px;
  font-size: 13px;
  border-radius: var(--tl-radius-sm);
  border: none;
  background: transparent;
  color: var(--tl-text-muted);
  cursor: pointer;
  transition: all 0.14s ease;
  -webkit-tap-highlight-color: transparent;
}

.tl-footer-icon:hover,
.tl-footer-icon.tl-active {
  color: var(--tl-accent);
  background: var(--tl-accent-soft);
}

/* ========== \u661F\u6807\u6536\u85CF\u4E0E\u751F\u8BCD\u672C\u7EC4\u4EF6\u6837\u5F0F ========== */
.tl-star-active {
  color: #f59e0b !important;
  border-color: rgba(245, 158, 11, 0.45) !important;
  background: rgba(245, 158, 11, 0.14) !important;
}

.tl-book-picker {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  padding: 7px 14px;
  border-bottom: 1px solid var(--tl-border);
  background: var(--tl-surface);
}

.tl-book-picker-label {
  font-size: 11.5px;
  color: var(--tl-text-muted);
}

.tl-vocab-wrap {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tl-book-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tl-inline-form {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 8px;
  align-items: center;
  width: 100%;
}

.tl-book-manage-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.tl-vocab-filters {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 96px;
  gap: 8px;
  width: 100%;
  align-items: center;
}

.tl-select.tl-lang-filter {
  width: 100%;
  min-width: 0;
  padding-left: 8px;
  padding-right: 6px;
}

.tl-empty-state {
  text-align: center;
  padding: 28px 12px;
  color: var(--tl-text-muted);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.tl-empty-state i {
  font-size: 24px;
  opacity: 0.6;
}

.tl-vocab-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tl-vocab-card {
  padding: 10px 12px;
  border-radius: var(--tl-radius-md);
  border: 1px solid var(--tl-border);
  background: var(--tl-surface);
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.tl-vocab-card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
}

.tl-vocab-word-main {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.tl-vocab-word {
  font-size: 15px;
  font-weight: 700;
  color: var(--tl-text);
}

.tl-vocab-meta {
  font-size: 12px;
  color: var(--tl-text-muted);
}

.tl-vocab-actions {
  display: flex;
  gap: 4px;
  flex-shrink: 0;
}

.tl-vocab-cn {
  font-size: 13px;
  color: var(--tl-accent);
  font-weight: 500;
}

.tl-vocab-ctx {
  font-size: 12px;
  color: var(--tl-text-muted);
  padding: 5px 8px;
  border-radius: var(--tl-radius-sm);
  background: var(--tl-surface-soft);
  cursor: pointer;
  display: flex;
  align-items: flex-start;
  gap: 6px;
  word-break: break-word;
}

.tl-vocab-ctx i {
  margin-top: 3px;
  font-size: 11px;
  flex-shrink: 0;
}

.tl-vocab-card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 2px;
}

.tl-select.tl-mini-select {
  width: auto;
  min-width: 88px;
  max-width: 150px;
  padding: 3px 8px;
  font-size: 12px;
}

.tl-vocab-io {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 4px;
}

/* ========== \u70B9\u6309\u5355\u8BCD\u8BCD\u5178\u6C14\u6CE1 ========== */
.tl-popover {
  position: fixed;
  z-index: 99990;
  width: min(360px, calc(100vw - 20px));
  max-width: calc(100vw - 20px);
  max-height: min(440px, 68dvh);
  display: flex;
  flex-direction: column;
  background: var(--tl-bg);
  color: var(--tl-text);
  border: 1px solid var(--tl-border);
  border-radius: var(--tl-radius-lg);
  box-shadow: var(--tl-shadow);
  backdrop-filter: blur(var(--tl-blur));
  -webkit-backdrop-filter: blur(var(--tl-blur));
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Microsoft YaHei", sans-serif;
  font-size: 13.5px;
  line-height: 1.5;
  overflow: hidden;
  animation: tlFadeIn 0.14s ease-out;
}

@keyframes tlFadeIn {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}

.tl-pop-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  padding: 12px 14px 8px;
  border-bottom: 1px solid var(--tl-divider);
}

.tl-pop-word-group {
  min-width: 0;
  flex: 1;
}

.tl-pop-word {
  font-size: 17px;
  font-weight: 700;
  color: var(--tl-text);
  word-break: break-word;
}

.tl-pop-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: 2px;
  font-size: 12px;
  color: var(--tl-text-muted);
}

.tl-pop-brief {
  margin-top: 4px;
  font-size: 13.5px;
  color: var(--tl-accent);
  font-weight: 600;
  word-break: break-word;
}

.tl-pop-actions {
  display: flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
}

.tl-icon-btn {
  border: none;
  background: transparent;
  color: var(--tl-text-muted);
  border-radius: var(--tl-radius-sm);
  padding: 5px 8px;
  min-width: 30px;
  min-height: 30px;
  font-size: 13px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  white-space: nowrap;
  transition: background-color 0.14s ease, color 0.14s ease;
  -webkit-tap-highlight-color: transparent;
}

.tl-icon-btn:hover {
  background: var(--tl-accent-soft);
  color: var(--tl-accent);
}

.tl-icon-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.tl-pop-sources {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  padding: 7px 14px;
  border-bottom: 1px solid var(--tl-divider);
  background: transparent;
}

.tl-loading-row {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 0;
}

.tl-label-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 5px;
}

.tl-prompt-textarea {
  min-height: 92px;
  font-size: 12.5px;
  line-height: 1.5;
}

.tl-source-pill {
  font-size: 11.5px;
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid var(--tl-border);
  background: transparent;
  color: var(--tl-text-muted);
  cursor: pointer;
  transition: all 0.14s ease;
  -webkit-tap-highlight-color: transparent;
}

.tl-source-pill:hover,
.tl-source-pill.tl-active {
  color: var(--tl-accent);
  border-color: var(--tl-accent);
  background: var(--tl-accent-soft);
}

.tl-pop-body {
  padding: 10px 14px 12px;
  overflow-y: auto;
  overflow-x: hidden;
  -webkit-overflow-scrolling: touch;
  flex: 1;
}

.tl-meaning-block {
  margin-bottom: 10px;
}

.tl-meaning-block:last-child {
  margin-bottom: 0;
}

.tl-pos-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  font-weight: 600;
  padding: 1px 7px;
  border-radius: 5px;
  margin-bottom: 4px;
  background: var(--tl-surface-soft);
}

.tl-pos-noun { color: var(--tl-pos-noun); border: 1px solid color-mix(in srgb, var(--tl-pos-noun) 38%, transparent); }
.tl-pos-verb { color: var(--tl-pos-verb); border: 1px solid color-mix(in srgb, var(--tl-pos-verb) 38%, transparent); }
.tl-pos-adj  { color: var(--tl-pos-adj);  border: 1px solid color-mix(in srgb, var(--tl-pos-adj) 38%, transparent); }
.tl-pos-adv  { color: var(--tl-pos-adv);  border: 1px solid color-mix(in srgb, var(--tl-pos-adv) 38%, transparent); }
.tl-pos-other{ color: var(--tl-pos-other);border: 1px solid color-mix(in srgb, var(--tl-pos-other) 38%, transparent); }

.tl-def-item {
  margin: 4px 0 6px 4px;
  padding-left: 8px;
  border-left: 2px solid var(--tl-border);
  word-break: break-word;
}

.tl-def-cn {
  color: var(--tl-text);
  font-weight: 500;
}

.tl-def-orig {
  color: var(--tl-text-muted);
  font-size: 12px;
  margin-top: 2px;
}

.tl-def-example {
  margin-top: 4px;
  font-size: 12px;
  color: var(--tl-text-muted);
  font-style: italic;
  cursor: pointer;
  display: flex;
  align-items: flex-start;
  gap: 5px;
}

.tl-def-example i {
  margin-top: 3px;
  font-size: 11px;
  flex-shrink: 0;
}

.tl-def-example:hover {
  color: var(--tl-accent);
}

.tl-pop-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 14px;
  border-top: 1px solid var(--tl-divider);
  background: transparent;
}

.tl-pop-footer-label {
  font-size: 12px;
  color: var(--tl-text-muted);
}

.tl-pop-footer-actions {
  display: flex;
  align-items: center;
  gap: 4px;
}

.tl-sentence-box {
  margin-top: 8px;
  padding: 8px 10px;
  border-radius: var(--tl-radius-md);
  background: var(--tl-surface-soft);
  border: 1px solid var(--tl-border);
  font-size: 12.5px;
  word-break: break-word;
}

.tl-sentence-orig {
  color: var(--tl-text);
  margin-bottom: 4px;
}

.tl-sentence-cn {
  color: var(--tl-accent);
}

/* ========== \u5212\u8BCD / \u9009\u53E5\u60AC\u6D6E\u6761 ========== */
.tl-sel-bar {
  position: fixed;
  z-index: 99992;
  max-width: min(380px, calc(100vw - 20px));
  background: var(--tl-bg);
  color: var(--tl-text);
  border: 1px solid var(--tl-border);
  border-radius: var(--tl-radius-md);
  box-shadow: var(--tl-shadow);
  backdrop-filter: blur(var(--tl-blur));
  -webkit-backdrop-filter: blur(var(--tl-blur));
  padding: 6px 8px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Microsoft YaHei", sans-serif;
  animation: tlFadeIn 0.12s ease-out;
}

.tl-sel-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
}

.tl-sel-result {
  margin-top: 7px;
  padding-top: 7px;
  border-top: 1px solid var(--tl-border);
  font-size: 13px;
  line-height: 1.55;
  color: var(--tl-text);
  max-height: 180px;
  overflow-y: auto;
  word-break: break-word;
}

/* ========== \u8BBE\u7F6E\u5F39\u7A97\uFF08\u684C\u9762\u5C45\u4E2D / \u5B89\u5353\u624B\u673A\u7AEF\u5E95\u90E8\u62BD\u5C49\uFF09 ========== */
.tl-modal-backdrop {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100dvh;
  z-index: 99995;
  background: rgba(0, 0, 0, 0.48);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  overflow: hidden;
  animation: tlFadeIn 0.14s ease-out;
}

.tl-modal {
  width: min(540px, 100%);
  max-width: 100%;
  max-height: min(680px, 86dvh);
  display: flex;
  flex-direction: column;
  background: var(--tl-bg);
  color: var(--tl-text);
  border: 1px solid var(--tl-border);
  border-radius: var(--tl-radius-lg);
  box-shadow: var(--tl-shadow);
  backdrop-filter: blur(var(--tl-blur));
  -webkit-backdrop-filter: blur(var(--tl-blur));
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Microsoft YaHei", sans-serif;
  font-size: 13.5px;
}

.tl-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 14px 16px;
  border-bottom: 1px solid var(--tl-border);
  flex-shrink: 0;
}

.tl-modal-title {
  font-size: 15.5px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.tl-modal-version {
  font-size: 11px;
  font-weight: 500;
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--tl-accent-soft);
  color: var(--tl-accent);
  flex-shrink: 0;
}

.tl-tabs {
  display: flex;
  gap: 2px;
  padding: 6px 14px 0;
  border-bottom: 1px solid var(--tl-border);
  overflow-x: auto;
  flex-shrink: 0;
}

.tl-tab {
  padding: 8px 10px;
  border: none;
  background: transparent;
  color: var(--tl-text-muted);
  cursor: pointer;
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border-bottom: 2px solid transparent;
  transition: color 0.14s ease, border-color 0.14s ease;
}

.tl-tab.tl-active {
  color: var(--tl-accent);
  border-bottom-color: var(--tl-accent);
}

.tl-modal-body {
  padding: 14px 16px;
  overflow-y: auto;
  overflow-x: hidden;
  -webkit-overflow-scrolling: touch;
  flex: 1;
}

.tl-field {
  margin-bottom: 14px;
}

.tl-field-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.tl-field-row > div {
  min-width: 0;
  flex: 1;
}

.tl-label {
  display: block;
  font-weight: 600;
  margin-bottom: 5px;
  color: var(--tl-text);
}

.tl-hint {
  font-size: 12px;
  color: var(--tl-text-muted);
  margin-top: 3px;
  word-break: break-word;
}

.tl-input,
.tl-select,
.tl-textarea {
  width: 100%;
  min-width: 0;
  max-width: 100%;
  background: var(--tl-surface);
  color: var(--tl-text);
  border: 1px solid var(--tl-border);
  border-radius: var(--tl-radius-md);
  padding: 8px 10px;
  font-size: 13.5px;
  outline: none;
}

.tl-input:focus,
.tl-select:focus,
.tl-textarea:focus {
  border-color: var(--tl-accent);
}

.tl-textarea {
  min-height: 76px;
  resize: vertical;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

.tl-tts-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.tl-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
}

.tl-chip {
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid var(--tl-border);
  background: var(--tl-surface-soft);
  color: var(--tl-text-muted);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.tl-chip:hover {
  border-color: var(--tl-accent);
  color: var(--tl-accent);
}

.tl-dict-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.tl-dict-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  border-radius: var(--tl-radius-md);
  border: 1px solid var(--tl-border);
  background: var(--tl-surface);
}

.tl-dict-row-info {
  flex: 1;
  min-width: 0;
}

.tl-dict-row-name {
  font-weight: 600;
  font-size: 13px;
}

.tl-dict-row-desc {
  font-size: 11.5px;
  color: var(--tl-text-muted);
  word-break: break-word;
}

.tl-dict-row-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.tl-modal-footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
  padding: 12px 16px;
  border-top: 1px solid var(--tl-border);
  flex-shrink: 0;
}

.tl-btn {
  padding: 7px 14px;
  border-radius: var(--tl-radius-md);
  border: 1px solid var(--tl-border);
  background: var(--tl-surface-soft);
  color: var(--tl-text);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
}

.tl-btn:hover {
  border-color: var(--tl-accent);
  color: var(--tl-accent);
}

.tl-btn-primary {
  background: var(--tl-accent);
  border-color: var(--tl-accent);
  color: #ffffff;
}

.tl-btn-primary:hover {
  color: #ffffff;
  filter: brightness(1.08);
}

/* ========== \u5B89\u5353 / \u79FB\u52A8\u7AEF\u6DF1\u5EA6\u54CD\u5E94\u5F0F\u9002\u914D\uFF08\u5F7B\u5E95\u675C\u7EDD\u6EA2\u51FA\u5C4F\u5E55\uFF09 ========== */
@media (max-width: 640px) {
  .tl-modal-backdrop {
    align-items: flex-end;
    padding: 0;
  }

  .tl-modal {
    width: 100vw;
    max-width: 100vw;
    max-height: 86dvh;
    border-radius: 16px 16px 0 0;
    border-left: none;
    border-right: none;
    border-bottom: none;
    padding-bottom: env(safe-area-inset-bottom, 0px);
  }

  .tl-modal-header {
    padding: 12px 14px;
  }

  .tl-modal-body {
    padding: 12px 14px;
  }

  .tl-modal-footer {
    padding: 10px 14px;
  }

  .tl-tts-grid {
    grid-template-columns: 1fr;
  }

  /* \u624B\u673A\u7AEF\u8BCD\u5178\u6C14\u6CE1\u7531\u667A\u80FD\u907F\u8BA9\u7B97\u6CD5\u52A8\u6001\u51B3\u5B9A\u505C\u9760\u5728\u4E0A\u65B9\u6216\u4E0B\u65B9\uFF0C\u6B64\u5904\u4EC5\u89C4\u8303\u5706\u89D2\u4E0E\u89E6\u63A7\u5C3A\u5BF8 */
  .tl-popover {
    border-radius: 14px;
    max-width: calc(100vw - 20px);
  }

  .tl-mes-footer {
    opacity: 0.65;
  }

  .tl-footer-icon {
    width: 32px;
    height: 28px;
    font-size: 14px;
  }

  .tl-icon-btn {
    min-width: 34px;
    min-height: 34px;
    padding: 5px 8px;
    font-size: 13.5px;
  }

  .tl-pop-footer {
    padding: 6px 12px;
  }

  .tl-sel-bar {
    max-width: calc(100vw - 20px);
  }
}
`;function Pa(e=q()){let t=he().documentElement;t&&(t.setAttribute("data-tl-theme",e.theme||"tavern"),t.setAttribute("data-tl-underline",e.ui?.showWordUnderline===!1?"0":"1"))}function xf(){let e=he(),t=e.getElementById(Va);t||(t=e.createElement("style"),t.id=Va,e.head.appendChild(t)),t.textContent=Pm,Pa()}function Tf(){let e=he(),t=e.getElementById(Va);t&&t.remove(),e.documentElement.removeAttribute("data-tl-theme"),e.documentElement.removeAttribute("data-tl-underline")}var ec={};_m(ec,{BaseTransition:()=>Tl,BaseTransitionPropsValidators:()=>yi,Comment:()=>xe,DeprecationTypes:()=>Cv,EffectScope:()=>Jn,ErrorCodes:()=>Ng,ErrorTypeStrings:()=>bv,Fragment:()=>Ve,KeepAlive:()=>lE,ReactiveEffect:()=>fn,Static:()=>hn,Suspense:()=>nv,Teleport:()=>Fg,Text:()=>kn,TrackOpTypes:()=>gu,Transition:()=>kv,TransitionGroup:()=>s_,TriggerOpTypes:()=>Eu,VueElement:()=>ki,assertNumber:()=>bg,callWithAsyncErrorHandling:()=>bt,callWithErrorHandling:()=>io,camelize:()=>ce,capitalize:()=>Ct,cloneVNode:()=>Zt,compatUtils:()=>Ov,computed:()=>Ue,createApp:()=>Kr,createBlock:()=>fi,createCommentVNode:()=>dp,createElementBlock:()=>lv,createElementVNode:()=>$l,createHydrationRenderer:()=>Ml,createPropsRestProxy:()=>LE,createRenderer:()=>Pl,createSSRApp:()=>gd,createSlots:()=>NE,createStaticVNode:()=>pv,createTextVNode:()=>Fl,createVNode:()=>ye,customRef:()=>Xs,defineAsyncComponent:()=>iE,defineComponent:()=>at,defineCustomElement:()=>rd,defineEmits:()=>OE,defineExpose:()=>CE,defineModel:()=>IE,defineOptions:()=>AE,defineProps:()=>wE,defineSSRCustomElement:()=>Zv,defineSlots:()=>DE,devtools:()=>Nv,effect:()=>Qf,effectScope:()=>Xf,getCurrentInstance:()=>qe,getCurrentScope:()=>ol,getCurrentWatcher:()=>vu,getTransitionRawChildren:()=>Mr,guardReactiveProps:()=>pp,h:()=>Bl,handleError:()=>ao,hasInjectionContext:()=>Rg,hydrate:()=>b_,hydrateOnIdle:()=>eE,hydrateOnInteraction:()=>rE,hydrateOnMediaQuery:()=>oE,hydrateOnVisible:()=>nE,initCustomFormatter:()=>xp,initDirectivesForSSR:()=>N_,inject:()=>$u,isMemoSame:()=>Tp,isProxy:()=>Yn,isReactive:()=>Et,isReadonly:()=>tt,isRef:()=>Se,isRuntimeOnly:()=>_p,isShallow:()=>Fe,isVNode:()=>gn,markRaw:()=>Ws,mergeDefaults:()=>PE,mergeModels:()=>ME,mergeProps:()=>hp,nextTick:()=>Pr,nodeOps:()=>qp,normalizeClass:()=>Gn,normalizeProps:()=>Lf,normalizeStyle:()=>zn,onActivated:()=>cE,onBeforeMount:()=>pE,onBeforeUnmount:()=>Cl,onBeforeUpdate:()=>Ol,onDeactivated:()=>fE,onErrorCaptured:()=>gE,onMounted:()=>$r,onRenderTracked:()=>mE,onRenderTriggered:()=>hE,onScopeDispose:()=>Ao,onServerPrefetch:()=>dE,onUnmounted:()=>Fr,onUpdated:()=>bi,onWatcherCleanup:()=>al,openBlock:()=>kr,patchProp:()=>od,popScopeId:()=>Ag,provide:()=>kg,proxyRefs:()=>Nr,pushScopeId:()=>Cg,queuePostFlushCb:()=>Qt,reactive:()=>qt,readonly:()=>yr,ref:()=>_t,registerRuntimeCompiler:()=>Ul,render:()=>md,renderList:()=>bE,renderSlot:()=>SE,resolveComponent:()=>vE,resolveDirective:()=>yE,resolveDynamicComponent:()=>_E,resolveFilter:()=>wv,resolveTransitionHooks:()=>oo,setBlockTracking:()=>Rr,setDevtoolsHook:()=>Sv,setTransitionHooks:()=>Rt,shallowReactive:()=>Hs,shallowReadonly:()=>lu,shallowRef:()=>Ks,ssrContextKey:()=>Fu,ssrUtils:()=>Tv,stop:()=>Zf,toDisplayString:()=>ja,toHandlerKey:()=>ln,toHandlers:()=>xE,toRaw:()=>Z,toRef:()=>du,toRefs:()=>pu,toValue:()=>uu,transformVNodeArgs:()=>fv,triggerRef:()=>fu,unref:()=>Qn,useAttrs:()=>VE,useCssModule:()=>n_,useCssVars:()=>Lv,useHost:()=>sd,useId:()=>Bg,useModel:()=>BE,useSSRContext:()=>Uu,useShadowRoot:()=>t_,useSlots:()=>RE,useTemplateRef:()=>Hg,useTransitionState:()=>_i,vModelCheckbox:()=>Ql,vModelDynamic:()=>fd,vModelRadio:()=>Zl,vModelSelect:()=>ld,vModelText:()=>Vi,vShow:()=>ed,version:()=>wp,warn:()=>wi,watch:()=>Lo,watchEffect:()=>Vg,watchPostEffect:()=>Pg,watchSyncEffect:()=>Bu,withAsyncContext:()=>$E,withCtx:()=>xl,withDefaults:()=>kE,withDirectives:()=>Ig,withKeys:()=>y_,withMemo:()=>yv,withModifiers:()=>v_,withScopeId:()=>Dg});function He(e){let t=Object.create(null);for(let n of e.split(","))t[n]=1;return n=>n in t}var te={},wn=[],Ie=()=>{},On=()=>!1,Kt=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),xo=e=>e.startsWith("onUpdate:"),J=Object.assign,ur=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},Mm=Object.prototype.hasOwnProperty,le=(e,t)=>Mm.call(e,t),H=Array.isArray,an=e=>Kn(e)==="[object Map]",Ot=e=>Kn(e)==="[object Set]",wf=e=>Kn(e)==="[object Date]",kf=e=>Kn(e)==="[object RegExp]",ee=e=>typeof e=="function",z=e=>typeof e=="string",De=e=>typeof e=="symbol",ie=e=>e!==null&&typeof e=="object",As=e=>(ie(e)||ee(e))&&ee(e.then)&&ee(e.catch),Rf=Object.prototype.toString,Kn=e=>Rf.call(e),La=e=>Kn(e).slice(8,-1),To=e=>Kn(e)==="[object Object]",pr=e=>z(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Ft=He(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),$a=He("bind,cloak,else-if,else,for,html,if,model,on,once,pre,show,slot,text,memo"),Lm=1e4,Ds=e=>{let t=Object.create(null),n=0;return(o=>{let r=t[o];return r!==void 0?r:(++n>Lm&&(t=Object.create(null),n=1),t[o]=e(o))})},$m=/-\w/g,ce=Ds(e=>e.replace($m,t=>t.slice(1).toUpperCase())),Fm=/\B([A-Z])/g,ze=Ds(e=>e.replace(Fm,"-$1").toLowerCase()),Ct=Ds(e=>e.charAt(0).toUpperCase()+e.slice(1)),ln=Ds(e=>e?`on${Ct(e)}`:""),ke=(e,t)=>!Object.is(e,t),Cn=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},Is=(e,t,n,o=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:o,value:n})},Xn=e=>{let t=parseFloat(e);return isNaN(t)?e:t},wo=e=>{let t=z(e)?Number(e):NaN;return isNaN(t)?e:t},Of,dr=()=>Of||(Of=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Vf(e,t){return e+JSON.stringify(t,(n,o)=>typeof o=="function"?o.toString():o)}var Um="Infinity,undefined,NaN,isFinite,isNaN,parseFloat,parseInt,decodeURI,decodeURIComponent,encodeURI,encodeURIComponent,Math,Number,Date,Array,Object,Boolean,String,RegExp,Map,Set,JSON,Intl,BigInt,console,Error,Symbol",Pf=He(Um);var Cf=2;function Mf(e,t=0,n=e.length){if(t=Math.max(0,Math.min(t,e.length)),n=Math.max(0,Math.min(n,e.length)),t>n)return"";let o=e.split(/(\r?\n)/),r=o.filter((a,l)=>l%2===1);o=o.filter((a,l)=>l%2===0);let s=0,i=[];for(let a=0;a<o.length;a++)if(s+=o[a].length+(r[a]&&r[a].length||0),s>=t){for(let l=a-Cf;l<=a+Cf||n>s;l++){if(l<0||l>=o.length)continue;let f=l+1;i.push(`${f}${" ".repeat(Math.max(3-String(f).length,0))}|  ${o[l]}`);let u=o[l].length,c=r[l]&&r[l].length||0;if(l===a){let d=t-(s-(u+c)),p=Math.max(1,n>s?u-d:n-t);i.push("   |  "+" ".repeat(d)+"^".repeat(p))}else if(l>a){if(n>s){let d=Math.max(Math.min(n-s,u),1);i.push("   |  "+"^".repeat(d))}s+=u+c}}break}return i.join(`
`)}function zn(e){if(H(e)){let t={};for(let n=0;n<e.length;n++){let o=e[n],r=z(o)?Fa(o):zn(o);if(r)for(let s in r)t[s]=r[s]}return t}else if(z(e)||ie(e))return e}var Bm=/;(?![^(]*\))/g,Hm=/:([^]+)/,jm=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Fa(e){let t={};return e.replace(jm,n=>n.startsWith("/*")?"":n).split(Bm).forEach(n=>{if(n){let o=n.split(Hm);o.length>1&&(t[o[0].trim()]=o[1].trim())}}),t}function Gn(e){let t="";if(z(e))t=e;else if(H(e))for(let n=0;n<e.length;n++){let o=Gn(e[n]);o&&(t+=o+" ")}else if(ie(e))for(let n in e)e[n]&&(t+=n+" ");return t.trim()}function Lf(e){if(!e)return null;let{class:t,style:n}=e;return t&&!z(t)&&(e.class=Gn(t)),n&&(e.style=zn(n)),e}var Wm="html,body,base,head,link,meta,style,title,address,article,aside,footer,header,hgroup,h1,h2,h3,h4,h5,h6,nav,section,div,dd,dl,dt,figcaption,figure,picture,hr,img,li,main,ol,p,pre,ul,a,b,abbr,bdi,bdo,br,cite,code,data,dfn,em,i,kbd,mark,q,rp,rt,ruby,s,samp,small,span,strong,sub,sup,time,u,var,wbr,area,audio,map,track,video,embed,object,param,source,canvas,script,noscript,del,ins,caption,col,colgroup,table,thead,tbody,td,th,tr,button,datalist,fieldset,form,input,label,legend,meter,optgroup,option,output,progress,select,textarea,details,dialog,menu,summary,template,blockquote,iframe,tfoot",Km="svg,animate,animateMotion,animateTransform,circle,clipPath,color-profile,defs,desc,discard,ellipse,feBlend,feColorMatrix,feComponentTransfer,feComposite,feConvolveMatrix,feDiffuseLighting,feDisplacementMap,feDistantLight,feDropShadow,feFlood,feFuncA,feFuncB,feFuncG,feFuncR,feGaussianBlur,feImage,feMerge,feMergeNode,feMorphology,feOffset,fePointLight,feSpecularLighting,feSpotLight,feTile,feTurbulence,filter,foreignObject,g,hatch,hatchpath,image,line,linearGradient,marker,mask,mesh,meshgradient,meshpatch,meshrow,metadata,mpath,path,pattern,polygon,polyline,radialGradient,rect,set,solidcolor,stop,switch,symbol,text,textPath,title,tspan,unknown,use,view",Xm="annotation,annotation-xml,maction,maligngroup,malignmark,math,menclose,merror,mfenced,mfrac,mfraction,mglyph,mi,mlabeledtr,mlongdiv,mmultiscripts,mn,mo,mover,mpadded,mphantom,mprescripts,mroot,mrow,ms,mscarries,mscarry,msgroup,msline,mspace,msqrt,msrow,mstack,mstyle,msub,msubsup,msup,mtable,mtd,mtext,mtr,munder,munderover,none,semantics",zm="area,base,br,col,embed,hr,img,input,link,meta,param,source,track,wbr",Ua=He(Wm),Ba=He(Km),Ha=He(Xm),$f=He(zm),Ff="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",Uf=He(Ff),Gm=He(Ff+",async,autofocus,autoplay,controls,default,defer,disabled,inert,loop,open,required,reversed,scoped,seamless,checked,muted,multiple,selected");function ks(e){return!!e||e===""}function qm(e,t,n){if(e.length!==t.length)return!1;let o=!0;for(let r=0;o&&r<e.length;r++)o=rt(e[r],t[r],n);return o}function Af(e,t,n){if(e.size!==t.size)return!1;let o=Array.from(t),r=new Uint8Array(o.length);for(let s of e){let i=-1;for(let a=0;a<o.length;a++)if(!r[a]&&rt(s,o[a],n)){i=a;break}if(i<0)return!1;r[i]=1}return!0}function Jm(e,t,n){let o=an(e),r=an(t);if(o||r||(o=Ot(e),r=Ot(t),o||r))return o&&r?Af(e,t,n):!1;let s=Object.keys(e).length,i=Object.keys(t).length;if(s!==i)return!1;for(let a in e){let l=le(e,a),f=le(t,a);if(l&&!f||!l&&f||!rt(e[a],t[a],n))return!1}return If(e)===If(t)}function Df(e,t,n,o){n||(n=[new Map,new Map]);let[r,s]=n;if(r.has(e)||s.has(t))return r.get(e)===t&&s.get(t)===e;r.set(e,t),s.set(t,e);let i=o(e,t,n);return r.delete(e),s.delete(t),i}function rt(e,t,n){if(e===t)return!0;let o=wf(e),r=wf(t);return o||r?o&&r?e.getTime()===t.getTime():!1:(o=De(e),r=De(t),o||r?e===t:(o=H(e),r=H(t),o||r?o&&r?Df(e,t,n,qm):!1:(o=ie(e),r=ie(t),o||r?!o||!r?!1:Df(e,t,n,Jm):String(e)===String(t))))}function hr(e,t){return e.findIndex(n=>rt(n,t))}function If(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!="function"&&typeof e.valueOf!="function"?Kn(e):String(e)}var Bf=e=>!!(e&&e.__v_isRef===!0),ja=e=>z(e)?e:e==null?"":H(e)||ie(e)&&(e.toString===Rf||!ee(e.toString))?Bf(e)?ja(e.value):JSON.stringify(e,Hf,2):String(e),Hf=(e,t)=>Bf(t)?Hf(e,t.value):an(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[o,r],s)=>(n[Ma(o,s)+" =>"]=r,n),{})}:Ot(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>Ma(n))}:De(t)?Ma(t):ie(t)&&!H(t)&&!To(t)?String(t):t,Ma=(e,t="")=>{var n;return De(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};function Wa(e){return e==null?"initial":typeof e=="string"?e===""?" ":e:(typeof e!="number"||Number.isFinite(e),String(e))}function Ym(e,...t){console.warn(`[Vue warn] ${e}`,...t)}var Re,Jn=class{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&Re&&(Re.active?(this.parent=Re,this.index=(Re.scopes||(Re.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes){let o=this.scopes.slice();for(t=0,n=o.length;t<n;t++)o[t].pause()}for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes){let r=this.scopes.slice();for(t=0,n=r.length;t<n;t++)r[t].resume()}let o=this.effects.slice();for(t=0,n=o.length;t<n;t++)o[t].resume()}}run(t){if(this._active){let n=Re;try{return Re=this,t()}finally{Re=n}}}on(){++this._on===1&&(this.prevScope=Re,Re=this)}off(){if(this._on>0&&--this._on===0){if(Re===this)Re=this.prevScope;else{let t=Re;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let n,o;for(n=0,o=this.effects.length;n<o;n++)this.effects[n].stop();for(this.effects.length=0,n=0,o=this.cleanups.length;n<o;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){let r=this.scopes.slice();for(n=0,o=r.length;n<o;n++)r[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){let r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0}}};function Xf(e){return new Jn(e)}function ol(){return Re}function Ao(e,t=!1){Re&&(Re.active?Re.cleanups.push(e):e())}var ve;var Ka=new WeakSet,fn=class{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Re&&(Re.active?Re.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Ka.has(this)&&(Ka.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Gf(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,jf(this),qf(this);let t=ve,n=Ut;ve=this,Ut=!0;try{return this.fn()}finally{Jf(this),ve=t,Ut=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)il(t);this.deps=this.depsTail=void 0,jf(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Ka.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Ga(this)&&this.run()}get dirty(){return Ga(this)}},zf=0,gr,Er;function Gf(e,t=!1){if(e.flags|=8,t){e.next=Er,Er=e;return}e.next=gr,gr=e}function rl(){zf++}function sl(){if(--zf>0)return;if(Er){let t=Er;for(Er=void 0;t;){let n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;gr;){let t=gr;for(gr=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(o){e||(e=o)}t=n}}if(e)throw e}function qf(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Jf(e){let t,n=e.depsTail,o=n;for(;o;){let r=o.prevDep;o.version===-1?(o===n&&(n=r),il(o),Qm(o)):t=o,o.dep.activeLink=o.prevActiveLink,o.prevActiveLink=void 0,o=r}e.deps=t,e.depsTail=n}function Ga(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Yf(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function Yf(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===vr)||(e.globalVersion=vr,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Ga(e))))return;e.flags|=2;let t=e.dep,n=ve,o=Ut;ve=e,Ut=!0;try{qf(e);let r=e.fn(e._value);(t.version===0||ke(r,e._value))&&(e.flags|=128,e._value=r,t.version++)}catch(r){throw t.version++,r}finally{ve=n,Ut=o,Jf(e),e.flags&=-3}}function il(e,t=!1){let{dep:n,prevSub:o,nextSub:r}=e;if(o&&(o.nextSub=r,e.prevSub=void 0),r&&(r.prevSub=o,e.nextSub=void 0),n.subs===e&&(n.subs=o,!o&&n.computed)){n.computed.flags&=-5;for(let s=n.computed.deps;s;s=s.nextDep)il(s,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function Qm(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}function Qf(e,t){e.effect instanceof fn&&(e=e.effect.fn);let n=new fn(e);t&&J(n,t);try{n.run()}catch(r){throw n.stop(),r}let o=n.run.bind(n);return o.effect=n,o}function Zf(e){e.effect.stop()}var Ut=!0,eu=[];function At(){eu.push(Ut),Ut=!1}function Dt(){let e=eu.pop();Ut=e===void 0?!0:e}function jf(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let n=ve;ve=void 0;try{t()}finally{ve=n}}}var vr=0,qa=class{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},Co=class{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!ve||!Ut||ve===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==ve)n=this.activeLink=new qa(ve,this),ve.deps?(n.prevDep=ve.depsTail,ve.depsTail.nextDep=n,ve.depsTail=n):ve.deps=ve.depsTail=n,tu(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){let o=n.nextDep;o.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=o),n.prevDep=ve.depsTail,n.nextDep=void 0,ve.depsTail.nextDep=n,ve.depsTail=n,ve.deps===n&&(ve.deps=o)}return n}trigger(t){this.version++,vr++,this.notify(t)}notify(t){rl();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{sl()}}};function tu(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let o=t.deps;o;o=o.nextDep)tu(o)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}var Ms=new WeakMap,qn=Symbol(""),Ja=Symbol(""),_r=Symbol("");function je(e,t,n){if(Ut&&ve){let o=Ms.get(e);o||Ms.set(e,o=new Map);let r=o.get(n);r||(o.set(n,r=new Co),r.map=o,r.key=n),r.track()}}function zt(e,t,n,o,r,s){let i=Ms.get(e);if(!i){vr++;return}let a=l=>{l&&l.trigger()};if(rl(),t==="clear")i.forEach(a);else{let l=H(e),f=l&&pr(n);if(l&&n==="length"){let u=Number(o);i.forEach((c,d)=>{(d==="length"||d===_r||!De(d)&&d>=u)&&a(c)})}else switch((n!==void 0||i.has(void 0))&&a(i.get(n)),f&&a(i.get(_r)),t){case"add":l?f&&a(i.get("length")):(a(i.get(qn)),an(e)&&a(i.get(Ja)));break;case"delete":l||(a(i.get(qn)),an(e)&&a(i.get(Ja)));break;case"set":an(e)&&a(i.get(qn));break}}sl()}function Zm(e,t){let n=Ms.get(e);return n&&n.get(t)}function Oo(e){let t=Z(e);return t===e||(je(t,"iterate",_r),Fe(e))?t:tt(e)?Et(e)?t.map(n=>un(vt(n))):t.map(un):t.map(vt)}function br(e){return je(e=Z(e),"iterate",_r),e}function Xt(e,t){return tt(e)?un(Et(e)?vt(t):t):vt(t)}var eg={__proto__:null,[Symbol.iterator](){return Xa(this,Symbol.iterator,e=>Xt(this,e))},concat(...e){return Oo(this).concat(...e.map(t=>H(t)?Oo(t):t))},entries(){return Xa(this,"entries",e=>(e[1]=Xt(this,e[1]),e))},every(e,t){return cn(this,"every",e,t,void 0,arguments)},filter(e,t){return cn(this,"filter",e,t,n=>n.map(o=>Xt(this,o)),arguments)},find(e,t){return cn(this,"find",e,t,n=>Xt(this,n),arguments)},findIndex(e,t){return cn(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return cn(this,"findLast",e,t,n=>Xt(this,n),arguments)},findLastIndex(e,t){return cn(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return cn(this,"forEach",e,t,void 0,arguments)},includes(...e){return za(this,"includes",e)},indexOf(...e){return za(this,"indexOf",e)},join(e){return Oo(this).join(e)},lastIndexOf(...e){return za(this,"lastIndexOf",e)},map(e,t){return cn(this,"map",e,t,void 0,arguments)},pop(){return mr(this,"pop")},push(...e){return mr(this,"push",e)},reduce(e,...t){return Kf(this,"reduce",e,t)},reduceRight(e,...t){return Kf(this,"reduceRight",e,t)},shift(){return mr(this,"shift")},some(e,t){return cn(this,"some",e,t,void 0,arguments)},splice(...e){return mr(this,"splice",e)},toReversed(){return Oo(this).toReversed()},toSorted(e){return Oo(this).toSorted(e)},toSpliced(...e){return Oo(this).toSpliced(...e)},unshift(...e){return mr(this,"unshift",e)},values(){return Xa(this,"values",e=>Xt(this,e))}};function Xa(e,t,n){let o=br(e),r=o[t],s=r.call(o);if(o!==e&&!Fe(e)){if(s[Symbol.toStringTag]==="Array Iterator"){let i=Object.create(Object.getPrototypeOf(s));return i.next=()=>Wf(s.next(),n),r!==nu[t]&&Object.defineProperties(i,{return:{get(){let a=s.return;return typeof a=="function"?a.bind(s):a}},throw:{get(){let a=s.throw;return typeof a=="function"?a.bind(s):a}}}),i}s._next=s.next,s.next=()=>Wf(s._next(),n)}return s}function Wf(e,t){return e.done||(e.value=t(e.value)),e}var nu=Array.prototype;function cn(e,t,n,o,r,s){let i=br(e),a=i!==e&&!Fe(e),l=i[t];if(l!==nu[t]){let c=l.apply(e,s);return a?vt(c):c}let f=n;i!==e&&(a?f=function(c,d){return n.call(this,Xt(e,c),d,e)}:n.length>2&&(f=function(c,d){return n.call(this,c,d,e)}));let u=l.call(i,f,o);return a&&r?r(u):u}function Kf(e,t,n,o){let r=br(e),s=r!==e&&!Fe(e),i=n,a=!1;r!==e&&(s?(a=o.length===0,i=function(f,u,c){return a&&(a=!1,f=Xt(e,f)),n.call(this,f,Xt(e,u),c,e)}):n.length>3&&(i=function(f,u,c){return n.call(this,f,u,c,e)}));let l=r[t](i,...o);return a?Xt(e,l):l}function za(e,t,n){let o=Z(e);je(o,"iterate",_r);let r=o[t](...n);return(r===-1||r===!1)&&Yn(n[0])?(n[0]=Z(n[0]),o[t](...n)):r}function mr(e,t,n=[]){At(),rl();let o=Z(e)[t].apply(e,n);return sl(),Dt(),o}var tg=He("__proto__,__v_isRef,__isVue"),ou=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(De));function ng(e){De(e)||(e=String(e));let t=Z(this);return je(t,"has",e),t.hasOwnProperty(e)}var Ls=class{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,o){if(n==="__v_skip")return t.__v_skip;let r=this._isReadonly,s=this._isShallow;if(n==="__v_isReactive")return!r;if(n==="__v_isReadonly")return r;if(n==="__v_isShallow")return s;if(n==="__v_raw")return o===(r?s?au:iu:s?su:ru).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(o)?t:void 0;let i=H(t);if(!r){let l;if(i&&(l=eg[n]))return l;if(n==="hasOwnProperty")return ng}let a=Reflect.get(t,n,Se(t)?t:o);if((De(n)?ou.has(n):tg(n))||(r||je(t,"get",n),s))return a;if(Se(a)){let l=i&&pr(n)?a:a.value;return r&&ie(l)?yr(l):l}return ie(a)?r?yr(a):qt(a):a}},$s=class extends Ls{constructor(t=!1){super(!1,t)}set(t,n,o,r){let s=t[n],i=H(t)&&pr(n);if(!this._isShallow){let f=tt(s);if(!Fe(o)&&!tt(o)&&(s=Z(s),o=Z(o)),!i&&Se(s)&&!Se(o))return f||(s.value=o),!0}let a=i?Number(n)<t.length:le(t,n),l=Reflect.set(t,n,o,Se(t)?t:r);return t===Z(r)&&l&&(a?ke(o,s)&&zt(t,"set",n,o,s):zt(t,"add",n,o)),l}deleteProperty(t,n){let o=le(t,n),r=t[n],s=Reflect.deleteProperty(t,n);return s&&o&&zt(t,"delete",n,void 0,r),s}has(t,n){let o=Reflect.has(t,n);return(!De(n)||!ou.has(n))&&je(t,"has",n),o}ownKeys(t){return je(t,"iterate",H(t)?"length":qn),Reflect.ownKeys(t)}},Fs=class extends Ls{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}},og=new $s,rg=new Fs,sg=new $s(!0),ig=new Fs(!0),Ya=e=>e,Rs=e=>Reflect.getPrototypeOf(e);function ag(e,t,n){return function(...o){let r=this.__v_raw,s=Z(r),i=an(s),a=e==="entries"||e===Symbol.iterator&&i,l=e==="keys"&&i,f=r[e](...o),u=n?Ya:t?un:vt;return!t&&je(s,"iterate",l?Ja:qn),J(Object.create(f),{next(){let{value:c,done:d}=f.next();return d?{value:c,done:d}:{value:a?[u(c[0]),u(c[1])]:u(c),done:d}}})}}function Vs(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function lg(e,t){let n={get(r){let s=this.__v_raw,i=Z(s),a=Z(r);e||(ke(r,a)&&je(i,"get",r),je(i,"get",a));let{has:l}=Rs(i),f=t?Ya:e?un:vt;if(l.call(i,r))return f(s.get(r));if(l.call(i,a))return f(s.get(a));s!==i&&s.get(r)},get size(){let r=this.__v_raw;return!e&&je(Z(r),"iterate",qn),r.size},has(r){let s=this.__v_raw,i=Z(s),a=Z(r);return e||(ke(r,a)&&je(i,"has",r),je(i,"has",a)),r===a?s.has(r):s.has(r)||s.has(a)},forEach(r,s){let i=this,a=i.__v_raw,l=Z(a),f=t?Ya:e?un:vt;return!e&&je(l,"iterate",qn),a.forEach((u,c)=>r.call(s,f(u),f(c),i))}};return J(n,e?{add:Vs("add"),set:Vs("set"),delete:Vs("delete"),clear:Vs("clear")}:{add(r){let s=Z(this),i=Rs(s),a=Z(r),l=!t&&!Fe(r)&&!tt(r)?a:r;return i.has.call(s,l)||ke(r,l)&&i.has.call(s,r)||ke(a,l)&&i.has.call(s,a)||(s.add(l),zt(s,"add",l,l)),this},set(r,s){!t&&!Fe(s)&&!tt(s)&&(s=Z(s));let i=Z(this),{has:a,get:l}=Rs(i),f=a.call(i,r);f||(r=Z(r),f=a.call(i,r));let u=l.call(i,r);return i.set(r,s),f?ke(s,u)&&zt(i,"set",r,s,u):zt(i,"add",r,s),this},delete(r){let s=Z(this),{has:i,get:a}=Rs(s),l=i.call(s,r);l||(r=Z(r),l=i.call(s,r));let f=a?a.call(s,r):void 0,u=s.delete(r);return l&&zt(s,"delete",r,void 0,f),u},clear(){let r=Z(this),s=r.size!==0,i=void 0,a=r.clear();return s&&zt(r,"clear",void 0,void 0,i),a}}),["keys","values","entries",Symbol.iterator].forEach(r=>{n[r]=ag(r,e,t)}),n}function Bs(e,t){let n=lg(e,t);return(o,r,s)=>r==="__v_isReactive"?!e:r==="__v_isReadonly"?e:r==="__v_isShallow"?t:r==="__v_raw"?o:Reflect.get(le(n,r)&&r in o?n:o,r,s)}var cg={get:Bs(!1,!1)},fg={get:Bs(!1,!0)},ug={get:Bs(!0,!1)},pg={get:Bs(!0,!0)};var ru=new WeakMap,su=new WeakMap,iu=new WeakMap,au=new WeakMap;function dg(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function qt(e){return tt(e)?e:js(e,!1,og,cg,ru)}function Hs(e){return js(e,!1,sg,fg,su)}function yr(e){return js(e,!0,rg,ug,iu)}function lu(e){return js(e,!0,ig,pg,au)}function js(e,t,n,o,r){if(!ie(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;let s=r.get(e);if(s)return s;let i=dg(La(e));if(i===0)return e;let a=new Proxy(e,i===2?o:n);return r.set(e,a),a}function Et(e){return tt(e)?Et(e.__v_raw):!!(e&&e.__v_isReactive)}function tt(e){return!!(e&&e.__v_isReadonly)}function Fe(e){return!!(e&&e.__v_isShallow)}function Yn(e){return e?!!e.__v_raw:!1}function Z(e){let t=e&&e.__v_raw;return t?Z(t):e}function Ws(e){return!le(e,"__v_skip")&&Object.isExtensible(e)&&Is(e,"__v_skip",!0),e}var vt=e=>ie(e)?qt(e):e,un=e=>ie(e)?yr(e):e;function Se(e){return e?e.__v_isRef===!0:!1}function _t(e){return cu(e,!1)}function Ks(e){return cu(e,!0)}function cu(e,t){return Se(e)?e:new Qa(e,t)}var Qa=class{constructor(t,n){this.dep=new Co,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:Z(t),this._value=n?t:vt(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){let n=this._rawValue,o=this.__v_isShallow||Fe(t)||tt(t);t=o?t:Z(t),ke(t,n)&&(this._rawValue=t,this._value=o?t:vt(t),this.dep.trigger())}};function fu(e){e.dep&&e.dep.trigger()}function Qn(e){return Se(e)?e.value:e}function uu(e){return ee(e)?e():Qn(e)}var hg={get:(e,t,n)=>t==="__v_raw"?e:Qn(Reflect.get(e,t,n)),set:(e,t,n,o)=>{let r=e[t];return Se(r)&&!Se(n)?(r.value=n,!0):Reflect.set(e,t,n,o)}};function Nr(e){return Et(e)?e:new Proxy(e,hg)}var Za=class{constructor(t){this.__v_isRef=!0,this._value=void 0;let n=this.dep=new Co,{get:o,set:r}=t(n.track.bind(n),n.trigger.bind(n));this._get=o,this._set=r}get value(){return this._value=this._get()}set value(t){this._set(t)}};function Xs(e){return new Za(e)}function pu(e){let t=H(e)?new Array(e.length):{};for(let n in e)t[n]=hu(e,n);return t}var el=class{constructor(t,n,o){this._object=t,this._defaultValue=o,this.__v_isRef=!0,this._value=void 0,this._key=De(n)?n:String(n),this._raw=Z(t);let r=!0,s=t;if(!H(t)||De(this._key)||!pr(this._key))do r=!Yn(s)||Fe(s);while(r&&(s=s.__v_raw));this._shallow=r}get value(){let t=this._object[this._key];return this._shallow&&(t=Qn(t)),this._value=t===void 0?this._defaultValue:t}set value(t){if(this._shallow&&Se(this._raw[this._key])){let n=this._object[this._key];if(Se(n)){n.value=t;return}}this._object[this._key]=t}get dep(){return Zm(this._raw,this._key)}},tl=class{constructor(t){this._getter=t,this.__v_isRef=!0,this.__v_isReadonly=!0,this._value=void 0}get value(){return this._value=this._getter()}};function du(e,t,n){return Se(e)?e:ee(e)?new tl(e):ie(e)&&arguments.length>1?hu(e,t,n):_t(e)}function hu(e,t,n){return new el(e,t,n)}var nl=class{constructor(t,n,o){this.fn=t,this.setter=n,this._value=void 0,this.dep=new Co(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=vr-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=o}notify(){if(this.flags|=16,!(this.flags&8)&&ve!==this)return Gf(this,!0),!0}get value(){let t=this.dep.track();return Yf(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}};function mu(e,t,n=!1){let o,r;return ee(e)?o=e:(o=e.get,r=e.set),new nl(o,r,n)}var gu={GET:"get",HAS:"has",ITERATE:"iterate"},Eu={SET:"set",ADD:"add",DELETE:"delete",CLEAR:"clear"};var Ps={},Us=new WeakMap,An;function vu(){return An}function al(e,t=!1,n=An){if(n){let o=Us.get(n);o||Us.set(n,o=[]),o.push(e)}}function _u(e,t,n=te){let{immediate:o,deep:r,once:s,scheduler:i,augmentJob:a,call:l}=n,f=g=>{(n.onWarn||Ym)("Invalid watch source: ",g,"A watch source can only be a getter/effect function, a ref, a reactive object, or an array of these types.")},u=g=>r?g:Fe(g)||r===!1||r===0?Gt(g,1):Gt(g),c,d,p,v,m=!1,N=!1;if(Se(e)?(d=()=>e.value,m=Fe(e)):Et(e)?(d=()=>u(e),m=!0):H(e)?(N=!0,m=e.some(g=>Et(g)||Fe(g)),d=()=>e.map(g=>{if(Se(g))return g.value;if(Et(g))return u(g);if(ee(g))return l?l(g,2):g()})):ee(e)?t?d=l?()=>l(e,2):e:d=()=>{if(p){At();try{p()}finally{Dt()}}let g=An;An=c;try{return l?l(e,3,[v]):e(v)}finally{An=g}}:d=Ie,t&&r){let g=d,x=r===!0?1/0:r;d=()=>Gt(g(),x)}let w=ol(),b=()=>{c.stop(),w&&w.active&&ur(w.effects,c)};if(s&&t){let g=t;t=(...x)=>{try{return g(...x)}finally{b()}}}let E=N?new Array(e.length).fill(Ps):Ps,y=g=>{if(!(!(c.flags&1)||!c.dirty&&!g))if(t){let x=c.run();if(g||r||m||(N?x.some((C,S)=>ke(C,E[S])):ke(x,E))){let C=An;At();try{p&&p(),An=c;let S=[x,E===Ps?void 0:N&&E[0]===Ps?[]:E,v];E=x,l?l(t,3,S):t(...S)}finally{An=C,Dt()}}}else c.run()};return a&&a(y),c=new fn(d),c.scheduler=i?()=>i(y,!1):y,v=g=>al(g,!1,c),p=c.onStop=()=>{let g=Us.get(c);if(g){if(l)l(g,4);else for(let x of g)x();Us.delete(c)}},t?o?y(!0):E=c.run():i?i(y.bind(null,!0),!0):c.run(),b.pause=c.pause.bind(c),b.resume=c.resume.bind(c),b.stop=b,b}function Gt(e,t=1/0,n){if(t<=0||!ie(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,Se(e))Gt(e.value,t,n);else if(H(e))for(let o=0;o<e.length;o++)Gt(e[o],t,n);else if(Ot(e)||an(e))e.forEach(o=>{Gt(o,t,n)});else if(To(e)){for(let o in e)Gt(e[o],t,n);for(let o of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,o)&&Gt(e[o],t,n)}return e}var to=[];function mg(e){to.push(e)}function gg(){to.pop()}var ll=!1;function yu(e,...t){if(ll)return;ll=!0,At();let n=to.length?to[to.length-1].component:null,o=n&&n.appContext.config.warnHandler,r=Eg();if(o)io(o,n,11,[e+t.map(s=>{var i,a;return(a=(i=s.toString)==null?void 0:i.call(s))!=null?a:JSON.stringify(s)}).join(""),n&&n.proxy,r.map(({vnode:s})=>`at <${Sp(n,s.type)}>`).join(`
`),r]);else{let s=[`[Vue warn]: ${e}`,...t];r.length&&s.push(`
`,...vg(r)),console.warn(...s)}Dt(),ll=!1}function Eg(){let e=to[to.length-1];if(!e)return[];let t=[];for(;e;){let n=t[0];n&&n.vnode===e?n.recurseCount++:t.push({vnode:e,recurseCount:0});let o=e.component&&e.component.parent;e=o&&o.vnode}return t}function vg(e){let t=[];return e.forEach((n,o)=>{t.push(...o===0?[]:[`
`],..._g(n))}),t}function _g({vnode:e,recurseCount:t}){let n=t>0?`... (${t} recursive calls)`:"",o=e.component?e.component.parent==null:!1,r=` at <${Sp(e.component,e.type,o)}`,s=">"+n;return e.props?[r,...yg(e.props),s]:[r+s]}function yg(e){let t=[],n=Object.keys(e);return n.slice(0,3).forEach(o=>{t.push(...ku(o,e[o]))}),n.length>3&&t.push(" ..."),t}function ku(e,t,n){return z(t)?(t=JSON.stringify(t),n?t:[`${e}=${t}`]):typeof t=="number"||typeof t=="boolean"||t==null?n?t:[`${e}=${t}`]:Se(t)?(t=ku(e,Z(t.value),!0),n?t:[`${e}=Ref<`,t,">"]):ee(t)?[`${e}=fn${t.name?`<${t.name}>`:""}`]:(t=Z(t),n?t:[`${e}=`,t])}function bg(e,t){}var Ng={SETUP_FUNCTION:0,0:"SETUP_FUNCTION",RENDER_FUNCTION:1,1:"RENDER_FUNCTION",NATIVE_EVENT_HANDLER:5,5:"NATIVE_EVENT_HANDLER",COMPONENT_EVENT_HANDLER:6,6:"COMPONENT_EVENT_HANDLER",VNODE_HOOK:7,7:"VNODE_HOOK",DIRECTIVE_HOOK:8,8:"DIRECTIVE_HOOK",TRANSITION_HOOK:9,9:"TRANSITION_HOOK",APP_ERROR_HANDLER:10,10:"APP_ERROR_HANDLER",APP_WARN_HANDLER:11,11:"APP_WARN_HANDLER",FUNCTION_REF:12,12:"FUNCTION_REF",ASYNC_COMPONENT_LOADER:13,13:"ASYNC_COMPONENT_LOADER",SCHEDULER:14,14:"SCHEDULER",COMPONENT_UPDATE:15,15:"COMPONENT_UPDATE",APP_UNMOUNT_CLEANUP:16,16:"APP_UNMOUNT_CLEANUP"},Sg={sp:"serverPrefetch hook",bc:"beforeCreate hook",c:"created hook",bm:"beforeMount hook",m:"mounted hook",bu:"beforeUpdate hook",u:"updated",bum:"beforeUnmount hook",um:"unmounted hook",a:"activated hook",da:"deactivated hook",ec:"errorCaptured hook",rtc:"renderTracked hook",rtg:"renderTriggered hook",0:"setup function",1:"render function",2:"watcher getter",3:"watcher callback",4:"watcher cleanup function",5:"native event handler",6:"component event handler",7:"vnode hook",8:"directive hook",9:"transition hook",10:"app errorHandler",11:"app warnHandler",12:"ref function",13:"async component loader",14:"scheduler flush",15:"component update",16:"app unmount cleanup function"};function io(e,t,n,o){try{return o?e(...o):e()}catch(r){ao(r,t,n)}}function bt(e,t,n,o){if(ee(e)){let r=io(e,t,n,o);return r&&As(r)&&r.catch(s=>{ao(s,t,n,void 0,!0)}),r}if(H(e)){let r=[];for(let s=0;s<e.length;s++)r.push(bt(e[s],t,n,o));return r}}function ao(e,t,n,o=!0,r=!1){let s=t?t.vnode:null,{errorHandler:i,throwUnhandledErrorInProduction:a}=t&&t.appContext.config||te;if(t){let l=t.parent,f=t.proxy,u=`https://vuejs.org/error-reference/#runtime-${n}`;for(;l;){let c=l.ec;if(c&&!l.isUnmounted&&(!r||l.scope.active)){for(let d=0;d<c.length;d++)if(c[d](e,f,u)===!1)return}l=l.parent}if(i){At(),io(i,null,10,[e,f,u]),Dt();return}}xg(e,n,s,o,a)}function xg(e,t,n,o=!0,r=!1){if(r)throw e;console.error(e)}var nt=[],Bt=-1,Yt=[],In=null,Io=0,Ru=Promise.resolve(),ni=null;function Pr(e){let t=ni||Ru;return e?t.then(this?e.bind(this):e):t}function Tg(e){let t=Bt+1,n=nt.length;for(;t<n;){let o=t+n>>>1,r=nt[o],s=Or(r);s<e||s===e&&r.flags&2?t=o+1:n=o}return t}function mi(e){if(!(e.flags&1)){let t=Or(e),n=nt[nt.length-1];!n||!(e.flags&2)&&t>=Or(n)?nt.push(e):nt.splice(Tg(t),0,e),e.flags|=1,Vu()}}function Vu(){ni||(ni=Ru.then(Mu))}function Qt(e){if(!H(e))In&&e.id===-1?In.splice(Io+1,0,e):e.flags&1||(Yt.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)Yt.push(e[t]);Vu()}function Pu(e,t,n,o=Bt+1){for(;o<nt.length;o++){let r=nt[o];if(r&&r.flags&2){if(e&&r.id!==e.uid||t!==void 0&&!(r.id>=t))continue;nt.splice(o,1),o=e?o-1:Bt,r.flags&4&&(r.flags&=-2),r(),r.flags&4||(r.flags&=-2)}}}function oi(e,t,n=0){if(Yt.length){let o=Yt,r=0;if(t){o=[];for(let i=0;i<Yt.length;i++){let a=Yt[i];(a.i!==void 0?!a.i||a.i.uid<n:t.has(a))?Yt[r++]=a:o.push(a)}}let s=[...new Set(o)].sort((i,a)=>Or(i)-Or(a));if(Yt.length=r,In){for(let i=0;i<s.length;i++)In.push(s[i]);return}for(In=s,Io=0;Io<In.length;Io++){let i=In[Io];i.flags&4&&(i.flags&=-2),i.flags&8||i(),i.flags&=-2}In=null,Io=0}}var cl=!1;function wg(e,t){if(cl){e();return}let n=t===void 0?void 0:new Set(Yt);e(),cl=!0;try{Pu(void 0,t),oi(void 0,n,t)}finally{cl=!1}}var Or=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Mu(e){let t=Ie;try{for(Bt=0;Bt<nt.length;Bt++){let n=nt[Bt];n&&!(n.flags&8)&&(n.flags&4&&(n.flags&=-2),io(n,n.i,n.i?15:14),n.flags&4||(n.flags&=-2))}}finally{for(;Bt<nt.length;Bt++){let n=nt[Bt];n&&(n.flags&=-2)}Bt=-1,nt.length=0,oi(e),ni=null,(nt.length||Yt.length)&&Mu(e)}}var Og=!1;var ko,zs=[],bu=!1;function Lu(e,t){var n,o;ko=e,ko?(ko.enabled=!0,zs.forEach(({event:r,args:s})=>ko.emit(r,...s)),zs=[]):typeof window<"u"&&window.HTMLElement&&!((o=(n=window.navigator)==null?void 0:n.userAgent)!=null&&o.includes("jsdom"))?((t.__VUE_DEVTOOLS_HOOK_REPLAY__=t.__VUE_DEVTOOLS_HOOK_REPLAY__||[]).push(s=>{Lu(s,t)}),setTimeout(()=>{ko||(t.__VUE_DEVTOOLS_HOOK_REPLAY__=null,bu=!0,zs=[])},3e3)):(bu=!0,zs=[])}var Ke=null,gi=null;function Cr(e){let t=Ke;return Ke=e,gi=e&&e.type.__scopeId||null,t}function Cg(e){gi=e}function Ag(){gi=null}var Dg=e=>xl;function xl(e,t=Ke,n){if(!t||e._n)return e;let o=(...r)=>{o._d&&Rr(-1);let s=Cr(t),i=mn.length,a;try{a=e(...r)}finally{for(let l=mn.length;l>i;l--)xi();Cr(s),o._d&&Rr(1)}return a};return o._n=!0,o._c=!0,o._d=!0,o}function Ig(e,t){if(Ke===null)return e;let n=Ur(Ke),o=e.dirs||(e.dirs=[]);for(let r=0;r<t.length;r++){let[s,i,a,l=te]=t[r];s&&(ee(s)&&(s={mounted:s,updated:s}),s.deep&&Gt(i),o.push({dir:s,instance:n,value:i,oldValue:void 0,arg:a,modifiers:l}))}return e}function Jt(e,t,n,o){let r=e;if(o==="beforeMount")e._mount=e;else if(o==="beforeUpdate"){let a=t&&t._mount;a&&(a._latest=e,e._mount=a)}else if(o==="mounted"){let a=e._latest;e._mount=e._latest=void 0,a&&(r=a,a._mount=void 0)}let s=r.dirs,i=t&&t.dirs;for(let a=0;a<s.length;a++){let l=s[a];i?l.oldValue=i[a].value:o==="mounted"&&l.oldValue!==void 0&&(l=J({},l,{oldValue:void 0}));let f=l.dir[o];f&&(At(),bt(f,n,8,[e.el,l,r,t]),Dt())}}function kg(e,t){if(We){let n=We.provides,o=We.parent&&We.parent.provides;o===n&&(n=We.provides=Object.create(o)),n[e]=t}}function $u(e,t,n=!1){let o=qe();if(o||no){let r=no?no._context.provides:o?o.parent==null||o.ce?o.vnode.appContext&&o.vnode.appContext.provides:o.parent.provides:void 0;if(r&&e in r)return r[e];if(arguments.length>1)return n&&ee(t)?t.call(o&&o.proxy):t}}function Rg(){return!!(qe()||no)}var Fu=Symbol.for("v-scx"),Uu=()=>{{let e=$u(Fu);return e}};function Vg(e,t){return Ei(e,null,t)}function Pg(e,t){return Ei(e,null,{flush:"post"})}function Bu(e,t){return Ei(e,null,{flush:"sync"})}function Lo(e,t,n){return Ei(e,t,n)}function Ei(e,t,n=te){let{immediate:o,deep:r,flush:s,once:i}=n,a=J({},n),l=t&&o||!t&&s!=="post",f;if(so){if(s==="sync"){let p=Uu();f=p.__watcherHandles||(p.__watcherHandles=[])}else if(!l){let p=()=>{};return p.stop=Ie,p.resume=Ie,p.pause=Ie,p}}let u=We;a.call=(p,v,m)=>bt(p,u,v,m);let c=!1;s==="post"?a.scheduler=p=>{p.i=u,we(p,u&&u.suspense)}:s!=="sync"&&(c=!0,a.scheduler=(p,v)=>{v?p():mi(p)}),a.augmentJob=p=>{t&&(p.flags|=4),c&&(p.flags|=2,u&&(p.id=u.uid,p.i=u))};let d=_u(e,t,a);return so&&(f?f.push(d):l&&d()),d}var Dn=new WeakMap,Hu=Symbol("_vte"),vi=e=>e.__isTeleport,eo=e=>e&&(e.disabled||e.disabled===""),Mg=e=>e&&(e.defer||e.defer===""),Nu=e=>typeof SVGElement<"u"&&e instanceof SVGElement,Su=e=>typeof MathMLElement=="function"&&e instanceof MathMLElement,dl=(e,t)=>{let n=e&&e.to;return z(n)?t?t(n):null:n},Lg={name:"Teleport",__isTeleport:!0,process(e,t,n,o,r,s,i,a,l,f){let{mc:u,pc:c,pbc:d,o:{insert:p,querySelector:v,createText:m,createComment:N,parentNode:w}}=f,b=eo(t.props),{dynamicChildren:E}=t,y=(C,S,T)=>{C.shapeFlag&16&&u(C.children,S,T,r,s,i,a,l)},g=(C=t)=>{let S=eo(C.props),T=C.target=dl(C.props,v),I=hl(T,C,m,p);T&&(i!=="svg"&&Nu(T)?i="svg":i!=="mathml"&&Su(T)&&(i="mathml"),r&&r.isCE&&(r.ce._teleportTargets||(r.ce._teleportTargets=new Set)).add(T),S||(y(C,T,I),xr(C,!1)))},x=C=>{let S=()=>{if(Dn.get(C)===S){if(Dn.delete(C),eo(C.props)){let T=w(C.el)||n;y(C,T,C.anchor),xr(C,!0)}g(C)}};Dn.set(C,S),we(S,s)};if(e==null){let C=t.el=m(""),S=t.anchor=m("");if(p(C,n,o),p(S,n,o),Mg(t.props)||s&&s.pendingBranch){x(t);return}b&&(y(t,n,S),xr(t,!0)),g()}else{t.el=e.el;let C=t.anchor=e.anchor,S=Dn.get(e);if(S){S.flags|=8,Dn.delete(e),x(t);return}t.targetStart=e.targetStart;let T=t.target=e.target,I=t.targetAnchor=e.targetAnchor,P=eo(e.props),A=P?n:T,$=P?C:I;if(i==="svg"||Nu(T)?i="svg":(i==="mathml"||Su(T))&&(i="mathml"),E?(d(e.dynamicChildren,E,A,r,s,i,a),Ll(e,t,!0)):l||c(e,t,A,$,r,s,i,a,!1),b)P?t.props&&e.props&&t.props.to!==e.props.to&&(t.props.to=e.props.to):Gs(t,n,C,f,1);else if((t.props&&t.props.to)!==(e.props&&e.props.to)){let M=dl(t.props,v);M&&(t.target=M,Gs(t,M,null,f,0))}else P&&Gs(t,T,I,f,1);xr(t,b)}},remove(e,t,n,{um:o,o:{remove:r}},s){let{shapeFlag:i,children:a,anchor:l,targetStart:f,targetAnchor:u,target:c,props:d}=e,p=eo(d),v=s||!p,m=Dn.get(e);if(m&&(m.flags|=8,Dn.delete(e)),c&&(r(f),r(u)),s&&r(l),!m&&(p||c)&&i&16)for(let N=0;N<a.length;N++){let w=a[N];o(w,t,n,v,!!w.dynamicChildren)}},move:Gs,hydrate:$g};function Gs(e,t,n,{o:{insert:o},m:r},s=2){s===0&&(e.targetStart&&o(e.targetStart,t,n),o(e.targetAnchor,t,n),n=e.targetAnchor);let{el:i,anchor:a,shapeFlag:l,children:f,props:u}=e,c=s===2;if(c&&o(i,t,n),!Dn.has(e)&&(!c||eo(u))&&l&16)for(let d=0;d<f.length;d++)r(f[d],t,n,2);c&&o(a,t,n)}function $g(e,t,n,o,r,s,{o:{nextSibling:i,parentNode:a,querySelector:l,insert:f,createText:u}},c){function d(N,w){let b=w;for(;b;){if(b&&b.nodeType===8){if(b.data==="teleport start anchor")t.targetStart=b;else if(b.data==="teleport anchor"){t.targetAnchor=b,N._lpa=t.targetAnchor&&i(t.targetAnchor);break}}b=i(b)}}function p(N,w){w.anchor=c(i(N),w,a(N),n,o,r,s)}let v=t.target=dl(t.props,l),m=eo(t.props);if(v){let N=v._lpa||v.firstChild;t.shapeFlag&16&&(m?(d(v,N),p(e,t),t.targetAnchor||hl(v,t,u,f,a(e)===v?e:null)):(t.anchor=i(e),d(v,N),t.targetAnchor||hl(v,t,u,f),c(N&&i(N),t,v,n,o,r,s))),xr(t,m)}else m&&t.shapeFlag&16&&(p(e,t),t.targetStart=e,t.targetAnchor=i(e));return t.anchor&&i(t.anchor)}var Fg=Lg;function xr(e,t){let n=e.ctx;n&&n.ut&&(t?n.ut(e.el,e.anchor):n.ut(e.targetStart,e.targetAnchor))}function hl(e,t,n,o,r=null){let s=t.targetStart=n(""),i=t.targetAnchor=n("");return s[Hu]=i,e&&(o(s,e,r),o(i,e,r)),i}var yt=Symbol("_leaveCb"),Sr=Symbol("_enterCb");function _i(){let e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return $r(()=>{e.isMounted=!0}),Cl(()=>{e.isUnmounting=!0}),e}var It=[Function,Array],yi={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:It,onEnter:It,onAfterEnter:It,onEnterCancelled:It,onBeforeLeave:It,onLeave:It,onAfterLeave:It,onLeaveCancelled:It,onBeforeAppear:It,onAppear:It,onAfterAppear:It,onAppearCancelled:It},Ug={name:"BaseTransition",props:yi,setup(e,{slots:t}){let n=qe(),o=_i();return()=>{let r=t.default&&Mr(t.default(),!0),s=r&&r.length?ju(r):n.subTree?dp():void 0;if(!s)return;let i=Z(e),{mode:a}=i;if(o.isLeaving)return fl(s);let l=ri(s);if(!l)return fl(s);let f=oo(l,i,o,n);l.type!==xe&&Rt(l,f);let u=n.subTree&&ri(n.subTree);if(u&&u.type!==xe&&!kt(u,l)&&Ar(n.subTree)){let c=oo(u,i,o,n);if(Rt(u,c),a==="out-in"&&l.type!==xe)return o.isLeaving=!0,c.afterLeave=()=>{if(o.isLeaving=!1,!(n.job.flags&8))if(n.effect.flags&2){let d=()=>{n.job.flags&8||n.update()};d.i=n,mi(d)}else n.update();delete c.afterLeave,u=void 0},fl(s);a==="in-out"&&l.type!==xe?c.delayLeave=(d,p,v)=>{let m=Wu(o,u);m[String(u.key)]=u,d[yt]=()=>{p(),d[yt]=void 0,delete f.delayedLeave,u=void 0},f.delayedLeave=()=>{v(),delete f.delayedLeave,u=void 0}}:u=void 0}else u&&(u=void 0);return s}}};function ju(e){let t=e[0];if(e.length>1){let n=!1;for(let o of e)if(o.type!==xe){t=o,n=!0;break}}return t}var Tl=Ug;function Wu(e,t){let{leavingVNodes:n}=e,o=n.get(t.type);return o||(o=Object.create(null),n.set(t.type,o)),o}function oo(e,t,n,o){let{appear:r,mode:s,persisted:i=!1,onBeforeEnter:a,onEnter:l,onAfterEnter:f,onEnterCancelled:u,onBeforeLeave:c,onLeave:d,onAfterLeave:p,onLeaveCancelled:v,onBeforeAppear:m,onAppear:N,onAfterAppear:w,onAppearCancelled:b}=t,E=String(e.key),y=Wu(n,e),g=(S,T)=>{S&&bt(S,o,9,T)},x=(S,T)=>{let I=T[1];g(S,T),H(S)?S.every(P=>P.length<=1)&&I():S.length<=1&&I()},C={mode:s,persisted:i,beforeEnter(S){let T=a;if(!n.isMounted)if(r)T=m||a;else return;S[yt]&&S[yt](!0);let I=y[E];if(I&&kt(e,I)){let P=I.el[yt];if(!P){let A=Ar(I);P=A&&A.el[yt]}P&&P()}g(T,[S])},enter(S){if(!Og&&S[yt]){C.delayedLeave&&C.delayedLeave();return}let T=l,I=f,P=u;if(!n.isMounted)if(r)T=N||l,I=w||f,P=b||u;else return;let A=!1;S[Sr]=M=>{A||(A=!0,M?g(P,[S]):g(I,[S]),C.delayedLeave&&C.delayedLeave(),S[Sr]=void 0)};let $=S[Sr].bind(null,!1);T?x(T,[S,$]):$()},leave(S,T){let I=String(e.key);if(S[Sr]&&S[Sr](!0),n.isUnmounting)return T();g(c,[S]);let P=!1;S[yt]=$=>{P||(P=!0,T(),$?g(v,[S]):g(p,[S]),S[yt]=void 0,y[I]===e&&delete y[I])};let A=S[yt].bind(null,!1);y[I]=e,d?x(d,[S,A]):A()},clone(S){let T=oo(S,t,n,o);return T.afterLeave=()=>{C.afterLeave&&C.afterLeave()},T.delayLeave=(I,P,A)=>{C.delayLeave?C.delayLeave(I,P,A):A()},T.delayedLeave=()=>{C.delayedLeave&&C.delayedLeave()},T}};return C}function fl(e){if(Lr(e))return e=Zt(e),e.children=null,e}function ri(e){if(!Lr(e))return vi(e.type)&&e.children?ju(e.children):e;if(e.component)return e.component.subTree;let{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&ee(n.default))return n.default()}}function Rt(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;let n=e.component.subTree;Rt(vi(n.type)&&ri(n)||n,t)}else if(e.shapeFlag&128){let n=e.suspense;if(n){let o=n.isHydrating?n.pendingBranch:n.activeBranch;o&&Rt(o,t.clone(o))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===Ve&&H(e.children)){let n=kl(e.children,!1);n&&Rt(n,t)}}function Mr(e,t=!1,n){let o=[],r=0;for(let s=0;s<e.length;s++){let i=e[s],a=n==null?i.key:String(n)+String(i.key!=null?i.key:s);i.type===Ve?(i.patchFlag&128&&r++,o=o.concat(Mr(i.children,t,a))):(t||i.type!==xe)&&o.push(a!=null?Zt(i,{key:a}):i)}if(r>1)for(let s=0;s<o.length;s++)o[s].patchFlag=-2;return o}function Ar(e){if(e.component)return Ar(e.component.subTree);if(e.type===Ve){let t=H(e.children)&&kl(e.children,!1);return t?Ar(t):void 0}if(e.type!==xe)return e}function at(e,t){return ee(e)?J({name:e.name},t,{setup:e}):e}function Bg(){let e=qe();return e?(e.appContext.config.idPrefix||"v")+"-"+e.ids[0]+e.ids[1]++:""}function Ku(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function Hg(e){let t=qe(),n=Ks(null);if(t){let r=t.refs===te?t.refs={}:t.refs;Object.defineProperty(r,e,{enumerable:!0,get:()=>n.value,set:s=>n.value=s})}return n}function xu(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}var si=new WeakMap;function Vo(e,t,n,o,r=!1){if(H(e)){e.forEach((m,N)=>Vo(m,t&&(H(t)?t[N]:t),n,o,r));return}if(dn(o)&&!r){o.shapeFlag&512&&o.type.__asyncResolved&&o.component.subTree.component&&Vo(e,t,n,o.component.subTree);return}let s=o.shapeFlag&4?Ur(o.component):o.el,i=r?null:s,{i:a,r:l}=e,f=t&&t.r,u=a.refs===te?a.refs={}:a.refs,c=a.setupState,d=Z(c),p=c===te?On:m=>xu(u,m)?!1:le(d,m),v=(m,N)=>!(N&&xu(u,N));if(f!=null&&f!==l){if(Tu(t),z(f))u[f]=null,p(f)&&(c[f]=null);else if(Se(f)){let m=t;v(f,m.k)&&(f.value=null),m.k&&(u[m.k]=null)}}if(ee(l))io(l,a,12,[i,u]);else{let m=z(l),N=Se(l);if(m||N){let w=()=>{if(e.f){let b=m?p(l)?c[l]:u[l]:v(l)||!e.k?l.value:u[e.k];if(r)H(b)&&ur(b,s);else if(H(b))b.includes(s)||b.push(s);else if(m)u[l]=[s],p(l)&&(c[l]=u[l]);else{let E=[s];v(l,e.k)&&(l.value=E),e.k&&(u[e.k]=E)}}else m?(u[l]=i,p(l)&&(c[l]=i)):N&&(v(l,e.k)&&(l.value=i),e.k&&(u[e.k]=i))};if(i){let b=()=>{w(),si.delete(e)};b.id=-1,si.set(e,b),we(b,n)}else Tu(e),w()}}}function Tu(e){let t=si.get(e);t&&(t.flags|=8,si.delete(e))}var wu=!1,Do=()=>{wu||(console.error("Hydration completed but contains mismatches."),wu=!0)},jg=e=>e.namespaceURI.includes("svg")&&e.tagName!=="foreignObject",Wg=e=>e.namespaceURI.includes("MathML"),qs=e=>{if(e.nodeType===1){if(jg(e))return"svg";if(Wg(e))return"mathml"}},Ro=e=>e.nodeType===8;function Kg(e){let{mt:t,p:n,o:{patchProp:o,createText:r,nextSibling:s,parentNode:i,remove:a,insert:l,createComment:f}}=e,u=(E,y)=>{if(!y.hasChildNodes()){n(null,E,y),oi(),y._vnode=E;return}c(y.firstChild,E,null,null,null),oi(),y._vnode=E},c=(E,y,g,x,C,S=!1)=>{S=S||!!y.dynamicChildren;let T=Ro(E)&&E.data==="[",I=()=>m(E,y,g,x,C,T),{type:P,ref:A,shapeFlag:$,patchFlag:M}=y,W=E.nodeType;y.el=E,M===-2&&(S=!1,y.dynamicChildren=null);let j=null;switch(P){case kn:W!==3?y.children===""?(l(y.el=r(""),i(E),E),j=E):j=I():(E.data!==y.children&&(Do(),E.data=y.children),j=s(E));break;case xe:b(E)?(j=s(E),w(y.el=E.content.firstChild,E,g)):W!==8||T?j=I():j=s(E);break;case hn:if(T&&(E=s(E),W=E.nodeType),W===1||W===3){j=E;let ae=!y.children.length;for(let pe=0;pe<y.staticCount;pe++)ae&&(y.children+=j.nodeType===1?j.outerHTML:j.data),pe===y.staticCount-1&&(y.anchor=j),j=s(j);return T?s(j):j}else I();break;case Ve:T?j=v(E,y,g,x,C,S):j=I();break;default:if($&1)(W!==1||y.type.toLowerCase()!==E.tagName.toLowerCase())&&!b(E)?j=I():j=d(E,y,g,x,C,S);else if($&6){y.slotScopeIds=C;let ae=i(E);if(T?j=N(E):Ro(E)&&E.data==="teleport start"?j=N(E,E.data,"teleport end"):j=s(E),t(y,ae,null,g,x,qs(ae),S),(dn(y)||y.component.asyncDep)&&!y.component.subTree){let pe;T?(pe=ye(hn),pe.anchor=j?j.previousSibling:ae.lastChild):pe=E.nodeType===3?Fl(""):ye(E.nodeType===8?xe:"div"),pe.el=E,y.component.subTree=pe}}else $&64?W!==8?j=I():j=y.type.hydrate(E,y,g,x,C,S,e,p):$&128&&(j=y.type.hydrate(E,y,g,x,qs(i(E)),C,S,e,c))}return A!=null&&Vo(A,null,x,y),j},d=(E,y,g,x,C,S)=>{S=S||!!y.dynamicChildren;let{type:T,dynamicProps:I,props:P,patchFlag:A,shapeFlag:$,dirs:M,transition:W}=y,j=T==="input"||T==="option",ae=!!I;if(j||ae||A!==-1){M&&Jt(y,null,g,"created");let pe=!1;if(b(E)){pe=ip(null,W)&&g&&g.vnode.props&&g.vnode.props.appear;let se=E.content.firstChild;if(pe){let Le=se.getAttribute("class");Le&&(se.$cls=Le),W.beforeEnter(se)}w(se,E,g),y.el=E=se}if($&16&&!(P&&(P.innerHTML||P.textContent))){let se=p(E.firstChild,y,E,g,x,C,S);for(se&&!Zs(E,1)&&Do();se;){let Le=se;se=se.nextSibling,a(Le)}}else if($&8){let se=y.children;se[0]===`
`&&(E.tagName==="PRE"||E.tagName==="TEXTAREA")&&(se=se.slice(1));let{textContent:Le}=E;Le!==se&&Le!==se.replace(/\r\n|\r/g,`
`)&&(Zs(E,0)||Do(),E.textContent=y.children)}if(P){if(j||ae||!S||A&48){let se=E.tagName.includes("-"),Le=E.namespaceURI.includes("svg")?"svg":E.namespaceURI.includes("MathML")?"mathml":void 0;for(let Ee in P)if(j&&(Ee.endsWith("value")||Ee==="indeterminate")||Kt(Ee)&&!Ft(Ee)||Ee[0]==="."||se&&!Ft(Ee)||I&&I.includes(Ee)){if(zg(E,Ee,P[Ee]))continue;o(E,Ee,null,P[Ee],Le,g)}}else if(P.onClick)o(E,"onClick",null,P.onClick,void 0,g);else if(A&4&&Et(P.style))for(let se in P.style)P.style[se]}let me;(me=P&&P.onVnodeBeforeMount)&&st(me,g,y),M&&Jt(y,null,g,"beforeMount"),((me=P&&P.onVnodeMounted)||M||pe)&&ci(()=>{me&&st(me,g,y),pe&&W.enter(E),M&&Jt(y,null,g,"mounted")},x)}return E.nextSibling},p=(E,y,g,x,C,S,T)=>{T=T||!!y.dynamicChildren;let I=y.children,P=I.length,A=!1;for(let $=0;$<P;$++){let M=T?I[$]:I[$]=it(I[$]),W=M.type===kn;E?(W&&!T&&$+1<P&&it(I[$+1]).type===kn&&(l(r(E.data.slice(M.children.length)),g,s(E)),E.data=M.children),E=c(E,M,x,C,S,T)):W&&!M.children?l(M.el=r(""),g):(A||(A=!0,Zs(g,1)||Do()),n(null,M,g,null,x,C,qs(g),S))}return E},v=(E,y,g,x,C,S)=>{let{slotScopeIds:T}=y;T&&(C=C?C.concat(T):T);let I=i(E),P=p(s(E),y,I,g,x,C,S);return P&&Ro(P)&&P.data==="]"?s(y.anchor=P):(Do(),l(y.anchor=f("]"),I,P),P)},m=(E,y,g,x,C,S)=>{if(qg(E,y)||Do(),y.el=null,S){let P=N(E);for(;;){let A=s(E);if(A&&A!==P)a(A);else break}}let T=s(E),I=i(E);return a(E),n(null,y,I,T,g,x,qs(I),C),g&&g.vnode.el===E&&(g.vnode.el=y.el,Si(g,y.el)),T},N=(E,y="[",g="]")=>{let x=0;for(;E;)if(E=s(E),E&&Ro(E)&&(E.data===y&&x++,E.data===g)){if(x===0)return s(E);x--}return E},w=(E,y,g)=>{let x=y.parentNode;x&&x.replaceChild(E,y);let C=g;for(;C;)C.vnode.el===y&&(C.vnode.el=C.subTree.el=E),C=C.parent},b=E=>E.nodeType===1&&E.tagName==="TEMPLATE";return[u,c]}var Xg=new Set(["src","srcset","href","poster"]);function zg(e,t,n){return Xg.has(t)?e.getAttribute(t)===(n==null?null:`${n}`):!1}var ii="data-allow-mismatch",Gg={0:"text",1:"children",2:"class",3:"style",4:"attribute"};function Zs(e,t){if(t===0||t===1)for(;e&&!e.hasAttribute(ii);)e=e.parentElement;return wl(e&&e.getAttribute(ii),t)}function wl(e,t){if(e==null)return!1;if(e==="")return!0;{let n=e.split(",");return t===0&&n.includes("children")?!0:n.includes(Gg[t])}}function qg(e,t){return Zs(e.parentElement,1)||Jg(e)||Yg(t)}function Jg(e){return e.nodeType===1&&wl(e.getAttribute(ii),1)}function Yg({props:e}){let t=e&&e[ii];return typeof t=="string"&&wl(t,1)}var Qg=dr().requestIdleCallback||(e=>setTimeout(e,1)),Zg=dr().cancelIdleCallback||(e=>clearTimeout(e)),eE=(e=1e4)=>t=>{let n=Qg(t,{timeout:e});return()=>Zg(n)};function tE(e){let{top:t,left:n,bottom:o,right:r}=e.getBoundingClientRect(),{innerHeight:s,innerWidth:i}=window;return(t>0&&t<s||o>0&&o<s)&&(n>0&&n<i||r>0&&r<i)}var nE=e=>(t,n)=>{let o=new IntersectionObserver(s=>{for(let i of s)if(i.isIntersecting){o.disconnect(),t();break}},e),r=s=>{if(tE(s))return t(),o.disconnect(),!1;if(getComputedStyle(s).display==="contents"){for(let i=0;i<s.children.length;i++)if(r(s.children[i])===!1)return!1}o.observe(s)};return n(s=>{if(s instanceof Element)return r(s)}),()=>o.disconnect()},oE=e=>t=>{if(e){let n=matchMedia(e);if(n.matches)t();else return n.addEventListener("change",t,{once:!0}),()=>n.removeEventListener("change",t)}},rE=(e=[])=>(t,n)=>{z(e)&&(e=[e]);let o=!1,r=i=>{o||(o=!0,s(),t(),i.target.dispatchEvent(new i.constructor(i.type,i)))},s=()=>{n(i=>{for(let a of e)i.removeEventListener(a,r)})};return n(i=>{for(let a of e)i.addEventListener(a,r,{once:!0})}),s};function sE(e,t){if(Ro(e)&&e.data==="["){let n=1,o=e.nextSibling;for(;o;){if(o.nodeType===1){if(t(o)===!1)break}else if(Ro(o))if(o.data==="]"){if(--n===0)break}else o.data==="["&&n++;o=o.nextSibling}}else t(e)}var dn=e=>!!e.type.__asyncLoader;function iE(e){ee(e)&&(e={loader:e});let{loader:t,loadingComponent:n,errorComponent:o,delay:r=200,hydrate:s,timeout:i,suspensible:a=!0,onError:l}=e,f=null,u,c=0,d=()=>(c++,f=null,p()),p=()=>{let v;return f||(v=f=t().catch(m=>{if(m=m instanceof Error?m:new Error(String(m)),l)return new Promise((N,w)=>{l(m,()=>N(d()),()=>w(m),c+1)});throw m}).then(m=>v!==f&&f?f:(m&&(m.__esModule||m[Symbol.toStringTag]==="Module")&&(m=m.default),u=m,m)))};return at({name:"AsyncComponentWrapper",__asyncLoader:p,__asyncHydrate(v,m,N){let w=v.isConnected,b=!1;(m.bu||(m.bu=[])).push(()=>b=!0);let E=()=>{b||!v.parentNode||w&&!v.isConnected||N()},y=s?()=>{let g=s(E,x=>sE(v,x));g&&(m.bum||(m.bum=[])).push(g)}:E;u?y():p().then(()=>!m.isUnmounted&&y())},get __asyncResolved(){return u},setup(){let v=We;if(Ku(v),u)return()=>Js(u,v);let m=g=>{f=null,ao(g,v,13,!o,!0)};if(a&&v.suspense||so)return p().then(g=>()=>Js(g,v)).catch(g=>(m(g),()=>o?ye(o,{error:g}):null));let N=_t(!1),w=_t(),b=_t(!!r),E,y;return Ao(()=>{E!=null&&clearTimeout(E),y!=null&&clearTimeout(y)}),r&&(y=setTimeout(()=>{v.isUnmounted||(b.value=!1)},r)),i!=null&&(E=setTimeout(()=>{if(!v.isUnmounted&&!N.value&&!w.value){let g=new Error(`Async component timed out after ${i}ms.`);m(g),w.value=g}},i)),p().then(()=>{v.isUnmounted||(N.value=!0,v.parent&&Lr(v.parent.vnode)&&v.parent.update())}).catch(g=>{if(v.isUnmounted){f=null;return}m(g),w.value=g}),()=>{if(N.value&&u)return Js(u,v);if(w.value&&o)return ye(o,{error:w.value});if(n&&!b.value)return Js(n,v)}}})}function Js(e,t){let{ref:n,props:o,children:r,ce:s}=t.vnode,i=ye(e,o,r);return i.ref=n,i.ce=s,delete t.vnode.ce,i}var Lr=e=>e.type.__isKeepAlive,aE={name:"KeepAlive",__isKeepAlive:!0,props:{include:[String,RegExp,Array],exclude:[String,RegExp,Array],max:[String,Number]},setup(e,{slots:t}){let n=qe(),o=n.ctx;if(!o.renderer)return()=>{let b=t.default&&t.default();return b&&b.length===1?b[0]:b};let r=new Map,s=new Set,i=null,a=n.suspense,{renderer:{p:l,m:f,um:u,o:{createElement:c}}}=o,d=c("div");o.activate=(b,E,y,g,x)=>{let C=b.component;f(b,E,y,0,a),l(C.vnode,b,E,y,C,a,g,b.slotScopeIds,x),we(()=>{C.isDeactivated=!1,C.a&&Cn(C.a);let S=b.props&&b.props.onVnodeMounted;S&&st(S,C.parent,b)},a)},o.deactivate=b=>{let E=r.get(b.key==null?b.type:b.key);if(!E||E.component!==b.component)return!1;let y=b.component;return ai(y.m),ai(y.a),f(b,d,null,1,a),we(()=>{y.da&&Cn(y.da);let g=b.props&&b.props.onVnodeUnmounted;g&&st(g,y.parent,b),y.isDeactivated=!0},a),!0};function p(b){Ys(b),u(b,n,a,!0)}function v(b){r.forEach((E,y)=>{let g=hi(dn(E)?E.type.__asyncResolved||{}:E.type);g&&!b(g)&&m(y)})}function m(b){let E=r.get(b);E&&(!i||!kt(E,i))?p(E):i&&(Ys(i),E&&Ys(E)),r.delete(b),s.delete(b)}Lo(()=>[e.include,e.exclude],([b,E])=>{b&&v(y=>Tr(b,y)),E&&v(y=>!Tr(E,y))},{flush:"post",deep:!0});let N=null,w=()=>{if(N!=null)if(li(n.subTree.type)){let b=()=>{let E=Qs(n.subTree);E.component&&r.set(N,E)};n.subTree.suspense.pendingBranch?we(b,n.subTree.suspense):b()}else r.set(N,Qs(n.subTree))};return $r(w),bi(w),Cl(()=>{r.forEach(b=>{let{subTree:E,suspense:y}=n,g=Qs(E);if(b.type===g.type&&b.key===g.key){Ys(g);let x=g.component.da;x&&we(x,y);return}p(b)})}),()=>{if(N=null,!t.default)return i=null;let b=t.default(),E=b[0];if(b.length>1)return i=null,b;if(!gn(E)||!(E.shapeFlag&4)&&!(E.shapeFlag&128))return i=null,E;let y=Qs(E);if(y.type===xe)return i=null,y;let g=y.type,x=hi(dn(y)?y.type.__asyncResolved||{}:g),{include:C,exclude:S,max:T}=e;if(C&&(!x||!Tr(C,x))||S&&x&&Tr(S,x))return y.shapeFlag&=-257,i=y,E;let I=y.key==null?g:y.key,P=r.get(I);return y.el&&(y=Zt(y),E.shapeFlag&128&&(E.ssContent=y)),N=I,P?(y.el=P.el,y.component=P.component,y.transition&&Rt(y,y.transition),y.shapeFlag|=512,s.delete(I),s.add(I)):(s.add(I),T&&s.size>parseInt(T,10)&&m(s.values().next().value)),y.shapeFlag|=256,i=y,li(E.type)?E:y}}},lE=aE;function Tr(e,t){return H(e)?e.some(n=>Tr(n,t)):z(e)?e.split(",").includes(t):kf(e)?(e.lastIndex=0,e.test(t)):!1}function cE(e,t){Xu(e,"a",t)}function fE(e,t){Xu(e,"da",t)}function Xu(e,t,n=We){let o=e.__wdc||(e.__wdc=()=>{let r=n;for(;r;){if(r.isDeactivated)return;r=r.parent}return e()});if(Dr(t,o,n),n){let r=n.parent;for(;r&&r.parent;)Lr(r.parent.vnode)&&uE(o,t,n,r),r=r.parent}}function uE(e,t,n,o){let r=Dr(t,e,o,!0),s=Dr("um",()=>ur(o[t],r),n);s.flags=16}function Ys(e){e.shapeFlag&=-257,e.shapeFlag&=-513}function Qs(e){return e.shapeFlag&128?e.ssContent:e}function Dr(e,t,n=We,o=!1){if(n){let r=n[e]||(n[e]=[]),s=t.__weh||(t.__weh=(...i)=>{At();let a=Ti(n),l=bt(t,n,e,i);return a(),Dt(),l});return o?r.unshift(s):r.push(s),s}}var En=e=>(t,n=We)=>{(!so||e==="sp")&&Dr(e,(...o)=>t(...o),n)},pE=En("bm"),$r=En("m"),Ol=En("bu"),bi=En("u"),Cl=En("bum"),Fr=En("um"),dE=En("sp"),hE=En("rtg"),mE=En("rtc");function gE(e,t=We){Dr("ec",e,t)}var Al="components",EE="directives";function vE(e,t){return Dl(Al,e,!0,t)||e}var zu=Symbol.for("v-ndc");function _E(e){return z(e)?Dl(Al,e,!1)||e:e||zu}function yE(e){return Dl(EE,e)}function Dl(e,t,n=!0,o=!1){let r=Ke||We;if(r){let s=r.type;if(e===Al){let a=hi(s,!1);if(a&&(a===t||a===ce(t)||a===Ct(ce(t))))return s}let i=Ou(r[e]||s[e],t)||Ou(r.appContext[e],t);return!i&&o?s:i}}function Ou(e,t){return e&&(e[t]||e[ce(t)]||e[Ct(ce(t))])}function bE(e,t,n,o){let r,s=n&&n[o],i=H(e);if(i||z(e)){let a=i&&Et(e),l=!1,f=!1;a&&(l=!Fe(e),f=tt(e),e=br(e)),r=new Array(e.length);for(let u=0,c=e.length;u<c;u++)r[u]=t(l?f?un(vt(e[u])):vt(e[u]):e[u],u,void 0,s&&s[u])}else if(typeof e=="number")if(!Number.isInteger(e)||e<0)r=[];else{r=new Array(e);for(let a=0;a<e;a++)r[a]=t(a+1,a,void 0,s&&s[a])}else if(ie(e))if(e[Symbol.iterator])r=Array.from(e,(a,l)=>t(a,l,void 0,s&&s[l]));else{let a=Object.keys(e);r=new Array(a.length);for(let l=0,f=a.length;l<f;l++){let u=a[l];r[l]=t(e[u],u,l,s&&s[l])}}else r=[];return n&&(n[o]=r),r}function NE(e,t){for(let n=0;n<t.length;n++){let o=t[n];if(H(o))for(let r=0;r<o.length;r++)e[o[r].name]=o[r].fn;else o&&(e[o.name]=o.key?(...r)=>{let s=o.fn(...r);return s&&(s.key=o.key),s}:o.fn)}return e}function SE(e,t,n,o,r,s){if(n==null&&(n={}),Ke.ce||Ke.parent&&dn(Ke.parent)&&Ke.parent.ce){let f=s!=null&&n.key==null?J({},n,{key:s}):n,u=Object.keys(f).length>0;return t!=="default"&&(f.name=t),kr(),fi(Ve,null,[ye("slot",f,o&&o())],u?-2:64)}let i=e[t];i&&i._c&&(i._d=!1);let a=mn.length;kr();let l;try{let f=i&&Il(i(n)),u=n.key||s||f&&f.key;l=fi(Ve,{key:(u&&!De(u)?u:`_${t}`)+(!f&&o?"_fb":"")},f||(o?o():[]),f&&e._===1?64:-2)}catch(f){for(let u=mn.length;u>a;u--)xi();throw f}finally{i&&i._c&&(i._d=!0)}return!r&&l.scopeId&&(l.slotScopeIds=[l.scopeId+"-s"]),l}function Il(e){return e.some(t=>gn(t)?!(t.type===xe||t.type===Ve&&!Il(t.children)):!0)?e:null}function xE(e,t){let n={};for(let o in e)n[t&&/[A-Z]/.test(o)?`on:${o}`:ln(o)]=e[o];return n}var ml=e=>e?Ep(e)?Ur(e):ml(e.parent):null;var wr=J(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>ml(e.parent),$root:e=>ml(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>e.type,$forceUpdate:e=>e.f||(e.f=()=>{mi(e.update)}),$nextTick:e=>e.n||(e.n=Pr.bind(e.proxy)),$watch:e=>Ie});var ul=(e,t)=>e!==te&&!e.__isScriptSetup&&le(e,t),gl={get({_:e},t){if(t==="__v_skip")return!0;let{ctx:n,setupState:o,data:r,props:s,accessCache:i,type:a,appContext:l}=e;if(t[0]!=="$"){let d=i[t];if(d!==void 0)switch(d){case 1:return o[t];case 2:return r[t];case 4:return n[t];case 3:return s[t]}else{if(ul(o,t))return i[t]=1,o[t];if(le(s,t))return i[t]=3,s[t];if(n!==te&&le(n,t))return i[t]=4,n[t];i[t]=0}}let f=wr[t],u,c;if(f)return t==="$attrs"&&je(e.attrs,"get",""),f(e);if((u=a.__cssModules)&&(u=u[t]))return u;if(n!==te&&le(n,t))return i[t]=4,n[t];if(c=l.config.globalProperties,le(c,t))return c[t]},set({_:e},t,n){let{data:o,setupState:r,ctx:s}=e;return ul(r,t)?(r[t]=n,!0):le(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(s[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:o,appContext:r,props:s,type:i}},a){let l;return!!(n[a]||ul(t,a)||le(s,a)||le(o,a)||le(wr,a)||le(r.config.globalProperties,a)||(l=i.__cssModules)&&l[a])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:le(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}},TE=J({},gl,{get(e,t){if(t!==Symbol.unscopables)return gl.get(e,t,e)},has(e,t){return t[0]!=="_"&&!Pf(t)}});function wE(){return null}function OE(){return null}function CE(e){}function AE(e){}function DE(){return null}function IE(){}function kE(e,t){return null}function RE(){return Gu("useSlots").slots}function VE(){return Gu("useAttrs").attrs}function Gu(e){let t=qe();return t.setupContext||(t.setupContext=Np(t))}function El(e){return H(e)?e.reduce((t,n)=>(t[n]=null,t),{}):e}function PE(e,t){let n=El(e);for(let o in t){if(o.startsWith("__skip"))continue;let r=n[o];r?H(r)||ee(r)?r=n[o]={type:r,default:t[o]}:r.default=t[o]:r===null&&(r=n[o]={default:t[o]}),r&&t[`__skip_${o}`]&&(r.skipFactory=!0)}return n}function ME(e,t){return!e||!t?e||t:H(e)&&H(t)?e.concat(t):J({},El(e),El(t))}function LE(e,t){let n={};for(let o in e)t.includes(o)||Object.defineProperty(n,o,{enumerable:!0,get:()=>e[o]});return n}function $E(e){let t=qe(),n=so,o=e();Vr(),n&&Rn(!1);let r=()=>{Ti(t),n&&Rn(!0)},s=()=>{qe()!==t&&t.scope.off(),Vr(),n&&Rn(!1)};return As(o)&&(o=o.catch(i=>{throw r(),Promise.resolve().then(()=>Promise.resolve().then(s)),i})),[o,()=>{r(),Promise.resolve().then(s)}]}function qu(){return{app:null,config:{isNativeTag:On,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}var FE=0;function UE(e,t){return function(o,r=null){ee(o)||(o=J({},o)),r!=null&&!ie(r)&&(r=null);let s=qu(),i=new WeakSet,a=[],l=!1,f=s.app={_uid:FE++,_component:o,_props:r,_container:null,_context:s,_instance:null,version:wp,get config(){return s.config},set config(u){},use(u,...c){return i.has(u)||(u&&ee(u.install)?(i.add(u),u.install(f,...c)):ee(u)&&(i.add(u),u(f,...c))),f},mixin(u){return f},component(u,c){return c?(s.components[u]=c,f):s.components[u]},directive(u,c){return c?(s.directives[u]=c,f):s.directives[u]},mount(u,c,d){if(!l){let p=f._ceVNode||ye(o,r);return p.appContext=s,d===!0?d="svg":d===!1&&(d=void 0),c&&t?t(p,u):e(p,u,d),l=!0,f._container=u,u.__vue_app__=f,Ur(p.component)}},onUnmount(u){a.push(u)},unmount(){l&&(bt(a,f._instance,16),e(null,f._container),delete f._container.__vue_app__)},provide(u,c){return s.provides[u]=c,f},runWithContext(u){let c=no;no=f;try{return u()}finally{no=c}}};return f}}var no=null;function BE(e,t,n=te){let o=qe(),r=ce(t),s=ze(t),i=Ju(e,r),a=Xs((l,f)=>{let u,c=te,d;return Bu(()=>{let p=e[r];ke(u,p)&&(u=p,f())}),{get(){return l(),n.get?n.get(u):u},set(p){let v=n.set?n.set(p):p;if(!ke(v,u)&&!(c!==te&&ke(p,c)))return;let m=o.vnode.props,N=!!(m&&(t in m||r in m||s in m)&&(`onUpdate:${t}`in m||`onUpdate:${r}`in m||`onUpdate:${s}`in m));N||(u=p,f()),o.emit(`update:${t}`,v),ke(p,c)&&(ke(p,v)&&!ke(v,d)||N&&c!==te&&!ke(v,u))&&f(),c=p,d=v}}});return a[Symbol.iterator]=()=>{let l=0;return{next(){return l<2?{value:l++?i||te:a,done:!1}:{done:!0}}}},a}var Ju=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${ce(t)}Modifiers`]||e[`${ze(t)}Modifiers`];function HE(e,t,...n){if(e.isUnmounted)return;let o=e.vnode.props||te,r=n,s=t.startsWith("update:"),i=s&&Ju(o,t.slice(7));i&&(i.trim&&(r=n.map(u=>z(u)?u.trim():u)),i.number&&(r=r.map(Xn)));let a,l=o[a=ln(t)]||o[a=ln(ce(t))];!l&&s&&(l=o[a=ln(ze(t))]),l&&bt(l,e,6,r);let f=o[a+"Once"];if(f){if(!e.emitted)e.emitted={};else if(e.emitted[a])return;e.emitted[a]=!0,bt(f,e,6,r)}}function jE(e,t,n=!1){let o=t.emitsCache,r=o.get(e);if(r!==void 0)return r;let s=e.emits,i={};return!s&&!!1?(ie(e)&&o.set(e,null),null):(H(s)?s.forEach(l=>i[l]=null):J(i,s),ie(e)&&o.set(e,i),i)}function Ni(e,t){return!e||!Kt(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),le(e,t[0].toLowerCase()+t.slice(1))||le(e,ze(t))||le(e,t))}function ei(e){let{type:t,vnode:n,proxy:o,withProxy:r,propsOptions:[s],slots:i,attrs:a,emit:l,render:f,renderCache:u,props:c,data:d,setupState:p,ctx:v,inheritAttrs:m}=e,N=Cr(e),w,b;try{if(n.shapeFlag&4){let g=r||o,x=g;w=it(f.call(x,g,u,c,p,d,v)),b=a}else{let g=t;w=it(g.length>1?g(c,{attrs:a,slots:i,emit:l}):g(c,null)),b=t.props?a:WE(a)}}catch(g){mn.length=0,ao(g,e,1),w=ye(xe)}let E=w,y;if(b&&m!==!1){let g=Object.keys(b),{shapeFlag:x}=E;g.length&&x&7&&(s&&g.some(xo)&&(b=KE(b,s)),E=Zt(E,b,!1,!0))}if(n.dirs&&(E=Zt(E,null,!1,!0),E.dirs=E.dirs?E.dirs.concat(n.dirs):n.dirs),n.transition){let g=vi(E.type)&&ri(E)||E;Rt(g,n.transition)}return w=E,Cr(N),w}function kl(e,t=!0){let n;for(let o=0;o<e.length;o++){let r=e[o];if(gn(r)){if(r.type!==xe||r.children==="v-if"){if(n)return;n=r}}else return}return n}var WE=e=>{let t;for(let n in e)(n==="class"||n==="style"||Kt(n))&&((t||(t={}))[n]=e[n]);return t},KE=(e,t)=>{let n={};for(let o in e)(!xo(o)||!(o.slice(9)in t))&&(n[o]=e[o]);return n};function XE(e,t,n){let{props:o,children:r,component:s}=e,{props:i,children:a,patchFlag:l}=t,f=s.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&l>=0){if(l&1024)return!0;if(l&16)return o?Cu(o,i,f):!!i;if(l&8){let u=t.dynamicProps;for(let c=0;c<u.length;c++){let d=u[c];if(Yu(i,o,d)&&!Ni(f,d))return!0}}}else return(r||a)&&(!a||!a.$stable)?!0:o===i?!1:o?i?Cu(o,i,f):!0:!!i;return!1}function Cu(e,t,n){let o=Object.keys(t);if(o.length!==Object.keys(e).length)return!0;for(let r=0;r<o.length;r++){let s=o[r];if(!le(e,s)||Yu(t,e,s)&&!Ni(n,s))return!0}return!1}function Yu(e,t,n){let o=e[n],r=t[n];return n==="style"&&ie(o)&&ie(r)?!rt(o,r):o!==r}function Si({vnode:e,parent:t,suspense:n},o){for(;t;){let r=t.subTree;if(r.suspense&&r.suspense.activeBranch===e&&(r.suspense.vnode.el=r.el=o,e=r),r===e)(e=t.vnode).el=o,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=o)}var Qu={},Zu=()=>Object.create(Qu),ep=e=>Object.getPrototypeOf(e)===Qu;function zE(e,t,n,o=!1){let r={},s=Zu();e.propsDefaults=Object.create(null),tp(e,t,r,s);for(let i in e.propsOptions[0])i in r||(r[i]=void 0);n?e.props=o?r:Hs(r):e.type.props?e.props=r:e.props=s,e.attrs=s}function GE(e,t,n,o){let{props:r,attrs:s,vnode:{patchFlag:i}}=e,a=Z(r),[l]=e.propsOptions,f=!1;if((o||i>0)&&!(i&16)){if(i&8){let u=e.vnode.dynamicProps;for(let c=0;c<u.length;c++){let d=u[c];if(Ni(e.emitsOptions,d))continue;let p=t[d];if(l)if(le(s,d))p!==s[d]&&(s[d]=p,f=!0);else{let v=ce(d);r[v]=vl(l,a,v,p,e,!1)}else p!==s[d]&&(s[d]=p,f=!0)}}}else{tp(e,t,r,s)&&(f=!0);let u;for(let c in a)(!t||!le(t,c)&&((u=ze(c))===c||!le(t,u)))&&(l?n&&(n[c]!==void 0||n[u]!==void 0)&&(r[c]=vl(l,a,c,void 0,e,!0)):delete r[c]);if(s!==a)for(let c in s)(!t||!le(t,c))&&(delete s[c],f=!0)}f&&zt(e.attrs,"set","")}function tp(e,t,n,o){let[r,s]=e.propsOptions,i=!1,a;if(t)for(let l in t){if(Ft(l))continue;let f=t[l],u;r&&le(r,u=ce(l))?!s||!s.includes(u)?n[u]=f:(a||(a={}))[u]=f:Ni(e.emitsOptions,l)||(!(l in o)||f!==o[l])&&(o[l]=f,i=!0)}if(s){let l=Z(n),f=a||te;for(let u=0;u<s.length;u++){let c=s[u];n[c]=vl(r,l,c,f[c],e,!le(f,c))}}return i}function vl(e,t,n,o,r,s){let i=e[n];if(i!=null){let a=le(i,"default");if(a&&o===void 0){let l=i.default;if(i.type!==Function&&!i.skipFactory&&ee(l)){let{propsDefaults:f}=r;if(n in f)o=f[n];else{let u=Ti(r);o=f[n]=l.call(null,t),u()}}else o=l;r.ce&&r.ce._setProp(n,o)}i[0]&&(s&&!a?o=!1:i[1]&&(o===""||o===ze(n))&&(o=!0))}return o}function qE(e,t,n=!1){let o=t.propsCache,r=o.get(e);if(r)return r;let s=e.props,i={},a=[];if(!s&&!!1)return ie(e)&&o.set(e,wn),wn;if(H(s))for(let u=0;u<s.length;u++){let c=ce(s[u]);Au(c)&&(i[c]=te)}else if(s)for(let u in s){let c=ce(u);if(Au(c)){let d=s[u],p=i[c]=H(d)||ee(d)?{type:d}:J({},d),v=p.type,m=!1,N=!0;if(H(v))for(let w=0;w<v.length;++w){let b=v[w],E=ee(b)&&b.name;if(E==="Boolean"){m=!0;break}else E==="String"&&(N=!1)}else m=ee(v)&&v.name==="Boolean";p[0]=m,p[1]=N,(m||le(p,"default"))&&a.push(c)}}let f=[i,a];return ie(e)&&o.set(e,f),f}function Au(e){return e[0]!=="$"&&!Ft(e)}var Rl=e=>e==="_"||e==="_ctx"||e==="$stable",Vl=e=>H(e)?e.map(it):[it(e)],JE=(e,t,n)=>{if(t._n)return t;let o=xl((...r)=>Vl(t(...r)),n);return o._c=!1,o},np=(e,t,n)=>{let o=e._ctx;for(let r in e){if(Rl(r))continue;let s=e[r];if(ee(s))t[r]=JE(r,s,o);else if(s!=null){let i=Vl(s);t[r]=()=>i}}},op=(e,t)=>{let n=Vl(t);e.slots.default=()=>n},rp=(e,t,n)=>{for(let o in t)(n||!Rl(o))&&(e[o]=t[o])},YE=(e,t,n)=>{let o=e.slots=Zu();if(e.vnode.shapeFlag&32){let r=t._;r?(rp(o,t,n),n&&Is(o,"_",r,!0)):np(t,o)}else t&&op(e,t)},QE=(e,t,n)=>{let{vnode:o,slots:r}=e,s=!0,i=te;if(o.shapeFlag&32){let a=t._;a?n&&a===1?s=!1:rp(r,t,n):(s=!t.$stable,np(t,r)),i=t}else t&&(op(e,t),i={default:1});if(s)for(let a in r)!Rl(a)&&i[a]==null&&delete r[a]};function ZE(){let e=[]}var we=ci;function Pl(e){return sp(e)}function Ml(e){return sp(e,Kg)}function sp(e,t){ZE();let n=dr();n.__VUE__=!0;let{insert:o,remove:r,patchProp:s,createElement:i,createText:a,createComment:l,setText:f,setElementText:u,parentNode:c,nextSibling:d,setScopeId:p=Ie,insertStaticContent:v}=e,m=(h,_,O,V=null,D=null,R=null,U=void 0,F=null,L=!!_.dynamicChildren)=>{if(h===_)return;h&&!kt(h,_)&&(V=hs(h),et(h,D,R,!0),h=null),_.patchFlag===-2&&(L=!1,_.dynamicChildren=null),_.dynamicChildren&&h&&h.dynamicChildren&&h.dynamicChildren.hasOnce&&(_.dynamicChildren===wn&&(_.dynamicChildren=[]),_.dynamicChildren.hasOnce=!0);let{type:k,ref:X,shapeFlag:B}=_;switch(k){case kn:N(h,_,O,V);break;case xe:w(h,_,O,V);break;case hn:h==null&&b(_,O,V,U);break;case Ve:$(h,_,O,V,D,R,U,F,L);break;default:B&1?x(h,_,O,V,D,R,U,F,L):B&6?M(h,_,O,V,D,R,U,F,L):(B&64||B&128)&&k.process(h,_,O,V,D,R,U,F,L,vo)}X!=null&&D?Vo(X,h&&h.ref,R,_||h,!_):X==null&&h&&h.ref!=null&&Vo(h.ref,null,R,h,!0)},N=(h,_,O,V)=>{if(h==null)o(_.el=a(_.children),O,V);else{let D=_.el=h.el;_.children!==h.children&&f(D,_.children)}},w=(h,_,O,V)=>{h==null?o(_.el=l(_.children||""),O,V):_.el=h.el},b=(h,_,O,V)=>{[h.el,h.anchor]=v(h.children,_,O,V,h.el,h.anchor)},E=(h,_,O,V)=>{if(_.children!==h.children){let D=d(h.anchor);g(h),[_.el,_.anchor]=v(_.children,O,D,V)}else _.el=h.el,_.anchor=h.anchor},y=({el:h,anchor:_},O,V)=>{let D;for(;h&&h!==_;)D=d(h),o(h,O,V),h=D;o(_,O,V)},g=({el:h,anchor:_})=>{let O;for(;h&&h!==_;)O=d(h),r(h),h=O;r(_)},x=(h,_,O,V,D,R,U,F,L)=>{if(_.type==="svg"?U="svg":_.type==="math"&&(U="mathml"),h==null)C(_,O,V,D,R,U,F,L);else{let k=h.el&&h.el._isVueCE?h.el:null;try{k&&k._beginPatch(),I(h,_,D,R,U,F,L)}finally{k&&k._endPatch()}}},C=(h,_,O,V,D,R,U,F)=>{let L,k,{props:X,shapeFlag:B,transition:K,dirs:G}=h;if(L=h.el=i(h.type,R,X&&X.is,X),B&8?u(L,h.children):B&16&&T(h.children,L,null,V,D,pl(h,R),U,F),G&&Jt(h,null,V,"created"),S(L,h,h.scopeId,U,V),X){for(let ge in X)ge!=="value"&&!Ft(ge)&&s(L,ge,null,X[ge],R,V);"value"in X&&s(L,"value",null,X.value,R),(k=X.onVnodeBeforeMount)&&st(k,V,h)}G&&Jt(h,null,V,"beforeMount");let fe=ip(D,K);fe?K.beforeEnter(L):K&&!K.persisted&&(L[yl]=!0),o(L,_,O),((k=X&&X.onVnodeMounted)||fe||G)&&we(()=>{let de;k&&st(k,V,h),fe&&K.enter(L),G&&Jt(h,null,V,"mounted")},D)},S=(h,_,O,V,D)=>{if(O&&p(h,O),V)for(let R=0;R<V.length;R++)p(h,V[R]);if(D){let R=D.subTree;if(_===R||li(R.type)&&(R.ssContent===_||R.ssFallback===_)){let U=D.vnode;S(h,U,U.scopeId,U.slotScopeIds,D.parent)}}},T=(h,_,O,V,D,R,U,F,L=0)=>{for(let k=L;k<h.length;k++){let X=h[k]=F?pn(h[k]):it(h[k]);m(null,X,_,O,V,D,R,U,F)}},I=(h,_,O,V,D,R,U)=>{let F=_.el=h.el,{patchFlag:L,dynamicChildren:k,dirs:X}=_;L|=h.patchFlag&16;let B=h.props||te,K=_.props||te,G;if(O&&Zn(O,!1),(G=K.onVnodeBeforeUpdate)&&st(G,O,_,h),X&&Jt(_,h,O,"beforeUpdate"),O&&Zn(O,!0),k&&(!h.dynamicChildren||h.dynamicChildren.length!==k.length)&&(L=0,U=!1,k=null),(B.innerHTML&&K.innerHTML==null||B.textContent&&K.textContent==null)&&u(F,""),k?P(h.dynamicChildren,k,F,O,V,pl(_,D),R):U||me(h,_,F,null,O,V,pl(_,D),R,!1),L>0){if(L&16)A(F,B,K,O,D);else if(L&2&&B.class!==K.class&&s(F,"class",null,K.class,D),L&4&&s(F,"style",B.style,K.style,D),L&8){let fe=_.dynamicProps;for(let ge=0;ge<fe.length;ge++){let de=fe[ge],Ce=B[de],$e=K[de];($e!==Ce||de==="value")&&s(F,de,Ce,$e,D,O)}}L&1&&h.children!==_.children&&u(F,_.children)}else!U&&k==null&&A(F,B,K,O,D);((G=K.onVnodeUpdated)||X)&&we(()=>{G&&st(G,O,_,h),X&&Jt(_,h,O,"updated")},V)},P=(h,_,O,V,D,R,U)=>{for(let F=0;F<_.length;F++){let L=h[F],k=_[F],X=L.el||Po(L),B=X&&(L.type===Ve||!kt(L,k)||L.shapeFlag&198)?c(X):O;m(L,k,B,null,V,D,R,U,!0)}},A=(h,_,O,V,D)=>{if(_!==O){if(_!==te)for(let R in _)!Ft(R)&&!(R in O)&&s(h,R,_[R],null,D,V);for(let R in O){if(Ft(R))continue;let U=O[R],F=_[R];U!==F&&R!=="value"&&s(h,R,F,U,D,V)}"value"in O&&s(h,"value",_.value,O.value,D)}},$=(h,_,O,V,D,R,U,F,L)=>{let k=_.el=h?h.el:a(""),X=_.anchor=h?h.anchor:a(""),{patchFlag:B,dynamicChildren:K,slotScopeIds:G}=_;G&&(F=F?F.concat(G):G),h==null?(o(k,O,V),o(X,O,V),T(_.children||[],O,X,D,R,U,F,L)):B>0&&B&64&&K&&h.dynamicChildren&&h.dynamicChildren.length===K.length?(P(h.dynamicChildren,K,O,D,R,U,F),(_.key!=null||D&&_===D.subTree)&&Ll(h,_,!0)):me(h,_,O,X,D,R,U,F,L)},M=(h,_,O,V,D,R,U,F,L)=>{_.slotScopeIds=F,h==null?_.shapeFlag&512?D.ctx.activate(_,O,V,U,L):W(_,O,V,D,R,U,L):j(h,_,L)},W=(h,_,O,V,D,R,U)=>{let F=h.component=gp(h,V,D);if(Lr(h)&&(F.ctx.renderer=vo),vp(F,!1,U),F.asyncDep){if(D&&D.registerDep(F,ae,U,R),!h.el){let L=F.subTree=ye(xe);w(null,L,_,O),h.placeholder=L.el}}else ae(F,h,_,O,D,R,U)},j=(h,_,O)=>{let V=_.component=h.component;if(XE(h,_,O))if(V.asyncDep&&!V.asyncResolved){_.el=h.el,_.placeholder=h.placeholder,pe(V,_,O);return}else V.next=_,V.update();else _.el=h.el,_.placeholder=h.placeholder,V.vnode=_},ae=(h,_,O,V,D,R,U)=>{let F=()=>{if(h.isMounted){let{next:B,bu:K,u:G,parent:fe,vnode:ge}=h;{let dt=ap(h);if(dt){B&&(B.el=ge.el,pe(h,B,U)),dt.asyncDep.then(()=>{let tn=()=>{h.job.flags&8||(D&&D.pendingBranch?we(tn,D):k())};tn.flags=48,we(tn,D)});return}}let de=B,Ce;Zn(h,!1),B?(B.el=ge.el,pe(h,B,U)):B=ge,K&&Cn(K),(Ce=B.props&&B.props.onVnodeBeforeUpdate)&&st(Ce,fe,B,ge),Zn(h,!0);let $e=ei(h),wt=h.subTree;h.subTree=$e,m(wt,$e,c(wt.el||Po(wt)),hs(wt),h,D,R),B.el=$e.el,de===null&&Si(h,$e.el),G&&we(G,D),(Ce=B.props&&B.props.onVnodeUpdated)&&we(()=>st(Ce,fe,B,ge),D)}else{let B,{el:K,props:G}=_,{bm:fe,m:ge,parent:de,root:Ce,type:$e}=h,wt=dn(_);if(Zn(h,!1),fe&&Cn(fe),!wt&&(B=G&&G.onVnodeBeforeMount)&&st(B,de,_),Zn(h,!0),K&&pa){let dt=()=>{h.subTree=ei(h),pa(K,h.subTree,h,D,null)};wt&&$e.__asyncHydrate?$e.__asyncHydrate(K,h,dt):dt()}else{Ce.ce&&Ce.ce._hasShadowRoot()&&Ce.ce._injectChildStyle($e,h.parent?h.parent.type:void 0);let dt=h.subTree=ei(h);m(null,dt,O,V,h,D,R),_.el=dt.el}if(ge&&we(ge,D),!wt&&(B=G&&G.onVnodeMounted)){let dt=_;we(()=>st(B,de,dt),D)}(_.shapeFlag&256||de&&dn(de.vnode)&&de.vnode.shapeFlag&256)&&h.a&&we(h.a,D),h.isMounted=!0,_=O=V=null}};h.scope.on();let L=h.effect=new fn(F);h.scope.off();let k=h.update=L.run.bind(L),X=h.job=L.runIfDirty.bind(L);X.i=h,X.id=h.uid,L.scheduler=()=>mi(X),Zn(h,!0),k()},pe=(h,_,O)=>{_.component=h;let V=h.vnode.props;h.vnode=_,h.next=null,GE(h,_.props,V,O),QE(h,_.children,O),At(),Pu(h),Dt()},me=(h,_,O,V,D,R,U,F,L=!1)=>{let k=h&&h.children,X=h?h.shapeFlag:0,B=_.children,{patchFlag:K,shapeFlag:G}=_;if(K>0){if(K&128){Le(k,B,O,V,D,R,U,F,L);return}else if(K&256){se(k,B,O,V,D,R,U,F,L);return}}G&8?(X&16&&er(k,D,R),B!==k&&u(O,B)):X&16?G&16?Le(k,B,O,V,D,R,U,F,L):er(k,D,R,!0):(X&8&&u(O,""),G&16&&T(B,O,V,D,R,U,F,L))},se=(h,_,O,V,D,R,U,F,L)=>{h=h||wn,_=_||wn;let k=h.length,X=_.length,B=Math.min(k,X),K;for(K=0;K<B;K++){let G=_[K]=L?pn(_[K]):it(_[K]);m(h[K],G,O,null,D,R,U,F,L)}k>X?er(h,D,R,!0,!1,B):T(_,O,V,D,R,U,F,L,B)},Le=(h,_,O,V,D,R,U,F,L)=>{let k=0,X=_.length,B=h.length-1,K=X-1;for(;k<=B&&k<=K;){let G=h[k],fe=_[k]=L?pn(_[k]):it(_[k]);if(kt(G,fe))m(G,fe,O,null,D,R,U,F,L);else break;k++}for(;k<=B&&k<=K;){let G=h[B],fe=_[K]=L?pn(_[K]):it(_[K]);if(kt(G,fe))m(G,fe,O,null,D,R,U,F,L);else break;B--,K--}if(k>B){if(k<=K){let G=K+1,fe=G<X?_[G].el:V;for(;k<=K;)m(null,_[k]=L?pn(_[k]):it(_[k]),O,fe,D,R,U,F,L),k++}}else if(k>K)for(;k<=B;)et(h[k],D,R,!0),k++;else{let G=k,fe=k,ge=new Map;for(k=fe;k<=K;k++){let ht=_[k]=L?pn(_[k]):it(_[k]);ht.key!=null&&ge.set(ht.key,k)}let de,Ce=0,$e=K-fe+1,wt=!1,dt=0,tn=new Array($e);for(k=0;k<$e;k++)tn[k]=0;for(k=G;k<=B;k++){let ht=h[k];if(Ce>=$e){et(ht,D,R,!0);continue}let jt;if(ht.key!=null)jt=ge.get(ht.key);else for(de=fe;de<=K;de++)if(tn[de-fe]===0&&kt(ht,_[de])){jt=de;break}jt===void 0?et(ht,D,R,!0):(tn[jt-fe]=k+1,jt>=dt?dt=jt:wt=!0,m(ht,_[jt],O,null,D,R,U,F,L),Ce++)}let of=wt?ev(tn):wn;for(de=of.length-1,k=$e-1;k>=0;k--){let ht=fe+k,jt=_[ht],rf=_[ht+1],sf=ht+1<X?rf.el||Po(rf):V;tn[k]===0?m(null,jt,O,sf,D,R,U,F,L):wt&&(de<0||k!==of[de]?Ee(jt,O,sf,2):de--)}}},Ee=(h,_,O,V,D=null)=>{let{el:R,type:U,transition:F,children:L,shapeFlag:k}=h;if(k&6){Ee(h.component.subTree,_,O,V);return}if(k&128){h.suspense.move(_,O,V);return}if(k&64){U.move(h,_,O,vo);return}if(U===Ve){o(R,_,O);for(let B=0;B<L.length;B++)Ee(L[B],_,O,V);o(h.anchor,_,O);return}if(U===hn){y(h,_,O);return}if(V!==2&&k&1&&F)if(V===0)F.persisted&&!R[yt]?o(R,_,O):(F.beforeEnter(R),o(R,_,O),we(()=>F.enter(R),D));else{let{leave:B,delayLeave:K,afterLeave:G}=F,fe=()=>{h.ctx.isUnmounted?r(R):o(R,_,O)},ge=()=>{let de=R._isLeaving||!!R[yt];R._isLeaving&&R[yt](!0),F.persisted&&!de?fe():B(R,()=>{fe(),G&&G()})};K?K(R,fe,ge):ge()}else o(R,_,O)},et=(h,_,O,V=!1,D=!1)=>{let{type:R,props:U,ref:F,children:L,dynamicChildren:k,shapeFlag:X,patchFlag:B,dirs:K,cacheIndex:G,memo:fe}=h;if((B===-2||k&&k.hasOnce)&&(D=!1),F!=null&&(At(),Vo(F,null,O,h,!0),Dt()),G!=null&&(!h.ctx||h.ctx===_)&&(_.renderCache[G]=void 0),X&256&&_.ctx.deactivate(h))return;let ge=X&1&&K,de=!dn(h),Ce;if(de&&(Ce=U&&U.onVnodeBeforeUnmount)&&st(Ce,_,h),X&6)Em(h.component,O,V);else{if(X&128){h.suspense.unmount(O,V);return}ge&&Jt(h,null,_,"beforeUnmount"),X&64?h.type.remove(h,_,O,vo,V):k&&!k.hasOnce&&(R!==Ve||B>0&&B&64)?er(k,_,O,!1,!0):(R===Ve&&B&384||!D&&X&16)&&er(L,_,O),V&&fa(h)}let $e=fe!=null&&G==null;(de&&(Ce=U&&U.onVnodeUnmounted)||ge||$e)&&we(()=>{Ce&&st(Ce,_,h),ge&&Jt(h,null,_,"unmounted"),$e&&(h.el=null)},O)},fa=h=>{let{type:_,el:O,anchor:V,transition:D}=h,R=_===Ve;if(R&&!D){tf(O,V);return}if(_===hn){g(h),D&&!D.persisted&&D.afterLeave&&D.afterLeave();return}let U=R?Ar(h):h,F=()=>{R?c(O)&&tf(O,V):r(O),D&&!D.persisted&&D.afterLeave&&D.afterLeave()};if(U&&U.shapeFlag&1&&D&&!D.persisted){let{leave:L,delayLeave:k}=D,X=U.el,B=()=>L(X,F);k?k(X,F,B):B()}else F()},tf=(h,_)=>{let O;for(;h!==_;)O=d(h),r(h),h=O;r(_)},Em=(h,_,O)=>{let{bum:V,scope:D,job:R,subTree:U,um:F,m:L,a:k}=h;ai(L),ai(k),V&&Cn(V),D.stop(),R?(R.flags|=8,et(U,h,_,O)):U&&(U.transition=h.vnode.transition,et(U,h,_,O)),F&&we(F,_);let X=()=>{h.isUnmounted=!0};X.flags=16,we(X,_)},er=(h,_,O,V=!1,D=!1,R=0)=>{for(let U=R;U<h.length;U++)et(h[U],_,O,V,D)},hs=h=>{if(h.shapeFlag&6)return hs(h.component.subTree);if(h.shapeFlag&128)return h.suspense.next();let _=d(h.anchor||h.el),O=_&&_[Hu];return O?d(O):_},nf=(h,_,O)=>{let V=h&&_._vnode?void 0:h&&h.component?h.component.uid:hv();wg(()=>{h==null?_._vnode&&et(_._vnode,null,null,!0):m(_._vnode||null,h,_,null,null,null,O),_._vnode=h},V)},vo={p:m,um:et,m:Ee,r:fa,mt:W,mc:T,pc:me,pbc:P,n:hs,o:e},ua,pa;return t&&([ua,pa]=t(vo)),{render:nf,hydrate:ua,createApp:UE(nf,ua)}}function pl({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function Zn({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function ip(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function Ll(e,t,n=!1){let o=e.children,r=t.children;if(H(o)&&H(r))for(let s=0;s<o.length;s++){let i=o[s],a=r[s];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=r[s]=pn(r[s]),a.el=i.el),!n&&a.patchFlag!==-2&&Ll(i,a)),a.type===kn&&(a.patchFlag===-1&&(a=r[s]=pn(a)),a.el=i.el),a.type===xe&&!a.el&&(a.el=i.el)}}function ev(e){let t=e.slice(),n=[0],o,r,s,i,a,l=e.length;for(o=0;o<l;o++){let f=e[o];if(f!==0){if(r=n[n.length-1],e[r]<f){t[o]=r,n.push(o);continue}for(s=0,i=n.length-1;s<i;)a=s+i>>1,e[n[a]]<f?s=a+1:i=a;f<e[n[s]]&&(s>0&&(t[o]=n[s-1]),n[s]=o)}}for(s=n.length,i=n[s-1];s-- >0;)n[s]=i,i=t[i];return n}function ap(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:ap(t)}function ai(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Po(e){if(e.placeholder)return e.placeholder;let t=e.component;if(t)return Po(t.subTree);let n=e.suspense;return n&&n.activeBranch?Po(n.activeBranch):null}var li=e=>e.__isSuspense,_l=0,yl=Symbol("_deferredEnter"),tv={name:"Suspense",__isSuspense:!0,process(e,t,n,o,r,s,i,a,l,f){if(e==null)ov(t,n,o,r,s,i,a,l,f);else{let u=e.suspense;if(s&&s.deps>0&&!s.isHydrating){let c=u.parentComponent;if(!!c&&c.suspense===s&&c.suspenseId!==s.pendingId?s.pendingBranch&&!kt(t.ssContent,u.pendingBranch||u.activeBranch):!u.isInFallback){t.suspense=u,u.vnode=t,t.el=e.el;return}}rv(e,t,n,o,r,i,a,l,f)}},hydrate:sv,normalize:iv},nv=tv;function Ir(e,t){let n=e.props&&e.props[t];ee(n)&&n()}function Du(e){let t=[];bl(e,t,!0),t.length&&Qt(t)}function bl(e,t,n){let{el:o,transition:r,children:s,shapeFlag:i}=e;if(i&6){bl(e.component.subTree,t,n);return}if(!(i&192)&&(i&1&&(!n&&o&&o[yl]&&(o[yl]=void 0,r&&!r.persisted&&(r.beforeEnter(o),t.push(()=>r.enter(o)))),n=!1),i&16))for(let a=0;a<s.length;a++)bl(s[a],t,n)}function ov(e,t,n,o,r,s,i,a,l){let{p:f,o:{createElement:u}}=l,c=u("div"),d=e.suspense=lp(e,r,o,t,c,n,s,i,a,l);f(null,d.pendingBranch=e.ssContent,c,null,o,d,s,i),d.deps>0?(Ir(e,"onPending"),Ir(e,"onFallback"),f(null,e.ssFallback,t,n,o,null,s,i),Mo(d,e.ssFallback)):d.resolve(!1,!0)}function rv(e,t,n,o,r,s,i,a,{p:l,um:f,o:{createElement:u}}){let c=t.suspense=e.suspense;c.vnode=t,t.el=e.el;let d=t.ssContent,p=t.ssFallback,{activeBranch:v,pendingBranch:m,isInFallback:N,isHydrating:w}=c;if(m)c.pendingBranch=d,kt(m,d)?(c.deps++,l(m,d,w?n:c.hiddenContainer,null,r,c,s,i,a),c.deps--,c.deps<=0?c.resolve():N&&!w&&!c.isFallbackMountPending&&(l(v,p,n,o,r,null,s,i,a),Mo(c,p))):(c.pendingId=_l++,w?(c.isHydrating=!1,c.activeBranch=m):f(m,r,c),c.deps=0,cp(c),c.hiddenContainer=u("div"),N?(l(null,d,c.hiddenContainer,null,r,c,s,i,a),c.deps<=0?c.resolve():c.isFallbackMountPending||(l(v,p,n,o,r,null,s,i,a),Mo(c,p))):v&&kt(v,d)?(l(v,d,n,o,r,c,s,i,a),c.resolve(!0)):(l(null,d,c.hiddenContainer,null,r,c,s,i,a),c.deps<=0&&c.resolve()));else if(v&&kt(v,d))l(v,d,n,o,r,c,s,i,a),Mo(c,d);else if(Ir(t,"onPending"),c.pendingBranch=d,c.pendingId=_l++,l(null,d,c.hiddenContainer,null,r,c,s,i,a),c.deps<=0)c.resolve();else{let{timeout:b}=c;b>0?c.timeoutTimer=setTimeout(()=>{c.timeoutTimer=void 0,c.fallback(c.vnode.ssFallback)},b):b===0&&c.fallback(p)}}function lp(e,t,n,o,r,s,i,a,l,f,u=!1){let{p:c,m:d,um:p,n:v,o:{parentNode:m,remove:N}}=f,w,b=av(e);b&&t&&t.pendingBranch&&(w=t.pendingId,t.deps++);let E=e.props?wo(e.props.timeout):void 0,y=s,g={vnode:e,parent:t,parentComponent:n,namespace:i,container:o,hiddenContainer:r,deps:0,pendingId:_l++,timeout:typeof E=="number"?E:-1,timeoutTimer:void 0,activeBranch:null,isFallbackMountPending:!1,pendingBranch:null,isInFallback:!u,isHydrating:u,isUnmounted:!1,effects:[],resolve(x=!1,C=!1){let{vnode:S,activeBranch:T,pendingBranch:I,pendingId:P,effects:A,parentComponent:$,container:M,isInFallback:W}=g,j=g.parent;for(;j&&!j.pendingBranch;)j=j.parent;let ae=!1;if(g.isHydrating)g.isHydrating=!1;else if(!x){ae=T&&I.transition&&I.transition.mode==="out-in";let me=!1;ae&&(T.transition.afterLeave=()=>{if(P===g.pendingId&&!g.isUnmounted){Du(I),d(I,M,s===y&&!me?v(T):s,0);let se=!1;if(j){let Le=M,Ee;for(;Ee=m(Le);)Le=Ee;se=Le===j.hiddenContainer}se||Qt(A),W&&S.ssFallback&&(S.ssFallback.el=null)}}),T&&!g.isFallbackMountPending&&(m(T.el||Po(T))===M&&(s=v(T),me=!0),p(T,$,g,!0),!ae&&W&&S.ssFallback&&we(()=>S.ssFallback.el=null,g)),ae||(Du(I),d(I,M,s,0))}clearTimeout(g.timeoutTimer),g.timeoutTimer=void 0,g.isFallbackMountPending=!1,Mo(g,I),g.pendingBranch=null,g.isInFallback=!1;let pe=0;for(let me=0;me<A.length;me++){let se=A[me];se.flags&32?Qt(se):A[pe++]=se}if(A.length=pe,j)for(let me=0;me<A.length;me++)j.effects.push(A[me]);else ae||Qt(A);g.effects=[],b&&t&&t.pendingBranch&&w===t.pendingId&&(w=void 0,t.deps--,t.deps===0&&!C&&t.resolve()),Ir(S,"onResolve")},fallback(x){if(g.isUnmounted||!g.pendingBranch)return;let{vnode:C,activeBranch:S,parentComponent:T,container:I,namespace:P}=g;Ir(C,"onFallback");let A=v(S),$=()=>{if(g.isFallbackMountPending=!1,g.isUnmounted||!g.isInFallback)return;let W=g.vnode.ssFallback;c(null,W,I,A,T,null,P,a,l),Mo(g,W)},M=x.transition&&x.transition.mode==="out-in";M&&(g.isFallbackMountPending=!0,S.transition.afterLeave=$),g.isInFallback=!0,p(S,T,null,!0),M||$()},move(x,C,S){g.activeBranch&&d(g.activeBranch,x,C,S),g.container=x},next(){return g.activeBranch&&v(g.activeBranch)},registerDep(x,C,S,T){let I=!!g.pendingBranch;I&&g.deps++;let P=x.vnode.el,A=$=>{x.asyncResolved=!0;let{vnode:M}=x;Nl(x,$,!1),P&&(M.el=P);let W=!P&&x.subTree.el;C(x,M,m(P||x.subTree.el),P?null:v(x.subTree),g,T,S),W&&(M.placeholder=null,N(W)),Si(x,M.el)};x.asyncDep.catch($=>(x.scope.active&&ao($,x,0,!1,!0),()=>null)).then($=>{if(x.isUnmounted||g.isUnmounted)return;let M=I&&g.pendingId===x.suspenseId;if(Vr(),!x.scope.active){M&&--g.deps===0&&g.resolve();return}if(!M&&g.pendingBranch){let W=()=>{x.isUnmounted||g.isUnmounted||!x.scope.active||(g.pendingBranch?ci(W,g):A($))};W.flags=48,ci(W,g);return}A($),M&&--g.deps===0&&g.resolve()})},unmount(x,C){if(g.isUnmounted=!0,clearTimeout(g.timeoutTimer),g.timeoutTimer=void 0,w!==void 0){let S=g.parent,T=w;w=void 0,Qt(()=>{S.pendingId===T&&!S.isUnmounted&&--S.deps===0&&S.resolve()})}g.activeBranch&&p(g.activeBranch,n,x,C),g.pendingBranch&&(p(g.pendingBranch,n,g,C),cp(g))}};return g}function sv(e,t,n,o,r,s,i,a,l){let f=t.suspense=lp(t,o,n,e.parentNode,document.createElement("div"),null,r,s,i,a,!0),u=l(e,f.pendingBranch=t.ssContent,n,f,s,i);return f.deps===0&&f.resolve(!1,!0),u}function iv(e){let{shapeFlag:t,children:n}=e,o=t&32;e.ssContent=Iu(o?n.default:n),e.ssFallback=o?Iu(n.fallback):ye(xe)}function Iu(e){let t;if(ee(e)){let n=ro&&e._c;n&&(e._d=!1,kr()),e=e(),n&&(e._d=!0,t=Ge,xi())}return H(e)&&(e=kl(e)),e=it(e),t&&!e.dynamicChildren&&(e.dynamicChildren=t.filter(n=>n!==e)),e}function cp(e){let{effects:t}=e;for(let n=0;n<t.length;n++){let o=t[n];o.flags&16&&Qt(o)}t.length=0}function ci(e,t){t&&t.pendingBranch?H(e)?t.effects.push(...e):t.effects.push(e):Qt(e)}function Mo(e,t){e.activeBranch=t;let{vnode:n,parentComponent:o}=e,r=t.el;for(;!r&&t.component;)t=t.component.subTree,r=t.el;n.el=r,o&&o.subTree===n&&(o.vnode.el=r,Si(o,r))}function av(e){let t=e.props&&e.props.suspensible;return t!=null&&t!==!1}var Ve=Symbol.for("v-fgt"),kn=Symbol.for("v-txt"),xe=Symbol.for("v-cmt"),hn=Symbol.for("v-stc"),mn=[],Ge=null;function kr(e=!1){mn.push(Ge=e?null:[])}function xi(){mn.pop(),Ge=mn[mn.length-1]||null}var ro=1;function Rr(e,t=!1){ro+=e,e<0&&Ge&&t&&(Ge.hasOnce=!0)}function fp(e){return e.dynamicChildren=ro>0?Ge||wn:null,xi(),ro>0&&Ge&&Ge.push(e),e}function lv(e,t,n,o,r,s){return fp($l(e,t,n,o,r,s,!0))}function fi(e,t,n,o,r){return fp(ye(e,t,n,o,r,!0))}function gn(e){return e?e.__v_isVNode===!0:!1}function kt(e,t){return e.type===t.type&&e.key===t.key}var cv;function fv(e){cv=e}var up=({key:e})=>e??null,ti=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?z(e)||Se(e)||ee(e)?{i:Ke,r:e,k:t,f:!!n}:e:null);function $l(e,t=null,n=null,o=0,r=null,s=e===Ve?0:1,i=!1,a=!1){let l={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&up(t),ref:t&&ti(t),scopeId:gi,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:s,patchFlag:o,dynamicProps:r,dynamicChildren:null,appContext:null,ctx:Ke};return a?(ui(l,n),s&128&&e.normalize(l)):n&&(l.shapeFlag|=z(n)?8:16),ro>0&&!i&&Ge&&(l.patchFlag>0||s&6)&&l.patchFlag!==32&&Ge.push(l),l}var ye=uv;function uv(e,t=null,n=null,o=0,r=null,s=!1){if((!e||e===zu)&&(e=xe),gn(e)){let a=Zt(e,t,!0);return n&&ui(a,n),ro>0&&!s&&Ge&&(a.shapeFlag&6?Ge[Ge.indexOf(e)]=a:Ge.push(a)),a.patchFlag=-2,a}if(_v(e)&&(e=e.__vccOpts),t){t=pp(t);let{class:a,style:l}=t;a&&!z(a)&&(t.class=Gn(a)),ie(l)&&(Yn(l)&&!H(l)&&(l=J({},l)),t.style=zn(l))}let i=z(e)?1:li(e)?128:vi(e)?64:ie(e)?4:ee(e)?2:0;return $l(e,t,n,o,r,i,s,!0)}function pp(e){return e?Yn(e)?J({},e):ep(e)?J({},e[bp]||e):e:null}function Zt(e,t,n=!1,o=!1){let{props:r,ref:s,patchFlag:i,children:a,transition:l}=e,f=t?hp(r||{},t):r,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:f,key:f&&up(f),ref:t&&t.ref?n&&s?H(s)?s.concat(ti(t)):[s,ti(t)]:ti(t):s,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:a,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==Ve?i===-1?16:i|16:i,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:l,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&Zt(e.ssContent),ssFallback:e.ssFallback&&Zt(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return l&&o&&Rt(u,l.clone(u)),u}function Fl(e=" ",t=0){return ye(kn,null,e,t)}function pv(e,t){let n=ye(hn,null,e);return n.staticCount=t,n}function dp(e="",t=!1){return t?(kr(),fi(xe,null,e)):ye(xe,null,e)}function it(e){return e==null||typeof e=="boolean"?ye(xe):H(e)?ye(Ve,null,e.slice()):gn(e)?pn(e):ye(kn,null,String(e))}function pn(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:Zt(e)}function ui(e,t){let n=0,{shapeFlag:o}=e;if(t==null)t=null;else if(H(t))n=16;else if(typeof t=="object")if(o&65){let r=t.default;r&&(r._c&&(r._d=!1),ui(e,r()),r._c&&(r._d=!0));return}else{n=32;let r=t._;!r&&!ep(t)?t._ctx=Ke:r===3&&Ke&&(Ke.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else if(ee(t)){if(o&65){ui(e,{default:t});return}t={default:t,_ctx:Ke},n=32}else t=String(t),o&64?(n=16,t=[Fl(t)]):n=8;e.children=t,e.shapeFlag|=n}function hp(...e){let t={};for(let n=0;n<e.length;n++){let o=e[n];for(let r in o)if(r==="class")t.class!==o.class&&(t.class=Gn([t.class,o.class]));else if(r==="style")t.style=zn([t.style,o.style]);else if(Kt(r)){let s=t[r],i=o[r];i&&s!==i&&!(H(s)&&s.includes(i))?t[r]=s?[].concat(s,i):i:i==null&&s==null&&!xo(r)&&(t[r]=i)}else r!==""&&(t[r]=o[r])}return t}function st(e,t,n,o=null){bt(e,t,7,[n,o])}var dv=qu(),mp=0;function hv(){return mp}function gp(e,t,n){let o=e.type,r=(t?t.appContext:e.appContext)||dv,s={uid:mp++,vnode:e,type:o,parent:t,appContext:r,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Jn(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(r.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:qE(o,r),emitsOptions:jE(o,r),emit:null,emitted:null,propsDefaults:te,inheritAttrs:o.inheritAttrs,ctx:te,data:te,props:te,attrs:te,slots:te,refs:te,setupState:te,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return s.ctx={_:s},s.root=t?t.root:s,s.emit=HE.bind(null,s),e.ce&&e.ce(s),s}var We=null,qe=()=>We||Ke,pi,Rn;{let e=dr(),t=(n,o)=>{let r;return(r=e[n])||(r=e[n]=[]),r.push(o),s=>{r.length>1?r.forEach(i=>i(s)):r[0](s)}};pi=t("__VUE_INSTANCE_SETTERS__",n=>We=n),Rn=t("__VUE_SSR_SETTERS__",n=>so=n)}var Ti=e=>{let t=We;return pi(e),e.scope.on(),()=>{e.scope.off(),pi(t)}},Vr=()=>{We&&We.scope.off(),pi(null)};function Ep(e){return e.vnode.shapeFlag&4}var so=!1;function vp(e,t=!1,n=!1){t&&Rn(t);let{props:o,children:r}=e.vnode,s=Ep(e);zE(e,o,s,t),YE(e,r,n||t);let i=s?mv(e,t):void 0;return t&&Rn(!1),i}function mv(e,t){let n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,gl);let{setup:o}=n;if(o){At();let r=e.setupContext=o.length>1?Np(e):null,s=Ti(e),i=io(o,e,0,[e.props,r]),a=As(i);if(Dt(),s(),(a||e.sp)&&!dn(e)&&Ku(e),a){if(i.then(Vr,Vr),t)return i.then(l=>{Rn(!0);try{Nl(e,l,t)}finally{Rn(!1)}}).catch(l=>{ao(l,e,0,void 0,!0),e.ssrRender=(f,u)=>u("<!---->")});e.asyncDep=i}else Nl(e,i,t)}else yp(e,t)}function Nl(e,t,n){ee(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:ie(t)&&(e.setupState=Nr(t)),yp(e,n)}var di,Sl;function Ul(e){di=e,Sl=t=>{t.render._rc&&(t.withProxy=new Proxy(t.ctx,TE))}}var _p=()=>!di;function yp(e,t,n){let o=e.type;if(!e.render){if(!t&&di&&!o.render){let r=o.template||!1;if(r){let{isCustomElement:s,compilerOptions:i}=e.appContext.config,{delimiters:a,compilerOptions:l}=o,f=J(J({isCustomElement:s,delimiters:a},i),l);o.render=di(r,f)}}e.render=o.render||Ie,Sl&&Sl(e)}}var bp=Symbol(),gv={get(e,t){return je(e,"get",""),t===bp?e:e[t]}};function Np(e){let t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,gv),slots:e.slots,emit:e.emit,expose:t}}function Ur(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(Nr(Ws(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in wr)return wr[n](e)},has(t,n){return n in t||n in wr}})):e.proxy}var Ev=/(?:^|[-_])\w/g,vv=e=>e.replace(Ev,t=>t.toUpperCase()).replace(/[-_]/g,"");function hi(e,t=!0){return ee(e)?e.displayName||e.name:e.name||t&&e.__name}function Sp(e,t,n=!1){let o=hi(t);if(!o&&t.__file){let r=t.__file.match(/([^/\\]+)\.\w+$/);r&&(o=r[1])}if(!o&&e){let r=s=>{for(let i in s)if(s[i]===t)return i};o=r(e.components)||e.parent&&r(e.parent.type.components)||r(e.appContext.components)}return o?vv(o):n?"App":"Anonymous"}function _v(e){return ee(e)&&"__vccOpts"in e}var Ue=(e,t)=>mu(e,t,so);function Bl(e,t,n){try{Rr(-1);let o=arguments.length;return o===2?ie(t)&&!H(t)?gn(t)?ye(e,null,[t]):ye(e,t):ye(e,null,t):(o>3?n=Array.prototype.slice.call(arguments,2):o===3&&gn(n)&&(n=[n]),ye(e,t,n))}finally{Rr(1)}}function xp(){return;function s(c){let d=[];c.type.props&&c.props&&d.push(i("props",Z(c.props))),c.setupState!==te&&d.push(i("setup",c.setupState)),c.data!==te&&d.push(i("data",Z(c.data)));let p=l(c,"computed");p&&d.push(i("computed",p));let v=l(c,"inject");return v&&d.push(i("injected",v)),d.push(["div",{},["span",{style:o.style+";opacity:0.66"},"$ (internal): "],["object",{object:c}]]),d}function i(c,d){return d=J({},d),Object.keys(d).length?["div",{style:"line-height:1.25em;margin-bottom:0.6em"},["div",{style:"color:#476582"},c],["div",{style:"padding-left:1.25em"},...Object.keys(d).map(p=>["div",{},["span",o,p+": "],a(d[p],!1)])]]:["span",{}]}function a(c,d=!0){return typeof c=="number"?["span",t,c]:typeof c=="string"?["span",n,JSON.stringify(c)]:typeof c=="boolean"?["span",o,c]:ie(c)?["object",{object:d?Z(c):c}]:["span",n,String(c)]}function l(c,d){let p=c.type;if(ee(p))return;let v={};for(let m in c.ctx)f(p,m,d)&&(v[m]=c.ctx[m]);return v}function f(c,d,p){let v=c[p];if(H(v)&&v.includes(d)||ie(v)&&d in v||c.extends&&f(c.extends,d,p)||c.mixins&&c.mixins.some(m=>f(m,d,p)))return!0}function u(c){return Fe(c)?"ShallowRef":c.effect?"ComputedRef":"Ref"}}function yv(e,t,n,o){let r=n[o];if(r&&Tp(r,e))return r;let s=t();return s.memo=e.slice(),s.cacheIndex=o,n[o]=s}function Tp(e,t){let n=e.memo;if(n.length!=t.length)return!1;for(let o=0;o<n.length;o++)if(ke(n[o],t[o]))return!1;return ro>0&&Ge&&Ge.push(e),!0}var wp="3.5.46",wi=Ie,bv=Sg,Nv=ko,Sv=Lu,xv={createComponentInstance:gp,setupComponent:vp,renderComponentRoot:ei,setCurrentRenderingInstance:Cr,isVNode:gn,normalizeVNode:it,getComponentPublicInstance:Ur,ensureValidVNode:Il,pushWarningContext:mg,popWarningContext:gg},Tv=xv,wv=null,Ov=null,Cv=null;var Xl,Op=typeof window<"u"&&window.trustedTypes;if(Op)try{Xl=Op.createPolicy("vue",{createHTML:e=>e})}catch{}var Gp=Xl?e=>Xl.createHTML(e):e=>e,Av="http://www.w3.org/2000/svg",Dv="http://www.w3.org/1998/Math/MathML",vn=typeof document<"u"?document:null,Cp=vn&&vn.createElement("template"),qp={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,o)=>{let r=t==="svg"?vn.createElementNS(Av,e):t==="mathml"?vn.createElementNS(Dv,e):n?vn.createElement(e,{is:n}):vn.createElement(e);return e==="select"&&o&&o.multiple!=null&&r.setAttribute("multiple",o.multiple),r},createText:e=>vn.createTextNode(e),createComment:e=>vn.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>vn.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,o,r,s){let i=n?n.previousSibling:t.lastChild;if(r&&(r===s||r.nextSibling))for(;t.insertBefore(r.cloneNode(!0),n),!(r===s||!(r=r.nextSibling)););else{Cp.innerHTML=Gp(o==="svg"?`<svg>${e}</svg>`:o==="mathml"?`<math>${e}</math>`:e);let a=Cp.content;if(o==="svg"||o==="mathml"){let l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}t.insertBefore(a,n)}return[i?i.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},Vn="transition",Br="animation",$o=Symbol("_vtc"),Jp={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},Yp=J({},yi,Jp),Iv=e=>(e.displayName="Transition",e.props=Yp,e),kv=Iv((e,{slots:t})=>Bl(Tl,Qp(e),t)),lo=(e,t=[])=>{H(e)?e.forEach(n=>n(...t)):e&&e(...t)},Ap=e=>e?H(e)?e.some(t=>t.length>1):e.length>1:!1;function Qp(e){let t={};for(let A in e)A in Jp||(t[A]=e[A]);if(e.css===!1)return t;let{name:n="v",type:o,duration:r,enterFromClass:s=`${n}-enter-from`,enterActiveClass:i=`${n}-enter-active`,enterToClass:a=`${n}-enter-to`,appearFromClass:l=s,appearActiveClass:f=i,appearToClass:u=a,leaveFromClass:c=`${n}-leave-from`,leaveActiveClass:d=`${n}-leave-active`,leaveToClass:p=`${n}-leave-to`}=e,v=Rv(r),m=v&&v[0],N=v&&v[1],{onBeforeEnter:w,onEnter:b,onEnterCancelled:E,onLeave:y,onLeaveCancelled:g,onBeforeAppear:x=w,onAppear:C=b,onAppearCancelled:S=E}=t,T=(A,$,M,W)=>{A._enterResolve=void 0,A._enterCancelled=W,Pn(A,$?u:a),Pn(A,$?f:i),M&&M()},I=(A,$)=>{A._leaveResolve=void 0,A._isLeaving=!1,Pn(A,c),Pn(A,p),Pn(A,d),$&&$()},P=A=>($,M)=>{let W=A?C:b,j=()=>{$._enterResolve===j&&T($,A,M)};$._enterResolve=j,lo(W,[$,j]),Dp(()=>{Pn($,A?l:s),$._enterResolve===j&&(en($,A?u:a),Ap(W)||Ip($,o,m,j))})};return J(t,{onBeforeEnter(A){lo(w,[A]),en(A,s),en(A,i)},onBeforeAppear(A){lo(x,[A]),en(A,l),en(A,f)},onEnter:P(!1),onAppear:P(!0),onLeave(A,$){A._isLeaving=!0;let M=()=>{A._leaveResolve===M&&I(A,$)};A._leaveResolve=M,en(A,c),A._enterCancelled?(en(A,d),zl(A)):(zl(A),en(A,d)),Dp(()=>{A._leaveResolve===M&&(Pn(A,c),en(A,p),Ap(y)||Ip(A,o,N,M))}),lo(y,[A,M])},onEnterCancelled(A){T(A,!1,void 0,!0),lo(E,[A])},onAppearCancelled(A){T(A,!0,void 0,!0),lo(S,[A])},onLeaveCancelled(A){I(A),lo(g,[A])}})}function Rv(e){if(e==null)return null;if(ie(e))return[Hl(e.enter),Hl(e.leave)];{let t=Hl(e);return[t,t]}}function Hl(e){return wo(e)}function en(e,t){t.split(/\s+/).forEach(n=>n&&e.classList.add(n)),(e[$o]||(e[$o]=new Set)).add(t)}function Pn(e,t){t.split(/\s+/).forEach(o=>o&&e.classList.remove(o));let n=e[$o];n&&(n.delete(t),n.size||(e[$o]=void 0))}function Dp(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}var Vv=0;function Ip(e,t,n,o){let r=e._endId=++Vv,s=()=>{r===e._endId&&o()};if(n!=null)return setTimeout(s,n);let{type:i,timeout:a,propCount:l}=Zp(e,t);if(!i)return o();let f=i+"end",u=0,c=()=>{e.removeEventListener(f,d),s()},d=p=>{p.target===e&&++u>=l&&c()};setTimeout(()=>{u<l&&c()},a+1),e.addEventListener(f,d)}function Zp(e,t){let n=window.getComputedStyle(e),o=v=>(n[v]||"").split(", "),r=o(`${Vn}Delay`),s=o(`${Vn}Duration`),i=kp(r,s),a=o(`${Br}Delay`),l=o(`${Br}Duration`),f=kp(a,l),u=null,c=0,d=0;t===Vn?i>0&&(u=Vn,c=i,d=s.length):t===Br?f>0&&(u=Br,c=f,d=l.length):(c=Math.max(i,f),u=c>0?i>f?Vn:Br:null,d=u?u===Vn?s.length:l.length:0);let p=u===Vn&&/\b(?:transform|all)(?:,|$)/.test(o(`${Vn}Property`).toString());return{type:u,timeout:c,propCount:d,hasTransform:p}}function kp(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((n,o)=>Rp(n)+Rp(e[o])))}function Rp(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function zl(e){return(e?e.ownerDocument:document).body.offsetHeight}function Pv(e,t,n){let o=e[$o];o&&(t=(t?[t,...o]:[...o]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}var Di=Symbol("_vod"),Yl=Symbol("_vsh"),ed={name:"show",beforeMount(e,{value:t},{transition:n}){e[Di]=e.style.display==="none"?"":e.style.display,n&&t?n.beforeEnter(e):Hr(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:o}){!t!=!n&&(o?t?(o.beforeEnter(e),Hr(e,!0),o.enter(e)):o.leave(e,()=>{Hr(e,!1)}):Hr(e,t))},beforeUnmount(e,{value:t}){Hr(e,t)}};function Hr(e,t){e.style.display=t?e[Di]:"none",e[Yl]=!t}function Mv(){ed.getSSRProps=({value:e})=>{if(!e)return{style:{display:"none"}}}}var td=Symbol("");function Lv(e){let t=qe();if(!t)return;let n=(s=e(t.proxy))=>{Array.from(document.querySelectorAll(`[data-v-owner="${t.uid}"]`)).forEach(i=>Ii(i,s))},o={uid:String(t.uid),update:n};Ao(()=>o.update=void 0),t.ut=(s,i)=>{s&&(s[Fo]=[i,o],nd(s),Gl(s)),n()};let r=()=>{let s=e(t.proxy);t.ce?Ii(t.ce,s):ql(t.subTree,s),n(s)};Ol(()=>{Qt(r)}),$r(()=>{Lo(r,Ie,{flush:"post"});let s=new MutationObserver(r);s.observe(t.subTree.el.parentNode,{childList:!0}),Fr(()=>s.disconnect())})}var Fo=Symbol("");function Gl(e,t){let[n,o]=e[Fo],r;if(o.update)for(let s=e;s&&s!==n;s=s.nextSibling)s.nodeType===1&&(!t||(t===!0||t.has(s))&&(s.getAttribute("data-v-owner")||o.uid)===o.uid)&&(s.setAttribute("data-v-owner",o.uid),r=o.update);return r}function nd(e){let t=e.parentNode;if(t){let n=t[Fo];n||(n=t[Fo]=new Set,new MutationObserver($v).observe(t,{childList:!0})),n.add(e)}}function $v(e,t){let n=e[0].target,o=n[Fo],r=new Set;for(let{addedNodes:i}of e)i.forEach(a=>r.add(a));let s=new Set;o.forEach(i=>{i.parentNode!==n?(o.delete(i),nd(i),s.add(Gl(i,!0))):r.size&&s.add(Gl(i,r))}),s.forEach(i=>i&&i()),o.size||(t.disconnect(),n[Fo]=void 0)}function ql(e,t){if(e.shapeFlag&128){let n=e.suspense;e=n.activeBranch,n.pendingBranch&&!n.isHydrating&&n.effects.push(()=>{ql(n.activeBranch,t)})}for(;e.component;)e=e.component.subTree;if(e.shapeFlag&1&&e.el)Ii(e.el,t);else if(e.type===Ve)e.children.forEach(n=>ql(n,t));else if(e.type===hn){let{el:n,anchor:o}=e;for(;n&&(Ii(n,t),n!==o);)n=n.nextSibling}}function Ii(e,t){if(e.nodeType===1){let n=e.style,o="";for(let r in t){let s=Wa(t[r]);n.setProperty(`--${r}`,s),o+=`--${r}: ${s};`}n[td]=o}}var Fv=/(?:^|;)\s*display\s*:/;function Uv(e,t,n){let o=e.style,r=z(n),s=!1;if(n&&!r){if(t)if(z(t))for(let i of t.split(";")){let a=i.slice(0,i.indexOf(":")).trim();n[a]==null&&jr(o,a,"")}else for(let i in t)n[i]==null&&jr(o,i,"");for(let i in n){i==="display"&&(s=!0);let a=n[i];a!=null?Hv(e,i,!z(t)&&t?t[i]:void 0,a)||jr(o,i,a):jr(o,i,"")}}else if(r){if(t!==n){let i=o[td];i&&(n+=";"+i),o.cssText=n,s=Fv.test(n)}}else t&&e.removeAttribute("style");Di in e&&((!r||t!==n)&&(e[Di]=s?o.display:""),e[Yl]&&(o.display="none"))}var Oi=/\s*!important$/;function jr(e,t,n){if(H(n))n.forEach(o=>jr(e,t,o));else if(n==null&&(n=""),t.startsWith("--"))Oi.test(n)?e.setProperty(t,n.replace(Oi,""),"important"):e.setProperty(t,n);else{let o=Bv(e,t);Oi.test(n)?e.setProperty(ze(o),n.replace(Oi,""),"important"):e[o]=n}}var Vp=["Webkit","Moz","ms"],jl={};function Bv(e,t){let n=jl[t];if(n)return n;let o=ce(t);if(o!=="filter"&&o in e)return jl[t]=o;o=Ct(o);for(let r=0;r<Vp.length;r++){let s=Vp[r]+o;if(s in e)return jl[t]=s}return t}function Hv(e,t,n,o){return e.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&z(o)&&n===o}var Pp="http://www.w3.org/1999/xlink";function Mp(e,t,n,o,r,s=Uf(t)){o&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(Pp,t.slice(6,t.length)):e.setAttributeNS(Pp,t,n):n==null||s&&!ks(n)?e.removeAttribute(t):e.setAttribute(t,s?"":De(n)?String(n):n)}function Lp(e,t,n,o,r){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?Gp(n):n);return}let s=e.tagName;if(t==="value"&&s!=="PROGRESS"&&!s.includes("-")){let a=s==="OPTION"?e.getAttribute("value")||"":e.value,l=n==null?e.type==="checkbox"?"on":"":String(n);(a!==l||!("_value"in e))&&(e.value=l),n==null&&e.removeAttribute(t),e._value=n;return}let i=!1;if(n===""||n==null){let a=typeof e[t];a==="boolean"?n=ks(n):n==null&&a==="string"?(n="",i=!0):a==="number"&&(n=0,i=!0)}try{e[t]=n}catch{}i&&e.removeAttribute(r||t)}function _n(e,t,n,o){e.addEventListener(t,n,o)}function jv(e,t,n,o){e.removeEventListener(t,n,o)}var $p=Symbol("_vei");function Wv(e,t,n,o,r=null){let s=e[$p]||(e[$p]={}),i=s[t];if(o&&i)i.value=o;else{let[a,l]=zv(t);if(o){let f=s[t]=Jv(o,r);_n(e,a,f,l)}else i&&(jv(e,a,i,l),s[t]=void 0)}}var Kv=/(Once|Passive|Capture)$/,Xv=/^on:?(?:Once|Passive|Capture)$/;function zv(e){let t,n;for(;(n=e.match(Kv))&&!Xv.test(e);)t||(t={}),e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===":"?e.slice(3):ze(e.slice(2)),t]}var Wl=0,Gv=Promise.resolve(),qv=()=>Wl||(Gv.then(()=>Wl=0),Wl=Date.now());function Jv(e,t){let n=o=>{if(!o._vts)o._vts=Date.now();else if(o._vts<=n.attached)return;let r=n.value;if(H(r)){let s=o.stopImmediatePropagation;o.stopImmediatePropagation=()=>{s.call(o),o._stopped=!0};let i=r.slice(),a=[o];for(let l=0;l<i.length&&!o._stopped;l++){let f=i[l];f&&bt(f,t,5,a)}}else bt(r,t,5,[o])};return n.value=e,n.attached=qv(),n}var Fp=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,od=(e,t,n,o,r,s)=>{let i=r==="svg";t==="class"?Pv(e,o,i):t==="style"?Uv(e,n,o):Kt(t)?xo(t)||Wv(e,t,n,o,s):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):Yv(e,t,o,i))?(Lp(e,t,o),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&Mp(e,t,o,i,s,t!=="value")):e._isVueCE&&(Qv(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!z(o)))?Lp(e,ce(t),o,s,t):(t==="true-value"?e._trueValue=o:t==="false-value"&&(e._falseValue=o),Mp(e,t,o,i))};function Yv(e,t,n,o){if(o)return!!(t==="innerHTML"||t==="textContent"||t in e&&Fp(t)&&ee(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){let r=e.tagName;if(r==="IMG"||r==="VIDEO"||r==="CANVAS"||r==="SOURCE")return!1}return Fp(t)&&z(n)?!1:t in e}function Qv(e,t){let n=e._def.props;if(!n)return!1;let o=ce(t);return Array.isArray(n)?n.some(r=>ce(r)===o):Object.keys(n).some(r=>ce(r)===o)}var Up={};function rd(e,t,n){let o=at(e,t);To(o)&&(o=J({},o,t));class r extends ki{constructor(i){super(o,i,n)}}return r.def=o,r}var Zv=((e,t)=>rd(e,t,gd)),e_=typeof HTMLElement<"u"?HTMLElement:class{},ki=class e extends e_{constructor(t,n={},o=Kr){super(),this._def=t,this._props=n,this._createApp=o,this._isVueCE=!0,this._instance=null,this._app=null,this._nonce=this._def.nonce,this._connected=!1,this._resolved=!1,this._patching=!1,this._dirty=!1,this._numberProps=null,this._styleChildren=new WeakSet,this._styleAnchors=new WeakMap,this._ob=null,this.shadowRoot&&o!==Kr?this._root=this.shadowRoot:t.shadowRoot!==!1?(this.attachShadow(J({},t.shadowRootOptions,{mode:"open"})),this._root=this.shadowRoot):this._root=this}connectedCallback(){if(!this.isConnected)return;!this.shadowRoot&&!this._resolved&&this._parseSlots(),this._connected=!0;let t=this;for(;t=t&&(t.assignedSlot||t.parentNode||t.host);)if(t instanceof e){this._parent=t;break}this._instance||(this._resolved?this._mount(this._def):t&&t._pendingResolve?this._pendingResolve=t._pendingResolve.then(()=>{if(this._pendingResolve=void 0,this.isConnected)return this._resolveDef()}):this._resolveDef())}_setParent(t=this._parent){t&&(this._instance.parent=t._instance,this._inheritParentContext(t))}_inheritParentContext(t=this._parent){t&&this._app&&Object.setPrototypeOf(this._app._context.provides,t._instance.provides)}disconnectedCallback(){this._connected=!1,Pr(()=>{this._connected||(this._ob&&(this._ob.disconnect(),this._ob=null),this._app&&this._app.unmount(),this._instance&&(this._instance.ce=void 0),this._app=this._instance=null,this._teleportTargets&&(this._teleportTargets.clear(),this._teleportTargets=void 0))})}_processMutations(t){for(let n of t)this._setAttr(n.attributeName)}_resolveDef(){if(this._pendingResolve)return this._pendingResolve;for(let o=0;o<this.attributes.length;o++)this._setAttr(this.attributes[o].name);this._ob=new MutationObserver(this._processMutations.bind(this)),this._ob.observe(this,{attributes:!0});let t=(o,r=!1)=>{this._resolved=!0,this._pendingResolve=void 0;let{props:s,styles:i}=o,a;if(s&&!H(s))for(let l in s){let f=s[l];(f===Number||f&&f.type===Number)&&(l in this._props&&(this._props[l]=wo(this._props[l])),(a||(a=Object.create(null)))[ce(l)]=!0)}this._numberProps=a,this._resolveProps(o),this.shadowRoot&&this._applyStyles(i),this._connected&&this._mount(o)},n=this._def.__asyncLoader;if(n)return this._pendingResolve=n().then(o=>{o.configureApp=this._def.configureApp,t(this._def=o,!0)}),this._pendingResolve;t(this._def)}_mount(t){this._app=this._createApp(t),this._inheritParentContext(),t.configureApp&&t.configureApp(this._app),this._app._ceVNode=this._createVNode(),this._app.mount(this._root);let n=this._instance&&this._instance.exposed;if(n)for(let o in n)le(this,o)||Object.defineProperty(this,o,{get:()=>Qn(n[o])})}_resolveProps(t){let{props:n}=t,o=H(n)?n:Object.keys(n||{});for(let r of Object.keys(this))r[0]!=="_"&&o.includes(r)&&this._setProp(r,this[r]);for(let r of o.map(ce))Object.defineProperty(this,r,{get(){return this._getProp(r)},set(s){this._setProp(r,s,!0,!this._patching)}})}_setAttr(t){if(t.startsWith("data-v-"))return;let n=this.hasAttribute(t),o=n?this.getAttribute(t):Up,r=ce(t);n&&this._numberProps&&this._numberProps[r]&&(o=wo(o)),this._setProp(r,o,!1,!0)}_getProp(t){return this._props[t]}_setProp(t,n,o=!0,r=!1){if(n!==this._props[t]&&(this._dirty=!0,n===Up?delete this._props[t]:(this._props[t]=n,t==="key"&&this._app&&(this._app._ceVNode.key=n)),r&&this._instance&&this._update(),o)){let s=this._ob;s&&(this._processMutations(s.takeRecords()),s.disconnect()),n===!0?this.setAttribute(ze(t),""):typeof n=="string"||typeof n=="number"?this.setAttribute(ze(t),n+""):n||this.removeAttribute(ze(t)),s&&s.observe(this,{attributes:!0})}}_update(){let t=this._createVNode();this._app&&(t.appContext=this._app._context),md(t,this._root)}_createVNode(){let t={};this.shadowRoot||(t.onVnodeMounted=t.onVnodeUpdated=this._renderSlots.bind(this));let n=ye(this._def,J(t,this._props));return this._instance||(n.ce=o=>{this._instance=o,o.ce=this,o.isCE=!0;let r=(s,i)=>{this.dispatchEvent(new CustomEvent(s,To(i[0])?J({detail:i},i[0]):{detail:i}))};o.emit=(s,...i)=>{r(s,i),ze(s)!==s&&r(ze(s),i)},this._setParent()}),n}_applyStyles(t,n,o){if(!t)return;if(n){if(n===this._def||this._styleChildren.has(n))return;this._styleChildren.add(n)}let r=this._nonce,s=this.shadowRoot,i=o?this._getStyleAnchor(o)||this._getStyleAnchor(this._def):this._getRootStyleInsertionAnchor(s),a=null;for(let l=t.length-1;l>=0;l--){let f=document.createElement("style");r&&f.setAttribute("nonce",r),f.textContent=t[l],s.insertBefore(f,a||i),a=f,l===0&&(o||this._styleAnchors.set(this._def,f),n&&this._styleAnchors.set(n,f))}}_getStyleAnchor(t){if(!t)return null;let n=this._styleAnchors.get(t);return n&&n.parentNode===this.shadowRoot?n:(n&&this._styleAnchors.delete(t),null)}_getRootStyleInsertionAnchor(t){for(let n=0;n<t.childNodes.length;n++){let o=t.childNodes[n];if(!(o instanceof HTMLStyleElement))return o}return null}_parseSlots(){let t=this._slots={},n;for(;n=this.firstChild;){let o=n.nodeType===1&&n.getAttribute("slot")||"default";(t[o]||(t[o]=[])).push(n),this.removeChild(n)}}_renderSlots(){let t=this._getSlots(),n=this._instance.type.__scopeId;for(let o=0;o<t.length;o++){let r=t[o],s=r.getAttribute("name")||"default",i=this._slots[s],a=r.parentNode;if(i)for(let l of i){if(n&&l.nodeType===1){let f=n+"-s",u=document.createTreeWalker(l,1);l.setAttribute(f,"");let c;for(;c=u.nextNode();)c.setAttribute(f,"")}a.insertBefore(l,r)}else for(;r.firstChild;)a.insertBefore(r.firstChild,r);a.removeChild(r)}}_getSlots(){let t=[this];this._teleportTargets&&t.push(...this._teleportTargets);let n=new Set;for(let o of t){let r=o.querySelectorAll("slot");for(let s=0;s<r.length;s++)n.add(r[s])}return Array.from(n)}_injectChildStyle(t,n){this._applyStyles(t.styles,t,n)}_beginPatch(){this._patching=!0,this._dirty=!1}_endPatch(){this._patching=!1,this._dirty&&this._instance&&this._update()}_hasShadowRoot(){return this._def.shadowRoot!==!1}_removeChildStyle(t){}};function sd(e){let t=qe(),n=t&&t.ce;return n||null}function t_(){let e=sd();return e&&e.shadowRoot}function n_(e="$style"){{let t=qe();if(!t)return te;let n=t.type.__cssModules;if(!n)return te;let o=n[e];return o||te}}var id=new WeakMap,ad=new WeakMap,Ri=Symbol("_moveCb"),Bp=Symbol("_enterCb"),Jl=new WeakMap,o_=e=>(delete e.props.mode,e),r_=o_({name:"TransitionGroup",props:J({},Yp,{tag:String,moveClass:String}),setup(e,{slots:t}){let n=qe(),o=_i(),r,s,i,a,l=()=>(a===void 0&&(a=r.length>0&&p_(r[0].el,n.vnode.el,Hp(e))),a);return bi(()=>{if(Jl.delete(n),!l()){r=[],i=void 0;return}let f=Hp(e);r.forEach(i_);let u=i&&u_(i,n.vnode.el);i=void 0,r.forEach(d=>a_(d,u));let c=r.filter(l_);zl(n.vnode.el),c.forEach(d=>{let p=d.el,v=p.style;en(p,f),v.transform=v.webkitTransform=v.transitionDuration="";let m=p[Ri]=N=>{N&&N.target!==p||(!N||N.propertyName.endsWith("transform"))&&(p.removeEventListener("transitionend",m),p[Ri]=null,Pn(p,f))};p.addEventListener("transitionend",m)}),r=[]}),()=>{let f=Z(e),u=Qp(f),c=f.tag||Ve;if(r=[],a=void 0,s)for(let d=0;d<s.length;d++){let p=s[d];p.el&&p.el instanceof Element&&!p.el[Yl]&&(r.push(p),Rt(p,oo(p,u,o,n)),id.set(p,Pi(p.el)))}s=t.default?Mr(t.default()):[];for(let d=0;d<s.length;d++){let p=s[d];p.key!=null&&Rt(p,oo(p,u,o,n))}return r.length&&(i=c_(n),Jl.set(n,l)),ye(c,null,s)}}}),s_=r_;function i_(e){let t=e.el;t[Ri]&&t[Ri](),t[Bp]&&t[Bp]()}function Hp(e){return e.moveClass||`${e.name||"v"}-move`}function a_(e,t){ad.set(e,Pi(e.el,t))}function l_(e){let t=id.get(e),n=ad.get(e),o=t.left-n.left,r=t.top-n.top;if(o||r){let s=e.el,i=s.style,a=s.getBoundingClientRect(),l=1,f=1;return s.offsetWidth&&(l=a.width/s.offsetWidth),s.offsetHeight&&(f=a.height/s.offsetHeight),(!Number.isFinite(l)||l===0)&&(l=1),(!Number.isFinite(f)||f===0)&&(f=1),Math.abs(l-1)<.01&&(l=1),Math.abs(f-1)<.01&&(f=1),i.transform=i.webkitTransform=`translate(${o/l}px,${r/f}px)`,i.transitionDuration="0s",e}}function Pi(e,t){let n=e.getBoundingClientRect();return{left:n.left-(t?t.left:0),top:n.top-(t?t.top:0)}}function c_(e){let t;for(let n=e.parent;n;n=n.parent){let o=Jl.get(n);if(o){let r=f_(n.vnode.el,e.vnode.el);r&&(t||(t=[])).push(J(Pi(r),{item:r,willMove:o}))}}return t}function f_(e,t){let n=e.nodeType===1?e:e.parentNode;for(;t&&t.parentNode!==n;)t=t.parentNode;if(t&&t.nodeType===1)return t}function u_(e,t){let n=e.find(o=>o.willMove()&&o.item.contains(t));return n&&Pi(n.item,n)}function p_(e,t,n){let o=e.cloneNode(),r=e[$o];r&&r.forEach(a=>{a.split(/\s+/).forEach(l=>l&&o.classList.remove(l))}),n.split(/\s+/).forEach(a=>a&&o.classList.add(a)),o.style.display="none";let s=t.nodeType===1?t:t.parentNode;s.appendChild(o);let{hasTransform:i}=Zp(o);return s.removeChild(o),i}var Mn=e=>{let t=e.props["onUpdate:modelValue"]||!1;return H(t)?n=>Cn(t,n):t};function d_(e){e.target.composing=!0}function jp(e){let t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}var Nt=Symbol("_assign"),Ci=Symbol("_initialValue");function Kl(e,t,n){return t&&(e=e.trim()),n&&(e=Xn(e)),e}var Vi={created(e,{modifiers:{lazy:t,trim:n,number:o}},r){e.parentNode&&(e.type==="text"?e[Ci]=e.defaultValue.replace(/[\r\n]/g,""):e.type==="textarea"&&(e[Ci]=e.defaultValue.replace(/\r\n?/g,`
`))),e[Nt]=Mn(r);let s=o||r.props&&r.props.type==="number";_n(e,t?"change":"input",i=>{i.target.composing||e[Nt](Kl(e.value,n,s))}),(n||s)&&_n(e,"change",()=>{e.value=Kl(e.value,n,s)}),t||(_n(e,"compositionstart",d_),_n(e,"compositionend",jp),_n(e,"change",jp))},mounted(e,{value:t,modifiers:{trim:n,number:o}}){let r=t??"",s=e[Ci];delete e[Ci],s!==void 0&&(e.type==="text"||e.type==="textarea")&&e.value!==s?e[Nt](Kl(e.value,n,o)):e.value=r},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:o,trim:r,number:s}},i){if(e[Nt]=Mn(i),e.composing)return;let a=(s||e.type==="number")&&!/^0\d/.test(e.value)?Xn(e.value):e.value,l=t??"";if(a===l)return;let f=e.getRootNode();(f instanceof Document||f instanceof ShadowRoot)&&f.activeElement===e&&e.type!=="range"&&(o&&t===n||r&&e.value.trim()===l)||(e.value=l)}},Ql={deep:!0,created(e,t,n){e[Nt]=Mn(n),_n(e,"change",()=>{let o=e._modelValue,r=Uo(e),s=e.checked,i=e[Nt];if(H(o)){let a=hr(o,r),l=a!==-1;if(s&&!l)i(o.concat(r));else if(!s&&l){let f=[...o];f.splice(a,1),i(f)}}else if(Ot(o)){let a=new Set(o);s?a.add(r):a.delete(r),i(a)}else i(cd(e,s))})},mounted:Wp,beforeUpdate(e,t,n){e[Nt]=Mn(n),Wp(e,t,n)}};function Wp(e,{value:t,oldValue:n},o){e._modelValue=t;let r;if(H(t))r=hr(t,o.props.value)>-1;else if(Ot(t))r=t.has(o.props.value);else{if(t===n)return;r=rt(t,cd(e,!0))}e.checked!==r&&(e.checked=r)}var Zl={created(e,{value:t},n){e.checked=rt(t,n.props.value),e[Nt]=Mn(n),_n(e,"change",()=>{e[Nt](Uo(e))})},beforeUpdate(e,{value:t,oldValue:n},o){e[Nt]=Mn(o),t!==n&&(e.checked=rt(t,o.props.value))}},ld={deep:!0,created(e,{value:t,modifiers:{number:n}},o){e._modelValue=t,_n(e,"change",()=>{let r=Array.prototype.filter.call(e.options,l=>l.selected).map(l=>n?Xn(Uo(l)):Uo(l)),s=e.multiple,i=s?Ot(e._modelValue)?new Set(r):r:r[0],a=e._pendingValue=[s,s?H(i)?r.slice():r:i];try{e[Nt](i)}finally{Pr(()=>{e._pendingValue===a&&(e._pendingValue=void 0)})}}),e[Nt]=Mn(o)},mounted(e,{value:t,modifiers:{number:n}}){Kp(e,t,n)},beforeUpdate(e,{value:t},n){e._modelValue=t,e[Nt]=Mn(n)},updated(e,{value:t,modifiers:{number:n}}){let o=e._pendingValue;e._pendingValue=void 0,(!o||o[0]!==e.multiple||!h_(t,o[1],o[0]))&&Kp(e,t,n)}};function h_(e,t,n){if(!n)return rt(e,t);if(H(e))return rt(e,t);if(Ot(e)){if(e.size!==t.length)return!1;for(let o of t)if(!e.has(o))return!1;return!0}return!1}function Kp(e,t,n=!1){let o=e.multiple,r=H(t);if(!(o&&!r&&!Ot(t))){for(let s=0,i=e.options.length;s<i;s++){let a=e.options[s],l=Uo(a);if(o)if(r){let f=typeof l;f==="string"||f==="number"?a.selected=t.some(u=>String(u)===String(l)):a.selected=hr(t,l)>-1}else a.selected=t.has(l)||n&&typeof l=="string"&&t.has(Xn(l));else if(rt(Uo(a),t)){e.selectedIndex!==s&&(e.selectedIndex=s);return}}!o&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function Uo(e){return"_value"in e?e._value:e.value}function cd(e,t){let n=t?"_trueValue":"_falseValue";return n in e?e[n]:t}var fd={created(e,t,n){Ai(e,t,n,null,"created")},mounted(e,t,n){Ai(e,t,n,null,"mounted")},beforeUpdate(e,t,n,o){Ai(e,t,n,o,"beforeUpdate")},updated(e,t,n,o){Ai(e,t,n,o,"updated")}};function ud(e,t){switch(e){case"SELECT":return ld;case"TEXTAREA":return Vi;default:switch(t){case"checkbox":return Ql;case"radio":return Zl;default:return Vi}}}function Ai(e,t,n,o,r){let i=ud(e.tagName,n.props&&n.props.type)[r];i&&i(e,t,n,o)}function m_(){Vi.getSSRProps=({value:e})=>({value:e}),Zl.getSSRProps=({value:e},t)=>{if(t.props&&rt(t.props.value,e))return{checked:!0}},Ql.getSSRProps=({value:e},t)=>{if(H(e)){if(t.props&&hr(e,t.props.value)>-1)return{checked:!0}}else if(Ot(e)){if(t.props&&e.has(t.props.value))return{checked:!0}}else if(e)return{checked:!0}},fd.getSSRProps=(e,t)=>{if(typeof t.type!="string")return;let n=ud(t.type.toUpperCase(),t.props&&t.props.type);if(n.getSSRProps)return n.getSSRProps(e,t)}}var g_=["ctrl","shift","alt","meta"],E_={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>g_.some(n=>e[`${n}Key`]&&!t.includes(n))},v_=(e,t)=>{if(!e)return e;let n=e._withMods||(e._withMods={}),o=t.join(".");return n[o]||(n[o]=((r,...s)=>{for(let i=0;i<t.length;i++){let a=E_[t[i]];if(a&&a(r,t))return}return e(r,...s)}))},__={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},y_=(e,t)=>{let n=e._withKeys||(e._withKeys={}),o=t.join(".");return n[o]||(n[o]=(r=>{if(!("key"in r))return;let s=ze(r.key);if(t.some(i=>i===s||__[i]===s))return e(r)}))},pd=J({patchProp:od},qp),Wr,Xp=!1;function dd(){return Wr||(Wr=Pl(pd))}function hd(){return Wr=Xp?Wr:Ml(pd),Xp=!0,Wr}var md=((...e)=>{dd().render(...e)}),b_=((...e)=>{hd().hydrate(...e)}),Kr=((...e)=>{let t=dd().createApp(...e),{mount:n}=t;return t.mount=o=>{let r=vd(o);if(!r)return;let s=t._component;!ee(s)&&!s.render&&!s.template&&(s.template=r.innerHTML),r.nodeType===1&&(r.textContent="");let i=n(r,!1,Ed(r));return r instanceof Element&&(r.removeAttribute("v-cloak"),r.setAttribute("data-v-app","")),i},t}),gd=((...e)=>{let t=hd().createApp(...e),{mount:n}=t;return t.mount=o=>{let r=vd(o);if(r)return n(r,!0,Ed(r))},t});function Ed(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function vd(e){return z(e)?document.querySelector(e):e}var zp=!1,N_=()=>{zp||(zp=!0,m_(),Mv())};var Gr=Symbol(""),zr=Symbol(""),pc=Symbol(""),Hi=Symbol(""),Md=Symbol(""),ho=Symbol(""),Ld=Symbol(""),$d=Symbol(""),dc=Symbol(""),hc=Symbol(""),Zr=Symbol(""),mc=Symbol(""),Fd=Symbol(""),gc=Symbol(""),Ec=Symbol(""),vc=Symbol(""),_c=Symbol(""),yc=Symbol(""),bc=Symbol(""),Ud=Symbol(""),Bd=Symbol(""),es=Symbol(""),ji=Symbol(""),Nc=Symbol(""),Sc=Symbol(""),qr=Symbol(""),ts=Symbol(""),xc=Symbol(""),oc=Symbol(""),S_=Symbol(""),rc=Symbol(""),Wi=Symbol(""),x_=Symbol(""),T_=Symbol(""),Tc=Symbol(""),w_=Symbol(""),O_=Symbol(""),wc=Symbol(""),Hd=Symbol(""),Bo={[Gr]:"Fragment",[zr]:"Teleport",[pc]:"Suspense",[Hi]:"KeepAlive",[Md]:"BaseTransition",[ho]:"openBlock",[Ld]:"createBlock",[$d]:"createElementBlock",[dc]:"createVNode",[hc]:"createElementVNode",[Zr]:"createCommentVNode",[mc]:"createTextVNode",[Fd]:"createStaticVNode",[gc]:"resolveComponent",[Ec]:"resolveDynamicComponent",[vc]:"resolveDirective",[_c]:"resolveFilter",[yc]:"withDirectives",[bc]:"renderList",[Ud]:"renderSlot",[Bd]:"createSlots",[es]:"toDisplayString",[ji]:"mergeProps",[Nc]:"normalizeClass",[Sc]:"normalizeStyle",[qr]:"normalizeProps",[ts]:"guardReactiveProps",[xc]:"toHandlers",[oc]:"camelize",[S_]:"capitalize",[rc]:"toHandlerKey",[Wi]:"setBlockTracking",[x_]:"pushScopeId",[T_]:"popScopeId",[Tc]:"withCtx",[w_]:"unref",[O_]:"isRef",[wc]:"withMemo",[Hd]:"isMemoSame"};function jd(e){Object.getOwnPropertySymbols(e).forEach(t=>{Bo[t]=e[t]})}var xt={start:{line:1,column:1,offset:0},end:{line:1,column:1,offset:0},source:""};function C_(e,t=""){return{type:0,source:t,children:e,helpers:new Set,components:[],directives:[],hoists:[],imports:[],cached:[],temps:0,codegenNode:void 0,loc:xt}}function Jr(e,t,n,o,r,s,i,a=!1,l=!1,f=!1,u=xt){return e&&(a?(e.helper(ho),e.helper(Wo(e.inSSR,f))):e.helper(jo(e.inSSR,f)),i&&e.helper(yc)),{type:13,tag:t,props:n,children:o,patchFlag:r,dynamicProps:s,directives:i,isBlock:a,disableTracking:l,isComponent:f,loc:u}}function uo(e,t=xt){return{type:17,loc:t,elements:e}}function Vt(e,t=xt){return{type:15,loc:t,properties:e}}function Oe(e,t){return{type:16,loc:xt,key:z(e)?Y(e,!0):e,value:t}}function Y(e,t=!1,n=xt,o=0){return{type:4,loc:n,content:e,isStatic:t,constType:t?3:o}}function Pt(e,t=xt){return{type:8,loc:t,children:e}}function Me(e,t=[],n=xt){return{type:14,loc:n,callee:e,arguments:t}}function Ho(e,t=void 0,n=!1,o=!1,r=xt){return{type:18,params:e,returns:t,newline:n,isSlot:o,loc:r}}function sc(e,t,n,o=!0){return{type:19,test:e,consequent:t,alternate:n,newline:o,loc:xt}}function A_(e,t,n=!1,o=!1){return{type:20,index:e,value:t,needPauseTracking:n,inVOnce:o,needArraySpread:!1,loc:xt}}function D_(e){return{type:21,body:e,loc:xt}}function jo(e,t){return e||t?dc:hc}function Wo(e,t){return e||t?Ld:$d}function Oc(e,{helper:t,removeHelper:n,inSSR:o}){e.isBlock||(e.isBlock=!0,n(jo(o,e.isComponent)),t(ho),t(Wo(o,e.isComponent)))}var _d=new Uint8Array([123,123]),yd=new Uint8Array([125,125]);function bd(e){return e>=97&&e<=122||e>=65&&e<=90}function St(e){return e===32||e===10||e===9||e===12||e===13}function Ln(e){return e===47||e===62||St(e)}function Ki(e){let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}var Je={Cdata:new Uint8Array([67,68,65,84,65,91]),CdataEnd:new Uint8Array([93,93,62]),CommentEnd:new Uint8Array([45,45,62]),ScriptEnd:new Uint8Array([60,47,115,99,114,105,112,116]),StyleEnd:new Uint8Array([60,47,115,116,121,108,101]),TitleEnd:new Uint8Array([60,47,116,105,116,108,101]),TextareaEnd:new Uint8Array([60,47,116,101,120,116,97,114,101,97])},ic=class{constructor(t,n){this.stack=t,this.cbs=n,this.state=1,this.buffer="",this.sectionStart=0,this.index=0,this.entityStart=0,this.baseState=1,this.inRCDATA=!1,this.inXML=!1,this.inVPre=!1,this.newlines=[],this.mode=0,this.delimiterOpen=_d,this.delimiterClose=yd,this.delimiterIndex=-1,this.currentSequence=void 0,this.sequenceIndex=0}get inSFCRoot(){return this.mode===2&&this.stack.length===0}reset(){this.state=1,this.mode=0,this.buffer="",this.sectionStart=0,this.index=0,this.baseState=1,this.inRCDATA=!1,this.currentSequence=void 0,this.newlines.length=0,this.delimiterOpen=_d,this.delimiterClose=yd}getPos(t){let n=1,o=t+1,r=this.newlines.length,s=-1;if(r>100){let i=-1,a=r;for(;i+1<a;){let l=i+a>>>1;this.newlines[l]<t?i=l:a=l}s=i}else for(let i=r-1;i>=0;i--)if(t>this.newlines[i]){s=i;break}return s>=0&&(n=s+2,o=t-this.newlines[s]),{column:o,line:n,offset:t}}peek(){return this.buffer.charCodeAt(this.index+1)}stateText(t){t===60?(this.index>this.sectionStart&&this.cbs.ontext(this.sectionStart,this.index),this.state=5,this.sectionStart=this.index):!this.inVPre&&t===this.delimiterOpen[0]&&(this.state=2,this.delimiterIndex=0,this.stateInterpolationOpen(t))}stateInterpolationOpen(t){if(t===this.delimiterOpen[this.delimiterIndex])if(this.delimiterIndex===this.delimiterOpen.length-1){let n=this.index+1-this.delimiterOpen.length;n>this.sectionStart&&this.cbs.ontext(this.sectionStart,n),this.state=3,this.sectionStart=n}else this.delimiterIndex++;else this.inRCDATA?(this.state=32,this.stateInRCDATA(t)):(this.state=1,this.stateText(t))}stateInterpolation(t){t===this.delimiterClose[0]&&(this.state=4,this.delimiterIndex=0,this.stateInterpolationClose(t))}stateInterpolationClose(t){t===this.delimiterClose[this.delimiterIndex]?this.delimiterIndex===this.delimiterClose.length-1?(this.cbs.oninterpolation(this.sectionStart,this.index+1),this.inRCDATA?this.state=32:this.state=1,this.sectionStart=this.index+1):this.delimiterIndex++:(this.state=3,this.stateInterpolation(t))}stateSpecialStartSequence(t){let n=this.sequenceIndex===this.currentSequence.length;if(!(n?Ln(t):(t|32)===this.currentSequence[this.sequenceIndex]))this.inRCDATA=!1;else if(!n){this.sequenceIndex++;return}this.sequenceIndex=0,this.state=6,this.stateInTagName(t)}stateInRCDATA(t){if(this.sequenceIndex===this.currentSequence.length){if(t===62||St(t)){let n=this.index-this.currentSequence.length;if(this.sectionStart<n){let o=this.index;this.index=n,this.cbs.ontext(this.sectionStart,n),this.index=o}this.sectionStart=n+2,this.stateInClosingTagName(t),this.inRCDATA=!1;return}this.sequenceIndex=0}(t|32)===this.currentSequence[this.sequenceIndex]?this.sequenceIndex+=1:this.sequenceIndex===0?this.currentSequence===Je.TitleEnd||this.currentSequence===Je.TextareaEnd&&!this.inSFCRoot?!this.inVPre&&t===this.delimiterOpen[0]&&(this.state=2,this.delimiterIndex=0,this.stateInterpolationOpen(t)):this.fastForwardTo(60)&&(this.sequenceIndex=1):this.sequenceIndex=+(t===60)}stateCDATASequence(t){t===Je.Cdata[this.sequenceIndex]?++this.sequenceIndex===Je.Cdata.length&&(this.state=28,this.currentSequence=Je.CdataEnd,this.sequenceIndex=0,this.sectionStart=this.index+1):(this.sequenceIndex=0,this.state=23,this.stateInDeclaration(t))}fastForwardTo(t){for(;++this.index<this.buffer.length;){let n=this.buffer.charCodeAt(this.index);if(n===10&&this.newlines.push(this.index),n===t)return!0}return this.index=this.buffer.length-1,!1}stateInCommentLike(t){t===this.currentSequence[this.sequenceIndex]?++this.sequenceIndex===this.currentSequence.length&&(this.currentSequence===Je.CdataEnd?this.cbs.oncdata(this.sectionStart,this.index-2):this.cbs.oncomment(this.sectionStart,this.index-2),this.sequenceIndex=0,this.sectionStart=this.index+1,this.state=1):this.sequenceIndex===0?this.fastForwardTo(this.currentSequence[0])&&(this.sequenceIndex=1):t!==this.currentSequence[this.sequenceIndex-1]&&(this.sequenceIndex=0)}startSpecial(t,n){this.enterRCDATA(t,n),this.state=31}enterRCDATA(t,n){this.inRCDATA=!0,this.currentSequence=t,this.sequenceIndex=n}stateBeforeTagName(t){t===33?(this.state=22,this.sectionStart=this.index+1):t===63?(this.state=24,this.sectionStart=this.index+1):bd(t)?(this.sectionStart=this.index,this.mode===0?this.state=6:this.inSFCRoot?this.state=34:this.inXML?this.state=6:t===116?this.state=30:this.state=t===115?29:6):t===47?this.state=8:(this.state=1,this.stateText(t))}stateInTagName(t){Ln(t)&&this.handleTagName(t)}stateInSFCRootTagName(t){if(Ln(t)){let n=this.buffer.slice(this.sectionStart,this.index);n!=="template"&&this.enterRCDATA(Ki("</"+n),0),this.handleTagName(t)}}handleTagName(t){this.cbs.onopentagname(this.sectionStart,this.index),this.sectionStart=-1,this.state=11,this.stateBeforeAttrName(t)}stateBeforeClosingTagName(t){St(t)||(t===62?(this.state=1,this.sectionStart=this.index+1):(this.state=bd(t)?9:27,this.sectionStart=this.index))}stateInClosingTagName(t){(t===62||St(t))&&(this.cbs.onclosetag(this.sectionStart,this.index),this.sectionStart=-1,this.state=10,this.stateAfterClosingTagName(t))}stateAfterClosingTagName(t){t===62&&(this.state=1,this.sectionStart=this.index+1)}stateBeforeAttrName(t){t===62?(this.cbs.onopentagend(this.index),this.inRCDATA?this.state=32:this.state=1,this.sectionStart=this.index+1):t===47?this.state=7:t===60&&this.peek()===47?(this.cbs.onopentagend(this.index),this.state=5,this.sectionStart=this.index):St(t)||this.handleAttrStart(t)}handleAttrStart(t){t===118&&this.peek()===45?(this.state=13,this.sectionStart=this.index):t===46||t===58||t===64||t===35?(this.cbs.ondirname(this.index,this.index+1),this.state=14,this.sectionStart=this.index+1):(this.state=12,this.sectionStart=this.index)}stateInSelfClosingTag(t){t===62?(this.cbs.onselfclosingtag(this.index),this.state=1,this.sectionStart=this.index+1,this.inRCDATA=!1):St(t)||(this.state=11,this.stateBeforeAttrName(t))}stateInAttrName(t){(t===61||Ln(t))&&(this.cbs.onattribname(this.sectionStart,this.index),this.handleAttrNameEnd(t))}stateInDirName(t){t===61||Ln(t)?(this.cbs.ondirname(this.sectionStart,this.index),this.handleAttrNameEnd(t)):t===58?(this.cbs.ondirname(this.sectionStart,this.index),this.state=14,this.sectionStart=this.index+1):t===46&&(this.cbs.ondirname(this.sectionStart,this.index),this.state=16,this.sectionStart=this.index+1)}stateInDirArg(t){t===61||Ln(t)?(this.cbs.ondirarg(this.sectionStart,this.index),this.handleAttrNameEnd(t)):t===91?this.state=15:t===46&&(this.cbs.ondirarg(this.sectionStart,this.index),this.state=16,this.sectionStart=this.index+1)}stateInDynamicDirArg(t){t===93?this.state=14:(t===61||Ln(t))&&(this.cbs.ondirarg(this.sectionStart,this.index+1),this.handleAttrNameEnd(t))}stateInDirModifier(t){t===61||Ln(t)?(this.cbs.ondirmodifier(this.sectionStart,this.index),this.handleAttrNameEnd(t)):t===46&&(this.cbs.ondirmodifier(this.sectionStart,this.index),this.sectionStart=this.index+1)}handleAttrNameEnd(t){this.sectionStart=this.index,this.state=17,this.cbs.onattribnameend(this.index),this.stateAfterAttrName(t)}stateAfterAttrName(t){t===61?this.state=18:t===47||t===62?(this.cbs.onattribend(0,this.sectionStart),this.sectionStart=-1,this.state=11,this.stateBeforeAttrName(t)):St(t)||(this.cbs.onattribend(0,this.sectionStart),this.handleAttrStart(t))}stateBeforeAttrValue(t){t===34?(this.state=19,this.sectionStart=this.index+1):t===39?(this.state=20,this.sectionStart=this.index+1):St(t)||(this.sectionStart=this.index,this.state=21,this.stateInAttrValueNoQuotes(t))}handleInAttrValue(t,n){(t===n||this.fastForwardTo(n))&&(this.cbs.onattribdata(this.sectionStart,this.index),this.sectionStart=-1,this.cbs.onattribend(n===34?3:2,this.index+1),this.state=11)}stateInAttrValueDoubleQuotes(t){this.handleInAttrValue(t,34)}stateInAttrValueSingleQuotes(t){this.handleInAttrValue(t,39)}stateInAttrValueNoQuotes(t){St(t)||t===62?(this.cbs.onattribdata(this.sectionStart,this.index),this.sectionStart=-1,this.cbs.onattribend(1,this.index),this.state=11,this.stateBeforeAttrName(t)):(t===39||t===60||t===61||t===96)&&this.cbs.onerr(18,this.index)}stateBeforeDeclaration(t){t===91?(this.state=26,this.sequenceIndex=0):this.state=t===45?25:23}stateInDeclaration(t){(t===62||this.fastForwardTo(62))&&(this.state=1,this.sectionStart=this.index+1)}stateInProcessingInstruction(t){(t===62||this.fastForwardTo(62))&&(this.cbs.onprocessinginstruction(this.sectionStart,this.index),this.state=1,this.sectionStart=this.index+1)}stateBeforeComment(t){t===45?(this.state=28,this.currentSequence=Je.CommentEnd,this.sequenceIndex=2,this.sectionStart=this.index+1):this.state=23}stateInSpecialComment(t){(t===62||this.fastForwardTo(62))&&(this.cbs.oncomment(this.sectionStart,this.index),this.state=1,this.sectionStart=this.index+1)}stateBeforeSpecialS(t){t===Je.ScriptEnd[3]?this.startSpecial(Je.ScriptEnd,4):t===Je.StyleEnd[3]?this.startSpecial(Je.StyleEnd,4):(this.state=6,this.stateInTagName(t))}stateBeforeSpecialT(t){t===Je.TitleEnd[3]?this.startSpecial(Je.TitleEnd,4):t===Je.TextareaEnd[3]?this.startSpecial(Je.TextareaEnd,4):(this.state=6,this.stateInTagName(t))}startEntity(){}stateInEntity(){}parse(t){for(this.buffer=t;this.index<this.buffer.length;){let n=this.buffer.charCodeAt(this.index);switch(n===10&&this.state!==33&&this.newlines.push(this.index),this.state){case 1:{this.stateText(n);break}case 2:{this.stateInterpolationOpen(n);break}case 3:{this.stateInterpolation(n);break}case 4:{this.stateInterpolationClose(n);break}case 31:{this.stateSpecialStartSequence(n);break}case 32:{this.stateInRCDATA(n);break}case 26:{this.stateCDATASequence(n);break}case 19:{this.stateInAttrValueDoubleQuotes(n);break}case 12:{this.stateInAttrName(n);break}case 13:{this.stateInDirName(n);break}case 14:{this.stateInDirArg(n);break}case 15:{this.stateInDynamicDirArg(n);break}case 16:{this.stateInDirModifier(n);break}case 28:{this.stateInCommentLike(n);break}case 27:{this.stateInSpecialComment(n);break}case 11:{this.stateBeforeAttrName(n);break}case 6:{this.stateInTagName(n);break}case 34:{this.stateInSFCRootTagName(n);break}case 9:{this.stateInClosingTagName(n);break}case 5:{this.stateBeforeTagName(n);break}case 17:{this.stateAfterAttrName(n);break}case 20:{this.stateInAttrValueSingleQuotes(n);break}case 18:{this.stateBeforeAttrValue(n);break}case 8:{this.stateBeforeClosingTagName(n);break}case 10:{this.stateAfterClosingTagName(n);break}case 29:{this.stateBeforeSpecialS(n);break}case 30:{this.stateBeforeSpecialT(n);break}case 21:{this.stateInAttrValueNoQuotes(n);break}case 7:{this.stateInSelfClosingTag(n);break}case 23:{this.stateInDeclaration(n);break}case 22:{this.stateBeforeDeclaration(n);break}case 25:{this.stateBeforeComment(n);break}case 24:{this.stateInProcessingInstruction(n);break}case 33:{this.stateInEntity();break}}this.index++}this.cleanup(),this.finish()}cleanup(){this.sectionStart!==this.index&&(this.state===1||this.state===32&&this.sequenceIndex===0?(this.cbs.ontext(this.sectionStart,this.index),this.sectionStart=this.index):(this.state===19||this.state===20||this.state===21)&&(this.cbs.onattribdata(this.sectionStart,this.index),this.sectionStart=this.index))}finish(){this.handleTrailingData(),this.cbs.onend()}handleTrailingData(){let t=this.buffer.length;this.sectionStart>=t||(this.state===28?this.currentSequence===Je.CdataEnd?this.cbs.oncdata(this.sectionStart,t):this.cbs.oncomment(this.sectionStart,t):this.state===6||this.state===11||this.state===18||this.state===17||this.state===12||this.state===13||this.state===14||this.state===15||this.state===16||this.state===20||this.state===19||this.state===21||this.state===9||this.cbs.ontext(this.sectionStart,t))}emitCodePoint(t,n){}};function Nd(e,{compatConfig:t}){let n=t&&t[e];return e==="MODE"?n||3:n}function po(e,t){let n=Nd("MODE",t),o=Nd(e,t);return n===3?o===!0:o!==!1}function Ko(e,t,n,...o){return po(e,t)}function Cc(e){throw e}function Wd(e){}function _e(e,t,n,o){let r=`https://vuejs.org/error-reference/#compiler-${e}`,s=new SyntaxError(String(r));return s.code=e,s.loc=t,s}var Qe=e=>e.type===4&&e.isStatic;function Kd(e){switch(e){case"Teleport":case"teleport":return zr;case"Suspense":case"suspense":return pc;case"KeepAlive":case"keep-alive":return Hi;case"BaseTransition":case"base-transition":return Md}}var I_=/^$|^\d|[^\$\w\xA0-\uFFFF]/,Ac=e=>!I_.test(e),Xd=/[A-Za-z_$\xA0-\uFFFF]/,k_=/[\.\?\w$\xA0-\uFFFF]/,R_=/\s+[.[]\s*|\s*[.[]\s+/g,zd=e=>e.type===4?e.content:e.loc.source,V_=e=>{let t=zd(e).trim().replace(R_,a=>a.trim()),n=0,o=[],r=0,s=0,i=null;for(let a=0;a<t.length;a++){let l=t.charAt(a);switch(n){case 0:if(l==="[")o.push(n),n=1,r++;else if(l==="(")o.push(n),n=2,s++;else if(!(a===0?Xd:k_).test(l))return!1;break;case 1:l==="'"||l==='"'||l==="`"?(o.push(n),n=3,i=l):l==="["?r++:l==="]"&&(--r||(n=o.pop()));break;case 2:if(l==="'"||l==='"'||l==="`")o.push(n),n=3,i=l;else if(l==="(")s++;else if(l===")"){if(a===t.length-1)return!1;--s||(n=o.pop())}break;case 3:l===i&&(n=o.pop(),i=null);break}}return!r&&!s};var Gd=V_,P_=/^\s*(?:async\s*)?(?:\([^)]*?\)|[\w$_]+)\s*(?::[^=]+)?=>|^\s*(?:async\s+)?function(?:\s+[\w$]+)?\s*\(/,M_=e=>P_.test(zd(e));var L_=M_;function ct(e,t,n=!1){for(let o=0;o<e.props.length;o++){let r=e.props[o];if(r.type===7&&(n||r.exp)&&(z(t)?r.name===t:t.test(r.name)))return r}}function ns(e,t,n=!1,o=!1){for(let r=0;r<e.props.length;r++){let s=e.props[r];if(s.type===6){if(n)continue;if(s.name===t&&(s.value||o))return s}else if(s.name==="bind"&&(s.exp||o)&&Fn(s.arg,t))return s}}function Fn(e,t){return!!(e&&Qe(e)&&e.content===t)}function qd(e){return e.props.some(t=>t.type===7&&t.name==="bind"&&(!t.arg||t.arg.type!==4||!t.arg.isStatic))}function tc(e){return e.type===5||e.type===2}function Sd(e){return e.type===7&&e.name==="pre"}function $_(e){return e.type===7&&e.name==="slot"}function Xi(e){return e.type===1&&e.tagType===3}function zi(e){return e.type===1&&e.tagType===2}var F_=new Set([qr,ts]);function Dc(e,t=[]){if(e&&!z(e)&&e.type===14){let n=e.callee;if(!z(n)&&F_.has(n))return Dc(e.arguments[0],t.concat(e))}return[e,t]}function Gi(e,t,n){if(e.type!==13&&U_(e,t))return;let o,r=e.type===13?e.props:e.arguments[2],s=[],i;if(r&&!z(r)&&r.type===14){let a=Dc(r);r=a[0],s=a[1],i=s[s.length-1]}if(r==null||z(r))o=Vt([t]);else if(r.type===14){let a=r.arguments[0];!z(a)&&a.type===15?ac(t,a)||a.properties.unshift(t):r.callee===xc?o=Me(n.helper(ji),[Vt([t]),r]):r.arguments.unshift(Vt([t])),!o&&(o=r)}else r.type===15?(ac(t,r)||r.properties.unshift(t),o=r):(o=Me(n.helper(ji),[Vt([t]),r]),i&&i.callee===ts&&(i=s[s.length-2]));e.type===13?i?i.arguments[0]=o:e.props=o:i?i.arguments[0]=o:e.arguments[2]=o}function U_(e,t){var n,o,r;if(t.key.type!==4||t.key.content!=="key")return!1;let s=e.arguments[2];if(s&&!z(s)){let[i]=Dc(s);if(i&&!z(i)&&i.type===15&&ac(t,i))return!0}return(n=e.arguments)[2]||(n[2]="{}"),(o=e.arguments)[3]||(o[3]="undefined"),(r=e.arguments)[4]||(r[4]="undefined"),e.arguments[5]=t.value,!0}function ac(e,t){let n=!1;if(e.key.type===4){let o=e.key.content;n=t.properties.some(r=>r.key.type===4&&r.key.content===o)}return n}function Yr(e,t){return`_${t}_${e.replace(/[^\w]/g,(n,o)=>n==="-"?"_":e.charCodeAt(o).toString())}`}function B_(e){return e.type===14&&e.callee===wc?e.arguments[1].returns:e}var H_=/([\s\S]*?)\s+(?:in|of)\s+(\S[\s\S]*)/;function Jd(e){for(let t=0;t<e.length;t++)if(!St(e.charCodeAt(t)))return!1;return!0}function Ic(e){return e.type===2&&Jd(e.content)||e.type===12&&Ic(e.content)}function Ji(e){return e.type===3||Ic(e)}var Yd={parseMode:"base",ns:0,delimiters:["{{","}}"],getNamespace:()=>0,isVoidTag:On,isPreTag:On,isIgnoreNewlineTag:On,isCustomElement:On,onError:Cc,onWarn:Wd,comments:!1,prefixIdentifiers:!1},ue=Yd,Qr=null,Nn="",Ye=null,oe=null,lt="",bn=-1,co=-1,kc=0,$n=!1,lc=null,be=[],Te=new ic(be,{onerr:yn,ontext(e,t){Mi(Xe(e,t),e,t)},ontextentity(e,t,n){Mi(e,t,n)},oninterpolation(e,t){if($n)return Mi(Xe(e,t),e,t);let n=e+Te.delimiterOpen.length,o=t-Te.delimiterClose.length;for(;St(Nn.charCodeAt(n));)n++;for(;St(Nn.charCodeAt(o-1));)o--;let r=Xe(n,o);r.includes("&")&&(r=ue.decodeEntities(r,!1)),cc({type:5,content:Fi(r,!1,Pe(n,o)),loc:Pe(e,t)})},onopentagname(e,t){let n=Xe(e,t);Ye={type:1,tag:n,ns:ue.getNamespace(n,be[0],ue.ns),tagType:0,props:[],children:[],loc:Pe(e-1,t),codegenNode:void 0}},onopentagend(e){Td(e)},onclosetag(e,t){let n=Xe(e,t);if(!ue.isVoidTag(n)){let o=!1;for(let r=0;r<be.length;r++)if(be[r].tag.toLowerCase()===n.toLowerCase()){o=!0,r>0&&yn(24,be[0].loc.start.offset);for(let i=0;i<=r;i++){let a=be.shift();$i(a,t,i<r)}break}o||yn(23,Qd(e,60))}},onselfclosingtag(e){let t=Ye.tag;Ye.isSelfClosing=!0,Td(e),be[0]&&be[0].tag===t&&$i(be.shift(),e)},onattribname(e,t){oe={type:6,name:Xe(e,t),nameLoc:Pe(e,t),value:void 0,loc:Pe(e)}},ondirname(e,t){let n=Xe(e,t),o=n==="."||n===":"?"bind":n==="@"?"on":n==="#"?"slot":n.slice(2);if(!$n&&o===""&&yn(26,e),$n||o==="")oe={type:6,name:n,nameLoc:Pe(e,t),value:void 0,loc:Pe(e)};else if(oe={type:7,name:o,rawName:n,exp:void 0,arg:void 0,modifiers:n==="."?[Y("prop")]:[],loc:Pe(e)},o==="pre"){$n=Te.inVPre=!0,lc=Ye;let r=Ye.props;for(let s=0;s<r.length;s++)r[s].type===7&&(r[s]=Q_(r[s]))}},ondirarg(e,t){if(e===t)return;let n=Xe(e,t);if($n&&!Sd(oe))oe.name+=n,fo(oe.nameLoc,t);else{let o=n[0]!=="[";oe.arg=Fi(o?n:n.slice(1,-1),o,Pe(e,t),o?3:0)}},ondirmodifier(e,t){let n=Xe(e,t);if($n&&!Sd(oe))oe.name+="."+n,fo(oe.nameLoc,t);else if(oe.name==="slot"){let o=oe.arg;o&&(o.content+="."+n,fo(o.loc,t))}else{let o=Y(n,!0,Pe(e,t));oe.modifiers.push(o)}},onattribdata(e,t){lt+=Xe(e,t),bn<0&&(bn=e),co=t},onattribentity(e,t,n){lt+=e,bn<0&&(bn=t),co=n},onattribnameend(e){let t=oe.loc.start.offset,n=Xe(t,e);oe.type===7&&(oe.rawName=n),Ye.props.some(o=>(o.type===7?o.rawName:o.name)===n)&&yn(2,t)},onattribend(e,t){if(Ye&&oe){if(fo(oe.loc,t),e!==0)if(lt.includes("&")&&(lt=ue.decodeEntities(lt,!0)),oe.type===6)oe.name==="class"&&(lt=eh(lt).trim()),e===1&&!lt&&yn(13,t),oe.value={type:2,content:lt,loc:e===1?Pe(bn,co):Pe(bn-1,co+1)},Te.inSFCRoot&&Ye.tag==="template"&&oe.name==="lang"&&lt&&lt!=="html"&&Te.enterRCDATA(Ki("</template"),0);else{let n=0;oe.exp=Fi(lt,!1,Pe(bn,co),0,n),oe.name==="for"&&(oe.forParseResult=W_(oe.exp));let o=-1;oe.name==="bind"&&(o=oe.modifiers.findIndex(r=>r.content==="sync"))>-1&&Ko("COMPILER_V_BIND_SYNC",ue,oe.loc,oe.arg.loc.source)&&(oe.name="model",oe.modifiers.splice(o,1))}(oe.type!==7||oe.name!=="pre")&&Ye.props.push(oe)}lt="",bn=co=-1},oncomment(e,t){ue.comments&&cc({type:3,content:Xe(e,t),loc:Pe(e-4,t+3)})},onend(){let e=Nn.length;for(let t=0;t<be.length;t++)$i(be[t],e-1),yn(24,be[t].loc.start.offset)},oncdata(e,t){(be[0]?be[0].ns:ue.ns)!==0?Mi(Xe(e,t),e,t):yn(1,e-9)},onprocessinginstruction(e){(be[0]?be[0].ns:ue.ns)===0&&yn(21,e-1)}}),xd=/,([^,\}\]]*)(?:,([^,\}\]]*))?$/,j_=/^\(|\)$/g;function W_(e){let t=e.loc,n=e.content,o=n.match(H_);if(!o)return;let[,r,s]=o,i=(c,d,p=!1)=>{let v=t.start.offset+d,m=v+c.length;return Fi(c,!1,Pe(v,m),0,p?1:0)},a={source:i(s.trim(),n.indexOf(s,r.length)),value:void 0,key:void 0,index:void 0,finalized:!1},l=r.trim().replace(j_,"").trim(),f=r.indexOf(l),u=l.match(xd);if(u){l=l.replace(xd,"").trim();let c=u[1].trim(),d;if(c&&(d=n.indexOf(c,f+l.length),a.key=i(c,d,!0)),u[2]){let p=u[2].trim();p&&(a.index=i(p,n.indexOf(p,a.key?d+c.length:f+l.length),!0))}}return l&&(a.value=i(l,f,!0)),a}function Xe(e,t){return Nn.slice(e,t)}function Td(e){Te.inSFCRoot&&(Ye.innerLoc=Pe(e+1,e+1)),cc(Ye);let{tag:t,ns:n}=Ye;n===0&&ue.isPreTag(t)&&kc++,ue.isVoidTag(t)?$i(Ye,e):(be.unshift(Ye),(n===1||n===2)&&(Te.inXML=!0)),Ye=null}function Mi(e,t,n){{let s=be[0]&&be[0].tag;s!=="script"&&s!=="style"&&e.includes("&")&&(e=ue.decodeEntities(e,!1))}let o=be[0]||Qr,r=o.children[o.children.length-1];r&&r.type===2?(r.content+=e,fo(r.loc,n)):o.children.push({type:2,content:e,loc:Pe(t,n)})}function $i(e,t,n=!1){n?fo(e.loc,Qd(t,60)):fo(e.loc,K_(t,62)+1),Te.inSFCRoot&&(e.children.length?e.innerLoc.end=J({},e.children[e.children.length-1].loc.end):e.innerLoc.end=J({},e.innerLoc.start),e.innerLoc.source=Xe(e.innerLoc.start.offset,e.innerLoc.end.offset));let{tag:o,ns:r,children:s}=e;if($n||(o==="slot"?e.tagType=2:wd(e)?e.tagType=3:z_(e)&&(e.tagType=1)),Te.inRCDATA||(e.children=Zd(s)),r===0&&ue.isIgnoreNewlineTag(o)){let i=s[0];i&&i.type===2&&(i.content=i.content.replace(/^\r?\n/,""))}r===0&&ue.isPreTag(o)&&kc--,lc===e&&($n=Te.inVPre=!1,lc=null),Te.inXML&&(be[0]?be[0].ns:ue.ns)===0&&(Te.inXML=!1);{let i=e.props;if(!Te.inSFCRoot&&po("COMPILER_NATIVE_TEMPLATE",ue)&&e.tag==="template"&&!wd(e)){let l=be[0]||Qr,f=l.children.indexOf(e);l.children.splice(f,1,...e.children)}let a=i.find(l=>l.type===6&&l.name==="inline-template");a&&Ko("COMPILER_INLINE_TEMPLATE",ue,a.loc)&&e.children.length&&(a.value={type:2,content:Xe(e.children[0].loc.start.offset,e.children[e.children.length-1].loc.end.offset),loc:a.loc})}}function K_(e,t){let n=e;for(;Nn.charCodeAt(n)!==t&&n<Nn.length-1;)n++;return n}function Qd(e,t){let n=e;for(;Nn.charCodeAt(n)!==t&&n>=0;)n--;return n}var X_=new Set(["if","else","else-if","for","slot"]);function wd({tag:e,props:t}){if(e==="template"){for(let n=0;n<t.length;n++)if(t[n].type===7&&X_.has(t[n].name))return!0}return!1}function z_({tag:e,props:t}){if(ue.isCustomElement(e))return!1;if(e==="component"||G_(e.charCodeAt(0))||Kd(e)||ue.isBuiltInComponent&&ue.isBuiltInComponent(e)||ue.isNativeTag&&!ue.isNativeTag(e))return!0;for(let n=0;n<t.length;n++){let o=t[n];if(o.type===6){if(o.name==="is"&&o.value){if(o.value.content.startsWith("vue:"))return!0;if(Ko("COMPILER_IS_ON_ELEMENT",ue,o.loc))return!0}}else if(o.name==="bind"&&Fn(o.arg,"is")&&Ko("COMPILER_IS_ON_ELEMENT",ue,o.loc))return!0}return!1}function G_(e){return e>64&&e<91}var q_=/\r\n/g;function Zd(e){let t=ue.whitespace!=="preserve",n=!1;for(let o=0;o<e.length;o++){let r=e[o];if(r.type===2)if(kc)r.content=r.content.replace(q_,`
`);else if(Jd(r.content)){let s=e[o-1]&&e[o-1].type,i=e[o+1]&&e[o+1].type;!s||!i||t&&(s===3&&(i===3||i===1)||s===1&&(i===3||i===1&&J_(r.content)))?(n=!0,e[o]=null):r.content=" "}else t&&(r.content=eh(r.content))}return n?e.filter(Boolean):e}function J_(e){for(let t=0;t<e.length;t++){let n=e.charCodeAt(t);if(n===10||n===13)return!0}return!1}function eh(e){let t="",n=!1;for(let o=0;o<e.length;o++)St(e.charCodeAt(o))?n||(t+=" ",n=!0):(t+=e[o],n=!1);return t}function cc(e){(be[0]||Qr).children.push(e)}function Pe(e,t){return{start:Te.getPos(e),end:t==null?t:Te.getPos(t),source:t==null?t:Xe(e,t)}}function Y_(e){return{start:J({},e.start),end:J({},e.end),source:e.source}}function fo(e,t){e.end=Te.getPos(t),e.source=Xe(e.start.offset,t)}function Q_(e){let t={type:6,name:e.rawName,nameLoc:Pe(e.loc.start.offset,e.loc.start.offset+e.rawName.length),value:void 0,loc:e.loc};if(e.exp){let n=e.exp.loc;n.end.offset<e.loc.end.offset&&(n.start.offset--,n.start.column--,n.end.offset++,n.end.column++),t.value={type:2,content:e.exp.content,loc:n}}return t}function Fi(e,t=!1,n,o=0,r=0){return Y(e,t,n,o)}function yn(e,t,n){ue.onError(_e(e,Pe(t,t),void 0,n))}function Z_(){Te.reset(),Ye=null,oe=null,lt="",bn=-1,co=-1,be.length=0}function th(e,t){if(Z_(),Nn=e,ue=J({},Yd),t){let r;for(r in t)t[r]!=null&&(ue[r]=t[r])}Te.mode=ue.parseMode==="html"?1:ue.parseMode==="sfc"?2:0,Te.inXML=ue.ns===1||ue.ns===2;let n=t&&t.delimiters;n&&(Te.delimiterOpen=Ki(n[0]),Te.delimiterClose=Ki(n[1]));let o=Qr=C_([],e);return Te.parse(Nn),o.loc=Pe(0,e.length),o.children=Zd(o.children),Qr=null,o}function ey(e,t){Ui(e,void 0,t,!!nh(e))}function nh(e){let t=e.children.filter(n=>n.type!==3);return t.length===1&&t[0].type===1&&!zi(t[0])?t[0]:null}function Ui(e,t,n,o=!1,r=!1){let{children:s}=e,i=[];for(let u=0;u<s.length;u++){let c=s[u];if(c.type===1&&c.tagType===0){let d=o?0:ft(c,n);if(d>0){if(d>=2){c.codegenNode.patchFlag=-1,i.push(c);continue}}else{let p=c.codegenNode;if(p.type===13){let v=p.patchFlag;if((v===void 0||v===512||v===1)&&rh(c,n)>=2){let m=sh(c);m&&(p.props=n.hoist(m))}p.dynamicProps&&(p.dynamicProps=n.hoist(p.dynamicProps))}}}else if(c.type===12&&(o?0:ft(c,n))>=2){c.codegenNode.type===14&&c.codegenNode.arguments.length>0&&c.codegenNode.arguments.push("-1"),i.push(c);continue}if(c.type===1){let d=c.tagType===1;d&&n.scopes.vSlot++,Ui(c,e,n,!1,r),d&&n.scopes.vSlot--}else if(c.type===11)Ui(c,e,n,c.children.length===1,!0);else if(c.type===9)for(let d=0;d<c.branches.length;d++)Ui(c.branches[d],e,n,c.branches[d].children.length===1,r)}let a=!1;if(i.length===s.length&&e.type===1){if(e.tagType===0&&e.codegenNode&&e.codegenNode.type===13&&H(e.codegenNode.children))e.codegenNode.children=l(uo(e.codegenNode.children)),a=!0;else if(e.tagType===1&&e.codegenNode&&e.codegenNode.type===13&&e.codegenNode.children&&!H(e.codegenNode.children)&&e.codegenNode.children.type===15){let u=f(e.codegenNode,"default");u&&(u.returns=l(uo(u.returns)),a=!0)}else if(e.tagType===3&&t&&t.type===1&&t.tagType===1&&t.codegenNode&&t.codegenNode.type===13&&t.codegenNode.children&&!H(t.codegenNode.children)&&t.codegenNode.children.type===15){let u=ct(e,"slot",!0),c=u&&u.arg&&f(t.codegenNode,u.arg);c&&(c.returns=l(uo(c.returns)),a=!0)}}if(!a)for(let u of i)u.codegenNode=n.cache(u.codegenNode);function l(u){let c=n.cache(u);return c.needArraySpread=!0,c}function f(u,c){if(u.children&&!H(u.children)&&u.children.type===15){let d=u.children.properties.find(p=>p.key===c||p.key.content===c);return d&&d.value}}i.length&&n.transformHoist&&n.transformHoist(s,n,e)}function ft(e,t){let{constantCache:n}=t;switch(e.type){case 1:if(e.tagType!==0)return 0;let o=n.get(e);if(o!==void 0)return o;let r=e.codegenNode;if(r.type!==13||r.isBlock&&e.tag!=="svg"&&e.tag!=="foreignObject"&&e.tag!=="math")return 0;if(r.patchFlag===void 0){let i=3,a=rh(e,t);if(a===0)return n.set(e,0),0;a<i&&(i=a);for(let l=0;l<e.children.length;l++){let f=ft(e.children[l],t);if(f===0)return n.set(e,0),0;f<i&&(i=f)}if(i>1)for(let l=0;l<e.props.length;l++){let f=e.props[l];if(f.type===7&&f.name==="bind"&&f.exp){let u=ft(f.exp,t);if(u===0)return n.set(e,0),0;u<i&&(i=u)}}if(r.isBlock){for(let l=0;l<e.props.length;l++)if(e.props[l].type===7)return n.set(e,0),0;t.removeHelper(ho),t.removeHelper(Wo(t.inSSR,r.isComponent)),r.isBlock=!1,t.helper(jo(t.inSSR,r.isComponent))}return n.set(e,i),i}else return n.set(e,0),0;case 2:case 3:return 3;case 9:case 11:case 10:return 0;case 5:case 12:return ft(e.content,t);case 4:return e.constType;case 8:let s=3;for(let i=0;i<e.children.length;i++){let a=e.children[i];if(z(a)||De(a))continue;let l=ft(a,t);if(l===0)return 0;l<s&&(s=l)}return s;case 20:return 2;default:return 0}}var ty=new Set([Nc,Sc,qr,ts]);function oh(e,t){if(e.type===14&&!z(e.callee)&&ty.has(e.callee)){let n=e.arguments[0];if(n.type===4)return ft(n,t);if(n.type===14)return oh(n,t)}return 0}function rh(e,t){let n=3,o=sh(e);if(o&&o.type===15){let{properties:r}=o;for(let s=0;s<r.length;s++){let{key:i,value:a}=r[s],l=ft(i,t);if(l===0)return l;l<n&&(n=l);let f;if(a.type===4?f=ft(a,t):a.type===14?f=oh(a,t):f=0,f===0)return f;f<n&&(n=f)}}return n}function sh(e){let t=e.codegenNode;if(t.type===13)return t.props}function ny(e,{filename:t="",prefixIdentifiers:n=!1,hoistStatic:o=!1,hmr:r=!1,cacheHandlers:s=!1,nodeTransforms:i=[],directiveTransforms:a={},transformHoist:l=null,isBuiltInComponent:f=Ie,isCustomElement:u=Ie,expressionPlugins:c=[],scopeId:d=null,slotted:p=!0,ssr:v=!1,inSSR:m=!1,ssrCssVars:N="",bindingMetadata:w=te,inline:b=!1,isTS:E=!1,onError:y=Cc,onWarn:g=Wd,compatConfig:x}){let C=t.replace(/\?.*$/,"").match(/([^/\\]+)\.\w+$/),S={filename:t,selfName:C&&Ct(ce(C[1])),prefixIdentifiers:n,hoistStatic:o,hmr:r,cacheHandlers:s,nodeTransforms:i,directiveTransforms:a,transformHoist:l,isBuiltInComponent:f,isCustomElement:u,expressionPlugins:c,scopeId:d,slotted:p,ssr:v,inSSR:m,ssrCssVars:N,bindingMetadata:w,inline:b,isTS:E,onError:y,onWarn:g,compatConfig:x,root:e,helpers:new Map,components:new Set,directives:new Set,hoists:[],imports:[],cached:[],constantCache:new WeakMap,vForMemoKeyedNodes:new WeakSet,temps:0,identifiers:Object.create(null),scopes:{vFor:0,vSlot:0,vPre:0,vOnce:0},parent:null,grandParent:null,currentNode:e,childIndex:0,inVOnce:!1,helper(T){let I=S.helpers.get(T)||0;return S.helpers.set(T,I+1),T},removeHelper(T){let I=S.helpers.get(T);if(I){let P=I-1;P?S.helpers.set(T,P):S.helpers.delete(T)}},helperString(T){return`_${Bo[S.helper(T)]}`},replaceNode(T){S.parent.children[S.childIndex]=S.currentNode=T},removeNode(T){let I=S.parent.children,P=T?I.indexOf(T):S.currentNode?S.childIndex:-1;!T||T===S.currentNode?(S.currentNode=null,S.onNodeRemoved()):S.childIndex>P&&(S.childIndex--,S.onNodeRemoved()),S.parent.children.splice(P,1)},onNodeRemoved:Ie,addIdentifiers(T){},removeIdentifiers(T){},hoist(T){z(T)&&(T=Y(T)),S.hoists.push(T);let I=Y(`_hoisted_${S.hoists.length}`,!1,T.loc,2);return I.hoisted=T,I},cache(T,I=!1,P=!1){let A=A_(S.cached.length,T,I,P);return S.cached.push(A),A}};return S.filters=new Set,S}function oy(e,t){let n=ny(e,t);Yi(e,n),t.hoistStatic&&ey(e,n),t.ssr||ry(e,n),e.helpers=new Set([...n.helpers.keys()]),e.components=[...n.components],e.directives=[...n.directives],e.imports=n.imports,e.hoists=n.hoists,e.temps=n.temps,e.cached=n.cached,e.transformed=!0,e.filters=[...n.filters]}function ry(e,t){let{helper:n}=t,{children:o}=e;if(o.length===1){let r=nh(e);if(r&&r.codegenNode){let s=r.codegenNode;s.type===13&&Oc(s,t),e.codegenNode=s}else e.codegenNode=o[0]}else if(o.length>1){let r=64;e.codegenNode=Jr(t,n(Gr),void 0,e.children,r,void 0,void 0,!0,void 0,!1)}}function sy(e,t){let n=0,o=()=>{n--};for(;n<e.children.length;n++){let r=e.children[n];z(r)||(t.grandParent=t.parent,t.parent=e,t.childIndex=n,t.onNodeRemoved=o,Yi(r,t))}}function Yi(e,t){t.currentNode=e;let{nodeTransforms:n}=t,o=[];for(let s=0;s<n.length;s++){let i=n[s](e,t);if(i&&(H(i)?o.push(...i):o.push(i)),t.currentNode)e=t.currentNode;else return}switch(e.type){case 3:t.ssr||t.helper(Zr);break;case 5:t.ssr||t.helper(es);break;case 9:for(let s=0;s<e.branches.length;s++)Yi(e.branches[s],t);break;case 10:case 11:case 1:case 0:sy(e,t);break}t.currentNode=e;let r=o.length;for(;r--;)o[r]()}function ih(e,t){let n=z(e)?o=>o===e:o=>e.test(o);return(o,r)=>{if(o.type===1){let{props:s}=o;if(o.tagType===3&&s.some($_))return;let i=[];for(let a=0;a<s.length;a++){let l=s[a];if(l.type===7&&n(l.name)){s.splice(a,1),a--;let f=t(o,l,r);f&&i.push(f)}}return i}}}var Qi="/*@__PURE__*/",ah=e=>`${Bo[e]}: _${Bo[e]}`;function iy(e,{mode:t="function",prefixIdentifiers:n=t==="module",sourceMap:o=!1,filename:r="template.vue.html",scopeId:s=null,optimizeImports:i=!1,runtimeGlobalName:a="Vue",runtimeModuleName:l="vue",ssrRuntimeModuleName:f="vue/server-renderer",ssr:u=!1,isTS:c=!1,inSSR:d=!1}){let p={mode:t,prefixIdentifiers:n,sourceMap:o,filename:r,scopeId:s,optimizeImports:i,runtimeGlobalName:a,runtimeModuleName:l,ssrRuntimeModuleName:f,ssr:u,isTS:c,inSSR:d,source:e.source,code:"",column:1,line:1,offset:0,indentLevel:0,pure:!1,map:void 0,helper(m){return`_${Bo[m]}`},push(m,N=-2,w){p.code+=m},indent(){v(++p.indentLevel)},deindent(m=!1){m?--p.indentLevel:v(--p.indentLevel)},newline(){v(p.indentLevel)}};function v(m){p.push(`
`+"  ".repeat(m),0)}return p}function ay(e,t={}){let n=iy(e,t);t.onContextCreated&&t.onContextCreated(n);let{mode:o,push:r,prefixIdentifiers:s,indent:i,deindent:a,newline:l,scopeId:f,ssr:u}=n,c=Array.from(e.helpers),d=c.length>0,p=!s&&o!=="module";ly(e,n);let m=u?"ssrRender":"render",w=(u?["_ctx","_push","_parent","_attrs"]:["_ctx","_cache"]).join(", ");if(r(`function ${m}(${w}) {`),i(),p&&(r("with (_ctx) {"),i(),d&&(r(`const { ${c.map(ah).join(", ")} } = _Vue
`,-1),l())),e.components.length&&(nc(e.components,"component",n),(e.directives.length||e.temps>0)&&l()),e.directives.length&&(nc(e.directives,"directive",n),e.temps>0&&l()),e.filters&&e.filters.length&&(l(),nc(e.filters,"filter",n),l()),e.temps>0){r("let ");for(let b=0;b<e.temps;b++)r(`${b>0?", ":""}_temp${b}`)}return(e.components.length||e.directives.length||e.temps)&&(r(`
`,0),l()),u||r("return "),e.codegenNode?Ze(e.codegenNode,n):r("null"),p&&(a(),r("}")),a(),r("}"),{ast:e,code:n.code,preamble:"",map:n.map?n.map.toJSON():void 0}}function ly(e,t){let{ssr:n,prefixIdentifiers:o,push:r,newline:s,runtimeModuleName:i,runtimeGlobalName:a,ssrRuntimeModuleName:l}=t,f=a,u=Array.from(e.helpers);if(u.length>0&&(r(`const _Vue = ${f}
`,-1),e.hoists.length)){let c=[dc,hc,Zr,mc,Fd].filter(d=>u.includes(d)).map(ah).join(", ");r(`const { ${c} } = _Vue
`,-1)}cy(e.hoists,t),s(),r("return ")}function nc(e,t,{helper:n,push:o,newline:r,isTS:s}){let i=n(t==="filter"?_c:t==="component"?gc:vc);for(let a=0;a<e.length;a++){let l=e[a],f=l.endsWith("__self");f&&(l=l.slice(0,-6)),o(`const ${Yr(l,t)} = ${i}(${JSON.stringify(l)}${f?", true":""})${s?"!":""}`),a<e.length-1&&r()}}function cy(e,t){if(!e.length)return;t.pure=!0;let{push:n,newline:o}=t;o();for(let r=0;r<e.length;r++){let s=e[r];s&&(n(`const _hoisted_${r+1} = `),Ze(s,t),o())}t.pure=!1}function Rc(e,t){let n=e.length>3||!1;t.push("["),n&&t.indent(),os(e,t,n),n&&t.deindent(),t.push("]")}function os(e,t,n=!1,o=!0){let{push:r,newline:s}=t;for(let i=0;i<e.length;i++){let a=e[i];z(a)?r(a,-3):H(a)?Rc(a,t):Ze(a,t),i<e.length-1&&(n?(o&&r(","),s()):o&&r(", "))}}function Ze(e,t){if(z(e)){t.push(e,-3);return}if(De(e)){t.push(t.helper(e));return}switch(e.type){case 1:case 9:case 11:Ze(e.codegenNode,t);break;case 2:fy(e,t);break;case 4:lh(e,t);break;case 5:uy(e,t);break;case 12:Ze(e.codegenNode,t);break;case 8:ch(e,t);break;case 3:dy(e,t);break;case 13:hy(e,t);break;case 14:gy(e,t);break;case 15:Ey(e,t);break;case 17:vy(e,t);break;case 18:_y(e,t);break;case 19:yy(e,t);break;case 20:by(e,t);break;case 21:os(e.body,t,!0,!1);break;case 22:break;case 23:break;case 24:break;case 25:break;case 26:break;case 10:break;default:}}function fy(e,t){t.push(JSON.stringify(e.content),-3,e)}function lh(e,t){let{content:n,isStatic:o}=e;t.push(o?JSON.stringify(n):n,-3,e)}function uy(e,t){let{push:n,helper:o,pure:r}=t;r&&n(Qi),n(`${o(es)}(`),Ze(e.content,t),n(")")}function ch(e,t){for(let n=0;n<e.children.length;n++){let o=e.children[n];z(o)?t.push(o,-3):Ze(o,t)}}function py(e,t){let{push:n}=t;if(e.type===8)n("["),ch(e,t),n("]");else if(e.isStatic){let o=Ac(e.content)?e.content:JSON.stringify(e.content);n(o,-2,e)}else n(`[${e.content}]`,-3,e)}function dy(e,t){let{push:n,helper:o,pure:r}=t;r&&n(Qi),n(`${o(Zr)}(${JSON.stringify(e.content)})`,-3,e)}function hy(e,t){let{push:n,helper:o,pure:r}=t,{tag:s,props:i,children:a,patchFlag:l,dynamicProps:f,directives:u,isBlock:c,disableTracking:d,isComponent:p}=e,v;l&&(v=String(l)),u&&n(o(yc)+"("),c&&n(`(${o(ho)}(${d?"true":""}), `),r&&n(Qi);let m=c?Wo(t.inSSR,p):jo(t.inSSR,p);n(o(m)+"(",-2,e),os(my([s,i,a,v,f]),t),n(")"),c&&n(")"),u&&(n(", "),Ze(u,t),n(")"))}function my(e){let t=e.length;for(;t--&&e[t]==null;);return e.slice(0,t+1).map(n=>n||"null")}function gy(e,t){let{push:n,helper:o,pure:r}=t,s=z(e.callee)?e.callee:o(e.callee);r&&n(Qi),n(s+"(",-2,e),os(e.arguments,t),n(")")}function Ey(e,t){let{push:n,indent:o,deindent:r,newline:s}=t,{properties:i}=e;if(!i.length){n("{}",-2,e);return}let a=i.length>1||!1;n(a?"{":"{ "),a&&o();for(let l=0;l<i.length;l++){let{key:f,value:u}=i[l];py(f,t),n(": "),Ze(u,t),l<i.length-1&&(n(","),s())}a&&r(),n(a?"}":" }")}function vy(e,t){Rc(e.elements,t)}function _y(e,t){let{push:n,indent:o,deindent:r}=t,{params:s,returns:i,body:a,newline:l,isSlot:f}=e;f&&n(`_${Bo[Tc]}(`),n("(",-2,e),H(s)?os(s,t):s&&Ze(s,t),n(") => "),(l||a)&&(n("{"),o()),i?(l&&n("return "),H(i)?Rc(i,t):Ze(i,t)):a&&Ze(a,t),(l||a)&&(r(),n("}")),f&&(e.isNonScopedSlot&&n(", undefined, true"),n(")"))}function yy(e,t){let{test:n,consequent:o,alternate:r,newline:s}=e,{push:i,indent:a,deindent:l,newline:f}=t;if(n.type===4){let c=!Ac(n.content);c&&i("("),lh(n,t),c&&i(")")}else i("("),Ze(n,t),i(")");s&&a(),t.indentLevel++,s||i(" "),i("? "),Ze(o,t),t.indentLevel--,s&&f(),s||i(" "),i(": ");let u=r.type===19;u||t.indentLevel++,Ze(r,t),u||t.indentLevel--,s&&l(!0)}function by(e,t){let{push:n,helper:o,indent:r,deindent:s,newline:i}=t,{needPauseTracking:a,needArraySpread:l}=e;l&&n("[...("),n(`_cache[${e.index}] || (`),a&&(r(),n(`${o(Wi)}(-1`),e.inVOnce&&n(", true"),n("),"),i(),n("(")),n(`_cache[${e.index}] = `),Ze(e.value,t),a&&(n(`).cacheIndex = ${e.index},`),i(),n(`${o(Wi)}(1),`),i(),n(`_cache[${e.index}]`),s()),n(")"),l&&n(")]")}var GN=new RegExp("\\b"+"arguments,await,break,case,catch,class,const,continue,debugger,default,delete,do,else,export,extends,finally,for,function,if,import,let,new,return,super,switch,throw,try,var,void,while,with,yield".split(",").join("\\b|\\b")+"\\b");var Ny=ih(/^(?:if|else|else-if)$/,(e,t,n)=>Sy(e,t,n,(o,r,s)=>{let i=n.parent.children,a=i.indexOf(o),l=0;for(;a-->=0;){let f=i[a];f&&f.type===9&&(l+=f.branches.length)}return()=>{if(s)o.codegenNode=Cd(r,l,n);else{let f=xy(o.codegenNode);f.alternate=Cd(r,l+o.branches.length-1,n)}}}));function Sy(e,t,n,o){if(t.name!=="else"&&(!t.exp||!t.exp.content.trim())){let r=t.exp?t.exp.loc:e.loc;n.onError(_e(28,t.loc)),t.exp=Y("true",!1,r)}if(t.name==="if"){let r=Od(e,t),s={type:9,loc:Y_(e.loc),branches:[r]};if(n.replaceNode(s),o)return o(s,r,!0)}else{let r=n.parent.children,s=[],i=r.indexOf(e);for(;i-->=-1;){let a=r[i];if(a&&Ji(a)){n.removeNode(a);continue}if(a&&a.type===9){(t.name==="else-if"||t.name==="else")&&a.branches[a.branches.length-1].condition===void 0&&n.onError(_e(30,e.loc)),n.removeNode();let l=Od(e,t);a.branches.push(l);let f=o&&o(a,l,!1);Yi(l,n),f&&f(),n.currentNode=null}else n.onError(_e(30,e.loc));break}}}function Od(e,t){let n=e.tagType===3;return{type:10,loc:e.loc,condition:t.name==="else"?void 0:t.exp,children:n&&!ct(e,"for")?e.children:[e],userKey:ns(e,"key"),isTemplateIf:n}}function Cd(e,t,n){return e.condition?sc(e.condition,Ad(e,t,n),Me(n.helper(Zr),['""',"true"])):Ad(e,t,n)}function Ad(e,t,n){let{helper:o}=n,r=Oe("key",Y(`${t}`,!1,xt,2)),{children:s}=e,i=s[0];if(s.length!==1||i.type!==1)if(s.length===1&&i.type===11){let l=i.codegenNode;return Gi(l,r,n),l}else return Jr(n,o(Gr),Vt([r]),s,64,void 0,void 0,!0,!1,!1,e.loc);else{let l=i.codegenNode,f=B_(l);return f.type===13&&Oc(f,n),Gi(f,r,n),l}}function xy(e){for(;;)if(e.type===19)if(e.alternate.type===19)e=e.alternate;else return e;else e.type===20&&(e=e.value)}var Ty=ih("for",(e,t,n)=>{let{helper:o,removeHelper:r}=n;return wy(e,t,n,s=>{let i=Me(o(bc),[s.source]),a=Xi(e),l=ct(e,"memo"),f=ns(e,"key",!1,!0);f&&f.type;let u=f&&(f.type===6?f.value?Y(f.value.content,!0):void 0:f.exp),c=u?Oe("key",u):null,d=s.source.type===4&&s.source.constType>0,p=d?64:f?128:256;return s.codegenNode=Jr(n,o(Gr),void 0,i,p,void 0,void 0,!0,!d,!1,e.loc),()=>{var v;let m,{children:N}=s,w=N.length!==1||N[0].type!==1,b=zi(e)?e:a&&e.children.length===1&&zi(e.children[0])?e.children[0]:null;if(b)m=b.codegenNode,a&&c&&Gi(m,c,n);else if(w)m=Jr(n,o(Gr),c?Vt([c]):void 0,e.children,64,void 0,void 0,!0,void 0,!1);else{m=N[0].codegenNode,a&&c&&Gi(m,c,n);let E=!d||m.isBlockRequired===!0;m.isBlock!==E&&(m.isBlock?(r(ho),r(Wo(n.inSSR,m.isComponent))):r(jo(n.inSSR,m.isComponent))),m.isBlock=E,m.isBlock?(o(ho),o(Wo(n.inSSR,m.isComponent))):(o(jo(n.inSSR,m.isComponent)),m.needsPatch&&(m.patchFlag=((v=m.patchFlag)!=null?v:0)|512))}if(l){let E=Ho(fc(s.parseResult,[Y("_cached")]));E.body=D_([Pt(["const _memo = (",l.exp,")"]),Pt(["if (_cached && _cached.el",...u?[" && _cached.key === (",u,")"]:[],` && ${n.helperString(Hd)}(_cached, _memo)) return _cached`]),Pt(["const _item = ",m]),Y("_item.memo = _memo"),Y("return _item")]),i.arguments.push(E,Y("_cache"),Y(String(n.cached.length))),n.cached.push(null)}else i.arguments.push(Ho(fc(s.parseResult),m,!0))}})});function wy(e,t,n,o){if(!t.exp){n.onError(_e(31,t.loc));return}let r=t.forParseResult;if(!r){n.onError(_e(32,t.loc));return}fh(r,n);let{addIdentifiers:s,removeIdentifiers:i,scopes:a}=n,{source:l,value:f,key:u,index:c}=r,d={type:11,loc:t.loc,source:l,valueAlias:f,keyAlias:u,objectIndexAlias:c,parseResult:r,children:Xi(e)?e.children:[e]};n.replaceNode(d),a.vFor++;let p=o&&o(d);return()=>{a.vFor--,p&&p()}}function fh(e,t){e.finalized||(e.finalized=!0)}function fc({value:e,key:t,index:n},o=[]){return Oy([e,t,n,...o])}function Oy(e){let t=e.length;for(;t--&&!e[t];);return e.slice(0,t+1).map((n,o)=>n||Y("_".repeat(o+1),!1))}var Dd=Y("undefined",!1),Cy=(e,t)=>{if(e.type===1&&(e.tagType===1||e.tagType===3)){let n=ct(e,"slot");if(n)return n.exp,t.scopes.vSlot++,()=>{t.scopes.vSlot--}}};var Ay=(e,t,n,o)=>Ho(e,n,!1,!0,n.length?n[0].loc:o);function Dy(e,t,n=Ay){t.helper(Tc);let{children:o,loc:r}=e,s=[],i=[],a=t.scopes.vSlot>0||t.scopes.vFor>0,l=ct(e,"slot",!0);if(l){let{arg:N,exp:w}=l;N&&!Qe(N)&&(a=!0),s.push(Oe(N||Y("default",!0),n(w,void 0,o,r)))}let f=!1,u=!1,c=[],d=new Set,p=0;for(let N=0;N<o.length;N++){let w=o[N],b;if(!Xi(w)||!(b=ct(w,"slot",!0))){w.type!==3&&c.push(w);continue}if(l){t.onError(_e(37,b.loc));break}f=!0;let{children:E,loc:y}=w,{arg:g=Y("default",!0),exp:x,loc:C}=b,S;Qe(g)?S=g?g.content:"default":a=!0;let T=ct(w,"for"),I=n(x,T,E,y),P,A;if(P=ct(w,"if"))a=!0,i.push(sc(P.exp,Li(g,I,p++),Dd));else if(A=ct(w,/^else(?:-if)?$/,!0)){let $=N,M;for(;$--&&(M=o[$],!!Ji(M)););if(M&&Xi(M)&&ct(M,/^(?:else-)?if$/)){let W=i[i.length-1];for(;W.alternate.type===19;)W=W.alternate;W.alternate=A.exp?sc(A.exp,Li(g,I,p++),Dd):Li(g,I,p++)}else t.onError(_e(30,A.loc))}else if(T){a=!0;let $=T.forParseResult;$?(fh($,t),i.push(Me(t.helper(bc),[$.source,Ho(fc($),Li(g,I),!0)]))):t.onError(_e(32,T.loc))}else{if(S){if(d.has(S)){t.onError(_e(38,C));continue}d.add(S),S==="default"&&(u=!0)}s.push(Oe(g,I))}}if(!l){let N=(w,b)=>{let E=n(w,void 0,b,r);return t.compatConfig&&(E.isNonScopedSlot=!0),Oe("default",E)};f?c.length&&!c.every(Ic)&&(u?t.onError(_e(39,c[0].loc)):s.push(N(void 0,c))):s.push(N(void 0,o))}let v=a?2:Bi(e.children)?3:1,m=Vt(s.concat(Oe("_",Y(v+"",!1))),r);return i.length&&(m=Me(t.helper(Bd),[m,uo(i)])),{slots:m,hasDynamicSlots:a}}function Li(e,t,n){let o=[Oe("name",e),Oe("fn",t)];return n!=null&&o.push(Oe("key",Y(String(n),!0))),Vt(o)}function Bi(e){for(let t=0;t<e.length;t++){let n=e[t];switch(n.type){case 1:if(n.tagType===2||Bi(n.children))return!0;break;case 9:if(Bi(n.branches))return!0;break;case 10:case 11:if(Bi(n.children))return!0;break}}return!1}var uh=new WeakMap,Iy=(e,t)=>function(){if(e=t.currentNode,!(e.type===1&&(e.tagType===0||e.tagType===1)))return;let{tag:o,props:r}=e,s=e.tagType===1,i=s?ky(e,t):`"${o}"`,a=ie(i)&&i.callee===Ec,l,f,u=0,c,d,p,v=!1,m=!1,N=a||i===zr||i===pc||!s&&(o==="svg"||o==="foreignObject"||o==="math");if(r.length>0){let b=ph(e,t,void 0,s,a);l=b.props,u=b.patchFlag,d=b.dynamicPropNames,v=b.needsPatch,m=b.isBlockRequired;let E=b.directives;p=E&&E.length?uo(E.map(y=>Vy(y,t))):void 0,b.shouldUseBlock&&(N=!0)}if(e.children.length>0)if(i===Hi&&(N=!0,u|=1024),s&&i!==zr&&i!==Hi){let{slots:E,hasDynamicSlots:y}=Dy(e,t);f=E,y&&(u|=1024)}else if(e.children.length===1&&i!==zr){let E=e.children[0],y=E.type,g=y===5||y===8;g&&ft(E,t)===0&&(u|=1),g||y===2?f=E:f=e.children}else f=e.children;d&&d.length&&(c=Py(d));let w=e.codegenNode=Jr(t,i,l,f,u===0?void 0:u,c,p,!!N,!1,s,e.loc);v=v&&(u===0||u===32),v&&(w.needsPatch=!0),m&&(w.isBlockRequired=!0)};function ky(e,t,n=!1){let{tag:o}=e,r=uc(o),s=ns(e,"is",!1,!0);if(s)if(r||po("COMPILER_IS_ON_ELEMENT",t)){let a;if(s.type===6?a=s.value&&Y(s.value.content,!0):(a=s.exp,a||(a=Y("is",!1,s.arg.loc))),a)return Me(t.helper(Ec),[a])}else s.type===6&&s.value.content.startsWith("vue:")&&(o=s.value.content.slice(4));let i=Kd(o)||t.isBuiltInComponent(o);return i?(n||t.helper(i),i):(t.helper(gc),t.components.add(o),Yr(o,"component"))}function ph(e,t,n=e.props,o,r,s=!1){let{tag:i,loc:a,children:l}=e,f=[],u=[],c=[],d=l.length>0,p=!1,v=!1,m=0,N=!1,w=!1,b=!1,E=!1,y=!1,g=!1,x=[],C=A=>{f.length&&(u.push(Vt(Id(f),a)),f=[]),A&&u.push(A)},S=()=>{t.scopes.vFor>0&&f.push(Oe(Y("ref_for",!0),Y("true")))},T=({key:A,value:$})=>{if(Qe(A)){let M=A.content,W=Kt(M);if(W&&(!o||r)&&M.toLowerCase()!=="onclick"&&M!=="onUpdate:modelValue"&&!Ft(M)&&(E=!0),W&&Ft(M)&&(g=!0),M==="ref"&&(N=!0),W&&$.type===14&&($=$.arguments[0]),$.type===20||($.type===4||$.type===8)&&ft($,t)>0)return;M==="class"?w=!0:M==="style"?b=!0:M!=="ref"&&M!=="key"&&!x.includes(M)&&x.push(M),o&&(M==="class"||M==="style")&&!x.includes(M)&&x.push(M)}else y=!0};for(let A=0;A<n.length;A++){let $=n[A];if($.type===6){let{loc:M,name:W,nameLoc:j,value:ae}=$,pe=!0;if(W==="ref"&&(N=!0,S()),W==="is"&&(uc(i)||ae&&ae.content.startsWith("vue:")||po("COMPILER_IS_ON_ELEMENT",t)))continue;f.push(Oe(Y(W,!0,j),Y(ae?ae.content:"",pe,ae?ae.loc:M)))}else{let{name:M,arg:W,exp:j,loc:ae,modifiers:pe}=$,me=M==="bind",se=M==="on";if(M==="slot"){o||t.onError(_e(40,ae));continue}if(M==="once"||M==="memo"||M==="is"||me&&Fn(W,"is")&&(uc(i)||po("COMPILER_IS_ON_ELEMENT",t))||se&&s)continue;if(me&&Fn(W,"key")&&(p=!0),se&&d&&W&&Qe(W)&&ce(W.content)==="vue:beforeUpdate"&&(p=!0,v=!0),me&&Fn(W,"ref")&&S(),!W&&(me||se)){if(y=!0,j)if(me){if(C(),po("COMPILER_V_BIND_OBJECT_ORDER",t)){u.unshift(j);continue}S(),C(),u.push(j)}else C({type:14,loc:ae,callee:t.helper(xc),arguments:o?[j]:[j,"true"]});else t.onError(_e(me?34:35,ae));continue}me&&pe.some(Ee=>Ee.content==="prop")&&(m|=32);let Le=t.directiveTransforms[M];if(Le){let{props:Ee,needRuntime:et}=Le($,e,t);!s&&Ee.forEach(T),se&&W&&!Qe(W)?C(Vt(Ee,a)):f.push(...Ee),et&&(c.push($),De(et)&&uh.set($,et))}else $a(M)||(c.push($),d&&(p=!0,v=!0))}}let I;u.length?(C(),u.length>1?I=Me(t.helper(ji),u,a):I=u[0]):f.length&&(I=Vt(Id(f),a)),y?m|=16:(w&&!o&&(m|=2),b&&!o&&(m|=4),x.length&&(m|=8),E&&(m|=32));let P=(m===0||m===32)&&(N||g||c.length>0);if(!p&&P&&(m|=512),!t.inSSR&&I)switch(I.type){case 15:let A=-1,$=-1,M=!1;for(let ae=0;ae<I.properties.length;ae++){let pe=I.properties[ae].key;Qe(pe)?pe.content==="class"?A=ae:pe.content==="style"&&($=ae):pe.isHandlerKey||(M=!0)}let W=I.properties[A],j=I.properties[$];M?I=Me(t.helper(qr),[I]):(W&&!Qe(W.value)&&(W.value=Me(t.helper(Nc),[W.value])),j&&(b||j.value.type===4&&j.value.content.trim()[0]==="["||j.value.type===17)&&(j.value=Me(t.helper(Sc),[j.value])));break;case 14:break;default:I=Me(t.helper(qr),[Me(t.helper(ts),[I])]);break}return{props:I,directives:c,patchFlag:m,dynamicPropNames:x,shouldUseBlock:p,needsPatch:P,isBlockRequired:v}}function Id(e){let t=new Map,n=[];for(let o=0;o<e.length;o++){let r=e[o];if(r.key.type===8||!r.key.isStatic){n.push(r);continue}let s=r.key.content,i=t.get(s);i?(s==="style"||s==="class"||Kt(s))&&Ry(i,r):(t.set(s,r),n.push(r))}return n}function Ry(e,t){e.value.type===17?e.value.elements.push(t.value):e.value=uo([e.value,t.value],e.loc)}function Vy(e,t){let n=[],o=uh.get(e);o?n.push(t.helperString(o)):(t.helper(vc),t.directives.add(e.name),n.push(Yr(e.name,"directive")));let{loc:r}=e;if(e.exp&&n.push(e.exp),e.arg&&(e.exp||n.push("void 0"),n.push(e.arg)),Object.keys(e.modifiers).length){e.arg||(e.exp||n.push("void 0"),n.push("void 0"));let s=Y("true",!1,r);n.push(Vt(e.modifiers.map(i=>Oe(i,s)),r))}return uo(n,e.loc)}function Py(e){let t="[";for(let n=0,o=e.length;n<o;n++)t+=JSON.stringify(e[n]),n<o-1&&(t+=", ");return t+"]"}function uc(e){return e==="component"||e==="Component"}var My=(e,t)=>{if(zi(e)){let{children:n,loc:o}=e,{slotName:r,slotProps:s}=Ly(e,t),i=[t.prefixIdentifiers?"_ctx.$slots":"$slots",r,"{}","undefined","true"],a=2;s&&(i[2]=s,a=3),n.length&&(i[3]=Ho([],n,!1,!1,o),a=4),t.scopeId&&!t.slotted&&(a=5),i.splice(a),e.codegenNode=Me(t.helper(Ud),i,o)}};function Ly(e,t){let n='"default"',o,r=[];for(let s=0;s<e.props.length;s++){let i=e.props[s];if(i.type===6)i.value&&(i.name==="name"?n=JSON.stringify(i.value.content):(i.name=ce(i.name),r.push(i)));else if(i.name==="bind"&&Fn(i.arg,"name")){if(i.exp)n=i.exp;else if(i.arg&&i.arg.type===4){let a=ce(i.arg.content);n=i.exp=Y(a,!1,i.arg.loc)}}else i.name==="bind"&&i.arg&&Qe(i.arg)&&(i.arg.content=ce(i.arg.content)),r.push(i)}if(r.length>0){let{props:s,directives:i}=ph(e,t,r,!1,!1);o=s,i.length&&t.onError(_e(36,i[0].loc))}return{slotName:n,slotProps:o}}var Vc=(e,t,n,o)=>{let{loc:r,modifiers:s,arg:i}=e;!e.exp&&!s.length&&n.onError(_e(35,r));let a;if(i.type===4)if(i.isStatic){let c=i.content;c.startsWith("vue:")&&(c=`vnode-${c.slice(4)}`);let d=t.tagType!==0||c.startsWith("vnode")||!/[A-Z]/.test(c)?ln(ce(c)):`on:${c}`;a=Y(d,!0,i.loc)}else a=Pt([`${n.helperString(rc)}(`,i,")"]);else a=i,a.children.unshift(`${n.helperString(rc)}(`),a.children.push(")");let l=e.exp;l&&!l.content.trim()&&(l=void 0);let f=n.cacheHandlers&&!l&&!n.inVOnce;if(l){let c=Gd(l),d=!(c||L_(l)),p=l.content.includes(";");(d||f&&c)&&(l=Pt([`${d?"$event":"(...args)"} => ${p?"{":"("}`,l,p?"}":")"]))}let u={props:[Oe(a,l||Y("() => {}",!1,r))]};return o&&(u=o(u)),f&&(u.props[0].value=n.cache(u.props[0].value)),u.props.forEach(c=>c.key.isHandlerKey=!0),u},$y=(e,t,n)=>{let{modifiers:o,loc:r}=e,s=e.arg,{exp:i}=e;return i&&i.type===4&&!i.content.trim()&&(i=void 0),s.type!==4?(s.children.unshift("("),s.children.push(') || ""')):s.isStatic||(s.content=s.content?`${s.content} || ""`:'""'),o.some(a=>a.content==="camel")&&(s.type===4?s.isStatic?s.content=ce(s.content):s.content=`${n.helperString(oc)}(${s.content})`:(s.children.unshift(`${n.helperString(oc)}(`),s.children.push(")"))),n.inSSR||(o.some(a=>a.content==="prop")&&kd(s,"."),o.some(a=>a.content==="attr")&&kd(s,"^")),{props:[Oe(s,i)]}},kd=(e,t)=>{e.type===4?e.isStatic?e.content=t+e.content:e.content=`\`${t}\${${e.content}}\``:(e.children.unshift(`'${t}' + (`),e.children.push(")"))},Fy=(e,t)=>{if(e.type===0||e.type===1||e.type===11||e.type===10)return()=>{let n=e.children,o,r=!1;for(let s=0;s<n.length;s++){let i=n[s];if(tc(i)){r=!0;for(let a=s+1;a<n.length;a++){let l=n[a];if(tc(l))o||(o=n[s]=Pt([i],i.loc)),o.children.push(" + ",l),n.splice(a,1),a--;else{o=void 0;break}}}}if(!(!r||n.length===1&&(e.type===0||e.type===1&&e.tagType===0&&!e.props.find(s=>s.type===7&&!t.directiveTransforms[s.name])&&e.tag!=="template")))for(let s=0;s<n.length;s++){let i=n[s];if(tc(i)||i.type===8){let a=[];(i.type!==2||i.content!==" ")&&a.push(i),!t.ssr&&ft(i,t)===0&&a.push("1"),n[s]={type:12,content:i,loc:i.loc,codegenNode:Me(t.helper(mc),a)}}}}},Rd=new WeakSet,Uy=(e,t)=>{if(e.type===1&&ct(e,"once",!0))return Rd.has(e)||t.inVOnce||t.inSSR?void 0:(Rd.add(e),t.inVOnce=!0,t.helper(Wi),()=>{t.inVOnce=!1;let n=t.currentNode;n.codegenNode&&(n.codegenNode=t.cache(n.codegenNode,!0,!0))})},Pc=(e,t,n)=>{let{exp:o,arg:r}=e;if(!o)return n.onError(_e(41,e.loc)),Xr();let s=o.loc.source.trim(),i=o.type===4?o.content:s,a=n.bindingMetadata[s];if(a==="props"||a==="props-aliased")return n.onError(_e(44,o.loc)),Xr();if(a==="literal-const"||a==="setup-const")return n.onError(_e(45,o.loc)),Xr();if(!i.trim()||!Gd(o))return n.onError(_e(42,o.loc)),Xr();let l=r||Y("modelValue",!0),f=r?Qe(r)?`onUpdate:${ce(r.content)}`:Pt(['"onUpdate:" + ',r]):"onUpdate:modelValue",u,c=n.isTS?"($event: any)":"$event";u=Pt([`${c} => ((`,o,") = $event)"]);let d=[Oe(l,e.exp),Oe(f,u)];if(e.modifiers.length&&t.tagType===1){let p=e.modifiers.map(m=>m.content).map(m=>(Ac(m)?m:JSON.stringify(m))+": true").join(", "),v=r?Qe(r)?`${r.content}Modifiers`:Pt([r,' + "Modifiers"']):"modelModifiers";d.push(Oe(v,Y(`{ ${p} }`,!1,e.loc,2)))}return Xr(d)};function Xr(e=[]){return{props:e}}var By=/[\w).+\-_$\]]/,Hy=(e,t)=>{po("COMPILER_FILTERS",t)&&(e.type===5?qi(e.content,t):e.type===1&&e.props.forEach(n=>{n.type===7&&n.name!=="for"&&n.exp&&qi(n.exp,t)}))};function qi(e,t){if(e.type===4)Vd(e,t);else for(let n=0;n<e.children.length;n++){let o=e.children[n];typeof o=="object"&&(o.type===4?Vd(o,t):o.type===8?qi(o,t):o.type===5&&qi(o.content,t))}}function Vd(e,t){let n=e.content,o=!1,r=!1,s=!1,i=!1,a=0,l=0,f=0,u=0,c,d,p,v,m=[];for(p=0;p<n.length;p++)if(d=c,c=n.charCodeAt(p),o)c===39&&d!==92&&(o=!1);else if(r)c===34&&d!==92&&(r=!1);else if(s)c===96&&d!==92&&(s=!1);else if(i)c===47&&d!==92&&(i=!1);else if(c===124&&n.charCodeAt(p+1)!==124&&n.charCodeAt(p-1)!==124&&!a&&!l&&!f)v===void 0?(u=p+1,v=n.slice(0,p).trim()):N();else{switch(c){case 34:r=!0;break;case 39:o=!0;break;case 96:s=!0;break;case 40:f++;break;case 41:f--;break;case 91:l++;break;case 93:l--;break;case 123:a++;break;case 125:a--;break}if(c===47){let w=p-1,b;for(;w>=0&&(b=n.charAt(w),b===" ");w--);(!b||!By.test(b))&&(i=!0)}}v===void 0?v=n.slice(0,p).trim():u!==0&&N();function N(){m.push(n.slice(u,p).trim()),u=p+1}if(m.length){for(p=0;p<m.length;p++)v=jy(v,m[p],t);e.content=v,e.ast=void 0}}function jy(e,t,n){n.helper(_c);let o=t.indexOf("(");if(o<0)return n.filters.add(t),`${Yr(t,"filter")}(${e})`;{let r=t.slice(0,o),s=t.slice(o+1);return n.filters.add(r),`${Yr(r,"filter")}(${e}${s!==")"?","+s:s}`}}var Pd=new WeakSet,Wy=(e,t)=>{if(e.type===1){let n=ct(e,"memo");return!n||Pd.has(e)||t.inSSR?void 0:(Pd.add(e),()=>{let o=e.codegenNode||t.currentNode.codegenNode;o&&o.type===13&&(e.tagType!==1&&Oc(o,t),e.codegenNode=Me(t.helper(wc),[n.exp,Ho(void 0,o),"_cache",String(t.cached.length)]),t.cached.push(null))})}},Ky=(e,t)=>{if(e.type===1){for(let n of e.props)if(n.type===7&&n.name==="bind"&&(!n.exp||n.exp.type===4&&!n.exp.content.trim())&&n.arg){let o=n.arg;if(o.type!==4||!o.isStatic)t.onError(_e(53,o.loc)),n.exp=Y("",!0,o.loc);else{let r=ce(o.content);(Xd.test(r[0])||r[0]==="-")&&(n.exp=Y(r,!1,o.loc))}}}};function Xy(e){return[[Ky,Uy,Ny,Wy,Ty,Hy,My,Iy,Cy,Fy],{on:Vc,bind:$y,model:Pc}]}function dh(e,t={}){let n=t.onError||Cc,o=t.mode==="module";t.prefixIdentifiers===!0?n(_e(48)):o&&n(_e(49));let r=!1;t.cacheHandlers&&n(_e(50)),t.scopeId&&!o&&n(_e(51));let s=J({},t,{prefixIdentifiers:r}),i=z(e)?th(e,s):e,[a,l]=Xy();return oy(i,J({},s,{nodeTransforms:[...a,...t.nodeTransforms||[]],directiveTransforms:J({},l,t.directiveTransforms||{})})),ay(i,s)}var hh=()=>({props:[]});var gh=Symbol(""),Eh=Symbol(""),vh=Symbol(""),_h=Symbol(""),Mc=Symbol(""),yh=Symbol(""),bh=Symbol(""),Nh=Symbol(""),Lc=Symbol(""),Sh=Symbol("");jd({[gh]:"vModelRadio",[Eh]:"vModelCheckbox",[vh]:"vModelText",[_h]:"vModelSelect",[Mc]:"vModelDynamic",[yh]:"withModifiers",[bh]:"withKeys",[Nh]:"vShow",[Lc]:"Transition",[Sh]:"TransitionGroup"});var Xo;function zy(e,t=!1){return Xo||(Xo=document.createElement("div")),t?(Xo.innerHTML=`<div foo="${e.replace(/"/g,"&quot;")}">`,Xo.children[0].getAttribute("foo")):(Xo.innerHTML=e,Xo.textContent)}var Gy={parseMode:"html",isVoidTag:$f,isNativeTag:e=>Ua(e)||Ba(e)||Ha(e),isPreTag:e=>e==="pre",isIgnoreNewlineTag:e=>e==="pre"||e==="textarea",decodeEntities:zy,isBuiltInComponent:e=>{if(e==="Transition"||e==="transition")return Lc;if(e==="TransitionGroup"||e==="transition-group")return Sh},getNamespace(e,t,n){let o=t?t.ns:n;if(t&&o===2)if(t.tag==="annotation-xml"){if(e==="svg")return 1;t.props.some(r=>r.type===6&&r.name==="encoding"&&r.value!=null&&(r.value.content==="text/html"||r.value.content==="application/xhtml+xml"))&&(o=0)}else/^m(?:[ions]|text)$/.test(t.tag)&&e!=="mglyph"&&e!=="malignmark"&&(o=0);else t&&o===1&&(t.tag==="foreignObject"||t.tag==="desc"||t.tag==="title")&&(o=0);if(o===0){if(e==="svg")return 1;if(e==="math")return 2}return o}},qy=e=>{e.type===1&&e.props.forEach((t,n)=>{t.type===6&&t.name==="style"&&t.value&&(e.props[n]={type:7,name:"bind",arg:Y("style",!0,t.loc),exp:Jy(t.value.content,t.loc),modifiers:[],loc:t.loc})})},Jy=(e,t)=>{let n=Fa(e);return Y(JSON.stringify(n),!1,t,3)};function Sn(e,t){return _e(e,t,void 0)}var Yy=(e,t,n)=>{let{exp:o,loc:r}=e;return o||n.onError(Sn(54,r)),t.children.length&&(n.onError(Sn(55,r)),t.children.length=0),{props:[Oe(Y("innerHTML",!0,r),o||Y("",!0))]}},Qy=(e,t,n)=>{let{exp:o,loc:r}=e;return o||n.onError(Sn(56,r)),t.children.length&&(n.onError(Sn(57,r)),t.children.length=0),{props:[Oe(Y("textContent",!0),o?ft(o,n)>0?o:Me(n.helperString(es),[o],r):Y("",!0))]}},Zy=(e,t,n)=>{let o=Pc(e,t,n);if(!o.props.length||t.tagType===1)return o;e.arg&&n.onError(Sn(59,e.arg.loc));function r(){let a=ct(t,"bind");a&&Fn(a.arg,"value")&&n.onError(Sn(61,a.loc))}let{tag:s}=t,i=n.isCustomElement(s);if(s==="input"||s==="textarea"||s==="select"||i){let a=vh,l=!1;if(s==="input"||i){let f=ns(t,"type");if(f){if(f.type===7)a=Mc;else if(f.value)switch(f.value.content){case"radio":a=gh;break;case"checkbox":a=Eh;break;case"file":l=!0,n.onError(Sn(60,e.loc));break;default:break}}else qd(t)&&(a=Mc)}else s==="select"&&(a=_h);l||(o.needRuntime=n.helper(a))}else n.onError(Sn(58,e.loc));return o.props=o.props.filter(a=>!(a.key.type===4&&a.key.content==="modelValue")),o},eb=He("passive,once,capture"),tb=He("stop,prevent,self,ctrl,shift,alt,meta,exact,middle"),nb=He("left,right"),xh=He("onkeyup,onkeydown,onkeypress"),ob=(e,t,n,o)=>{let r=[],s=[],i=[];for(let a=0;a<t.length;a++){let l=t[a].content;l==="native"&&Ko("COMPILER_V_ON_NATIVE",n,o)||eb(l)?i.push(l):nb(l)?Qe(e)?xh(e.content.toLowerCase())?r.push(l):s.push(l):(r.push(l),s.push(l)):tb(l)?s.push(l):r.push(l)}return{keyModifiers:r,nonKeyModifiers:s,eventOptionModifiers:i}},mh=(e,t)=>Qe(e)&&e.content.toLowerCase()==="onclick"?Y(t,!0):e.type!==4?Pt(["(",e,`) === "onClick" ? "${t}" : (`,e,")"]):e,rb=(e,t,n)=>Vc(e,t,n,o=>{let{modifiers:r}=e;if(!r.length)return o;let{key:s,value:i}=o.props[0],{keyModifiers:a,nonKeyModifiers:l,eventOptionModifiers:f}=ob(s,r,n,e.loc);if(l.includes("right")&&(s=mh(s,"onContextmenu")),l.includes("middle")&&(s=mh(s,"onMouseup")),l.length&&(i=Me(n.helper(yh),[i,JSON.stringify(l)])),a.length&&(!Qe(s)||xh(s.content.toLowerCase()))&&(i=Me(n.helper(bh),[i,JSON.stringify(a)])),f.length){let u=f.map(Ct).join("");s=Qe(s)?Y(`${s.content}${u}`,!0):Pt(["(",s,`) + "${u}"`])}return{props:[Oe(s,i)]}}),sb=(e,t,n)=>{let{exp:o,loc:r}=e;return o||n.onError(Sn(62,r)),{props:[],needRuntime:n.helper(Nh)}},ib=(e,t)=>{if(e.type===1&&e.tagType===1&&t.isBuiltInComponent(e.tag)===Lc)return()=>{if(!e.children.length)return;let o=Th(e),r=e.children[0];if(r.type===1)for(let s of r.props)s.type===7&&s.name==="show"&&e.props.push({type:6,name:"persisted",nameLoc:e.loc,value:void 0,loc:e.loc})}};function Th(e){let t=e.children=e.children.filter(o=>!Ji(o)),n=t[0];return t.length!==1||n.type===11||n.type===9&&n.branches.some(Th)}var ab=(e,t)=>{e.type===1&&e.tagType===0&&(e.tag==="script"||e.tag==="style")&&t.removeNode()};var lb=[qy,ib],cb={cloak:hh,html:Yy,text:Qy,model:Zy,on:rb,show:sb};function wh(e,t={}){return dh(e,J({},Gy,t,{nodeTransforms:[ab,...lb,...t.nodeTransforms||[]],directiveTransforms:J({},cb,t.directiveTransforms||{}),transformHoist:null}))}var Oh=Object.create(null);function fb(e,t){if(!z(e))if(e.nodeType)e=e.innerHTML;else return Ie;let n=Vf(e,t),o=Oh[n];if(o)return o;if(e[0]==="#"){let l=document.querySelector(e);e=l?l.innerHTML:""}let r=J({hoistStatic:!0,onError:void 0,onWarn:Ie},t);!r.isCustomElement&&typeof customElements<"u"&&(r.isCustomElement=l=>!!customElements.get(l));let{code:s}=wh(e,r);function i(l,f=!1){let u=f?l.message:`Template compilation error: ${l.message}`,c=l.loc&&Mf(e,l.loc.start.offset,l.loc.end.offset);wi(c?`${u}
${c}`:u)}let a=new Function("Vue",s)(ec);return a._rc=!0,Oh[n]=a}Ul(fb);var Ch="tavern_language_vocab_v1",$c="default";function Ah(){return{activeBookId:$c,books:[{id:$c,name:"\u9ED8\u8BA4\u751F\u8BCD\u672C",createdAt:Date.now()}],items:[]}}var re=Ah(),ub=new Set;function Un(){try{Q().localStorage.setItem(Ch,JSON.stringify(re))}catch(e){console.warn("[TavernLanguage] \u4FDD\u5B58\u751F\u8BCD\u672C\u5931\u8D25:",e)}ub.forEach(e=>{try{e(re)}catch{}})}function Dh(){try{let e=Q().localStorage.getItem(Ch);if(e){let t=JSON.parse(e);if(t&&Array.isArray(t.books)&&Array.isArray(t.items))return t.books.length===0&&t.books.push({id:$c,name:"\u9ED8\u8BA4\u751F\u8BCD\u672C",createdAt:Date.now()}),t.books.some(n=>n.id===t.activeBookId)||(t.activeBookId=t.books[0].id),re=t,re}}catch{}return re=Ah(),re}function Fc(){return re}function Zi(e,t){return`${String(t||"en").toLowerCase()}::${String(e||"").trim().toLowerCase()}`}function Ih(e,t){let n=Zi(e,t);return re.items.find(o=>o.key===n)||null}function ea(e){re.books.some(t=>t.id===e)&&(re.activeBookId=e,Un())}function kh(e){let t=String(e||"").trim();if(!t)return null;let n=`book_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,o={id:n,name:t,createdAt:Date.now()};return re.books.push(o),re.activeBookId=n,Un(),o}function Rh(e){if(re.books.length<=1)return!1;let t=re.books.findIndex(o=>o.id===e);if(t<0)return!1;re.books.splice(t,1);let n=re.books[0].id;return re.items.forEach(o=>{o.bookId===e&&(o.bookId=n)}),re.activeBookId===e&&(re.activeBookId=n),Un(),!0}function Uc(e){let t=String(e.word||"").trim(),n=String(e.lang||"en").toLowerCase();if(!t)return null;let o=Zi(t,n),r=e.bookId||re.activeBookId||re.books[0].id,s=re.items.find(a=>a.key===o);if(s)return s.bookId=r,e.phonetic&&(s.phonetic=e.phonetic),e.reading&&(s.reading=e.reading),e.briefCn&&(s.briefCn=e.briefCn),e.pos&&(s.pos=e.pos),e.context&&(s.context=e.context),e.audioUrl&&(s.audioUrl=e.audioUrl),s.updatedAt=Date.now(),Un(),s;let i={id:`w_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,key:o,word:t,lang:n,bookId:r,phonetic:e.phonetic||"",reading:e.reading||"",pos:e.pos||"",briefCn:e.briefCn||"",context:e.context||"",audioUrl:e.audioUrl||"",createdAt:Date.now(),updatedAt:Date.now()};return re.items.unshift(i),Un(),i}function ta(e,t=null){let n=-1;if(t){let o=Zi(e,t);n=re.items.findIndex(r=>r.key===o)}else n=re.items.findIndex(o=>o.id===e);return n<0?!1:(re.items.splice(n,1),Un(),!0)}function Vh(e,t){let n=re.items.find(o=>o.id===e);return!n||!re.books.some(o=>o.id===t)?!1:(n.bookId=t,n.updatedAt=Date.now(),Un(),!0)}function Ph(){return JSON.stringify(re,null,2)}function Mh(e){let t=JSON.parse(e);if(!t||!Array.isArray(t.books)||!Array.isArray(t.items))throw new Error("\u65E0\u6548\u7684\u751F\u8BCD\u672C JSON \u683C\u5F0F");for(let n of t.books)n?.id&&n?.name&&!re.books.some(o=>o.id===n.id)&&re.books.push({id:n.id,name:n.name,createdAt:n.createdAt||Date.now()});for(let n of t.items){if(!n?.word||!n?.lang)continue;let o=Zi(n.word,n.lang);if(!re.items.some(r=>r.key===o)){let r=re.books.some(s=>s.id===n.bookId)?n.bookId:re.books[0].id;re.items.push({...n,key:o,bookId:r})}}return Un(),re.items.length}var ne=qt({config:q(),vocab:Fc(),popover:{visible:!1,loading:!1,word:"",lang:"en",contextSentence:"",entry:null,activeSourceId:"",sentenceTranslation:"",sentenceLoading:!1,showBookPicker:!1,placement:"below",style:{}},selection:{visible:!1,text:"",lang:"en",translation:"",loading:!1,style:{}},modal:{visible:!1,activeTab:"vocab"}});function rs(){ne.config=JSON.parse(JSON.stringify(q()))}function Mt(){ne.vocab=JSON.parse(JSON.stringify(Fc()))}function Lh(){af(),Dh(),rs(),Mt()}function mo(e="general"){ne.modal.activeTab=e,ne.modal.visible=!0}function Bc(){ne.modal.visible=!1}var Hc="tl-option-language-settings",jc="tl-option-vocab-book",zo=null;function pb(e){let t=e.getElementById("options");t&&(t.style.display="none")}function $h(e,t,n,o,r){let s=e.createElement("a");return s.id=t,s.className="tl-ignore",s.innerHTML=`<i class="fa-lg fa-solid ${n}"></i><span>${o}</span>`,s.addEventListener("click",i=>{i.preventDefault(),i.stopPropagation(),pb(e),mo(r)}),s}function Fh(){let e=he();e.getElementById("tl-settings-entry")?.remove(),e.getElementById("tl-options-entry")?.remove();let t=e.querySelector("#options .options-content")||e.getElementById("options_content")||e.getElementById("options");return t?(e.getElementById(jc)||t.appendChild($h(e,jc,"fa-star","\u6211\u7684\u751F\u8BCD\u672C","vocab")),e.getElementById(Hc)||t.appendChild($h(e,Hc,"fa-language","\u5916\u8BED\u5B66\u4E60\u8BBE\u7F6E","general")),!0):!1}function Uh(){if(Wc(),Fh())return;let e=0;zo=setInterval(()=>{e++,(Fh()||e>=20)&&(clearInterval(zo),zo=null)},500)}function Wc(){zo&&(clearInterval(zo),zo=null);let e=he();e.getElementById(Hc)?.remove(),e.getElementById(jc)?.remove(),e.getElementById("tl-settings-entry")?.remove(),e.getElementById("tl-options-entry")?.remove()}var Ht=new Map,Tt=new Map,Go=new Map,Xc="tavern_language_dict_cache_v1",jh=400,db=4e3,Bh=!1,Kc=null,Lt={noun:{abbr:"n.",cn:"\u540D\u8BCD",tone:"noun"},"proper noun":{abbr:"prop.n.",cn:"\u4E13\u6709\u540D\u8BCD",tone:"noun"},verb:{abbr:"v.",cn:"\u52A8\u8BCD",tone:"verb"},adjective:{abbr:"adj.",cn:"\u5F62\u5BB9\u8BCD",tone:"adj"},adverb:{abbr:"adv.",cn:"\u526F\u8BCD",tone:"adv"},pronoun:{abbr:"pron.",cn:"\u4EE3\u8BCD",tone:"other"},preposition:{abbr:"prep.",cn:"\u4ECB\u8BCD",tone:"other"},conjunction:{abbr:"conj.",cn:"\u8FDE\u8BCD",tone:"other"},interjection:{abbr:"int.",cn:"\u611F\u53F9\u8BCD",tone:"other"},article:{abbr:"art.",cn:"\u51A0\u8BCD",tone:"other"},determiner:{abbr:"det.",cn:"\u9650\u5B9A\u8BCD",tone:"other"},particle:{abbr:"part.",cn:"\u52A9\u8BCD",tone:"other"},expression:{abbr:"expr.",cn:"\u60EF\u7528\u8BED",tone:"other"},numeral:{abbr:"num.",cn:"\u6570\u8BCD",tone:"other"},prefix:{abbr:"pref.",cn:"\u524D\u7F00",tone:"other"},suffix:{abbr:"suff.",cn:"\u540E\u7F00",tone:"other"}};function Be(e){let t=String(e||"").toLowerCase().trim();return Lt[t]?Lt[t]:t.includes("noun")?Lt.noun:t.includes("verb")?Lt.verb:t.includes("adj")?Lt.adjective:t.includes("adv")?Lt.adverb:t.includes("pron")?Lt.pronoun:t.includes("prep")?Lt.preposition:t.includes("conj")?Lt.conjunction:t.includes("interj")?Lt.interjection:t.includes("part")?Lt.particle:t.includes("expr")?Lt.expression:{abbr:e||"\u8BCD\u9879",cn:"",tone:"other"}}function zc(){if(!Bh){Bh=!0;try{let e=Q().localStorage.getItem(Xc);if(!e)return;let t=JSON.parse(e);if(Array.isArray(t))for(let[n,o]of t)n&&o&&Tt.set(n,o)}catch{}}}function hb(){Kc||(Kc=setTimeout(()=>{Kc=null;try{let e=[...Tt.entries()].slice(-jh);Q().localStorage.setItem(Xc,JSON.stringify(e))}catch{}},600))}function Hh(e,t){if(zc(),Tt.has(e)&&Tt.delete(e),Tt.size>=jh){let n=Tt.keys().next().value;Tt.delete(n)}Tt.set(e,t),hb()}function mb(e,t){return new Promise((n,o)=>{let r=setTimeout(()=>o(new Error("\u8BCD\u5178\u8BF7\u6C42\u8D85\u65F6")),t);e.then(s=>{clearTimeout(r),n(s)},s=>{clearTimeout(r),o(s)})})}function ut(e){if(!e||!e.id)throw new Error("[TavernLanguage] registerDictionary \u9700\u8981 id \u5B57\u6BB5");return Ht.set(e.id,e),e}function oa(e=null){let t=[...Ht.values()];return e?t.filter(n=>n.languages.includes("*")||n.languages.includes(e)):t}function Wh(e){return Ht.get(e)||null}function Kh(){Tt.clear(),Go.clear();try{Q().localStorage.removeItem(Xc)}catch{}}function qo(e){let t=q(),n=ot(e),o=t.dictionaryChains?.[e];return(Array.isArray(o)&&o.length>0?o:n?.defaultDictionaries||["google-dict","wiktionary","ai-context"]).filter(s=>Ht.has(s))}async function gb(e){let t=q();if(!t.autoTranslateDict||!e||!Array.isArray(e.meanings))return e;let n=[];for(let o of e.meanings)for(let r of o.definitions||[])!r.cn&&r.text&&n.length<5&&n.push(r);if(n.length===0)return e;try{let o=n.map(i=>i.text).join(`
`),s=(await mt(o,{from:"en",to:"zh-CN",providerId:t.translator==="tavern-ai"?"google":t.translator})).split(/\r?\n/).map(i=>i.trim());s.length===n.length&&n.forEach((i,a)=>{i.cn=s[a]||""})}catch{}return e}async function na(e,t,n){let o=e.id==="ai-context"?15e3:db,r=await mb(e.lookup(t,n),o);return r&&r.meanings&&r.meanings.length>0?(r.sourceId=e.id,r.sourceName=e.name,r):null}function Gc(e,t={}){let n=String(e||"").trim();if(!n)return null;zc();let o=q(),r=t.lang||o.targetLang||"en",s=t.sourceId||null,i=`${s||"auto"}|${r}|${n.toLowerCase()}`;if(!t.bypassCache&&Tt.has(i))return Tt.get(i);let a=s?[s]:qo(r);for(let l of a){let f=Ht.get(l);if(f?.isLocal&&typeof f.lookupSync=="function")try{let u=f.lookupSync(n,{lang:r,config:o});if(u&&u.meanings&&u.meanings.length>0)return u.sourceId=f.id,u.sourceName=f.name,u}catch{}if(s)break}return null}function Xh(e,t=null){let n=String(e||"").trim();if(!n)return;let o=t||q().targetLang||"en";if(Gc(n,{lang:o}))return;let r=`auto|${o}|${n.toLowerCase()}`;Go.has(r)||ss(n,{lang:o}).catch(()=>{})}async function ss(e,t={}){let n=String(e||"").trim();if(!n)return null;zc();let o=q(),r=t.lang||o.targetLang||"en",s=ot(r),i=t.sourceId||null,a=typeof t.onUpdate=="function"?t.onUpdate:null,l=`${i||"auto"}|${r}|${n.toLowerCase()}`;if(!t.bypassCache&&Tt.has(l)){let u=Tt.get(l);return a&&a(u,!1),u}if(!t.bypassCache&&Go.has(l)){let u=await Go.get(l);return u&&a&&a(u,!1),u}let f=(async()=>{let u=i?[i]:qo(r),c={lang:r,langDef:s,context:t.context||"",config:o},d=i?u:u.filter(N=>N!=="ai-context"||u.length===1),p=null,v=!1;if(!i){let N=d.filter(w=>Ht.get(w)?.isLocal);for(let w of N){let b=Ht.get(w);if(b)try{if(p=await na(b,n,c),p){v=!0;break}}catch{}}}let m=i?d:d.filter(N=>!Ht.get(N)?.isLocal);if(!p&&m.length>=2&&!i){let N=m.slice(0,2).map(w=>{let b=Ht.get(w);return b?na(b,n,c).then(E=>{if(!E)throw new Error("empty");return E}):Promise.reject(new Error("missing"))});try{p=await Promise.any(N)}catch{p=null}if(!p&&m.length>2)for(let w of m.slice(2)){let b=Ht.get(w);if(b)try{if(p=await na(b,n,c),p)break}catch{}}}else if(!p)for(let N of m){let w=Ht.get(N);if(w)try{if(p=await na(w,n,c),p)break}catch(b){console.warn(`[TavernLanguage] \u8BCD\u5178 ${N} \u67E5\u8BCD\u5931\u8D25 (${n}):`,b?.message||b)}}if(p)return a&&a({...p},!1),p.meanings.some(w=>(w.definitions||[]).some(b=>!b.cn&&b.text))&&o.autoTranslateDict&&(await gb(p),a&&a({...p},!1)),v||Hh(l,p),p;try{let N=await mt(n,{from:r,to:"zh-CN"});if(N){let w={word:n,phonetic:"",reading:"",audioUrl:"",briefCn:N,tags:[],sourceId:"fallback-translate",sourceName:"\u76F4\u8BD1",meanings:[{pos:"translation",posInfo:{abbr:"\u8BD1",cn:"\u76F4\u8BD1",tone:"other"},definitions:[{text:"",cn:N,example:""}]}]};return Hh(l,w),a&&a(w,!1),w}}catch{}return null})();Go.set(l,f);try{return await f}finally{Go.delete(l)}}var ra=null,is=null,as=null,ls=null,qc=0;function zh(e){try{let t=Q();if(!t.CSS?.highlights||typeof t.Highlight!="function")return;e?t.CSS.highlights.set("tl-active-word",new t.Highlight(e)):t.CSS.highlights.delete("tl-active-word")}catch{}}function sa(){ne.popover.visible=!1,ne.popover.showBookPicker=!1,ra=null,zh(null)}function Eb(e){let t=Q(),n=he(),o=t.visualViewport?.width||t.innerWidth,r=t.visualViewport?.height||t.innerHeight,s=10,i=26,a=()=>{try{if(e.range){let w=e.range.getBoundingClientRect();if(w&&(w.width>0||w.height>0))return w}}catch{}return e.rect},l=a(),f=l.top-i-s,u=r-(l.bottom+i)-s;if(f<210&&u<210){let w=n.getElementById("chat");if(w&&w.scrollHeight>w.clientHeight){let b=Math.round(r*.28),E=l.top-b;w.scrollTop+=E,l=a()}}let c=Math.max(s,l.top-i),d=Math.min(r-s,l.bottom+i),p=c-s,m=r-d-s>=p?"below":"above",N={};if(m==="below"){let w=Math.min(r-180,Math.round(d+6)),b=Math.max(170,Math.min(400,Math.round(r-w-s-6)));N.top=`${w}px`,N.bottom="auto",N.maxHeight=`${b}px`}else{let w=Math.min(r-180,Math.round(r-c+6)),b=Math.max(170,Math.min(400,Math.round(r-w-s-6)));N.bottom=`${w}px`,N.top="auto",N.maxHeight=`${b}px`}if(o<=640)N.left=`${s}px`,N.right=`${s}px`,N.width="auto";else{let w=Math.min(368,o-s*2),b=Math.max(s,Math.min(l.left+l.width/2-w/2,o-w-s));N.left=`${Math.round(b)}px`,N.right="auto",N.width=`${w}px`}return{placement:m,style:N}}async function Gh(e,t=null){if(!e||!e.lookup?.trim())return;let n=e.lookup,o=e.lang||q().targetLang||"en",r=e.contextSentence||"";ra=e,zh(e.range||null);let{placement:s,style:i}=Eb(e),a=++qc,l=ne.popover,f=Gc(n,{lang:o,sourceId:t});if(l.visible=!0,l.word=n,l.lang=o,l.contextSentence=r,l.sentenceTranslation="",l.sentenceLoading=!1,l.showBookPicker=!1,l.placement=s,l.style=i,f){l.entry=f,l.loading=!1,l.activeSourceId=t||f.sourceId||"",!t&&q().autoSpeakWord&&jn(n,{lang:o,audioUrl:f.audioUrl||""}).catch(()=>{});return}l.loading=!0,l.entry=null,l.activeSourceId=t||"",!t&&q().autoSpeakWord&&jn(n,{lang:o}).catch(()=>{});let u=await ss(n,{lang:o,context:r,sourceId:t,onUpdate(c,d){a!==qc||!ne.popover.visible||(l.entry=c,l.loading=d,c?.sourceId&&(l.activeSourceId=t||c.sourceId),!t&&q().autoSpeakWord&&c?.audioUrl&&jn(n,{lang:o,audioUrl:c.audioUrl}).catch(()=>{}))}});a!==qc||!ne.popover.visible||(l.loading=!1,u&&(l.entry=u,l.activeSourceId=t||u.sourceId||""))}function qh(){Jc();let e=he();is=t=>{if(!t.target?.closest?.(".tl-popover, .tl-sel-bar, .tl-modal-backdrop")){if(q().enabled&&t.target?.closest?.("#chat .mes .mes_text")&&Sf(t)){let n=ba(t.clientX,t.clientY);if(n){t.stopPropagation(),Gh(n);return}}ne.popover.visible&&sa()}},as=t=>{if(!q().enabled||!t.target?.closest?.("#chat .mes .mes_text"))return;let n=ba(t.clientX,t.clientY);n?.lookup&&Xh(n.lookup,n.lang)},ls=t=>{t.key==="Escape"&&ne.popover.visible&&sa()},e.addEventListener("pointerdown",as,{passive:!0}),e.addEventListener("click",is,!1),e.addEventListener("keydown",ls,!1)}function Jc(){sa();let e=he();as&&(e.removeEventListener("pointerdown",as),as=null),is&&(e.removeEventListener("click",is,!1),is=null),ls&&(e.removeEventListener("keydown",ls,!1),ls=null)}var Jh=at({name:"WordPopover",setup(){let e=ne.popover,t=Ue(()=>qo(e.lang).map(v=>Wh(v)).filter(Boolean)),n=Ue(()=>(ne.vocab.items,Ih(e.entry?.word||e.word,e.lang))),o=Ue(()=>ne.vocab.books||[]);function r(){return e.entry?.word||e.word}function s(){jn(r(),{lang:e.lang,audioUrl:e.entry?.audioUrl||""}).catch(()=>{})}function i(p){p&&on(p,{lang:e.lang}).catch(()=>{})}function a(){e.contextSentence&&on(e.contextSentence,{lang:e.lang}).catch(()=>{})}async function l(){if(!(!e.contextSentence||e.sentenceLoading)){e.sentenceLoading=!0,e.sentenceTranslation="";try{e.sentenceTranslation=await mt(e.contextSentence,{from:e.lang,to:"zh-CN"})}catch(p){e.sentenceTranslation=`\u7FFB\u8BD1\u5931\u8D25\uFF1A${p?.message||"\u7F51\u7EDC\u5F02\u5E38"}`}finally{e.sentenceLoading=!1}}}function f(p){ra&&Gh(ra,p)}function u(p){let v=e.entry?.meanings?.[0],m=v?.definitions?.[0];return{word:r(),lang:e.lang,bookId:p,phonetic:e.entry?.phonetic||"",reading:e.entry?.reading||"",pos:v?.posInfo?.abbr||v?.pos||"",briefCn:e.entry?.briefCn||m?.cn||m?.text||"",context:e.contextSentence||"",audioUrl:e.entry?.audioUrl||""}}function c(){let p=r();if(n.value)ta(p,e.lang),Mt(),Ne(`\u5DF2\u79FB\u51FA\u751F\u8BCD\u672C\uFF1A${p}`,"info");else{let v=ne.vocab.activeBookId;Uc(u(v)),Mt();let m=o.value.find(N=>N.id===v)?.name||"\u751F\u8BCD\u672C";Ne(`\u5DF2\u6536\u85CF\u5230\u300C${m}\u300D`,"success")}}function d(p){ea(p),Uc(u(p)),Mt(),e.showBookPicker=!1;let v=o.value.find(m=>m.id===p)?.name||"\u751F\u8BCD\u672C";Ne(`\u5DF2\u4FDD\u5B58\u5230\u300C${v}\u300D`,"success")}return{pop:e,sources:t,starredItem:n,books:o,closeWordPopover:sa,onSpeakWord:s,onSpeakExample:i,onSpeakSentence:a,onTranslateSentence:l,onSwitchSource:f,onToggleStar:c,onSaveToBook:d}},template:`
    <div
      v-if="pop.visible"
      class="tl-popover tl-ignore"
      :class="'tl-pop-' + pop.placement"
      :style="pop.style"
      @click.stop
    >
      <div class="tl-pop-header">
        <div class="tl-pop-word-group">
          <div class="tl-pop-word">{{ pop.entry?.word || pop.word }}</div>
          <div class="tl-pop-meta">
            <span v-if="pop.entry?.reading">{{ pop.entry.reading }}</span>
            <span v-if="pop.entry?.phonetic">{{ pop.entry.phonetic }}</span>
            <span v-for="(tag, idx) in (pop.entry?.tags || [])" :key="idx">\xB7 {{ tag }}</span>
          </div>
          <div v-if="pop.entry?.briefCn" class="tl-pop-brief">{{ pop.entry.briefCn }}</div>
        </div>

        <div class="tl-pop-actions">
          <button type="button" class="tl-icon-btn" @click="onSpeakWord" title="\u6717\u8BFB\u5355\u8BCD">
            <i class="fa-solid fa-volume-high"></i>
          </button>
          <button
            type="button"
            class="tl-icon-btn"
            :class="{ 'tl-star-active': Boolean(starredItem) }"
            @click="onToggleStar"
            :title="starredItem ? '\u53D6\u6D88\u661F\u6807\u6536\u85CF' : '\u52A0\u661F\u6807\u6536\u85CF'"
          >
            <i :class="starredItem ? 'fa-solid fa-star' : 'fa-regular fa-star'"></i>
          </button>
          <button
            type="button"
            class="tl-icon-btn"
            @click="pop.showBookPicker = !pop.showBookPicker"
            title="\u9009\u62E9\u5B58\u5165\u7684\u5355\u8BCD\u672C"
          >
            <i class="fa-solid fa-folder-plus"></i>
          </button>
          <button type="button" class="tl-icon-btn" @click="closeWordPopover" title="\u5173\u95ED">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
      </div>

      <!-- \u5FEB\u6377\u9009\u62E9\u5B58\u5165\u6307\u5B9A\u5355\u8BCD\u672C -->
      <div v-if="pop.showBookPicker" class="tl-book-picker">
        <span class="tl-book-picker-label">\u5B58\u5165\u5355\u8BCD\u672C\uFF1A</span>
        <button
          v-for="b in books"
          :key="b.id"
          type="button"
          class="tl-source-pill"
          :class="{ 'tl-active': starredItem?.bookId === b.id }"
          @click="onSaveToBook(b.id)"
        >
          <i class="fa-solid fa-book"></i> {{ b.name }}
        </button>
      </div>

      <div class="tl-pop-sources">
        <button
          v-for="dict in sources"
          :key="dict.id"
          type="button"
          class="tl-source-pill"
          :class="{ 'tl-active': pop.activeSourceId === dict.id }"
          @click="onSwitchSource(dict.id)"
        >
          {{ dict.name }}
        </button>
      </div>

      <div class="tl-pop-body">
        <div v-if="pop.entry && pop.entry.meanings && pop.entry.meanings.length">
          <div v-for="(m, mi) in pop.entry.meanings" :key="mi" class="tl-meaning-block">
            <div class="tl-pos-badge" :class="'tl-pos-' + (m.posInfo?.tone || 'other')">
              {{ [m.posInfo?.abbr, m.posInfo?.cn].filter(Boolean).join(' ') || m.pos || '\u8BCD\u4E49' }}
            </div>
            <div v-for="(d, di) in m.definitions" :key="di" class="tl-def-item">
              <div v-if="d.cn" class="tl-def-cn">{{ d.cn }}</div>
              <div v-if="d.text" class="tl-def-orig">{{ d.text }}</div>
              <div
                v-if="d.example"
                class="tl-def-example"
                @click="onSpeakExample(d.example)"
                title="\u6717\u8BFB\u4F8B\u53E5"
              >
                <i class="fa-solid fa-volume-high"></i>
                <span>{{ d.example }}</span>
              </div>
            </div>
          </div>
        </div>

        <div v-if="pop.loading" class="tl-def-orig tl-loading-row">
          <i class="fa-solid fa-spinner fa-spin"></i>
          <span>{{ pop.entry?.briefCn ? '\u52A0\u8F7D\u8BE6\u7EC6\u8BCD\u5178...' : '\u67E5\u8BE2\u4E2D...' }}</span>
        </div>

        <div v-else-if="!pop.entry" class="tl-def-orig">
          \u672A\u627E\u5230\u8BCD\u6761\uFF0C\u53EF\u5207\u6362\u300CAI \u7CBE\u8BB2\u300D\u6216\u7FFB\u8BD1\u6574\u53E5
        </div>

        <div v-if="pop.sentenceLoading || pop.sentenceTranslation" class="tl-sentence-box">
          <div class="tl-sentence-orig">{{ pop.contextSentence }}</div>
          <div v-if="pop.sentenceLoading" class="tl-def-orig">
            <i class="fa-solid fa-spinner fa-spin"></i>
          </div>
          <div v-else class="tl-sentence-cn">{{ pop.sentenceTranslation }}</div>
        </div>
      </div>

      <div class="tl-pop-footer">
        <span class="tl-pop-footer-label">\u6574\u53E5</span>
        <div class="tl-pop-footer-actions">
          <button type="button" class="tl-icon-btn" @click="onSpeakSentence" title="\u6717\u8BFB\u6574\u53E5">
            <i class="fa-solid fa-volume-high"></i>
          </button>
          <button type="button" class="tl-icon-btn" @click="onTranslateSentence" title="\u7FFB\u8BD1\u6574\u53E5">
            <i class="fa-solid fa-language"></i>
          </button>
        </div>
      </div>
    </div>
  `});var go=null,cs=null,Jo=null;function ia(){ne.selection.visible=!1,ne.selection.text="",ne.selection.translation="",ne.selection.loading=!1}function vb(e){let t=Q(),n=t.visualViewport?.width||t.innerWidth,o=t.visualViewport?.height||t.innerHeight,r=10;if(n<=640)return e.top<110?{left:`${r}px`,right:`${r}px`,top:`${Math.min(o-90,Math.round(e.bottom+12))}px`}:{left:`${r}px`,right:`${r}px`,bottom:`${Math.max(r,Math.round(o-e.top+12))}px`};let s=310,i=Math.max(r,Math.min(e.left+e.width/2-s/2,n-s-r));return e.top<110?{left:`${Math.round(i)}px`,top:`${Math.min(o-80,Math.round(e.bottom+10))}px`}:{left:`${Math.round(i)}px`,bottom:`${Math.max(r,Math.round(o-e.top+10))}px`}}function _b(){if(!q().enabled){ia();return}let t=Q().getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return;let n=t.toString().replace(/\s+/g," ").trim();if(n.length<2)return;let o=t.getRangeAt(0),r=o.commonAncestorContainer.nodeType===1?o.commonAncestorContainer:o.commonAncestorContainer.parentElement;if(!r||!r.closest(".mes_text")||r.closest(".tl-trans-block, .tl-mes-footer"))return;let s=o.getBoundingClientRect();!s||s.width===0&&s.height===0||(ne.selection.text=n,ne.selection.lang=q().targetLang||"en",ne.selection.translation="",ne.selection.loading=!1,ne.selection.style=vb(s),ne.selection.visible=!0)}function Yh(){Yc();let e=he();go=t=>{t.target?.closest?.(".tl-sel-bar, .tl-popover, .tl-modal-backdrop")||(Jo&&clearTimeout(Jo),Jo=setTimeout(_b,70))},cs=t=>{ne.selection.visible&&!t.target?.closest?.(".tl-sel-bar")&&ia()},e.addEventListener("mouseup",go,!1),e.addEventListener("touchend",go,!1),e.addEventListener("mousedown",cs,!1)}function Yc(){Jo&&(clearTimeout(Jo),Jo=null),ia();let e=he();go&&(e.removeEventListener("mouseup",go,!1),e.removeEventListener("touchend",go,!1),go=null),cs&&(e.removeEventListener("mousedown",cs,!1),cs=null)}var Qh=at({name:"SelectionBar",setup(){let e=ne.selection;async function t(){if(!(!e.text||e.loading)){e.loading=!0,e.translation="";try{e.translation=await mt(e.text,{from:e.lang,to:"zh-CN"})}catch(r){e.translation=`\u7FFB\u8BD1\u5931\u8D25\uFF1A${r?.message||"\u7F51\u7EDC\u5F02\u5E38"}`}finally{e.loading=!1}}}function n(){e.text&&on(e.text,{lang:e.lang}).catch(()=>{})}async function o(){try{await Q().navigator.clipboard.writeText(e.text),Ne("\u5DF2\u590D\u5236\u9009\u4E2D\u6587\u672C","success")}catch{Ne("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u590D\u5236","warning")}}return{sel:e,onTranslate:t,onSpeak:n,onCopy:o,closeSelectionBar:ia}},template:`
    <div v-if="sel.visible" class="tl-sel-bar tl-ignore" :style="sel.style" @click.stop>
      <div class="tl-sel-actions">
        <button type="button" class="tl-icon-btn" @click="onTranslate" title="\u7FFB\u8BD1">
          <i class="fa-solid fa-language"></i>
        </button>
        <button type="button" class="tl-icon-btn" @click="onSpeak" title="\u6717\u8BFB">
          <i class="fa-solid fa-volume-high"></i>
        </button>
        <button type="button" class="tl-icon-btn" @click="onCopy" title="\u590D\u5236">
          <i class="fa-regular fa-copy"></i>
        </button>
        <button type="button" class="tl-icon-btn" @click="closeSelectionBar" title="\u5173\u95ED">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
      <div v-if="sel.loading || sel.translation" class="tl-sel-result">
        <span v-if="sel.loading"><i class="fa-solid fa-spinner fa-spin"></i></span>
        <span v-else>{{ sel.translation }}</span>
      </div>
    </div>
  `});var Zh=at({name:"VocabBookView",setup(){let e=_t("all"),t=_t("all"),n=_t(""),o=_t(""),r=_t(!1),s=Ue(()=>ne.vocab.books||[]),i=Ue(()=>(ne.vocab.items||[]).length),a=Ue(()=>ne.vocab.activeBookId),l=Ue(()=>yo()),f=Ue(()=>{let y=n.value.trim().toLowerCase();return(ne.vocab.items||[]).filter(g=>!(e.value!=="all"&&g.bookId!==e.value||t.value!=="all"&&g.lang!==t.value||y&&!`${g.word} ${g.briefCn} ${g.reading} ${g.context}`.toLowerCase().includes(y)))});function u(y){return(ne.vocab.items||[]).filter(g=>g.bookId===y).length}function c(){let y=o.value.trim();if(!y)return;let g=kh(y);g&&(Mt(),e.value=g.id,o.value="",r.value=!1,Ne(`\u5DF2\u65B0\u5EFA\u5355\u8BCD\u672C\u300C${g.name}\u300D`,"success"))}function d(y){ea(y),Mt(),Ne("\u5DF2\u8BBE\u4E3A\u9ED8\u8BA4\u6536\u85CF\u5355\u8BCD\u672C","success")}function p(y){if(s.value.length<=1){Ne("\u81F3\u5C11\u4FDD\u7559\u4E00\u4E2A\u5355\u8BCD\u672C","warning");return}Rh(y.id),Mt(),e.value===y.id&&(e.value="all"),Ne(`\u5DF2\u5220\u9664\u300C${y.name}\u300D\uFF0C\u8BCD\u6761\u5DF2\u4FDD\u7559\u5230\u9ED8\u8BA4\u672C`,"info")}function v(y,g){Vh(y.id,g.target.value),Mt(),Ne("\u5DF2\u79FB\u52A8\u81F3\u76EE\u6807\u5355\u8BCD\u672C","success")}function m(y){ta(y.id),Mt()}function N(y){jn(y.word,{lang:y.lang,audioUrl:y.audioUrl}).catch(()=>{})}function w(y){y.context&&on(y.context,{lang:y.lang}).catch(()=>{})}async function b(){try{await Q().navigator.clipboard.writeText(Ph()),Ne("\u751F\u8BCD\u672C JSON \u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F","success")}catch{Ne("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u526A\u8D34\u677F\u6743\u9650","warning")}}function E(){let g=Q().prompt("\u8BF7\u7C98\u8D34\u4E4B\u524D\u5BFC\u51FA\u7684\u751F\u8BCD\u672C JSON\uFF1A");if(g)try{let x=Mh(g);Mt(),Ne(`\u5BFC\u5165\u6210\u529F\uFF0C\u5F53\u524D\u5171 ${x} \u6761\u751F\u8BCD`,"success")}catch(x){Ne(`\u5BFC\u5165\u5931\u8D25\uFF1A${x?.message||"\u683C\u5F0F\u9519\u8BEF"}`,"error")}}return{selectedBookId:e,selectedLang:t,searchQuery:n,newBookName:o,showCreateBook:r,books:s,totalCount:i,activeBookId:a,languages:l,filteredItems:f,countByBook:u,onCreateBook:c,onSetDefaultBook:d,onDeleteBook:p,onMoveItem:v,onRemoveItem:m,onSpeakItem:N,onSpeakContext:w,onExport:b,onImport:E}},template:`
    <div class="tl-vocab-wrap">
      <!-- \u5355\u8BCD\u672C\u6A2A\u5411\u6807\u7B7E\u680F -->
      <div class="tl-book-bar">
        <button
          type="button"
          class="tl-source-pill"
          :class="{ 'tl-active': selectedBookId === 'all' }"
          @click="selectedBookId = 'all'"
        >
          \u5168\u90E8 ({{ totalCount }})
        </button>
        <button
          v-for="b in books"
          :key="b.id"
          type="button"
          class="tl-source-pill"
          :class="{ 'tl-active': selectedBookId === b.id }"
          @click="selectedBookId = b.id"
        >
          <i v-if="b.id === activeBookId" class="fa-solid fa-star"></i>
          {{ b.name }} ({{ countByBook(b.id) }})
        </button>
        <button type="button" class="tl-source-pill" @click="showCreateBook = !showCreateBook">
          <i class="fa-solid fa-plus"></i> \u65B0\u5EFA\u672C
        </button>
      </div>

      <div v-if="showCreateBook" class="tl-inline-form">
        <input
          v-model="newBookName"
          type="text"
          class="tl-input"
          placeholder="\u8F93\u5165\u5355\u8BCD\u672C\u540D\u79F0"
          @keyup.enter="onCreateBook"
        />
        <button type="button" class="tl-btn tl-btn-primary" @click="onCreateBook">\u521B\u5EFA</button>
      </div>

      <div v-if="selectedBookId !== 'all'" class="tl-book-manage-row">
        <button
          v-if="selectedBookId !== activeBookId"
          type="button"
          class="tl-icon-btn"
          @click="onSetDefaultBook(selectedBookId)"
          title="\u8BBE\u4E3A\u9ED8\u8BA4\u6536\u85CF\u672C"
        >
          <i class="fa-regular fa-star"></i><span>\u8BBE\u4E3A\u9ED8\u8BA4</span>
        </button>
        <span v-else class="tl-hint" style="margin:0;">
          <i class="fa-solid fa-star"></i> \u9ED8\u8BA4\u672C
        </span>
        <button
          v-if="books.length > 1"
          type="button"
          class="tl-icon-btn"
          @click="onDeleteBook(books.find(b => b.id === selectedBookId))"
          title="\u5220\u9664\u5F53\u524D\u5355\u8BCD\u672C"
        >
          <i class="fa-regular fa-trash-can"></i>
        </button>
      </div>

      <!-- \u641C\u7D22\u4E0E\u8BED\u79CD\u8FC7\u6EE4 -->
      <div class="tl-vocab-filters">
        <input
          v-model="searchQuery"
          type="text"
          class="tl-input"
          placeholder="\u641C\u7D22\u5355\u8BCD\u3001\u91CA\u4E49\u6216\u539F\u53E5..."
        />
        <select v-model="selectedLang" class="tl-select tl-lang-filter">
          <option value="all">\u5168\u90E8\u8BED\u79CD</option>
          <option v-for="l in languages" :key="l.code" :value="l.code">{{ l.name }}</option>
        </select>
      </div>

      <!-- \u751F\u8BCD\u5217\u8868 -->
      <div v-if="filteredItems.length === 0" class="tl-empty-state">
        <i class="fa-regular fa-star"></i>
        <div>\u6682\u65E0\u6536\u85CF\u7684\u5355\u8BCD</div>
        <div class="tl-hint">\u70B9\u6309\u804A\u5929\u91CC\u7684\u4EFB\u610F\u5916\u8BED\u5355\u8BCD\uFF0C\u70B9\u51FB\u661F\u6807\u5373\u53EF\u52A0\u5165\u751F\u8BCD\u672C</div>
      </div>

      <div v-else class="tl-vocab-list">
        <div v-for="item in filteredItems" :key="item.id" class="tl-vocab-card">
          <div class="tl-vocab-card-top">
            <div class="tl-vocab-word-main">
              <span class="tl-vocab-word">{{ item.word }}</span>
              <span v-if="item.reading || item.phonetic" class="tl-vocab-meta">
                {{ item.reading || item.phonetic }}
              </span>
              <span v-if="item.pos" class="tl-pos-badge tl-pos-other" style="margin:0;">{{ item.pos }}</span>
            </div>
            <div class="tl-vocab-actions">
              <button type="button" class="tl-icon-btn" @click="onSpeakItem(item)" title="\u6717\u8BFB\u5355\u8BCD">
                <i class="fa-solid fa-volume-high"></i>
              </button>
              <button type="button" class="tl-icon-btn" @click="onRemoveItem(item)" title="\u79FB\u51FA\u751F\u8BCD\u672C">
                <i class="fa-regular fa-trash-can"></i>
              </button>
            </div>
          </div>

          <div v-if="item.briefCn" class="tl-vocab-cn">{{ item.briefCn }}</div>

          <div v-if="item.context" class="tl-vocab-ctx" @click="onSpeakContext(item)" title="\u70B9\u51FB\u6717\u8BFB\u539F\u53E5">
            <i class="fa-solid fa-volume-high"></i>
            <span>{{ item.context }}</span>
          </div>

          <div class="tl-vocab-card-foot">
            <span class="tl-hint" style="margin:0;">\u8BED\u79CD\uFF1A{{ item.lang.toUpperCase() }}</span>
            <select class="tl-select tl-mini-select" :value="item.bookId" @change="onMoveItem(item, $event)">
              <option v-for="b in books" :key="b.id" :value="b.id">{{ b.name }}</option>
            </select>
          </div>
        </div>
      </div>

      <div class="tl-vocab-io">
        <button type="button" class="tl-icon-btn" @click="onExport" title="\u5BFC\u51FA JSON">
          <i class="fa-solid fa-file-export"></i>
        </button>
        <button type="button" class="tl-icon-btn" @click="onImport" title="\u5BFC\u5165 JSON">
          <i class="fa-solid fa-file-import"></i>
        </button>
      </div>
    </div>
  `});var yb="tavern_language_offline_dicts",Qo="dicts",nm="en-core",om="v1",bb=["https://fastly.jsdelivr.net/gh/cone97218-alt/language@main/data/dict-en-core.tsv","https://cdn.jsdelivr.net/gh/cone97218-alt/language@main/data/dict-en-core.tsv","https://raw.githubusercontent.com/cone97218-alt/language/main/data/dict-en-core.tsv"],pt=new Map,aa=new Map,us="idle",Qc=0,rm="",sm=0,fs=null,Zc=new Set;function Yo(e,t=""){us=e,rm=t,e==="error"&&(sm=Date.now());let n=Eo();Zc.forEach(o=>{try{o(n)}catch{}})}function Eo(){return{status:us,count:Qc,error:rm}}function im(e){return Zc.add(e),()=>Zc.delete(e)}function am(){return new Promise((e,t)=>{let n=Q().indexedDB;if(!n){t(new Error("\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 IndexedDB"));return}let o=n.open(yb,1);o.onupgradeneeded=()=>{let r=o.result;r.objectStoreNames.contains(Qo)||r.createObjectStore(Qo,{keyPath:"id"})},o.onsuccess=()=>e(o.result),o.onerror=()=>t(o.error||new Error("\u6253\u5F00\u79BB\u7EBF\u8BCD\u5E93\u6570\u636E\u5E93\u5931\u8D25"))})}async function Nb(){let e=await am();return new Promise((t,n)=>{let r=e.transaction(Qo,"readonly").objectStore(Qo).get(nm);r.onsuccess=()=>{e.close(),t(r.result||null)},r.onerror=()=>{e.close(),n(r.error)}})}async function Sb(e,t){let n=await am();return new Promise((o,r)=>{let s=n.transaction(Qo,"readwrite");s.objectStore(Qo).put({id:nm,version:om,count:t,text:e,updatedAt:Date.now()}),s.oncomplete=()=>{n.close(),o()},s.onerror=()=>{n.close(),r(s.error)}})}function em(e){pt.clear(),aa.clear();let t=e.split(`
`),n=!1;for(let o=0;o<t.length;o++){let r=t[o];if(!r||r.charCodeAt(0)===35)continue;if(r==="===LEMMA==="){n=!0;continue}let s=r.indexOf("	");if(s<=0)continue;let i=r.slice(0,s),a=r.slice(s+1);n?aa.set(i,a):pt.set(i,a)}return Qc=pt.size,Qc}async function xb(){let e=bb.map(async t=>{let n=await fetch(t,{cache:"default"});if(!n.ok)throw new Error(`HTTP ${n.status}`);let o=await n.text();if(!o.startsWith("#v1")||!o.includes("===LEMMA==="))throw new Error("\u8BCD\u5E93\u6570\u636E\u683C\u5F0F\u65E0\u6548");return o});return Promise.any(e)}function ps({forceDownload:e=!1}={}){return!e&&us==="ready"&&pt.size>0?Promise.resolve(Eo()):(!e&&fs||(fs=(async()=>{try{if(!e){Yo("loading");try{let o=await Nb();if(o&&o.version===om&&typeof o.text=="string"&&o.text.length>1e4&&(em(o.text),pt.size>0))return Yo("ready"),Eo()}catch{}}Yo("downloading");let t=await xb(),n=em(t);return n>0?(Sb(t,n).catch(()=>{}),Yo("ready")):Yo("error","\u8BCD\u5E93\u4E3A\u7A7A"),Eo()}catch(t){return Yo("error",t?.message||"\u4E0B\u8F7D\u5931\u8D25"),Eo()}finally{fs=null}})()),fs)}var Tb={n:"noun",pl:"noun",v:"verb",vt:"verb",vi:"verb",aux:"verb",modal:"verb",a:"adjective",adj:"adjective",ad:"adverb",adv:"adverb",prep:"preposition",conj:"conjunction",pron:"pronoun",int:"interjection",interj:"interjection",art:"article",num:"numeral",det:"determiner",abbr:"noun"};function wb(e){let t=String(e||"").split("\\n").map(r=>r.trim()).filter(Boolean),n=new Map,o="";for(let r of t){let s="",i=r,a=r.match(/^([a-z]{1,6})\.(?:\/[a-z]{1,6}\.)*\s+(.+)$/i);a&&(s=a[1].toLowerCase(),i=a[2].trim()),o||(o=i);let l=Tb[s]||s||"other",f=l==="other"?{abbr:"\u91CA\u4E49",cn:"",tone:"other"}:Be(l),u=f.abbr||l;n.has(u)||n.set(u,{pos:l,posInfo:f,definitions:[]}),n.get(u).definitions.push({cn:i,text:"",example:""})}return{briefCn:o,meanings:[...n.values()]}}function Ob(e){let t=[],n=o=>{o&&o.length>=2&&o!==e&&!t.includes(o)&&t.push(o)};if((e.endsWith("'s")||e.endsWith("\u2019s"))&&n(e.slice(0,-2)),(e.endsWith("n't")||e.endsWith("n\u2019t"))&&n(e.slice(0,-3)),e.endsWith("ies")&&e.length>4&&n(e.slice(0,-3)+"y"),e.endsWith("ves")&&e.length>4&&(n(e.slice(0,-3)+"f"),n(e.slice(0,-3)+"fe")),e.endsWith("es")&&e.length>3&&n(e.slice(0,-2)),e.endsWith("s")&&!e.endsWith("ss")&&e.length>3&&n(e.slice(0,-1)),e.endsWith("ied")&&e.length>4&&n(e.slice(0,-3)+"y"),e.endsWith("ed")&&e.length>4){let o=e.slice(0,-2);o.length>=3&&o[o.length-1]===o[o.length-2]&&n(o.slice(0,-1)),n(o),n(o+"e")}if(e.endsWith("ying")&&e.length>5&&n(e.slice(0,-4)+"ie"),e.endsWith("ing")&&e.length>5){let o=e.slice(0,-3);o.length>=3&&o[o.length-1]===o[o.length-2]&&n(o.slice(0,-1)),n(o),n(o+"e")}if(e.endsWith("ier")&&e.length>4&&n(e.slice(0,-3)+"y"),e.endsWith("iest")&&e.length>5&&n(e.slice(0,-4)+"y"),e.endsWith("er")&&e.length>4){let o=e.slice(0,-2);o.length>=3&&o[o.length-1]===o[o.length-2]&&n(o.slice(0,-1)),n(o),n(o+"e")}if(e.endsWith("est")&&e.length>5){let o=e.slice(0,-3);o.length>=3&&o[o.length-1]===o[o.length-2]&&n(o.slice(0,-1)),n(o),n(o+"e")}return e.endsWith("ily")&&e.length>5?n(e.slice(0,-3)+"y"):e.endsWith("ly")&&e.length>4&&(n(e.slice(0,-2)),n(e.slice(0,-2)+"e")),t}function Cb(e){let t=String(e||"").trim().toLowerCase().replace(/^['’]+|['’]+$/g,"");if(!t)return null;if(pt.has(t))return{matchedWord:t,raw:pt.get(t),isLemma:!1};let n=aa.get(t);if(n&&pt.has(n))return{matchedWord:n,raw:pt.get(n),isLemma:!0};let o=Ob(t);for(let r of o){if(pt.has(r))return{matchedWord:r,raw:pt.get(r),isLemma:!0};let s=aa.get(r);if(s&&pt.has(s))return{matchedWord:s,raw:pt.get(s),isLemma:!0}}return null}function tm(e){if(pt.size===0)return(us==="idle"||us==="error"&&Date.now()-sm>15e3)&&ps().catch(()=>{}),null;let t=Cb(e);if(!t)return null;let n=t.raw.indexOf("	"),o=n>=0?t.raw.slice(0,n).trim():"",r=n>=0?t.raw.slice(n+1):t.raw,{briefCn:s,meanings:i}=wb(r);return i.length===0?null:{word:e,phonetic:o?`/${o}/`:"",reading:"",audioUrl:"",briefCn:s,tags:t.isLemma?[`\u539F\u5F62 ${t.matchedWord}`]:[],meanings:i,sourceId:"offline-en",sourceName:"\u672C\u5730\u8BCD\u5178"}}var XS=ut({id:"offline-en",name:"\u672C\u5730\u8BCD\u5178",description:"\u79BB\u7EBF 3 \u4E07\u6838\u5FC3\u82F1\u8BED\u8BCD\u5E93\uFF0C0ms \u77AC\u5F00\uFF0C\u65E0\u9700\u8054\u7F51",languages:["en"],isLocal:!0,lookupSync(e){return tm(e)},async lookup(e){return tm(e)}});var Ab=["details","blockquote","table","thinking","status",".status-bar","em","strong"],lm=at({name:"SettingsModal",components:{VocabBookView:Zh},setup(){let e=ne.modal,t=qt(Eo()),n=im(x=>{t.status=x.status,t.count=x.count,t.error=x.error});Fr(()=>n());let o=Ue(()=>t.status==="ready"?`\u5DF2\u5C31\u7EEA \xB7 ${t.count.toLocaleString()} \u8BCD`:t.status==="downloading"?"\u4E0B\u8F7D\u4E2D...":t.status==="loading"?"\u52A0\u8F7D\u4E2D...":t.status==="error"?`\u672A\u5C31\u7EEA \xB7 ${t.error||"\u7F51\u7EDC\u5F02\u5E38"}`:"\u672A\u52A0\u8F7D");async function r(){if(t.status==="downloading")return;let x=await ps({forceDownload:!0});x.status==="ready"?Ne(`\u672C\u5730\u8BCD\u5E93\u5DF2\u66F4\u65B0\uFF08${x.count.toLocaleString()} \u8BCD\uFF09`,"success"):Ne(`\u672C\u5730\u8BCD\u5E93\u4E0B\u8F7D\u5931\u8D25\uFF1A${x.error||"\u8BF7\u68C0\u67E5\u7F51\u7EDC"}`,"error")}let s=qt({enabled:!0,targetLang:"en",theme:"tavern",promptInjection:{enabled:!0,level:"B1",promptText:"",depth:0},dictionaryChains:{},autoTranslateDict:!0,autoSpeakWord:!1,translator:"google",customAi:{baseUrl:"",apiKey:"",model:""},tts:{engine:"auto",rate:1,enAccent:"us"},ui:{showWordUnderline:!0,autoShowMesButtons:!0,autoTranslateNewMessage:!1},excludeText:""});function i(){let x=JSON.parse(JSON.stringify(q()));Object.assign(s,x),s.promptInjection.promptText=ga(x),s.excludeText=nr(x.excludeSelectors).join(", ")}Lo(()=>e.visible,x=>{x&&i()},{immediate:!0});let a=Ue(()=>yo()),l=Ue(()=>ys()),f=Ue(()=>ot(s.targetLang)),u=Ue(()=>f.value?.levels||[]),c=Ue(()=>{let x=s.targetLang,C=s.dictionaryChains?.[x];return Array.isArray(C)&&C.length>0?C:qo(x)}),d=Ue(()=>{let x=oa(s.targetLang),C=c.value;return[...C.map(S=>x.find(T=>T.id===S)).filter(Boolean),...x.filter(S=>!C.includes(S.id))]});function p(){let x=u.value;x.length&&!x.some(C=>C.id===s.promptInjection.level)&&(s.promptInjection.level=x[1]?.id||x[0].id),s.promptInjection.promptText=rr(s.targetLang,s.promptInjection.level)}function v(){s.promptInjection.promptText=rr(s.targetLang,s.promptInjection.level)}function m(){s.promptInjection.promptText=rr(s.targetLang,s.promptInjection.level)}function N(x){return c.value.includes(x)}function w(x,C){let S=s.targetLang,T=[...c.value];if(C&&!T.includes(x))T.push(x);else if(!C){let I=T.indexOf(x);I>=0&&T.splice(I,1)}s.dictionaryChains={...s.dictionaryChains,[S]:T}}function b(x,C){let S=s.targetLang,T=[...c.value],I=T.indexOf(x),P=I+C;I>=0&&P>=0&&P<T.length&&([T[I],T[P]]=[T[P],T[I]],s.dictionaryChains={...s.dictionaryChains,[S]:T})}function E(x){let C=nr(s.excludeText);C.includes(x)||(C.push(x),s.excludeText=C.join(", "))}function y(){Kh(),df(),Ne("\u7F13\u5B58\u5DF2\u6E05\u7406","success")}function g(){let x=JSON.parse(JSON.stringify(s));x.excludeSelectors=nr(s.excludeText),x.tts.rate=Number(s.tts.rate)||1,delete x.excludeText,gs(x),rs(),Bc(),Ne("\u8BBE\u7F6E\u5DF2\u4FDD\u5B58","success")}return{VERSION:tr,QUICK_EXCLUDE_CHIPS:Ab,modal:e,draft:s,languages:a,translators:l,currentLangDef:f,currentLevels:u,orderedDictionaries:d,closeModal:Bc,onLangChange:p,onLevelChange:v,onResetPrompt:m,isDictEnabled:N,toggleDict:w,moveDict:b,addExcludeChip:E,offlineDict:t,offlineStatusText:o,onRefreshOfflineDict:r,onClearCache:y,onSave:g}},template:`
    <div v-if="modal.visible" class="tl-modal-backdrop tl-ignore" @click.self="closeModal">
      <div class="tl-modal">
        <div class="tl-modal-header">
          <div class="tl-modal-title">
            <i class="fa-solid fa-language"></i>
            <span>\u5916\u8BED\u5B66\u4E60</span>
            <span class="tl-modal-version">v{{ VERSION }}</span>
          </div>
          <button type="button" class="tl-icon-btn" @click="closeModal" title="\u5173\u95ED">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div class="tl-tabs">
          <button type="button" class="tl-tab" :class="{ 'tl-active': modal.activeTab === 'vocab' }" @click="modal.activeTab = 'vocab'">\u751F\u8BCD\u672C</button>
          <button type="button" class="tl-tab" :class="{ 'tl-active': modal.activeTab === 'general' }" @click="modal.activeTab = 'general'">\u57FA\u7840</button>
          <button type="button" class="tl-tab" :class="{ 'tl-active': modal.activeTab === 'dict' }" @click="modal.activeTab = 'dict'">\u8BCD\u5178</button>
          <button type="button" class="tl-tab" :class="{ 'tl-active': modal.activeTab === 'exclude' }" @click="modal.activeTab = 'exclude'">\u6392\u9664</button>
        </div>

        <div class="tl-modal-body">
          <!-- Tab 0: \u751F\u8BCD\u672C -->
          <VocabBookView v-if="modal.activeTab === 'vocab'" />

          <!-- Tab 1: \u57FA\u7840 -->
          <div v-else-if="modal.activeTab === 'general'">
            <div class="tl-field-row">
              <span class="tl-label" style="margin:0;">\u542F\u7528\u63D2\u4EF6</span>
              <input type="checkbox" v-model="draft.enabled" />
            </div>

            <div class="tl-field">
              <label class="tl-label">\u5B66\u4E60\u8BED\u79CD</label>
              <select class="tl-select" v-model="draft.targetLang" @change="onLangChange">
                <option v-for="l in languages" :key="l.code" :value="l.code">{{ l.name }}</option>
              </select>
            </div>

            <div class="tl-field">
              <label class="tl-label">\u754C\u9762\u4E3B\u9898</label>
              <select class="tl-select" v-model="draft.theme">
                <option value="tavern">\u8DDF\u968F\u9152\u9986</option>
                <option value="light">\u65E5\u95F4</option>
                <option value="dark">\u591C\u95F4</option>
              </select>
            </div>

            <div class="tl-field-row">
              <span class="tl-label" style="margin:0;">\u81EA\u52A8\u6CE8\u5165\u5916\u8BED\u63D0\u793A\u8BCD</span>
              <input type="checkbox" v-model="draft.promptInjection.enabled" />
            </div>

            <div class="tl-field" :style="{ opacity: draft.promptInjection.enabled ? 1 : 0.45 }">
              <label class="tl-label">\u8BED\u8A00\u96BE\u5EA6</label>
              <select class="tl-select" v-model="draft.promptInjection.level" @change="onLevelChange">
                <option v-for="lv in currentLevels" :key="lv.id" :value="lv.id">{{ lv.label }}</option>
              </select>
            </div>

            <div class="tl-field" :style="{ opacity: draft.promptInjection.enabled ? 1 : 0.45 }">
              <div class="tl-label-row">
                <label class="tl-label" style="margin:0;">\u6CE8\u5165\u63D0\u793A\u8BCD\u5185\u5BB9</label>
                <button type="button" class="tl-icon-btn" @click="onResetPrompt" title="\u6062\u590D\u9ED8\u8BA4\u63D0\u793A\u8BCD">
                  <i class="fa-solid fa-rotate-left"></i>
                </button>
              </div>
              <textarea
                class="tl-textarea tl-prompt-textarea"
                v-model="draft.promptInjection.promptText"
                placeholder="\u8F93\u5165\u8981\u6CE8\u5165\u7ED9 AI \u7684\u5916\u8BED\u56DE\u590D\u63D0\u793A\u8BCD"
              ></textarea>
            </div>

            <div class="tl-field-row">
              <span class="tl-label" style="margin:0;">\u8F93\u51FA\u540E\u81EA\u52A8\u9010\u6BB5\u53CC\u8BED\u7FFB\u8BD1</span>
              <input type="checkbox" v-model="draft.ui.autoTranslateNewMessage" />
            </div>

            <div class="tl-field-row">
              <span class="tl-label" style="margin:0;">\u60AC\u505C\u4E0B\u5212\u7EBF</span>
              <input type="checkbox" v-model="draft.ui.showWordUnderline" />
            </div>

            <div class="tl-field-row">
              <span class="tl-label" style="margin:0;">\u6D88\u606F\u5E95\u90E8\u7FFB\u8BD1\u4E0E\u6717\u8BFB</span>
              <input type="checkbox" v-model="draft.ui.autoShowMesButtons" />
            </div>
          </div>

          <!-- Tab 2: \u8BCD\u5178\u4E0E\u7FFB\u8BD1 -->
          <div v-else-if="modal.activeTab === 'dict'">
            <div v-if="draft.targetLang === 'en'" class="tl-field-row">
              <div style="min-width:0;">
                <div class="tl-label" style="margin:0;">\u672C\u5730\u79BB\u7EBF\u82F1\u8BED\u8BCD\u5E93</div>
                <div class="tl-dict-row-desc">{{ offlineStatusText }}</div>
              </div>
              <button
                type="button"
                class="tl-icon-btn"
                :disabled="offlineDict.status === 'downloading'"
                @click="onRefreshOfflineDict"
                title="\u91CD\u65B0\u4E0B\u8F7D\u79BB\u7EBF\u8BCD\u5E93"
              >
                <i class="fa-solid fa-rotate" :class="{ 'fa-spin': offlineDict.status === 'downloading' || offlineDict.status === 'loading' }"></i>
              </button>
            </div>

            <div class="tl-field">
              <label class="tl-label">\u8BCD\u5178\u4F18\u5148\u7EA7</label>
              <div class="tl-dict-list">
                <div v-for="(d, idx) in orderedDictionaries" :key="d.id" class="tl-dict-row">
                  <input
                    type="checkbox"
                    :checked="isDictEnabled(d.id)"
                    @change="toggleDict(d.id, $event.target.checked)"
                  />
                  <div class="tl-dict-row-info">
                    <div class="tl-dict-row-name">{{ d.name }}</div>
                    <div class="tl-dict-row-desc">{{ d.description }}</div>
                  </div>
                  <div v-if="isDictEnabled(d.id)" class="tl-dict-row-actions">
                    <button type="button" class="tl-icon-btn" :disabled="idx === 0" @click="moveDict(d.id, -1)" title="\u4E0A\u79FB">
                      <i class="fa-solid fa-chevron-up"></i>
                    </button>
                    <button type="button" class="tl-icon-btn" @click="moveDict(d.id, 1)" title="\u4E0B\u79FB">
                      <i class="fa-solid fa-chevron-down"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div class="tl-field-row">
              <span class="tl-label" style="margin:0;">\u91CA\u4E49\u81EA\u52A8\u8865\u5168\u4E2D\u6587</span>
              <input type="checkbox" v-model="draft.autoTranslateDict" />
            </div>

            <div class="tl-field-row">
              <span class="tl-label" style="margin:0;">\u70B9\u8BCD\u81EA\u52A8\u53D1\u97F3</span>
              <input type="checkbox" v-model="draft.autoSpeakWord" />
            </div>

            <div class="tl-field">
              <label class="tl-label">\u7FFB\u8BD1\u5F15\u64CE</label>
              <select class="tl-select" v-model="draft.translator">
                <option v-for="t in translators" :key="t.id" :value="t.id">{{ t.name }}</option>
              </select>
            </div>

            <div class="tl-field">
              <label class="tl-label">\u81EA\u5B9A\u4E49 AI \u63A5\u53E3</label>
              <input type="text" class="tl-input" style="margin-bottom:6px;" v-model="draft.customAi.baseUrl" placeholder="Base URL" />
              <input type="password" class="tl-input" style="margin-bottom:6px;" v-model="draft.customAi.apiKey" placeholder="API Key" />
              <input type="text" class="tl-input" v-model="draft.customAi.model" placeholder="\u6A21\u578B\u540D\u79F0" />
            </div>

            <div class="tl-field">
              <label class="tl-label">\u6717\u8BFB\u8BBE\u7F6E</label>
              <div class="tl-tts-grid">
                <select class="tl-select" v-model="draft.tts.engine">
                  <option value="auto">\u81EA\u52A8</option>
                  <option value="webspeech">\u6D4F\u89C8\u5668\u8BED\u97F3</option>
                  <option value="youdao">\u6709\u9053\u8BED\u97F3</option>
                </select>
                <select class="tl-select" v-model="draft.tts.enAccent">
                  <option value="us">\u7F8E\u5F0F\u82F1\u8BED</option>
                  <option value="uk">\u82F1\u5F0F\u82F1\u8BED</option>
                </select>
                <select class="tl-select" v-model.number="draft.tts.rate">
                  <option :value="0.7">0.7x</option>
                  <option :value="0.85">0.85x</option>
                  <option :value="1">1.0x</option>
                  <option :value="1.2">1.2x</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Tab 3: \u6392\u9664\u6807\u7B7E -->
          <div v-else>
            <div class="tl-field">
              <label class="tl-label">\u6392\u9664\u6807\u7B7E\u4E0E\u9009\u62E9\u5668</label>
              <textarea
                class="tl-textarea"
                v-model="draft.excludeText"
                placeholder="\u9017\u53F7\u6216\u6362\u884C\u5206\u9694\uFF0C\u5982 code, pre, details, .status-bar"
              ></textarea>
              <div class="tl-chips">
                <button
                  v-for="chip in QUICK_EXCLUDE_CHIPS"
                  :key="chip"
                  type="button"
                  class="tl-chip"
                  @click="addExcludeChip(chip)"
                >
                  <i class="fa-solid fa-plus"></i><span>{{ chip }}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div v-if="modal.activeTab !== 'vocab'" class="tl-modal-footer">
          <button type="button" class="tl-icon-btn" @click="onClearCache" title="\u6E05\u7406\u7F13\u5B58">
            <i class="fa-solid fa-broom"></i>
          </button>
          <div style="flex:1;"></div>
          <button type="button" class="tl-btn" @click="closeModal">\u53D6\u6D88</button>
          <button type="button" class="tl-btn tl-btn-primary" @click="onSave">\u4FDD\u5B58</button>
        </div>
      </div>
    </div>
  `});var cm="tl-vue-root",ds=null,Bn=null,Db=at({name:"TavernLanguageRoot",components:{WordPopover:Jh,SelectionBar:Qh,SettingsModal:lm},template:`
    <WordPopover />
    <SelectionBar />
    <SettingsModal />
  `});function fm(){ef();let e=he();Bn=e.createElement("div"),Bn.id=cm,Bn.className="tl-ignore",e.body.appendChild(Bn),ds=Kr(Db),ds.mount(Bn)}function ef(){if(ds){try{ds.unmount()}catch{}ds=null}Bn&&(Bn.remove(),Bn=null);let e=he().getElementById(cm);e&&e.remove()}var um=/([A-Za-z]+(?:['’][A-Za-z]+)?(?:-[A-Za-z]+)*)/g,px=xn({code:"en",name:"\u82F1\u8BED",nativeName:"English",bcp47:"en-US",googleCode:"en",wiktionaryLang:"English",youdaoLang:"en",defaultDictionaries:["offline-en","google-dict","free-dict","wiktionary","ai-context"],levels:[{id:"A2",label:"A2 \u521D\u7EA7",desc:"Use simple A2-level English with short, clear sentences and high-frequency daily vocabulary."},{id:"B1",label:"B1 \u4E2D\u7EA7",desc:"Use natural B1-level intermediate English with everyday expressions and moderate sentence complexity."},{id:"B2",label:"B2 \u4E2D\u9AD8\u7EA7",desc:"Use rich, idiomatic B2-level upper-intermediate English with nuanced phrasing."},{id:"C1",label:"C1 \u9AD8\u7EA7",desc:"Use sophisticated C1-level advanced English with vivid literary vocabulary and natural idioms."},{id:"native",label:"\u6BCD\u8BED\u7EA7",desc:"Use completely natural, authentic native-level English matching the character and setting."}],tokenize(e){let t=[],n=0;um.lastIndex=0;let o;for(;(o=um.exec(e))!==null;){o.index>n&&t.push({text:e.slice(n,o.index),isWord:!1});let r=o[0];t.push({text:r,lookup:r.replace(/’/g,"'"),isWord:r.length>=1}),n=o.index+r.length}return n<e.length&&t.push({text:e.slice(n),isWord:!1}),t},buildPrompt(e,t){return["[Language Learning Mode: English]","Write your ENTIRE response strictly in English (dialogue, narration, actions, and thoughts). Do not translate into Chinese unless explicitly asked in-character.",(this.levels.find(o=>o.id===e)||this.levels[1]).desc,t?`Additional preference: ${t}`:""].filter(Boolean).join(`
`)}});var Ib=/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF\u3400-\u4DBFー]/,pm=/([\u4E00-\u9FFF\u3400-\u4DBF]+[\u3040-\u309F]*|[\u30A0-\u30FFー]+|[\u3040-\u309F]{2,})/g,la=null;try{typeof Intl<"u"&&typeof Intl.Segmenter=="function"&&(la=new Intl.Segmenter("ja",{granularity:"word"}))}catch{la=null}var mx=xn({code:"ja",name:"\u65E5\u8BED",nativeName:"\u65E5\u672C\u8A9E",bcp47:"ja-JP",googleCode:"ja",wiktionaryLang:"Japanese",youdaoLang:"ja",defaultDictionaries:["google-dict","jotoba","wiktionary","ai-context"],levels:[{id:"N5",label:"JLPT N5",desc:"Use beginner JLPT N5-level Japanese with simple grammar and basic everyday words."},{id:"N4",label:"JLPT N4",desc:"Use JLPT N4-level Japanese with clear conversational expressions."},{id:"N3",label:"JLPT N3",desc:"Use natural JLPT N3-level intermediate Japanese suitable for everyday conversation and light fiction."},{id:"N2",label:"JLPT N2",desc:"Use natural JLPT N2-level Japanese with rich expressions and nuanced tone."},{id:"native",label:"\u6BCD\u8BED\u7EA7",desc:"Use completely natural, authentic native Japanese matching the character personality and context."}],tokenize(e){if(la){let r=[];for(let s of la.segment(e)){let i=!!(s.isWordLike&&Ib.test(s.segment));r.push({text:s.segment,lookup:s.segment,isWord:i})}return r}let t=[],n=0;pm.lastIndex=0;let o;for(;(o=pm.exec(e))!==null;)o.index>n&&t.push({text:e.slice(n,o.index),isWord:!1}),t.push({text:o[0],lookup:o[0],isWord:!0}),n=o.index+o[0].length;return n<e.length&&t.push({text:e.slice(n),isWord:!1}),t},buildPrompt(e,t){return["[Language Learning Mode: Japanese]","Write your ENTIRE response strictly in Japanese (dialogue, narration, actions, and thoughts). Do not include Chinese translations or romaji unless explicitly asked.",(this.levels.find(o=>o.id===e)||this.levels[2]).desc,t?`Additional preference: ${t}`:""].filter(Boolean).join(`
`)}});var dm="A-Za-z\xC0-\xD6\xD8-\xF6\xF8-\xFF\u0152\u0153\xC6\xE6",hm=new RegExp(`([${dm}]+(?:-[${dm}]+)*)`,"g"),vx=xn({code:"fr",name:"\u6CD5\u8BED",nativeName:"Fran\xE7ais",bcp47:"fr-FR",googleCode:"fr",wiktionaryLang:"French",youdaoLang:"fr",defaultDictionaries:["google-dict","wiktionary","ai-context"],levels:[{id:"A2",label:"A2 \u521D\u7EA7",desc:"Use clear A2-level French with simple sentences and everyday vocabulary."},{id:"B1",label:"B1 \u4E2D\u7EA7",desc:"Use natural B1-level intermediate French with common idiomatic expressions."},{id:"B2",label:"B2 \u4E2D\u9AD8\u7EA7",desc:"Use expressive, idiomatic B2-level French with natural nuance."},{id:"C1",label:"C1 \u9AD8\u7EA7",desc:"Use refined C1-level French with rich literary vocabulary and authentic turns of phrase."},{id:"native",label:"\u6BCD\u8BED\u7EA7",desc:"Use completely authentic, natural native-level French matching the character and atmosphere."}],tokenize(e){let t=[],n=0;hm.lastIndex=0;let o;for(;(o=hm.exec(e))!==null;){o.index>n&&t.push({text:e.slice(n,o.index),isWord:!1});let r=o[0];t.push({text:r,lookup:r,isWord:r.length>=1}),n=o.index+r.length}return n<e.length&&t.push({text:e.slice(n),isWord:!1}),t},buildPrompt(e,t){return["[Language Learning Mode: French]","Write your ENTIRE response strictly in French (dialogue, narration, actions, and thoughts). Do not translate into Chinese unless explicitly asked in-character.",(this.levels.find(o=>o.id===e)||this.levels[1]).desc,t?`Additional preference: ${t}`:""].filter(Boolean).join(`
`)}});var bx=ut({id:"google-dict",name:"\u6781\u901F\u8BCD\u5178",description:"\u5355\u6B21\u8BF7\u6C42\u76F4\u51FA\u8BCD\u6027\u4E0E\u4E2D\u6587\u91CA\u4E49\uFF0C\u54CD\u5E94\u6700\u5FEB\uFF0C\u652F\u6301\u6240\u6709\u8BED\u79CD",languages:["*"],async lookup(e,{lang:t}){let o=`https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(t||"auto")}&tl=zh-CN&dt=t&dt=bd&dt=rm&q=${encodeURIComponent(e)}`,r=await fetch(o);if(!r.ok)return null;let s=await r.json();if(!Array.isArray(s))return null;let i=Array.isArray(s[0])?s[0].map(f=>Array.isArray(f)?f[0]:"").join("").trim():"",a="";if(Array.isArray(s[0])){for(let f of s[0])if(Array.isArray(f)&&typeof f[3]=="string"&&f[3].trim()){a=f[3].trim();break}}let l=[];if(Array.isArray(s[1]))for(let f of s[1]){if(!Array.isArray(f))continue;let u=f[0]||"",c=Array.isArray(f[1])?f[1].slice(0,6):[];c.length!==0&&l.push({pos:u,posInfo:Be(u),definitions:[{cn:c.join("\uFF1B"),text:"",example:""}]})}return l.length===0&&i&&l.push({pos:"translation",posInfo:{abbr:"\u8BD1",cn:"\u91CA\u4E49",tone:"other"},definitions:[{cn:i,text:"",example:""}]}),l.length===0?null:{word:e,phonetic:"",reading:t==="ja"?a:"",audioUrl:"",briefCn:i,tags:[],meanings:l}}});var xx=ut({id:"free-dict",name:"Free Dictionary",description:"\u82F1\u8BED\u6743\u5A01\u5F00\u6E90\u8BCD\u5178\uFF0C\u63D0\u4F9B\u97F3\u6807\u3001\u8BCD\u6027\u3001\u4F8B\u53E5\u4E0E\u771F\u4EBA\u53D1\u97F3",languages:["en"],async lookup(e,{config:t}){let n=e.toLowerCase().replace(/^['’]+|['’]+$/g,""),o=`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(n)}`,r=await fetch(o);if(!r.ok)return null;let s=await r.json();if(!Array.isArray(s)||s.length===0)return null;let i=s[0],a=t?.tts?.enAccent||"us",l=i.phonetic||"",f="",u=Array.isArray(i.phonetics)?i.phonetics:[];for(let d of u)if(!l&&d.text&&(l=d.text),d.audio){let p=d.audio.toLowerCase();if(f||(f=d.audio),a==="uk"&&p.includes("-uk")){f=d.audio,d.text&&(l=d.text);break}if(a==="us"&&p.includes("-us")){f=d.audio,d.text&&(l=d.text);break}}let c=[];for(let d of i.meanings||[]){let p=(d.definitions||[]).slice(0,3).map(v=>({text:v.definition||"",cn:"",example:v.example||""}));p.length>0&&c.push({pos:d.partOfSpeech||"",posInfo:Be(d.partOfSpeech),definitions:p})}return c.length===0?null:{word:i.word||e,phonetic:l,reading:"",audioUrl:f,briefCn:"",tags:[],meanings:c}}});function kb(e){if(!Array.isArray(e)||e.length===0)return{raw:"word",info:Be("")};let t=e[0],n="";typeof t=="string"?n=t:t&&typeof t=="object"&&(n=Object.keys(t)[0]||"");let o=n.toLowerCase();return o.includes("noun")?{raw:"noun",info:Be("noun")}:o.includes("verb")||o.includes("godan")||o.includes("ichidan")?{raw:"verb",info:Be("verb")}:o.includes("adj")?{raw:"adjective",info:Be("adjective")}:o.includes("adv")?{raw:"adverb",info:Be("adverb")}:o.includes("part")?{raw:"particle",info:Be("particle")}:o.includes("expr")?{raw:"expression",info:Be("expression")}:{raw:n,info:Be(n)}}var Ox=ut({id:"jotoba",name:"Jotoba",description:"\u65E5\u8BED\u8BCD\u5178\uFF0C\u542B\u5047\u540D\u8BFB\u97F3\u3001\u8BCD\u6027\u4E0E\u53D1\u97F3",languages:["ja"],async lookup(e){let t=await fetch("https://jotoba.de/api/search/words",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({query:e,language:"English",no_english:!1})});if(!t.ok)return null;let o=(await t.json())?.words;if(!Array.isArray(o)||o.length===0)return null;let r=o.find(c=>c.reading?.kanji===e||c.reading?.kana===e)||o[0],s=r.reading?.kanji||"",i=r.reading?.kana||"",a=r.audio?`https://jotoba.de${r.audio}`:"",l=[];r.common&&l.push("\u5E38\u7528\u8BCD");let f=new Map;for(let c of(r.senses||[]).slice(0,5)){let{raw:d,info:p}=kb(c.pos),v=Array.isArray(c.glosses)?c.glosses.slice(0,4).join("; "):"";if(!v)continue;let m=p.abbr||d;f.has(m)||f.set(m,{pos:d,posInfo:p,definitions:[]}),f.get(m).definitions.push({text:v,cn:"",example:""})}let u=[...f.values()];return u.length===0?null:{word:s||i||e,phonetic:"",reading:i&&i!==s?i:"",audioUrl:a,briefCn:"",tags:l,meanings:u}}});function mm(e){return String(e||"").replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/\s+/g," ").trim()}var Dx=ut({id:"wiktionary",name:"Wiktionary",description:"\u591A\u8BED\u79CD\u5F00\u6E90\u8BCD\u5178\uFF0C\u8986\u76D6\u82F1/\u65E5/\u6CD5\u53CA\u5C0F\u8BED\u79CD",languages:["*"],async lookup(e,{lang:t,langDef:n}){let o=[e];e!==e.toLowerCase()&&o.push(e.toLowerCase());let r=null,s=e;for(let l of o){let f=`https://en.wiktionary.org/api/rest_v1/page/definition/${encodeURIComponent(l)}`,u=await fetch(f);if(u.ok){r=await u.json(),s=l;break}}if(!r||typeof r!="object")return null;let i=r[t]||r[n?.code]||null;if(!Array.isArray(i)||i.length===0)return null;let a=[];for(let l of i.slice(0,4)){let f=[];for(let u of(l.definitions||[]).slice(0,3)){let c=mm(u.definition);if(!c)continue;let d=Array.isArray(u.examples)&&u.examples[0]?mm(u.examples[0]):"";f.push({text:c,cn:"",example:d})}f.length>0&&a.push({pos:l.partOfSpeech||"",posInfo:Be(l.partOfSpeech),definitions:f})}return a.length===0?null:{word:s,phonetic:"",reading:"",audioUrl:"",briefCn:"",tags:[n?.nativeName||t],meanings:a}}});async function Rb(e,t){let n=t?.customAi||{};if(n.apiKey&&n.baseUrl&&n.model){let r=`${n.baseUrl.replace(/\/+$/,"")}/chat/completions`,s=await fetch(r,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n.apiKey}`},body:JSON.stringify({model:n.model,temperature:.2,messages:[{role:"system",content:'You are a concise multilingual dictionary. Respond ONLY in valid JSON: {"phonetic":"","reading":"","pos":"noun|verb|adjective|adverb|expression|other","briefCn":"","definitions":[{"cn":"","text":"","example":""}]}'},{role:"user",content:e}]})});if(!s.ok)throw new Error(`AI \u8BCD\u5178 HTTP ${s.status}`);return(await s.json())?.choices?.[0]?.message?.content||""}let o=Hn();if(o&&typeof o.generateRaw=="function")return await o.generateRaw({user_input:`${e}

\u8BF7\u4EC5\u8F93\u51FA\u5408\u6CD5 JSON\uFF08\u4E0D\u8981 markdown \u4EE3\u7801\u5757\uFF09\uFF1A{"phonetic":"","reading":"","pos":"noun","briefCn":"","definitions":[{"cn":"","text":"","example":""}]}`,should_stream:!1});throw new Error("\u672A\u914D\u7F6E\u81EA\u5B9A\u4E49 AI \u4E14\u9152\u9986\u5F53\u524D\u4E0D\u652F\u6301 generateRaw")}var Vx=ut({id:"ai-context",name:"AI \u7CBE\u8BB2",description:"\u7ED3\u5408\u5F53\u524D\u53E5\u5B50\u89E3\u6790\u8BCD\u6027\u4E0E\u8BED\u5883\u542B\u4E49",languages:["*"],async lookup(e,{langDef:t,context:n,config:o}){let r=[`Language: ${t?.name||"Foreign"} (${t?.nativeName||""})`,`Word: ${e}`,n?`Sentence context: "${n}"`:"","Give the base form/reading/IPA, part of speech, exact Chinese meaning in this context, a concise explanation, and one short example."].filter(Boolean).join(`
`),s=await Rb(r,o),i=String(s).match(/\{[\s\S]*\}/);if(!i)throw new Error("AI \u8BCD\u5178\u8FD4\u56DE\u683C\u5F0F\u65E0\u6CD5\u89E3\u6790");let a=JSON.parse(i[0]),l=Array.isArray(a.definitions)?a.definitions.slice(0,3).map(f=>({cn:f.cn||"",text:f.text||"",example:f.example||""})):[{cn:a.briefCn||"",text:"",example:""}];return{word:e,phonetic:a.phonetic||"",reading:a.reading||"",audioUrl:"",briefCn:a.briefCn||l[0]?.cn||"",tags:["AI \u8BED\u5883\u89E3\u6790"],meanings:[{pos:a.pos||"expression",posInfo:Be(a.pos),definitions:l}]}}});function Vb(e,t=1400){if(e.length<=t)return[e];let n=e.split(/(?<=[.!?。！？\n])/).filter(Boolean),o=[],r="";for(let s of n)if(s.length>t){r&&(o.push(r),r="");for(let i=0;i<s.length;i+=t)o.push(s.slice(i,i+t))}else r.length+s.length>t?(o.push(r),r=s):r+=s;return r&&o.push(r),o}async function Pb(e,t,n){let o=`https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(t)}&tl=${encodeURIComponent(n)}&dt=t&q=${encodeURIComponent(e)}`,r=await fetch(o);if(!r.ok)throw new Error(`Google HTTP ${r.status}`);let s=await r.json();if(!Array.isArray(s)||!Array.isArray(s[0]))throw new Error("Google \u8FD4\u56DE\u683C\u5F0F\u5F02\u5E38");return s[0].map(i=>Array.isArray(i)?i[0]:"").join("")}async function Mb(e,t,n){let o=`https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=${encodeURIComponent(t)}&tl=${encodeURIComponent(n)}&q=${encodeURIComponent(e)}`,r=await fetch(o);if(!r.ok)throw new Error(`Google-C5 HTTP ${r.status}`);let s=await r.json();if(Array.isArray(s)){if(typeof s[0]=="string")return s[0];if(Array.isArray(s[0])&&typeof s[0][0]=="string")return s[0][0]}throw new Error("Google-C5 \u8FD4\u56DE\u683C\u5F0F\u5F02\u5E38")}async function Lb(e,t,n){try{return await Pb(e,t,n)}catch(o){try{return await Mb(e,t,n)}catch{throw o}}}var Lx=nn({id:"google",name:"Google \u7FFB\u8BD1",description:"\u514D Key\u3001\u901F\u5EA6\u5FEB",async translate(e,{from:t="auto",to:n="zh-CN"}){let o=t==="auto"?"auto":t,r=Vb(e,1400),s=[];for(let i of r)s.push(await Lb(i,o,n));return s.join("")}});function $b(e,t=420){if(e.length<=t)return[e];let n=e.split(/(?<=[.!?。！？\n])\s*/).filter(Boolean),o=[],r="";for(let s of n)if(s.length>t){r&&(o.push(r),r="");let i=s;for(;i.length>t;){let a=i.lastIndexOf(" ",t);a<Math.floor(t*.5)&&(a=t),o.push(i.slice(0,a).trim()),i=i.slice(a).trim()}i&&(r=i)}else r?r.length+1+s.length<=t?r+=" "+s:(o.push(r),r=s):r=s;return r&&o.push(r),o}async function Fb(e,t,n){let o=`https://api.mymemory.translated.net/get?q=${encodeURIComponent(e)}&langpair=${encodeURIComponent(t)}|${encodeURIComponent(n)}`,r=await fetch(o);if(!r.ok)throw new Error(`MyMemory HTTP ${r.status}`);let i=(await r.json())?.responseData?.translatedText;if(!i||/QUERY LENGTH LIMIT EXCEEDED|MYMEMORY WARNING/i.test(i))throw new Error(i||"MyMemory \u672A\u8FD4\u56DE\u8BD1\u6587");return i}var Ux=nn({id:"mymemory",name:"MyMemory",description:"\u514D\u8D39\u515C\u5E95\u7FFB\u8BD1",async translate(e,{from:t="en",to:n="zh-CN"}){let o=t==="auto"?"en":t,r=$b(e,420),s=[];for(let i of r)s.push(await Fb(i,o,n));return s.join(" ")}});var Wx=nn({id:"custom-ai",name:"\u81EA\u5B9A\u4E49 AI",description:"\u4F7F\u7528\u81EA\u5B9A\u4E49 OpenAI \u517C\u5BB9\u63A5\u53E3\u7FFB\u8BD1",async translate(e,{from:t,to:n="\u7B80\u4F53\u4E2D\u6587",context:o,config:r}){let s=r?.customAi||{};if(!s.apiKey||!s.baseUrl||!s.model)throw new Error("\u8BF7\u5148\u5728\u8BBE\u7F6E\u4E2D\u586B\u5199\u81EA\u5B9A\u4E49 AI \u7684 Base URL\u3001API Key \u4E0E\u6A21\u578B\u540D\u79F0");let i=`${s.baseUrl.replace(/\/+$/,"")}/chat/completions`,a=`You are a literary translator. Translate the user's ${t||"foreign"} text into natural, fluent ${n==="zh-CN"?"Simplified Chinese":n}. Preserve tone, emotion, and character voice. Output ONLY the translation without explanation.`,l=o&&o!==e?`Context:
${o}

Translate this text:
${e}`:e,f=await fetch(i,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${s.apiKey}`},body:JSON.stringify({model:s.model,temperature:.2,messages:[{role:"system",content:a},{role:"user",content:l}]})});if(!f.ok)throw new Error(`Custom AI HTTP ${f.status}`);let c=(await f.json())?.choices?.[0]?.message?.content;if(!c)throw new Error("Custom AI \u672A\u8FD4\u56DE\u5185\u5BB9");return c.trim()}}),Kx=nn({id:"tavern-ai",name:"\u9152\u9986 API",description:"\u4F7F\u7528\u9152\u9986\u5F53\u524D\u8FDE\u63A5\u7684\u6A21\u578B\u7FFB\u8BD1",async translate(e,{from:t,to:n="\u7B80\u4F53\u4E2D\u6587"}){let o=Hn();if(!o||typeof o.generateRaw!="function")throw new Error("\u5F53\u524D\u9152\u9986\u52A9\u624B\u7248\u672C\u4E0D\u652F\u6301 generateRaw");let r=`\u8BF7\u5C06\u4EE5\u4E0B${t||"\u5916\u8BED"}\u6587\u672C\u51C6\u786E\u3001\u81EA\u7136\u5730\u7FFB\u8BD1\u6210${n==="zh-CN"?"\u7B80\u4F53\u4E2D\u6587":n}\uFF0C\u4FDD\u7559\u539F\u672C\u7684\u8BED\u6C14\u4E0E\u60C5\u7EEA\u3002\u53EA\u8F93\u51FA\u4E2D\u6587\u8BD1\u6587\uFF0C\u4E0D\u8981\u9644\u52A0\u4EFB\u4F55\u89E3\u91CA\u6216\u5F15\u53F7\uFF1A

${e}`,s=await o.generateRaw({user_input:r,should_stream:!1});if(!s||typeof s!="string")throw new Error("\u9152\u9986 API \u672A\u8FD4\u56DE\u6709\u6548\u8BD1\u6587");return s.trim()}});var Zo="__TAVERN_LANG_INSTANCE__",ca=null;function gm(){ca&&(ca(),ca=null),bo(),Ea(),Da(),Jc(),Yc(),Nf(),Wc(),ef(),Aa(),Tf();let e=Q();e[Zo]?.destroy===gm&&delete e[Zo]}function Ub(){let e=he(),t=["https://translate.googleapis.com","https://api.dictionaryapi.dev","https://en.wiktionary.org","https://jotoba.de"];for(let n of t){let o=`tl-preconnect-${n.replace(/[^a-z0-9]/gi,"")}`;if(e.getElementById(o))continue;let r=e.createElement("link");r.id=o,r.rel="preconnect",r.href=n,r.crossOrigin="anonymous",e.head.appendChild(r)}}function Bb(e={}){let t=Q();if(t[Zo]&&typeof t[Zo].destroy=="function")try{t[Zo].destroy()}catch(o){console.warn("[TavernLanguage] \u6E05\u7406\u65E7\u5B9E\u4F8B\u65F6\u51FA\u73B0\u8B66\u544A:",o)}Ub(),Lh(),xf(),fm(),bf(),qh(),Yh(),Uh(),va(),vf(),setTimeout(()=>{ps().catch(()=>{})},250),ca=lf(o=>{rs(),Pa(o),va(),o.enabled?Ca({force:!0}):Aa()});let n={version:tr,init:Bb,destroy:gm,openSettings:()=>mo("general"),openVocabBook:()=>mo("vocab"),getConfig:q,updateConfig:gs,registerLanguage:xn,getLanguage:ot,listLanguages:yo,registerDictionary:ut,listDictionaries:oa,lookupWord:ss,registerTranslator:nn,listTranslators:ys,translateText:mt};if(t[Zo]=n,!e.silent){let o=ot(q().targetLang)?.name||q().targetLang;Ne(`\u5DF2\u52A0\u8F7D v${tr}\uFF08\u5F53\u524D\u8BED\u79CD\uFF1A${o}\uFF09`,"success")}return n}function yT(){mo("general")}function bT(){mo("vocab")}export{gm as destroy,Bb as init,yT as openSettings,bT as openVocabBook,ut as registerDictionary,xn as registerLanguage,nn as registerTranslator,tr as version};
/*! Bundled license information:

@vue/shared/dist/shared.esm-bundler.js:
  (**
  * @vue/shared v3.5.46
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **)

@vue/reactivity/dist/reactivity.esm-bundler.js:
  (**
  * @vue/reactivity v3.5.46
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **)

@vue/runtime-core/dist/runtime-core.esm-bundler.js:
  (**
  * @vue/runtime-core v3.5.46
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **)

@vue/runtime-dom/dist/runtime-dom.esm-bundler.js:
  (**
  * @vue/runtime-dom v3.5.46
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **)

@vue/compiler-core/dist/compiler-core.esm-bundler.js:
  (**
  * @vue/compiler-core v3.5.46
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **)

@vue/compiler-dom/dist/compiler-dom.esm-bundler.js:
  (**
  * @vue/compiler-dom v3.5.46
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **)

vue/dist/vue.esm-bundler.js:
  (**
  * vue v3.5.46
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **)
*/
