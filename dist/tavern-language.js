/**
 * Tavern Language v2.6.0 (Vue 3)
 * SillyTavern 酒馆助手沉浸式外语学习插件
 * Repo: https://github.com/cone97218-alt/language
 */
var Om=Object.defineProperty;var Cm=(e,t)=>{for(var n in t)Om(e,n,{get:t[n],enumerable:!0})};function ne(){try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return window}function he(){return ne().document}function Kn(){let e=ne();return window.TavernHelper||e.TavernHelper||null}function ya(){let e=ne();return{eventOn:window.eventOn||e.eventOn||null,eventRemoveListener:window.eventRemoveListener||e.eventRemoveListener||null,tavern_events:window.tavern_events||e.tavern_events||null,iframe_events:window.iframe_events||e.iframe_events||null}}function Ne(e,t="info"){let n=ne(),o=window.toastr||n.toastr;o&&typeof o[t]=="function"?o[t](e,"\u9152\u9986\u5916\u8BED\u5B66\u4E60"):console.log(`[TavernLanguage][${t}] ${e}`)}var Am="tavern_language_storage",Tn="kv",Dm=1,Xn=null;function ba(){return Xn||(Xn=new Promise((e,t)=>{let n=ne().indexedDB;if(!n){Xn=null,t(new Error("IndexedDB \u4E0D\u53EF\u7528"));return}let o=n.open(Am,Dm);o.onupgradeneeded=()=>{let r=o.result;r.objectStoreNames.contains(Tn)||r.createObjectStore(Tn,{keyPath:"k"})},o.onsuccess=()=>{let r=o.result;r.onversionchange=()=>{r.close(),Xn=null},e(r)},o.onerror=()=>{Xn=null,t(o.error||new Error("\u6253\u5F00 IndexedDB \u5931\u8D25"))}}),Xn)}async function Im(e){try{let t=await ba();return await new Promise((n,o)=>{let i=t.transaction(Tn,"readonly").objectStore(Tn).get(e);i.onsuccess=()=>n(i.result?i.result.v:void 0),i.onerror=()=>o(i.error)})}catch{return}}async function Wt(e,t){try{let n=await ba();return await new Promise((o,r)=>{let i=n.transaction(Tn,"readwrite");i.objectStore(Tn).put({k:e,v:t,updatedAt:Date.now()}),i.oncomplete=()=>o(),i.onerror=()=>r(i.error)}),!0}catch{return!1}}async function _i(e){try{let t=await ba();return await new Promise((n,o)=>{let r=t.transaction(Tn,"readwrite");r.objectStore(Tn).delete(e),r.oncomplete=()=>n(),r.onerror=()=>o(r.error)}),!0}catch{return!1}}async function wn(e,t=!0){let n=await Im(e),o=null;try{o=ne().localStorage.getItem(e)}catch{o=null}if(n!==void 0){if(o!==null)try{ne().localStorage.removeItem(e)}catch{}return n}if(o!==null){let r=o;if(t)try{r=JSON.parse(o)}catch{r=void 0}if(r!==void 0){if(await Wt(e,r))try{ne().localStorage.removeItem(e)}catch{}return r}}}var sr="2.6.0",Na="tavern_language_config_v1",km=["script","style","noscript","iframe","svg","canvas","audio","video",".tl-ignore",".tl-trans-block",".tl-mes-footer",".tl-word",".tl-popover",".tl-sel-bar",".tl-modal-backdrop","#tl-vue-root"],yi={enabled:!0,targetLang:"en",promptInjection:{enabled:!0,level:"B1",promptText:"",depth:0},theme:"tavern",excludeSelectors:["code","pre","kbd","math","summary","button","input","textarea","select"],dictionaryChains:{en:["offline-en","google-dict","free-dict","wiktionary","ai-context"],ja:["google-dict","jotoba","wiktionary","ai-context"],fr:["google-dict","wiktionary","ai-context"]},autoTranslateDict:!0,autoSpeakWord:!1,translator:"google",customAi:{baseUrl:"https://api.openai.com/v1",apiKey:"",model:"gpt-4o-mini"},tts:{engine:"auto",rate:1,enAccent:"us"},ui:{showWordUnderline:!0,autoShowMesButtons:!0,autoTranslateNewMessage:!1}};function So(e,t){if(!t||typeof t!="object")return e;let n=Array.isArray(e)?[...e]:{...e};for(let o of Object.keys(t)){let r=t[o];r&&typeof r=="object"&&!Array.isArray(r)&&e[o]&&typeof e[o]=="object"&&!Array.isArray(e[o])?n[o]=So(e[o],r):r!==void 0&&(n[o]=Array.isArray(r)?[...r]:r)}return n}var Se=So(yi,{}),Sa=new Set;function Rm(e){if(!e||typeof e!="object")return Se=So(yi,{}),Se._migratedGoogleDict=!0,Se._migratedOfflineEn=!0,!1;Se=So(yi,e);let t=!1;if(!e._migratedGoogleDict){for(let n of["en","ja","fr"]){let o=Se.dictionaryChains?.[n];Array.isArray(o)&&!o.includes("google-dict")&&(Se.dictionaryChains[n]=["google-dict",...o])}Se._migratedGoogleDict=!0,t=!0}if(!e._migratedOfflineEn){let n=Se.dictionaryChains?.en;Array.isArray(n)&&!n.includes("offline-en")&&(Se.dictionaryChains.en=["offline-en",...n]),Se._migratedOfflineEn=!0,t=!0}return t}function pu(){Sa.forEach(e=>{try{e(Se)}catch(t){console.error("[TavernLanguage] \u914D\u7F6E\u76D1\u542C\u56DE\u8C03\u5F02\u5E38:",t)}})}function du(){return Se=So(yi,{}),Se._migratedGoogleDict=!0,Se._migratedOfflineEn=!0,Se}async function hu(){try{let e=await wn(Na,!0);e&&typeof e=="object"&&(Rm(e)&&Wt(Na,Se).catch(()=>{}),pu())}catch(e){console.warn("[TavernLanguage] \u4ECE IndexedDB \u8BFB\u53D6\u914D\u7F6E\u5931\u8D25:",e)}return Se}function q(){return Se}function bi(e){return Se=So(Se,e),Wt(Na,Se).catch(t=>{console.warn("[TavernLanguage] \u4FDD\u5B58\u914D\u7F6E\u5230 IndexedDB \u5931\u8D25:",t)}),pu(),Se}function mu(e){return Sa.add(e),()=>Sa.delete(e)}function ar(e){return Array.isArray(e)?e.map(t=>String(t).trim()).filter(Boolean):String(e||"").split(/[\n,;，；]+/).map(t=>t.trim()).filter(Boolean)}function Ni(e=Se){let t=ar(e.excludeSelectors);return[...new Set([...km,...t])]}var lr=new Map;function On(e){if(!e||!e.code)throw new Error("[TavernLanguage] registerLanguage \u9700\u8981\u5305\u542B code \u5B57\u6BB5");return lr.set(e.code,e),e}function ot(e){return lr.get(e)||lr.get("en")||[...lr.values()][0]||null}function xo(){return[...lr.values()]}var gu="tavern-language-immersive-prompt",Si=null;function cr(e,t){let n=ot(e);return n?n.buildPrompt(t,""):""}function xa(e=q()){let t=String(e.promptInjection?.promptText||"").trim();return t||cr(e.targetLang,e.promptInjection?.level)}function Ta(){if(typeof Si=="function"){try{Si()}catch{}Si=null}let e=Kn();if(e&&typeof e.uninjectPrompts=="function")try{e.uninjectPrompts([gu])}catch{}}function wa(){Ta();let e=q();if(!e.enabled||!e.promptInjection?.enabled)return!1;let t=Kn();if(!t||typeof t.injectPrompts!="function")return!1;let n=xa(e);if(!n)return!1;try{let o=t.injectPrompts([{id:gu,role:"system",content:n,position:"in_chat",depth:Number.isFinite(Number(e.promptInjection.depth))?Number(e.promptInjection.depth):0,should_scan:!1}]);return o&&typeof o.uninject=="function"&&(Si=o.uninject),!0}catch(o){return console.warn("[TavernLanguage] injectPrompts \u6CE8\u5165\u5931\u8D25:",o),!1}}function Oa(e,t){if(!e||e.nodeType!==1)return!1;let n=e.tagName?e.tagName.toLowerCase():"";for(let o of t)if(o){if(/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(o)){if(n===o.toLowerCase())return!0;continue}try{if(e.matches(o))return!0}catch{}}return!1}function ur(e,t,n){let o=e.nodeType===1?e:e.parentElement;for(;o&&o!==t;){if(Oa(o,n))return!0;o=o.parentElement}return!1}function Ca(e){if(!e||!e.dataset?.tlTokenizedLang&&!e.querySelector("span.tl-word"))return;let t=e.querySelectorAll("span.tl-word");for(let n of t){let o=e.ownerDocument.createTextNode(n.textContent||"");n.replaceWith(o)}e.normalize(),delete e.dataset.tlTokenizedLang,delete e.dataset.tlExcludeHash}function Vm(e,t,n){if(typeof e.caretPositionFromPoint=="function"){let o=e.caretPositionFromPoint(t,n);if(o&&o.offsetNode)return{node:o.offsetNode,offset:o.offset}}if(typeof e.caretRangeFromPoint=="function"){let o=e.caretRangeFromPoint(t,n);if(o&&o.startContainer)return{node:o.startContainer,offset:o.startOffset}}return null}function Pm(e,t,n){let o=n.tokenize(e);if(!o||o.length===0)return null;let r=0,i=null;for(let s of o){let a=s.text.length,l=r,u=r+a;if(r=u,s.isWord){if(t>=l&&t<u)return{text:s.text,lookup:s.lookup||s.text,start:l,end:u};t===u&&(i={text:s.text,lookup:s.lookup||s.text,start:l,end:u})}}return i}function Mm(e,t,n){if(!e)return"";let o=e.parentElement,r=o?.closest("p, li, blockquote, div.mes_text, h1, h2, h3, h4, h5, h6")||o;if(!r)return e.nodeValue||"";let i="",s=-1,a=-1,l=r.ownerDocument.createTreeWalker(r,4,{acceptNode(p){return p.parentElement?.closest(".tl-trans-block, .tl-mes-footer")?2:1}}),u;for(;u=l.nextNode();){let p=u.nodeValue||"";u===e&&s===-1&&(s=i.length+Math.max(0,t),a=i.length+Math.min(p.length,n)),i+=p}if(s===-1)return i.trim();let f=/[.!?。！？\n]/,c=s;for(;c>0&&!f.test(i[c-1]);)c--;let d=a;for(;d<i.length&&!f.test(i[d]);)d++;return d<i.length&&/[.!?。！？]/.test(i[d])&&d++,i.slice(c,d).replace(/\s+/g," ").trim()}function Aa(e,t){let n=q();if(!n.enabled)return null;let o=he(),r=o.elementFromPoint(e,t);if(!r)return null;let i=r.closest?.("#chat .mes .mes_text");if(!i)return null;let s=[...Ni(n),"a"];if(ur(r,i,s))return null;let a=Vm(o,e,t);if(!a||a.node.nodeType!==3||!i.contains(a.node)||ur(a.node,i,s))return null;let l=a.node.nodeValue||"";if(!l.trim())return null;let u=n.targetLang||"en",f=ot(u);if(!f)return null;let c=Pm(l,a.offset,f);if(!c||!c.lookup.trim())return null;let d=o.createRange();d.setStart(a.node,c.start),d.setEnd(a.node,c.end);let p=d.getBoundingClientRect();if(!p||p.width===0&&p.height===0)return null;let v=14,m=12;return e<p.left-v||e>p.right+v||t<p.top-m||t>p.bottom+m?null:{word:c.text,lookup:c.lookup,lang:u,rect:p,range:d,contextSentence:Mm(a.node,c.start,c.end)}}var xi=new Map,Ct=new Map,Ti="tavern_language_trans_cache_v1",vu=300,Eu=!1,Da=null;function _u(){Eu||(Eu=!0,wn(Ti,!0).then(e=>{if(Array.isArray(e))for(let[t,n]of e)t&&n&&!Ct.has(t)&&Ct.set(t,n)}).catch(()=>{}))}function Lm(){Da||(Da=setTimeout(()=>{Da=null;let e=[...Ct.entries()].slice(-vu);Wt(Ti,e).catch(()=>{})},800))}function $m(e,t){if(_u(),Ct.has(e)&&Ct.delete(e),Ct.size>=vu){let n=Ct.keys().next().value;Ct.delete(n)}Ct.set(e,t),Lm()}function on(e){if(!e||!e.id)throw new Error("[TavernLanguage] registerTranslator \u9700\u8981 id \u5B57\u6BB5");return xi.set(e.id,e),e}function wi(){return[...xi.values()]}function yu(){Ct.clear(),_i(Ti).catch(()=>{});try{ne().localStorage.removeItem(Ti)}catch{}}async function gt(e,t={}){let n=String(e||"").trim();if(!n)return"";_u();let o=q(),r=t.from||o.targetLang||"auto",i=t.to||"zh-CN",s=t.providerId||o.translator||"google",a=`${s}|${r}|${i}|${n}`;if(!t.bypassCache&&Ct.has(a))return Ct.get(a);let l=[s,"google","mymemory"].filter((c,d,p)=>p.indexOf(c)===d&&xi.has(c)),u=null,f=!1;for(let c of l){let d=xi.get(c);try{let p=await d.translate(n,{from:r,to:i,context:t.context||"",config:o});if(p&&p.trim())return $m(a,p.trim()),p.trim()}catch(p){u=p,String(p?.message||"").includes("429")&&(f=!0),console.warn(`[TavernLanguage] \u7FFB\u8BD1\u6E90 ${c} \u5931\u8D25\uFF0C\u5C1D\u8BD5\u4E0B\u4E00\u4E2A:`,p?.message||p)}}throw f?new Error("\u514D\u8D39\u7FFB\u8BD1\u9650\u6D41\uFF08429\uFF09\uFF0C\u53EF\u7A0D\u540E\u91CD\u8BD5\u6216\u5207\u6362\u4E3A\u300C\u9152\u9986 API\u300D/\u300C\u81EA\u5B9A\u4E49 AI\u300D"):u||new Error("\u6240\u6709\u7FFB\u8BD1\u6E90\u5747\u4E0D\u53EF\u7528")}var Et=null,Kt=0;function To(){if(Kt++,Et){try{Et.onended=null,Et.onerror=null,Et.pause(),Et.currentTime=0}catch{}Et=null}let e=ne();if(e.speechSynthesis)try{e.speechSynthesis.cancel()}catch{}}function Oi(e,t=1){let n=ne().Audio||Audio,o=new n(e);return o.preload="auto",o.playbackRate=Math.max(.5,Math.min(2,t||1)),o}function Ia(e,t){return new Promise((n,o)=>{if(t!==Kt){n(!1);return}Et=e,e.onended=()=>{Et===e&&(Et=null),n(!0)},e.onerror=i=>{Et===e&&(Et=null),o(i||new Error("\u97F3\u9891\u64AD\u653E\u5931\u8D25"))};let r=e.play();r&&typeof r.catch=="function"&&r.catch(i=>{Et===e&&(Et=null),o(i)})})}function ka(e,t,n="us"){let o=encodeURIComponent(e);if(t==="en")return`https://dict.youdao.com/dictvoice?audio=${o}&type=${n==="uk"?1:2}`;let i={ja:"jap",fr:"fr",ko:"ko",de:"de",es:"es"}[t]||t;return`https://dict.youdao.com/dictvoice?audio=${o}&le=${encodeURIComponent(i)}`}function Fm(e,t=140){let n=String(e||"").replace(/\s+/g," ").trim();if(!n)return[];if(n.length<=t)return[n];let o=n.split(/(?<=[.!?。！？\n])\s*/).map(i=>i.trim()).filter(Boolean),r=[];for(let i of o){if(i.length<=t){r.length>0&&r[r.length-1].length+1+i.length<=t?r[r.length-1]+=" "+i:r.push(i);continue}let s=i.split(/(?<=[,;，；：—])\s*/).map(l=>l.trim()).filter(Boolean),a="";for(let l of s)if(l.length>t){a&&(r.push(a),a="");let u=l;for(;u.length>t;){let f=u.lastIndexOf(" ",t);f<Math.floor(t*.5)&&(f=t),r.push(u.slice(0,f).trim()),u=u.slice(f).trim()}u&&(a=u)}else a?a.length+1+l.length<=t?a+=" "+l:(r.push(a),a=l):a=l;a&&r.push(a)}return r.filter(Boolean)}function Um(e,t){if(!Array.isArray(e)||e.length===0)return null;let n=t.toLowerCase(),o=n.split("-")[0],r=e.filter(s=>s.lang&&s.lang.toLowerCase().startsWith(o));if(r.length===0)return null;let i=/(natural|neural|google|online|enhanced|premium|wavenet|siri)/i;return r.sort((s,a)=>{let l=s.lang.toLowerCase()===n?2:0,u=a.lang.toLowerCase()===n?2:0,f=i.test(s.name||"")?4:0,c=i.test(a.name||"")?4:0;return u+c-(l+f)}),r[0]}function Ci(e,t,n=1,o=Kt){return new Promise((r,i)=>{if(o!==Kt){r(!1);return}let s=ne(),a=s.speechSynthesis,l=s.SpeechSynthesisUtterance||window.SpeechSynthesisUtterance;if(!a||!l){i(new Error("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 Web Speech"));return}try{a.cancel()}catch{}let f=ot(t)?.bcp47||t||"en-US",c=new l(e);c.lang=f,c.rate=Math.max(.5,Math.min(2,n||1));let d=a.getVoices?a.getVoices():[],p=Um(d,f);p&&(c.voice=p),c.onend=()=>r(!0),c.onerror=v=>i(v),a.speak(c)})}async function Bm(e,t,n,o,r){if(e.length===0)return;let i=Oi(ka(e[0],t,n),o);for(let s=0;s<e.length;s++){if(r!==Kt)return;let a=i;i=s+1<e.length?Oi(ka(e[s+1],t,n),o):null;try{await Ia(a,r)}catch{if(r!==Kt)return;try{await Ci(e[s],t,o,r)}catch{}}}}async function zn(e,t={}){let n=String(e||"").trim();if(!n)return;To();let o=Kt,r=q(),i=t.lang||r.targetLang||"en",s=t.rate??r.tts?.rate??1;if((r.tts?.engine||"auto")==="webspeech")return Ci(n,i,s,o);if(t.audioUrl)try{await Ia(Oi(t.audioUrl,s),o);return}catch{if(o!==Kt)return}try{let l=ka(n,i,r.tts?.enAccent||"us");await Ia(Oi(l,s),o);return}catch{if(o!==Kt)return}return Ci(n,i,s,o)}async function rn(e,t={}){let n=String(e||"").replace(/\s+/g," ").trim();if(!n)return;To();let o=Kt,r=q(),i=t.lang||r.targetLang||"en",s=t.rate??r.tts?.rate??1;if((r.tts?.engine||"auto")==="webspeech")return Ci(n,i,s,o);let l=Fm(n,140);await Bm(l,i,r.tts?.enAccent||"us",s,o)}var fr=null;function bu(e){return Ni(e).filter(t=>t!==".tl-word")}function Ai(e,t,n){let o="",r=e.ownerDocument.createTreeWalker(e,4,{acceptNode(s){return s.parentElement?.closest(".tl-trans-block, .tl-mes-footer")||ur(s,t,n)?2:1}}),i;for(;i=r.nextNode();)o+=i.nodeValue||"";return o.replace(/\s+/g," ").trim()}function Hm(e,t){let n=[...e.querySelectorAll("p, li, blockquote")].filter(r=>r.closest(".tl-mes-footer, .tl-trans-block")||Oa(r,t)||ur(r,e,t)||r.parentElement?.closest("p, li, blockquote")?!1:Ai(r,e,t).length>0);return n.length>0?n:Ai(e,e,t)?[e]:[]}async function Nu(e,t){let n=e.querySelector(".mes_text");if(!n)return;let o=[...n.querySelectorAll(".tl-trans-block")];if(o.length>0){let v=o[0].classList.contains("tl-hidden");o.forEach(m=>m.classList.toggle("tl-hidden",!v)),t.classList.toggle("tl-active",v);return}let r=q(),i=bu(r),s=Hm(n,i);if(s.length===0)return;t.classList.add("tl-active"),t.innerHTML='<i class="fa-solid fa-spinner fa-spin"></i>';let a=n.ownerDocument,l=r.targetLang||"en",u=n.querySelector(".tl-mes-footer"),f=s.map(v=>{let m=Ai(v,n,i),N=a.createElement("div");return N.className="tl-trans-block tl-trans-loading tl-ignore",N.textContent="\u7FFB\u8BD1\u4E2D...",v===n?u?u.insertAdjacentElement("beforebegin",N):n.appendChild(N):v.insertAdjacentElement("afterend",N),{text:m,transDiv:N}}),c=[],d=[],p=0;for(let v of f){let m=v.text.replace(/\r?\n+/g," ");d.length>0&&p+m.length+1>1500&&(c.push(d),d=[],p=0),d.push({...v,lineText:m}),p+=m.length+1}d.length>0&&c.push(d);for(let v of c){if(v.length===1){try{let m=await gt(v[0].lineText,{from:l,to:"zh-CN"});v[0].transDiv.classList.remove("tl-trans-loading"),v[0].transDiv.textContent=m}catch(m){v[0].transDiv.classList.remove("tl-trans-loading"),v[0].transDiv.textContent=`\u7FFB\u8BD1\u5931\u8D25\uFF1A${m?.message||"\u8BF7\u91CD\u8BD5"}`}continue}try{let m=v.map(b=>b.lineText).join(`
`),w=(await gt(m,{from:l,to:"zh-CN"})).split(/\r?\n/).map(b=>b.trim()).filter(Boolean);if(w.length===v.length){v.forEach((b,E)=>{b.transDiv.classList.remove("tl-trans-loading"),b.transDiv.textContent=w[E]});continue}}catch(m){if(String(m?.message||"").includes("429")){v.forEach(N=>{N.transDiv.classList.remove("tl-trans-loading"),N.transDiv.textContent=`\u7FFB\u8BD1\u5931\u8D25\uFF1A${m.message}`});continue}}for(let m of v)try{let N=await gt(m.lineText,{from:l,to:"zh-CN"});m.transDiv.classList.remove("tl-trans-loading"),m.transDiv.textContent=N}catch(N){m.transDiv.classList.remove("tl-trans-loading"),m.transDiv.textContent=`\u7FFB\u8BD1\u5931\u8D25\uFF1A${N?.message||"\u8BF7\u91CD\u8BD5"}`}}t.innerHTML='<i class="fa-solid fa-language"></i>'}function pr(e,t){e.classList.toggle("tl-active",t),e.innerHTML=t?'<i class="fa-solid fa-stop"></i>':'<i class="fa-solid fa-volume-high"></i>'}async function jm(e,t){if(fr===e){To(),fr=null,pr(t,!1);return}let n=e.querySelector(".mes_text");if(!n)return;let o=q(),r=bu(o),i=Ai(n,n,r);if(i){e.ownerDocument.querySelectorAll('.tl-footer-icon[data-tl-mes-action="speak"].tl-active').forEach(s=>pr(s,!1)),fr=e,pr(t,!0);try{await rn(i,{lang:o.targetLang||"en"})}catch{}finally{fr===e&&(fr=null),pr(t,!1)}}}function Ra(e){e?.querySelectorAll(".tl-mes-btn").forEach(a=>a.remove());let t=q();if(!t.enabled||t.ui?.autoShowMesButtons===!1){e?.querySelector(".tl-mes-footer")?.remove();return}let n=e?.querySelector(".mes_text");if(!n||n.querySelector(".tl-mes-footer")||!n.textContent||!n.textContent.trim())return;let o=e.ownerDocument,r=o.createElement("div");r.className="tl-mes-footer tl-ignore";let i=o.createElement("button");i.type="button",i.className="tl-footer-icon",i.dataset.tlMesAction="translate",i.title="\u53CC\u8BED\u5BF9\u7167",i.innerHTML='<i class="fa-solid fa-language"></i>',i.addEventListener("click",a=>{a.stopPropagation(),Nu(e,i)});let s=o.createElement("button");s.type="button",s.className="tl-footer-icon",s.dataset.tlMesAction="speak",s.title="\u6717\u8BFB",pr(s,!1),s.addEventListener("click",a=>{a.stopPropagation(),jm(e,s)}),r.appendChild(i),r.appendChild(s),n.appendChild(r)}async function Su(e){if(!e)return;let t=e.querySelector(".mes_text");if(!t||t.querySelector(".tl-trans-block")||e.dataset.tlAutoTranslating==="1")return;Ra(e);let n=e.querySelector('.tl-footer-icon[data-tl-mes-action="translate"]');e.dataset.tlAutoTranslating="1";try{await Nu(e,n||{classList:{add(){},toggle(){}},innerHTML:""})}finally{delete e.dataset.tlAutoTranslating}}var dr=null,Gn=null,an=!1,Va=[];function Wm(){return[...he().querySelectorAll("#chat .mes")]}function xu(e){if(!e)return;let t=e.querySelector(".mes_text");t&&(Ca(t),Ra(e))}function Pa(e={}){let t=Wm();for(let n of t)xu(n,e)}function Ma(){let e=he();e.querySelectorAll("#chat .mes .mes_text").forEach(t=>Ca(t)),e.querySelectorAll("#chat .mes .tl-trans-block").forEach(t=>t.remove()),e.querySelectorAll("#chat .mes .tl-mes-btn").forEach(t=>t.remove()),e.querySelectorAll("#chat .mes .tl-mes-footer").forEach(t=>t.remove())}function Km(){let e=q();if(!e.enabled||!e.ui?.autoTranslateNewMessage)return;let n=[...he().querySelectorAll("#chat .mes")].filter(r=>r.getAttribute("is_user")!=="true"),o=n[n.length-1];o&&(xu(o),Su(o).catch(()=>{}))}function sn(e=280,t=!1){Gn&&clearTimeout(Gn),Gn=setTimeout(()=>{Gn=null,!an&&q().enabled&&(Pa(),t&&Km())},e)}function Cn(e,t){let{eventOn:n,eventRemoveListener:o}=ya();if(!(!n||!e))try{let r=n(e,t);Va.push(()=>{try{r&&typeof r.stop=="function"?r.stop():typeof o=="function"&&o(e,t)}catch{}})}catch{}}function Tu(){La();let t=he().getElementById("chat");t&&(dr=new MutationObserver(r=>{if(an||!q().enabled)return;r.some(s=>{let a=s.target;return!(a?.nodeType===1&&(a.classList?.contains("tl-word")||a.classList?.contains("tl-trans-block")||a.classList?.contains("tl-mes-btn")||a.classList?.contains("tl-mes-footer")||a.closest?.(".tl-popover, .tl-sel-bar, .tl-modal-backdrop, .tl-mes-footer, #tl-vue-root")))})&&sn(320)}),dr.observe(t,{childList:!0,subtree:!0}));let{tavern_events:n,iframe_events:o}=ya();n&&(Cn(n.GENERATION_STARTED,()=>{an=!0}),Cn(n.GENERATION_STOPPED,()=>{an=!1,sn(200)}),Cn(n.GENERATION_ENDED,()=>{an=!1,sn(220,!0)}),Cn(n.MESSAGE_RECEIVED,()=>{an=!1,sn(240,!0)}),Cn(n.MESSAGE_UPDATED,()=>{sn(200)}),Cn(n.MESSAGE_SWIPED,()=>{sn(260,!0)}),Cn(n.CHAT_CHANGED,()=>{an=!1,sn(350)})),o&&Cn(o.STREAM_TOKEN_RECEIVED_FULLY,()=>{an=!1,sn(260,!0)}),sn(150)}function La(){for(Gn&&(clearTimeout(Gn),Gn=null),dr&&(dr.disconnect(),dr=null);Va.length>0;)Va.pop()();an=!1}var wu=18,Xm=600,zm=120,$a=0,Fa=0,Di=0,hr=!1,mr=!1,Ua=!1,Ou=0,Ii=!1,ki=null,Ri=null,wo=null,Vi=null,Oo=null;function Cu(){if(Ii)return;let e=he(),t=ne();ki=n=>{n.button&&n.button!==0||(hr=!0,$a=n.clientX,Fa=n.clientY,Di=Date.now(),mr=!1,Ua=!1)},Ri=n=>{if(!hr||mr)return;let o=n.clientX-$a,r=n.clientY-Fa;Math.hypot(o,r)>wu&&(mr=!0)},wo=()=>{hr=!1},Vi=n=>{n.touches&&n.touches.length>1&&(Ua=!0)},Oo=()=>{Ou=Date.now(),hr&&(mr=!0)},e.addEventListener("pointerdown",ki,{passive:!0,capture:!0}),e.addEventListener("pointermove",Ri,{passive:!0,capture:!0}),e.addEventListener("pointerup",wo,{passive:!0,capture:!0}),e.addEventListener("pointercancel",wo,{passive:!0,capture:!0}),e.addEventListener("touchstart",Vi,{passive:!0,capture:!0}),t.addEventListener("scroll",Oo,{passive:!0,capture:!0}),e.addEventListener("scroll",Oo,{passive:!0,capture:!0}),Ii=!0}function Au(){if(!Ii)return;let e=he(),t=ne();ki&&e.removeEventListener("pointerdown",ki,!0),Ri&&e.removeEventListener("pointermove",Ri,!0),wo&&(e.removeEventListener("pointerup",wo,!0),e.removeEventListener("pointercancel",wo,!0)),Vi&&e.removeEventListener("touchstart",Vi,!0),Oo&&(t.removeEventListener("scroll",Oo,!0),e.removeEventListener("scroll",Oo,!0)),hr=!1,Ii=!1}function Du(e){let t=Date.now();if(Ua||mr||t-Ou<zm||Di>0&&t-Di>Xm)return!1;if(e&&typeof e.clientX=="number"&&Di>0){let o=e.clientX-$a,r=e.clientY-Fa;if(Math.hypot(o,r)>wu)return!1}let n=ne().getSelection();return!(n&&n.toString().trim().length>0)}var Ba="tl-injected-styles",Gm=`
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
`;function Ha(e=q()){let t=he().documentElement;t&&(t.setAttribute("data-tl-theme",e.theme||"tavern"),t.setAttribute("data-tl-underline",e.ui?.showWordUnderline===!1?"0":"1"))}function Iu(){let e=he(),t=e.getElementById(Ba);t||(t=e.createElement("style"),t.id=Ba,e.head.appendChild(t)),t.textContent=Gm,Ha()}function ku(){let e=he(),t=e.getElementById(Ba);t&&t.remove(),e.documentElement.removeAttribute("data-tl-theme"),e.documentElement.removeAttribute("data-tl-underline")}var ac={};Cm(ac,{BaseTransition:()=>kl,BaseTransitionPropsValidators:()=>ws,Comment:()=>Te,DeprecationTypes:()=>Bv,EffectScope:()=>eo,ErrorCodes:()=>Pg,ErrorTypeStrings:()=>Vv,Fragment:()=>Ve,KeepAlive:()=>bE,ReactiveEffect:()=>fn,Static:()=>mn,Suspense:()=>mv,Teleport:()=>Qg,Text:()=>Pn,TrackOpTypes:()=>xf,Transition:()=>Kv,TransitionGroup:()=>v_,TriggerOpTypes:()=>Tf,VueElement:()=>$s,assertNumber:()=>Vg,callWithAsyncErrorHandling:()=>Nt,callWithErrorHandling:()=>uo,camelize:()=>ce,capitalize:()=>Dt,cloneVNode:()=>en,compatUtils:()=>Uv,computed:()=>Ue,createApp:()=>Jr,createBlock:()=>gs,createCommentVNode:()=>bp,createElementBlock:()=>bv,createElementVNode:()=>Kl,createHydrationRenderer:()=>jl,createPropsRestProxy:()=>JE,createRenderer:()=>Hl,createSSRApp:()=>xd,createSlots:()=>PE,createStaticVNode:()=>Tv,createTextVNode:()=>Xl,createVNode:()=>ye,customRef:()=>Qi,defineAsyncComponent:()=>_E,defineComponent:()=>at,defineCustomElement:()=>pd,defineEmits:()=>UE,defineExpose:()=>BE,defineModel:()=>WE,defineOptions:()=>HE,defineProps:()=>FE,defineSSRCustomElement:()=>p_,defineSlots:()=>jE,devtools:()=>Pv,effect:()=>sf,effectScope:()=>Zu,getCurrentInstance:()=>qe,getCurrentScope:()=>ul,getCurrentWatcher:()=>wf,getTransitionRawChildren:()=>Br,guardReactiveProps:()=>yp,h:()=>Gl,handleError:()=>fo,hasInjectionContext:()=>Xg,hydrate:()=>V_,hydrateOnIdle:()=>dE,hydrateOnInteraction:()=>EE,hydrateOnMediaQuery:()=>gE,hydrateOnVisible:()=>mE,initCustomFormatter:()=>kp,initDirectivesForSSR:()=>P_,inject:()=>Xf,isMemoSame:()=>Rp,isProxy:()=>to,isReactive:()=>vt,isReadonly:()=>tt,isRef:()=>xe,isRuntimeOnly:()=>Op,isShallow:()=>Fe,isVNode:()=>En,markRaw:()=>Ji,mergeDefaults:()=>GE,mergeModels:()=>qE,mergeProps:()=>Np,nextTick:()=>Ur,nodeOps:()=>od,normalizeClass:()=>Qn,normalizeProps:()=>Wu,normalizeStyle:()=>Yn,onActivated:()=>NE,onBeforeMount:()=>TE,onBeforeUnmount:()=>Pl,onBeforeUpdate:()=>Vl,onDeactivated:()=>SE,onErrorCaptured:()=>AE,onMounted:()=>jr,onRenderTracked:()=>CE,onRenderTriggered:()=>OE,onScopeDispose:()=>Ro,onServerPrefetch:()=>wE,onUnmounted:()=>Wr,onUpdated:()=>Os,onWatcherCleanup:()=>hl,openBlock:()=>Lr,patchProp:()=>fd,popScopeId:()=>Hg,provide:()=>Kg,proxyRefs:()=>Or,pushScopeId:()=>Bg,queuePostFlushCb:()=>Zt,reactive:()=>Jt,readonly:()=>Tr,ref:()=>yt,registerRuntimeCompiler:()=>zl,render:()=>Sd,renderList:()=>VE,renderSlot:()=>ME,resolveComponent:()=>IE,resolveDirective:()=>RE,resolveDynamicComponent:()=>kE,resolveFilter:()=>Fv,resolveTransitionHooks:()=>ao,setBlockTracking:()=>$r,setDevtoolsHook:()=>Mv,setTransitionHooks:()=>Pt,shallowReactive:()=>Gi,shallowReadonly:()=>gf,shallowRef:()=>Yi,ssrContextKey:()=>zf,ssrUtils:()=>$v,stop:()=>af,toDisplayString:()=>Ja,toHandlerKey:()=>cn,toHandlers:()=>LE,toRaw:()=>Q,toRef:()=>bf,toRefs:()=>yf,toValue:()=>_f,transformVNodeArgs:()=>Sv,triggerRef:()=>vf,unref:()=>no,useAttrs:()=>zE,useCssModule:()=>m_,useCssVars:()=>Jv,useHost:()=>dd,useId:()=>eE,useModel:()=>ev,useSSRContext:()=>Gf,useShadowRoot:()=>h_,useSlots:()=>XE,useTemplateRef:()=>tE,useTransitionState:()=>Ts,vModelCheckbox:()=>ic,vModelDynamic:()=>vd,vModelRadio:()=>sc,vModelSelect:()=>gd,vModelText:()=>Us,vShow:()=>ld,version:()=>Vp,warn:()=>ks,watch:()=>Bo,watchEffect:()=>zg,watchPostEffect:()=>Gg,watchSyncEffect:()=>qf,withAsyncContext:()=>YE,withCtx:()=>Il,withDefaults:()=>KE,withDirectives:()=>Wg,withKeys:()=>R_,withMemo:()=>Rv,withModifiers:()=>I_,withScopeId:()=>jg});function He(e){let t=Object.create(null);for(let n of e.split(","))t[n]=1;return n=>n in t}var ee={},An=[],Ie=()=>{},Dn=()=>!1,Xt=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Co=e=>e.startsWith("onUpdate:"),J=Object.assign,gr=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},qm=Object.prototype.hasOwnProperty,le=(e,t)=>qm.call(e,t),H=Array.isArray,ln=e=>qn(e)==="[object Map]",At=e=>qn(e)==="[object Set]",Ru=e=>qn(e)==="[object Date]",Fu=e=>qn(e)==="[object RegExp]",Z=e=>typeof e=="function",z=e=>typeof e=="string",De=e=>typeof e=="symbol",se=e=>e!==null&&typeof e=="object",Pi=e=>(se(e)||Z(e))&&Z(e.then)&&Z(e.catch),Uu=Object.prototype.toString,qn=e=>Uu.call(e),Wa=e=>qn(e).slice(8,-1),Ao=e=>qn(e)==="[object Object]",Er=e=>z(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Ft=He(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Ka=He("bind,cloak,else-if,else,for,html,if,model,on,once,pre,show,slot,text,memo"),Jm=1e4,Mi=e=>{let t=Object.create(null),n=0;return(o=>{let r=t[o];return r!==void 0?r:(++n>Jm&&(t=Object.create(null),n=1),t[o]=e(o))})},Ym=/-\w/g,ce=Mi(e=>e.replace(Ym,t=>t.slice(1).toUpperCase())),Qm=/\B([A-Z])/g,ze=Mi(e=>e.replace(Qm,"-$1").toLowerCase()),Dt=Mi(e=>e.charAt(0).toUpperCase()+e.slice(1)),cn=Mi(e=>e?`on${Dt(e)}`:""),ke=(e,t)=>!Object.is(e,t),In=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},Li=(e,t,n,o=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:o,value:n})},Jn=e=>{let t=parseFloat(e);return isNaN(t)?e:t},Do=e=>{let t=z(e)?Number(e):NaN;return isNaN(t)?e:t},Vu,vr=()=>Vu||(Vu=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Bu(e,t){return e+JSON.stringify(t,(n,o)=>typeof o=="function"?o.toString():o)}var Zm="Infinity,undefined,NaN,isFinite,isNaN,parseFloat,parseInt,decodeURI,decodeURIComponent,encodeURI,encodeURIComponent,Math,Number,Date,Array,Object,Boolean,String,RegExp,Map,Set,JSON,Intl,BigInt,console,Error,Symbol",Hu=He(Zm);var Pu=2;function ju(e,t=0,n=e.length){if(t=Math.max(0,Math.min(t,e.length)),n=Math.max(0,Math.min(n,e.length)),t>n)return"";let o=e.split(/(\r?\n)/),r=o.filter((a,l)=>l%2===1);o=o.filter((a,l)=>l%2===0);let i=0,s=[];for(let a=0;a<o.length;a++)if(i+=o[a].length+(r[a]&&r[a].length||0),i>=t){for(let l=a-Pu;l<=a+Pu||n>i;l++){if(l<0||l>=o.length)continue;let u=l+1;s.push(`${u}${" ".repeat(Math.max(3-String(u).length,0))}|  ${o[l]}`);let f=o[l].length,c=r[l]&&r[l].length||0;if(l===a){let d=t-(i-(f+c)),p=Math.max(1,n>i?f-d:n-t);s.push("   |  "+" ".repeat(d)+"^".repeat(p))}else if(l>a){if(n>i){let d=Math.max(Math.min(n-i,f),1);s.push("   |  "+"^".repeat(d))}i+=f+c}}break}return s.join(`
`)}function Yn(e){if(H(e)){let t={};for(let n=0;n<e.length;n++){let o=e[n],r=z(o)?Xa(o):Yn(o);if(r)for(let i in r)t[i]=r[i]}return t}else if(z(e)||se(e))return e}var eg=/;(?![^(]*\))/g,tg=/:([^]+)/,ng=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Xa(e){let t={};return e.replace(ng,n=>n.startsWith("/*")?"":n).split(eg).forEach(n=>{if(n){let o=n.split(tg);o.length>1&&(t[o[0].trim()]=o[1].trim())}}),t}function Qn(e){let t="";if(z(e))t=e;else if(H(e))for(let n=0;n<e.length;n++){let o=Qn(e[n]);o&&(t+=o+" ")}else if(se(e))for(let n in e)e[n]&&(t+=n+" ");return t.trim()}function Wu(e){if(!e)return null;let{class:t,style:n}=e;return t&&!z(t)&&(e.class=Qn(t)),n&&(e.style=Yn(n)),e}var og="html,body,base,head,link,meta,style,title,address,article,aside,footer,header,hgroup,h1,h2,h3,h4,h5,h6,nav,section,div,dd,dl,dt,figcaption,figure,picture,hr,img,li,main,ol,p,pre,ul,a,b,abbr,bdi,bdo,br,cite,code,data,dfn,em,i,kbd,mark,q,rp,rt,ruby,s,samp,small,span,strong,sub,sup,time,u,var,wbr,area,audio,map,track,video,embed,object,param,source,canvas,script,noscript,del,ins,caption,col,colgroup,table,thead,tbody,td,th,tr,button,datalist,fieldset,form,input,label,legend,meter,optgroup,option,output,progress,select,textarea,details,dialog,menu,summary,template,blockquote,iframe,tfoot",rg="svg,animate,animateMotion,animateTransform,circle,clipPath,color-profile,defs,desc,discard,ellipse,feBlend,feColorMatrix,feComponentTransfer,feComposite,feConvolveMatrix,feDiffuseLighting,feDisplacementMap,feDistantLight,feDropShadow,feFlood,feFuncA,feFuncB,feFuncG,feFuncR,feGaussianBlur,feImage,feMerge,feMergeNode,feMorphology,feOffset,fePointLight,feSpecularLighting,feSpotLight,feTile,feTurbulence,filter,foreignObject,g,hatch,hatchpath,image,line,linearGradient,marker,mask,mesh,meshgradient,meshpatch,meshrow,metadata,mpath,path,pattern,polygon,polyline,radialGradient,rect,set,solidcolor,stop,switch,symbol,text,textPath,title,tspan,unknown,use,view",ig="annotation,annotation-xml,maction,maligngroup,malignmark,math,menclose,merror,mfenced,mfrac,mfraction,mglyph,mi,mlabeledtr,mlongdiv,mmultiscripts,mn,mo,mover,mpadded,mphantom,mprescripts,mroot,mrow,ms,mscarries,mscarry,msgroup,msline,mspace,msqrt,msrow,mstack,mstyle,msub,msubsup,msup,mtable,mtd,mtext,mtr,munder,munderover,none,semantics",sg="area,base,br,col,embed,hr,img,input,link,meta,param,source,track,wbr",za=He(og),Ga=He(rg),qa=He(ig),Ku=He(sg),Xu="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",zu=He(Xu),ag=He(Xu+",async,autofocus,autoplay,controls,default,defer,disabled,inert,loop,open,required,reversed,scoped,seamless,checked,muted,multiple,selected");function $i(e){return!!e||e===""}function lg(e,t,n){if(e.length!==t.length)return!1;let o=!0;for(let r=0;o&&r<e.length;r++)o=rt(e[r],t[r],n);return o}function Mu(e,t,n){if(e.size!==t.size)return!1;let o=Array.from(t),r=new Uint8Array(o.length);for(let i of e){let s=-1;for(let a=0;a<o.length;a++)if(!r[a]&&rt(i,o[a],n)){s=a;break}if(s<0)return!1;r[s]=1}return!0}function cg(e,t,n){let o=ln(e),r=ln(t);if(o||r||(o=At(e),r=At(t),o||r))return o&&r?Mu(e,t,n):!1;let i=Object.keys(e).length,s=Object.keys(t).length;if(i!==s)return!1;for(let a in e){let l=le(e,a),u=le(t,a);if(l&&!u||!l&&u||!rt(e[a],t[a],n))return!1}return $u(e)===$u(t)}function Lu(e,t,n,o){n||(n=[new Map,new Map]);let[r,i]=n;if(r.has(e)||i.has(t))return r.get(e)===t&&i.get(t)===e;r.set(e,t),i.set(t,e);let s=o(e,t,n);return r.delete(e),i.delete(t),s}function rt(e,t,n){if(e===t)return!0;let o=Ru(e),r=Ru(t);return o||r?o&&r?e.getTime()===t.getTime():!1:(o=De(e),r=De(t),o||r?e===t:(o=H(e),r=H(t),o||r?o&&r?Lu(e,t,n,lg):!1:(o=se(e),r=se(t),o||r?!o||!r?!1:Lu(e,t,n,cg):String(e)===String(t))))}function _r(e,t){return e.findIndex(n=>rt(n,t))}function $u(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!="function"&&typeof e.valueOf!="function"?qn(e):String(e)}var Gu=e=>!!(e&&e.__v_isRef===!0),Ja=e=>z(e)?e:e==null?"":H(e)||se(e)&&(e.toString===Uu||!Z(e.toString))?Gu(e)?Ja(e.value):JSON.stringify(e,qu,2):String(e),qu=(e,t)=>Gu(t)?qu(e,t.value):ln(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[o,r],i)=>(n[ja(o,i)+" =>"]=r,n),{})}:At(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>ja(n))}:De(t)?ja(t):se(t)&&!H(t)&&!Ao(t)?String(t):t,ja=(e,t="")=>{var n;return De(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};function Ya(e){return e==null?"initial":typeof e=="string"?e===""?" ":e:(typeof e!="number"||Number.isFinite(e),String(e))}function ug(e,...t){console.warn(`[Vue warn] ${e}`,...t)}var Re,eo=class{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&Re&&(Re.active?(this.parent=Re,this.index=(Re.scopes||(Re.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes){let o=this.scopes.slice();for(t=0,n=o.length;t<n;t++)o[t].pause()}for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes){let r=this.scopes.slice();for(t=0,n=r.length;t<n;t++)r[t].resume()}let o=this.effects.slice();for(t=0,n=o.length;t<n;t++)o[t].resume()}}run(t){if(this._active){let n=Re;try{return Re=this,t()}finally{Re=n}}}on(){++this._on===1&&(this.prevScope=Re,Re=this)}off(){if(this._on>0&&--this._on===0){if(Re===this)Re=this.prevScope;else{let t=Re;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let n,o;for(n=0,o=this.effects.length;n<o;n++)this.effects[n].stop();for(this.effects.length=0,n=0,o=this.cleanups.length;n<o;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){let r=this.scopes.slice();for(n=0,o=r.length;n<o;n++)r[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){let r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0}}};function Zu(e){return new eo(e)}function ul(){return Re}function Ro(e,t=!1){Re&&(Re.active?Re.cleanups.push(e):e())}var ve;var Qa=new WeakSet,fn=class{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Re&&(Re.active?Re.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Qa.has(this)&&(Qa.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||tf(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Ju(this),nf(this);let t=ve,n=Ut;ve=this,Ut=!0;try{return this.fn()}finally{of(this),ve=t,Ut=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)dl(t);this.deps=this.depsTail=void 0,Ju(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Qa.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){tl(this)&&this.run()}get dirty(){return tl(this)}},ef=0,br,Nr;function tf(e,t=!1){if(e.flags|=8,t){e.next=Nr,Nr=e;return}e.next=br,br=e}function fl(){ef++}function pl(){if(--ef>0)return;if(Nr){let t=Nr;for(Nr=void 0;t;){let n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;br;){let t=br;for(br=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(o){e||(e=o)}t=n}}if(e)throw e}function nf(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function of(e){let t,n=e.depsTail,o=n;for(;o;){let r=o.prevDep;o.version===-1?(o===n&&(n=r),dl(o),fg(o)):t=o,o.dep.activeLink=o.prevActiveLink,o.prevActiveLink=void 0,o=r}e.deps=t,e.depsTail=n}function tl(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(rf(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function rf(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Sr)||(e.globalVersion=Sr,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!tl(e))))return;e.flags|=2;let t=e.dep,n=ve,o=Ut;ve=e,Ut=!0;try{nf(e);let r=e.fn(e._value);(t.version===0||ke(r,e._value))&&(e.flags|=128,e._value=r,t.version++)}catch(r){throw t.version++,r}finally{ve=n,Ut=o,of(e),e.flags&=-3}}function dl(e,t=!1){let{dep:n,prevSub:o,nextSub:r}=e;if(o&&(o.nextSub=r,e.prevSub=void 0),r&&(r.prevSub=o,e.nextSub=void 0),n.subs===e&&(n.subs=o,!o&&n.computed)){n.computed.flags&=-5;for(let i=n.computed.deps;i;i=i.nextDep)dl(i,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function fg(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}function sf(e,t){e.effect instanceof fn&&(e=e.effect.fn);let n=new fn(e);t&&J(n,t);try{n.run()}catch(r){throw n.stop(),r}let o=n.run.bind(n);return o.effect=n,o}function af(e){e.effect.stop()}var Ut=!0,lf=[];function It(){lf.push(Ut),Ut=!1}function kt(){let e=lf.pop();Ut=e===void 0?!0:e}function Ju(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let n=ve;ve=void 0;try{t()}finally{ve=n}}}var Sr=0,nl=class{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},ko=class{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!ve||!Ut||ve===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==ve)n=this.activeLink=new nl(ve,this),ve.deps?(n.prevDep=ve.depsTail,ve.depsTail.nextDep=n,ve.depsTail=n):ve.deps=ve.depsTail=n,cf(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){let o=n.nextDep;o.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=o),n.prevDep=ve.depsTail,n.nextDep=void 0,ve.depsTail.nextDep=n,ve.depsTail=n,ve.deps===n&&(ve.deps=o)}return n}trigger(t){this.version++,Sr++,this.notify(t)}notify(t){fl();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{pl()}}};function cf(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let o=t.deps;o;o=o.nextDep)cf(o)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}var Hi=new WeakMap,Zn=Symbol(""),ol=Symbol(""),xr=Symbol("");function je(e,t,n){if(Ut&&ve){let o=Hi.get(e);o||Hi.set(e,o=new Map);let r=o.get(n);r||(o.set(n,r=new ko),r.map=o,r.key=n),r.track()}}function Gt(e,t,n,o,r,i){let s=Hi.get(e);if(!s){Sr++;return}let a=l=>{l&&l.trigger()};if(fl(),t==="clear")s.forEach(a);else{let l=H(e),u=l&&Er(n);if(l&&n==="length"){let f=Number(o);s.forEach((c,d)=>{(d==="length"||d===xr||!De(d)&&d>=f)&&a(c)})}else switch((n!==void 0||s.has(void 0))&&a(s.get(n)),u&&a(s.get(xr)),t){case"add":l?u&&a(s.get("length")):(a(s.get(Zn)),ln(e)&&a(s.get(ol)));break;case"delete":l||(a(s.get(Zn)),ln(e)&&a(s.get(ol)));break;case"set":ln(e)&&a(s.get(Zn));break}}pl()}function pg(e,t){let n=Hi.get(e);return n&&n.get(t)}function Io(e){let t=Q(e);return t===e||(je(t,"iterate",xr),Fe(e))?t:tt(e)?vt(e)?t.map(n=>pn(_t(n))):t.map(pn):t.map(_t)}function wr(e){return je(e=Q(e),"iterate",xr),e}function zt(e,t){return tt(e)?pn(vt(e)?_t(t):t):_t(t)}var dg={__proto__:null,[Symbol.iterator](){return Za(this,Symbol.iterator,e=>zt(this,e))},concat(...e){return Io(this).concat(...e.map(t=>H(t)?Io(t):t))},entries(){return Za(this,"entries",e=>(e[1]=zt(this,e[1]),e))},every(e,t){return un(this,"every",e,t,void 0,arguments)},filter(e,t){return un(this,"filter",e,t,n=>n.map(o=>zt(this,o)),arguments)},find(e,t){return un(this,"find",e,t,n=>zt(this,n),arguments)},findIndex(e,t){return un(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return un(this,"findLast",e,t,n=>zt(this,n),arguments)},findLastIndex(e,t){return un(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return un(this,"forEach",e,t,void 0,arguments)},includes(...e){return el(this,"includes",e)},indexOf(...e){return el(this,"indexOf",e)},join(e){return Io(this).join(e)},lastIndexOf(...e){return el(this,"lastIndexOf",e)},map(e,t){return un(this,"map",e,t,void 0,arguments)},pop(){return yr(this,"pop")},push(...e){return yr(this,"push",e)},reduce(e,...t){return Qu(this,"reduce",e,t)},reduceRight(e,...t){return Qu(this,"reduceRight",e,t)},shift(){return yr(this,"shift")},some(e,t){return un(this,"some",e,t,void 0,arguments)},splice(...e){return yr(this,"splice",e)},toReversed(){return Io(this).toReversed()},toSorted(e){return Io(this).toSorted(e)},toSpliced(...e){return Io(this).toSpliced(...e)},unshift(...e){return yr(this,"unshift",e)},values(){return Za(this,"values",e=>zt(this,e))}};function Za(e,t,n){let o=wr(e),r=o[t],i=r.call(o);if(o!==e&&!Fe(e)){if(i[Symbol.toStringTag]==="Array Iterator"){let s=Object.create(Object.getPrototypeOf(i));return s.next=()=>Yu(i.next(),n),r!==uf[t]&&Object.defineProperties(s,{return:{get(){let a=i.return;return typeof a=="function"?a.bind(i):a}},throw:{get(){let a=i.throw;return typeof a=="function"?a.bind(i):a}}}),s}i._next=i.next,i.next=()=>Yu(i._next(),n)}return i}function Yu(e,t){return e.done||(e.value=t(e.value)),e}var uf=Array.prototype;function un(e,t,n,o,r,i){let s=wr(e),a=s!==e&&!Fe(e),l=s[t];if(l!==uf[t]){let c=l.apply(e,i);return a?_t(c):c}let u=n;s!==e&&(a?u=function(c,d){return n.call(this,zt(e,c),d,e)}:n.length>2&&(u=function(c,d){return n.call(this,c,d,e)}));let f=l.call(s,u,o);return a&&r?r(f):f}function Qu(e,t,n,o){let r=wr(e),i=r!==e&&!Fe(e),s=n,a=!1;r!==e&&(i?(a=o.length===0,s=function(u,f,c){return a&&(a=!1,u=zt(e,u)),n.call(this,u,zt(e,f),c,e)}):n.length>3&&(s=function(u,f,c){return n.call(this,u,f,c,e)}));let l=r[t](s,...o);return a?zt(e,l):l}function el(e,t,n){let o=Q(e);je(o,"iterate",xr);let r=o[t](...n);return(r===-1||r===!1)&&to(n[0])?(n[0]=Q(n[0]),o[t](...n)):r}function yr(e,t,n=[]){It(),fl();let o=Q(e)[t].apply(e,n);return pl(),kt(),o}var hg=He("__proto__,__v_isRef,__isVue"),ff=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(De));function mg(e){De(e)||(e=String(e));let t=Q(this);return je(t,"has",e),t.hasOwnProperty(e)}var ji=class{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,o){if(n==="__v_skip")return t.__v_skip;let r=this._isReadonly,i=this._isShallow;if(n==="__v_isReactive")return!r;if(n==="__v_isReadonly")return r;if(n==="__v_isShallow")return i;if(n==="__v_raw")return o===(r?i?mf:hf:i?df:pf).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(o)?t:void 0;let s=H(t);if(!r){let l;if(s&&(l=dg[n]))return l;if(n==="hasOwnProperty")return mg}let a=Reflect.get(t,n,xe(t)?t:o);if((De(n)?ff.has(n):hg(n))||(r||je(t,"get",n),i))return a;if(xe(a)){let l=s&&Er(n)?a:a.value;return r&&se(l)?Tr(l):l}return se(a)?r?Tr(a):Jt(a):a}},Wi=class extends ji{constructor(t=!1){super(!1,t)}set(t,n,o,r){let i=t[n],s=H(t)&&Er(n);if(!this._isShallow){let u=tt(i);if(!Fe(o)&&!tt(o)&&(i=Q(i),o=Q(o)),!s&&xe(i)&&!xe(o))return u||(i.value=o),!0}let a=s?Number(n)<t.length:le(t,n),l=Reflect.set(t,n,o,xe(t)?t:r);return t===Q(r)&&l&&(a?ke(o,i)&&Gt(t,"set",n,o,i):Gt(t,"add",n,o)),l}deleteProperty(t,n){let o=le(t,n),r=t[n],i=Reflect.deleteProperty(t,n);return i&&o&&Gt(t,"delete",n,void 0,r),i}has(t,n){let o=Reflect.has(t,n);return(!De(n)||!ff.has(n))&&je(t,"has",n),o}ownKeys(t){return je(t,"iterate",H(t)?"length":Zn),Reflect.ownKeys(t)}},Ki=class extends ji{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}},gg=new Wi,Eg=new Ki,vg=new Wi(!0),_g=new Ki(!0),rl=e=>e,Fi=e=>Reflect.getPrototypeOf(e);function yg(e,t,n){return function(...o){let r=this.__v_raw,i=Q(r),s=ln(i),a=e==="entries"||e===Symbol.iterator&&s,l=e==="keys"&&s,u=r[e](...o),f=n?rl:t?pn:_t;return!t&&je(i,"iterate",l?ol:Zn),J(Object.create(u),{next(){let{value:c,done:d}=u.next();return d?{value:c,done:d}:{value:a?[f(c[0]),f(c[1])]:f(c),done:d}}})}}function Ui(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function bg(e,t){let n={get(r){let i=this.__v_raw,s=Q(i),a=Q(r);e||(ke(r,a)&&je(s,"get",r),je(s,"get",a));let{has:l}=Fi(s),u=t?rl:e?pn:_t;if(l.call(s,r))return u(i.get(r));if(l.call(s,a))return u(i.get(a));i!==s&&i.get(r)},get size(){let r=this.__v_raw;return!e&&je(Q(r),"iterate",Zn),r.size},has(r){let i=this.__v_raw,s=Q(i),a=Q(r);return e||(ke(r,a)&&je(s,"has",r),je(s,"has",a)),r===a?i.has(r):i.has(r)||i.has(a)},forEach(r,i){let s=this,a=s.__v_raw,l=Q(a),u=t?rl:e?pn:_t;return!e&&je(l,"iterate",Zn),a.forEach((f,c)=>r.call(i,u(f),u(c),s))}};return J(n,e?{add:Ui("add"),set:Ui("set"),delete:Ui("delete"),clear:Ui("clear")}:{add(r){let i=Q(this),s=Fi(i),a=Q(r),l=!t&&!Fe(r)&&!tt(r)?a:r;return s.has.call(i,l)||ke(r,l)&&s.has.call(i,r)||ke(a,l)&&s.has.call(i,a)||(i.add(l),Gt(i,"add",l,l)),this},set(r,i){!t&&!Fe(i)&&!tt(i)&&(i=Q(i));let s=Q(this),{has:a,get:l}=Fi(s),u=a.call(s,r);u||(r=Q(r),u=a.call(s,r));let f=l.call(s,r);return s.set(r,i),u?ke(i,f)&&Gt(s,"set",r,i,f):Gt(s,"add",r,i),this},delete(r){let i=Q(this),{has:s,get:a}=Fi(i),l=s.call(i,r);l||(r=Q(r),l=s.call(i,r));let u=a?a.call(i,r):void 0,f=i.delete(r);return l&&Gt(i,"delete",r,void 0,u),f},clear(){let r=Q(this),i=r.size!==0,s=void 0,a=r.clear();return i&&Gt(r,"clear",void 0,void 0,s),a}}),["keys","values","entries",Symbol.iterator].forEach(r=>{n[r]=yg(r,e,t)}),n}function zi(e,t){let n=bg(e,t);return(o,r,i)=>r==="__v_isReactive"?!e:r==="__v_isReadonly"?e:r==="__v_isShallow"?t:r==="__v_raw"?o:Reflect.get(le(n,r)&&r in o?n:o,r,i)}var Ng={get:zi(!1,!1)},Sg={get:zi(!1,!0)},xg={get:zi(!0,!1)},Tg={get:zi(!0,!0)};var pf=new WeakMap,df=new WeakMap,hf=new WeakMap,mf=new WeakMap;function wg(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Jt(e){return tt(e)?e:qi(e,!1,gg,Ng,pf)}function Gi(e){return qi(e,!1,vg,Sg,df)}function Tr(e){return qi(e,!0,Eg,xg,hf)}function gf(e){return qi(e,!0,_g,Tg,mf)}function qi(e,t,n,o,r){if(!se(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;let i=r.get(e);if(i)return i;let s=wg(Wa(e));if(s===0)return e;let a=new Proxy(e,s===2?o:n);return r.set(e,a),a}function vt(e){return tt(e)?vt(e.__v_raw):!!(e&&e.__v_isReactive)}function tt(e){return!!(e&&e.__v_isReadonly)}function Fe(e){return!!(e&&e.__v_isShallow)}function to(e){return e?!!e.__v_raw:!1}function Q(e){let t=e&&e.__v_raw;return t?Q(t):e}function Ji(e){return!le(e,"__v_skip")&&Object.isExtensible(e)&&Li(e,"__v_skip",!0),e}var _t=e=>se(e)?Jt(e):e,pn=e=>se(e)?Tr(e):e;function xe(e){return e?e.__v_isRef===!0:!1}function yt(e){return Ef(e,!1)}function Yi(e){return Ef(e,!0)}function Ef(e,t){return xe(e)?e:new il(e,t)}var il=class{constructor(t,n){this.dep=new ko,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:Q(t),this._value=n?t:_t(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){let n=this._rawValue,o=this.__v_isShallow||Fe(t)||tt(t);t=o?t:Q(t),ke(t,n)&&(this._rawValue=t,this._value=o?t:_t(t),this.dep.trigger())}};function vf(e){e.dep&&e.dep.trigger()}function no(e){return xe(e)?e.value:e}function _f(e){return Z(e)?e():no(e)}var Og={get:(e,t,n)=>t==="__v_raw"?e:no(Reflect.get(e,t,n)),set:(e,t,n,o)=>{let r=e[t];return xe(r)&&!xe(n)?(r.value=n,!0):Reflect.set(e,t,n,o)}};function Or(e){return vt(e)?e:new Proxy(e,Og)}var sl=class{constructor(t){this.__v_isRef=!0,this._value=void 0;let n=this.dep=new ko,{get:o,set:r}=t(n.track.bind(n),n.trigger.bind(n));this._get=o,this._set=r}get value(){return this._value=this._get()}set value(t){this._set(t)}};function Qi(e){return new sl(e)}function yf(e){let t=H(e)?new Array(e.length):{};for(let n in e)t[n]=Nf(e,n);return t}var al=class{constructor(t,n,o){this._object=t,this._defaultValue=o,this.__v_isRef=!0,this._value=void 0,this._key=De(n)?n:String(n),this._raw=Q(t);let r=!0,i=t;if(!H(t)||De(this._key)||!Er(this._key))do r=!to(i)||Fe(i);while(r&&(i=i.__v_raw));this._shallow=r}get value(){let t=this._object[this._key];return this._shallow&&(t=no(t)),this._value=t===void 0?this._defaultValue:t}set value(t){if(this._shallow&&xe(this._raw[this._key])){let n=this._object[this._key];if(xe(n)){n.value=t;return}}this._object[this._key]=t}get dep(){return pg(this._raw,this._key)}},ll=class{constructor(t){this._getter=t,this.__v_isRef=!0,this.__v_isReadonly=!0,this._value=void 0}get value(){return this._value=this._getter()}};function bf(e,t,n){return xe(e)?e:Z(e)?new ll(e):se(e)&&arguments.length>1?Nf(e,t,n):yt(e)}function Nf(e,t,n){return new al(e,t,n)}var cl=class{constructor(t,n,o){this.fn=t,this.setter=n,this._value=void 0,this.dep=new ko(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Sr-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=o}notify(){if(this.flags|=16,!(this.flags&8)&&ve!==this)return tf(this,!0),!0}get value(){let t=this.dep.track();return rf(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}};function Sf(e,t,n=!1){let o,r;return Z(e)?o=e:(o=e.get,r=e.set),new cl(o,r,n)}var xf={GET:"get",HAS:"has",ITERATE:"iterate"},Tf={SET:"set",ADD:"add",DELETE:"delete",CLEAR:"clear"};var Bi={},Xi=new WeakMap,kn;function wf(){return kn}function hl(e,t=!1,n=kn){if(n){let o=Xi.get(n);o||Xi.set(n,o=[]),o.push(e)}}function Of(e,t,n=ee){let{immediate:o,deep:r,once:i,scheduler:s,augmentJob:a,call:l}=n,u=g=>{(n.onWarn||ug)("Invalid watch source: ",g,"A watch source can only be a getter/effect function, a ref, a reactive object, or an array of these types.")},f=g=>r?g:Fe(g)||r===!1||r===0?qt(g,1):qt(g),c,d,p,v,m=!1,N=!1;if(xe(e)?(d=()=>e.value,m=Fe(e)):vt(e)?(d=()=>f(e),m=!0):H(e)?(N=!0,m=e.some(g=>vt(g)||Fe(g)),d=()=>e.map(g=>{if(xe(g))return g.value;if(vt(g))return f(g);if(Z(g))return l?l(g,2):g()})):Z(e)?t?d=l?()=>l(e,2):e:d=()=>{if(p){It();try{p()}finally{kt()}}let g=kn;kn=c;try{return l?l(e,3,[v]):e(v)}finally{kn=g}}:d=Ie,t&&r){let g=d,x=r===!0?1/0:r;d=()=>qt(g(),x)}let w=ul(),b=()=>{c.stop(),w&&w.active&&gr(w.effects,c)};if(i&&t){let g=t;t=(...x)=>{try{return g(...x)}finally{b()}}}let E=N?new Array(e.length).fill(Bi):Bi,y=g=>{if(!(!(c.flags&1)||!c.dirty&&!g))if(t){let x=c.run();if(g||r||m||(N?x.some((C,S)=>ke(C,E[S])):ke(x,E))){let C=kn;It();try{p&&p(),kn=c;let S=[x,E===Bi?void 0:N&&E[0]===Bi?[]:E,v];E=x,l?l(t,3,S):t(...S)}finally{kn=C,kt()}}}else c.run()};return a&&a(y),c=new fn(d),c.scheduler=s?()=>s(y,!1):y,v=g=>hl(g,!1,c),p=c.onStop=()=>{let g=Xi.get(c);if(g){if(l)l(g,4);else for(let x of g)x();Xi.delete(c)}},t?o?y(!0):E=c.run():s?s(y.bind(null,!0),!0):c.run(),b.pause=c.pause.bind(c),b.resume=c.resume.bind(c),b.stop=b,b}function qt(e,t=1/0,n){if(t<=0||!se(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,xe(e))qt(e.value,t,n);else if(H(e))for(let o=0;o<e.length;o++)qt(e[o],t,n);else if(At(e)||ln(e))e.forEach(o=>{qt(o,t,n)});else if(Ao(e)){for(let o in e)qt(e[o],t,n);for(let o of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,o)&&qt(e[o],t,n)}return e}var io=[];function Cg(e){io.push(e)}function Ag(){io.pop()}var ml=!1;function Cf(e,...t){if(ml)return;ml=!0,It();let n=io.length?io[io.length-1].component:null,o=n&&n.appContext.config.warnHandler,r=Dg();if(o)uo(o,n,11,[e+t.map(i=>{var s,a;return(a=(s=i.toString)==null?void 0:s.call(i))!=null?a:JSON.stringify(i)}).join(""),n&&n.proxy,r.map(({vnode:i})=>`at <${Ip(n,i.type)}>`).join(`
`),r]);else{let i=[`[Vue warn]: ${e}`,...t];r.length&&i.push(`
`,...Ig(r)),console.warn(...i)}kt(),ml=!1}function Dg(){let e=io[io.length-1];if(!e)return[];let t=[];for(;e;){let n=t[0];n&&n.vnode===e?n.recurseCount++:t.push({vnode:e,recurseCount:0});let o=e.component&&e.component.parent;e=o&&o.vnode}return t}function Ig(e){let t=[];return e.forEach((n,o)=>{t.push(...o===0?[]:[`
`],...kg(n))}),t}function kg({vnode:e,recurseCount:t}){let n=t>0?`... (${t} recursive calls)`:"",o=e.component?e.component.parent==null:!1,r=` at <${Ip(e.component,e.type,o)}`,i=">"+n;return e.props?[r,...Rg(e.props),i]:[r+i]}function Rg(e){let t=[],n=Object.keys(e);return n.slice(0,3).forEach(o=>{t.push(...Uf(o,e[o]))}),n.length>3&&t.push(" ..."),t}function Uf(e,t,n){return z(t)?(t=JSON.stringify(t),n?t:[`${e}=${t}`]):typeof t=="number"||typeof t=="boolean"||t==null?n?t:[`${e}=${t}`]:xe(t)?(t=Uf(e,Q(t.value),!0),n?t:[`${e}=Ref<`,t,">"]):Z(t)?[`${e}=fn${t.name?`<${t.name}>`:""}`]:(t=Q(t),n?t:[`${e}=`,t])}function Vg(e,t){}var Pg={SETUP_FUNCTION:0,0:"SETUP_FUNCTION",RENDER_FUNCTION:1,1:"RENDER_FUNCTION",NATIVE_EVENT_HANDLER:5,5:"NATIVE_EVENT_HANDLER",COMPONENT_EVENT_HANDLER:6,6:"COMPONENT_EVENT_HANDLER",VNODE_HOOK:7,7:"VNODE_HOOK",DIRECTIVE_HOOK:8,8:"DIRECTIVE_HOOK",TRANSITION_HOOK:9,9:"TRANSITION_HOOK",APP_ERROR_HANDLER:10,10:"APP_ERROR_HANDLER",APP_WARN_HANDLER:11,11:"APP_WARN_HANDLER",FUNCTION_REF:12,12:"FUNCTION_REF",ASYNC_COMPONENT_LOADER:13,13:"ASYNC_COMPONENT_LOADER",SCHEDULER:14,14:"SCHEDULER",COMPONENT_UPDATE:15,15:"COMPONENT_UPDATE",APP_UNMOUNT_CLEANUP:16,16:"APP_UNMOUNT_CLEANUP"},Mg={sp:"serverPrefetch hook",bc:"beforeCreate hook",c:"created hook",bm:"beforeMount hook",m:"mounted hook",bu:"beforeUpdate hook",u:"updated",bum:"beforeUnmount hook",um:"unmounted hook",a:"activated hook",da:"deactivated hook",ec:"errorCaptured hook",rtc:"renderTracked hook",rtg:"renderTriggered hook",0:"setup function",1:"render function",2:"watcher getter",3:"watcher callback",4:"watcher cleanup function",5:"native event handler",6:"component event handler",7:"vnode hook",8:"directive hook",9:"transition hook",10:"app errorHandler",11:"app warnHandler",12:"ref function",13:"async component loader",14:"scheduler flush",15:"component update",16:"app unmount cleanup function"};function uo(e,t,n,o){try{return o?e(...o):e()}catch(r){fo(r,t,n)}}function Nt(e,t,n,o){if(Z(e)){let r=uo(e,t,n,o);return r&&Pi(r)&&r.catch(i=>{fo(i,t,n,void 0,!0)}),r}if(H(e)){let r=[];for(let i=0;i<e.length;i++)r.push(Nt(e[i],t,n,o));return r}}function fo(e,t,n,o=!0,r=!1){let i=t?t.vnode:null,{errorHandler:s,throwUnhandledErrorInProduction:a}=t&&t.appContext.config||ee;if(t){let l=t.parent,u=t.proxy,f=`https://vuejs.org/error-reference/#runtime-${n}`;for(;l;){let c=l.ec;if(c&&!l.isUnmounted&&(!r||l.scope.active)){for(let d=0;d<c.length;d++)if(c[d](e,u,f)===!1)return}l=l.parent}if(s){It(),uo(s,null,10,[e,u,f]),kt();return}}Lg(e,n,i,o,a)}function Lg(e,t,n,o=!0,r=!1){if(r)throw e;console.error(e)}var nt=[],Bt=-1,Qt=[],Vn=null,Po=0,Bf=Promise.resolve(),ls=null;function Ur(e){let t=ls||Bf;return e?t.then(this?e.bind(this):e):t}function $g(e){let t=Bt+1,n=nt.length;for(;t<n;){let o=t+n>>>1,r=nt[o],i=kr(r);i<e||i===e&&r.flags&2?t=o+1:n=o}return t}function bs(e){if(!(e.flags&1)){let t=kr(e),n=nt[nt.length-1];!n||!(e.flags&2)&&t>=kr(n)?nt.push(e):nt.splice($g(t),0,e),e.flags|=1,Hf()}}function Hf(){ls||(ls=Bf.then(Wf))}function Zt(e){if(!H(e))Vn&&e.id===-1?Vn.splice(Po+1,0,e):e.flags&1||(Qt.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)Qt.push(e[t]);Hf()}function jf(e,t,n,o=Bt+1){for(;o<nt.length;o++){let r=nt[o];if(r&&r.flags&2){if(e&&r.id!==e.uid||t!==void 0&&!(r.id>=t))continue;nt.splice(o,1),o=e?o-1:Bt,r.flags&4&&(r.flags&=-2),r(),r.flags&4||(r.flags&=-2)}}}function cs(e,t,n=0){if(Qt.length){let o=Qt,r=0;if(t){o=[];for(let s=0;s<Qt.length;s++){let a=Qt[s];(a.i!==void 0?!a.i||a.i.uid<n:t.has(a))?Qt[r++]=a:o.push(a)}}let i=[...new Set(o)].sort((s,a)=>kr(s)-kr(a));if(Qt.length=r,Vn){for(let s=0;s<i.length;s++)Vn.push(i[s]);return}for(Vn=i,Po=0;Po<Vn.length;Po++){let s=Vn[Po];s.flags&4&&(s.flags&=-2),s.flags&8||s(),s.flags&=-2}Vn=null,Po=0}}var gl=!1;function Fg(e,t){if(gl){e();return}let n=t===void 0?void 0:new Set(Qt);e(),gl=!0;try{jf(void 0,t),cs(void 0,n,t)}finally{gl=!1}}var kr=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Wf(e){let t=Ie;try{for(Bt=0;Bt<nt.length;Bt++){let n=nt[Bt];n&&!(n.flags&8)&&(n.flags&4&&(n.flags&=-2),uo(n,n.i,n.i?15:14),n.flags&4||(n.flags&=-2))}}finally{for(;Bt<nt.length;Bt++){let n=nt[Bt];n&&(n.flags&=-2)}Bt=-1,nt.length=0,cs(e),ls=null,(nt.length||Qt.length)&&Wf(e)}}var Ug=!1;var Mo,Zi=[],Af=!1;function Kf(e,t){var n,o;Mo=e,Mo?(Mo.enabled=!0,Zi.forEach(({event:r,args:i})=>Mo.emit(r,...i)),Zi=[]):typeof window<"u"&&window.HTMLElement&&!((o=(n=window.navigator)==null?void 0:n.userAgent)!=null&&o.includes("jsdom"))?((t.__VUE_DEVTOOLS_HOOK_REPLAY__=t.__VUE_DEVTOOLS_HOOK_REPLAY__||[]).push(i=>{Kf(i,t)}),setTimeout(()=>{Mo||(t.__VUE_DEVTOOLS_HOOK_REPLAY__=null,Af=!0,Zi=[])},3e3)):(Af=!0,Zi=[])}var Ke=null,Ns=null;function Rr(e){let t=Ke;return Ke=e,Ns=e&&e.type.__scopeId||null,t}function Bg(e){Ns=e}function Hg(){Ns=null}var jg=e=>Il;function Il(e,t=Ke,n){if(!t||e._n)return e;let o=(...r)=>{o._d&&$r(-1);let i=Rr(t),s=gn.length,a;try{a=e(...r)}finally{for(let l=gn.length;l>s;l--)Ds();Rr(i),o._d&&$r(1)}return a};return o._n=!0,o._c=!0,o._d=!0,o}function Wg(e,t){if(Ke===null)return e;let n=Kr(Ke),o=e.dirs||(e.dirs=[]);for(let r=0;r<t.length;r++){let[i,s,a,l=ee]=t[r];i&&(Z(i)&&(i={mounted:i,updated:i}),i.deep&&qt(s),o.push({dir:i,instance:n,value:s,oldValue:void 0,arg:a,modifiers:l}))}return e}function Yt(e,t,n,o){let r=e;if(o==="beforeMount")e._mount=e;else if(o==="beforeUpdate"){let a=t&&t._mount;a&&(a._latest=e,e._mount=a)}else if(o==="mounted"){let a=e._latest;e._mount=e._latest=void 0,a&&(r=a,a._mount=void 0)}let i=r.dirs,s=t&&t.dirs;for(let a=0;a<i.length;a++){let l=i[a];s?l.oldValue=s[a].value:o==="mounted"&&l.oldValue!==void 0&&(l=J({},l,{oldValue:void 0}));let u=l.dir[o];u&&(It(),Nt(u,n,8,[e.el,l,r,t]),kt())}}function Kg(e,t){if(We){let n=We.provides,o=We.parent&&We.parent.provides;o===n&&(n=We.provides=Object.create(o)),n[e]=t}}function Xf(e,t,n=!1){let o=qe();if(o||so){let r=so?so._context.provides:o?o.parent==null||o.ce?o.vnode.appContext&&o.vnode.appContext.provides:o.parent.provides:void 0;if(r&&e in r)return r[e];if(arguments.length>1)return n&&Z(t)?t.call(o&&o.proxy):t}}function Xg(){return!!(qe()||so)}var zf=Symbol.for("v-scx"),Gf=()=>{{let e=Xf(zf);return e}};function zg(e,t){return Ss(e,null,t)}function Gg(e,t){return Ss(e,null,{flush:"post"})}function qf(e,t){return Ss(e,null,{flush:"sync"})}function Bo(e,t,n){return Ss(e,t,n)}function Ss(e,t,n=ee){let{immediate:o,deep:r,flush:i,once:s}=n,a=J({},n),l=t&&o||!t&&i!=="post",u;if(co){if(i==="sync"){let p=Gf();u=p.__watcherHandles||(p.__watcherHandles=[])}else if(!l){let p=()=>{};return p.stop=Ie,p.resume=Ie,p.pause=Ie,p}}let f=We;a.call=(p,v,m)=>Nt(p,f,v,m);let c=!1;i==="post"?a.scheduler=p=>{p.i=f,Oe(p,f&&f.suspense)}:i!=="sync"&&(c=!0,a.scheduler=(p,v)=>{v?p():bs(p)}),a.augmentJob=p=>{t&&(p.flags|=4),c&&(p.flags|=2,f&&(p.id=f.uid,p.i=f))};let d=Of(e,t,a);return co&&(u?u.push(d):l&&d()),d}var Rn=new WeakMap,Jf=Symbol("_vte"),xs=e=>e.__isTeleport,ro=e=>e&&(e.disabled||e.disabled===""),qg=e=>e&&(e.defer||e.defer===""),Df=e=>typeof SVGElement<"u"&&e instanceof SVGElement,If=e=>typeof MathMLElement=="function"&&e instanceof MathMLElement,yl=(e,t)=>{let n=e&&e.to;return z(n)?t?t(n):null:n},Jg={name:"Teleport",__isTeleport:!0,process(e,t,n,o,r,i,s,a,l,u){let{mc:f,pc:c,pbc:d,o:{insert:p,querySelector:v,createText:m,createComment:N,parentNode:w}}=u,b=ro(t.props),{dynamicChildren:E}=t,y=(C,S,T)=>{C.shapeFlag&16&&f(C.children,S,T,r,i,s,a,l)},g=(C=t)=>{let S=ro(C.props),T=C.target=yl(C.props,v),I=bl(T,C,m,p);T&&(s!=="svg"&&Df(T)?s="svg":s!=="mathml"&&If(T)&&(s="mathml"),r&&r.isCE&&(r.ce._teleportTargets||(r.ce._teleportTargets=new Set)).add(T),S||(y(C,T,I),Ar(C,!1)))},x=C=>{let S=()=>{if(Rn.get(C)===S){if(Rn.delete(C),ro(C.props)){let T=w(C.el)||n;y(C,T,C.anchor),Ar(C,!0)}g(C)}};Rn.set(C,S),Oe(S,i)};if(e==null){let C=t.el=m(""),S=t.anchor=m("");if(p(C,n,o),p(S,n,o),qg(t.props)||i&&i.pendingBranch){x(t);return}b&&(y(t,n,S),Ar(t,!0)),g()}else{t.el=e.el;let C=t.anchor=e.anchor,S=Rn.get(e);if(S){S.flags|=8,Rn.delete(e),x(t);return}t.targetStart=e.targetStart;let T=t.target=e.target,I=t.targetAnchor=e.targetAnchor,P=ro(e.props),A=P?n:T,$=P?C:I;if(s==="svg"||Df(T)?s="svg":(s==="mathml"||If(T))&&(s="mathml"),E?(d(e.dynamicChildren,E,A,r,i,s,a),Wl(e,t,!0)):l||c(e,t,A,$,r,i,s,a,!1),b)P?t.props&&e.props&&t.props.to!==e.props.to&&(t.props.to=e.props.to):es(t,n,C,u,1);else if((t.props&&t.props.to)!==(e.props&&e.props.to)){let M=yl(t.props,v);M&&(t.target=M,es(t,M,null,u,0))}else P&&es(t,T,I,u,1);Ar(t,b)}},remove(e,t,n,{um:o,o:{remove:r}},i){let{shapeFlag:s,children:a,anchor:l,targetStart:u,targetAnchor:f,target:c,props:d}=e,p=ro(d),v=i||!p,m=Rn.get(e);if(m&&(m.flags|=8,Rn.delete(e)),c&&(r(u),r(f)),i&&r(l),!m&&(p||c)&&s&16)for(let N=0;N<a.length;N++){let w=a[N];o(w,t,n,v,!!w.dynamicChildren)}},move:es,hydrate:Yg};function es(e,t,n,{o:{insert:o},m:r},i=2){i===0&&(e.targetStart&&o(e.targetStart,t,n),o(e.targetAnchor,t,n),n=e.targetAnchor);let{el:s,anchor:a,shapeFlag:l,children:u,props:f}=e,c=i===2;if(c&&o(s,t,n),!Rn.has(e)&&(!c||ro(f))&&l&16)for(let d=0;d<u.length;d++)r(u[d],t,n,2);c&&o(a,t,n)}function Yg(e,t,n,o,r,i,{o:{nextSibling:s,parentNode:a,querySelector:l,insert:u,createText:f}},c){function d(N,w){let b=w;for(;b;){if(b&&b.nodeType===8){if(b.data==="teleport start anchor")t.targetStart=b;else if(b.data==="teleport anchor"){t.targetAnchor=b,N._lpa=t.targetAnchor&&s(t.targetAnchor);break}}b=s(b)}}function p(N,w){w.anchor=c(s(N),w,a(N),n,o,r,i)}let v=t.target=yl(t.props,l),m=ro(t.props);if(v){let N=v._lpa||v.firstChild;t.shapeFlag&16&&(m?(d(v,N),p(e,t),t.targetAnchor||bl(v,t,f,u,a(e)===v?e:null)):(t.anchor=s(e),d(v,N),t.targetAnchor||bl(v,t,f,u),c(N&&s(N),t,v,n,o,r,i))),Ar(t,m)}else m&&t.shapeFlag&16&&(p(e,t),t.targetStart=e,t.targetAnchor=s(e));return t.anchor&&s(t.anchor)}var Qg=Jg;function Ar(e,t){let n=e.ctx;n&&n.ut&&(t?n.ut(e.el,e.anchor):n.ut(e.targetStart,e.targetAnchor))}function bl(e,t,n,o,r=null){let i=t.targetStart=n(""),s=t.targetAnchor=n("");return i[Jf]=s,e&&(o(i,e,r),o(s,e,r)),s}var bt=Symbol("_leaveCb"),Cr=Symbol("_enterCb");function Ts(){let e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return jr(()=>{e.isMounted=!0}),Pl(()=>{e.isUnmounting=!0}),e}var Rt=[Function,Array],ws={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:Rt,onEnter:Rt,onAfterEnter:Rt,onEnterCancelled:Rt,onBeforeLeave:Rt,onLeave:Rt,onAfterLeave:Rt,onLeaveCancelled:Rt,onBeforeAppear:Rt,onAppear:Rt,onAfterAppear:Rt,onAppearCancelled:Rt},Zg={name:"BaseTransition",props:ws,setup(e,{slots:t}){let n=qe(),o=Ts();return()=>{let r=t.default&&Br(t.default(),!0),i=r&&r.length?Yf(r):n.subTree?bp():void 0;if(!i)return;let s=Q(e),{mode:a}=s;if(o.isLeaving)return El(i);let l=us(i);if(!l)return El(i);let u=ao(l,s,o,n);l.type!==Te&&Pt(l,u);let f=n.subTree&&us(n.subTree);if(f&&f.type!==Te&&!Vt(f,l)&&Vr(n.subTree)){let c=ao(f,s,o,n);if(Pt(f,c),a==="out-in"&&l.type!==Te)return o.isLeaving=!0,c.afterLeave=()=>{if(o.isLeaving=!1,!(n.job.flags&8))if(n.effect.flags&2){let d=()=>{n.job.flags&8||n.update()};d.i=n,bs(d)}else n.update();delete c.afterLeave,f=void 0},El(i);a==="in-out"&&l.type!==Te?c.delayLeave=(d,p,v)=>{let m=Qf(o,f);m[String(f.key)]=f,d[bt]=()=>{p(),d[bt]=void 0,delete u.delayedLeave,f=void 0},u.delayedLeave=()=>{v(),delete u.delayedLeave,f=void 0}}:f=void 0}else f&&(f=void 0);return i}}};function Yf(e){let t=e[0];if(e.length>1){let n=!1;for(let o of e)if(o.type!==Te){t=o,n=!0;break}}return t}var kl=Zg;function Qf(e,t){let{leavingVNodes:n}=e,o=n.get(t.type);return o||(o=Object.create(null),n.set(t.type,o)),o}function ao(e,t,n,o){let{appear:r,mode:i,persisted:s=!1,onBeforeEnter:a,onEnter:l,onAfterEnter:u,onEnterCancelled:f,onBeforeLeave:c,onLeave:d,onAfterLeave:p,onLeaveCancelled:v,onBeforeAppear:m,onAppear:N,onAfterAppear:w,onAppearCancelled:b}=t,E=String(e.key),y=Qf(n,e),g=(S,T)=>{S&&Nt(S,o,9,T)},x=(S,T)=>{let I=T[1];g(S,T),H(S)?S.every(P=>P.length<=1)&&I():S.length<=1&&I()},C={mode:i,persisted:s,beforeEnter(S){let T=a;if(!n.isMounted)if(r)T=m||a;else return;S[bt]&&S[bt](!0);let I=y[E];if(I&&Vt(e,I)){let P=I.el[bt];if(!P){let A=Vr(I);P=A&&A.el[bt]}P&&P()}g(T,[S])},enter(S){if(!Ug&&S[bt]){C.delayedLeave&&C.delayedLeave();return}let T=l,I=u,P=f;if(!n.isMounted)if(r)T=N||l,I=w||u,P=b||f;else return;let A=!1;S[Cr]=M=>{A||(A=!0,M?g(P,[S]):g(I,[S]),C.delayedLeave&&C.delayedLeave(),S[Cr]=void 0)};let $=S[Cr].bind(null,!1);T?x(T,[S,$]):$()},leave(S,T){let I=String(e.key);if(S[Cr]&&S[Cr](!0),n.isUnmounting)return T();g(c,[S]);let P=!1;S[bt]=$=>{P||(P=!0,T(),$?g(v,[S]):g(p,[S]),S[bt]=void 0,y[I]===e&&delete y[I])};let A=S[bt].bind(null,!1);y[I]=e,d?x(d,[S,A]):A()},clone(S){let T=ao(S,t,n,o);return T.afterLeave=()=>{C.afterLeave&&C.afterLeave()},T.delayLeave=(I,P,A)=>{C.delayLeave?C.delayLeave(I,P,A):A()},T.delayedLeave=()=>{C.delayedLeave&&C.delayedLeave()},T}};return C}function El(e){if(Hr(e))return e=en(e),e.children=null,e}function us(e){if(!Hr(e))return xs(e.type)&&e.children?Yf(e.children):e;if(e.component)return e.component.subTree;let{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&Z(n.default))return n.default()}}function Pt(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;let n=e.component.subTree;Pt(xs(n.type)&&us(n)||n,t)}else if(e.shapeFlag&128){let n=e.suspense;if(n){let o=n.isHydrating?n.pendingBranch:n.activeBranch;o&&Pt(o,t.clone(o))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===Ve&&H(e.children)){let n=Fl(e.children,!1);n&&Pt(n,t)}}function Br(e,t=!1,n){let o=[],r=0;for(let i=0;i<e.length;i++){let s=e[i],a=n==null?s.key:String(n)+String(s.key!=null?s.key:i);s.type===Ve?(s.patchFlag&128&&r++,o=o.concat(Br(s.children,t,a))):(t||s.type!==Te)&&o.push(a!=null?en(s,{key:a}):s)}if(r>1)for(let i=0;i<o.length;i++)o[i].patchFlag=-2;return o}function Vr(e){if(e.component)return Vr(e.component.subTree);if(e.type===Ve){let t=H(e.children)&&Fl(e.children,!1);return t?Vr(t):void 0}if(e.type!==Te)return e}function at(e,t){return Z(e)?J({name:e.name},t,{setup:e}):e}function eE(){let e=qe();return e?(e.appContext.config.idPrefix||"v")+"-"+e.ids[0]+e.ids[1]++:""}function Zf(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function tE(e){let t=qe(),n=Yi(null);if(t){let r=t.refs===ee?t.refs={}:t.refs;Object.defineProperty(r,e,{enumerable:!0,get:()=>n.value,set:i=>n.value=i})}return n}function kf(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}var fs=new WeakMap;function $o(e,t,n,o,r=!1){if(H(e)){e.forEach((m,N)=>$o(m,t&&(H(t)?t[N]:t),n,o,r));return}if(hn(o)&&!r){o.shapeFlag&512&&o.type.__asyncResolved&&o.component.subTree.component&&$o(e,t,n,o.component.subTree);return}let i=o.shapeFlag&4?Kr(o.component):o.el,s=r?null:i,{i:a,r:l}=e,u=t&&t.r,f=a.refs===ee?a.refs={}:a.refs,c=a.setupState,d=Q(c),p=c===ee?Dn:m=>kf(f,m)?!1:le(d,m),v=(m,N)=>!(N&&kf(f,N));if(u!=null&&u!==l){if(Rf(t),z(u))f[u]=null,p(u)&&(c[u]=null);else if(xe(u)){let m=t;v(u,m.k)&&(u.value=null),m.k&&(f[m.k]=null)}}if(Z(l))uo(l,a,12,[s,f]);else{let m=z(l),N=xe(l);if(m||N){let w=()=>{if(e.f){let b=m?p(l)?c[l]:f[l]:v(l)||!e.k?l.value:f[e.k];if(r)H(b)&&gr(b,i);else if(H(b))b.includes(i)||b.push(i);else if(m)f[l]=[i],p(l)&&(c[l]=f[l]);else{let E=[i];v(l,e.k)&&(l.value=E),e.k&&(f[e.k]=E)}}else m?(f[l]=s,p(l)&&(c[l]=s)):N&&(v(l,e.k)&&(l.value=s),e.k&&(f[e.k]=s))};if(s){let b=()=>{w(),fs.delete(e)};b.id=-1,fs.set(e,b),Oe(b,n)}else Rf(e),w()}}}function Rf(e){let t=fs.get(e);t&&(t.flags|=8,fs.delete(e))}var Vf=!1,Vo=()=>{Vf||(console.error("Hydration completed but contains mismatches."),Vf=!0)},nE=e=>e.namespaceURI.includes("svg")&&e.tagName!=="foreignObject",oE=e=>e.namespaceURI.includes("MathML"),ts=e=>{if(e.nodeType===1){if(nE(e))return"svg";if(oE(e))return"mathml"}},Lo=e=>e.nodeType===8;function rE(e){let{mt:t,p:n,o:{patchProp:o,createText:r,nextSibling:i,parentNode:s,remove:a,insert:l,createComment:u}}=e,f=(E,y)=>{if(!y.hasChildNodes()){n(null,E,y),cs(),y._vnode=E;return}c(y.firstChild,E,null,null,null),cs(),y._vnode=E},c=(E,y,g,x,C,S=!1)=>{S=S||!!y.dynamicChildren;let T=Lo(E)&&E.data==="[",I=()=>m(E,y,g,x,C,T),{type:P,ref:A,shapeFlag:$,patchFlag:M}=y,W=E.nodeType;y.el=E,M===-2&&(S=!1,y.dynamicChildren=null);let j=null;switch(P){case Pn:W!==3?y.children===""?(l(y.el=r(""),s(E),E),j=E):j=I():(E.data!==y.children&&(Vo(),E.data=y.children),j=i(E));break;case Te:b(E)?(j=i(E),w(y.el=E.content.firstChild,E,g)):W!==8||T?j=I():j=i(E);break;case mn:if(T&&(E=i(E),W=E.nodeType),W===1||W===3){j=E;let ae=!y.children.length;for(let pe=0;pe<y.staticCount;pe++)ae&&(y.children+=j.nodeType===1?j.outerHTML:j.data),pe===y.staticCount-1&&(y.anchor=j),j=i(j);return T?i(j):j}else I();break;case Ve:T?j=v(E,y,g,x,C,S):j=I();break;default:if($&1)(W!==1||y.type.toLowerCase()!==E.tagName.toLowerCase())&&!b(E)?j=I():j=d(E,y,g,x,C,S);else if($&6){y.slotScopeIds=C;let ae=s(E);if(T?j=N(E):Lo(E)&&E.data==="teleport start"?j=N(E,E.data,"teleport end"):j=i(E),t(y,ae,null,g,x,ts(ae),S),(hn(y)||y.component.asyncDep)&&!y.component.subTree){let pe;T?(pe=ye(mn),pe.anchor=j?j.previousSibling:ae.lastChild):pe=E.nodeType===3?Xl(""):ye(E.nodeType===8?Te:"div"),pe.el=E,y.component.subTree=pe}}else $&64?W!==8?j=I():j=y.type.hydrate(E,y,g,x,C,S,e,p):$&128&&(j=y.type.hydrate(E,y,g,x,ts(s(E)),C,S,e,c))}return A!=null&&$o(A,null,x,y),j},d=(E,y,g,x,C,S)=>{S=S||!!y.dynamicChildren;let{type:T,dynamicProps:I,props:P,patchFlag:A,shapeFlag:$,dirs:M,transition:W}=y,j=T==="input"||T==="option",ae=!!I;if(j||ae||A!==-1){M&&Yt(y,null,g,"created");let pe=!1;if(b(E)){pe=hp(null,W)&&g&&g.vnode.props&&g.vnode.props.appear;let ie=E.content.firstChild;if(pe){let Le=ie.getAttribute("class");Le&&(ie.$cls=Le),W.beforeEnter(ie)}w(ie,E,g),y.el=E=ie}if($&16&&!(P&&(P.innerHTML||P.textContent))){let ie=p(E.firstChild,y,E,g,x,C,S);for(ie&&!is(E,1)&&Vo();ie;){let Le=ie;ie=ie.nextSibling,a(Le)}}else if($&8){let ie=y.children;ie[0]===`
`&&(E.tagName==="PRE"||E.tagName==="TEXTAREA")&&(ie=ie.slice(1));let{textContent:Le}=E;Le!==ie&&Le!==ie.replace(/\r\n|\r/g,`
`)&&(is(E,0)||Vo(),E.textContent=y.children)}if(P){if(j||ae||!S||A&48){let ie=E.tagName.includes("-"),Le=E.namespaceURI.includes("svg")?"svg":E.namespaceURI.includes("MathML")?"mathml":void 0;for(let Ee in P)if(j&&(Ee.endsWith("value")||Ee==="indeterminate")||Xt(Ee)&&!Ft(Ee)||Ee[0]==="."||ie&&!Ft(Ee)||I&&I.includes(Ee)){if(sE(E,Ee,P[Ee]))continue;o(E,Ee,null,P[Ee],Le,g)}}else if(P.onClick)o(E,"onClick",null,P.onClick,void 0,g);else if(A&4&&vt(P.style))for(let ie in P.style)P.style[ie]}let me;(me=P&&P.onVnodeBeforeMount)&&it(me,g,y),M&&Yt(y,null,g,"beforeMount"),((me=P&&P.onVnodeMounted)||M||pe)&&ms(()=>{me&&it(me,g,y),pe&&W.enter(E),M&&Yt(y,null,g,"mounted")},x)}return E.nextSibling},p=(E,y,g,x,C,S,T)=>{T=T||!!y.dynamicChildren;let I=y.children,P=I.length,A=!1;for(let $=0;$<P;$++){let M=T?I[$]:I[$]=st(I[$]),W=M.type===Pn;E?(W&&!T&&$+1<P&&st(I[$+1]).type===Pn&&(l(r(E.data.slice(M.children.length)),g,i(E)),E.data=M.children),E=c(E,M,x,C,S,T)):W&&!M.children?l(M.el=r(""),g):(A||(A=!0,is(g,1)||Vo()),n(null,M,g,null,x,C,ts(g),S))}return E},v=(E,y,g,x,C,S)=>{let{slotScopeIds:T}=y;T&&(C=C?C.concat(T):T);let I=s(E),P=p(i(E),y,I,g,x,C,S);return P&&Lo(P)&&P.data==="]"?i(y.anchor=P):(Vo(),l(y.anchor=u("]"),I,P),P)},m=(E,y,g,x,C,S)=>{if(lE(E,y)||Vo(),y.el=null,S){let P=N(E);for(;;){let A=i(E);if(A&&A!==P)a(A);else break}}let T=i(E),I=s(E);return a(E),n(null,y,I,T,g,x,ts(I),C),g&&g.vnode.el===E&&(g.vnode.el=y.el,As(g,y.el)),T},N=(E,y="[",g="]")=>{let x=0;for(;E;)if(E=i(E),E&&Lo(E)&&(E.data===y&&x++,E.data===g)){if(x===0)return i(E);x--}return E},w=(E,y,g)=>{let x=y.parentNode;x&&x.replaceChild(E,y);let C=g;for(;C;)C.vnode.el===y&&(C.vnode.el=C.subTree.el=E),C=C.parent},b=E=>E.nodeType===1&&E.tagName==="TEMPLATE";return[f,c]}var iE=new Set(["src","srcset","href","poster"]);function sE(e,t,n){return iE.has(t)?e.getAttribute(t)===(n==null?null:`${n}`):!1}var ps="data-allow-mismatch",aE={0:"text",1:"children",2:"class",3:"style",4:"attribute"};function is(e,t){if(t===0||t===1)for(;e&&!e.hasAttribute(ps);)e=e.parentElement;return Rl(e&&e.getAttribute(ps),t)}function Rl(e,t){if(e==null)return!1;if(e==="")return!0;{let n=e.split(",");return t===0&&n.includes("children")?!0:n.includes(aE[t])}}function lE(e,t){return is(e.parentElement,1)||cE(e)||uE(t)}function cE(e){return e.nodeType===1&&Rl(e.getAttribute(ps),1)}function uE({props:e}){let t=e&&e[ps];return typeof t=="string"&&Rl(t,1)}var fE=vr().requestIdleCallback||(e=>setTimeout(e,1)),pE=vr().cancelIdleCallback||(e=>clearTimeout(e)),dE=(e=1e4)=>t=>{let n=fE(t,{timeout:e});return()=>pE(n)};function hE(e){let{top:t,left:n,bottom:o,right:r}=e.getBoundingClientRect(),{innerHeight:i,innerWidth:s}=window;return(t>0&&t<i||o>0&&o<i)&&(n>0&&n<s||r>0&&r<s)}var mE=e=>(t,n)=>{let o=new IntersectionObserver(i=>{for(let s of i)if(s.isIntersecting){o.disconnect(),t();break}},e),r=i=>{if(hE(i))return t(),o.disconnect(),!1;if(getComputedStyle(i).display==="contents"){for(let s=0;s<i.children.length;s++)if(r(i.children[s])===!1)return!1}o.observe(i)};return n(i=>{if(i instanceof Element)return r(i)}),()=>o.disconnect()},gE=e=>t=>{if(e){let n=matchMedia(e);if(n.matches)t();else return n.addEventListener("change",t,{once:!0}),()=>n.removeEventListener("change",t)}},EE=(e=[])=>(t,n)=>{z(e)&&(e=[e]);let o=!1,r=s=>{o||(o=!0,i(),t(),s.target.dispatchEvent(new s.constructor(s.type,s)))},i=()=>{n(s=>{for(let a of e)s.removeEventListener(a,r)})};return n(s=>{for(let a of e)s.addEventListener(a,r,{once:!0})}),i};function vE(e,t){if(Lo(e)&&e.data==="["){let n=1,o=e.nextSibling;for(;o;){if(o.nodeType===1){if(t(o)===!1)break}else if(Lo(o))if(o.data==="]"){if(--n===0)break}else o.data==="["&&n++;o=o.nextSibling}}else t(e)}var hn=e=>!!e.type.__asyncLoader;function _E(e){Z(e)&&(e={loader:e});let{loader:t,loadingComponent:n,errorComponent:o,delay:r=200,hydrate:i,timeout:s,suspensible:a=!0,onError:l}=e,u=null,f,c=0,d=()=>(c++,u=null,p()),p=()=>{let v;return u||(v=u=t().catch(m=>{if(m=m instanceof Error?m:new Error(String(m)),l)return new Promise((N,w)=>{l(m,()=>N(d()),()=>w(m),c+1)});throw m}).then(m=>v!==u&&u?u:(m&&(m.__esModule||m[Symbol.toStringTag]==="Module")&&(m=m.default),f=m,m)))};return at({name:"AsyncComponentWrapper",__asyncLoader:p,__asyncHydrate(v,m,N){let w=v.isConnected,b=!1;(m.bu||(m.bu=[])).push(()=>b=!0);let E=()=>{b||!v.parentNode||w&&!v.isConnected||N()},y=i?()=>{let g=i(E,x=>vE(v,x));g&&(m.bum||(m.bum=[])).push(g)}:E;f?y():p().then(()=>!m.isUnmounted&&y())},get __asyncResolved(){return f},setup(){let v=We;if(Zf(v),f)return()=>ns(f,v);let m=g=>{u=null,fo(g,v,13,!o,!0)};if(a&&v.suspense||co)return p().then(g=>()=>ns(g,v)).catch(g=>(m(g),()=>o?ye(o,{error:g}):null));let N=yt(!1),w=yt(),b=yt(!!r),E,y;return Ro(()=>{E!=null&&clearTimeout(E),y!=null&&clearTimeout(y)}),r&&(y=setTimeout(()=>{v.isUnmounted||(b.value=!1)},r)),s!=null&&(E=setTimeout(()=>{if(!v.isUnmounted&&!N.value&&!w.value){let g=new Error(`Async component timed out after ${s}ms.`);m(g),w.value=g}},s)),p().then(()=>{v.isUnmounted||(N.value=!0,v.parent&&Hr(v.parent.vnode)&&v.parent.update())}).catch(g=>{if(v.isUnmounted){u=null;return}m(g),w.value=g}),()=>{if(N.value&&f)return ns(f,v);if(w.value&&o)return ye(o,{error:w.value});if(n&&!b.value)return ns(n,v)}}})}function ns(e,t){let{ref:n,props:o,children:r,ce:i}=t.vnode,s=ye(e,o,r);return s.ref=n,s.ce=i,delete t.vnode.ce,s}var Hr=e=>e.type.__isKeepAlive,yE={name:"KeepAlive",__isKeepAlive:!0,props:{include:[String,RegExp,Array],exclude:[String,RegExp,Array],max:[String,Number]},setup(e,{slots:t}){let n=qe(),o=n.ctx;if(!o.renderer)return()=>{let b=t.default&&t.default();return b&&b.length===1?b[0]:b};let r=new Map,i=new Set,s=null,a=n.suspense,{renderer:{p:l,m:u,um:f,o:{createElement:c}}}=o,d=c("div");o.activate=(b,E,y,g,x)=>{let C=b.component;u(b,E,y,0,a),l(C.vnode,b,E,y,C,a,g,b.slotScopeIds,x),Oe(()=>{C.isDeactivated=!1,C.a&&In(C.a);let S=b.props&&b.props.onVnodeMounted;S&&it(S,C.parent,b)},a)},o.deactivate=b=>{let E=r.get(b.key==null?b.type:b.key);if(!E||E.component!==b.component)return!1;let y=b.component;return ds(y.m),ds(y.a),u(b,d,null,1,a),Oe(()=>{y.da&&In(y.da);let g=b.props&&b.props.onVnodeUnmounted;g&&it(g,y.parent,b),y.isDeactivated=!0},a),!0};function p(b){os(b),f(b,n,a,!0)}function v(b){r.forEach((E,y)=>{let g=ys(hn(E)?E.type.__asyncResolved||{}:E.type);g&&!b(g)&&m(y)})}function m(b){let E=r.get(b);E&&(!s||!Vt(E,s))?p(E):s&&(os(s),E&&os(E)),r.delete(b),i.delete(b)}Bo(()=>[e.include,e.exclude],([b,E])=>{b&&v(y=>Dr(b,y)),E&&v(y=>!Dr(E,y))},{flush:"post",deep:!0});let N=null,w=()=>{if(N!=null)if(hs(n.subTree.type)){let b=()=>{let E=rs(n.subTree);E.component&&r.set(N,E)};n.subTree.suspense.pendingBranch?Oe(b,n.subTree.suspense):b()}else r.set(N,rs(n.subTree))};return jr(w),Os(w),Pl(()=>{r.forEach(b=>{let{subTree:E,suspense:y}=n,g=rs(E);if(b.type===g.type&&b.key===g.key){os(g);let x=g.component.da;x&&Oe(x,y);return}p(b)})}),()=>{if(N=null,!t.default)return s=null;let b=t.default(),E=b[0];if(b.length>1)return s=null,b;if(!En(E)||!(E.shapeFlag&4)&&!(E.shapeFlag&128))return s=null,E;let y=rs(E);if(y.type===Te)return s=null,y;let g=y.type,x=ys(hn(y)?y.type.__asyncResolved||{}:g),{include:C,exclude:S,max:T}=e;if(C&&(!x||!Dr(C,x))||S&&x&&Dr(S,x))return y.shapeFlag&=-257,s=y,E;let I=y.key==null?g:y.key,P=r.get(I);return y.el&&(y=en(y),E.shapeFlag&128&&(E.ssContent=y)),N=I,P?(y.el=P.el,y.component=P.component,y.transition&&Pt(y,y.transition),y.shapeFlag|=512,i.delete(I),i.add(I)):(i.add(I),T&&i.size>parseInt(T,10)&&m(i.values().next().value)),y.shapeFlag|=256,s=y,hs(E.type)?E:y}}},bE=yE;function Dr(e,t){return H(e)?e.some(n=>Dr(n,t)):z(e)?e.split(",").includes(t):Fu(e)?(e.lastIndex=0,e.test(t)):!1}function NE(e,t){ep(e,"a",t)}function SE(e,t){ep(e,"da",t)}function ep(e,t,n=We){let o=e.__wdc||(e.__wdc=()=>{let r=n;for(;r;){if(r.isDeactivated)return;r=r.parent}return e()});if(Pr(t,o,n),n){let r=n.parent;for(;r&&r.parent;)Hr(r.parent.vnode)&&xE(o,t,n,r),r=r.parent}}function xE(e,t,n,o){let r=Pr(t,e,o,!0),i=Pr("um",()=>gr(o[t],r),n);i.flags=16}function os(e){e.shapeFlag&=-257,e.shapeFlag&=-513}function rs(e){return e.shapeFlag&128?e.ssContent:e}function Pr(e,t,n=We,o=!1){if(n){let r=n[e]||(n[e]=[]),i=t.__weh||(t.__weh=(...s)=>{It();let a=Is(n),l=Nt(t,n,e,s);return a(),kt(),l});return o?r.unshift(i):r.push(i),i}}var vn=e=>(t,n=We)=>{(!co||e==="sp")&&Pr(e,(...o)=>t(...o),n)},TE=vn("bm"),jr=vn("m"),Vl=vn("bu"),Os=vn("u"),Pl=vn("bum"),Wr=vn("um"),wE=vn("sp"),OE=vn("rtg"),CE=vn("rtc");function AE(e,t=We){Pr("ec",e,t)}var Ml="components",DE="directives";function IE(e,t){return Ll(Ml,e,!0,t)||e}var tp=Symbol.for("v-ndc");function kE(e){return z(e)?Ll(Ml,e,!1)||e:e||tp}function RE(e){return Ll(DE,e)}function Ll(e,t,n=!0,o=!1){let r=Ke||We;if(r){let i=r.type;if(e===Ml){let a=ys(i,!1);if(a&&(a===t||a===ce(t)||a===Dt(ce(t))))return i}let s=Pf(r[e]||i[e],t)||Pf(r.appContext[e],t);return!s&&o?i:s}}function Pf(e,t){return e&&(e[t]||e[ce(t)]||e[Dt(ce(t))])}function VE(e,t,n,o){let r,i=n&&n[o],s=H(e);if(s||z(e)){let a=s&&vt(e),l=!1,u=!1;a&&(l=!Fe(e),u=tt(e),e=wr(e)),r=new Array(e.length);for(let f=0,c=e.length;f<c;f++)r[f]=t(l?u?pn(_t(e[f])):_t(e[f]):e[f],f,void 0,i&&i[f])}else if(typeof e=="number")if(!Number.isInteger(e)||e<0)r=[];else{r=new Array(e);for(let a=0;a<e;a++)r[a]=t(a+1,a,void 0,i&&i[a])}else if(se(e))if(e[Symbol.iterator])r=Array.from(e,(a,l)=>t(a,l,void 0,i&&i[l]));else{let a=Object.keys(e);r=new Array(a.length);for(let l=0,u=a.length;l<u;l++){let f=a[l];r[l]=t(e[f],f,l,i&&i[l])}}else r=[];return n&&(n[o]=r),r}function PE(e,t){for(let n=0;n<t.length;n++){let o=t[n];if(H(o))for(let r=0;r<o.length;r++)e[o[r].name]=o[r].fn;else o&&(e[o.name]=o.key?(...r)=>{let i=o.fn(...r);return i&&(i.key=o.key),i}:o.fn)}return e}function ME(e,t,n,o,r,i){if(n==null&&(n={}),Ke.ce||Ke.parent&&hn(Ke.parent)&&Ke.parent.ce){let u=i!=null&&n.key==null?J({},n,{key:i}):n,f=Object.keys(u).length>0;return t!=="default"&&(u.name=t),Lr(),gs(Ve,null,[ye("slot",u,o&&o())],f?-2:64)}let s=e[t];s&&s._c&&(s._d=!1);let a=gn.length;Lr();let l;try{let u=s&&$l(s(n)),f=n.key||i||u&&u.key;l=gs(Ve,{key:(f&&!De(f)?f:`_${t}`)+(!u&&o?"_fb":"")},u||(o?o():[]),u&&e._===1?64:-2)}catch(u){for(let f=gn.length;f>a;f--)Ds();throw u}finally{s&&s._c&&(s._d=!0)}return!r&&l.scopeId&&(l.slotScopeIds=[l.scopeId+"-s"]),l}function $l(e){return e.some(t=>En(t)?!(t.type===Te||t.type===Ve&&!$l(t.children)):!0)?e:null}function LE(e,t){let n={};for(let o in e)n[t&&/[A-Z]/.test(o)?`on:${o}`:cn(o)]=e[o];return n}var Nl=e=>e?Tp(e)?Kr(e):Nl(e.parent):null;var Ir=J(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Nl(e.parent),$root:e=>Nl(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>e.type,$forceUpdate:e=>e.f||(e.f=()=>{bs(e.update)}),$nextTick:e=>e.n||(e.n=Ur.bind(e.proxy)),$watch:e=>Ie});var vl=(e,t)=>e!==ee&&!e.__isScriptSetup&&le(e,t),Sl={get({_:e},t){if(t==="__v_skip")return!0;let{ctx:n,setupState:o,data:r,props:i,accessCache:s,type:a,appContext:l}=e;if(t[0]!=="$"){let d=s[t];if(d!==void 0)switch(d){case 1:return o[t];case 2:return r[t];case 4:return n[t];case 3:return i[t]}else{if(vl(o,t))return s[t]=1,o[t];if(le(i,t))return s[t]=3,i[t];if(n!==ee&&le(n,t))return s[t]=4,n[t];s[t]=0}}let u=Ir[t],f,c;if(u)return t==="$attrs"&&je(e.attrs,"get",""),u(e);if((f=a.__cssModules)&&(f=f[t]))return f;if(n!==ee&&le(n,t))return s[t]=4,n[t];if(c=l.config.globalProperties,le(c,t))return c[t]},set({_:e},t,n){let{data:o,setupState:r,ctx:i}=e;return vl(r,t)?(r[t]=n,!0):le(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(i[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:o,appContext:r,props:i,type:s}},a){let l;return!!(n[a]||vl(t,a)||le(i,a)||le(o,a)||le(Ir,a)||le(r.config.globalProperties,a)||(l=s.__cssModules)&&l[a])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:le(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}},$E=J({},Sl,{get(e,t){if(t!==Symbol.unscopables)return Sl.get(e,t,e)},has(e,t){return t[0]!=="_"&&!Hu(t)}});function FE(){return null}function UE(){return null}function BE(e){}function HE(e){}function jE(){return null}function WE(){}function KE(e,t){return null}function XE(){return np("useSlots").slots}function zE(){return np("useAttrs").attrs}function np(e){let t=qe();return t.setupContext||(t.setupContext=Dp(t))}function xl(e){return H(e)?e.reduce((t,n)=>(t[n]=null,t),{}):e}function GE(e,t){let n=xl(e);for(let o in t){if(o.startsWith("__skip"))continue;let r=n[o];r?H(r)||Z(r)?r=n[o]={type:r,default:t[o]}:r.default=t[o]:r===null&&(r=n[o]={default:t[o]}),r&&t[`__skip_${o}`]&&(r.skipFactory=!0)}return n}function qE(e,t){return!e||!t?e||t:H(e)&&H(t)?e.concat(t):J({},xl(e),xl(t))}function JE(e,t){let n={};for(let o in e)t.includes(o)||Object.defineProperty(n,o,{enumerable:!0,get:()=>e[o]});return n}function YE(e){let t=qe(),n=co,o=e();Fr(),n&&Mn(!1);let r=()=>{Is(t),n&&Mn(!0)},i=()=>{qe()!==t&&t.scope.off(),Fr(),n&&Mn(!1)};return Pi(o)&&(o=o.catch(s=>{throw r(),Promise.resolve().then(()=>Promise.resolve().then(i)),s})),[o,()=>{r(),Promise.resolve().then(i)}]}function op(){return{app:null,config:{isNativeTag:Dn,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}var QE=0;function ZE(e,t){return function(o,r=null){Z(o)||(o=J({},o)),r!=null&&!se(r)&&(r=null);let i=op(),s=new WeakSet,a=[],l=!1,u=i.app={_uid:QE++,_component:o,_props:r,_container:null,_context:i,_instance:null,version:Vp,get config(){return i.config},set config(f){},use(f,...c){return s.has(f)||(f&&Z(f.install)?(s.add(f),f.install(u,...c)):Z(f)&&(s.add(f),f(u,...c))),u},mixin(f){return u},component(f,c){return c?(i.components[f]=c,u):i.components[f]},directive(f,c){return c?(i.directives[f]=c,u):i.directives[f]},mount(f,c,d){if(!l){let p=u._ceVNode||ye(o,r);return p.appContext=i,d===!0?d="svg":d===!1&&(d=void 0),c&&t?t(p,f):e(p,f,d),l=!0,u._container=f,f.__vue_app__=u,Kr(p.component)}},onUnmount(f){a.push(f)},unmount(){l&&(Nt(a,u._instance,16),e(null,u._container),delete u._container.__vue_app__)},provide(f,c){return i.provides[f]=c,u},runWithContext(f){let c=so;so=u;try{return f()}finally{so=c}}};return u}}var so=null;function ev(e,t,n=ee){let o=qe(),r=ce(t),i=ze(t),s=rp(e,r),a=Qi((l,u)=>{let f,c=ee,d;return qf(()=>{let p=e[r];ke(f,p)&&(f=p,u())}),{get(){return l(),n.get?n.get(f):f},set(p){let v=n.set?n.set(p):p;if(!ke(v,f)&&!(c!==ee&&ke(p,c)))return;let m=o.vnode.props,N=!!(m&&(t in m||r in m||i in m)&&(`onUpdate:${t}`in m||`onUpdate:${r}`in m||`onUpdate:${i}`in m));N||(f=p,u()),o.emit(`update:${t}`,v),ke(p,c)&&(ke(p,v)&&!ke(v,d)||N&&c!==ee&&!ke(v,f))&&u(),c=p,d=v}}});return a[Symbol.iterator]=()=>{let l=0;return{next(){return l<2?{value:l++?s||ee:a,done:!1}:{done:!0}}}},a}var rp=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${ce(t)}Modifiers`]||e[`${ze(t)}Modifiers`];function tv(e,t,...n){if(e.isUnmounted)return;let o=e.vnode.props||ee,r=n,i=t.startsWith("update:"),s=i&&rp(o,t.slice(7));s&&(s.trim&&(r=n.map(f=>z(f)?f.trim():f)),s.number&&(r=r.map(Jn)));let a,l=o[a=cn(t)]||o[a=cn(ce(t))];!l&&i&&(l=o[a=cn(ze(t))]),l&&Nt(l,e,6,r);let u=o[a+"Once"];if(u){if(!e.emitted)e.emitted={};else if(e.emitted[a])return;e.emitted[a]=!0,Nt(u,e,6,r)}}function nv(e,t,n=!1){let o=t.emitsCache,r=o.get(e);if(r!==void 0)return r;let i=e.emits,s={};return!i&&!!1?(se(e)&&o.set(e,null),null):(H(i)?i.forEach(l=>s[l]=null):J(s,i),se(e)&&o.set(e,s),s)}function Cs(e,t){return!e||!Xt(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),le(e,t[0].toLowerCase()+t.slice(1))||le(e,ze(t))||le(e,t))}function ss(e){let{type:t,vnode:n,proxy:o,withProxy:r,propsOptions:[i],slots:s,attrs:a,emit:l,render:u,renderCache:f,props:c,data:d,setupState:p,ctx:v,inheritAttrs:m}=e,N=Rr(e),w,b;try{if(n.shapeFlag&4){let g=r||o,x=g;w=st(u.call(x,g,f,c,p,d,v)),b=a}else{let g=t;w=st(g.length>1?g(c,{attrs:a,slots:s,emit:l}):g(c,null)),b=t.props?a:ov(a)}}catch(g){gn.length=0,fo(g,e,1),w=ye(Te)}let E=w,y;if(b&&m!==!1){let g=Object.keys(b),{shapeFlag:x}=E;g.length&&x&7&&(i&&g.some(Co)&&(b=rv(b,i)),E=en(E,b,!1,!0))}if(n.dirs&&(E=en(E,null,!1,!0),E.dirs=E.dirs?E.dirs.concat(n.dirs):n.dirs),n.transition){let g=xs(E.type)&&us(E)||E;Pt(g,n.transition)}return w=E,Rr(N),w}function Fl(e,t=!0){let n;for(let o=0;o<e.length;o++){let r=e[o];if(En(r)){if(r.type!==Te||r.children==="v-if"){if(n)return;n=r}}else return}return n}var ov=e=>{let t;for(let n in e)(n==="class"||n==="style"||Xt(n))&&((t||(t={}))[n]=e[n]);return t},rv=(e,t)=>{let n={};for(let o in e)(!Co(o)||!(o.slice(9)in t))&&(n[o]=e[o]);return n};function iv(e,t,n){let{props:o,children:r,component:i}=e,{props:s,children:a,patchFlag:l}=t,u=i.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&l>=0){if(l&1024)return!0;if(l&16)return o?Mf(o,s,u):!!s;if(l&8){let f=t.dynamicProps;for(let c=0;c<f.length;c++){let d=f[c];if(ip(s,o,d)&&!Cs(u,d))return!0}}}else return(r||a)&&(!a||!a.$stable)?!0:o===s?!1:o?s?Mf(o,s,u):!0:!!s;return!1}function Mf(e,t,n){let o=Object.keys(t);if(o.length!==Object.keys(e).length)return!0;for(let r=0;r<o.length;r++){let i=o[r];if(!le(e,i)||ip(t,e,i)&&!Cs(n,i))return!0}return!1}function ip(e,t,n){let o=e[n],r=t[n];return n==="style"&&se(o)&&se(r)?!rt(o,r):o!==r}function As({vnode:e,parent:t,suspense:n},o){for(;t;){let r=t.subTree;if(r.suspense&&r.suspense.activeBranch===e&&(r.suspense.vnode.el=r.el=o,e=r),r===e)(e=t.vnode).el=o,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=o)}var sp={},ap=()=>Object.create(sp),lp=e=>Object.getPrototypeOf(e)===sp;function sv(e,t,n,o=!1){let r={},i=ap();e.propsDefaults=Object.create(null),cp(e,t,r,i);for(let s in e.propsOptions[0])s in r||(r[s]=void 0);n?e.props=o?r:Gi(r):e.type.props?e.props=r:e.props=i,e.attrs=i}function av(e,t,n,o){let{props:r,attrs:i,vnode:{patchFlag:s}}=e,a=Q(r),[l]=e.propsOptions,u=!1;if((o||s>0)&&!(s&16)){if(s&8){let f=e.vnode.dynamicProps;for(let c=0;c<f.length;c++){let d=f[c];if(Cs(e.emitsOptions,d))continue;let p=t[d];if(l)if(le(i,d))p!==i[d]&&(i[d]=p,u=!0);else{let v=ce(d);r[v]=Tl(l,a,v,p,e,!1)}else p!==i[d]&&(i[d]=p,u=!0)}}}else{cp(e,t,r,i)&&(u=!0);let f;for(let c in a)(!t||!le(t,c)&&((f=ze(c))===c||!le(t,f)))&&(l?n&&(n[c]!==void 0||n[f]!==void 0)&&(r[c]=Tl(l,a,c,void 0,e,!0)):delete r[c]);if(i!==a)for(let c in i)(!t||!le(t,c))&&(delete i[c],u=!0)}u&&Gt(e.attrs,"set","")}function cp(e,t,n,o){let[r,i]=e.propsOptions,s=!1,a;if(t)for(let l in t){if(Ft(l))continue;let u=t[l],f;r&&le(r,f=ce(l))?!i||!i.includes(f)?n[f]=u:(a||(a={}))[f]=u:Cs(e.emitsOptions,l)||(!(l in o)||u!==o[l])&&(o[l]=u,s=!0)}if(i){let l=Q(n),u=a||ee;for(let f=0;f<i.length;f++){let c=i[f];n[c]=Tl(r,l,c,u[c],e,!le(u,c))}}return s}function Tl(e,t,n,o,r,i){let s=e[n];if(s!=null){let a=le(s,"default");if(a&&o===void 0){let l=s.default;if(s.type!==Function&&!s.skipFactory&&Z(l)){let{propsDefaults:u}=r;if(n in u)o=u[n];else{let f=Is(r);o=u[n]=l.call(null,t),f()}}else o=l;r.ce&&r.ce._setProp(n,o)}s[0]&&(i&&!a?o=!1:s[1]&&(o===""||o===ze(n))&&(o=!0))}return o}function lv(e,t,n=!1){let o=t.propsCache,r=o.get(e);if(r)return r;let i=e.props,s={},a=[];if(!i&&!!1)return se(e)&&o.set(e,An),An;if(H(i))for(let f=0;f<i.length;f++){let c=ce(i[f]);Lf(c)&&(s[c]=ee)}else if(i)for(let f in i){let c=ce(f);if(Lf(c)){let d=i[f],p=s[c]=H(d)||Z(d)?{type:d}:J({},d),v=p.type,m=!1,N=!0;if(H(v))for(let w=0;w<v.length;++w){let b=v[w],E=Z(b)&&b.name;if(E==="Boolean"){m=!0;break}else E==="String"&&(N=!1)}else m=Z(v)&&v.name==="Boolean";p[0]=m,p[1]=N,(m||le(p,"default"))&&a.push(c)}}let u=[s,a];return se(e)&&o.set(e,u),u}function Lf(e){return e[0]!=="$"&&!Ft(e)}var Ul=e=>e==="_"||e==="_ctx"||e==="$stable",Bl=e=>H(e)?e.map(st):[st(e)],cv=(e,t,n)=>{if(t._n)return t;let o=Il((...r)=>Bl(t(...r)),n);return o._c=!1,o},up=(e,t,n)=>{let o=e._ctx;for(let r in e){if(Ul(r))continue;let i=e[r];if(Z(i))t[r]=cv(r,i,o);else if(i!=null){let s=Bl(i);t[r]=()=>s}}},fp=(e,t)=>{let n=Bl(t);e.slots.default=()=>n},pp=(e,t,n)=>{for(let o in t)(n||!Ul(o))&&(e[o]=t[o])},uv=(e,t,n)=>{let o=e.slots=ap();if(e.vnode.shapeFlag&32){let r=t._;r?(pp(o,t,n),n&&Li(o,"_",r,!0)):up(t,o)}else t&&fp(e,t)},fv=(e,t,n)=>{let{vnode:o,slots:r}=e,i=!0,s=ee;if(o.shapeFlag&32){let a=t._;a?n&&a===1?i=!1:pp(r,t,n):(i=!t.$stable,up(t,r)),s=t}else t&&(fp(e,t),s={default:1});if(i)for(let a in r)!Ul(a)&&s[a]==null&&delete r[a]};function pv(){let e=[]}var Oe=ms;function Hl(e){return dp(e)}function jl(e){return dp(e,rE)}function dp(e,t){pv();let n=vr();n.__VUE__=!0;let{insert:o,remove:r,patchProp:i,createElement:s,createText:a,createComment:l,setText:u,setElementText:f,parentNode:c,nextSibling:d,setScopeId:p=Ie,insertStaticContent:v}=e,m=(h,_,O,V=null,D=null,R=null,U=void 0,F=null,L=!!_.dynamicChildren)=>{if(h===_)return;h&&!Vt(h,_)&&(V=vi(h),et(h,D,R,!0),h=null),_.patchFlag===-2&&(L=!1,_.dynamicChildren=null),_.dynamicChildren&&h&&h.dynamicChildren&&h.dynamicChildren.hasOnce&&(_.dynamicChildren===An&&(_.dynamicChildren=[]),_.dynamicChildren.hasOnce=!0);let{type:k,ref:X,shapeFlag:B}=_;switch(k){case Pn:N(h,_,O,V);break;case Te:w(h,_,O,V);break;case mn:h==null&&b(_,O,V,U);break;case Ve:$(h,_,O,V,D,R,U,F,L);break;default:B&1?x(h,_,O,V,D,R,U,F,L):B&6?M(h,_,O,V,D,R,U,F,L):(B&64||B&128)&&k.process(h,_,O,V,D,R,U,F,L,No)}X!=null&&D?$o(X,h&&h.ref,R,_||h,!_):X==null&&h&&h.ref!=null&&$o(h.ref,null,R,h,!0)},N=(h,_,O,V)=>{if(h==null)o(_.el=a(_.children),O,V);else{let D=_.el=h.el;_.children!==h.children&&u(D,_.children)}},w=(h,_,O,V)=>{h==null?o(_.el=l(_.children||""),O,V):_.el=h.el},b=(h,_,O,V)=>{[h.el,h.anchor]=v(h.children,_,O,V,h.el,h.anchor)},E=(h,_,O,V)=>{if(_.children!==h.children){let D=d(h.anchor);g(h),[_.el,_.anchor]=v(_.children,O,D,V)}else _.el=h.el,_.anchor=h.anchor},y=({el:h,anchor:_},O,V)=>{let D;for(;h&&h!==_;)D=d(h),o(h,O,V),h=D;o(_,O,V)},g=({el:h,anchor:_})=>{let O;for(;h&&h!==_;)O=d(h),r(h),h=O;r(_)},x=(h,_,O,V,D,R,U,F,L)=>{if(_.type==="svg"?U="svg":_.type==="math"&&(U="mathml"),h==null)C(_,O,V,D,R,U,F,L);else{let k=h.el&&h.el._isVueCE?h.el:null;try{k&&k._beginPatch(),I(h,_,D,R,U,F,L)}finally{k&&k._endPatch()}}},C=(h,_,O,V,D,R,U,F)=>{let L,k,{props:X,shapeFlag:B,transition:K,dirs:G}=h;if(L=h.el=s(h.type,R,X&&X.is,X),B&8?f(L,h.children):B&16&&T(h.children,L,null,V,D,_l(h,R),U,F),G&&Yt(h,null,V,"created"),S(L,h,h.scopeId,U,V),X){for(let ge in X)ge!=="value"&&!Ft(ge)&&i(L,ge,null,X[ge],R,V);"value"in X&&i(L,"value",null,X.value,R),(k=X.onVnodeBeforeMount)&&it(k,V,h)}G&&Yt(h,null,V,"beforeMount");let ue=hp(D,K);ue?K.beforeEnter(L):K&&!K.persisted&&(L[Ol]=!0),o(L,_,O),((k=X&&X.onVnodeMounted)||ue||G)&&Oe(()=>{let de;k&&it(k,V,h),ue&&K.enter(L),G&&Yt(h,null,V,"mounted")},D)},S=(h,_,O,V,D)=>{if(O&&p(h,O),V)for(let R=0;R<V.length;R++)p(h,V[R]);if(D){let R=D.subTree;if(_===R||hs(R.type)&&(R.ssContent===_||R.ssFallback===_)){let U=D.vnode;S(h,U,U.scopeId,U.slotScopeIds,D.parent)}}},T=(h,_,O,V,D,R,U,F,L=0)=>{for(let k=L;k<h.length;k++){let X=h[k]=F?dn(h[k]):st(h[k]);m(null,X,_,O,V,D,R,U,F)}},I=(h,_,O,V,D,R,U)=>{let F=_.el=h.el,{patchFlag:L,dynamicChildren:k,dirs:X}=_;L|=h.patchFlag&16;let B=h.props||ee,K=_.props||ee,G;if(O&&oo(O,!1),(G=K.onVnodeBeforeUpdate)&&it(G,O,_,h),X&&Yt(_,h,O,"beforeUpdate"),O&&oo(O,!0),k&&(!h.dynamicChildren||h.dynamicChildren.length!==k.length)&&(L=0,U=!1,k=null),(B.innerHTML&&K.innerHTML==null||B.textContent&&K.textContent==null)&&f(F,""),k?P(h.dynamicChildren,k,F,O,V,_l(_,D),R):U||me(h,_,F,null,O,V,_l(_,D),R,!1),L>0){if(L&16)A(F,B,K,O,D);else if(L&2&&B.class!==K.class&&i(F,"class",null,K.class,D),L&4&&i(F,"style",B.style,K.style,D),L&8){let ue=_.dynamicProps;for(let ge=0;ge<ue.length;ge++){let de=ue[ge],Ae=B[de],$e=K[de];($e!==Ae||de==="value")&&i(F,de,Ae,$e,D,O)}}L&1&&h.children!==_.children&&f(F,_.children)}else!U&&k==null&&A(F,B,K,O,D);((G=K.onVnodeUpdated)||X)&&Oe(()=>{G&&it(G,O,_,h),X&&Yt(_,h,O,"updated")},V)},P=(h,_,O,V,D,R,U)=>{for(let F=0;F<_.length;F++){let L=h[F],k=_[F],X=L.el||Fo(L),B=X&&(L.type===Ve||!Vt(L,k)||L.shapeFlag&198)?c(X):O;m(L,k,B,null,V,D,R,U,!0)}},A=(h,_,O,V,D)=>{if(_!==O){if(_!==ee)for(let R in _)!Ft(R)&&!(R in O)&&i(h,R,_[R],null,D,V);for(let R in O){if(Ft(R))continue;let U=O[R],F=_[R];U!==F&&R!=="value"&&i(h,R,F,U,D,V)}"value"in O&&i(h,"value",_.value,O.value,D)}},$=(h,_,O,V,D,R,U,F,L)=>{let k=_.el=h?h.el:a(""),X=_.anchor=h?h.anchor:a(""),{patchFlag:B,dynamicChildren:K,slotScopeIds:G}=_;G&&(F=F?F.concat(G):G),h==null?(o(k,O,V),o(X,O,V),T(_.children||[],O,X,D,R,U,F,L)):B>0&&B&64&&K&&h.dynamicChildren&&h.dynamicChildren.length===K.length?(P(h.dynamicChildren,K,O,D,R,U,F),(_.key!=null||D&&_===D.subTree)&&Wl(h,_,!0)):me(h,_,O,X,D,R,U,F,L)},M=(h,_,O,V,D,R,U,F,L)=>{_.slotScopeIds=F,h==null?_.shapeFlag&512?D.ctx.activate(_,O,V,U,L):W(_,O,V,D,R,U,L):j(h,_,L)},W=(h,_,O,V,D,R,U)=>{let F=h.component=xp(h,V,D);if(Hr(h)&&(F.ctx.renderer=No),wp(F,!1,U),F.asyncDep){if(D&&D.registerDep(F,ae,U,R),!h.el){let L=F.subTree=ye(Te);w(null,L,_,O),h.placeholder=L.el}}else ae(F,h,_,O,D,R,U)},j=(h,_,O)=>{let V=_.component=h.component;if(iv(h,_,O))if(V.asyncDep&&!V.asyncResolved){_.el=h.el,_.placeholder=h.placeholder,pe(V,_,O);return}else V.next=_,V.update();else _.el=h.el,_.placeholder=h.placeholder,V.vnode=_},ae=(h,_,O,V,D,R,U)=>{let F=()=>{if(h.isMounted){let{next:B,bu:K,u:G,parent:ue,vnode:ge}=h;{let ht=mp(h);if(ht){B&&(B.el=ge.el,pe(h,B,U)),ht.asyncDep.then(()=>{let nn=()=>{h.job.flags&8||(D&&D.pendingBranch?Oe(nn,D):k())};nn.flags=48,Oe(nn,D)});return}}let de=B,Ae;oo(h,!1),B?(B.el=ge.el,pe(h,B,U)):B=ge,K&&In(K),(Ae=B.props&&B.props.onVnodeBeforeUpdate)&&it(Ae,ue,B,ge),oo(h,!0);let $e=ss(h),Ot=h.subTree;h.subTree=$e,m(Ot,$e,c(Ot.el||Fo(Ot)),vi(Ot),h,D,R),B.el=$e.el,de===null&&As(h,$e.el),G&&Oe(G,D),(Ae=B.props&&B.props.onVnodeUpdated)&&Oe(()=>it(Ae,ue,B,ge),D)}else{let B,{el:K,props:G}=_,{bm:ue,m:ge,parent:de,root:Ae,type:$e}=h,Ot=hn(_);if(oo(h,!1),ue&&In(ue),!Ot&&(B=G&&G.onVnodeBeforeMount)&&it(B,de,_),oo(h,!0),K&&_a){let ht=()=>{h.subTree=ss(h),_a(K,h.subTree,h,D,null)};Ot&&$e.__asyncHydrate?$e.__asyncHydrate(K,h,ht):ht()}else{Ae.ce&&Ae.ce._hasShadowRoot()&&Ae.ce._injectChildStyle($e,h.parent?h.parent.type:void 0);let ht=h.subTree=ss(h);m(null,ht,O,V,h,D,R),_.el=ht.el}if(ge&&Oe(ge,D),!Ot&&(B=G&&G.onVnodeMounted)){let ht=_;Oe(()=>it(B,de,ht),D)}(_.shapeFlag&256||de&&hn(de.vnode)&&de.vnode.shapeFlag&256)&&h.a&&Oe(h.a,D),h.isMounted=!0,_=O=V=null}};h.scope.on();let L=h.effect=new fn(F);h.scope.off();let k=h.update=L.run.bind(L),X=h.job=L.runIfDirty.bind(L);X.i=h,X.id=h.uid,L.scheduler=()=>bs(X),oo(h,!0),k()},pe=(h,_,O)=>{_.component=h;let V=h.vnode.props;h.vnode=_,h.next=null,av(h,_.props,V,O),fv(h,_.children,O),It(),jf(h),kt()},me=(h,_,O,V,D,R,U,F,L=!1)=>{let k=h&&h.children,X=h?h.shapeFlag:0,B=_.children,{patchFlag:K,shapeFlag:G}=_;if(K>0){if(K&128){Le(k,B,O,V,D,R,U,F,L);return}else if(K&256){ie(k,B,O,V,D,R,U,F,L);return}}G&8?(X&16&&ir(k,D,R),B!==k&&f(O,B)):X&16?G&16?Le(k,B,O,V,D,R,U,F,L):ir(k,D,R,!0):(X&8&&f(O,""),G&16&&T(B,O,V,D,R,U,F,L))},ie=(h,_,O,V,D,R,U,F,L)=>{h=h||An,_=_||An;let k=h.length,X=_.length,B=Math.min(k,X),K;for(K=0;K<B;K++){let G=_[K]=L?dn(_[K]):st(_[K]);m(h[K],G,O,null,D,R,U,F,L)}k>X?ir(h,D,R,!0,!1,B):T(_,O,V,D,R,U,F,L,B)},Le=(h,_,O,V,D,R,U,F,L)=>{let k=0,X=_.length,B=h.length-1,K=X-1;for(;k<=B&&k<=K;){let G=h[k],ue=_[k]=L?dn(_[k]):st(_[k]);if(Vt(G,ue))m(G,ue,O,null,D,R,U,F,L);else break;k++}for(;k<=B&&k<=K;){let G=h[B],ue=_[K]=L?dn(_[K]):st(_[K]);if(Vt(G,ue))m(G,ue,O,null,D,R,U,F,L);else break;B--,K--}if(k>B){if(k<=K){let G=K+1,ue=G<X?_[G].el:V;for(;k<=K;)m(null,_[k]=L?dn(_[k]):st(_[k]),O,ue,D,R,U,F,L),k++}}else if(k>K)for(;k<=B;)et(h[k],D,R,!0),k++;else{let G=k,ue=k,ge=new Map;for(k=ue;k<=K;k++){let mt=_[k]=L?dn(_[k]):st(_[k]);mt.key!=null&&ge.set(mt.key,k)}let de,Ae=0,$e=K-ue+1,Ot=!1,ht=0,nn=new Array($e);for(k=0;k<$e;k++)nn[k]=0;for(k=G;k<=B;k++){let mt=h[k];if(Ae>=$e){et(mt,D,R,!0);continue}let jt;if(mt.key!=null)jt=ge.get(mt.key);else for(de=ue;de<=K;de++)if(nn[de-ue]===0&&Vt(mt,_[de])){jt=de;break}jt===void 0?et(mt,D,R,!0):(nn[jt-ue]=k+1,jt>=ht?ht=jt:Ot=!0,m(mt,_[jt],O,null,D,R,U,F,L),Ae++)}let cu=Ot?dv(nn):An;for(de=cu.length-1,k=$e-1;k>=0;k--){let mt=ue+k,jt=_[mt],uu=_[mt+1],fu=mt+1<X?uu.el||Fo(uu):V;nn[k]===0?m(null,jt,O,fu,D,R,U,F,L):Ot&&(de<0||k!==cu[de]?Ee(jt,O,fu,2):de--)}}},Ee=(h,_,O,V,D=null)=>{let{el:R,type:U,transition:F,children:L,shapeFlag:k}=h;if(k&6){Ee(h.component.subTree,_,O,V);return}if(k&128){h.suspense.move(_,O,V);return}if(k&64){U.move(h,_,O,No);return}if(U===Ve){o(R,_,O);for(let B=0;B<L.length;B++)Ee(L[B],_,O,V);o(h.anchor,_,O);return}if(U===mn){y(h,_,O);return}if(V!==2&&k&1&&F)if(V===0)F.persisted&&!R[bt]?o(R,_,O):(F.beforeEnter(R),o(R,_,O),Oe(()=>F.enter(R),D));else{let{leave:B,delayLeave:K,afterLeave:G}=F,ue=()=>{h.ctx.isUnmounted?r(R):o(R,_,O)},ge=()=>{let de=R._isLeaving||!!R[bt];R._isLeaving&&R[bt](!0),F.persisted&&!de?ue():B(R,()=>{ue(),G&&G()})};K?K(R,ue,ge):ge()}else o(R,_,O)},et=(h,_,O,V=!1,D=!1)=>{let{type:R,props:U,ref:F,children:L,dynamicChildren:k,shapeFlag:X,patchFlag:B,dirs:K,cacheIndex:G,memo:ue}=h;if((B===-2||k&&k.hasOnce)&&(D=!1),F!=null&&(It(),$o(F,null,O,h,!0),kt()),G!=null&&(!h.ctx||h.ctx===_)&&(_.renderCache[G]=void 0),X&256&&_.ctx.deactivate(h))return;let ge=X&1&&K,de=!hn(h),Ae;if(de&&(Ae=U&&U.onVnodeBeforeUnmount)&&it(Ae,_,h),X&6)wm(h.component,O,V);else{if(X&128){h.suspense.unmount(O,V);return}ge&&Yt(h,null,_,"beforeUnmount"),X&64?h.type.remove(h,_,O,No,V):k&&!k.hasOnce&&(R!==Ve||B>0&&B&64)?ir(k,_,O,!1,!0):(R===Ve&&B&384||!D&&X&16)&&ir(L,_,O),V&&Ea(h)}let $e=ue!=null&&G==null;(de&&(Ae=U&&U.onVnodeUnmounted)||ge||$e)&&Oe(()=>{Ae&&it(Ae,_,h),ge&&Yt(h,null,_,"unmounted"),$e&&(h.el=null)},O)},Ea=h=>{let{type:_,el:O,anchor:V,transition:D}=h,R=_===Ve;if(R&&!D){au(O,V);return}if(_===mn){g(h),D&&!D.persisted&&D.afterLeave&&D.afterLeave();return}let U=R?Vr(h):h,F=()=>{R?c(O)&&au(O,V):r(O),D&&!D.persisted&&D.afterLeave&&D.afterLeave()};if(U&&U.shapeFlag&1&&D&&!D.persisted){let{leave:L,delayLeave:k}=D,X=U.el,B=()=>L(X,F);k?k(X,F,B):B()}else F()},au=(h,_)=>{let O;for(;h!==_;)O=d(h),r(h),h=O;r(_)},wm=(h,_,O)=>{let{bum:V,scope:D,job:R,subTree:U,um:F,m:L,a:k}=h;ds(L),ds(k),V&&In(V),D.stop(),R?(R.flags|=8,et(U,h,_,O)):U&&(U.transition=h.vnode.transition,et(U,h,_,O)),F&&Oe(F,_);let X=()=>{h.isUnmounted=!0};X.flags=16,Oe(X,_)},ir=(h,_,O,V=!1,D=!1,R=0)=>{for(let U=R;U<h.length;U++)et(h[U],_,O,V,D)},vi=h=>{if(h.shapeFlag&6)return vi(h.component.subTree);if(h.shapeFlag&128)return h.suspense.next();let _=d(h.anchor||h.el),O=_&&_[Jf];return O?d(O):_},lu=(h,_,O)=>{let V=h&&_._vnode?void 0:h&&h.component?h.component.uid:Ov();Fg(()=>{h==null?_._vnode&&et(_._vnode,null,null,!0):m(_._vnode||null,h,_,null,null,null,O),_._vnode=h},V)},No={p:m,um:et,m:Ee,r:Ea,mt:W,mc:T,pc:me,pbc:P,n:vi,o:e},va,_a;return t&&([va,_a]=t(No)),{render:lu,hydrate:va,createApp:ZE(lu,va)}}function _l({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function oo({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function hp(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function Wl(e,t,n=!1){let o=e.children,r=t.children;if(H(o)&&H(r))for(let i=0;i<o.length;i++){let s=o[i],a=r[i];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=r[i]=dn(r[i]),a.el=s.el),!n&&a.patchFlag!==-2&&Wl(s,a)),a.type===Pn&&(a.patchFlag===-1&&(a=r[i]=dn(a)),a.el=s.el),a.type===Te&&!a.el&&(a.el=s.el)}}function dv(e){let t=e.slice(),n=[0],o,r,i,s,a,l=e.length;for(o=0;o<l;o++){let u=e[o];if(u!==0){if(r=n[n.length-1],e[r]<u){t[o]=r,n.push(o);continue}for(i=0,s=n.length-1;i<s;)a=i+s>>1,e[n[a]]<u?i=a+1:s=a;u<e[n[i]]&&(i>0&&(t[o]=n[i-1]),n[i]=o)}}for(i=n.length,s=n[i-1];i-- >0;)n[i]=s,s=t[s];return n}function mp(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:mp(t)}function ds(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Fo(e){if(e.placeholder)return e.placeholder;let t=e.component;if(t)return Fo(t.subTree);let n=e.suspense;return n&&n.activeBranch?Fo(n.activeBranch):null}var hs=e=>e.__isSuspense,wl=0,Ol=Symbol("_deferredEnter"),hv={name:"Suspense",__isSuspense:!0,process(e,t,n,o,r,i,s,a,l,u){if(e==null)gv(t,n,o,r,i,s,a,l,u);else{let f=e.suspense;if(i&&i.deps>0&&!i.isHydrating){let c=f.parentComponent;if(!!c&&c.suspense===i&&c.suspenseId!==i.pendingId?i.pendingBranch&&!Vt(t.ssContent,f.pendingBranch||f.activeBranch):!f.isInFallback){t.suspense=f,f.vnode=t,t.el=e.el;return}}Ev(e,t,n,o,r,s,a,l,u)}},hydrate:vv,normalize:_v},mv=hv;function Mr(e,t){let n=e.props&&e.props[t];Z(n)&&n()}function $f(e){let t=[];Cl(e,t,!0),t.length&&Zt(t)}function Cl(e,t,n){let{el:o,transition:r,children:i,shapeFlag:s}=e;if(s&6){Cl(e.component.subTree,t,n);return}if(!(s&192)&&(s&1&&(!n&&o&&o[Ol]&&(o[Ol]=void 0,r&&!r.persisted&&(r.beforeEnter(o),t.push(()=>r.enter(o)))),n=!1),s&16))for(let a=0;a<i.length;a++)Cl(i[a],t,n)}function gv(e,t,n,o,r,i,s,a,l){let{p:u,o:{createElement:f}}=l,c=f("div"),d=e.suspense=gp(e,r,o,t,c,n,i,s,a,l);u(null,d.pendingBranch=e.ssContent,c,null,o,d,i,s),d.deps>0?(Mr(e,"onPending"),Mr(e,"onFallback"),u(null,e.ssFallback,t,n,o,null,i,s),Uo(d,e.ssFallback)):d.resolve(!1,!0)}function Ev(e,t,n,o,r,i,s,a,{p:l,um:u,o:{createElement:f}}){let c=t.suspense=e.suspense;c.vnode=t,t.el=e.el;let d=t.ssContent,p=t.ssFallback,{activeBranch:v,pendingBranch:m,isInFallback:N,isHydrating:w}=c;if(m)c.pendingBranch=d,Vt(m,d)?(c.deps++,l(m,d,w?n:c.hiddenContainer,null,r,c,i,s,a),c.deps--,c.deps<=0?c.resolve():N&&!w&&!c.isFallbackMountPending&&(l(v,p,n,o,r,null,i,s,a),Uo(c,p))):(c.pendingId=wl++,w?(c.isHydrating=!1,c.activeBranch=m):u(m,r,c),c.deps=0,Ep(c),c.hiddenContainer=f("div"),N?(l(null,d,c.hiddenContainer,null,r,c,i,s,a),c.deps<=0?c.resolve():c.isFallbackMountPending||(l(v,p,n,o,r,null,i,s,a),Uo(c,p))):v&&Vt(v,d)?(l(v,d,n,o,r,c,i,s,a),c.resolve(!0)):(l(null,d,c.hiddenContainer,null,r,c,i,s,a),c.deps<=0&&c.resolve()));else if(v&&Vt(v,d))l(v,d,n,o,r,c,i,s,a),Uo(c,d);else if(Mr(t,"onPending"),c.pendingBranch=d,c.pendingId=wl++,l(null,d,c.hiddenContainer,null,r,c,i,s,a),c.deps<=0)c.resolve();else{let{timeout:b}=c;b>0?c.timeoutTimer=setTimeout(()=>{c.timeoutTimer=void 0,c.fallback(c.vnode.ssFallback)},b):b===0&&c.fallback(p)}}function gp(e,t,n,o,r,i,s,a,l,u,f=!1){let{p:c,m:d,um:p,n:v,o:{parentNode:m,remove:N}}=u,w,b=yv(e);b&&t&&t.pendingBranch&&(w=t.pendingId,t.deps++);let E=e.props?Do(e.props.timeout):void 0,y=i,g={vnode:e,parent:t,parentComponent:n,namespace:s,container:o,hiddenContainer:r,deps:0,pendingId:wl++,timeout:typeof E=="number"?E:-1,timeoutTimer:void 0,activeBranch:null,isFallbackMountPending:!1,pendingBranch:null,isInFallback:!f,isHydrating:f,isUnmounted:!1,effects:[],resolve(x=!1,C=!1){let{vnode:S,activeBranch:T,pendingBranch:I,pendingId:P,effects:A,parentComponent:$,container:M,isInFallback:W}=g,j=g.parent;for(;j&&!j.pendingBranch;)j=j.parent;let ae=!1;if(g.isHydrating)g.isHydrating=!1;else if(!x){ae=T&&I.transition&&I.transition.mode==="out-in";let me=!1;ae&&(T.transition.afterLeave=()=>{if(P===g.pendingId&&!g.isUnmounted){$f(I),d(I,M,i===y&&!me?v(T):i,0);let ie=!1;if(j){let Le=M,Ee;for(;Ee=m(Le);)Le=Ee;ie=Le===j.hiddenContainer}ie||Zt(A),W&&S.ssFallback&&(S.ssFallback.el=null)}}),T&&!g.isFallbackMountPending&&(m(T.el||Fo(T))===M&&(i=v(T),me=!0),p(T,$,g,!0),!ae&&W&&S.ssFallback&&Oe(()=>S.ssFallback.el=null,g)),ae||($f(I),d(I,M,i,0))}clearTimeout(g.timeoutTimer),g.timeoutTimer=void 0,g.isFallbackMountPending=!1,Uo(g,I),g.pendingBranch=null,g.isInFallback=!1;let pe=0;for(let me=0;me<A.length;me++){let ie=A[me];ie.flags&32?Zt(ie):A[pe++]=ie}if(A.length=pe,j)for(let me=0;me<A.length;me++)j.effects.push(A[me]);else ae||Zt(A);g.effects=[],b&&t&&t.pendingBranch&&w===t.pendingId&&(w=void 0,t.deps--,t.deps===0&&!C&&t.resolve()),Mr(S,"onResolve")},fallback(x){if(g.isUnmounted||!g.pendingBranch)return;let{vnode:C,activeBranch:S,parentComponent:T,container:I,namespace:P}=g;Mr(C,"onFallback");let A=v(S),$=()=>{if(g.isFallbackMountPending=!1,g.isUnmounted||!g.isInFallback)return;let W=g.vnode.ssFallback;c(null,W,I,A,T,null,P,a,l),Uo(g,W)},M=x.transition&&x.transition.mode==="out-in";M&&(g.isFallbackMountPending=!0,S.transition.afterLeave=$),g.isInFallback=!0,p(S,T,null,!0),M||$()},move(x,C,S){g.activeBranch&&d(g.activeBranch,x,C,S),g.container=x},next(){return g.activeBranch&&v(g.activeBranch)},registerDep(x,C,S,T){let I=!!g.pendingBranch;I&&g.deps++;let P=x.vnode.el,A=$=>{x.asyncResolved=!0;let{vnode:M}=x;Al(x,$,!1),P&&(M.el=P);let W=!P&&x.subTree.el;C(x,M,m(P||x.subTree.el),P?null:v(x.subTree),g,T,S),W&&(M.placeholder=null,N(W)),As(x,M.el)};x.asyncDep.catch($=>(x.scope.active&&fo($,x,0,!1,!0),()=>null)).then($=>{if(x.isUnmounted||g.isUnmounted)return;let M=I&&g.pendingId===x.suspenseId;if(Fr(),!x.scope.active){M&&--g.deps===0&&g.resolve();return}if(!M&&g.pendingBranch){let W=()=>{x.isUnmounted||g.isUnmounted||!x.scope.active||(g.pendingBranch?ms(W,g):A($))};W.flags=48,ms(W,g);return}A($),M&&--g.deps===0&&g.resolve()})},unmount(x,C){if(g.isUnmounted=!0,clearTimeout(g.timeoutTimer),g.timeoutTimer=void 0,w!==void 0){let S=g.parent,T=w;w=void 0,Zt(()=>{S.pendingId===T&&!S.isUnmounted&&--S.deps===0&&S.resolve()})}g.activeBranch&&p(g.activeBranch,n,x,C),g.pendingBranch&&(p(g.pendingBranch,n,g,C),Ep(g))}};return g}function vv(e,t,n,o,r,i,s,a,l){let u=t.suspense=gp(t,o,n,e.parentNode,document.createElement("div"),null,r,i,s,a,!0),f=l(e,u.pendingBranch=t.ssContent,n,u,i,s);return u.deps===0&&u.resolve(!1,!0),f}function _v(e){let{shapeFlag:t,children:n}=e,o=t&32;e.ssContent=Ff(o?n.default:n),e.ssFallback=o?Ff(n.fallback):ye(Te)}function Ff(e){let t;if(Z(e)){let n=lo&&e._c;n&&(e._d=!1,Lr()),e=e(),n&&(e._d=!0,t=Ge,Ds())}return H(e)&&(e=Fl(e)),e=st(e),t&&!e.dynamicChildren&&(e.dynamicChildren=t.filter(n=>n!==e)),e}function Ep(e){let{effects:t}=e;for(let n=0;n<t.length;n++){let o=t[n];o.flags&16&&Zt(o)}t.length=0}function ms(e,t){t&&t.pendingBranch?H(e)?t.effects.push(...e):t.effects.push(e):Zt(e)}function Uo(e,t){e.activeBranch=t;let{vnode:n,parentComponent:o}=e,r=t.el;for(;!r&&t.component;)t=t.component.subTree,r=t.el;n.el=r,o&&o.subTree===n&&(o.vnode.el=r,As(o,r))}function yv(e){let t=e.props&&e.props.suspensible;return t!=null&&t!==!1}var Ve=Symbol.for("v-fgt"),Pn=Symbol.for("v-txt"),Te=Symbol.for("v-cmt"),mn=Symbol.for("v-stc"),gn=[],Ge=null;function Lr(e=!1){gn.push(Ge=e?null:[])}function Ds(){gn.pop(),Ge=gn[gn.length-1]||null}var lo=1;function $r(e,t=!1){lo+=e,e<0&&Ge&&t&&(Ge.hasOnce=!0)}function vp(e){return e.dynamicChildren=lo>0?Ge||An:null,Ds(),lo>0&&Ge&&Ge.push(e),e}function bv(e,t,n,o,r,i){return vp(Kl(e,t,n,o,r,i,!0))}function gs(e,t,n,o,r){return vp(ye(e,t,n,o,r,!0))}function En(e){return e?e.__v_isVNode===!0:!1}function Vt(e,t){return e.type===t.type&&e.key===t.key}var Nv;function Sv(e){Nv=e}var _p=({key:e})=>e??null,as=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?z(e)||xe(e)||Z(e)?{i:Ke,r:e,k:t,f:!!n}:e:null);function Kl(e,t=null,n=null,o=0,r=null,i=e===Ve?0:1,s=!1,a=!1){let l={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&_p(t),ref:t&&as(t),scopeId:Ns,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:i,patchFlag:o,dynamicProps:r,dynamicChildren:null,appContext:null,ctx:Ke};return a?(Es(l,n),i&128&&e.normalize(l)):n&&(l.shapeFlag|=z(n)?8:16),lo>0&&!s&&Ge&&(l.patchFlag>0||i&6)&&l.patchFlag!==32&&Ge.push(l),l}var ye=xv;function xv(e,t=null,n=null,o=0,r=null,i=!1){if((!e||e===tp)&&(e=Te),En(e)){let a=en(e,t,!0);return n&&Es(a,n),lo>0&&!i&&Ge&&(a.shapeFlag&6?Ge[Ge.indexOf(e)]=a:Ge.push(a)),a.patchFlag=-2,a}if(kv(e)&&(e=e.__vccOpts),t){t=yp(t);let{class:a,style:l}=t;a&&!z(a)&&(t.class=Qn(a)),se(l)&&(to(l)&&!H(l)&&(l=J({},l)),t.style=Yn(l))}let s=z(e)?1:hs(e)?128:xs(e)?64:se(e)?4:Z(e)?2:0;return Kl(e,t,n,o,r,s,i,!0)}function yp(e){return e?to(e)?J({},e):lp(e)?J({},e[Ap]||e):e:null}function en(e,t,n=!1,o=!1){let{props:r,ref:i,patchFlag:s,children:a,transition:l}=e,u=t?Np(r||{},t):r,f={__v_isVNode:!0,__v_skip:!0,type:e.type,props:u,key:u&&_p(u),ref:t&&t.ref?n&&i?H(i)?i.concat(as(t)):[i,as(t)]:as(t):i,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:a,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==Ve?s===-1?16:s|16:s,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:l,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&en(e.ssContent),ssFallback:e.ssFallback&&en(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return l&&o&&Pt(f,l.clone(f)),f}function Xl(e=" ",t=0){return ye(Pn,null,e,t)}function Tv(e,t){let n=ye(mn,null,e);return n.staticCount=t,n}function bp(e="",t=!1){return t?(Lr(),gs(Te,null,e)):ye(Te,null,e)}function st(e){return e==null||typeof e=="boolean"?ye(Te):H(e)?ye(Ve,null,e.slice()):En(e)?dn(e):ye(Pn,null,String(e))}function dn(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:en(e)}function Es(e,t){let n=0,{shapeFlag:o}=e;if(t==null)t=null;else if(H(t))n=16;else if(typeof t=="object")if(o&65){let r=t.default;r&&(r._c&&(r._d=!1),Es(e,r()),r._c&&(r._d=!0));return}else{n=32;let r=t._;!r&&!lp(t)?t._ctx=Ke:r===3&&Ke&&(Ke.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else if(Z(t)){if(o&65){Es(e,{default:t});return}t={default:t,_ctx:Ke},n=32}else t=String(t),o&64?(n=16,t=[Xl(t)]):n=8;e.children=t,e.shapeFlag|=n}function Np(...e){let t={};for(let n=0;n<e.length;n++){let o=e[n];for(let r in o)if(r==="class")t.class!==o.class&&(t.class=Qn([t.class,o.class]));else if(r==="style")t.style=Yn([t.style,o.style]);else if(Xt(r)){let i=t[r],s=o[r];s&&i!==s&&!(H(i)&&i.includes(s))?t[r]=i?[].concat(i,s):s:s==null&&i==null&&!Co(r)&&(t[r]=s)}else r!==""&&(t[r]=o[r])}return t}function it(e,t,n,o=null){Nt(e,t,7,[n,o])}var wv=op(),Sp=0;function Ov(){return Sp}function xp(e,t,n){let o=e.type,r=(t?t.appContext:e.appContext)||wv,i={uid:Sp++,vnode:e,type:o,parent:t,appContext:r,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new eo(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(r.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:lv(o,r),emitsOptions:nv(o,r),emit:null,emitted:null,propsDefaults:ee,inheritAttrs:o.inheritAttrs,ctx:ee,data:ee,props:ee,attrs:ee,slots:ee,refs:ee,setupState:ee,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return i.ctx={_:i},i.root=t?t.root:i,i.emit=tv.bind(null,i),e.ce&&e.ce(i),i}var We=null,qe=()=>We||Ke,vs,Mn;{let e=vr(),t=(n,o)=>{let r;return(r=e[n])||(r=e[n]=[]),r.push(o),i=>{r.length>1?r.forEach(s=>s(i)):r[0](i)}};vs=t("__VUE_INSTANCE_SETTERS__",n=>We=n),Mn=t("__VUE_SSR_SETTERS__",n=>co=n)}var Is=e=>{let t=We;return vs(e),e.scope.on(),()=>{e.scope.off(),vs(t)}},Fr=()=>{We&&We.scope.off(),vs(null)};function Tp(e){return e.vnode.shapeFlag&4}var co=!1;function wp(e,t=!1,n=!1){t&&Mn(t);let{props:o,children:r}=e.vnode,i=Tp(e);sv(e,o,i,t),uv(e,r,n||t);let s=i?Cv(e,t):void 0;return t&&Mn(!1),s}function Cv(e,t){let n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Sl);let{setup:o}=n;if(o){It();let r=e.setupContext=o.length>1?Dp(e):null,i=Is(e),s=uo(o,e,0,[e.props,r]),a=Pi(s);if(kt(),i(),(a||e.sp)&&!hn(e)&&Zf(e),a){if(s.then(Fr,Fr),t)return s.then(l=>{Mn(!0);try{Al(e,l,t)}finally{Mn(!1)}}).catch(l=>{fo(l,e,0,void 0,!0),e.ssrRender=(u,f)=>f("<!---->")});e.asyncDep=s}else Al(e,s,t)}else Cp(e,t)}function Al(e,t,n){Z(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:se(t)&&(e.setupState=Or(t)),Cp(e,n)}var _s,Dl;function zl(e){_s=e,Dl=t=>{t.render._rc&&(t.withProxy=new Proxy(t.ctx,$E))}}var Op=()=>!_s;function Cp(e,t,n){let o=e.type;if(!e.render){if(!t&&_s&&!o.render){let r=o.template||!1;if(r){let{isCustomElement:i,compilerOptions:s}=e.appContext.config,{delimiters:a,compilerOptions:l}=o,u=J(J({isCustomElement:i,delimiters:a},s),l);o.render=_s(r,u)}}e.render=o.render||Ie,Dl&&Dl(e)}}var Ap=Symbol(),Av={get(e,t){return je(e,"get",""),t===Ap?e:e[t]}};function Dp(e){let t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,Av),slots:e.slots,emit:e.emit,expose:t}}function Kr(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(Or(Ji(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Ir)return Ir[n](e)},has(t,n){return n in t||n in Ir}})):e.proxy}var Dv=/(?:^|[-_])\w/g,Iv=e=>e.replace(Dv,t=>t.toUpperCase()).replace(/[-_]/g,"");function ys(e,t=!0){return Z(e)?e.displayName||e.name:e.name||t&&e.__name}function Ip(e,t,n=!1){let o=ys(t);if(!o&&t.__file){let r=t.__file.match(/([^/\\]+)\.\w+$/);r&&(o=r[1])}if(!o&&e){let r=i=>{for(let s in i)if(i[s]===t)return s};o=r(e.components)||e.parent&&r(e.parent.type.components)||r(e.appContext.components)}return o?Iv(o):n?"App":"Anonymous"}function kv(e){return Z(e)&&"__vccOpts"in e}var Ue=(e,t)=>Sf(e,t,co);function Gl(e,t,n){try{$r(-1);let o=arguments.length;return o===2?se(t)&&!H(t)?En(t)?ye(e,null,[t]):ye(e,t):ye(e,null,t):(o>3?n=Array.prototype.slice.call(arguments,2):o===3&&En(n)&&(n=[n]),ye(e,t,n))}finally{$r(1)}}function kp(){return;function i(c){let d=[];c.type.props&&c.props&&d.push(s("props",Q(c.props))),c.setupState!==ee&&d.push(s("setup",c.setupState)),c.data!==ee&&d.push(s("data",Q(c.data)));let p=l(c,"computed");p&&d.push(s("computed",p));let v=l(c,"inject");return v&&d.push(s("injected",v)),d.push(["div",{},["span",{style:o.style+";opacity:0.66"},"$ (internal): "],["object",{object:c}]]),d}function s(c,d){return d=J({},d),Object.keys(d).length?["div",{style:"line-height:1.25em;margin-bottom:0.6em"},["div",{style:"color:#476582"},c],["div",{style:"padding-left:1.25em"},...Object.keys(d).map(p=>["div",{},["span",o,p+": "],a(d[p],!1)])]]:["span",{}]}function a(c,d=!0){return typeof c=="number"?["span",t,c]:typeof c=="string"?["span",n,JSON.stringify(c)]:typeof c=="boolean"?["span",o,c]:se(c)?["object",{object:d?Q(c):c}]:["span",n,String(c)]}function l(c,d){let p=c.type;if(Z(p))return;let v={};for(let m in c.ctx)u(p,m,d)&&(v[m]=c.ctx[m]);return v}function u(c,d,p){let v=c[p];if(H(v)&&v.includes(d)||se(v)&&d in v||c.extends&&u(c.extends,d,p)||c.mixins&&c.mixins.some(m=>u(m,d,p)))return!0}function f(c){return Fe(c)?"ShallowRef":c.effect?"ComputedRef":"Ref"}}function Rv(e,t,n,o){let r=n[o];if(r&&Rp(r,e))return r;let i=t();return i.memo=e.slice(),i.cacheIndex=o,n[o]=i}function Rp(e,t){let n=e.memo;if(n.length!=t.length)return!1;for(let o=0;o<n.length;o++)if(ke(n[o],t[o]))return!1;return lo>0&&Ge&&Ge.push(e),!0}var Vp="3.5.46",ks=Ie,Vv=Mg,Pv=Mo,Mv=Kf,Lv={createComponentInstance:xp,setupComponent:wp,renderComponentRoot:ss,setCurrentRenderingInstance:Rr,isVNode:En,normalizeVNode:st,getComponentPublicInstance:Kr,ensureValidVNode:$l,pushWarningContext:Cg,popWarningContext:Ag},$v=Lv,Fv=null,Uv=null,Bv=null;var Zl,Pp=typeof window<"u"&&window.trustedTypes;if(Pp)try{Zl=Pp.createPolicy("vue",{createHTML:e=>e})}catch{}var nd=Zl?e=>Zl.createHTML(e):e=>e,Hv="http://www.w3.org/2000/svg",jv="http://www.w3.org/1998/Math/MathML",_n=typeof document<"u"?document:null,Mp=_n&&_n.createElement("template"),od={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,o)=>{let r=t==="svg"?_n.createElementNS(Hv,e):t==="mathml"?_n.createElementNS(jv,e):n?_n.createElement(e,{is:n}):_n.createElement(e);return e==="select"&&o&&o.multiple!=null&&r.setAttribute("multiple",o.multiple),r},createText:e=>_n.createTextNode(e),createComment:e=>_n.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>_n.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,o,r,i){let s=n?n.previousSibling:t.lastChild;if(r&&(r===i||r.nextSibling))for(;t.insertBefore(r.cloneNode(!0),n),!(r===i||!(r=r.nextSibling)););else{Mp.innerHTML=nd(o==="svg"?`<svg>${e}</svg>`:o==="mathml"?`<math>${e}</math>`:e);let a=Mp.content;if(o==="svg"||o==="mathml"){let l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}t.insertBefore(a,n)}return[s?s.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},Ln="transition",Xr="animation",Ho=Symbol("_vtc"),rd={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},id=J({},ws,rd),Wv=e=>(e.displayName="Transition",e.props=id,e),Kv=Wv((e,{slots:t})=>Gl(kl,sd(e),t)),po=(e,t=[])=>{H(e)?e.forEach(n=>n(...t)):e&&e(...t)},Lp=e=>e?H(e)?e.some(t=>t.length>1):e.length>1:!1;function sd(e){let t={};for(let A in e)A in rd||(t[A]=e[A]);if(e.css===!1)return t;let{name:n="v",type:o,duration:r,enterFromClass:i=`${n}-enter-from`,enterActiveClass:s=`${n}-enter-active`,enterToClass:a=`${n}-enter-to`,appearFromClass:l=i,appearActiveClass:u=s,appearToClass:f=a,leaveFromClass:c=`${n}-leave-from`,leaveActiveClass:d=`${n}-leave-active`,leaveToClass:p=`${n}-leave-to`}=e,v=Xv(r),m=v&&v[0],N=v&&v[1],{onBeforeEnter:w,onEnter:b,onEnterCancelled:E,onLeave:y,onLeaveCancelled:g,onBeforeAppear:x=w,onAppear:C=b,onAppearCancelled:S=E}=t,T=(A,$,M,W)=>{A._enterResolve=void 0,A._enterCancelled=W,$n(A,$?f:a),$n(A,$?u:s),M&&M()},I=(A,$)=>{A._leaveResolve=void 0,A._isLeaving=!1,$n(A,c),$n(A,p),$n(A,d),$&&$()},P=A=>($,M)=>{let W=A?C:b,j=()=>{$._enterResolve===j&&T($,A,M)};$._enterResolve=j,po(W,[$,j]),$p(()=>{$n($,A?l:i),$._enterResolve===j&&(tn($,A?f:a),Lp(W)||Fp($,o,m,j))})};return J(t,{onBeforeEnter(A){po(w,[A]),tn(A,i),tn(A,s)},onBeforeAppear(A){po(x,[A]),tn(A,l),tn(A,u)},onEnter:P(!1),onAppear:P(!0),onLeave(A,$){A._isLeaving=!0;let M=()=>{A._leaveResolve===M&&I(A,$)};A._leaveResolve=M,tn(A,c),A._enterCancelled?(tn(A,d),ec(A)):(ec(A),tn(A,d)),$p(()=>{A._leaveResolve===M&&($n(A,c),tn(A,p),Lp(y)||Fp(A,o,N,M))}),po(y,[A,M])},onEnterCancelled(A){T(A,!1,void 0,!0),po(E,[A])},onAppearCancelled(A){T(A,!0,void 0,!0),po(S,[A])},onLeaveCancelled(A){I(A),po(g,[A])}})}function Xv(e){if(e==null)return null;if(se(e))return[ql(e.enter),ql(e.leave)];{let t=ql(e);return[t,t]}}function ql(e){return Do(e)}function tn(e,t){t.split(/\s+/).forEach(n=>n&&e.classList.add(n)),(e[Ho]||(e[Ho]=new Set)).add(t)}function $n(e,t){t.split(/\s+/).forEach(o=>o&&e.classList.remove(o));let n=e[Ho];n&&(n.delete(t),n.size||(e[Ho]=void 0))}function $p(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}var zv=0;function Fp(e,t,n,o){let r=e._endId=++zv,i=()=>{r===e._endId&&o()};if(n!=null)return setTimeout(i,n);let{type:s,timeout:a,propCount:l}=ad(e,t);if(!s)return o();let u=s+"end",f=0,c=()=>{e.removeEventListener(u,d),i()},d=p=>{p.target===e&&++f>=l&&c()};setTimeout(()=>{f<l&&c()},a+1),e.addEventListener(u,d)}function ad(e,t){let n=window.getComputedStyle(e),o=v=>(n[v]||"").split(", "),r=o(`${Ln}Delay`),i=o(`${Ln}Duration`),s=Up(r,i),a=o(`${Xr}Delay`),l=o(`${Xr}Duration`),u=Up(a,l),f=null,c=0,d=0;t===Ln?s>0&&(f=Ln,c=s,d=i.length):t===Xr?u>0&&(f=Xr,c=u,d=l.length):(c=Math.max(s,u),f=c>0?s>u?Ln:Xr:null,d=f?f===Ln?i.length:l.length:0);let p=f===Ln&&/\b(?:transform|all)(?:,|$)/.test(o(`${Ln}Property`).toString());return{type:f,timeout:c,propCount:d,hasTransform:p}}function Up(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((n,o)=>Bp(n)+Bp(e[o])))}function Bp(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function ec(e){return(e?e.ownerDocument:document).body.offsetHeight}function Gv(e,t,n){let o=e[Ho];o&&(t=(t?[t,...o]:[...o]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}var Ms=Symbol("_vod"),rc=Symbol("_vsh"),ld={name:"show",beforeMount(e,{value:t},{transition:n}){e[Ms]=e.style.display==="none"?"":e.style.display,n&&t?n.beforeEnter(e):zr(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:o}){!t!=!n&&(o?t?(o.beforeEnter(e),zr(e,!0),o.enter(e)):o.leave(e,()=>{zr(e,!1)}):zr(e,t))},beforeUnmount(e,{value:t}){zr(e,t)}};function zr(e,t){e.style.display=t?e[Ms]:"none",e[rc]=!t}function qv(){ld.getSSRProps=({value:e})=>{if(!e)return{style:{display:"none"}}}}var cd=Symbol("");function Jv(e){let t=qe();if(!t)return;let n=(i=e(t.proxy))=>{Array.from(document.querySelectorAll(`[data-v-owner="${t.uid}"]`)).forEach(s=>Ls(s,i))},o={uid:String(t.uid),update:n};Ro(()=>o.update=void 0),t.ut=(i,s)=>{i&&(i[jo]=[s,o],ud(i),tc(i)),n()};let r=()=>{let i=e(t.proxy);t.ce?Ls(t.ce,i):nc(t.subTree,i),n(i)};Vl(()=>{Zt(r)}),jr(()=>{Bo(r,Ie,{flush:"post"});let i=new MutationObserver(r);i.observe(t.subTree.el.parentNode,{childList:!0}),Wr(()=>i.disconnect())})}var jo=Symbol("");function tc(e,t){let[n,o]=e[jo],r;if(o.update)for(let i=e;i&&i!==n;i=i.nextSibling)i.nodeType===1&&(!t||(t===!0||t.has(i))&&(i.getAttribute("data-v-owner")||o.uid)===o.uid)&&(i.setAttribute("data-v-owner",o.uid),r=o.update);return r}function ud(e){let t=e.parentNode;if(t){let n=t[jo];n||(n=t[jo]=new Set,new MutationObserver(Yv).observe(t,{childList:!0})),n.add(e)}}function Yv(e,t){let n=e[0].target,o=n[jo],r=new Set;for(let{addedNodes:s}of e)s.forEach(a=>r.add(a));let i=new Set;o.forEach(s=>{s.parentNode!==n?(o.delete(s),ud(s),i.add(tc(s,!0))):r.size&&i.add(tc(s,r))}),i.forEach(s=>s&&s()),o.size||(t.disconnect(),n[jo]=void 0)}function nc(e,t){if(e.shapeFlag&128){let n=e.suspense;e=n.activeBranch,n.pendingBranch&&!n.isHydrating&&n.effects.push(()=>{nc(n.activeBranch,t)})}for(;e.component;)e=e.component.subTree;if(e.shapeFlag&1&&e.el)Ls(e.el,t);else if(e.type===Ve)e.children.forEach(n=>nc(n,t));else if(e.type===mn){let{el:n,anchor:o}=e;for(;n&&(Ls(n,t),n!==o);)n=n.nextSibling}}function Ls(e,t){if(e.nodeType===1){let n=e.style,o="";for(let r in t){let i=Ya(t[r]);n.setProperty(`--${r}`,i),o+=`--${r}: ${i};`}n[cd]=o}}var Qv=/(?:^|;)\s*display\s*:/;function Zv(e,t,n){let o=e.style,r=z(n),i=!1;if(n&&!r){if(t)if(z(t))for(let s of t.split(";")){let a=s.slice(0,s.indexOf(":")).trim();n[a]==null&&Gr(o,a,"")}else for(let s in t)n[s]==null&&Gr(o,s,"");for(let s in n){s==="display"&&(i=!0);let a=n[s];a!=null?t_(e,s,!z(t)&&t?t[s]:void 0,a)||Gr(o,s,a):Gr(o,s,"")}}else if(r){if(t!==n){let s=o[cd];s&&(n+=";"+s),o.cssText=n,i=Qv.test(n)}}else t&&e.removeAttribute("style");Ms in e&&((!r||t!==n)&&(e[Ms]=i?o.display:""),e[rc]&&(o.display="none"))}var Rs=/\s*!important$/;function Gr(e,t,n){if(H(n))n.forEach(o=>Gr(e,t,o));else if(n==null&&(n=""),t.startsWith("--"))Rs.test(n)?e.setProperty(t,n.replace(Rs,""),"important"):e.setProperty(t,n);else{let o=e_(e,t);Rs.test(n)?e.setProperty(ze(o),n.replace(Rs,""),"important"):e[o]=n}}var Hp=["Webkit","Moz","ms"],Jl={};function e_(e,t){let n=Jl[t];if(n)return n;let o=ce(t);if(o!=="filter"&&o in e)return Jl[t]=o;o=Dt(o);for(let r=0;r<Hp.length;r++){let i=Hp[r]+o;if(i in e)return Jl[t]=i}return t}function t_(e,t,n,o){return e.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&z(o)&&n===o}var jp="http://www.w3.org/1999/xlink";function Wp(e,t,n,o,r,i=zu(t)){o&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(jp,t.slice(6,t.length)):e.setAttributeNS(jp,t,n):n==null||i&&!$i(n)?e.removeAttribute(t):e.setAttribute(t,i?"":De(n)?String(n):n)}function Kp(e,t,n,o,r){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?nd(n):n);return}let i=e.tagName;if(t==="value"&&i!=="PROGRESS"&&!i.includes("-")){let a=i==="OPTION"?e.getAttribute("value")||"":e.value,l=n==null?e.type==="checkbox"?"on":"":String(n);(a!==l||!("_value"in e))&&(e.value=l),n==null&&e.removeAttribute(t),e._value=n;return}let s=!1;if(n===""||n==null){let a=typeof e[t];a==="boolean"?n=$i(n):n==null&&a==="string"?(n="",s=!0):a==="number"&&(n=0,s=!0)}try{e[t]=n}catch{}s&&e.removeAttribute(r||t)}function yn(e,t,n,o){e.addEventListener(t,n,o)}function n_(e,t,n,o){e.removeEventListener(t,n,o)}var Xp=Symbol("_vei");function o_(e,t,n,o,r=null){let i=e[Xp]||(e[Xp]={}),s=i[t];if(o&&s)s.value=o;else{let[a,l]=s_(t);if(o){let u=i[t]=c_(o,r);yn(e,a,u,l)}else s&&(n_(e,a,s,l),i[t]=void 0)}}var r_=/(Once|Passive|Capture)$/,i_=/^on:?(?:Once|Passive|Capture)$/;function s_(e){let t,n;for(;(n=e.match(r_))&&!i_.test(e);)t||(t={}),e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===":"?e.slice(3):ze(e.slice(2)),t]}var Yl=0,a_=Promise.resolve(),l_=()=>Yl||(a_.then(()=>Yl=0),Yl=Date.now());function c_(e,t){let n=o=>{if(!o._vts)o._vts=Date.now();else if(o._vts<=n.attached)return;let r=n.value;if(H(r)){let i=o.stopImmediatePropagation;o.stopImmediatePropagation=()=>{i.call(o),o._stopped=!0};let s=r.slice(),a=[o];for(let l=0;l<s.length&&!o._stopped;l++){let u=s[l];u&&Nt(u,t,5,a)}}else Nt(r,t,5,[o])};return n.value=e,n.attached=l_(),n}var zp=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,fd=(e,t,n,o,r,i)=>{let s=r==="svg";t==="class"?Gv(e,o,s):t==="style"?Zv(e,n,o):Xt(t)?Co(t)||o_(e,t,n,o,i):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):u_(e,t,o,s))?(Kp(e,t,o),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&Wp(e,t,o,s,i,t!=="value")):e._isVueCE&&(f_(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!z(o)))?Kp(e,ce(t),o,i,t):(t==="true-value"?e._trueValue=o:t==="false-value"&&(e._falseValue=o),Wp(e,t,o,s))};function u_(e,t,n,o){if(o)return!!(t==="innerHTML"||t==="textContent"||t in e&&zp(t)&&Z(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){let r=e.tagName;if(r==="IMG"||r==="VIDEO"||r==="CANVAS"||r==="SOURCE")return!1}return zp(t)&&z(n)?!1:t in e}function f_(e,t){let n=e._def.props;if(!n)return!1;let o=ce(t);return Array.isArray(n)?n.some(r=>ce(r)===o):Object.keys(n).some(r=>ce(r)===o)}var Gp={};function pd(e,t,n){let o=at(e,t);Ao(o)&&(o=J({},o,t));class r extends $s{constructor(s){super(o,s,n)}}return r.def=o,r}var p_=((e,t)=>pd(e,t,xd)),d_=typeof HTMLElement<"u"?HTMLElement:class{},$s=class e extends d_{constructor(t,n={},o=Jr){super(),this._def=t,this._props=n,this._createApp=o,this._isVueCE=!0,this._instance=null,this._app=null,this._nonce=this._def.nonce,this._connected=!1,this._resolved=!1,this._patching=!1,this._dirty=!1,this._numberProps=null,this._styleChildren=new WeakSet,this._styleAnchors=new WeakMap,this._ob=null,this.shadowRoot&&o!==Jr?this._root=this.shadowRoot:t.shadowRoot!==!1?(this.attachShadow(J({},t.shadowRootOptions,{mode:"open"})),this._root=this.shadowRoot):this._root=this}connectedCallback(){if(!this.isConnected)return;!this.shadowRoot&&!this._resolved&&this._parseSlots(),this._connected=!0;let t=this;for(;t=t&&(t.assignedSlot||t.parentNode||t.host);)if(t instanceof e){this._parent=t;break}this._instance||(this._resolved?this._mount(this._def):t&&t._pendingResolve?this._pendingResolve=t._pendingResolve.then(()=>{if(this._pendingResolve=void 0,this.isConnected)return this._resolveDef()}):this._resolveDef())}_setParent(t=this._parent){t&&(this._instance.parent=t._instance,this._inheritParentContext(t))}_inheritParentContext(t=this._parent){t&&this._app&&Object.setPrototypeOf(this._app._context.provides,t._instance.provides)}disconnectedCallback(){this._connected=!1,Ur(()=>{this._connected||(this._ob&&(this._ob.disconnect(),this._ob=null),this._app&&this._app.unmount(),this._instance&&(this._instance.ce=void 0),this._app=this._instance=null,this._teleportTargets&&(this._teleportTargets.clear(),this._teleportTargets=void 0))})}_processMutations(t){for(let n of t)this._setAttr(n.attributeName)}_resolveDef(){if(this._pendingResolve)return this._pendingResolve;for(let o=0;o<this.attributes.length;o++)this._setAttr(this.attributes[o].name);this._ob=new MutationObserver(this._processMutations.bind(this)),this._ob.observe(this,{attributes:!0});let t=(o,r=!1)=>{this._resolved=!0,this._pendingResolve=void 0;let{props:i,styles:s}=o,a;if(i&&!H(i))for(let l in i){let u=i[l];(u===Number||u&&u.type===Number)&&(l in this._props&&(this._props[l]=Do(this._props[l])),(a||(a=Object.create(null)))[ce(l)]=!0)}this._numberProps=a,this._resolveProps(o),this.shadowRoot&&this._applyStyles(s),this._connected&&this._mount(o)},n=this._def.__asyncLoader;if(n)return this._pendingResolve=n().then(o=>{o.configureApp=this._def.configureApp,t(this._def=o,!0)}),this._pendingResolve;t(this._def)}_mount(t){this._app=this._createApp(t),this._inheritParentContext(),t.configureApp&&t.configureApp(this._app),this._app._ceVNode=this._createVNode(),this._app.mount(this._root);let n=this._instance&&this._instance.exposed;if(n)for(let o in n)le(this,o)||Object.defineProperty(this,o,{get:()=>no(n[o])})}_resolveProps(t){let{props:n}=t,o=H(n)?n:Object.keys(n||{});for(let r of Object.keys(this))r[0]!=="_"&&o.includes(r)&&this._setProp(r,this[r]);for(let r of o.map(ce))Object.defineProperty(this,r,{get(){return this._getProp(r)},set(i){this._setProp(r,i,!0,!this._patching)}})}_setAttr(t){if(t.startsWith("data-v-"))return;let n=this.hasAttribute(t),o=n?this.getAttribute(t):Gp,r=ce(t);n&&this._numberProps&&this._numberProps[r]&&(o=Do(o)),this._setProp(r,o,!1,!0)}_getProp(t){return this._props[t]}_setProp(t,n,o=!0,r=!1){if(n!==this._props[t]&&(this._dirty=!0,n===Gp?delete this._props[t]:(this._props[t]=n,t==="key"&&this._app&&(this._app._ceVNode.key=n)),r&&this._instance&&this._update(),o)){let i=this._ob;i&&(this._processMutations(i.takeRecords()),i.disconnect()),n===!0?this.setAttribute(ze(t),""):typeof n=="string"||typeof n=="number"?this.setAttribute(ze(t),n+""):n||this.removeAttribute(ze(t)),i&&i.observe(this,{attributes:!0})}}_update(){let t=this._createVNode();this._app&&(t.appContext=this._app._context),Sd(t,this._root)}_createVNode(){let t={};this.shadowRoot||(t.onVnodeMounted=t.onVnodeUpdated=this._renderSlots.bind(this));let n=ye(this._def,J(t,this._props));return this._instance||(n.ce=o=>{this._instance=o,o.ce=this,o.isCE=!0;let r=(i,s)=>{this.dispatchEvent(new CustomEvent(i,Ao(s[0])?J({detail:s},s[0]):{detail:s}))};o.emit=(i,...s)=>{r(i,s),ze(i)!==i&&r(ze(i),s)},this._setParent()}),n}_applyStyles(t,n,o){if(!t)return;if(n){if(n===this._def||this._styleChildren.has(n))return;this._styleChildren.add(n)}let r=this._nonce,i=this.shadowRoot,s=o?this._getStyleAnchor(o)||this._getStyleAnchor(this._def):this._getRootStyleInsertionAnchor(i),a=null;for(let l=t.length-1;l>=0;l--){let u=document.createElement("style");r&&u.setAttribute("nonce",r),u.textContent=t[l],i.insertBefore(u,a||s),a=u,l===0&&(o||this._styleAnchors.set(this._def,u),n&&this._styleAnchors.set(n,u))}}_getStyleAnchor(t){if(!t)return null;let n=this._styleAnchors.get(t);return n&&n.parentNode===this.shadowRoot?n:(n&&this._styleAnchors.delete(t),null)}_getRootStyleInsertionAnchor(t){for(let n=0;n<t.childNodes.length;n++){let o=t.childNodes[n];if(!(o instanceof HTMLStyleElement))return o}return null}_parseSlots(){let t=this._slots={},n;for(;n=this.firstChild;){let o=n.nodeType===1&&n.getAttribute("slot")||"default";(t[o]||(t[o]=[])).push(n),this.removeChild(n)}}_renderSlots(){let t=this._getSlots(),n=this._instance.type.__scopeId;for(let o=0;o<t.length;o++){let r=t[o],i=r.getAttribute("name")||"default",s=this._slots[i],a=r.parentNode;if(s)for(let l of s){if(n&&l.nodeType===1){let u=n+"-s",f=document.createTreeWalker(l,1);l.setAttribute(u,"");let c;for(;c=f.nextNode();)c.setAttribute(u,"")}a.insertBefore(l,r)}else for(;r.firstChild;)a.insertBefore(r.firstChild,r);a.removeChild(r)}}_getSlots(){let t=[this];this._teleportTargets&&t.push(...this._teleportTargets);let n=new Set;for(let o of t){let r=o.querySelectorAll("slot");for(let i=0;i<r.length;i++)n.add(r[i])}return Array.from(n)}_injectChildStyle(t,n){this._applyStyles(t.styles,t,n)}_beginPatch(){this._patching=!0,this._dirty=!1}_endPatch(){this._patching=!1,this._dirty&&this._instance&&this._update()}_hasShadowRoot(){return this._def.shadowRoot!==!1}_removeChildStyle(t){}};function dd(e){let t=qe(),n=t&&t.ce;return n||null}function h_(){let e=dd();return e&&e.shadowRoot}function m_(e="$style"){{let t=qe();if(!t)return ee;let n=t.type.__cssModules;if(!n)return ee;let o=n[e];return o||ee}}var hd=new WeakMap,md=new WeakMap,Fs=Symbol("_moveCb"),qp=Symbol("_enterCb"),oc=new WeakMap,g_=e=>(delete e.props.mode,e),E_=g_({name:"TransitionGroup",props:J({},id,{tag:String,moveClass:String}),setup(e,{slots:t}){let n=qe(),o=Ts(),r,i,s,a,l=()=>(a===void 0&&(a=r.length>0&&T_(r[0].el,n.vnode.el,Jp(e))),a);return Os(()=>{if(oc.delete(n),!l()){r=[],s=void 0;return}let u=Jp(e);r.forEach(__);let f=s&&x_(s,n.vnode.el);s=void 0,r.forEach(d=>y_(d,f));let c=r.filter(b_);ec(n.vnode.el),c.forEach(d=>{let p=d.el,v=p.style;tn(p,u),v.transform=v.webkitTransform=v.transitionDuration="";let m=p[Fs]=N=>{N&&N.target!==p||(!N||N.propertyName.endsWith("transform"))&&(p.removeEventListener("transitionend",m),p[Fs]=null,$n(p,u))};p.addEventListener("transitionend",m)}),r=[]}),()=>{let u=Q(e),f=sd(u),c=u.tag||Ve;if(r=[],a=void 0,i)for(let d=0;d<i.length;d++){let p=i[d];p.el&&p.el instanceof Element&&!p.el[rc]&&(r.push(p),Pt(p,ao(p,f,o,n)),hd.set(p,Bs(p.el)))}i=t.default?Br(t.default()):[];for(let d=0;d<i.length;d++){let p=i[d];p.key!=null&&Pt(p,ao(p,f,o,n))}return r.length&&(s=N_(n),oc.set(n,l)),ye(c,null,i)}}}),v_=E_;function __(e){let t=e.el;t[Fs]&&t[Fs](),t[qp]&&t[qp]()}function Jp(e){return e.moveClass||`${e.name||"v"}-move`}function y_(e,t){md.set(e,Bs(e.el,t))}function b_(e){let t=hd.get(e),n=md.get(e),o=t.left-n.left,r=t.top-n.top;if(o||r){let i=e.el,s=i.style,a=i.getBoundingClientRect(),l=1,u=1;return i.offsetWidth&&(l=a.width/i.offsetWidth),i.offsetHeight&&(u=a.height/i.offsetHeight),(!Number.isFinite(l)||l===0)&&(l=1),(!Number.isFinite(u)||u===0)&&(u=1),Math.abs(l-1)<.01&&(l=1),Math.abs(u-1)<.01&&(u=1),s.transform=s.webkitTransform=`translate(${o/l}px,${r/u}px)`,s.transitionDuration="0s",e}}function Bs(e,t){let n=e.getBoundingClientRect();return{left:n.left-(t?t.left:0),top:n.top-(t?t.top:0)}}function N_(e){let t;for(let n=e.parent;n;n=n.parent){let o=oc.get(n);if(o){let r=S_(n.vnode.el,e.vnode.el);r&&(t||(t=[])).push(J(Bs(r),{item:r,willMove:o}))}}return t}function S_(e,t){let n=e.nodeType===1?e:e.parentNode;for(;t&&t.parentNode!==n;)t=t.parentNode;if(t&&t.nodeType===1)return t}function x_(e,t){let n=e.find(o=>o.willMove()&&o.item.contains(t));return n&&Bs(n.item,n)}function T_(e,t,n){let o=e.cloneNode(),r=e[Ho];r&&r.forEach(a=>{a.split(/\s+/).forEach(l=>l&&o.classList.remove(l))}),n.split(/\s+/).forEach(a=>a&&o.classList.add(a)),o.style.display="none";let i=t.nodeType===1?t:t.parentNode;i.appendChild(o);let{hasTransform:s}=ad(o);return i.removeChild(o),s}var Fn=e=>{let t=e.props["onUpdate:modelValue"]||!1;return H(t)?n=>In(t,n):t};function w_(e){e.target.composing=!0}function Yp(e){let t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}var St=Symbol("_assign"),Vs=Symbol("_initialValue");function Ql(e,t,n){return t&&(e=e.trim()),n&&(e=Jn(e)),e}var Us={created(e,{modifiers:{lazy:t,trim:n,number:o}},r){e.parentNode&&(e.type==="text"?e[Vs]=e.defaultValue.replace(/[\r\n]/g,""):e.type==="textarea"&&(e[Vs]=e.defaultValue.replace(/\r\n?/g,`
`))),e[St]=Fn(r);let i=o||r.props&&r.props.type==="number";yn(e,t?"change":"input",s=>{s.target.composing||e[St](Ql(e.value,n,i))}),(n||i)&&yn(e,"change",()=>{e.value=Ql(e.value,n,i)}),t||(yn(e,"compositionstart",w_),yn(e,"compositionend",Yp),yn(e,"change",Yp))},mounted(e,{value:t,modifiers:{trim:n,number:o}}){let r=t??"",i=e[Vs];delete e[Vs],i!==void 0&&(e.type==="text"||e.type==="textarea")&&e.value!==i?e[St](Ql(e.value,n,o)):e.value=r},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:o,trim:r,number:i}},s){if(e[St]=Fn(s),e.composing)return;let a=(i||e.type==="number")&&!/^0\d/.test(e.value)?Jn(e.value):e.value,l=t??"";if(a===l)return;let u=e.getRootNode();(u instanceof Document||u instanceof ShadowRoot)&&u.activeElement===e&&e.type!=="range"&&(o&&t===n||r&&e.value.trim()===l)||(e.value=l)}},ic={deep:!0,created(e,t,n){e[St]=Fn(n),yn(e,"change",()=>{let o=e._modelValue,r=Wo(e),i=e.checked,s=e[St];if(H(o)){let a=_r(o,r),l=a!==-1;if(i&&!l)s(o.concat(r));else if(!i&&l){let u=[...o];u.splice(a,1),s(u)}}else if(At(o)){let a=new Set(o);i?a.add(r):a.delete(r),s(a)}else s(Ed(e,i))})},mounted:Qp,beforeUpdate(e,t,n){e[St]=Fn(n),Qp(e,t,n)}};function Qp(e,{value:t,oldValue:n},o){e._modelValue=t;let r;if(H(t))r=_r(t,o.props.value)>-1;else if(At(t))r=t.has(o.props.value);else{if(t===n)return;r=rt(t,Ed(e,!0))}e.checked!==r&&(e.checked=r)}var sc={created(e,{value:t},n){e.checked=rt(t,n.props.value),e[St]=Fn(n),yn(e,"change",()=>{e[St](Wo(e))})},beforeUpdate(e,{value:t,oldValue:n},o){e[St]=Fn(o),t!==n&&(e.checked=rt(t,o.props.value))}},gd={deep:!0,created(e,{value:t,modifiers:{number:n}},o){e._modelValue=t,yn(e,"change",()=>{let r=Array.prototype.filter.call(e.options,l=>l.selected).map(l=>n?Jn(Wo(l)):Wo(l)),i=e.multiple,s=i?At(e._modelValue)?new Set(r):r:r[0],a=e._pendingValue=[i,i?H(s)?r.slice():r:s];try{e[St](s)}finally{Ur(()=>{e._pendingValue===a&&(e._pendingValue=void 0)})}}),e[St]=Fn(o)},mounted(e,{value:t,modifiers:{number:n}}){Zp(e,t,n)},beforeUpdate(e,{value:t},n){e._modelValue=t,e[St]=Fn(n)},updated(e,{value:t,modifiers:{number:n}}){let o=e._pendingValue;e._pendingValue=void 0,(!o||o[0]!==e.multiple||!O_(t,o[1],o[0]))&&Zp(e,t,n)}};function O_(e,t,n){if(!n)return rt(e,t);if(H(e))return rt(e,t);if(At(e)){if(e.size!==t.length)return!1;for(let o of t)if(!e.has(o))return!1;return!0}return!1}function Zp(e,t,n=!1){let o=e.multiple,r=H(t);if(!(o&&!r&&!At(t))){for(let i=0,s=e.options.length;i<s;i++){let a=e.options[i],l=Wo(a);if(o)if(r){let u=typeof l;u==="string"||u==="number"?a.selected=t.some(f=>String(f)===String(l)):a.selected=_r(t,l)>-1}else a.selected=t.has(l)||n&&typeof l=="string"&&t.has(Jn(l));else if(rt(Wo(a),t)){e.selectedIndex!==i&&(e.selectedIndex=i);return}}!o&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function Wo(e){return"_value"in e?e._value:e.value}function Ed(e,t){let n=t?"_trueValue":"_falseValue";return n in e?e[n]:t}var vd={created(e,t,n){Ps(e,t,n,null,"created")},mounted(e,t,n){Ps(e,t,n,null,"mounted")},beforeUpdate(e,t,n,o){Ps(e,t,n,o,"beforeUpdate")},updated(e,t,n,o){Ps(e,t,n,o,"updated")}};function _d(e,t){switch(e){case"SELECT":return gd;case"TEXTAREA":return Us;default:switch(t){case"checkbox":return ic;case"radio":return sc;default:return Us}}}function Ps(e,t,n,o,r){let s=_d(e.tagName,n.props&&n.props.type)[r];s&&s(e,t,n,o)}function C_(){Us.getSSRProps=({value:e})=>({value:e}),sc.getSSRProps=({value:e},t)=>{if(t.props&&rt(t.props.value,e))return{checked:!0}},ic.getSSRProps=({value:e},t)=>{if(H(e)){if(t.props&&_r(e,t.props.value)>-1)return{checked:!0}}else if(At(e)){if(t.props&&e.has(t.props.value))return{checked:!0}}else if(e)return{checked:!0}},vd.getSSRProps=(e,t)=>{if(typeof t.type!="string")return;let n=_d(t.type.toUpperCase(),t.props&&t.props.type);if(n.getSSRProps)return n.getSSRProps(e,t)}}var A_=["ctrl","shift","alt","meta"],D_={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>A_.some(n=>e[`${n}Key`]&&!t.includes(n))},I_=(e,t)=>{if(!e)return e;let n=e._withMods||(e._withMods={}),o=t.join(".");return n[o]||(n[o]=((r,...i)=>{for(let s=0;s<t.length;s++){let a=D_[t[s]];if(a&&a(r,t))return}return e(r,...i)}))},k_={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},R_=(e,t)=>{let n=e._withKeys||(e._withKeys={}),o=t.join(".");return n[o]||(n[o]=(r=>{if(!("key"in r))return;let i=ze(r.key);if(t.some(s=>s===i||k_[s]===i))return e(r)}))},yd=J({patchProp:fd},od),qr,ed=!1;function bd(){return qr||(qr=Hl(yd))}function Nd(){return qr=ed?qr:jl(yd),ed=!0,qr}var Sd=((...e)=>{bd().render(...e)}),V_=((...e)=>{Nd().hydrate(...e)}),Jr=((...e)=>{let t=bd().createApp(...e),{mount:n}=t;return t.mount=o=>{let r=wd(o);if(!r)return;let i=t._component;!Z(i)&&!i.render&&!i.template&&(i.template=r.innerHTML),r.nodeType===1&&(r.textContent="");let s=n(r,!1,Td(r));return r instanceof Element&&(r.removeAttribute("v-cloak"),r.setAttribute("data-v-app","")),s},t}),xd=((...e)=>{let t=Nd().createApp(...e),{mount:n}=t;return t.mount=o=>{let r=wd(o);if(r)return n(r,!0,Td(r))},t});function Td(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function wd(e){return z(e)?document.querySelector(e):e}var td=!1,P_=()=>{td||(td=!0,C_(),qv())};var Zr=Symbol(""),Qr=Symbol(""),_c=Symbol(""),Gs=Symbol(""),Wd=Symbol(""),vo=Symbol(""),Kd=Symbol(""),Xd=Symbol(""),yc=Symbol(""),bc=Symbol(""),ri=Symbol(""),Nc=Symbol(""),zd=Symbol(""),Sc=Symbol(""),xc=Symbol(""),Tc=Symbol(""),wc=Symbol(""),Oc=Symbol(""),Cc=Symbol(""),Gd=Symbol(""),qd=Symbol(""),ii=Symbol(""),qs=Symbol(""),Ac=Symbol(""),Dc=Symbol(""),ei=Symbol(""),si=Symbol(""),Ic=Symbol(""),uc=Symbol(""),M_=Symbol(""),fc=Symbol(""),Js=Symbol(""),L_=Symbol(""),$_=Symbol(""),kc=Symbol(""),F_=Symbol(""),U_=Symbol(""),Rc=Symbol(""),Jd=Symbol(""),Ko={[Zr]:"Fragment",[Qr]:"Teleport",[_c]:"Suspense",[Gs]:"KeepAlive",[Wd]:"BaseTransition",[vo]:"openBlock",[Kd]:"createBlock",[Xd]:"createElementBlock",[yc]:"createVNode",[bc]:"createElementVNode",[ri]:"createCommentVNode",[Nc]:"createTextVNode",[zd]:"createStaticVNode",[Sc]:"resolveComponent",[xc]:"resolveDynamicComponent",[Tc]:"resolveDirective",[wc]:"resolveFilter",[Oc]:"withDirectives",[Cc]:"renderList",[Gd]:"renderSlot",[qd]:"createSlots",[ii]:"toDisplayString",[qs]:"mergeProps",[Ac]:"normalizeClass",[Dc]:"normalizeStyle",[ei]:"normalizeProps",[si]:"guardReactiveProps",[Ic]:"toHandlers",[uc]:"camelize",[M_]:"capitalize",[fc]:"toHandlerKey",[Js]:"setBlockTracking",[L_]:"pushScopeId",[$_]:"popScopeId",[kc]:"withCtx",[F_]:"unref",[U_]:"isRef",[Rc]:"withMemo",[Jd]:"isMemoSame"};function Yd(e){Object.getOwnPropertySymbols(e).forEach(t=>{Ko[t]=e[t]})}var Tt={start:{line:1,column:1,offset:0},end:{line:1,column:1,offset:0},source:""};function B_(e,t=""){return{type:0,source:t,children:e,helpers:new Set,components:[],directives:[],hoists:[],imports:[],cached:[],temps:0,codegenNode:void 0,loc:Tt}}function ti(e,t,n,o,r,i,s,a=!1,l=!1,u=!1,f=Tt){return e&&(a?(e.helper(vo),e.helper(Go(e.inSSR,u))):e.helper(zo(e.inSSR,u)),s&&e.helper(Oc)),{type:13,tag:t,props:n,children:o,patchFlag:r,dynamicProps:i,directives:s,isBlock:a,disableTracking:l,isComponent:u,loc:f}}function go(e,t=Tt){return{type:17,loc:t,elements:e}}function Mt(e,t=Tt){return{type:15,loc:t,properties:e}}function Ce(e,t){return{type:16,loc:Tt,key:z(e)?Y(e,!0):e,value:t}}function Y(e,t=!1,n=Tt,o=0){return{type:4,loc:n,content:e,isStatic:t,constType:t?3:o}}function Lt(e,t=Tt){return{type:8,loc:t,children:e}}function Me(e,t=[],n=Tt){return{type:14,loc:n,callee:e,arguments:t}}function Xo(e,t=void 0,n=!1,o=!1,r=Tt){return{type:18,params:e,returns:t,newline:n,isSlot:o,loc:r}}function pc(e,t,n,o=!0){return{type:19,test:e,consequent:t,alternate:n,newline:o,loc:Tt}}function H_(e,t,n=!1,o=!1){return{type:20,index:e,value:t,needPauseTracking:n,inVOnce:o,needArraySpread:!1,loc:Tt}}function j_(e){return{type:21,body:e,loc:Tt}}function zo(e,t){return e||t?yc:bc}function Go(e,t){return e||t?Kd:Xd}function Vc(e,{helper:t,removeHelper:n,inSSR:o}){e.isBlock||(e.isBlock=!0,n(zo(o,e.isComponent)),t(vo),t(Go(o,e.isComponent)))}var Od=new Uint8Array([123,123]),Cd=new Uint8Array([125,125]);function Ad(e){return e>=97&&e<=122||e>=65&&e<=90}function xt(e){return e===32||e===10||e===9||e===12||e===13}function Un(e){return e===47||e===62||xt(e)}function Ys(e){let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}var Je={Cdata:new Uint8Array([67,68,65,84,65,91]),CdataEnd:new Uint8Array([93,93,62]),CommentEnd:new Uint8Array([45,45,62]),ScriptEnd:new Uint8Array([60,47,115,99,114,105,112,116]),StyleEnd:new Uint8Array([60,47,115,116,121,108,101]),TitleEnd:new Uint8Array([60,47,116,105,116,108,101]),TextareaEnd:new Uint8Array([60,47,116,101,120,116,97,114,101,97])},dc=class{constructor(t,n){this.stack=t,this.cbs=n,this.state=1,this.buffer="",this.sectionStart=0,this.index=0,this.entityStart=0,this.baseState=1,this.inRCDATA=!1,this.inXML=!1,this.inVPre=!1,this.newlines=[],this.mode=0,this.delimiterOpen=Od,this.delimiterClose=Cd,this.delimiterIndex=-1,this.currentSequence=void 0,this.sequenceIndex=0}get inSFCRoot(){return this.mode===2&&this.stack.length===0}reset(){this.state=1,this.mode=0,this.buffer="",this.sectionStart=0,this.index=0,this.baseState=1,this.inRCDATA=!1,this.currentSequence=void 0,this.newlines.length=0,this.delimiterOpen=Od,this.delimiterClose=Cd}getPos(t){let n=1,o=t+1,r=this.newlines.length,i=-1;if(r>100){let s=-1,a=r;for(;s+1<a;){let l=s+a>>>1;this.newlines[l]<t?s=l:a=l}i=s}else for(let s=r-1;s>=0;s--)if(t>this.newlines[s]){i=s;break}return i>=0&&(n=i+2,o=t-this.newlines[i]),{column:o,line:n,offset:t}}peek(){return this.buffer.charCodeAt(this.index+1)}stateText(t){t===60?(this.index>this.sectionStart&&this.cbs.ontext(this.sectionStart,this.index),this.state=5,this.sectionStart=this.index):!this.inVPre&&t===this.delimiterOpen[0]&&(this.state=2,this.delimiterIndex=0,this.stateInterpolationOpen(t))}stateInterpolationOpen(t){if(t===this.delimiterOpen[this.delimiterIndex])if(this.delimiterIndex===this.delimiterOpen.length-1){let n=this.index+1-this.delimiterOpen.length;n>this.sectionStart&&this.cbs.ontext(this.sectionStart,n),this.state=3,this.sectionStart=n}else this.delimiterIndex++;else this.inRCDATA?(this.state=32,this.stateInRCDATA(t)):(this.state=1,this.stateText(t))}stateInterpolation(t){t===this.delimiterClose[0]&&(this.state=4,this.delimiterIndex=0,this.stateInterpolationClose(t))}stateInterpolationClose(t){t===this.delimiterClose[this.delimiterIndex]?this.delimiterIndex===this.delimiterClose.length-1?(this.cbs.oninterpolation(this.sectionStart,this.index+1),this.inRCDATA?this.state=32:this.state=1,this.sectionStart=this.index+1):this.delimiterIndex++:(this.state=3,this.stateInterpolation(t))}stateSpecialStartSequence(t){let n=this.sequenceIndex===this.currentSequence.length;if(!(n?Un(t):(t|32)===this.currentSequence[this.sequenceIndex]))this.inRCDATA=!1;else if(!n){this.sequenceIndex++;return}this.sequenceIndex=0,this.state=6,this.stateInTagName(t)}stateInRCDATA(t){if(this.sequenceIndex===this.currentSequence.length){if(t===62||xt(t)){let n=this.index-this.currentSequence.length;if(this.sectionStart<n){let o=this.index;this.index=n,this.cbs.ontext(this.sectionStart,n),this.index=o}this.sectionStart=n+2,this.stateInClosingTagName(t),this.inRCDATA=!1;return}this.sequenceIndex=0}(t|32)===this.currentSequence[this.sequenceIndex]?this.sequenceIndex+=1:this.sequenceIndex===0?this.currentSequence===Je.TitleEnd||this.currentSequence===Je.TextareaEnd&&!this.inSFCRoot?!this.inVPre&&t===this.delimiterOpen[0]&&(this.state=2,this.delimiterIndex=0,this.stateInterpolationOpen(t)):this.fastForwardTo(60)&&(this.sequenceIndex=1):this.sequenceIndex=+(t===60)}stateCDATASequence(t){t===Je.Cdata[this.sequenceIndex]?++this.sequenceIndex===Je.Cdata.length&&(this.state=28,this.currentSequence=Je.CdataEnd,this.sequenceIndex=0,this.sectionStart=this.index+1):(this.sequenceIndex=0,this.state=23,this.stateInDeclaration(t))}fastForwardTo(t){for(;++this.index<this.buffer.length;){let n=this.buffer.charCodeAt(this.index);if(n===10&&this.newlines.push(this.index),n===t)return!0}return this.index=this.buffer.length-1,!1}stateInCommentLike(t){t===this.currentSequence[this.sequenceIndex]?++this.sequenceIndex===this.currentSequence.length&&(this.currentSequence===Je.CdataEnd?this.cbs.oncdata(this.sectionStart,this.index-2):this.cbs.oncomment(this.sectionStart,this.index-2),this.sequenceIndex=0,this.sectionStart=this.index+1,this.state=1):this.sequenceIndex===0?this.fastForwardTo(this.currentSequence[0])&&(this.sequenceIndex=1):t!==this.currentSequence[this.sequenceIndex-1]&&(this.sequenceIndex=0)}startSpecial(t,n){this.enterRCDATA(t,n),this.state=31}enterRCDATA(t,n){this.inRCDATA=!0,this.currentSequence=t,this.sequenceIndex=n}stateBeforeTagName(t){t===33?(this.state=22,this.sectionStart=this.index+1):t===63?(this.state=24,this.sectionStart=this.index+1):Ad(t)?(this.sectionStart=this.index,this.mode===0?this.state=6:this.inSFCRoot?this.state=34:this.inXML?this.state=6:t===116?this.state=30:this.state=t===115?29:6):t===47?this.state=8:(this.state=1,this.stateText(t))}stateInTagName(t){Un(t)&&this.handleTagName(t)}stateInSFCRootTagName(t){if(Un(t)){let n=this.buffer.slice(this.sectionStart,this.index);n!=="template"&&this.enterRCDATA(Ys("</"+n),0),this.handleTagName(t)}}handleTagName(t){this.cbs.onopentagname(this.sectionStart,this.index),this.sectionStart=-1,this.state=11,this.stateBeforeAttrName(t)}stateBeforeClosingTagName(t){xt(t)||(t===62?(this.state=1,this.sectionStart=this.index+1):(this.state=Ad(t)?9:27,this.sectionStart=this.index))}stateInClosingTagName(t){(t===62||xt(t))&&(this.cbs.onclosetag(this.sectionStart,this.index),this.sectionStart=-1,this.state=10,this.stateAfterClosingTagName(t))}stateAfterClosingTagName(t){t===62&&(this.state=1,this.sectionStart=this.index+1)}stateBeforeAttrName(t){t===62?(this.cbs.onopentagend(this.index),this.inRCDATA?this.state=32:this.state=1,this.sectionStart=this.index+1):t===47?this.state=7:t===60&&this.peek()===47?(this.cbs.onopentagend(this.index),this.state=5,this.sectionStart=this.index):xt(t)||this.handleAttrStart(t)}handleAttrStart(t){t===118&&this.peek()===45?(this.state=13,this.sectionStart=this.index):t===46||t===58||t===64||t===35?(this.cbs.ondirname(this.index,this.index+1),this.state=14,this.sectionStart=this.index+1):(this.state=12,this.sectionStart=this.index)}stateInSelfClosingTag(t){t===62?(this.cbs.onselfclosingtag(this.index),this.state=1,this.sectionStart=this.index+1,this.inRCDATA=!1):xt(t)||(this.state=11,this.stateBeforeAttrName(t))}stateInAttrName(t){(t===61||Un(t))&&(this.cbs.onattribname(this.sectionStart,this.index),this.handleAttrNameEnd(t))}stateInDirName(t){t===61||Un(t)?(this.cbs.ondirname(this.sectionStart,this.index),this.handleAttrNameEnd(t)):t===58?(this.cbs.ondirname(this.sectionStart,this.index),this.state=14,this.sectionStart=this.index+1):t===46&&(this.cbs.ondirname(this.sectionStart,this.index),this.state=16,this.sectionStart=this.index+1)}stateInDirArg(t){t===61||Un(t)?(this.cbs.ondirarg(this.sectionStart,this.index),this.handleAttrNameEnd(t)):t===91?this.state=15:t===46&&(this.cbs.ondirarg(this.sectionStart,this.index),this.state=16,this.sectionStart=this.index+1)}stateInDynamicDirArg(t){t===93?this.state=14:(t===61||Un(t))&&(this.cbs.ondirarg(this.sectionStart,this.index+1),this.handleAttrNameEnd(t))}stateInDirModifier(t){t===61||Un(t)?(this.cbs.ondirmodifier(this.sectionStart,this.index),this.handleAttrNameEnd(t)):t===46&&(this.cbs.ondirmodifier(this.sectionStart,this.index),this.sectionStart=this.index+1)}handleAttrNameEnd(t){this.sectionStart=this.index,this.state=17,this.cbs.onattribnameend(this.index),this.stateAfterAttrName(t)}stateAfterAttrName(t){t===61?this.state=18:t===47||t===62?(this.cbs.onattribend(0,this.sectionStart),this.sectionStart=-1,this.state=11,this.stateBeforeAttrName(t)):xt(t)||(this.cbs.onattribend(0,this.sectionStart),this.handleAttrStart(t))}stateBeforeAttrValue(t){t===34?(this.state=19,this.sectionStart=this.index+1):t===39?(this.state=20,this.sectionStart=this.index+1):xt(t)||(this.sectionStart=this.index,this.state=21,this.stateInAttrValueNoQuotes(t))}handleInAttrValue(t,n){(t===n||this.fastForwardTo(n))&&(this.cbs.onattribdata(this.sectionStart,this.index),this.sectionStart=-1,this.cbs.onattribend(n===34?3:2,this.index+1),this.state=11)}stateInAttrValueDoubleQuotes(t){this.handleInAttrValue(t,34)}stateInAttrValueSingleQuotes(t){this.handleInAttrValue(t,39)}stateInAttrValueNoQuotes(t){xt(t)||t===62?(this.cbs.onattribdata(this.sectionStart,this.index),this.sectionStart=-1,this.cbs.onattribend(1,this.index),this.state=11,this.stateBeforeAttrName(t)):(t===39||t===60||t===61||t===96)&&this.cbs.onerr(18,this.index)}stateBeforeDeclaration(t){t===91?(this.state=26,this.sequenceIndex=0):this.state=t===45?25:23}stateInDeclaration(t){(t===62||this.fastForwardTo(62))&&(this.state=1,this.sectionStart=this.index+1)}stateInProcessingInstruction(t){(t===62||this.fastForwardTo(62))&&(this.cbs.onprocessinginstruction(this.sectionStart,this.index),this.state=1,this.sectionStart=this.index+1)}stateBeforeComment(t){t===45?(this.state=28,this.currentSequence=Je.CommentEnd,this.sequenceIndex=2,this.sectionStart=this.index+1):this.state=23}stateInSpecialComment(t){(t===62||this.fastForwardTo(62))&&(this.cbs.oncomment(this.sectionStart,this.index),this.state=1,this.sectionStart=this.index+1)}stateBeforeSpecialS(t){t===Je.ScriptEnd[3]?this.startSpecial(Je.ScriptEnd,4):t===Je.StyleEnd[3]?this.startSpecial(Je.StyleEnd,4):(this.state=6,this.stateInTagName(t))}stateBeforeSpecialT(t){t===Je.TitleEnd[3]?this.startSpecial(Je.TitleEnd,4):t===Je.TextareaEnd[3]?this.startSpecial(Je.TextareaEnd,4):(this.state=6,this.stateInTagName(t))}startEntity(){}stateInEntity(){}parse(t){for(this.buffer=t;this.index<this.buffer.length;){let n=this.buffer.charCodeAt(this.index);switch(n===10&&this.state!==33&&this.newlines.push(this.index),this.state){case 1:{this.stateText(n);break}case 2:{this.stateInterpolationOpen(n);break}case 3:{this.stateInterpolation(n);break}case 4:{this.stateInterpolationClose(n);break}case 31:{this.stateSpecialStartSequence(n);break}case 32:{this.stateInRCDATA(n);break}case 26:{this.stateCDATASequence(n);break}case 19:{this.stateInAttrValueDoubleQuotes(n);break}case 12:{this.stateInAttrName(n);break}case 13:{this.stateInDirName(n);break}case 14:{this.stateInDirArg(n);break}case 15:{this.stateInDynamicDirArg(n);break}case 16:{this.stateInDirModifier(n);break}case 28:{this.stateInCommentLike(n);break}case 27:{this.stateInSpecialComment(n);break}case 11:{this.stateBeforeAttrName(n);break}case 6:{this.stateInTagName(n);break}case 34:{this.stateInSFCRootTagName(n);break}case 9:{this.stateInClosingTagName(n);break}case 5:{this.stateBeforeTagName(n);break}case 17:{this.stateAfterAttrName(n);break}case 20:{this.stateInAttrValueSingleQuotes(n);break}case 18:{this.stateBeforeAttrValue(n);break}case 8:{this.stateBeforeClosingTagName(n);break}case 10:{this.stateAfterClosingTagName(n);break}case 29:{this.stateBeforeSpecialS(n);break}case 30:{this.stateBeforeSpecialT(n);break}case 21:{this.stateInAttrValueNoQuotes(n);break}case 7:{this.stateInSelfClosingTag(n);break}case 23:{this.stateInDeclaration(n);break}case 22:{this.stateBeforeDeclaration(n);break}case 25:{this.stateBeforeComment(n);break}case 24:{this.stateInProcessingInstruction(n);break}case 33:{this.stateInEntity();break}}this.index++}this.cleanup(),this.finish()}cleanup(){this.sectionStart!==this.index&&(this.state===1||this.state===32&&this.sequenceIndex===0?(this.cbs.ontext(this.sectionStart,this.index),this.sectionStart=this.index):(this.state===19||this.state===20||this.state===21)&&(this.cbs.onattribdata(this.sectionStart,this.index),this.sectionStart=this.index))}finish(){this.handleTrailingData(),this.cbs.onend()}handleTrailingData(){let t=this.buffer.length;this.sectionStart>=t||(this.state===28?this.currentSequence===Je.CdataEnd?this.cbs.oncdata(this.sectionStart,t):this.cbs.oncomment(this.sectionStart,t):this.state===6||this.state===11||this.state===18||this.state===17||this.state===12||this.state===13||this.state===14||this.state===15||this.state===16||this.state===20||this.state===19||this.state===21||this.state===9||this.cbs.ontext(this.sectionStart,t))}emitCodePoint(t,n){}};function Dd(e,{compatConfig:t}){let n=t&&t[e];return e==="MODE"?n||3:n}function Eo(e,t){let n=Dd("MODE",t),o=Dd(e,t);return n===3?o===!0:o!==!1}function qo(e,t,n,...o){return Eo(e,t)}function Pc(e){throw e}function Qd(e){}function _e(e,t,n,o){let r=`https://vuejs.org/error-reference/#compiler-${e}`,i=new SyntaxError(String(r));return i.code=e,i.loc=t,i}var Qe=e=>e.type===4&&e.isStatic;function Zd(e){switch(e){case"Teleport":case"teleport":return Qr;case"Suspense":case"suspense":return _c;case"KeepAlive":case"keep-alive":return Gs;case"BaseTransition":case"base-transition":return Wd}}var W_=/^$|^\d|[^\$\w\xA0-\uFFFF]/,Mc=e=>!W_.test(e),eh=/[A-Za-z_$\xA0-\uFFFF]/,K_=/[\.\?\w$\xA0-\uFFFF]/,X_=/\s+[.[]\s*|\s*[.[]\s+/g,th=e=>e.type===4?e.content:e.loc.source,z_=e=>{let t=th(e).trim().replace(X_,a=>a.trim()),n=0,o=[],r=0,i=0,s=null;for(let a=0;a<t.length;a++){let l=t.charAt(a);switch(n){case 0:if(l==="[")o.push(n),n=1,r++;else if(l==="(")o.push(n),n=2,i++;else if(!(a===0?eh:K_).test(l))return!1;break;case 1:l==="'"||l==='"'||l==="`"?(o.push(n),n=3,s=l):l==="["?r++:l==="]"&&(--r||(n=o.pop()));break;case 2:if(l==="'"||l==='"'||l==="`")o.push(n),n=3,s=l;else if(l==="(")i++;else if(l===")"){if(a===t.length-1)return!1;--i||(n=o.pop())}break;case 3:l===s&&(n=o.pop(),s=null);break}}return!r&&!i};var nh=z_,G_=/^\s*(?:async\s*)?(?:\([^)]*?\)|[\w$_]+)\s*(?::[^=]+)?=>|^\s*(?:async\s+)?function(?:\s+[\w$]+)?\s*\(/,q_=e=>G_.test(th(e));var J_=q_;function ct(e,t,n=!1){for(let o=0;o<e.props.length;o++){let r=e.props[o];if(r.type===7&&(n||r.exp)&&(z(t)?r.name===t:t.test(r.name)))return r}}function ai(e,t,n=!1,o=!1){for(let r=0;r<e.props.length;r++){let i=e.props[r];if(i.type===6){if(n)continue;if(i.name===t&&(i.value||o))return i}else if(i.name==="bind"&&(i.exp||o)&&Hn(i.arg,t))return i}}function Hn(e,t){return!!(e&&Qe(e)&&e.content===t)}function oh(e){return e.props.some(t=>t.type===7&&t.name==="bind"&&(!t.arg||t.arg.type!==4||!t.arg.isStatic))}function lc(e){return e.type===5||e.type===2}function Id(e){return e.type===7&&e.name==="pre"}function Y_(e){return e.type===7&&e.name==="slot"}function Qs(e){return e.type===1&&e.tagType===3}function Zs(e){return e.type===1&&e.tagType===2}var Q_=new Set([ei,si]);function Lc(e,t=[]){if(e&&!z(e)&&e.type===14){let n=e.callee;if(!z(n)&&Q_.has(n))return Lc(e.arguments[0],t.concat(e))}return[e,t]}function ea(e,t,n){if(e.type!==13&&Z_(e,t))return;let o,r=e.type===13?e.props:e.arguments[2],i=[],s;if(r&&!z(r)&&r.type===14){let a=Lc(r);r=a[0],i=a[1],s=i[i.length-1]}if(r==null||z(r))o=Mt([t]);else if(r.type===14){let a=r.arguments[0];!z(a)&&a.type===15?hc(t,a)||a.properties.unshift(t):r.callee===Ic?o=Me(n.helper(qs),[Mt([t]),r]):r.arguments.unshift(Mt([t])),!o&&(o=r)}else r.type===15?(hc(t,r)||r.properties.unshift(t),o=r):(o=Me(n.helper(qs),[Mt([t]),r]),s&&s.callee===si&&(s=i[i.length-2]));e.type===13?s?s.arguments[0]=o:e.props=o:s?s.arguments[0]=o:e.arguments[2]=o}function Z_(e,t){var n,o,r;if(t.key.type!==4||t.key.content!=="key")return!1;let i=e.arguments[2];if(i&&!z(i)){let[s]=Lc(i);if(s&&!z(s)&&s.type===15&&hc(t,s))return!0}return(n=e.arguments)[2]||(n[2]="{}"),(o=e.arguments)[3]||(o[3]="undefined"),(r=e.arguments)[4]||(r[4]="undefined"),e.arguments[5]=t.value,!0}function hc(e,t){let n=!1;if(e.key.type===4){let o=e.key.content;n=t.properties.some(r=>r.key.type===4&&r.key.content===o)}return n}function ni(e,t){return`_${t}_${e.replace(/[^\w]/g,(n,o)=>n==="-"?"_":e.charCodeAt(o).toString())}`}function ey(e){return e.type===14&&e.callee===Rc?e.arguments[1].returns:e}var ty=/([\s\S]*?)\s+(?:in|of)\s+(\S[\s\S]*)/;function rh(e){for(let t=0;t<e.length;t++)if(!xt(e.charCodeAt(t)))return!1;return!0}function $c(e){return e.type===2&&rh(e.content)||e.type===12&&$c(e.content)}function na(e){return e.type===3||$c(e)}var ih={parseMode:"base",ns:0,delimiters:["{{","}}"],getNamespace:()=>0,isVoidTag:Dn,isPreTag:Dn,isIgnoreNewlineTag:Dn,isCustomElement:Dn,onError:Pc,onWarn:Qd,comments:!1,prefixIdentifiers:!1},fe=ih,oi=null,Sn="",Ye=null,oe=null,lt="",Nn=-1,ho=-1,Fc=0,Bn=!1,mc=null,be=[],we=new dc(be,{onerr:bn,ontext(e,t){Hs(Xe(e,t),e,t)},ontextentity(e,t,n){Hs(e,t,n)},oninterpolation(e,t){if(Bn)return Hs(Xe(e,t),e,t);let n=e+we.delimiterOpen.length,o=t-we.delimiterClose.length;for(;xt(Sn.charCodeAt(n));)n++;for(;xt(Sn.charCodeAt(o-1));)o--;let r=Xe(n,o);r.includes("&")&&(r=fe.decodeEntities(r,!1)),gc({type:5,content:Ks(r,!1,Pe(n,o)),loc:Pe(e,t)})},onopentagname(e,t){let n=Xe(e,t);Ye={type:1,tag:n,ns:fe.getNamespace(n,be[0],fe.ns),tagType:0,props:[],children:[],loc:Pe(e-1,t),codegenNode:void 0}},onopentagend(e){Rd(e)},onclosetag(e,t){let n=Xe(e,t);if(!fe.isVoidTag(n)){let o=!1;for(let r=0;r<be.length;r++)if(be[r].tag.toLowerCase()===n.toLowerCase()){o=!0,r>0&&bn(24,be[0].loc.start.offset);for(let s=0;s<=r;s++){let a=be.shift();Ws(a,t,s<r)}break}o||bn(23,sh(e,60))}},onselfclosingtag(e){let t=Ye.tag;Ye.isSelfClosing=!0,Rd(e),be[0]&&be[0].tag===t&&Ws(be.shift(),e)},onattribname(e,t){oe={type:6,name:Xe(e,t),nameLoc:Pe(e,t),value:void 0,loc:Pe(e)}},ondirname(e,t){let n=Xe(e,t),o=n==="."||n===":"?"bind":n==="@"?"on":n==="#"?"slot":n.slice(2);if(!Bn&&o===""&&bn(26,e),Bn||o==="")oe={type:6,name:n,nameLoc:Pe(e,t),value:void 0,loc:Pe(e)};else if(oe={type:7,name:o,rawName:n,exp:void 0,arg:void 0,modifiers:n==="."?[Y("prop")]:[],loc:Pe(e)},o==="pre"){Bn=we.inVPre=!0,mc=Ye;let r=Ye.props;for(let i=0;i<r.length;i++)r[i].type===7&&(r[i]=fy(r[i]))}},ondirarg(e,t){if(e===t)return;let n=Xe(e,t);if(Bn&&!Id(oe))oe.name+=n,mo(oe.nameLoc,t);else{let o=n[0]!=="[";oe.arg=Ks(o?n:n.slice(1,-1),o,Pe(e,t),o?3:0)}},ondirmodifier(e,t){let n=Xe(e,t);if(Bn&&!Id(oe))oe.name+="."+n,mo(oe.nameLoc,t);else if(oe.name==="slot"){let o=oe.arg;o&&(o.content+="."+n,mo(o.loc,t))}else{let o=Y(n,!0,Pe(e,t));oe.modifiers.push(o)}},onattribdata(e,t){lt+=Xe(e,t),Nn<0&&(Nn=e),ho=t},onattribentity(e,t,n){lt+=e,Nn<0&&(Nn=t),ho=n},onattribnameend(e){let t=oe.loc.start.offset,n=Xe(t,e);oe.type===7&&(oe.rawName=n),Ye.props.some(o=>(o.type===7?o.rawName:o.name)===n)&&bn(2,t)},onattribend(e,t){if(Ye&&oe){if(mo(oe.loc,t),e!==0)if(lt.includes("&")&&(lt=fe.decodeEntities(lt,!0)),oe.type===6)oe.name==="class"&&(lt=lh(lt).trim()),e===1&&!lt&&bn(13,t),oe.value={type:2,content:lt,loc:e===1?Pe(Nn,ho):Pe(Nn-1,ho+1)},we.inSFCRoot&&Ye.tag==="template"&&oe.name==="lang"&&lt&&lt!=="html"&&we.enterRCDATA(Ys("</template"),0);else{let n=0;oe.exp=Ks(lt,!1,Pe(Nn,ho),0,n),oe.name==="for"&&(oe.forParseResult=oy(oe.exp));let o=-1;oe.name==="bind"&&(o=oe.modifiers.findIndex(r=>r.content==="sync"))>-1&&qo("COMPILER_V_BIND_SYNC",fe,oe.loc,oe.arg.loc.source)&&(oe.name="model",oe.modifiers.splice(o,1))}(oe.type!==7||oe.name!=="pre")&&Ye.props.push(oe)}lt="",Nn=ho=-1},oncomment(e,t){fe.comments&&gc({type:3,content:Xe(e,t),loc:Pe(e-4,t+3)})},onend(){let e=Sn.length;for(let t=0;t<be.length;t++)Ws(be[t],e-1),bn(24,be[t].loc.start.offset)},oncdata(e,t){(be[0]?be[0].ns:fe.ns)!==0?Hs(Xe(e,t),e,t):bn(1,e-9)},onprocessinginstruction(e){(be[0]?be[0].ns:fe.ns)===0&&bn(21,e-1)}}),kd=/,([^,\}\]]*)(?:,([^,\}\]]*))?$/,ny=/^\(|\)$/g;function oy(e){let t=e.loc,n=e.content,o=n.match(ty);if(!o)return;let[,r,i]=o,s=(c,d,p=!1)=>{let v=t.start.offset+d,m=v+c.length;return Ks(c,!1,Pe(v,m),0,p?1:0)},a={source:s(i.trim(),n.indexOf(i,r.length)),value:void 0,key:void 0,index:void 0,finalized:!1},l=r.trim().replace(ny,"").trim(),u=r.indexOf(l),f=l.match(kd);if(f){l=l.replace(kd,"").trim();let c=f[1].trim(),d;if(c&&(d=n.indexOf(c,u+l.length),a.key=s(c,d,!0)),f[2]){let p=f[2].trim();p&&(a.index=s(p,n.indexOf(p,a.key?d+c.length:u+l.length),!0))}}return l&&(a.value=s(l,u,!0)),a}function Xe(e,t){return Sn.slice(e,t)}function Rd(e){we.inSFCRoot&&(Ye.innerLoc=Pe(e+1,e+1)),gc(Ye);let{tag:t,ns:n}=Ye;n===0&&fe.isPreTag(t)&&Fc++,fe.isVoidTag(t)?Ws(Ye,e):(be.unshift(Ye),(n===1||n===2)&&(we.inXML=!0)),Ye=null}function Hs(e,t,n){{let i=be[0]&&be[0].tag;i!=="script"&&i!=="style"&&e.includes("&")&&(e=fe.decodeEntities(e,!1))}let o=be[0]||oi,r=o.children[o.children.length-1];r&&r.type===2?(r.content+=e,mo(r.loc,n)):o.children.push({type:2,content:e,loc:Pe(t,n)})}function Ws(e,t,n=!1){n?mo(e.loc,sh(t,60)):mo(e.loc,ry(t,62)+1),we.inSFCRoot&&(e.children.length?e.innerLoc.end=J({},e.children[e.children.length-1].loc.end):e.innerLoc.end=J({},e.innerLoc.start),e.innerLoc.source=Xe(e.innerLoc.start.offset,e.innerLoc.end.offset));let{tag:o,ns:r,children:i}=e;if(Bn||(o==="slot"?e.tagType=2:Vd(e)?e.tagType=3:sy(e)&&(e.tagType=1)),we.inRCDATA||(e.children=ah(i)),r===0&&fe.isIgnoreNewlineTag(o)){let s=i[0];s&&s.type===2&&(s.content=s.content.replace(/^\r?\n/,""))}r===0&&fe.isPreTag(o)&&Fc--,mc===e&&(Bn=we.inVPre=!1,mc=null),we.inXML&&(be[0]?be[0].ns:fe.ns)===0&&(we.inXML=!1);{let s=e.props;if(!we.inSFCRoot&&Eo("COMPILER_NATIVE_TEMPLATE",fe)&&e.tag==="template"&&!Vd(e)){let l=be[0]||oi,u=l.children.indexOf(e);l.children.splice(u,1,...e.children)}let a=s.find(l=>l.type===6&&l.name==="inline-template");a&&qo("COMPILER_INLINE_TEMPLATE",fe,a.loc)&&e.children.length&&(a.value={type:2,content:Xe(e.children[0].loc.start.offset,e.children[e.children.length-1].loc.end.offset),loc:a.loc})}}function ry(e,t){let n=e;for(;Sn.charCodeAt(n)!==t&&n<Sn.length-1;)n++;return n}function sh(e,t){let n=e;for(;Sn.charCodeAt(n)!==t&&n>=0;)n--;return n}var iy=new Set(["if","else","else-if","for","slot"]);function Vd({tag:e,props:t}){if(e==="template"){for(let n=0;n<t.length;n++)if(t[n].type===7&&iy.has(t[n].name))return!0}return!1}function sy({tag:e,props:t}){if(fe.isCustomElement(e))return!1;if(e==="component"||ay(e.charCodeAt(0))||Zd(e)||fe.isBuiltInComponent&&fe.isBuiltInComponent(e)||fe.isNativeTag&&!fe.isNativeTag(e))return!0;for(let n=0;n<t.length;n++){let o=t[n];if(o.type===6){if(o.name==="is"&&o.value){if(o.value.content.startsWith("vue:"))return!0;if(qo("COMPILER_IS_ON_ELEMENT",fe,o.loc))return!0}}else if(o.name==="bind"&&Hn(o.arg,"is")&&qo("COMPILER_IS_ON_ELEMENT",fe,o.loc))return!0}return!1}function ay(e){return e>64&&e<91}var ly=/\r\n/g;function ah(e){let t=fe.whitespace!=="preserve",n=!1;for(let o=0;o<e.length;o++){let r=e[o];if(r.type===2)if(Fc)r.content=r.content.replace(ly,`
`);else if(rh(r.content)){let i=e[o-1]&&e[o-1].type,s=e[o+1]&&e[o+1].type;!i||!s||t&&(i===3&&(s===3||s===1)||i===1&&(s===3||s===1&&cy(r.content)))?(n=!0,e[o]=null):r.content=" "}else t&&(r.content=lh(r.content))}return n?e.filter(Boolean):e}function cy(e){for(let t=0;t<e.length;t++){let n=e.charCodeAt(t);if(n===10||n===13)return!0}return!1}function lh(e){let t="",n=!1;for(let o=0;o<e.length;o++)xt(e.charCodeAt(o))?n||(t+=" ",n=!0):(t+=e[o],n=!1);return t}function gc(e){(be[0]||oi).children.push(e)}function Pe(e,t){return{start:we.getPos(e),end:t==null?t:we.getPos(t),source:t==null?t:Xe(e,t)}}function uy(e){return{start:J({},e.start),end:J({},e.end),source:e.source}}function mo(e,t){e.end=we.getPos(t),e.source=Xe(e.start.offset,t)}function fy(e){let t={type:6,name:e.rawName,nameLoc:Pe(e.loc.start.offset,e.loc.start.offset+e.rawName.length),value:void 0,loc:e.loc};if(e.exp){let n=e.exp.loc;n.end.offset<e.loc.end.offset&&(n.start.offset--,n.start.column--,n.end.offset++,n.end.column++),t.value={type:2,content:e.exp.content,loc:n}}return t}function Ks(e,t=!1,n,o=0,r=0){return Y(e,t,n,o)}function bn(e,t,n){fe.onError(_e(e,Pe(t,t),void 0,n))}function py(){we.reset(),Ye=null,oe=null,lt="",Nn=-1,ho=-1,be.length=0}function ch(e,t){if(py(),Sn=e,fe=J({},ih),t){let r;for(r in t)t[r]!=null&&(fe[r]=t[r])}we.mode=fe.parseMode==="html"?1:fe.parseMode==="sfc"?2:0,we.inXML=fe.ns===1||fe.ns===2;let n=t&&t.delimiters;n&&(we.delimiterOpen=Ys(n[0]),we.delimiterClose=Ys(n[1]));let o=oi=B_([],e);return we.parse(Sn),o.loc=Pe(0,e.length),o.children=ah(o.children),oi=null,o}function dy(e,t){Xs(e,void 0,t,!!uh(e))}function uh(e){let t=e.children.filter(n=>n.type!==3);return t.length===1&&t[0].type===1&&!Zs(t[0])?t[0]:null}function Xs(e,t,n,o=!1,r=!1){let{children:i}=e,s=[];for(let f=0;f<i.length;f++){let c=i[f];if(c.type===1&&c.tagType===0){let d=o?0:ut(c,n);if(d>0){if(d>=2){c.codegenNode.patchFlag=-1,s.push(c);continue}}else{let p=c.codegenNode;if(p.type===13){let v=p.patchFlag;if((v===void 0||v===512||v===1)&&ph(c,n)>=2){let m=dh(c);m&&(p.props=n.hoist(m))}p.dynamicProps&&(p.dynamicProps=n.hoist(p.dynamicProps))}}}else if(c.type===12&&(o?0:ut(c,n))>=2){c.codegenNode.type===14&&c.codegenNode.arguments.length>0&&c.codegenNode.arguments.push("-1"),s.push(c);continue}if(c.type===1){let d=c.tagType===1;d&&n.scopes.vSlot++,Xs(c,e,n,!1,r),d&&n.scopes.vSlot--}else if(c.type===11)Xs(c,e,n,c.children.length===1,!0);else if(c.type===9)for(let d=0;d<c.branches.length;d++)Xs(c.branches[d],e,n,c.branches[d].children.length===1,r)}let a=!1;if(s.length===i.length&&e.type===1){if(e.tagType===0&&e.codegenNode&&e.codegenNode.type===13&&H(e.codegenNode.children))e.codegenNode.children=l(go(e.codegenNode.children)),a=!0;else if(e.tagType===1&&e.codegenNode&&e.codegenNode.type===13&&e.codegenNode.children&&!H(e.codegenNode.children)&&e.codegenNode.children.type===15){let f=u(e.codegenNode,"default");f&&(f.returns=l(go(f.returns)),a=!0)}else if(e.tagType===3&&t&&t.type===1&&t.tagType===1&&t.codegenNode&&t.codegenNode.type===13&&t.codegenNode.children&&!H(t.codegenNode.children)&&t.codegenNode.children.type===15){let f=ct(e,"slot",!0),c=f&&f.arg&&u(t.codegenNode,f.arg);c&&(c.returns=l(go(c.returns)),a=!0)}}if(!a)for(let f of s)f.codegenNode=n.cache(f.codegenNode);function l(f){let c=n.cache(f);return c.needArraySpread=!0,c}function u(f,c){if(f.children&&!H(f.children)&&f.children.type===15){let d=f.children.properties.find(p=>p.key===c||p.key.content===c);return d&&d.value}}s.length&&n.transformHoist&&n.transformHoist(i,n,e)}function ut(e,t){let{constantCache:n}=t;switch(e.type){case 1:if(e.tagType!==0)return 0;let o=n.get(e);if(o!==void 0)return o;let r=e.codegenNode;if(r.type!==13||r.isBlock&&e.tag!=="svg"&&e.tag!=="foreignObject"&&e.tag!=="math")return 0;if(r.patchFlag===void 0){let s=3,a=ph(e,t);if(a===0)return n.set(e,0),0;a<s&&(s=a);for(let l=0;l<e.children.length;l++){let u=ut(e.children[l],t);if(u===0)return n.set(e,0),0;u<s&&(s=u)}if(s>1)for(let l=0;l<e.props.length;l++){let u=e.props[l];if(u.type===7&&u.name==="bind"&&u.exp){let f=ut(u.exp,t);if(f===0)return n.set(e,0),0;f<s&&(s=f)}}if(r.isBlock){for(let l=0;l<e.props.length;l++)if(e.props[l].type===7)return n.set(e,0),0;t.removeHelper(vo),t.removeHelper(Go(t.inSSR,r.isComponent)),r.isBlock=!1,t.helper(zo(t.inSSR,r.isComponent))}return n.set(e,s),s}else return n.set(e,0),0;case 2:case 3:return 3;case 9:case 11:case 10:return 0;case 5:case 12:return ut(e.content,t);case 4:return e.constType;case 8:let i=3;for(let s=0;s<e.children.length;s++){let a=e.children[s];if(z(a)||De(a))continue;let l=ut(a,t);if(l===0)return 0;l<i&&(i=l)}return i;case 20:return 2;default:return 0}}var hy=new Set([Ac,Dc,ei,si]);function fh(e,t){if(e.type===14&&!z(e.callee)&&hy.has(e.callee)){let n=e.arguments[0];if(n.type===4)return ut(n,t);if(n.type===14)return fh(n,t)}return 0}function ph(e,t){let n=3,o=dh(e);if(o&&o.type===15){let{properties:r}=o;for(let i=0;i<r.length;i++){let{key:s,value:a}=r[i],l=ut(s,t);if(l===0)return l;l<n&&(n=l);let u;if(a.type===4?u=ut(a,t):a.type===14?u=fh(a,t):u=0,u===0)return u;u<n&&(n=u)}}return n}function dh(e){let t=e.codegenNode;if(t.type===13)return t.props}function my(e,{filename:t="",prefixIdentifiers:n=!1,hoistStatic:o=!1,hmr:r=!1,cacheHandlers:i=!1,nodeTransforms:s=[],directiveTransforms:a={},transformHoist:l=null,isBuiltInComponent:u=Ie,isCustomElement:f=Ie,expressionPlugins:c=[],scopeId:d=null,slotted:p=!0,ssr:v=!1,inSSR:m=!1,ssrCssVars:N="",bindingMetadata:w=ee,inline:b=!1,isTS:E=!1,onError:y=Pc,onWarn:g=Qd,compatConfig:x}){let C=t.replace(/\?.*$/,"").match(/([^/\\]+)\.\w+$/),S={filename:t,selfName:C&&Dt(ce(C[1])),prefixIdentifiers:n,hoistStatic:o,hmr:r,cacheHandlers:i,nodeTransforms:s,directiveTransforms:a,transformHoist:l,isBuiltInComponent:u,isCustomElement:f,expressionPlugins:c,scopeId:d,slotted:p,ssr:v,inSSR:m,ssrCssVars:N,bindingMetadata:w,inline:b,isTS:E,onError:y,onWarn:g,compatConfig:x,root:e,helpers:new Map,components:new Set,directives:new Set,hoists:[],imports:[],cached:[],constantCache:new WeakMap,vForMemoKeyedNodes:new WeakSet,temps:0,identifiers:Object.create(null),scopes:{vFor:0,vSlot:0,vPre:0,vOnce:0},parent:null,grandParent:null,currentNode:e,childIndex:0,inVOnce:!1,helper(T){let I=S.helpers.get(T)||0;return S.helpers.set(T,I+1),T},removeHelper(T){let I=S.helpers.get(T);if(I){let P=I-1;P?S.helpers.set(T,P):S.helpers.delete(T)}},helperString(T){return`_${Ko[S.helper(T)]}`},replaceNode(T){S.parent.children[S.childIndex]=S.currentNode=T},removeNode(T){let I=S.parent.children,P=T?I.indexOf(T):S.currentNode?S.childIndex:-1;!T||T===S.currentNode?(S.currentNode=null,S.onNodeRemoved()):S.childIndex>P&&(S.childIndex--,S.onNodeRemoved()),S.parent.children.splice(P,1)},onNodeRemoved:Ie,addIdentifiers(T){},removeIdentifiers(T){},hoist(T){z(T)&&(T=Y(T)),S.hoists.push(T);let I=Y(`_hoisted_${S.hoists.length}`,!1,T.loc,2);return I.hoisted=T,I},cache(T,I=!1,P=!1){let A=H_(S.cached.length,T,I,P);return S.cached.push(A),A}};return S.filters=new Set,S}function gy(e,t){let n=my(e,t);oa(e,n),t.hoistStatic&&dy(e,n),t.ssr||Ey(e,n),e.helpers=new Set([...n.helpers.keys()]),e.components=[...n.components],e.directives=[...n.directives],e.imports=n.imports,e.hoists=n.hoists,e.temps=n.temps,e.cached=n.cached,e.transformed=!0,e.filters=[...n.filters]}function Ey(e,t){let{helper:n}=t,{children:o}=e;if(o.length===1){let r=uh(e);if(r&&r.codegenNode){let i=r.codegenNode;i.type===13&&Vc(i,t),e.codegenNode=i}else e.codegenNode=o[0]}else if(o.length>1){let r=64;e.codegenNode=ti(t,n(Zr),void 0,e.children,r,void 0,void 0,!0,void 0,!1)}}function vy(e,t){let n=0,o=()=>{n--};for(;n<e.children.length;n++){let r=e.children[n];z(r)||(t.grandParent=t.parent,t.parent=e,t.childIndex=n,t.onNodeRemoved=o,oa(r,t))}}function oa(e,t){t.currentNode=e;let{nodeTransforms:n}=t,o=[];for(let i=0;i<n.length;i++){let s=n[i](e,t);if(s&&(H(s)?o.push(...s):o.push(s)),t.currentNode)e=t.currentNode;else return}switch(e.type){case 3:t.ssr||t.helper(ri);break;case 5:t.ssr||t.helper(ii);break;case 9:for(let i=0;i<e.branches.length;i++)oa(e.branches[i],t);break;case 10:case 11:case 1:case 0:vy(e,t);break}t.currentNode=e;let r=o.length;for(;r--;)o[r]()}function hh(e,t){let n=z(e)?o=>o===e:o=>e.test(o);return(o,r)=>{if(o.type===1){let{props:i}=o;if(o.tagType===3&&i.some(Y_))return;let s=[];for(let a=0;a<i.length;a++){let l=i[a];if(l.type===7&&n(l.name)){i.splice(a,1),a--;let u=t(o,l,r);u&&s.push(u)}}return s}}}var ra="/*@__PURE__*/",mh=e=>`${Ko[e]}: _${Ko[e]}`;function _y(e,{mode:t="function",prefixIdentifiers:n=t==="module",sourceMap:o=!1,filename:r="template.vue.html",scopeId:i=null,optimizeImports:s=!1,runtimeGlobalName:a="Vue",runtimeModuleName:l="vue",ssrRuntimeModuleName:u="vue/server-renderer",ssr:f=!1,isTS:c=!1,inSSR:d=!1}){let p={mode:t,prefixIdentifiers:n,sourceMap:o,filename:r,scopeId:i,optimizeImports:s,runtimeGlobalName:a,runtimeModuleName:l,ssrRuntimeModuleName:u,ssr:f,isTS:c,inSSR:d,source:e.source,code:"",column:1,line:1,offset:0,indentLevel:0,pure:!1,map:void 0,helper(m){return`_${Ko[m]}`},push(m,N=-2,w){p.code+=m},indent(){v(++p.indentLevel)},deindent(m=!1){m?--p.indentLevel:v(--p.indentLevel)},newline(){v(p.indentLevel)}};function v(m){p.push(`
`+"  ".repeat(m),0)}return p}function yy(e,t={}){let n=_y(e,t);t.onContextCreated&&t.onContextCreated(n);let{mode:o,push:r,prefixIdentifiers:i,indent:s,deindent:a,newline:l,scopeId:u,ssr:f}=n,c=Array.from(e.helpers),d=c.length>0,p=!i&&o!=="module";by(e,n);let m=f?"ssrRender":"render",w=(f?["_ctx","_push","_parent","_attrs"]:["_ctx","_cache"]).join(", ");if(r(`function ${m}(${w}) {`),s(),p&&(r("with (_ctx) {"),s(),d&&(r(`const { ${c.map(mh).join(", ")} } = _Vue
`,-1),l())),e.components.length&&(cc(e.components,"component",n),(e.directives.length||e.temps>0)&&l()),e.directives.length&&(cc(e.directives,"directive",n),e.temps>0&&l()),e.filters&&e.filters.length&&(l(),cc(e.filters,"filter",n),l()),e.temps>0){r("let ");for(let b=0;b<e.temps;b++)r(`${b>0?", ":""}_temp${b}`)}return(e.components.length||e.directives.length||e.temps)&&(r(`
`,0),l()),f||r("return "),e.codegenNode?Ze(e.codegenNode,n):r("null"),p&&(a(),r("}")),a(),r("}"),{ast:e,code:n.code,preamble:"",map:n.map?n.map.toJSON():void 0}}function by(e,t){let{ssr:n,prefixIdentifiers:o,push:r,newline:i,runtimeModuleName:s,runtimeGlobalName:a,ssrRuntimeModuleName:l}=t,u=a,f=Array.from(e.helpers);if(f.length>0&&(r(`const _Vue = ${u}
`,-1),e.hoists.length)){let c=[yc,bc,ri,Nc,zd].filter(d=>f.includes(d)).map(mh).join(", ");r(`const { ${c} } = _Vue
`,-1)}Ny(e.hoists,t),i(),r("return ")}function cc(e,t,{helper:n,push:o,newline:r,isTS:i}){let s=n(t==="filter"?wc:t==="component"?Sc:Tc);for(let a=0;a<e.length;a++){let l=e[a],u=l.endsWith("__self");u&&(l=l.slice(0,-6)),o(`const ${ni(l,t)} = ${s}(${JSON.stringify(l)}${u?", true":""})${i?"!":""}`),a<e.length-1&&r()}}function Ny(e,t){if(!e.length)return;t.pure=!0;let{push:n,newline:o}=t;o();for(let r=0;r<e.length;r++){let i=e[r];i&&(n(`const _hoisted_${r+1} = `),Ze(i,t),o())}t.pure=!1}function Uc(e,t){let n=e.length>3||!1;t.push("["),n&&t.indent(),li(e,t,n),n&&t.deindent(),t.push("]")}function li(e,t,n=!1,o=!0){let{push:r,newline:i}=t;for(let s=0;s<e.length;s++){let a=e[s];z(a)?r(a,-3):H(a)?Uc(a,t):Ze(a,t),s<e.length-1&&(n?(o&&r(","),i()):o&&r(", "))}}function Ze(e,t){if(z(e)){t.push(e,-3);return}if(De(e)){t.push(t.helper(e));return}switch(e.type){case 1:case 9:case 11:Ze(e.codegenNode,t);break;case 2:Sy(e,t);break;case 4:gh(e,t);break;case 5:xy(e,t);break;case 12:Ze(e.codegenNode,t);break;case 8:Eh(e,t);break;case 3:wy(e,t);break;case 13:Oy(e,t);break;case 14:Ay(e,t);break;case 15:Dy(e,t);break;case 17:Iy(e,t);break;case 18:ky(e,t);break;case 19:Ry(e,t);break;case 20:Vy(e,t);break;case 21:li(e.body,t,!0,!1);break;case 22:break;case 23:break;case 24:break;case 25:break;case 26:break;case 10:break;default:}}function Sy(e,t){t.push(JSON.stringify(e.content),-3,e)}function gh(e,t){let{content:n,isStatic:o}=e;t.push(o?JSON.stringify(n):n,-3,e)}function xy(e,t){let{push:n,helper:o,pure:r}=t;r&&n(ra),n(`${o(ii)}(`),Ze(e.content,t),n(")")}function Eh(e,t){for(let n=0;n<e.children.length;n++){let o=e.children[n];z(o)?t.push(o,-3):Ze(o,t)}}function Ty(e,t){let{push:n}=t;if(e.type===8)n("["),Eh(e,t),n("]");else if(e.isStatic){let o=Mc(e.content)?e.content:JSON.stringify(e.content);n(o,-2,e)}else n(`[${e.content}]`,-3,e)}function wy(e,t){let{push:n,helper:o,pure:r}=t;r&&n(ra),n(`${o(ri)}(${JSON.stringify(e.content)})`,-3,e)}function Oy(e,t){let{push:n,helper:o,pure:r}=t,{tag:i,props:s,children:a,patchFlag:l,dynamicProps:u,directives:f,isBlock:c,disableTracking:d,isComponent:p}=e,v;l&&(v=String(l)),f&&n(o(Oc)+"("),c&&n(`(${o(vo)}(${d?"true":""}), `),r&&n(ra);let m=c?Go(t.inSSR,p):zo(t.inSSR,p);n(o(m)+"(",-2,e),li(Cy([i,s,a,v,u]),t),n(")"),c&&n(")"),f&&(n(", "),Ze(f,t),n(")"))}function Cy(e){let t=e.length;for(;t--&&e[t]==null;);return e.slice(0,t+1).map(n=>n||"null")}function Ay(e,t){let{push:n,helper:o,pure:r}=t,i=z(e.callee)?e.callee:o(e.callee);r&&n(ra),n(i+"(",-2,e),li(e.arguments,t),n(")")}function Dy(e,t){let{push:n,indent:o,deindent:r,newline:i}=t,{properties:s}=e;if(!s.length){n("{}",-2,e);return}let a=s.length>1||!1;n(a?"{":"{ "),a&&o();for(let l=0;l<s.length;l++){let{key:u,value:f}=s[l];Ty(u,t),n(": "),Ze(f,t),l<s.length-1&&(n(","),i())}a&&r(),n(a?"}":" }")}function Iy(e,t){Uc(e.elements,t)}function ky(e,t){let{push:n,indent:o,deindent:r}=t,{params:i,returns:s,body:a,newline:l,isSlot:u}=e;u&&n(`_${Ko[kc]}(`),n("(",-2,e),H(i)?li(i,t):i&&Ze(i,t),n(") => "),(l||a)&&(n("{"),o()),s?(l&&n("return "),H(s)?Uc(s,t):Ze(s,t)):a&&Ze(a,t),(l||a)&&(r(),n("}")),u&&(e.isNonScopedSlot&&n(", undefined, true"),n(")"))}function Ry(e,t){let{test:n,consequent:o,alternate:r,newline:i}=e,{push:s,indent:a,deindent:l,newline:u}=t;if(n.type===4){let c=!Mc(n.content);c&&s("("),gh(n,t),c&&s(")")}else s("("),Ze(n,t),s(")");i&&a(),t.indentLevel++,i||s(" "),s("? "),Ze(o,t),t.indentLevel--,i&&u(),i||s(" "),s(": ");let f=r.type===19;f||t.indentLevel++,Ze(r,t),f||t.indentLevel--,i&&l(!0)}function Vy(e,t){let{push:n,helper:o,indent:r,deindent:i,newline:s}=t,{needPauseTracking:a,needArraySpread:l}=e;l&&n("[...("),n(`_cache[${e.index}] || (`),a&&(r(),n(`${o(Js)}(-1`),e.inVOnce&&n(", true"),n("),"),s(),n("(")),n(`_cache[${e.index}] = `),Ze(e.value,t),a&&(n(`).cacheIndex = ${e.index},`),s(),n(`${o(Js)}(1),`),s(),n(`_cache[${e.index}]`),i()),n(")"),l&&n(")]")}var fS=new RegExp("\\b"+"arguments,await,break,case,catch,class,const,continue,debugger,default,delete,do,else,export,extends,finally,for,function,if,import,let,new,return,super,switch,throw,try,var,void,while,with,yield".split(",").join("\\b|\\b")+"\\b");var Py=hh(/^(?:if|else|else-if)$/,(e,t,n)=>My(e,t,n,(o,r,i)=>{let s=n.parent.children,a=s.indexOf(o),l=0;for(;a-->=0;){let u=s[a];u&&u.type===9&&(l+=u.branches.length)}return()=>{if(i)o.codegenNode=Md(r,l,n);else{let u=Ly(o.codegenNode);u.alternate=Md(r,l+o.branches.length-1,n)}}}));function My(e,t,n,o){if(t.name!=="else"&&(!t.exp||!t.exp.content.trim())){let r=t.exp?t.exp.loc:e.loc;n.onError(_e(28,t.loc)),t.exp=Y("true",!1,r)}if(t.name==="if"){let r=Pd(e,t),i={type:9,loc:uy(e.loc),branches:[r]};if(n.replaceNode(i),o)return o(i,r,!0)}else{let r=n.parent.children,i=[],s=r.indexOf(e);for(;s-->=-1;){let a=r[s];if(a&&na(a)){n.removeNode(a);continue}if(a&&a.type===9){(t.name==="else-if"||t.name==="else")&&a.branches[a.branches.length-1].condition===void 0&&n.onError(_e(30,e.loc)),n.removeNode();let l=Pd(e,t);a.branches.push(l);let u=o&&o(a,l,!1);oa(l,n),u&&u(),n.currentNode=null}else n.onError(_e(30,e.loc));break}}}function Pd(e,t){let n=e.tagType===3;return{type:10,loc:e.loc,condition:t.name==="else"?void 0:t.exp,children:n&&!ct(e,"for")?e.children:[e],userKey:ai(e,"key"),isTemplateIf:n}}function Md(e,t,n){return e.condition?pc(e.condition,Ld(e,t,n),Me(n.helper(ri),['""',"true"])):Ld(e,t,n)}function Ld(e,t,n){let{helper:o}=n,r=Ce("key",Y(`${t}`,!1,Tt,2)),{children:i}=e,s=i[0];if(i.length!==1||s.type!==1)if(i.length===1&&s.type===11){let l=s.codegenNode;return ea(l,r,n),l}else return ti(n,o(Zr),Mt([r]),i,64,void 0,void 0,!0,!1,!1,e.loc);else{let l=s.codegenNode,u=ey(l);return u.type===13&&Vc(u,n),ea(u,r,n),l}}function Ly(e){for(;;)if(e.type===19)if(e.alternate.type===19)e=e.alternate;else return e;else e.type===20&&(e=e.value)}var $y=hh("for",(e,t,n)=>{let{helper:o,removeHelper:r}=n;return Fy(e,t,n,i=>{let s=Me(o(Cc),[i.source]),a=Qs(e),l=ct(e,"memo"),u=ai(e,"key",!1,!0);u&&u.type;let f=u&&(u.type===6?u.value?Y(u.value.content,!0):void 0:u.exp),c=f?Ce("key",f):null,d=i.source.type===4&&i.source.constType>0,p=d?64:u?128:256;return i.codegenNode=ti(n,o(Zr),void 0,s,p,void 0,void 0,!0,!d,!1,e.loc),()=>{var v;let m,{children:N}=i,w=N.length!==1||N[0].type!==1,b=Zs(e)?e:a&&e.children.length===1&&Zs(e.children[0])?e.children[0]:null;if(b)m=b.codegenNode,a&&c&&ea(m,c,n);else if(w)m=ti(n,o(Zr),c?Mt([c]):void 0,e.children,64,void 0,void 0,!0,void 0,!1);else{m=N[0].codegenNode,a&&c&&ea(m,c,n);let E=!d||m.isBlockRequired===!0;m.isBlock!==E&&(m.isBlock?(r(vo),r(Go(n.inSSR,m.isComponent))):r(zo(n.inSSR,m.isComponent))),m.isBlock=E,m.isBlock?(o(vo),o(Go(n.inSSR,m.isComponent))):(o(zo(n.inSSR,m.isComponent)),m.needsPatch&&(m.patchFlag=((v=m.patchFlag)!=null?v:0)|512))}if(l){let E=Xo(Ec(i.parseResult,[Y("_cached")]));E.body=j_([Lt(["const _memo = (",l.exp,")"]),Lt(["if (_cached && _cached.el",...f?[" && _cached.key === (",f,")"]:[],` && ${n.helperString(Jd)}(_cached, _memo)) return _cached`]),Lt(["const _item = ",m]),Y("_item.memo = _memo"),Y("return _item")]),s.arguments.push(E,Y("_cache"),Y(String(n.cached.length))),n.cached.push(null)}else s.arguments.push(Xo(Ec(i.parseResult),m,!0))}})});function Fy(e,t,n,o){if(!t.exp){n.onError(_e(31,t.loc));return}let r=t.forParseResult;if(!r){n.onError(_e(32,t.loc));return}vh(r,n);let{addIdentifiers:i,removeIdentifiers:s,scopes:a}=n,{source:l,value:u,key:f,index:c}=r,d={type:11,loc:t.loc,source:l,valueAlias:u,keyAlias:f,objectIndexAlias:c,parseResult:r,children:Qs(e)?e.children:[e]};n.replaceNode(d),a.vFor++;let p=o&&o(d);return()=>{a.vFor--,p&&p()}}function vh(e,t){e.finalized||(e.finalized=!0)}function Ec({value:e,key:t,index:n},o=[]){return Uy([e,t,n,...o])}function Uy(e){let t=e.length;for(;t--&&!e[t];);return e.slice(0,t+1).map((n,o)=>n||Y("_".repeat(o+1),!1))}var $d=Y("undefined",!1),By=(e,t)=>{if(e.type===1&&(e.tagType===1||e.tagType===3)){let n=ct(e,"slot");if(n)return n.exp,t.scopes.vSlot++,()=>{t.scopes.vSlot--}}};var Hy=(e,t,n,o)=>Xo(e,n,!1,!0,n.length?n[0].loc:o);function jy(e,t,n=Hy){t.helper(kc);let{children:o,loc:r}=e,i=[],s=[],a=t.scopes.vSlot>0||t.scopes.vFor>0,l=ct(e,"slot",!0);if(l){let{arg:N,exp:w}=l;N&&!Qe(N)&&(a=!0),i.push(Ce(N||Y("default",!0),n(w,void 0,o,r)))}let u=!1,f=!1,c=[],d=new Set,p=0;for(let N=0;N<o.length;N++){let w=o[N],b;if(!Qs(w)||!(b=ct(w,"slot",!0))){w.type!==3&&c.push(w);continue}if(l){t.onError(_e(37,b.loc));break}u=!0;let{children:E,loc:y}=w,{arg:g=Y("default",!0),exp:x,loc:C}=b,S;Qe(g)?S=g?g.content:"default":a=!0;let T=ct(w,"for"),I=n(x,T,E,y),P,A;if(P=ct(w,"if"))a=!0,s.push(pc(P.exp,js(g,I,p++),$d));else if(A=ct(w,/^else(?:-if)?$/,!0)){let $=N,M;for(;$--&&(M=o[$],!!na(M)););if(M&&Qs(M)&&ct(M,/^(?:else-)?if$/)){let W=s[s.length-1];for(;W.alternate.type===19;)W=W.alternate;W.alternate=A.exp?pc(A.exp,js(g,I,p++),$d):js(g,I,p++)}else t.onError(_e(30,A.loc))}else if(T){a=!0;let $=T.forParseResult;$?(vh($,t),s.push(Me(t.helper(Cc),[$.source,Xo(Ec($),js(g,I),!0)]))):t.onError(_e(32,T.loc))}else{if(S){if(d.has(S)){t.onError(_e(38,C));continue}d.add(S),S==="default"&&(f=!0)}i.push(Ce(g,I))}}if(!l){let N=(w,b)=>{let E=n(w,void 0,b,r);return t.compatConfig&&(E.isNonScopedSlot=!0),Ce("default",E)};u?c.length&&!c.every($c)&&(f?t.onError(_e(39,c[0].loc)):i.push(N(void 0,c))):i.push(N(void 0,o))}let v=a?2:zs(e.children)?3:1,m=Mt(i.concat(Ce("_",Y(v+"",!1))),r);return s.length&&(m=Me(t.helper(qd),[m,go(s)])),{slots:m,hasDynamicSlots:a}}function js(e,t,n){let o=[Ce("name",e),Ce("fn",t)];return n!=null&&o.push(Ce("key",Y(String(n),!0))),Mt(o)}function zs(e){for(let t=0;t<e.length;t++){let n=e[t];switch(n.type){case 1:if(n.tagType===2||zs(n.children))return!0;break;case 9:if(zs(n.branches))return!0;break;case 10:case 11:if(zs(n.children))return!0;break}}return!1}var _h=new WeakMap,Wy=(e,t)=>function(){if(e=t.currentNode,!(e.type===1&&(e.tagType===0||e.tagType===1)))return;let{tag:o,props:r}=e,i=e.tagType===1,s=i?Ky(e,t):`"${o}"`,a=se(s)&&s.callee===xc,l,u,f=0,c,d,p,v=!1,m=!1,N=a||s===Qr||s===_c||!i&&(o==="svg"||o==="foreignObject"||o==="math");if(r.length>0){let b=yh(e,t,void 0,i,a);l=b.props,f=b.patchFlag,d=b.dynamicPropNames,v=b.needsPatch,m=b.isBlockRequired;let E=b.directives;p=E&&E.length?go(E.map(y=>zy(y,t))):void 0,b.shouldUseBlock&&(N=!0)}if(e.children.length>0)if(s===Gs&&(N=!0,f|=1024),i&&s!==Qr&&s!==Gs){let{slots:E,hasDynamicSlots:y}=jy(e,t);u=E,y&&(f|=1024)}else if(e.children.length===1&&s!==Qr){let E=e.children[0],y=E.type,g=y===5||y===8;g&&ut(E,t)===0&&(f|=1),g||y===2?u=E:u=e.children}else u=e.children;d&&d.length&&(c=Gy(d));let w=e.codegenNode=ti(t,s,l,u,f===0?void 0:f,c,p,!!N,!1,i,e.loc);v=v&&(f===0||f===32),v&&(w.needsPatch=!0),m&&(w.isBlockRequired=!0)};function Ky(e,t,n=!1){let{tag:o}=e,r=vc(o),i=ai(e,"is",!1,!0);if(i)if(r||Eo("COMPILER_IS_ON_ELEMENT",t)){let a;if(i.type===6?a=i.value&&Y(i.value.content,!0):(a=i.exp,a||(a=Y("is",!1,i.arg.loc))),a)return Me(t.helper(xc),[a])}else i.type===6&&i.value.content.startsWith("vue:")&&(o=i.value.content.slice(4));let s=Zd(o)||t.isBuiltInComponent(o);return s?(n||t.helper(s),s):(t.helper(Sc),t.components.add(o),ni(o,"component"))}function yh(e,t,n=e.props,o,r,i=!1){let{tag:s,loc:a,children:l}=e,u=[],f=[],c=[],d=l.length>0,p=!1,v=!1,m=0,N=!1,w=!1,b=!1,E=!1,y=!1,g=!1,x=[],C=A=>{u.length&&(f.push(Mt(Fd(u),a)),u=[]),A&&f.push(A)},S=()=>{t.scopes.vFor>0&&u.push(Ce(Y("ref_for",!0),Y("true")))},T=({key:A,value:$})=>{if(Qe(A)){let M=A.content,W=Xt(M);if(W&&(!o||r)&&M.toLowerCase()!=="onclick"&&M!=="onUpdate:modelValue"&&!Ft(M)&&(E=!0),W&&Ft(M)&&(g=!0),M==="ref"&&(N=!0),W&&$.type===14&&($=$.arguments[0]),$.type===20||($.type===4||$.type===8)&&ut($,t)>0)return;M==="class"?w=!0:M==="style"?b=!0:M!=="ref"&&M!=="key"&&!x.includes(M)&&x.push(M),o&&(M==="class"||M==="style")&&!x.includes(M)&&x.push(M)}else y=!0};for(let A=0;A<n.length;A++){let $=n[A];if($.type===6){let{loc:M,name:W,nameLoc:j,value:ae}=$,pe=!0;if(W==="ref"&&(N=!0,S()),W==="is"&&(vc(s)||ae&&ae.content.startsWith("vue:")||Eo("COMPILER_IS_ON_ELEMENT",t)))continue;u.push(Ce(Y(W,!0,j),Y(ae?ae.content:"",pe,ae?ae.loc:M)))}else{let{name:M,arg:W,exp:j,loc:ae,modifiers:pe}=$,me=M==="bind",ie=M==="on";if(M==="slot"){o||t.onError(_e(40,ae));continue}if(M==="once"||M==="memo"||M==="is"||me&&Hn(W,"is")&&(vc(s)||Eo("COMPILER_IS_ON_ELEMENT",t))||ie&&i)continue;if(me&&Hn(W,"key")&&(p=!0),ie&&d&&W&&Qe(W)&&ce(W.content)==="vue:beforeUpdate"&&(p=!0,v=!0),me&&Hn(W,"ref")&&S(),!W&&(me||ie)){if(y=!0,j)if(me){if(C(),Eo("COMPILER_V_BIND_OBJECT_ORDER",t)){f.unshift(j);continue}S(),C(),f.push(j)}else C({type:14,loc:ae,callee:t.helper(Ic),arguments:o?[j]:[j,"true"]});else t.onError(_e(me?34:35,ae));continue}me&&pe.some(Ee=>Ee.content==="prop")&&(m|=32);let Le=t.directiveTransforms[M];if(Le){let{props:Ee,needRuntime:et}=Le($,e,t);!i&&Ee.forEach(T),ie&&W&&!Qe(W)?C(Mt(Ee,a)):u.push(...Ee),et&&(c.push($),De(et)&&_h.set($,et))}else Ka(M)||(c.push($),d&&(p=!0,v=!0))}}let I;f.length?(C(),f.length>1?I=Me(t.helper(qs),f,a):I=f[0]):u.length&&(I=Mt(Fd(u),a)),y?m|=16:(w&&!o&&(m|=2),b&&!o&&(m|=4),x.length&&(m|=8),E&&(m|=32));let P=(m===0||m===32)&&(N||g||c.length>0);if(!p&&P&&(m|=512),!t.inSSR&&I)switch(I.type){case 15:let A=-1,$=-1,M=!1;for(let ae=0;ae<I.properties.length;ae++){let pe=I.properties[ae].key;Qe(pe)?pe.content==="class"?A=ae:pe.content==="style"&&($=ae):pe.isHandlerKey||(M=!0)}let W=I.properties[A],j=I.properties[$];M?I=Me(t.helper(ei),[I]):(W&&!Qe(W.value)&&(W.value=Me(t.helper(Ac),[W.value])),j&&(b||j.value.type===4&&j.value.content.trim()[0]==="["||j.value.type===17)&&(j.value=Me(t.helper(Dc),[j.value])));break;case 14:break;default:I=Me(t.helper(ei),[Me(t.helper(si),[I])]);break}return{props:I,directives:c,patchFlag:m,dynamicPropNames:x,shouldUseBlock:p,needsPatch:P,isBlockRequired:v}}function Fd(e){let t=new Map,n=[];for(let o=0;o<e.length;o++){let r=e[o];if(r.key.type===8||!r.key.isStatic){n.push(r);continue}let i=r.key.content,s=t.get(i);s?(i==="style"||i==="class"||Xt(i))&&Xy(s,r):(t.set(i,r),n.push(r))}return n}function Xy(e,t){e.value.type===17?e.value.elements.push(t.value):e.value=go([e.value,t.value],e.loc)}function zy(e,t){let n=[],o=_h.get(e);o?n.push(t.helperString(o)):(t.helper(Tc),t.directives.add(e.name),n.push(ni(e.name,"directive")));let{loc:r}=e;if(e.exp&&n.push(e.exp),e.arg&&(e.exp||n.push("void 0"),n.push(e.arg)),Object.keys(e.modifiers).length){e.arg||(e.exp||n.push("void 0"),n.push("void 0"));let i=Y("true",!1,r);n.push(Mt(e.modifiers.map(s=>Ce(s,i)),r))}return go(n,e.loc)}function Gy(e){let t="[";for(let n=0,o=e.length;n<o;n++)t+=JSON.stringify(e[n]),n<o-1&&(t+=", ");return t+"]"}function vc(e){return e==="component"||e==="Component"}var qy=(e,t)=>{if(Zs(e)){let{children:n,loc:o}=e,{slotName:r,slotProps:i}=Jy(e,t),s=[t.prefixIdentifiers?"_ctx.$slots":"$slots",r,"{}","undefined","true"],a=2;i&&(s[2]=i,a=3),n.length&&(s[3]=Xo([],n,!1,!1,o),a=4),t.scopeId&&!t.slotted&&(a=5),s.splice(a),e.codegenNode=Me(t.helper(Gd),s,o)}};function Jy(e,t){let n='"default"',o,r=[];for(let i=0;i<e.props.length;i++){let s=e.props[i];if(s.type===6)s.value&&(s.name==="name"?n=JSON.stringify(s.value.content):(s.name=ce(s.name),r.push(s)));else if(s.name==="bind"&&Hn(s.arg,"name")){if(s.exp)n=s.exp;else if(s.arg&&s.arg.type===4){let a=ce(s.arg.content);n=s.exp=Y(a,!1,s.arg.loc)}}else s.name==="bind"&&s.arg&&Qe(s.arg)&&(s.arg.content=ce(s.arg.content)),r.push(s)}if(r.length>0){let{props:i,directives:s}=yh(e,t,r,!1,!1);o=i,s.length&&t.onError(_e(36,s[0].loc))}return{slotName:n,slotProps:o}}var Bc=(e,t,n,o)=>{let{loc:r,modifiers:i,arg:s}=e;!e.exp&&!i.length&&n.onError(_e(35,r));let a;if(s.type===4)if(s.isStatic){let c=s.content;c.startsWith("vue:")&&(c=`vnode-${c.slice(4)}`);let d=t.tagType!==0||c.startsWith("vnode")||!/[A-Z]/.test(c)?cn(ce(c)):`on:${c}`;a=Y(d,!0,s.loc)}else a=Lt([`${n.helperString(fc)}(`,s,")"]);else a=s,a.children.unshift(`${n.helperString(fc)}(`),a.children.push(")");let l=e.exp;l&&!l.content.trim()&&(l=void 0);let u=n.cacheHandlers&&!l&&!n.inVOnce;if(l){let c=nh(l),d=!(c||J_(l)),p=l.content.includes(";");(d||u&&c)&&(l=Lt([`${d?"$event":"(...args)"} => ${p?"{":"("}`,l,p?"}":")"]))}let f={props:[Ce(a,l||Y("() => {}",!1,r))]};return o&&(f=o(f)),u&&(f.props[0].value=n.cache(f.props[0].value)),f.props.forEach(c=>c.key.isHandlerKey=!0),f},Yy=(e,t,n)=>{let{modifiers:o,loc:r}=e,i=e.arg,{exp:s}=e;return s&&s.type===4&&!s.content.trim()&&(s=void 0),i.type!==4?(i.children.unshift("("),i.children.push(') || ""')):i.isStatic||(i.content=i.content?`${i.content} || ""`:'""'),o.some(a=>a.content==="camel")&&(i.type===4?i.isStatic?i.content=ce(i.content):i.content=`${n.helperString(uc)}(${i.content})`:(i.children.unshift(`${n.helperString(uc)}(`),i.children.push(")"))),n.inSSR||(o.some(a=>a.content==="prop")&&Ud(i,"."),o.some(a=>a.content==="attr")&&Ud(i,"^")),{props:[Ce(i,s)]}},Ud=(e,t)=>{e.type===4?e.isStatic?e.content=t+e.content:e.content=`\`${t}\${${e.content}}\``:(e.children.unshift(`'${t}' + (`),e.children.push(")"))},Qy=(e,t)=>{if(e.type===0||e.type===1||e.type===11||e.type===10)return()=>{let n=e.children,o,r=!1;for(let i=0;i<n.length;i++){let s=n[i];if(lc(s)){r=!0;for(let a=i+1;a<n.length;a++){let l=n[a];if(lc(l))o||(o=n[i]=Lt([s],s.loc)),o.children.push(" + ",l),n.splice(a,1),a--;else{o=void 0;break}}}}if(!(!r||n.length===1&&(e.type===0||e.type===1&&e.tagType===0&&!e.props.find(i=>i.type===7&&!t.directiveTransforms[i.name])&&e.tag!=="template")))for(let i=0;i<n.length;i++){let s=n[i];if(lc(s)||s.type===8){let a=[];(s.type!==2||s.content!==" ")&&a.push(s),!t.ssr&&ut(s,t)===0&&a.push("1"),n[i]={type:12,content:s,loc:s.loc,codegenNode:Me(t.helper(Nc),a)}}}}},Bd=new WeakSet,Zy=(e,t)=>{if(e.type===1&&ct(e,"once",!0))return Bd.has(e)||t.inVOnce||t.inSSR?void 0:(Bd.add(e),t.inVOnce=!0,t.helper(Js),()=>{t.inVOnce=!1;let n=t.currentNode;n.codegenNode&&(n.codegenNode=t.cache(n.codegenNode,!0,!0))})},Hc=(e,t,n)=>{let{exp:o,arg:r}=e;if(!o)return n.onError(_e(41,e.loc)),Yr();let i=o.loc.source.trim(),s=o.type===4?o.content:i,a=n.bindingMetadata[i];if(a==="props"||a==="props-aliased")return n.onError(_e(44,o.loc)),Yr();if(a==="literal-const"||a==="setup-const")return n.onError(_e(45,o.loc)),Yr();if(!s.trim()||!nh(o))return n.onError(_e(42,o.loc)),Yr();let l=r||Y("modelValue",!0),u=r?Qe(r)?`onUpdate:${ce(r.content)}`:Lt(['"onUpdate:" + ',r]):"onUpdate:modelValue",f,c=n.isTS?"($event: any)":"$event";f=Lt([`${c} => ((`,o,") = $event)"]);let d=[Ce(l,e.exp),Ce(u,f)];if(e.modifiers.length&&t.tagType===1){let p=e.modifiers.map(m=>m.content).map(m=>(Mc(m)?m:JSON.stringify(m))+": true").join(", "),v=r?Qe(r)?`${r.content}Modifiers`:Lt([r,' + "Modifiers"']):"modelModifiers";d.push(Ce(v,Y(`{ ${p} }`,!1,e.loc,2)))}return Yr(d)};function Yr(e=[]){return{props:e}}var eb=/[\w).+\-_$\]]/,tb=(e,t)=>{Eo("COMPILER_FILTERS",t)&&(e.type===5?ta(e.content,t):e.type===1&&e.props.forEach(n=>{n.type===7&&n.name!=="for"&&n.exp&&ta(n.exp,t)}))};function ta(e,t){if(e.type===4)Hd(e,t);else for(let n=0;n<e.children.length;n++){let o=e.children[n];typeof o=="object"&&(o.type===4?Hd(o,t):o.type===8?ta(o,t):o.type===5&&ta(o.content,t))}}function Hd(e,t){let n=e.content,o=!1,r=!1,i=!1,s=!1,a=0,l=0,u=0,f=0,c,d,p,v,m=[];for(p=0;p<n.length;p++)if(d=c,c=n.charCodeAt(p),o)c===39&&d!==92&&(o=!1);else if(r)c===34&&d!==92&&(r=!1);else if(i)c===96&&d!==92&&(i=!1);else if(s)c===47&&d!==92&&(s=!1);else if(c===124&&n.charCodeAt(p+1)!==124&&n.charCodeAt(p-1)!==124&&!a&&!l&&!u)v===void 0?(f=p+1,v=n.slice(0,p).trim()):N();else{switch(c){case 34:r=!0;break;case 39:o=!0;break;case 96:i=!0;break;case 40:u++;break;case 41:u--;break;case 91:l++;break;case 93:l--;break;case 123:a++;break;case 125:a--;break}if(c===47){let w=p-1,b;for(;w>=0&&(b=n.charAt(w),b===" ");w--);(!b||!eb.test(b))&&(s=!0)}}v===void 0?v=n.slice(0,p).trim():f!==0&&N();function N(){m.push(n.slice(f,p).trim()),f=p+1}if(m.length){for(p=0;p<m.length;p++)v=nb(v,m[p],t);e.content=v,e.ast=void 0}}function nb(e,t,n){n.helper(wc);let o=t.indexOf("(");if(o<0)return n.filters.add(t),`${ni(t,"filter")}(${e})`;{let r=t.slice(0,o),i=t.slice(o+1);return n.filters.add(r),`${ni(r,"filter")}(${e}${i!==")"?","+i:i}`}}var jd=new WeakSet,ob=(e,t)=>{if(e.type===1){let n=ct(e,"memo");return!n||jd.has(e)||t.inSSR?void 0:(jd.add(e),()=>{let o=e.codegenNode||t.currentNode.codegenNode;o&&o.type===13&&(e.tagType!==1&&Vc(o,t),e.codegenNode=Me(t.helper(Rc),[n.exp,Xo(void 0,o),"_cache",String(t.cached.length)]),t.cached.push(null))})}},rb=(e,t)=>{if(e.type===1){for(let n of e.props)if(n.type===7&&n.name==="bind"&&(!n.exp||n.exp.type===4&&!n.exp.content.trim())&&n.arg){let o=n.arg;if(o.type!==4||!o.isStatic)t.onError(_e(53,o.loc)),n.exp=Y("",!0,o.loc);else{let r=ce(o.content);(eh.test(r[0])||r[0]==="-")&&(n.exp=Y(r,!1,o.loc))}}}};function ib(e){return[[rb,Zy,Py,ob,$y,tb,qy,Wy,By,Qy],{on:Bc,bind:Yy,model:Hc}]}function bh(e,t={}){let n=t.onError||Pc,o=t.mode==="module";t.prefixIdentifiers===!0?n(_e(48)):o&&n(_e(49));let r=!1;t.cacheHandlers&&n(_e(50)),t.scopeId&&!o&&n(_e(51));let i=J({},t,{prefixIdentifiers:r}),s=z(e)?ch(e,i):e,[a,l]=ib();return gy(s,J({},i,{nodeTransforms:[...a,...t.nodeTransforms||[]],directiveTransforms:J({},l,t.directiveTransforms||{})})),yy(s,i)}var Nh=()=>({props:[]});var xh=Symbol(""),Th=Symbol(""),wh=Symbol(""),Oh=Symbol(""),jc=Symbol(""),Ch=Symbol(""),Ah=Symbol(""),Dh=Symbol(""),Wc=Symbol(""),Ih=Symbol("");Yd({[xh]:"vModelRadio",[Th]:"vModelCheckbox",[wh]:"vModelText",[Oh]:"vModelSelect",[jc]:"vModelDynamic",[Ch]:"withModifiers",[Ah]:"withKeys",[Dh]:"vShow",[Wc]:"Transition",[Ih]:"TransitionGroup"});var Jo;function sb(e,t=!1){return Jo||(Jo=document.createElement("div")),t?(Jo.innerHTML=`<div foo="${e.replace(/"/g,"&quot;")}">`,Jo.children[0].getAttribute("foo")):(Jo.innerHTML=e,Jo.textContent)}var ab={parseMode:"html",isVoidTag:Ku,isNativeTag:e=>za(e)||Ga(e)||qa(e),isPreTag:e=>e==="pre",isIgnoreNewlineTag:e=>e==="pre"||e==="textarea",decodeEntities:sb,isBuiltInComponent:e=>{if(e==="Transition"||e==="transition")return Wc;if(e==="TransitionGroup"||e==="transition-group")return Ih},getNamespace(e,t,n){let o=t?t.ns:n;if(t&&o===2)if(t.tag==="annotation-xml"){if(e==="svg")return 1;t.props.some(r=>r.type===6&&r.name==="encoding"&&r.value!=null&&(r.value.content==="text/html"||r.value.content==="application/xhtml+xml"))&&(o=0)}else/^m(?:[ions]|text)$/.test(t.tag)&&e!=="mglyph"&&e!=="malignmark"&&(o=0);else t&&o===1&&(t.tag==="foreignObject"||t.tag==="desc"||t.tag==="title")&&(o=0);if(o===0){if(e==="svg")return 1;if(e==="math")return 2}return o}},lb=e=>{e.type===1&&e.props.forEach((t,n)=>{t.type===6&&t.name==="style"&&t.value&&(e.props[n]={type:7,name:"bind",arg:Y("style",!0,t.loc),exp:cb(t.value.content,t.loc),modifiers:[],loc:t.loc})})},cb=(e,t)=>{let n=Xa(e);return Y(JSON.stringify(n),!1,t,3)};function xn(e,t){return _e(e,t,void 0)}var ub=(e,t,n)=>{let{exp:o,loc:r}=e;return o||n.onError(xn(54,r)),t.children.length&&(n.onError(xn(55,r)),t.children.length=0),{props:[Ce(Y("innerHTML",!0,r),o||Y("",!0))]}},fb=(e,t,n)=>{let{exp:o,loc:r}=e;return o||n.onError(xn(56,r)),t.children.length&&(n.onError(xn(57,r)),t.children.length=0),{props:[Ce(Y("textContent",!0),o?ut(o,n)>0?o:Me(n.helperString(ii),[o],r):Y("",!0))]}},pb=(e,t,n)=>{let o=Hc(e,t,n);if(!o.props.length||t.tagType===1)return o;e.arg&&n.onError(xn(59,e.arg.loc));function r(){let a=ct(t,"bind");a&&Hn(a.arg,"value")&&n.onError(xn(61,a.loc))}let{tag:i}=t,s=n.isCustomElement(i);if(i==="input"||i==="textarea"||i==="select"||s){let a=wh,l=!1;if(i==="input"||s){let u=ai(t,"type");if(u){if(u.type===7)a=jc;else if(u.value)switch(u.value.content){case"radio":a=xh;break;case"checkbox":a=Th;break;case"file":l=!0,n.onError(xn(60,e.loc));break;default:break}}else oh(t)&&(a=jc)}else i==="select"&&(a=Oh);l||(o.needRuntime=n.helper(a))}else n.onError(xn(58,e.loc));return o.props=o.props.filter(a=>!(a.key.type===4&&a.key.content==="modelValue")),o},db=He("passive,once,capture"),hb=He("stop,prevent,self,ctrl,shift,alt,meta,exact,middle"),mb=He("left,right"),kh=He("onkeyup,onkeydown,onkeypress"),gb=(e,t,n,o)=>{let r=[],i=[],s=[];for(let a=0;a<t.length;a++){let l=t[a].content;l==="native"&&qo("COMPILER_V_ON_NATIVE",n,o)||db(l)?s.push(l):mb(l)?Qe(e)?kh(e.content.toLowerCase())?r.push(l):i.push(l):(r.push(l),i.push(l)):hb(l)?i.push(l):r.push(l)}return{keyModifiers:r,nonKeyModifiers:i,eventOptionModifiers:s}},Sh=(e,t)=>Qe(e)&&e.content.toLowerCase()==="onclick"?Y(t,!0):e.type!==4?Lt(["(",e,`) === "onClick" ? "${t}" : (`,e,")"]):e,Eb=(e,t,n)=>Bc(e,t,n,o=>{let{modifiers:r}=e;if(!r.length)return o;let{key:i,value:s}=o.props[0],{keyModifiers:a,nonKeyModifiers:l,eventOptionModifiers:u}=gb(i,r,n,e.loc);if(l.includes("right")&&(i=Sh(i,"onContextmenu")),l.includes("middle")&&(i=Sh(i,"onMouseup")),l.length&&(s=Me(n.helper(Ch),[s,JSON.stringify(l)])),a.length&&(!Qe(i)||kh(i.content.toLowerCase()))&&(s=Me(n.helper(Ah),[s,JSON.stringify(a)])),u.length){let f=u.map(Dt).join("");i=Qe(i)?Y(`${i.content}${f}`,!0):Lt(["(",i,`) + "${f}"`])}return{props:[Ce(i,s)]}}),vb=(e,t,n)=>{let{exp:o,loc:r}=e;return o||n.onError(xn(62,r)),{props:[],needRuntime:n.helper(Dh)}},_b=(e,t)=>{if(e.type===1&&e.tagType===1&&t.isBuiltInComponent(e.tag)===Wc)return()=>{if(!e.children.length)return;let o=Rh(e),r=e.children[0];if(r.type===1)for(let i of r.props)i.type===7&&i.name==="show"&&e.props.push({type:6,name:"persisted",nameLoc:e.loc,value:void 0,loc:e.loc})}};function Rh(e){let t=e.children=e.children.filter(o=>!na(o)),n=t[0];return t.length!==1||n.type===11||n.type===9&&n.branches.some(Rh)}var yb=(e,t)=>{e.type===1&&e.tagType===0&&(e.tag==="script"||e.tag==="style")&&t.removeNode()};var bb=[lb,_b],Nb={cloak:Nh,html:ub,text:fb,model:pb,on:Eb,show:vb};function Vh(e,t={}){return bh(e,J({},ab,t,{nodeTransforms:[yb,...bb,...t.nodeTransforms||[]],directiveTransforms:J({},Nb,t.directiveTransforms||{}),transformHoist:null}))}var Ph=Object.create(null);function Sb(e,t){if(!z(e))if(e.nodeType)e=e.innerHTML;else return Ie;let n=Bu(e,t),o=Ph[n];if(o)return o;if(e[0]==="#"){let l=document.querySelector(e);e=l?l.innerHTML:""}let r=J({hoistStatic:!0,onError:void 0,onWarn:Ie},t);!r.isCustomElement&&typeof customElements<"u"&&(r.isCustomElement=l=>!!customElements.get(l));let{code:i}=Vh(e,r);function s(l,u=!1){let f=u?l.message:`Template compilation error: ${l.message}`,c=l.loc&&ju(e,l.loc.start.offset,l.loc.end.offset);ks(c?`${f}
${c}`:f)}let a=new Function("Vue",i)(ac);return a._rc=!0,Ph[n]=a}zl(Sb);var Mh="tavern_language_vocab_v1",Kc="default";function xb(){return{activeBookId:Kc,books:[{id:Kc,name:"\u9ED8\u8BA4\u751F\u8BCD\u672C",createdAt:Date.now()}],items:[]}}var re=xb(),Tb=new Set;function Lh(){Tb.forEach(e=>{try{e(re)}catch{}})}function jn(){Wt(Mh,JSON.parse(JSON.stringify(re))).catch(e=>{console.warn("[TavernLanguage] \u4FDD\u5B58\u751F\u8BCD\u672C\u5230 IndexedDB \u5931\u8D25:",e)}),Lh()}function $h(){return re}async function Fh(){try{let e=await wn(Mh,!0);if(e&&Array.isArray(e.books)&&Array.isArray(e.items))return e.books.length===0&&e.books.push({id:Kc,name:"\u9ED8\u8BA4\u751F\u8BCD\u672C",createdAt:Date.now()}),e.books.some(t=>t.id===e.activeBookId)||(e.activeBookId=e.books[0].id),re=e,Lh(),re}catch{}return re}function Xc(){return re}function ia(e,t){return`${String(t||"en").toLowerCase()}::${String(e||"").trim().toLowerCase()}`}function Uh(e,t){let n=ia(e,t);return re.items.find(o=>o.key===n)||null}function sa(e){re.books.some(t=>t.id===e)&&(re.activeBookId=e,jn())}function Bh(e){let t=String(e||"").trim();if(!t)return null;let n=`book_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,o={id:n,name:t,createdAt:Date.now()};return re.books.push(o),re.activeBookId=n,jn(),o}function Hh(e){if(re.books.length<=1)return!1;let t=re.books.findIndex(o=>o.id===e);if(t<0)return!1;re.books.splice(t,1);let n=re.books[0].id;return re.items.forEach(o=>{o.bookId===e&&(o.bookId=n)}),re.activeBookId===e&&(re.activeBookId=n),jn(),!0}function zc(e){let t=String(e.word||"").trim(),n=String(e.lang||"en").toLowerCase();if(!t)return null;let o=ia(t,n),r=e.bookId||re.activeBookId||re.books[0].id,i=re.items.find(a=>a.key===o);if(i)return i.bookId=r,e.phonetic&&(i.phonetic=e.phonetic),e.reading&&(i.reading=e.reading),e.briefCn&&(i.briefCn=e.briefCn),e.pos&&(i.pos=e.pos),e.context&&(i.context=e.context),e.audioUrl&&(i.audioUrl=e.audioUrl),i.updatedAt=Date.now(),jn(),i;let s={id:`w_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,key:o,word:t,lang:n,bookId:r,phonetic:e.phonetic||"",reading:e.reading||"",pos:e.pos||"",briefCn:e.briefCn||"",context:e.context||"",audioUrl:e.audioUrl||"",createdAt:Date.now(),updatedAt:Date.now()};return re.items.unshift(s),jn(),s}function aa(e,t=null){let n=-1;if(t){let o=ia(e,t);n=re.items.findIndex(r=>r.key===o)}else n=re.items.findIndex(o=>o.id===e);return n<0?!1:(re.items.splice(n,1),jn(),!0)}function jh(e,t){let n=re.items.find(o=>o.id===e);return!n||!re.books.some(o=>o.id===t)?!1:(n.bookId=t,n.updatedAt=Date.now(),jn(),!0)}function Wh(){return JSON.stringify(re,null,2)}function Kh(e){let t=JSON.parse(e);if(!t||!Array.isArray(t.books)||!Array.isArray(t.items))throw new Error("\u65E0\u6548\u7684\u751F\u8BCD\u672C JSON \u683C\u5F0F");for(let n of t.books)n?.id&&n?.name&&!re.books.some(o=>o.id===n.id)&&re.books.push({id:n.id,name:n.name,createdAt:n.createdAt||Date.now()});for(let n of t.items){if(!n?.word||!n?.lang)continue;let o=ia(n.word,n.lang);if(!re.items.some(r=>r.key===o)){let r=re.books.some(i=>i.id===n.bookId)?n.bookId:re.books[0].id;re.items.push({...n,key:o,bookId:r})}}return jn(),re.items.length}var te=Jt({config:q(),vocab:Xc(),popover:{visible:!1,loading:!1,word:"",lang:"en",contextSentence:"",entry:null,activeSourceId:"",sentenceTranslation:"",sentenceLoading:!1,showBookPicker:!1,placement:"below",style:{}},selection:{visible:!1,text:"",lang:"en",translation:"",loading:!1,style:{}},modal:{visible:!1,activeTab:"vocab"}});function Yo(){te.config=JSON.parse(JSON.stringify(q()))}function wt(){te.vocab=JSON.parse(JSON.stringify(Xc()))}function Xh(){du(),$h(),Yo(),wt(),hu().then(()=>Yo()).catch(()=>{}),Fh().then(()=>wt()).catch(()=>{})}function _o(e="general"){te.modal.activeTab=e,te.modal.visible=!0}function Gc(){te.modal.visible=!1}var qc="tl-option-language-settings",Jc="tl-option-vocab-book",Qo=null;function wb(e){let t=e.getElementById("options");t&&(t.style.display="none")}function zh(e,t,n,o,r){let i=e.createElement("a");return i.id=t,i.className="tl-ignore",i.innerHTML=`<i class="fa-lg fa-solid ${n}"></i><span>${o}</span>`,i.addEventListener("click",s=>{s.preventDefault(),s.stopPropagation(),wb(e),_o(r)}),i}function Gh(){let e=he();e.getElementById("tl-settings-entry")?.remove(),e.getElementById("tl-options-entry")?.remove();let t=e.querySelector("#options .options-content")||e.getElementById("options_content")||e.getElementById("options");return t?(e.getElementById(Jc)||t.appendChild(zh(e,Jc,"fa-star","\u6211\u7684\u751F\u8BCD\u672C","vocab")),e.getElementById(qc)||t.appendChild(zh(e,qc,"fa-language","\u5916\u8BED\u5B66\u4E60\u8BBE\u7F6E","general")),!0):!1}function qh(){if(Yc(),Gh())return;let e=0;Qo=setInterval(()=>{e++,(Gh()||e>=20)&&(clearInterval(Qo),Qo=null)},500)}function Yc(){Qo&&(clearInterval(Qo),Qo=null);let e=he();e.getElementById(qc)?.remove(),e.getElementById(Jc)?.remove(),e.getElementById("tl-settings-entry")?.remove(),e.getElementById("tl-options-entry")?.remove()}var Ht=new Map,ft=new Map,Zo=new Map,ca="tavern_language_dict_cache_v1",Qh=400,Ob=4e3,Jh=!1,Qc=null,$t={noun:{abbr:"n.",cn:"\u540D\u8BCD",tone:"noun"},"proper noun":{abbr:"prop.n.",cn:"\u4E13\u6709\u540D\u8BCD",tone:"noun"},verb:{abbr:"v.",cn:"\u52A8\u8BCD",tone:"verb"},adjective:{abbr:"adj.",cn:"\u5F62\u5BB9\u8BCD",tone:"adj"},adverb:{abbr:"adv.",cn:"\u526F\u8BCD",tone:"adv"},pronoun:{abbr:"pron.",cn:"\u4EE3\u8BCD",tone:"other"},preposition:{abbr:"prep.",cn:"\u4ECB\u8BCD",tone:"other"},conjunction:{abbr:"conj.",cn:"\u8FDE\u8BCD",tone:"other"},interjection:{abbr:"int.",cn:"\u611F\u53F9\u8BCD",tone:"other"},article:{abbr:"art.",cn:"\u51A0\u8BCD",tone:"other"},determiner:{abbr:"det.",cn:"\u9650\u5B9A\u8BCD",tone:"other"},particle:{abbr:"part.",cn:"\u52A9\u8BCD",tone:"other"},expression:{abbr:"expr.",cn:"\u60EF\u7528\u8BED",tone:"other"},numeral:{abbr:"num.",cn:"\u6570\u8BCD",tone:"other"},prefix:{abbr:"pref.",cn:"\u524D\u7F00",tone:"other"},suffix:{abbr:"suff.",cn:"\u540E\u7F00",tone:"other"}};function Be(e){let t=String(e||"").toLowerCase().trim();return $t[t]?$t[t]:t.includes("noun")?$t.noun:t.includes("verb")?$t.verb:t.includes("adj")?$t.adjective:t.includes("adv")?$t.adverb:t.includes("pron")?$t.pronoun:t.includes("prep")?$t.preposition:t.includes("conj")?$t.conjunction:t.includes("interj")?$t.interjection:t.includes("part")?$t.particle:t.includes("expr")?$t.expression:{abbr:e||"\u8BCD\u9879",cn:"",tone:"other"}}function Zc(){Jh||(Jh=!0,wn(ca,!0).then(e=>{if(Array.isArray(e))for(let[t,n]of e)t&&n&&!ft.has(t)&&ft.set(t,n)}).catch(()=>{}))}function Cb(){Qc||(Qc=setTimeout(()=>{Qc=null;let e=[...ft.entries()].slice(-Qh);Wt(ca,e).catch(()=>{})},600))}function Yh(e,t){if(Zc(),ft.has(e)&&ft.delete(e),ft.size>=Qh){let n=ft.keys().next().value;ft.delete(n)}ft.set(e,t),Cb()}function Ab(e,t){return new Promise((n,o)=>{let r=setTimeout(()=>o(new Error("\u8BCD\u5178\u8BF7\u6C42\u8D85\u65F6")),t);e.then(i=>{clearTimeout(r),n(i)},i=>{clearTimeout(r),o(i)})})}function pt(e){if(!e||!e.id)throw new Error("[TavernLanguage] registerDictionary \u9700\u8981 id \u5B57\u6BB5");return Ht.set(e.id,e),e}function ua(e=null){let t=[...Ht.values()];return e?t.filter(n=>n.languages.includes("*")||n.languages.includes(e)):t}function Zh(e){return Ht.get(e)||null}function em(){ft.clear(),Zo.clear(),_i(ca).catch(()=>{});try{ne().localStorage.removeItem(ca)}catch{}}function er(e){let t=q(),n=ot(e),o=t.dictionaryChains?.[e];return(Array.isArray(o)&&o.length>0?o:n?.defaultDictionaries||["google-dict","wiktionary","ai-context"]).filter(i=>Ht.has(i))}async function Db(e){let t=q();if(!t.autoTranslateDict||!e||!Array.isArray(e.meanings))return e;let n=[];for(let o of e.meanings)for(let r of o.definitions||[])!r.cn&&r.text&&n.length<5&&n.push(r);if(n.length===0)return e;try{let o=n.map(s=>s.text).join(`
`),i=(await gt(o,{from:"en",to:"zh-CN",providerId:t.translator==="tavern-ai"?"google":t.translator})).split(/\r?\n/).map(s=>s.trim());i.length===n.length&&n.forEach((s,a)=>{s.cn=i[a]||""})}catch{}return e}async function la(e,t,n){let o=e.id==="ai-context"?15e3:Ob,r=await Ab(e.lookup(t,n),o);return r&&r.meanings&&r.meanings.length>0?(r.sourceId=e.id,r.sourceName=e.name,r):null}function eu(e,t={}){let n=String(e||"").trim();if(!n)return null;Zc();let o=q(),r=t.lang||o.targetLang||"en",i=t.sourceId||null,s=`${i||"auto"}|${r}|${n.toLowerCase()}`;if(!t.bypassCache&&ft.has(s))return ft.get(s);let a=i?[i]:er(r);for(let l of a){let u=Ht.get(l);if(u?.isLocal&&typeof u.lookupSync=="function")try{let f=u.lookupSync(n,{lang:r,config:o});if(f&&f.meanings&&f.meanings.length>0)return f.sourceId=u.id,f.sourceName=u.name,f}catch{}if(i)break}return null}function tm(e,t=null){let n=String(e||"").trim();if(!n)return;let o=t||q().targetLang||"en";if(eu(n,{lang:o}))return;let r=`auto|${o}|${n.toLowerCase()}`;Zo.has(r)||ci(n,{lang:o}).catch(()=>{})}async function ci(e,t={}){let n=String(e||"").trim();if(!n)return null;Zc();let o=q(),r=t.lang||o.targetLang||"en",i=ot(r),s=t.sourceId||null,a=typeof t.onUpdate=="function"?t.onUpdate:null,l=`${s||"auto"}|${r}|${n.toLowerCase()}`;if(!t.bypassCache&&ft.has(l)){let f=ft.get(l);return a&&a(f,!1),f}if(!t.bypassCache&&Zo.has(l)){let f=await Zo.get(l);return f&&a&&a(f,!1),f}let u=(async()=>{let f=s?[s]:er(r),c={lang:r,langDef:i,context:t.context||"",config:o},d=s?f:f.filter(N=>N!=="ai-context"||f.length===1),p=null,v=!1;if(!s){let N=d.filter(w=>Ht.get(w)?.isLocal);for(let w of N){let b=Ht.get(w);if(b)try{if(p=await la(b,n,c),p){v=!0;break}}catch{}}}let m=s?d:d.filter(N=>!Ht.get(N)?.isLocal);if(!p&&m.length>=2&&!s){let N=m.slice(0,2).map(w=>{let b=Ht.get(w);return b?la(b,n,c).then(E=>{if(!E)throw new Error("empty");return E}):Promise.reject(new Error("missing"))});try{p=await Promise.any(N)}catch{p=null}if(!p&&m.length>2)for(let w of m.slice(2)){let b=Ht.get(w);if(b)try{if(p=await la(b,n,c),p)break}catch{}}}else if(!p)for(let N of m){let w=Ht.get(N);if(w)try{if(p=await la(w,n,c),p)break}catch(b){console.warn(`[TavernLanguage] \u8BCD\u5178 ${N} \u67E5\u8BCD\u5931\u8D25 (${n}):`,b?.message||b)}}if(p)return a&&a({...p},!1),p.meanings.some(w=>(w.definitions||[]).some(b=>!b.cn&&b.text))&&o.autoTranslateDict&&(await Db(p),a&&a({...p},!1)),v||Yh(l,p),p;try{let N=await gt(n,{from:r,to:"zh-CN"});if(N){let w={word:n,phonetic:"",reading:"",audioUrl:"",briefCn:N,tags:[],sourceId:"fallback-translate",sourceName:"\u76F4\u8BD1",meanings:[{pos:"translation",posInfo:{abbr:"\u8BD1",cn:"\u76F4\u8BD1",tone:"other"},definitions:[{text:"",cn:N,example:""}]}]};return Yh(l,w),a&&a(w,!1),w}}catch{}return null})();Zo.set(l,u);try{return await u}finally{Zo.delete(l)}}var fa=null,ui=null,fi=null,pi=null,tu=0;function nm(e){try{let t=ne();if(!t.CSS?.highlights||typeof t.Highlight!="function")return;e?t.CSS.highlights.set("tl-active-word",new t.Highlight(e)):t.CSS.highlights.delete("tl-active-word")}catch{}}function pa(){te.popover.visible=!1,te.popover.showBookPicker=!1,fa=null,nm(null)}function Ib(e){let t=ne(),n=he(),o=t.visualViewport?.width||t.innerWidth,r=t.visualViewport?.height||t.innerHeight,i=10,s=26,a=()=>{try{if(e.range){let w=e.range.getBoundingClientRect();if(w&&(w.width>0||w.height>0))return w}}catch{}return e.rect},l=a(),u=l.top-s-i,f=r-(l.bottom+s)-i;if(u<210&&f<210){let w=n.getElementById("chat");if(w&&w.scrollHeight>w.clientHeight){let b=Math.round(r*.28),E=l.top-b;w.scrollTop+=E,l=a()}}let c=Math.max(i,l.top-s),d=Math.min(r-i,l.bottom+s),p=c-i,m=r-d-i>=p?"below":"above",N={};if(m==="below"){let w=Math.min(r-180,Math.round(d+6)),b=Math.max(170,Math.min(400,Math.round(r-w-i-6)));N.top=`${w}px`,N.bottom="auto",N.maxHeight=`${b}px`}else{let w=Math.min(r-180,Math.round(r-c+6)),b=Math.max(170,Math.min(400,Math.round(r-w-i-6)));N.bottom=`${w}px`,N.top="auto",N.maxHeight=`${b}px`}if(o<=640)N.left=`${i}px`,N.right=`${i}px`,N.width="auto";else{let w=Math.min(368,o-i*2),b=Math.max(i,Math.min(l.left+l.width/2-w/2,o-w-i));N.left=`${Math.round(b)}px`,N.right="auto",N.width=`${w}px`}return{placement:m,style:N}}async function om(e,t=null){if(!e||!e.lookup?.trim())return;let n=e.lookup,o=e.lang||q().targetLang||"en",r=e.contextSentence||"";fa=e,nm(e.range||null);let{placement:i,style:s}=Ib(e),a=++tu,l=te.popover,u=eu(n,{lang:o,sourceId:t});if(l.visible=!0,l.word=n,l.lang=o,l.contextSentence=r,l.sentenceTranslation="",l.sentenceLoading=!1,l.showBookPicker=!1,l.placement=i,l.style=s,u){l.entry=u,l.loading=!1,l.activeSourceId=t||u.sourceId||"",!t&&q().autoSpeakWord&&zn(n,{lang:o,audioUrl:u.audioUrl||""}).catch(()=>{});return}l.loading=!0,l.entry=null,l.activeSourceId=t||"",!t&&q().autoSpeakWord&&zn(n,{lang:o}).catch(()=>{});let f=await ci(n,{lang:o,context:r,sourceId:t,onUpdate(c,d){a!==tu||!te.popover.visible||(l.entry=c,l.loading=d,c?.sourceId&&(l.activeSourceId=t||c.sourceId),!t&&q().autoSpeakWord&&c?.audioUrl&&zn(n,{lang:o,audioUrl:c.audioUrl}).catch(()=>{}))}});a!==tu||!te.popover.visible||(l.loading=!1,f&&(l.entry=f,l.activeSourceId=t||f.sourceId||""))}function rm(){nu();let e=he();ui=t=>{if(!t.target?.closest?.(".tl-popover, .tl-sel-bar, .tl-modal-backdrop")){if(q().enabled&&t.target?.closest?.("#chat .mes .mes_text")&&Du(t)){let n=Aa(t.clientX,t.clientY);if(n){t.stopPropagation(),om(n);return}}te.popover.visible&&pa()}},fi=t=>{if(!q().enabled||!t.target?.closest?.("#chat .mes .mes_text"))return;let n=Aa(t.clientX,t.clientY);n?.lookup&&tm(n.lookup,n.lang)},pi=t=>{t.key==="Escape"&&te.popover.visible&&pa()},e.addEventListener("pointerdown",fi,{passive:!0}),e.addEventListener("click",ui,!1),e.addEventListener("keydown",pi,!1)}function nu(){pa();let e=he();fi&&(e.removeEventListener("pointerdown",fi),fi=null),ui&&(e.removeEventListener("click",ui,!1),ui=null),pi&&(e.removeEventListener("keydown",pi,!1),pi=null)}var im=at({name:"WordPopover",setup(){let e=te.popover,t=Ue(()=>er(e.lang).map(v=>Zh(v)).filter(Boolean)),n=Ue(()=>(te.vocab.items,Uh(e.entry?.word||e.word,e.lang))),o=Ue(()=>te.vocab.books||[]);function r(){return e.entry?.word||e.word}function i(){zn(r(),{lang:e.lang,audioUrl:e.entry?.audioUrl||""}).catch(()=>{})}function s(p){p&&rn(p,{lang:e.lang}).catch(()=>{})}function a(){e.contextSentence&&rn(e.contextSentence,{lang:e.lang}).catch(()=>{})}async function l(){if(!(!e.contextSentence||e.sentenceLoading)){e.sentenceLoading=!0,e.sentenceTranslation="";try{e.sentenceTranslation=await gt(e.contextSentence,{from:e.lang,to:"zh-CN"})}catch(p){e.sentenceTranslation=`\u7FFB\u8BD1\u5931\u8D25\uFF1A${p?.message||"\u7F51\u7EDC\u5F02\u5E38"}`}finally{e.sentenceLoading=!1}}}function u(p){fa&&om(fa,p)}function f(p){let v=e.entry?.meanings?.[0],m=v?.definitions?.[0];return{word:r(),lang:e.lang,bookId:p,phonetic:e.entry?.phonetic||"",reading:e.entry?.reading||"",pos:v?.posInfo?.abbr||v?.pos||"",briefCn:e.entry?.briefCn||m?.cn||m?.text||"",context:e.contextSentence||"",audioUrl:e.entry?.audioUrl||""}}function c(){let p=r();if(n.value)aa(p,e.lang),wt(),Ne(`\u5DF2\u79FB\u51FA\u751F\u8BCD\u672C\uFF1A${p}`,"info");else{let v=te.vocab.activeBookId;zc(f(v)),wt();let m=o.value.find(N=>N.id===v)?.name||"\u751F\u8BCD\u672C";Ne(`\u5DF2\u6536\u85CF\u5230\u300C${m}\u300D`,"success")}}function d(p){sa(p),zc(f(p)),wt(),e.showBookPicker=!1;let v=o.value.find(m=>m.id===p)?.name||"\u751F\u8BCD\u672C";Ne(`\u5DF2\u4FDD\u5B58\u5230\u300C${v}\u300D`,"success")}return{pop:e,sources:t,starredItem:n,books:o,closeWordPopover:pa,onSpeakWord:i,onSpeakExample:s,onSpeakSentence:a,onTranslateSentence:l,onSwitchSource:u,onToggleStar:c,onSaveToBook:d}},template:`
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
  `});var yo=null,di=null,tr=null;function da(){te.selection.visible=!1,te.selection.text="",te.selection.translation="",te.selection.loading=!1}function kb(e){let t=ne(),n=t.visualViewport?.width||t.innerWidth,o=t.visualViewport?.height||t.innerHeight,r=10;if(n<=640)return e.top<110?{left:`${r}px`,right:`${r}px`,top:`${Math.min(o-90,Math.round(e.bottom+12))}px`}:{left:`${r}px`,right:`${r}px`,bottom:`${Math.max(r,Math.round(o-e.top+12))}px`};let i=310,s=Math.max(r,Math.min(e.left+e.width/2-i/2,n-i-r));return e.top<110?{left:`${Math.round(s)}px`,top:`${Math.min(o-80,Math.round(e.bottom+10))}px`}:{left:`${Math.round(s)}px`,bottom:`${Math.max(r,Math.round(o-e.top+10))}px`}}function Rb(){if(!q().enabled){da();return}let t=ne().getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return;let n=t.toString().replace(/\s+/g," ").trim();if(n.length<2)return;let o=t.getRangeAt(0),r=o.commonAncestorContainer.nodeType===1?o.commonAncestorContainer:o.commonAncestorContainer.parentElement;if(!r||!r.closest(".mes_text")||r.closest(".tl-trans-block, .tl-mes-footer"))return;let i=o.getBoundingClientRect();!i||i.width===0&&i.height===0||(te.selection.text=n,te.selection.lang=q().targetLang||"en",te.selection.translation="",te.selection.loading=!1,te.selection.style=kb(i),te.selection.visible=!0)}function sm(){ou();let e=he();yo=t=>{t.target?.closest?.(".tl-sel-bar, .tl-popover, .tl-modal-backdrop")||(tr&&clearTimeout(tr),tr=setTimeout(Rb,70))},di=t=>{te.selection.visible&&!t.target?.closest?.(".tl-sel-bar")&&da()},e.addEventListener("mouseup",yo,!1),e.addEventListener("touchend",yo,!1),e.addEventListener("mousedown",di,!1)}function ou(){tr&&(clearTimeout(tr),tr=null),da();let e=he();yo&&(e.removeEventListener("mouseup",yo,!1),e.removeEventListener("touchend",yo,!1),yo=null),di&&(e.removeEventListener("mousedown",di,!1),di=null)}var am=at({name:"SelectionBar",setup(){let e=te.selection;async function t(){if(!(!e.text||e.loading)){e.loading=!0,e.translation="";try{e.translation=await gt(e.text,{from:e.lang,to:"zh-CN"})}catch(r){e.translation=`\u7FFB\u8BD1\u5931\u8D25\uFF1A${r?.message||"\u7F51\u7EDC\u5F02\u5E38"}`}finally{e.loading=!1}}}function n(){e.text&&rn(e.text,{lang:e.lang}).catch(()=>{})}async function o(){try{await ne().navigator.clipboard.writeText(e.text),Ne("\u5DF2\u590D\u5236\u9009\u4E2D\u6587\u672C","success")}catch{Ne("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u590D\u5236","warning")}}return{sel:e,onTranslate:t,onSpeak:n,onCopy:o,closeSelectionBar:da}},template:`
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
  `});var lm=at({name:"VocabBookView",setup(){let e=yt("all"),t=yt("all"),n=yt(""),o=yt(""),r=yt(!1),i=Ue(()=>te.vocab.books||[]),s=Ue(()=>(te.vocab.items||[]).length),a=Ue(()=>te.vocab.activeBookId),l=Ue(()=>xo()),u=Ue(()=>{let y=n.value.trim().toLowerCase();return(te.vocab.items||[]).filter(g=>!(e.value!=="all"&&g.bookId!==e.value||t.value!=="all"&&g.lang!==t.value||y&&!`${g.word} ${g.briefCn} ${g.reading} ${g.context}`.toLowerCase().includes(y)))});function f(y){return(te.vocab.items||[]).filter(g=>g.bookId===y).length}function c(){let y=o.value.trim();if(!y)return;let g=Bh(y);g&&(wt(),e.value=g.id,o.value="",r.value=!1,Ne(`\u5DF2\u65B0\u5EFA\u5355\u8BCD\u672C\u300C${g.name}\u300D`,"success"))}function d(y){sa(y),wt(),Ne("\u5DF2\u8BBE\u4E3A\u9ED8\u8BA4\u6536\u85CF\u5355\u8BCD\u672C","success")}function p(y){if(i.value.length<=1){Ne("\u81F3\u5C11\u4FDD\u7559\u4E00\u4E2A\u5355\u8BCD\u672C","warning");return}Hh(y.id),wt(),e.value===y.id&&(e.value="all"),Ne(`\u5DF2\u5220\u9664\u300C${y.name}\u300D\uFF0C\u8BCD\u6761\u5DF2\u4FDD\u7559\u5230\u9ED8\u8BA4\u672C`,"info")}function v(y,g){jh(y.id,g.target.value),wt(),Ne("\u5DF2\u79FB\u52A8\u81F3\u76EE\u6807\u5355\u8BCD\u672C","success")}function m(y){aa(y.id),wt()}function N(y){zn(y.word,{lang:y.lang,audioUrl:y.audioUrl}).catch(()=>{})}function w(y){y.context&&rn(y.context,{lang:y.lang}).catch(()=>{})}async function b(){try{await ne().navigator.clipboard.writeText(Wh()),Ne("\u751F\u8BCD\u672C JSON \u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F","success")}catch{Ne("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u526A\u8D34\u677F\u6743\u9650","warning")}}function E(){let g=ne().prompt("\u8BF7\u7C98\u8D34\u4E4B\u524D\u5BFC\u51FA\u7684\u751F\u8BCD\u672C JSON\uFF1A");if(g)try{let x=Kh(g);wt(),Ne(`\u5BFC\u5165\u6210\u529F\uFF0C\u5F53\u524D\u5171 ${x} \u6761\u751F\u8BCD`,"success")}catch(x){Ne(`\u5BFC\u5165\u5931\u8D25\uFF1A${x?.message||"\u683C\u5F0F\u9519\u8BEF"}`,"error")}}return{selectedBookId:e,selectedLang:t,searchQuery:n,newBookName:o,showCreateBook:r,books:i,totalCount:s,activeBookId:a,languages:l,filteredItems:u,countByBook:f,onCreateBook:c,onSetDefaultBook:d,onDeleteBook:p,onMoveItem:v,onRemoveItem:m,onSpeakItem:N,onSpeakContext:w,onExport:b,onImport:E}},template:`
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
  `});var Vb="tavern_language_offline_dicts",or="dicts",fm="en-core",pm="v1",Pb=["https://fastly.jsdelivr.net/gh/cone97218-alt/language@main/data/dict-en-core.tsv","https://cdn.jsdelivr.net/gh/cone97218-alt/language@main/data/dict-en-core.tsv","https://raw.githubusercontent.com/cone97218-alt/language/main/data/dict-en-core.tsv"],dt=new Map,ha=new Map,mi="idle",ru=0,dm="",hm=0,hi=null,iu=new Set;function nr(e,t=""){mi=e,dm=t,e==="error"&&(hm=Date.now());let n=bo();iu.forEach(o=>{try{o(n)}catch{}})}function bo(){return{status:mi,count:ru,error:dm}}function mm(e){return iu.add(e),()=>iu.delete(e)}function gm(){return new Promise((e,t)=>{let n=ne().indexedDB;if(!n){t(new Error("\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 IndexedDB"));return}let o=n.open(Vb,1);o.onupgradeneeded=()=>{let r=o.result;r.objectStoreNames.contains(or)||r.createObjectStore(or,{keyPath:"id"})},o.onsuccess=()=>e(o.result),o.onerror=()=>t(o.error||new Error("\u6253\u5F00\u79BB\u7EBF\u8BCD\u5E93\u6570\u636E\u5E93\u5931\u8D25"))})}async function Mb(){let e=await gm();return new Promise((t,n)=>{let r=e.transaction(or,"readonly").objectStore(or).get(fm);r.onsuccess=()=>{e.close(),t(r.result||null)},r.onerror=()=>{e.close(),n(r.error)}})}async function Lb(e,t){let n=await gm();return new Promise((o,r)=>{let i=n.transaction(or,"readwrite");i.objectStore(or).put({id:fm,version:pm,count:t,text:e,updatedAt:Date.now()}),i.oncomplete=()=>{n.close(),o()},i.onerror=()=>{n.close(),r(i.error)}})}function cm(e){dt.clear(),ha.clear();let t=e.split(`
`),n=!1;for(let o=0;o<t.length;o++){let r=t[o];if(!r||r.charCodeAt(0)===35)continue;if(r==="===LEMMA==="){n=!0;continue}let i=r.indexOf("	");if(i<=0)continue;let s=r.slice(0,i),a=r.slice(i+1);n?ha.set(s,a):dt.set(s,a)}return ru=dt.size,ru}async function $b(){let e=Pb.map(async t=>{let n=await fetch(t,{cache:"default"});if(!n.ok)throw new Error(`HTTP ${n.status}`);let o=await n.text();if(!o.startsWith("#v1")||!o.includes("===LEMMA==="))throw new Error("\u8BCD\u5E93\u6570\u636E\u683C\u5F0F\u65E0\u6548");return o});return Promise.any(e)}function gi({forceDownload:e=!1}={}){return!e&&mi==="ready"&&dt.size>0?Promise.resolve(bo()):(!e&&hi||(hi=(async()=>{try{if(!e){nr("loading");try{let o=await Mb();if(o&&o.version===pm&&typeof o.text=="string"&&o.text.length>1e4&&(cm(o.text),dt.size>0))return nr("ready"),bo()}catch{}}nr("downloading");let t=await $b(),n=cm(t);return n>0?(Lb(t,n).catch(()=>{}),nr("ready")):nr("error","\u8BCD\u5E93\u4E3A\u7A7A"),bo()}catch(t){return nr("error",t?.message||"\u4E0B\u8F7D\u5931\u8D25"),bo()}finally{hi=null}})()),hi)}var Fb={n:"noun",pl:"noun",v:"verb",vt:"verb",vi:"verb",aux:"verb",modal:"verb",a:"adjective",adj:"adjective",ad:"adverb",adv:"adverb",prep:"preposition",conj:"conjunction",pron:"pronoun",int:"interjection",interj:"interjection",art:"article",num:"numeral",det:"determiner",abbr:"noun"};function Ub(e){let t=String(e||"").split("\\n").map(r=>r.trim()).filter(Boolean),n=new Map,o="";for(let r of t){let i="",s=r,a=r.match(/^([a-z]{1,6})\.(?:\/[a-z]{1,6}\.)*\s+(.+)$/i);a&&(i=a[1].toLowerCase(),s=a[2].trim()),o||(o=s);let l=Fb[i]||i||"other",u=l==="other"?{abbr:"\u91CA\u4E49",cn:"",tone:"other"}:Be(l),f=u.abbr||l;n.has(f)||n.set(f,{pos:l,posInfo:u,definitions:[]}),n.get(f).definitions.push({cn:s,text:"",example:""})}return{briefCn:o,meanings:[...n.values()]}}function Bb(e){let t=[],n=o=>{o&&o.length>=2&&o!==e&&!t.includes(o)&&t.push(o)};if((e.endsWith("'s")||e.endsWith("\u2019s"))&&n(e.slice(0,-2)),(e.endsWith("n't")||e.endsWith("n\u2019t"))&&n(e.slice(0,-3)),e.endsWith("ies")&&e.length>4&&n(e.slice(0,-3)+"y"),e.endsWith("ves")&&e.length>4&&(n(e.slice(0,-3)+"f"),n(e.slice(0,-3)+"fe")),e.endsWith("es")&&e.length>3&&n(e.slice(0,-2)),e.endsWith("s")&&!e.endsWith("ss")&&e.length>3&&n(e.slice(0,-1)),e.endsWith("ied")&&e.length>4&&n(e.slice(0,-3)+"y"),e.endsWith("ed")&&e.length>4){let o=e.slice(0,-2);o.length>=3&&o[o.length-1]===o[o.length-2]&&n(o.slice(0,-1)),n(o),n(o+"e")}if(e.endsWith("ying")&&e.length>5&&n(e.slice(0,-4)+"ie"),e.endsWith("ing")&&e.length>5){let o=e.slice(0,-3);o.length>=3&&o[o.length-1]===o[o.length-2]&&n(o.slice(0,-1)),n(o),n(o+"e")}if(e.endsWith("ier")&&e.length>4&&n(e.slice(0,-3)+"y"),e.endsWith("iest")&&e.length>5&&n(e.slice(0,-4)+"y"),e.endsWith("er")&&e.length>4){let o=e.slice(0,-2);o.length>=3&&o[o.length-1]===o[o.length-2]&&n(o.slice(0,-1)),n(o),n(o+"e")}if(e.endsWith("est")&&e.length>5){let o=e.slice(0,-3);o.length>=3&&o[o.length-1]===o[o.length-2]&&n(o.slice(0,-1)),n(o),n(o+"e")}return e.endsWith("ily")&&e.length>5?n(e.slice(0,-3)+"y"):e.endsWith("ly")&&e.length>4&&(n(e.slice(0,-2)),n(e.slice(0,-2)+"e")),t}function Hb(e){let t=String(e||"").trim().toLowerCase().replace(/^['’]+|['’]+$/g,"");if(!t)return null;if(dt.has(t))return{matchedWord:t,raw:dt.get(t),isLemma:!1};let n=ha.get(t);if(n&&dt.has(n))return{matchedWord:n,raw:dt.get(n),isLemma:!0};let o=Bb(t);for(let r of o){if(dt.has(r))return{matchedWord:r,raw:dt.get(r),isLemma:!0};let i=ha.get(r);if(i&&dt.has(i))return{matchedWord:i,raw:dt.get(i),isLemma:!0}}return null}function um(e){if(dt.size===0)return(mi==="idle"||mi==="error"&&Date.now()-hm>15e3)&&gi().catch(()=>{}),null;let t=Hb(e);if(!t)return null;let n=t.raw.indexOf("	"),o=n>=0?t.raw.slice(0,n).trim():"",r=n>=0?t.raw.slice(n+1):t.raw,{briefCn:i,meanings:s}=Ub(r);return s.length===0?null:{word:e,phonetic:o?`/${o}/`:"",reading:"",audioUrl:"",briefCn:i,tags:t.isLemma?[`\u539F\u5F62 ${t.matchedWord}`]:[],meanings:s,sourceId:"offline-en",sourceName:"\u672C\u5730\u8BCD\u5178"}}var ux=pt({id:"offline-en",name:"\u672C\u5730\u8BCD\u5178",description:"\u79BB\u7EBF 3 \u4E07\u6838\u5FC3\u82F1\u8BED\u8BCD\u5E93\uFF0C0ms \u77AC\u5F00\uFF0C\u65E0\u9700\u8054\u7F51",languages:["en"],isLocal:!0,lookupSync(e){return um(e)},async lookup(e){return um(e)}});var jb=["details","blockquote","table","thinking","status",".status-bar","em","strong"],Em=at({name:"SettingsModal",components:{VocabBookView:lm},setup(){let e=te.modal,t=Jt(bo()),n=mm(x=>{t.status=x.status,t.count=x.count,t.error=x.error});Wr(()=>n());let o=Ue(()=>t.status==="ready"?`\u5DF2\u5C31\u7EEA \xB7 ${t.count.toLocaleString()} \u8BCD`:t.status==="downloading"?"\u4E0B\u8F7D\u4E2D...":t.status==="loading"?"\u52A0\u8F7D\u4E2D...":t.status==="error"?`\u672A\u5C31\u7EEA \xB7 ${t.error||"\u7F51\u7EDC\u5F02\u5E38"}`:"\u672A\u52A0\u8F7D");async function r(){if(t.status==="downloading")return;let x=await gi({forceDownload:!0});x.status==="ready"?Ne(`\u672C\u5730\u8BCD\u5E93\u5DF2\u66F4\u65B0\uFF08${x.count.toLocaleString()} \u8BCD\uFF09`,"success"):Ne(`\u672C\u5730\u8BCD\u5E93\u4E0B\u8F7D\u5931\u8D25\uFF1A${x.error||"\u8BF7\u68C0\u67E5\u7F51\u7EDC"}`,"error")}let i=Jt({enabled:!0,targetLang:"en",theme:"tavern",promptInjection:{enabled:!0,level:"B1",promptText:"",depth:0},dictionaryChains:{},autoTranslateDict:!0,autoSpeakWord:!1,translator:"google",customAi:{baseUrl:"",apiKey:"",model:""},tts:{engine:"auto",rate:1,enAccent:"us"},ui:{showWordUnderline:!0,autoShowMesButtons:!0,autoTranslateNewMessage:!1},excludeText:""});function s(){let x=JSON.parse(JSON.stringify(q()));Object.assign(i,x),i.promptInjection.promptText=xa(x),i.excludeText=ar(x.excludeSelectors).join(", ")}Bo(()=>e.visible,x=>{x&&s()},{immediate:!0});let a=Ue(()=>xo()),l=Ue(()=>wi()),u=Ue(()=>ot(i.targetLang)),f=Ue(()=>u.value?.levels||[]),c=Ue(()=>{let x=i.targetLang,C=i.dictionaryChains?.[x];return Array.isArray(C)&&C.length>0?C:er(x)}),d=Ue(()=>{let x=ua(i.targetLang),C=c.value;return[...C.map(S=>x.find(T=>T.id===S)).filter(Boolean),...x.filter(S=>!C.includes(S.id))]});function p(){let x=f.value;x.length&&!x.some(C=>C.id===i.promptInjection.level)&&(i.promptInjection.level=x[1]?.id||x[0].id),i.promptInjection.promptText=cr(i.targetLang,i.promptInjection.level)}function v(){i.promptInjection.promptText=cr(i.targetLang,i.promptInjection.level)}function m(){i.promptInjection.promptText=cr(i.targetLang,i.promptInjection.level)}function N(x){return c.value.includes(x)}function w(x,C){let S=i.targetLang,T=[...c.value];if(C&&!T.includes(x))T.push(x);else if(!C){let I=T.indexOf(x);I>=0&&T.splice(I,1)}i.dictionaryChains={...i.dictionaryChains,[S]:T}}function b(x,C){let S=i.targetLang,T=[...c.value],I=T.indexOf(x),P=I+C;I>=0&&P>=0&&P<T.length&&([T[I],T[P]]=[T[P],T[I]],i.dictionaryChains={...i.dictionaryChains,[S]:T})}function E(x){let C=ar(i.excludeText);C.includes(x)||(C.push(x),i.excludeText=C.join(", "))}function y(){em(),yu(),Ne("\u7F13\u5B58\u5DF2\u6E05\u7406","success")}function g(){let x=JSON.parse(JSON.stringify(i));x.excludeSelectors=ar(i.excludeText),x.tts.rate=Number(i.tts.rate)||1,delete x.excludeText,bi(x),Yo(),Gc(),Ne("\u8BBE\u7F6E\u5DF2\u4FDD\u5B58","success")}return{VERSION:sr,QUICK_EXCLUDE_CHIPS:jb,modal:e,draft:i,languages:a,translators:l,currentLangDef:u,currentLevels:f,orderedDictionaries:d,closeModal:Gc,onLangChange:p,onLevelChange:v,onResetPrompt:m,isDictEnabled:N,toggleDict:w,moveDict:b,addExcludeChip:E,offlineDict:t,offlineStatusText:o,onRefreshOfflineDict:r,onClearCache:y,onSave:g}},template:`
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
  `});var vm="tl-vue-root",Ei=null,Wn=null,Wb=at({name:"TavernLanguageRoot",components:{WordPopover:im,SelectionBar:am,SettingsModal:Em},template:`
    <WordPopover />
    <SelectionBar />
    <SettingsModal />
  `});function _m(){su();let e=he();Wn=e.createElement("div"),Wn.id=vm,Wn.className="tl-ignore",e.body.appendChild(Wn),Ei=Jr(Wb),Ei.mount(Wn)}function su(){if(Ei){try{Ei.unmount()}catch{}Ei=null}Wn&&(Wn.remove(),Wn=null);let e=he().getElementById(vm);e&&e.remove()}var ym=/([A-Za-z]+(?:['’][A-Za-z]+)?(?:-[A-Za-z]+)*)/g,Dx=On({code:"en",name:"\u82F1\u8BED",nativeName:"English",bcp47:"en-US",googleCode:"en",wiktionaryLang:"English",youdaoLang:"en",defaultDictionaries:["offline-en","google-dict","free-dict","wiktionary","ai-context"],levels:[{id:"A2",label:"A2 \u521D\u7EA7",desc:"Use simple A2-level English with short, clear sentences and high-frequency daily vocabulary."},{id:"B1",label:"B1 \u4E2D\u7EA7",desc:"Use natural B1-level intermediate English with everyday expressions and moderate sentence complexity."},{id:"B2",label:"B2 \u4E2D\u9AD8\u7EA7",desc:"Use rich, idiomatic B2-level upper-intermediate English with nuanced phrasing."},{id:"C1",label:"C1 \u9AD8\u7EA7",desc:"Use sophisticated C1-level advanced English with vivid literary vocabulary and natural idioms."},{id:"native",label:"\u6BCD\u8BED\u7EA7",desc:"Use completely natural, authentic native-level English matching the character and setting."}],tokenize(e){let t=[],n=0;ym.lastIndex=0;let o;for(;(o=ym.exec(e))!==null;){o.index>n&&t.push({text:e.slice(n,o.index),isWord:!1});let r=o[0];t.push({text:r,lookup:r.replace(/’/g,"'"),isWord:r.length>=1}),n=o.index+r.length}return n<e.length&&t.push({text:e.slice(n),isWord:!1}),t},buildPrompt(e,t){return["[Language Learning Mode: English]","Write your ENTIRE response strictly in English (dialogue, narration, actions, and thoughts). Do not translate into Chinese unless explicitly asked in-character.",(this.levels.find(o=>o.id===e)||this.levels[1]).desc,t?`Additional preference: ${t}`:""].filter(Boolean).join(`
`)}});var Kb=/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF\u3400-\u4DBFー]/,bm=/([\u4E00-\u9FFF\u3400-\u4DBF]+[\u3040-\u309F]*|[\u30A0-\u30FFー]+|[\u3040-\u309F]{2,})/g,ma=null;try{typeof Intl<"u"&&typeof Intl.Segmenter=="function"&&(ma=new Intl.Segmenter("ja",{granularity:"word"}))}catch{ma=null}var Rx=On({code:"ja",name:"\u65E5\u8BED",nativeName:"\u65E5\u672C\u8A9E",bcp47:"ja-JP",googleCode:"ja",wiktionaryLang:"Japanese",youdaoLang:"ja",defaultDictionaries:["google-dict","jotoba","wiktionary","ai-context"],levels:[{id:"N5",label:"JLPT N5",desc:"Use beginner JLPT N5-level Japanese with simple grammar and basic everyday words."},{id:"N4",label:"JLPT N4",desc:"Use JLPT N4-level Japanese with clear conversational expressions."},{id:"N3",label:"JLPT N3",desc:"Use natural JLPT N3-level intermediate Japanese suitable for everyday conversation and light fiction."},{id:"N2",label:"JLPT N2",desc:"Use natural JLPT N2-level Japanese with rich expressions and nuanced tone."},{id:"native",label:"\u6BCD\u8BED\u7EA7",desc:"Use completely natural, authentic native Japanese matching the character personality and context."}],tokenize(e){if(ma){let r=[];for(let i of ma.segment(e)){let s=!!(i.isWordLike&&Kb.test(i.segment));r.push({text:i.segment,lookup:i.segment,isWord:s})}return r}let t=[],n=0;bm.lastIndex=0;let o;for(;(o=bm.exec(e))!==null;)o.index>n&&t.push({text:e.slice(n,o.index),isWord:!1}),t.push({text:o[0],lookup:o[0],isWord:!0}),n=o.index+o[0].length;return n<e.length&&t.push({text:e.slice(n),isWord:!1}),t},buildPrompt(e,t){return["[Language Learning Mode: Japanese]","Write your ENTIRE response strictly in Japanese (dialogue, narration, actions, and thoughts). Do not include Chinese translations or romaji unless explicitly asked.",(this.levels.find(o=>o.id===e)||this.levels[2]).desc,t?`Additional preference: ${t}`:""].filter(Boolean).join(`
`)}});var Nm="A-Za-z\xC0-\xD6\xD8-\xF6\xF8-\xFF\u0152\u0153\xC6\xE6",Sm=new RegExp(`([${Nm}]+(?:-[${Nm}]+)*)`,"g"),Mx=On({code:"fr",name:"\u6CD5\u8BED",nativeName:"Fran\xE7ais",bcp47:"fr-FR",googleCode:"fr",wiktionaryLang:"French",youdaoLang:"fr",defaultDictionaries:["google-dict","wiktionary","ai-context"],levels:[{id:"A2",label:"A2 \u521D\u7EA7",desc:"Use clear A2-level French with simple sentences and everyday vocabulary."},{id:"B1",label:"B1 \u4E2D\u7EA7",desc:"Use natural B1-level intermediate French with common idiomatic expressions."},{id:"B2",label:"B2 \u4E2D\u9AD8\u7EA7",desc:"Use expressive, idiomatic B2-level French with natural nuance."},{id:"C1",label:"C1 \u9AD8\u7EA7",desc:"Use refined C1-level French with rich literary vocabulary and authentic turns of phrase."},{id:"native",label:"\u6BCD\u8BED\u7EA7",desc:"Use completely authentic, natural native-level French matching the character and atmosphere."}],tokenize(e){let t=[],n=0;Sm.lastIndex=0;let o;for(;(o=Sm.exec(e))!==null;){o.index>n&&t.push({text:e.slice(n,o.index),isWord:!1});let r=o[0];t.push({text:r,lookup:r,isWord:r.length>=1}),n=o.index+r.length}return n<e.length&&t.push({text:e.slice(n),isWord:!1}),t},buildPrompt(e,t){return["[Language Learning Mode: French]","Write your ENTIRE response strictly in French (dialogue, narration, actions, and thoughts). Do not translate into Chinese unless explicitly asked in-character.",(this.levels.find(o=>o.id===e)||this.levels[1]).desc,t?`Additional preference: ${t}`:""].filter(Boolean).join(`
`)}});var Fx=pt({id:"google-dict",name:"\u6781\u901F\u8BCD\u5178",description:"\u5355\u6B21\u8BF7\u6C42\u76F4\u51FA\u8BCD\u6027\u4E0E\u4E2D\u6587\u91CA\u4E49\uFF0C\u54CD\u5E94\u6700\u5FEB\uFF0C\u652F\u6301\u6240\u6709\u8BED\u79CD",languages:["*"],async lookup(e,{lang:t}){let o=`https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(t||"auto")}&tl=zh-CN&dt=t&dt=bd&dt=rm&q=${encodeURIComponent(e)}`,r=await fetch(o);if(!r.ok)return null;let i=await r.json();if(!Array.isArray(i))return null;let s=Array.isArray(i[0])?i[0].map(u=>Array.isArray(u)?u[0]:"").join("").trim():"",a="";if(Array.isArray(i[0])){for(let u of i[0])if(Array.isArray(u)&&typeof u[3]=="string"&&u[3].trim()){a=u[3].trim();break}}let l=[];if(Array.isArray(i[1]))for(let u of i[1]){if(!Array.isArray(u))continue;let f=u[0]||"",c=Array.isArray(u[1])?u[1].slice(0,6):[];c.length!==0&&l.push({pos:f,posInfo:Be(f),definitions:[{cn:c.join("\uFF1B"),text:"",example:""}]})}return l.length===0&&s&&l.push({pos:"translation",posInfo:{abbr:"\u8BD1",cn:"\u91CA\u4E49",tone:"other"},definitions:[{cn:s,text:"",example:""}]}),l.length===0?null:{word:e,phonetic:"",reading:t==="ja"?a:"",audioUrl:"",briefCn:s,tags:[],meanings:l}}});var Hx=pt({id:"free-dict",name:"Free Dictionary",description:"\u82F1\u8BED\u6743\u5A01\u5F00\u6E90\u8BCD\u5178\uFF0C\u63D0\u4F9B\u97F3\u6807\u3001\u8BCD\u6027\u3001\u4F8B\u53E5\u4E0E\u771F\u4EBA\u53D1\u97F3",languages:["en"],async lookup(e,{config:t}){let n=e.toLowerCase().replace(/^['’]+|['’]+$/g,""),o=`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(n)}`,r=await fetch(o);if(!r.ok)return null;let i=await r.json();if(!Array.isArray(i)||i.length===0)return null;let s=i[0],a=t?.tts?.enAccent||"us",l=s.phonetic||"",u="",f=Array.isArray(s.phonetics)?s.phonetics:[];for(let d of f)if(!l&&d.text&&(l=d.text),d.audio){let p=d.audio.toLowerCase();if(u||(u=d.audio),a==="uk"&&p.includes("-uk")){u=d.audio,d.text&&(l=d.text);break}if(a==="us"&&p.includes("-us")){u=d.audio,d.text&&(l=d.text);break}}let c=[];for(let d of s.meanings||[]){let p=(d.definitions||[]).slice(0,3).map(v=>({text:v.definition||"",cn:"",example:v.example||""}));p.length>0&&c.push({pos:d.partOfSpeech||"",posInfo:Be(d.partOfSpeech),definitions:p})}return c.length===0?null:{word:s.word||e,phonetic:l,reading:"",audioUrl:u,briefCn:"",tags:[],meanings:c}}});function Xb(e){if(!Array.isArray(e)||e.length===0)return{raw:"word",info:Be("")};let t=e[0],n="";typeof t=="string"?n=t:t&&typeof t=="object"&&(n=Object.keys(t)[0]||"");let o=n.toLowerCase();return o.includes("noun")?{raw:"noun",info:Be("noun")}:o.includes("verb")||o.includes("godan")||o.includes("ichidan")?{raw:"verb",info:Be("verb")}:o.includes("adj")?{raw:"adjective",info:Be("adjective")}:o.includes("adv")?{raw:"adverb",info:Be("adverb")}:o.includes("part")?{raw:"particle",info:Be("particle")}:o.includes("expr")?{raw:"expression",info:Be("expression")}:{raw:n,info:Be(n)}}var Kx=pt({id:"jotoba",name:"Jotoba",description:"\u65E5\u8BED\u8BCD\u5178\uFF0C\u542B\u5047\u540D\u8BFB\u97F3\u3001\u8BCD\u6027\u4E0E\u53D1\u97F3",languages:["ja"],async lookup(e){let t=await fetch("https://jotoba.de/api/search/words",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({query:e,language:"English",no_english:!1})});if(!t.ok)return null;let o=(await t.json())?.words;if(!Array.isArray(o)||o.length===0)return null;let r=o.find(c=>c.reading?.kanji===e||c.reading?.kana===e)||o[0],i=r.reading?.kanji||"",s=r.reading?.kana||"",a=r.audio?`https://jotoba.de${r.audio}`:"",l=[];r.common&&l.push("\u5E38\u7528\u8BCD");let u=new Map;for(let c of(r.senses||[]).slice(0,5)){let{raw:d,info:p}=Xb(c.pos),v=Array.isArray(c.glosses)?c.glosses.slice(0,4).join("; "):"";if(!v)continue;let m=p.abbr||d;u.has(m)||u.set(m,{pos:d,posInfo:p,definitions:[]}),u.get(m).definitions.push({text:v,cn:"",example:""})}let f=[...u.values()];return f.length===0?null:{word:i||s||e,phonetic:"",reading:s&&s!==i?s:"",audioUrl:a,briefCn:"",tags:l,meanings:f}}});function xm(e){return String(e||"").replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/\s+/g," ").trim()}var Gx=pt({id:"wiktionary",name:"Wiktionary",description:"\u591A\u8BED\u79CD\u5F00\u6E90\u8BCD\u5178\uFF0C\u8986\u76D6\u82F1/\u65E5/\u6CD5\u53CA\u5C0F\u8BED\u79CD",languages:["*"],async lookup(e,{lang:t,langDef:n}){let o=[e];e!==e.toLowerCase()&&o.push(e.toLowerCase());let r=null,i=e;for(let l of o){let u=`https://en.wiktionary.org/api/rest_v1/page/definition/${encodeURIComponent(l)}`,f=await fetch(u);if(f.ok){r=await f.json(),i=l;break}}if(!r||typeof r!="object")return null;let s=r[t]||r[n?.code]||null;if(!Array.isArray(s)||s.length===0)return null;let a=[];for(let l of s.slice(0,4)){let u=[];for(let f of(l.definitions||[]).slice(0,3)){let c=xm(f.definition);if(!c)continue;let d=Array.isArray(f.examples)&&f.examples[0]?xm(f.examples[0]):"";u.push({text:c,cn:"",example:d})}u.length>0&&a.push({pos:l.partOfSpeech||"",posInfo:Be(l.partOfSpeech),definitions:u})}return a.length===0?null:{word:i,phonetic:"",reading:"",audioUrl:"",briefCn:"",tags:[n?.nativeName||t],meanings:a}}});async function zb(e,t){let n=t?.customAi||{};if(n.apiKey&&n.baseUrl&&n.model){let r=`${n.baseUrl.replace(/\/+$/,"")}/chat/completions`,i=await fetch(r,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n.apiKey}`},body:JSON.stringify({model:n.model,temperature:.2,messages:[{role:"system",content:'You are a concise multilingual dictionary. Respond ONLY in valid JSON: {"phonetic":"","reading":"","pos":"noun|verb|adjective|adverb|expression|other","briefCn":"","definitions":[{"cn":"","text":"","example":""}]}'},{role:"user",content:e}]})});if(!i.ok)throw new Error(`AI \u8BCD\u5178 HTTP ${i.status}`);return(await i.json())?.choices?.[0]?.message?.content||""}let o=Kn();if(o&&typeof o.generateRaw=="function")return await o.generateRaw({user_input:`${e}

\u8BF7\u4EC5\u8F93\u51FA\u5408\u6CD5 JSON\uFF08\u4E0D\u8981 markdown \u4EE3\u7801\u5757\uFF09\uFF1A{"phonetic":"","reading":"","pos":"noun","briefCn":"","definitions":[{"cn":"","text":"","example":""}]}`,should_stream:!1});throw new Error("\u672A\u914D\u7F6E\u81EA\u5B9A\u4E49 AI \u4E14\u9152\u9986\u5F53\u524D\u4E0D\u652F\u6301 generateRaw")}var Qx=pt({id:"ai-context",name:"AI \u7CBE\u8BB2",description:"\u7ED3\u5408\u5F53\u524D\u53E5\u5B50\u89E3\u6790\u8BCD\u6027\u4E0E\u8BED\u5883\u542B\u4E49",languages:["*"],async lookup(e,{langDef:t,context:n,config:o}){let r=[`Language: ${t?.name||"Foreign"} (${t?.nativeName||""})`,`Word: ${e}`,n?`Sentence context: "${n}"`:"","Give the base form/reading/IPA, part of speech, exact Chinese meaning in this context, a concise explanation, and one short example."].filter(Boolean).join(`
`),i=await zb(r,o),s=String(i).match(/\{[\s\S]*\}/);if(!s)throw new Error("AI \u8BCD\u5178\u8FD4\u56DE\u683C\u5F0F\u65E0\u6CD5\u89E3\u6790");let a=JSON.parse(s[0]),l=Array.isArray(a.definitions)?a.definitions.slice(0,3).map(u=>({cn:u.cn||"",text:u.text||"",example:u.example||""})):[{cn:a.briefCn||"",text:"",example:""}];return{word:e,phonetic:a.phonetic||"",reading:a.reading||"",audioUrl:"",briefCn:a.briefCn||l[0]?.cn||"",tags:["AI \u8BED\u5883\u89E3\u6790"],meanings:[{pos:a.pos||"expression",posInfo:Be(a.pos),definitions:l}]}}});function Gb(e,t=1400){if(e.length<=t)return[e];let n=e.split(/(?<=[.!?。！？\n])/).filter(Boolean),o=[],r="";for(let i of n)if(i.length>t){r&&(o.push(r),r="");for(let s=0;s<i.length;s+=t)o.push(i.slice(s,s+t))}else r.length+i.length>t?(o.push(r),r=i):r+=i;return r&&o.push(r),o}async function qb(e,t,n){let o=`https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(t)}&tl=${encodeURIComponent(n)}&dt=t&q=${encodeURIComponent(e)}`,r=await fetch(o);if(!r.ok)throw new Error(`Google HTTP ${r.status}`);let i=await r.json();if(!Array.isArray(i)||!Array.isArray(i[0]))throw new Error("Google \u8FD4\u56DE\u683C\u5F0F\u5F02\u5E38");return i[0].map(s=>Array.isArray(s)?s[0]:"").join("")}async function Jb(e,t,n){let o=`https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=${encodeURIComponent(t)}&tl=${encodeURIComponent(n)}&q=${encodeURIComponent(e)}`,r=await fetch(o);if(!r.ok)throw new Error(`Google-C5 HTTP ${r.status}`);let i=await r.json();if(Array.isArray(i)){if(typeof i[0]=="string")return i[0];if(Array.isArray(i[0])&&typeof i[0][0]=="string")return i[0][0]}throw new Error("Google-C5 \u8FD4\u56DE\u683C\u5F0F\u5F02\u5E38")}async function Yb(e,t,n){try{return await qb(e,t,n)}catch(o){try{return await Jb(e,t,n)}catch{throw o}}}var tT=on({id:"google",name:"Google \u7FFB\u8BD1",description:"\u514D Key\u3001\u901F\u5EA6\u5FEB",async translate(e,{from:t="auto",to:n="zh-CN"}){let o=t==="auto"?"auto":t,r=Gb(e,1400),i=[];for(let s of r)i.push(await Yb(s,o,n));return i.join("")}});function Qb(e,t=420){if(e.length<=t)return[e];let n=e.split(/(?<=[.!?。！？\n])\s*/).filter(Boolean),o=[],r="";for(let i of n)if(i.length>t){r&&(o.push(r),r="");let s=i;for(;s.length>t;){let a=s.lastIndexOf(" ",t);a<Math.floor(t*.5)&&(a=t),o.push(s.slice(0,a).trim()),s=s.slice(a).trim()}s&&(r=s)}else r?r.length+1+i.length<=t?r+=" "+i:(o.push(r),r=i):r=i;return r&&o.push(r),o}async function Zb(e,t,n){let o=`https://api.mymemory.translated.net/get?q=${encodeURIComponent(e)}&langpair=${encodeURIComponent(t)}|${encodeURIComponent(n)}`,r=await fetch(o);if(!r.ok)throw new Error(`MyMemory HTTP ${r.status}`);let s=(await r.json())?.responseData?.translatedText;if(!s||/QUERY LENGTH LIMIT EXCEEDED|MYMEMORY WARNING/i.test(s))throw new Error(s||"MyMemory \u672A\u8FD4\u56DE\u8BD1\u6587");return s}var rT=on({id:"mymemory",name:"MyMemory",description:"\u514D\u8D39\u515C\u5E95\u7FFB\u8BD1",async translate(e,{from:t="en",to:n="zh-CN"}){let o=t==="auto"?"en":t,r=Qb(e,420),i=[];for(let s of r)i.push(await Zb(s,o,n));return i.join(" ")}});var lT=on({id:"custom-ai",name:"\u81EA\u5B9A\u4E49 AI",description:"\u4F7F\u7528\u81EA\u5B9A\u4E49 OpenAI \u517C\u5BB9\u63A5\u53E3\u7FFB\u8BD1",async translate(e,{from:t,to:n="\u7B80\u4F53\u4E2D\u6587",context:o,config:r}){let i=r?.customAi||{};if(!i.apiKey||!i.baseUrl||!i.model)throw new Error("\u8BF7\u5148\u5728\u8BBE\u7F6E\u4E2D\u586B\u5199\u81EA\u5B9A\u4E49 AI \u7684 Base URL\u3001API Key \u4E0E\u6A21\u578B\u540D\u79F0");let s=`${i.baseUrl.replace(/\/+$/,"")}/chat/completions`,a=`You are a literary translator. Translate the user's ${t||"foreign"} text into natural, fluent ${n==="zh-CN"?"Simplified Chinese":n}. Preserve tone, emotion, and character voice. Output ONLY the translation without explanation.`,l=o&&o!==e?`Context:
${o}

Translate this text:
${e}`:e,u=await fetch(s,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${i.apiKey}`},body:JSON.stringify({model:i.model,temperature:.2,messages:[{role:"system",content:a},{role:"user",content:l}]})});if(!u.ok)throw new Error(`Custom AI HTTP ${u.status}`);let c=(await u.json())?.choices?.[0]?.message?.content;if(!c)throw new Error("Custom AI \u672A\u8FD4\u56DE\u5185\u5BB9");return c.trim()}}),cT=on({id:"tavern-ai",name:"\u9152\u9986 API",description:"\u4F7F\u7528\u9152\u9986\u5F53\u524D\u8FDE\u63A5\u7684\u6A21\u578B\u7FFB\u8BD1",async translate(e,{from:t,to:n="\u7B80\u4F53\u4E2D\u6587"}){let o=Kn();if(!o||typeof o.generateRaw!="function")throw new Error("\u5F53\u524D\u9152\u9986\u52A9\u624B\u7248\u672C\u4E0D\u652F\u6301 generateRaw");let r=`\u8BF7\u5C06\u4EE5\u4E0B${t||"\u5916\u8BED"}\u6587\u672C\u51C6\u786E\u3001\u81EA\u7136\u5730\u7FFB\u8BD1\u6210${n==="zh-CN"?"\u7B80\u4F53\u4E2D\u6587":n}\uFF0C\u4FDD\u7559\u539F\u672C\u7684\u8BED\u6C14\u4E0E\u60C5\u7EEA\u3002\u53EA\u8F93\u51FA\u4E2D\u6587\u8BD1\u6587\uFF0C\u4E0D\u8981\u9644\u52A0\u4EFB\u4F55\u89E3\u91CA\u6216\u5F15\u53F7\uFF1A

${e}`,i=await o.generateRaw({user_input:r,should_stream:!1});if(!i||typeof i!="string")throw new Error("\u9152\u9986 API \u672A\u8FD4\u56DE\u6709\u6548\u8BD1\u6587");return i.trim()}});var rr="__TAVERN_LANG_INSTANCE__",ga=null;function Tm(){ga&&(ga(),ga=null),To(),Ta(),La(),nu(),ou(),Au(),Yc(),su(),Ma(),ku();let e=ne();e[rr]?.destroy===Tm&&delete e[rr]}function eN(){let e=he(),t=["https://translate.googleapis.com","https://api.dictionaryapi.dev","https://en.wiktionary.org","https://jotoba.de"];for(let n of t){let o=`tl-preconnect-${n.replace(/[^a-z0-9]/gi,"")}`;if(e.getElementById(o))continue;let r=e.createElement("link");r.id=o,r.rel="preconnect",r.href=n,r.crossOrigin="anonymous",e.head.appendChild(r)}}function tN(e={}){let t=ne();if(t[rr]&&typeof t[rr].destroy=="function")try{t[rr].destroy()}catch(o){console.warn("[TavernLanguage] \u6E05\u7406\u65E7\u5B9E\u4F8B\u65F6\u51FA\u73B0\u8B66\u544A:",o)}eN(),Xh(),Iu(),_m(),Cu(),rm(),sm(),qh(),wa(),Tu(),setTimeout(()=>{gi().catch(()=>{})},250),ga=mu(o=>{Yo(),Ha(o),wa(),o.enabled?Pa({force:!0}):Ma()});let n={version:sr,init:tN,destroy:Tm,openSettings:()=>_o("general"),openVocabBook:()=>_o("vocab"),getConfig:q,updateConfig:bi,registerLanguage:On,getLanguage:ot,listLanguages:xo,registerDictionary:pt,listDictionaries:ua,lookupWord:ci,registerTranslator:on,listTranslators:wi,translateText:gt};if(t[rr]=n,!e.silent){let o=ot(q().targetLang)?.name||q().targetLang;Ne(`\u5DF2\u52A0\u8F7D v${sr}\uFF08\u5F53\u524D\u8BED\u79CD\uFF1A${o}\uFF09`,"success")}return n}function $T(){_o("general")}function FT(){_o("vocab")}export{Tm as destroy,tN as init,$T as openSettings,FT as openVocabBook,pt as registerDictionary,On as registerLanguage,on as registerTranslator,sr as version};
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
