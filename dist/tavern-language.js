/**
 * Tavern Language v2.6.0 (Vue 3)
 * SillyTavern 酒馆助手沉浸式外语学习插件
 * Repo: https://github.com/cone97218-alt/language
 */
var Dm=Object.defineProperty;var Im=(e,t)=>{for(var n in t)Dm(e,n,{get:t[n],enumerable:!0})};function te(){try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return window}function he(){return te().document}function ba(){let e=te();return window.TavernHelper||e.TavernHelper||null}function Na(){let e=te();return{eventOn:window.eventOn||e.eventOn||null,eventRemoveListener:window.eventRemoveListener||e.eventRemoveListener||null,tavern_events:window.tavern_events||e.tavern_events||null,iframe_events:window.iframe_events||e.iframe_events||null}}function Se(e,t="info"){let n=te(),o=window.toastr||n.toastr;o&&typeof o[t]=="function"?o[t](e,"\u9152\u9986\u5916\u8BED\u5B66\u4E60"):console.log(`[TavernLanguage][${t}] ${e}`)}function Ei(){let e=te();try{if(typeof e.SillyTavern?.getContext=="function")return e.SillyTavern.getContext()}catch{}return null}var km="tavern_language_storage",xn="kv",Rm=1,Kn=null;function Sa(){return Kn||(Kn=new Promise((e,t)=>{let n=te().indexedDB;if(!n){Kn=null,t(new Error("IndexedDB \u4E0D\u53EF\u7528"));return}let o=n.open(km,Rm);o.onupgradeneeded=()=>{let r=o.result;r.objectStoreNames.contains(xn)||r.createObjectStore(xn,{keyPath:"k"})},o.onsuccess=()=>{let r=o.result;r.onversionchange=()=>{r.close(),Kn=null},e(r)},o.onerror=()=>{Kn=null,t(o.error||new Error("\u6253\u5F00 IndexedDB \u5931\u8D25"))}}),Kn)}async function Vm(e){try{let t=await Sa();return await new Promise((n,o)=>{let i=t.transaction(xn,"readonly").objectStore(xn).get(e);i.onsuccess=()=>n(i.result?i.result.v:void 0),i.onerror=()=>o(i.error)})}catch{return}}async function Kt(e,t){try{let n=await Sa();return await new Promise((o,r)=>{let i=n.transaction(xn,"readwrite");i.objectStore(xn).put({k:e,v:t,updatedAt:Date.now()}),i.oncomplete=()=>o(),i.onerror=()=>r(i.error)}),!0}catch{return!1}}async function _i(e){try{let t=await Sa();return await new Promise((n,o)=>{let r=t.transaction(xn,"readwrite");r.objectStore(xn).delete(e),r.oncomplete=()=>n(),r.onerror=()=>o(r.error)}),!0}catch{return!1}}async function Tn(e,t=!0){let n=await Vm(e),o=null;try{o=te().localStorage.getItem(e)}catch{o=null}if(n!==void 0){if(o!==null)try{te().localStorage.removeItem(e)}catch{}return n}if(o!==null){let r=o;if(t)try{r=JSON.parse(o)}catch{r=void 0}if(r!==void 0){if(await Kt(e,r))try{te().localStorage.removeItem(e)}catch{}return r}}}var ir="2.6.0",xa="tavern_language_config_v1",Pm=["script","style","noscript","iframe","svg","canvas","audio","video",".tl-ignore",".tl-trans-block",".tl-mes-footer",".tl-word",".tl-popover",".tl-sel-bar",".tl-modal-backdrop","#tl-vue-root"],yi={enabled:!0,targetLang:"en",promptInjection:{enabled:!0,level:"B1",promptText:"",depth:0},theme:"tavern",excludeSelectors:["code","pre","kbd","math","summary","button","input","textarea","select"],dictionaryChains:{en:["offline-en","google-dict","free-dict","wiktionary","ai-context"],ja:["google-dict","jotoba","wiktionary","ai-context"],fr:["google-dict","wiktionary","ai-context"]},autoTranslateDict:!0,autoSpeakWord:!1,translator:"google",stApi:{profileId:"",model:""},tts:{engine:"auto",rate:1,enAccent:"us"},ui:{showWordUnderline:!0,autoShowMesButtons:!0,autoTranslateNewMessage:!1}};function No(e,t){if(!t||typeof t!="object")return e;let n=Array.isArray(e)?[...e]:{...e};for(let o of Object.keys(t)){let r=t[o];r&&typeof r=="object"&&!Array.isArray(r)&&e[o]&&typeof e[o]=="object"&&!Array.isArray(e[o])?n[o]=No(e[o],r):r!==void 0&&(n[o]=Array.isArray(r)?[...r]:r)}return n}var Ee=No(yi,{}),Ta=new Set;function Mm(e){if(!e||typeof e!="object")return Ee=No(yi,{}),Ee._migratedGoogleDict=!0,Ee._migratedOfflineEn=!0,!1;Ee=No(yi,e);let t=!1;if(!e._migratedGoogleDict){for(let n of["en","ja","fr"]){let o=Ee.dictionaryChains?.[n];Array.isArray(o)&&!o.includes("google-dict")&&(Ee.dictionaryChains[n]=["google-dict",...o])}Ee._migratedGoogleDict=!0,t=!0}if(!e._migratedOfflineEn){let n=Ee.dictionaryChains?.en;Array.isArray(n)&&!n.includes("offline-en")&&(Ee.dictionaryChains.en=["offline-en",...n]),Ee._migratedOfflineEn=!0,t=!0}return(Ee.translator==="custom-ai"||Ee.translator==="tavern-ai")&&(Ee.translator="st-api",t=!0),t}function gf(){Ta.forEach(e=>{try{e(Ee)}catch(t){console.error("[TavernLanguage] \u914D\u7F6E\u76D1\u542C\u56DE\u8C03\u5F02\u5E38:",t)}})}function vf(){return Ee=No(yi,{}),Ee._migratedGoogleDict=!0,Ee._migratedOfflineEn=!0,Ee}async function Ef(){try{let e=await Tn(xa,!0);e&&typeof e=="object"&&(Mm(e)&&Kt(xa,Ee).catch(()=>{}),gf())}catch(e){console.warn("[TavernLanguage] \u4ECE IndexedDB \u8BFB\u53D6\u914D\u7F6E\u5931\u8D25:",e)}return Ee}function q(){return Ee}function bi(e){return Ee=No(Ee,e),Kt(xa,Ee).catch(t=>{console.warn("[TavernLanguage] \u4FDD\u5B58\u914D\u7F6E\u5230 IndexedDB \u5931\u8D25:",t)}),gf(),Ee}function _f(e){return Ta.add(e),()=>Ta.delete(e)}function sr(e){return Array.isArray(e)?e.map(t=>String(t).trim()).filter(Boolean):String(e||"").split(/[\n,;，；]+/).map(t=>t.trim()).filter(Boolean)}function Ni(e=Ee){let t=sr(e.excludeSelectors);return[...new Set([...Pm,...t])]}var ar=new Map;function wn(e){if(!e||!e.code)throw new Error("[TavernLanguage] registerLanguage \u9700\u8981\u5305\u542B code \u5B57\u6BB5");return ar.set(e.code,e),e}function ot(e){return ar.get(e)||ar.get("en")||[...ar.values()][0]||null}function So(){return[...ar.values()]}var yf="tavern-language-immersive-prompt",Si=null;function lr(e,t){let n=ot(e);return n?n.buildPrompt(t,""):""}function wa(e=q()){let t=String(e.promptInjection?.promptText||"").trim();return t||lr(e.targetLang,e.promptInjection?.level)}function Oa(){if(typeof Si=="function"){try{Si()}catch{}Si=null}let e=ba();if(e&&typeof e.uninjectPrompts=="function")try{e.uninjectPrompts([yf])}catch{}}function Ca(){Oa();let e=q();if(!e.enabled||!e.promptInjection?.enabled)return!1;let t=ba();if(!t||typeof t.injectPrompts!="function")return!1;let n=wa(e);if(!n)return!1;try{let o=t.injectPrompts([{id:yf,role:"system",content:n,position:"in_chat",depth:Number.isFinite(Number(e.promptInjection.depth))?Number(e.promptInjection.depth):0,should_scan:!1}]);return o&&typeof o.uninject=="function"&&(Si=o.uninject),!0}catch(o){return console.warn("[TavernLanguage] injectPrompts \u6CE8\u5165\u5931\u8D25:",o),!1}}function Aa(e,t){if(!e||e.nodeType!==1)return!1;let n=e.tagName?e.tagName.toLowerCase():"";for(let o of t)if(o){if(/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(o)){if(n===o.toLowerCase())return!0;continue}try{if(e.matches(o))return!0}catch{}}return!1}function cr(e,t,n){let o=e.nodeType===1?e:e.parentElement;for(;o&&o!==t;){if(Aa(o,n))return!0;o=o.parentElement}return!1}function Da(e){if(!e||!e.dataset?.tlTokenizedLang&&!e.querySelector("span.tl-word"))return;let t=e.querySelectorAll("span.tl-word");for(let n of t){let o=e.ownerDocument.createTextNode(n.textContent||"");n.replaceWith(o)}e.normalize(),delete e.dataset.tlTokenizedLang,delete e.dataset.tlExcludeHash}function Lm(e,t,n){if(typeof e.caretPositionFromPoint=="function"){let o=e.caretPositionFromPoint(t,n);if(o&&o.offsetNode)return{node:o.offsetNode,offset:o.offset}}if(typeof e.caretRangeFromPoint=="function"){let o=e.caretRangeFromPoint(t,n);if(o&&o.startContainer)return{node:o.startContainer,offset:o.startOffset}}return null}function $m(e,t,n){let o=n.tokenize(e);if(!o||o.length===0)return null;let r=0,i=null;for(let s of o){let a=s.text.length,l=r,c=r+a;if(r=c,s.isWord){if(t>=l&&t<c)return{text:s.text,lookup:s.lookup||s.text,start:l,end:c};t===c&&(i={text:s.text,lookup:s.lookup||s.text,start:l,end:c})}}return i}function Fm(e,t,n){if(!e)return"";let o=e.parentElement,r=o?.closest("p, li, blockquote, div.mes_text, h1, h2, h3, h4, h5, h6")||o;if(!r)return e.nodeValue||"";let i="",s=-1,a=-1,l=r.ownerDocument.createTreeWalker(r,4,{acceptNode(p){return p.parentElement?.closest(".tl-trans-block, .tl-mes-footer")?2:1}}),c;for(;c=l.nextNode();){let p=c.nodeValue||"";c===e&&s===-1&&(s=i.length+Math.max(0,t),a=i.length+Math.min(p.length,n)),i+=p}if(s===-1)return i.trim();let u=/[.!?。！？\n]/,f=s;for(;f>0&&!u.test(i[f-1]);)f--;let d=a;for(;d<i.length&&!u.test(i[d]);)d++;return d<i.length&&/[.!?。！？]/.test(i[d])&&d++,i.slice(f,d).replace(/\s+/g," ").trim()}function Ia(e,t){let n=q();if(!n.enabled)return null;let o=he(),r=o.elementFromPoint(e,t);if(!r)return null;let i=r.closest?.("#chat .mes .mes_text");if(!i)return null;let s=[...Ni(n),"a"];if(cr(r,i,s))return null;let a=Lm(o,e,t);if(!a||a.node.nodeType!==3||!i.contains(a.node)||cr(a.node,i,s))return null;let l=a.node.nodeValue||"";if(!l.trim())return null;let c=n.targetLang||"en",u=ot(c);if(!u)return null;let f=$m(l,a.offset,u);if(!f||!f.lookup.trim())return null;let d=o.createRange();d.setStart(a.node,f.start),d.setEnd(a.node,f.end);let p=d.getBoundingClientRect();if(!p||p.width===0&&p.height===0)return null;let E=14,m=12;return e<p.left-E||e>p.right+E||t<p.top-m||t>p.bottom+m?null:{word:f.text,lookup:f.lookup,lang:c,rect:p,range:d,contextSentence:Fm(a.node,f.start,f.end)}}var xi=new Map,Ct=new Map,Ti="tavern_language_trans_cache_v1",Nf=300,bf=!1,ka=null;function Sf(){bf||(bf=!0,Tn(Ti,!0).then(e=>{if(Array.isArray(e))for(let[t,n]of e)t&&n&&!Ct.has(t)&&Ct.set(t,n)}).catch(()=>{}))}function Um(){ka||(ka=setTimeout(()=>{ka=null;let e=[...Ct.entries()].slice(-Nf);Kt(Ti,e).catch(()=>{})},800))}function Bm(e,t){if(Sf(),Ct.has(e)&&Ct.delete(e),Ct.size>=Nf){let n=Ct.keys().next().value;Ct.delete(n)}Ct.set(e,t),Um()}function On(e){if(!e||!e.id)throw new Error("[TavernLanguage] registerTranslator \u9700\u8981 id \u5B57\u6BB5");return xi.set(e.id,e),e}function wi(){return[...xi.values()]}function xf(){Ct.clear(),_i(Ti).catch(()=>{});try{te().localStorage.removeItem(Ti)}catch{}}async function gt(e,t={}){let n=String(e||"").trim();if(!n)return"";Sf();let o=q(),r=t.from||o.targetLang||"auto",i=t.to||"zh-CN",s=t.providerId||o.translator||"google",a=`${s}|${r}|${i}|${n}`;if(!t.bypassCache&&Ct.has(a))return Ct.get(a);let l=[s,"google","mymemory"].filter((f,d,p)=>p.indexOf(f)===d&&xi.has(f)),c=null,u=!1;for(let f of l){let d=xi.get(f);try{let p=await d.translate(n,{from:r,to:i,context:t.context||"",config:o});if(p&&p.trim())return Bm(a,p.trim()),p.trim()}catch(p){c=p,String(p?.message||"").includes("429")&&(u=!0),console.warn(`[TavernLanguage] \u7FFB\u8BD1\u6E90 ${f} \u5931\u8D25\uFF0C\u5C1D\u8BD5\u4E0B\u4E00\u4E2A:`,p?.message||p)}}throw u?new Error("\u514D\u8D39\u7FFB\u8BD1\u9650\u6D41\uFF08429\uFF09\uFF0C\u53EF\u7A0D\u540E\u91CD\u8BD5\u6216\u5207\u6362\u4E3A\u300C\u9152\u9986 API\u300D/\u300C\u81EA\u5B9A\u4E49 AI\u300D"):c||new Error("\u6240\u6709\u7FFB\u8BD1\u6E90\u5747\u4E0D\u53EF\u7528")}var vt=null,Xt=0;function xo(){if(Xt++,vt){try{vt.onended=null,vt.onerror=null,vt.pause(),vt.currentTime=0}catch{}vt=null}let e=te();if(e.speechSynthesis)try{e.speechSynthesis.cancel()}catch{}}function Oi(e,t=1){let n=te().Audio||Audio,o=new n(e);return o.preload="auto",o.playbackRate=Math.max(.5,Math.min(2,t||1)),o}function Ra(e,t){return new Promise((n,o)=>{if(t!==Xt){n(!1);return}vt=e,e.onended=()=>{vt===e&&(vt=null),n(!0)},e.onerror=i=>{vt===e&&(vt=null),o(i||new Error("\u97F3\u9891\u64AD\u653E\u5931\u8D25"))};let r=e.play();r&&typeof r.catch=="function"&&r.catch(i=>{vt===e&&(vt=null),o(i)})})}function Va(e,t,n="us"){let o=encodeURIComponent(e);if(t==="en")return`https://dict.youdao.com/dictvoice?audio=${o}&type=${n==="uk"?1:2}`;let i={ja:"jap",fr:"fr",ko:"ko",de:"de",es:"es"}[t]||t;return`https://dict.youdao.com/dictvoice?audio=${o}&le=${encodeURIComponent(i)}`}function Hm(e,t=140){let n=String(e||"").replace(/\s+/g," ").trim();if(!n)return[];if(n.length<=t)return[n];let o=n.split(/(?<=[.!?。！？\n])\s*/).map(i=>i.trim()).filter(Boolean),r=[];for(let i of o){if(i.length<=t){r.length>0&&r[r.length-1].length+1+i.length<=t?r[r.length-1]+=" "+i:r.push(i);continue}let s=i.split(/(?<=[,;，；：—])\s*/).map(l=>l.trim()).filter(Boolean),a="";for(let l of s)if(l.length>t){a&&(r.push(a),a="");let c=l;for(;c.length>t;){let u=c.lastIndexOf(" ",t);u<Math.floor(t*.5)&&(u=t),r.push(c.slice(0,u).trim()),c=c.slice(u).trim()}c&&(a=c)}else a?a.length+1+l.length<=t?a+=" "+l:(r.push(a),a=l):a=l;a&&r.push(a)}return r.filter(Boolean)}function jm(e,t){if(!Array.isArray(e)||e.length===0)return null;let n=t.toLowerCase(),o=n.split("-")[0],r=e.filter(s=>s.lang&&s.lang.toLowerCase().startsWith(o));if(r.length===0)return null;let i=/(natural|neural|google|online|enhanced|premium|wavenet|siri)/i;return r.sort((s,a)=>{let l=s.lang.toLowerCase()===n?2:0,c=a.lang.toLowerCase()===n?2:0,u=i.test(s.name||"")?4:0,f=i.test(a.name||"")?4:0;return c+f-(l+u)}),r[0]}function Ci(e,t,n=1,o=Xt){return new Promise((r,i)=>{if(o!==Xt){r(!1);return}let s=te(),a=s.speechSynthesis,l=s.SpeechSynthesisUtterance||window.SpeechSynthesisUtterance;if(!a||!l){i(new Error("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 Web Speech"));return}try{a.cancel()}catch{}let u=ot(t)?.bcp47||t||"en-US",f=new l(e);f.lang=u,f.rate=Math.max(.5,Math.min(2,n||1));let d=a.getVoices?a.getVoices():[],p=jm(d,u);p&&(f.voice=p),f.onend=()=>r(!0),f.onerror=E=>i(E),a.speak(f)})}async function Wm(e,t,n,o,r){if(e.length===0)return;let i=Oi(Va(e[0],t,n),o);for(let s=0;s<e.length;s++){if(r!==Xt)return;let a=i;i=s+1<e.length?Oi(Va(e[s+1],t,n),o):null;try{await Ra(a,r)}catch{if(r!==Xt)return;try{await Ci(e[s],t,o,r)}catch{}}}}async function Xn(e,t={}){let n=String(e||"").trim();if(!n)return;xo();let o=Xt,r=q(),i=t.lang||r.targetLang||"en",s=t.rate??r.tts?.rate??1;if((r.tts?.engine||"auto")==="webspeech")return Ci(n,i,s,o);if(t.audioUrl)try{await Ra(Oi(t.audioUrl,s),o);return}catch{if(o!==Xt)return}try{let l=Va(n,i,r.tts?.enAccent||"us");await Ra(Oi(l,s),o);return}catch{if(o!==Xt)return}return Ci(n,i,s,o)}async function on(e,t={}){let n=String(e||"").replace(/\s+/g," ").trim();if(!n)return;xo();let o=Xt,r=q(),i=t.lang||r.targetLang||"en",s=t.rate??r.tts?.rate??1;if((r.tts?.engine||"auto")==="webspeech")return Ci(n,i,s,o);let l=Hm(n,140);await Wm(l,i,r.tts?.enAccent||"us",s,o)}var fr=null;function Tf(e){return Ni(e).filter(t=>t!==".tl-word")}function Ai(e,t,n){let o="",r=e.ownerDocument.createTreeWalker(e,4,{acceptNode(s){return s.parentElement?.closest(".tl-trans-block, .tl-mes-footer")||cr(s,t,n)?2:1}}),i;for(;i=r.nextNode();)o+=i.nodeValue||"";return o.replace(/\s+/g," ").trim()}function Km(e,t){let n=[...e.querySelectorAll("p, li, blockquote")].filter(r=>r.closest(".tl-mes-footer, .tl-trans-block")||Aa(r,t)||cr(r,e,t)||r.parentElement?.closest("p, li, blockquote")?!1:Ai(r,e,t).length>0);return n.length>0?n:Ai(e,e,t)?[e]:[]}async function wf(e,t){let n=e.querySelector(".mes_text");if(!n)return;let o=[...n.querySelectorAll(".tl-trans-block")];if(o.length>0){let E=o[0].classList.contains("tl-hidden");o.forEach(m=>m.classList.toggle("tl-hidden",!E)),t.classList.toggle("tl-active",E);return}let r=q(),i=Tf(r),s=Km(n,i);if(s.length===0)return;t.classList.add("tl-active"),t.innerHTML='<i class="fa-solid fa-spinner fa-spin"></i>';let a=n.ownerDocument,l=r.targetLang||"en",c=n.querySelector(".tl-mes-footer"),u=s.map(E=>{let m=Ai(E,n,i),S=a.createElement("div");return S.className="tl-trans-block tl-trans-loading tl-ignore",S.textContent="\u7FFB\u8BD1\u4E2D...",E===n?c?c.insertAdjacentElement("beforebegin",S):n.appendChild(S):E.insertAdjacentElement("afterend",S),{text:m,transDiv:S}}),f=[],d=[],p=0;for(let E of u){let m=E.text.replace(/\r?\n+/g," ");d.length>0&&p+m.length+1>1500&&(f.push(d),d=[],p=0),d.push({...E,lineText:m}),p+=m.length+1}d.length>0&&f.push(d);for(let E of f){if(E.length===1){try{let m=await gt(E[0].lineText,{from:l,to:"zh-CN"});E[0].transDiv.classList.remove("tl-trans-loading"),E[0].transDiv.textContent=m}catch(m){E[0].transDiv.classList.remove("tl-trans-loading"),E[0].transDiv.textContent=`\u7FFB\u8BD1\u5931\u8D25\uFF1A${m?.message||"\u8BF7\u91CD\u8BD5"}`}continue}try{let m=E.map(b=>b.lineText).join(`
`),T=(await gt(m,{from:l,to:"zh-CN"})).split(/\r?\n/).map(b=>b.trim()).filter(Boolean);if(T.length===E.length){E.forEach((b,v)=>{b.transDiv.classList.remove("tl-trans-loading"),b.transDiv.textContent=T[v]});continue}}catch(m){if(String(m?.message||"").includes("429")){E.forEach(S=>{S.transDiv.classList.remove("tl-trans-loading"),S.transDiv.textContent=`\u7FFB\u8BD1\u5931\u8D25\uFF1A${m.message}`});continue}}for(let m of E)try{let S=await gt(m.lineText,{from:l,to:"zh-CN"});m.transDiv.classList.remove("tl-trans-loading"),m.transDiv.textContent=S}catch(S){m.transDiv.classList.remove("tl-trans-loading"),m.transDiv.textContent=`\u7FFB\u8BD1\u5931\u8D25\uFF1A${S?.message||"\u8BF7\u91CD\u8BD5"}`}}t.innerHTML='<i class="fa-solid fa-language"></i>'}function ur(e,t){e.classList.toggle("tl-active",t),e.innerHTML=t?'<i class="fa-solid fa-stop"></i>':'<i class="fa-solid fa-volume-high"></i>'}async function Xm(e,t){if(fr===e){xo(),fr=null,ur(t,!1);return}let n=e.querySelector(".mes_text");if(!n)return;let o=q(),r=Tf(o),i=Ai(n,n,r);if(i){e.ownerDocument.querySelectorAll('.tl-footer-icon[data-tl-mes-action="speak"].tl-active').forEach(s=>ur(s,!1)),fr=e,ur(t,!0);try{await on(i,{lang:o.targetLang||"en"})}catch{}finally{fr===e&&(fr=null),ur(t,!1)}}}function Pa(e){e?.querySelectorAll(".tl-mes-btn").forEach(a=>a.remove());let t=q();if(!t.enabled||t.ui?.autoShowMesButtons===!1){e?.querySelector(".tl-mes-footer")?.remove();return}let n=e?.querySelector(".mes_text");if(!n||n.querySelector(".tl-mes-footer")||!n.textContent||!n.textContent.trim())return;let o=e.ownerDocument,r=o.createElement("div");r.className="tl-mes-footer tl-ignore";let i=o.createElement("button");i.type="button",i.className="tl-footer-icon",i.dataset.tlMesAction="translate",i.title="\u53CC\u8BED\u5BF9\u7167",i.innerHTML='<i class="fa-solid fa-language"></i>',i.addEventListener("click",a=>{a.stopPropagation(),wf(e,i)});let s=o.createElement("button");s.type="button",s.className="tl-footer-icon",s.dataset.tlMesAction="speak",s.title="\u6717\u8BFB",ur(s,!1),s.addEventListener("click",a=>{a.stopPropagation(),Xm(e,s)}),r.appendChild(i),r.appendChild(s),n.appendChild(r)}async function Of(e){if(!e)return;let t=e.querySelector(".mes_text");if(!t||t.querySelector(".tl-trans-block")||e.dataset.tlAutoTranslating==="1")return;Pa(e);let n=e.querySelector('.tl-footer-icon[data-tl-mes-action="translate"]');e.dataset.tlAutoTranslating="1";try{await wf(e,n||{classList:{add(){},toggle(){}},innerHTML:""})}finally{delete e.dataset.tlAutoTranslating}}var pr=null,zn=null,sn=!1,Ma=[];function zm(){return[...he().querySelectorAll("#chat .mes")]}function Cf(e){if(!e)return;let t=e.querySelector(".mes_text");t&&(Da(t),Pa(e))}function La(e={}){let t=zm();for(let n of t)Cf(n,e)}function $a(){let e=he();e.querySelectorAll("#chat .mes .mes_text").forEach(t=>Da(t)),e.querySelectorAll("#chat .mes .tl-trans-block").forEach(t=>t.remove()),e.querySelectorAll("#chat .mes .tl-mes-btn").forEach(t=>t.remove()),e.querySelectorAll("#chat .mes .tl-mes-footer").forEach(t=>t.remove())}function Gm(){let e=q();if(!e.enabled||!e.ui?.autoTranslateNewMessage)return;let n=[...he().querySelectorAll("#chat .mes")].filter(r=>r.getAttribute("is_user")!=="true"),o=n[n.length-1];o&&(Cf(o),Of(o).catch(()=>{}))}function rn(e=280,t=!1){zn&&clearTimeout(zn),zn=setTimeout(()=>{zn=null,!sn&&q().enabled&&(La(),t&&Gm())},e)}function Cn(e,t){let{eventOn:n,eventRemoveListener:o}=Na();if(!(!n||!e))try{let r=n(e,t);Ma.push(()=>{try{r&&typeof r.stop=="function"?r.stop():typeof o=="function"&&o(e,t)}catch{}})}catch{}}function Af(){Fa();let t=he().getElementById("chat");t&&(pr=new MutationObserver(r=>{if(sn||!q().enabled)return;r.some(s=>{let a=s.target;return!(a?.nodeType===1&&(a.classList?.contains("tl-word")||a.classList?.contains("tl-trans-block")||a.classList?.contains("tl-mes-btn")||a.classList?.contains("tl-mes-footer")||a.closest?.(".tl-popover, .tl-sel-bar, .tl-modal-backdrop, .tl-mes-footer, #tl-vue-root")))})&&rn(320)}),pr.observe(t,{childList:!0,subtree:!0}));let{tavern_events:n,iframe_events:o}=Na();n&&(Cn(n.GENERATION_STARTED,()=>{sn=!0}),Cn(n.GENERATION_STOPPED,()=>{sn=!1,rn(200)}),Cn(n.GENERATION_ENDED,()=>{sn=!1,rn(220,!0)}),Cn(n.MESSAGE_RECEIVED,()=>{sn=!1,rn(240,!0)}),Cn(n.MESSAGE_UPDATED,()=>{rn(200)}),Cn(n.MESSAGE_SWIPED,()=>{rn(260,!0)}),Cn(n.CHAT_CHANGED,()=>{sn=!1,rn(350)})),o&&Cn(o.STREAM_TOKEN_RECEIVED_FULLY,()=>{sn=!1,rn(260,!0)}),rn(150)}function Fa(){for(zn&&(clearTimeout(zn),zn=null),pr&&(pr.disconnect(),pr=null);Ma.length>0;)Ma.pop()();sn=!1}var Df=18,qm=600,Jm=120,Ua=0,Ba=0,Di=0,dr=!1,hr=!1,Ha=!1,If=0,Ii=!1,ki=null,Ri=null,To=null,Vi=null,wo=null;function kf(){if(Ii)return;let e=he(),t=te();ki=n=>{n.button&&n.button!==0||(dr=!0,Ua=n.clientX,Ba=n.clientY,Di=Date.now(),hr=!1,Ha=!1)},Ri=n=>{if(!dr||hr)return;let o=n.clientX-Ua,r=n.clientY-Ba;Math.hypot(o,r)>Df&&(hr=!0)},To=()=>{dr=!1},Vi=n=>{n.touches&&n.touches.length>1&&(Ha=!0)},wo=()=>{If=Date.now(),dr&&(hr=!0)},e.addEventListener("pointerdown",ki,{passive:!0,capture:!0}),e.addEventListener("pointermove",Ri,{passive:!0,capture:!0}),e.addEventListener("pointerup",To,{passive:!0,capture:!0}),e.addEventListener("pointercancel",To,{passive:!0,capture:!0}),e.addEventListener("touchstart",Vi,{passive:!0,capture:!0}),t.addEventListener("scroll",wo,{passive:!0,capture:!0}),e.addEventListener("scroll",wo,{passive:!0,capture:!0}),Ii=!0}function Rf(){if(!Ii)return;let e=he(),t=te();ki&&e.removeEventListener("pointerdown",ki,!0),Ri&&e.removeEventListener("pointermove",Ri,!0),To&&(e.removeEventListener("pointerup",To,!0),e.removeEventListener("pointercancel",To,!0)),Vi&&e.removeEventListener("touchstart",Vi,!0),wo&&(t.removeEventListener("scroll",wo,!0),e.removeEventListener("scroll",wo,!0)),dr=!1,Ii=!1}function Vf(e){let t=Date.now();if(Ha||hr||t-If<Jm||Di>0&&t-Di>qm)return!1;if(e&&typeof e.clientX=="number"&&Di>0){let o=e.clientX-Ua,r=e.clientY-Ba;if(Math.hypot(o,r)>Df)return!1}let n=te().getSelection();return!(n&&n.toString().trim().length>0)}var ja="tl-injected-styles",Ym=`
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
`;function Wa(e=q()){let t=he().documentElement;t&&(t.setAttribute("data-tl-theme",e.theme||"tavern"),t.setAttribute("data-tl-underline",e.ui?.showWordUnderline===!1?"0":"1"))}function Pf(){let e=he(),t=e.getElementById(ja);t||(t=e.createElement("style"),t.id=ja,e.head.appendChild(t)),t.textContent=Ym,Wa()}function Mf(){let e=he(),t=e.getElementById(ja);t&&t.remove(),e.documentElement.removeAttribute("data-tl-theme"),e.documentElement.removeAttribute("data-tl-underline")}var cc={};Im(cc,{BaseTransition:()=>Vl,BaseTransitionPropsValidators:()=>ws,Comment:()=>Te,DeprecationTypes:()=>WE,EffectScope:()=>Zn,ErrorCodes:()=>$g,ErrorTypeStrings:()=>LE,Fragment:()=>Ve,KeepAlive:()=>xv,ReactiveEffect:()=>fn,Static:()=>hn,Suspense:()=>EE,Teleport:()=>tv,Text:()=>Pn,TrackOpTypes:()=>Ou,Transition:()=>GE,TransitionGroup:()=>b_,TriggerOpTypes:()=>Cu,VueElement:()=>$s,assertNumber:()=>Lg,callWithAsyncErrorHandling:()=>Nt,callWithErrorHandling:()=>co,camelize:()=>ce,capitalize:()=>Dt,cloneVNode:()=>en,compatUtils:()=>jE,computed:()=>Pe,createApp:()=>qr,createBlock:()=>gs,createCommentVNode:()=>xp,createElementBlock:()=>xE,createElementVNode:()=>zl,createHydrationRenderer:()=>Kl,createPropsRestProxy:()=>Zv,createRenderer:()=>Wl,createSSRApp:()=>Od,createSlots:()=>$v,createStaticVNode:()=>CE,createTextVNode:()=>Gl,createVNode:()=>be,customRef:()=>Qi,defineAsyncComponent:()=>Nv,defineComponent:()=>at,defineCustomElement:()=>md,defineEmits:()=>jv,defineExpose:()=>Wv,defineModel:()=>zv,defineOptions:()=>Kv,defineProps:()=>Hv,defineSSRCustomElement:()=>m_,defineSlots:()=>Xv,devtools:()=>$E,effect:()=>cu,effectScope:()=>ou,getCurrentInstance:()=>qe,getCurrentScope:()=>pl,getCurrentWatcher:()=>Au,getTransitionRawChildren:()=>Ur,guardReactiveProps:()=>Sp,h:()=>Jl,handleError:()=>fo,hasInjectionContext:()=>qg,hydrate:()=>L_,hydrateOnIdle:()=>gv,hydrateOnInteraction:()=>yv,hydrateOnMediaQuery:()=>_v,hydrateOnVisible:()=>Ev,initCustomFormatter:()=>Pp,initDirectivesForSSR:()=>$_,inject:()=>qu,isMemoSame:()=>Mp,isProxy:()=>eo,isReactive:()=>Et,isReadonly:()=>tt,isRef:()=>xe,isRuntimeOnly:()=>Dp,isShallow:()=>Ue,isVNode:()=>gn,markRaw:()=>Ji,mergeDefaults:()=>Yv,mergeModels:()=>Qv,mergeProps:()=>Tp,nextTick:()=>Fr,nodeOps:()=>sd,normalizeClass:()=>Yn,normalizeProps:()=>Gf,normalizeStyle:()=>Jn,onActivated:()=>Tv,onBeforeMount:()=>Cv,onBeforeUnmount:()=>Ll,onBeforeUpdate:()=>Ml,onDeactivated:()=>wv,onErrorCaptured:()=>kv,onMounted:()=>Hr,onRenderTracked:()=>Iv,onRenderTriggered:()=>Dv,onScopeDispose:()=>ko,onServerPrefetch:()=>Av,onUnmounted:()=>jr,onUpdated:()=>Os,onWatcherCleanup:()=>gl,openBlock:()=>Mr,patchProp:()=>hd,popScopeId:()=>Kg,provide:()=>Gg,proxyRefs:()=>wr,pushScopeId:()=>Wg,queuePostFlushCb:()=>Zt,reactive:()=>Bt,readonly:()=>xr,ref:()=>yt,registerRuntimeCompiler:()=>ql,render:()=>wd,renderList:()=>Lv,renderSlot:()=>Fv,resolveComponent:()=>Vv,resolveDirective:()=>Mv,resolveDynamicComponent:()=>Pv,resolveFilter:()=>HE,resolveTransitionHooks:()=>so,setBlockTracking:()=>Lr,setDevtoolsHook:()=>FE,setTransitionHooks:()=>Pt,shallowReactive:()=>Gi,shallowReadonly:()=>_u,shallowRef:()=>Yi,ssrContextKey:()=>Ju,ssrUtils:()=>BE,stop:()=>fu,toDisplayString:()=>Qa,toHandlerKey:()=>ln,toHandlers:()=>Uv,toRaw:()=>Q,toRef:()=>xu,toRefs:()=>Su,toValue:()=>Nu,transformVNodeArgs:()=>wE,triggerRef:()=>bu,unref:()=>to,useAttrs:()=>Jv,useCssModule:()=>E_,useCssVars:()=>ZE,useHost:()=>gd,useId:()=>ov,useModel:()=>oE,useSSRContext:()=>Yu,useShadowRoot:()=>v_,useSlots:()=>qv,useTemplateRef:()=>rv,useTransitionState:()=>Ts,vModelCheckbox:()=>ac,vModelDynamic:()=>bd,vModelRadio:()=>lc,vModelSelect:()=>_d,vModelText:()=>Us,vShow:()=>ud,version:()=>Lp,warn:()=>ks,watch:()=>Uo,watchEffect:()=>Jg,watchPostEffect:()=>Yg,watchSyncEffect:()=>Qu,withAsyncContext:()=>eE,withCtx:()=>Rl,withDefaults:()=>Gv,withDirectives:()=>zg,withKeys:()=>M_,withMemo:()=>ME,withModifiers:()=>V_,withScopeId:()=>Xg});function He(e){let t=Object.create(null);for(let n of e.split(","))t[n]=1;return n=>n in t}var ee={},An=[],Ie=()=>{},Dn=()=>!1,zt=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Oo=e=>e.startsWith("onUpdate:"),J=Object.assign,mr=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},Qm=Object.prototype.hasOwnProperty,le=(e,t)=>Qm.call(e,t),H=Array.isArray,an=e=>Gn(e)==="[object Map]",At=e=>Gn(e)==="[object Set]",Lf=e=>Gn(e)==="[object Date]",jf=e=>Gn(e)==="[object RegExp]",Z=e=>typeof e=="function",z=e=>typeof e=="string",De=e=>typeof e=="symbol",se=e=>e!==null&&typeof e=="object",Pi=e=>(se(e)||Z(e))&&Z(e.then)&&Z(e.catch),Wf=Object.prototype.toString,Gn=e=>Wf.call(e),Xa=e=>Gn(e).slice(8,-1),Co=e=>Gn(e)==="[object Object]",gr=e=>z(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Ft=He(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),za=He("bind,cloak,else-if,else,for,html,if,model,on,once,pre,show,slot,text,memo"),Zm=1e4,Mi=e=>{let t=Object.create(null),n=0;return(o=>{let r=t[o];return r!==void 0?r:(++n>Zm&&(t=Object.create(null),n=1),t[o]=e(o))})},eg=/-\w/g,ce=Mi(e=>e.replace(eg,t=>t.slice(1).toUpperCase())),tg=/\B([A-Z])/g,ze=Mi(e=>e.replace(tg,"-$1").toLowerCase()),Dt=Mi(e=>e.charAt(0).toUpperCase()+e.slice(1)),ln=Mi(e=>e?`on${Dt(e)}`:""),ke=(e,t)=>!Object.is(e,t),In=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},Li=(e,t,n,o=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:o,value:n})},qn=e=>{let t=parseFloat(e);return isNaN(t)?e:t},Ao=e=>{let t=z(e)?Number(e):NaN;return isNaN(t)?e:t},$f,vr=()=>$f||($f=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Kf(e,t){return e+JSON.stringify(t,(n,o)=>typeof o=="function"?o.toString():o)}var ng="Infinity,undefined,NaN,isFinite,isNaN,parseFloat,parseInt,decodeURI,decodeURIComponent,encodeURI,encodeURIComponent,Math,Number,Date,Array,Object,Boolean,String,RegExp,Map,Set,JSON,Intl,BigInt,console,Error,Symbol",Xf=He(ng);var Ff=2;function zf(e,t=0,n=e.length){if(t=Math.max(0,Math.min(t,e.length)),n=Math.max(0,Math.min(n,e.length)),t>n)return"";let o=e.split(/(\r?\n)/),r=o.filter((a,l)=>l%2===1);o=o.filter((a,l)=>l%2===0);let i=0,s=[];for(let a=0;a<o.length;a++)if(i+=o[a].length+(r[a]&&r[a].length||0),i>=t){for(let l=a-Ff;l<=a+Ff||n>i;l++){if(l<0||l>=o.length)continue;let c=l+1;s.push(`${c}${" ".repeat(Math.max(3-String(c).length,0))}|  ${o[l]}`);let u=o[l].length,f=r[l]&&r[l].length||0;if(l===a){let d=t-(i-(u+f)),p=Math.max(1,n>i?u-d:n-t);s.push("   |  "+" ".repeat(d)+"^".repeat(p))}else if(l>a){if(n>i){let d=Math.max(Math.min(n-i,u),1);s.push("   |  "+"^".repeat(d))}i+=u+f}}break}return s.join(`
`)}function Jn(e){if(H(e)){let t={};for(let n=0;n<e.length;n++){let o=e[n],r=z(o)?Ga(o):Jn(o);if(r)for(let i in r)t[i]=r[i]}return t}else if(z(e)||se(e))return e}var og=/;(?![^(]*\))/g,rg=/:([^]+)/,ig=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Ga(e){let t={};return e.replace(ig,n=>n.startsWith("/*")?"":n).split(og).forEach(n=>{if(n){let o=n.split(rg);o.length>1&&(t[o[0].trim()]=o[1].trim())}}),t}function Yn(e){let t="";if(z(e))t=e;else if(H(e))for(let n=0;n<e.length;n++){let o=Yn(e[n]);o&&(t+=o+" ")}else if(se(e))for(let n in e)e[n]&&(t+=n+" ");return t.trim()}function Gf(e){if(!e)return null;let{class:t,style:n}=e;return t&&!z(t)&&(e.class=Yn(t)),n&&(e.style=Jn(n)),e}var sg="html,body,base,head,link,meta,style,title,address,article,aside,footer,header,hgroup,h1,h2,h3,h4,h5,h6,nav,section,div,dd,dl,dt,figcaption,figure,picture,hr,img,li,main,ol,p,pre,ul,a,b,abbr,bdi,bdo,br,cite,code,data,dfn,em,i,kbd,mark,q,rp,rt,ruby,s,samp,small,span,strong,sub,sup,time,u,var,wbr,area,audio,map,track,video,embed,object,param,source,canvas,script,noscript,del,ins,caption,col,colgroup,table,thead,tbody,td,th,tr,button,datalist,fieldset,form,input,label,legend,meter,optgroup,option,output,progress,select,textarea,details,dialog,menu,summary,template,blockquote,iframe,tfoot",ag="svg,animate,animateMotion,animateTransform,circle,clipPath,color-profile,defs,desc,discard,ellipse,feBlend,feColorMatrix,feComponentTransfer,feComposite,feConvolveMatrix,feDiffuseLighting,feDisplacementMap,feDistantLight,feDropShadow,feFlood,feFuncA,feFuncB,feFuncG,feFuncR,feGaussianBlur,feImage,feMerge,feMergeNode,feMorphology,feOffset,fePointLight,feSpecularLighting,feSpotLight,feTile,feTurbulence,filter,foreignObject,g,hatch,hatchpath,image,line,linearGradient,marker,mask,mesh,meshgradient,meshpatch,meshrow,metadata,mpath,path,pattern,polygon,polyline,radialGradient,rect,set,solidcolor,stop,switch,symbol,text,textPath,title,tspan,unknown,use,view",lg="annotation,annotation-xml,maction,maligngroup,malignmark,math,menclose,merror,mfenced,mfrac,mfraction,mglyph,mi,mlabeledtr,mlongdiv,mmultiscripts,mn,mo,mover,mpadded,mphantom,mprescripts,mroot,mrow,ms,mscarries,mscarry,msgroup,msline,mspace,msqrt,msrow,mstack,mstyle,msub,msubsup,msup,mtable,mtd,mtext,mtr,munder,munderover,none,semantics",cg="area,base,br,col,embed,hr,img,input,link,meta,param,source,track,wbr",qa=He(sg),Ja=He(ag),Ya=He(lg),qf=He(cg),Jf="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",Yf=He(Jf),fg=He(Jf+",async,autofocus,autoplay,controls,default,defer,disabled,inert,loop,open,required,reversed,scoped,seamless,checked,muted,multiple,selected");function $i(e){return!!e||e===""}function ug(e,t,n){if(e.length!==t.length)return!1;let o=!0;for(let r=0;o&&r<e.length;r++)o=rt(e[r],t[r],n);return o}function Uf(e,t,n){if(e.size!==t.size)return!1;let o=Array.from(t),r=new Uint8Array(o.length);for(let i of e){let s=-1;for(let a=0;a<o.length;a++)if(!r[a]&&rt(i,o[a],n)){s=a;break}if(s<0)return!1;r[s]=1}return!0}function pg(e,t,n){let o=an(e),r=an(t);if(o||r||(o=At(e),r=At(t),o||r))return o&&r?Uf(e,t,n):!1;let i=Object.keys(e).length,s=Object.keys(t).length;if(i!==s)return!1;for(let a in e){let l=le(e,a),c=le(t,a);if(l&&!c||!l&&c||!rt(e[a],t[a],n))return!1}return Hf(e)===Hf(t)}function Bf(e,t,n,o){n||(n=[new Map,new Map]);let[r,i]=n;if(r.has(e)||i.has(t))return r.get(e)===t&&i.get(t)===e;r.set(e,t),i.set(t,e);let s=o(e,t,n);return r.delete(e),i.delete(t),s}function rt(e,t,n){if(e===t)return!0;let o=Lf(e),r=Lf(t);return o||r?o&&r?e.getTime()===t.getTime():!1:(o=De(e),r=De(t),o||r?e===t:(o=H(e),r=H(t),o||r?o&&r?Bf(e,t,n,ug):!1:(o=se(e),r=se(t),o||r?!o||!r?!1:Bf(e,t,n,pg):String(e)===String(t))))}function Er(e,t){return e.findIndex(n=>rt(n,t))}function Hf(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!="function"&&typeof e.valueOf!="function"?Gn(e):String(e)}var Qf=e=>!!(e&&e.__v_isRef===!0),Qa=e=>z(e)?e:e==null?"":H(e)||se(e)&&(e.toString===Wf||!Z(e.toString))?Qf(e)?Qa(e.value):JSON.stringify(e,Zf,2):String(e),Zf=(e,t)=>Qf(t)?Zf(e,t.value):an(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[o,r],i)=>(n[Ka(o,i)+" =>"]=r,n),{})}:At(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>Ka(n))}:De(t)?Ka(t):se(t)&&!H(t)&&!Co(t)?String(t):t,Ka=(e,t="")=>{var n;return De(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};function Za(e){return e==null?"initial":typeof e=="string"?e===""?" ":e:(typeof e!="number"||Number.isFinite(e),String(e))}function dg(e,...t){console.warn(`[Vue warn] ${e}`,...t)}var Re,Zn=class{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&Re&&(Re.active?(this.parent=Re,this.index=(Re.scopes||(Re.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes){let o=this.scopes.slice();for(t=0,n=o.length;t<n;t++)o[t].pause()}for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes){let r=this.scopes.slice();for(t=0,n=r.length;t<n;t++)r[t].resume()}let o=this.effects.slice();for(t=0,n=o.length;t<n;t++)o[t].resume()}}run(t){if(this._active){let n=Re;try{return Re=this,t()}finally{Re=n}}}on(){++this._on===1&&(this.prevScope=Re,Re=this)}off(){if(this._on>0&&--this._on===0){if(Re===this)Re=this.prevScope;else{let t=Re;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let n,o;for(n=0,o=this.effects.length;n<o;n++)this.effects[n].stop();for(this.effects.length=0,n=0,o=this.cleanups.length;n<o;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){let r=this.scopes.slice();for(n=0,o=r.length;n<o;n++)r[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){let r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0}}};function ou(e){return new Zn(e)}function pl(){return Re}function ko(e,t=!1){Re&&(Re.active?Re.cleanups.push(e):e())}var _e;var el=new WeakSet,fn=class{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Re&&(Re.active?Re.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,el.has(this)&&(el.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||iu(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,eu(this),su(this);let t=_e,n=Ut;_e=this,Ut=!0;try{return this.fn()}finally{au(this),_e=t,Ut=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)ml(t);this.deps=this.depsTail=void 0,eu(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?el.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){ol(this)&&this.run()}get dirty(){return ol(this)}},ru=0,yr,br;function iu(e,t=!1){if(e.flags|=8,t){e.next=br,br=e;return}e.next=yr,yr=e}function dl(){ru++}function hl(){if(--ru>0)return;if(br){let t=br;for(br=void 0;t;){let n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;yr;){let t=yr;for(yr=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(o){e||(e=o)}t=n}}if(e)throw e}function su(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function au(e){let t,n=e.depsTail,o=n;for(;o;){let r=o.prevDep;o.version===-1?(o===n&&(n=r),ml(o),hg(o)):t=o,o.dep.activeLink=o.prevActiveLink,o.prevActiveLink=void 0,o=r}e.deps=t,e.depsTail=n}function ol(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(lu(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function lu(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Nr)||(e.globalVersion=Nr,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!ol(e))))return;e.flags|=2;let t=e.dep,n=_e,o=Ut;_e=e,Ut=!0;try{su(e);let r=e.fn(e._value);(t.version===0||ke(r,e._value))&&(e.flags|=128,e._value=r,t.version++)}catch(r){throw t.version++,r}finally{_e=n,Ut=o,au(e),e.flags&=-3}}function ml(e,t=!1){let{dep:n,prevSub:o,nextSub:r}=e;if(o&&(o.nextSub=r,e.prevSub=void 0),r&&(r.prevSub=o,e.nextSub=void 0),n.subs===e&&(n.subs=o,!o&&n.computed)){n.computed.flags&=-5;for(let i=n.computed.deps;i;i=i.nextDep)ml(i,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function hg(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}function cu(e,t){e.effect instanceof fn&&(e=e.effect.fn);let n=new fn(e);t&&J(n,t);try{n.run()}catch(r){throw n.stop(),r}let o=n.run.bind(n);return o.effect=n,o}function fu(e){e.effect.stop()}var Ut=!0,uu=[];function It(){uu.push(Ut),Ut=!1}function kt(){let e=uu.pop();Ut=e===void 0?!0:e}function eu(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let n=_e;_e=void 0;try{t()}finally{_e=n}}}var Nr=0,rl=class{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},Io=class{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!_e||!Ut||_e===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==_e)n=this.activeLink=new rl(_e,this),_e.deps?(n.prevDep=_e.depsTail,_e.depsTail.nextDep=n,_e.depsTail=n):_e.deps=_e.depsTail=n,pu(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){let o=n.nextDep;o.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=o),n.prevDep=_e.depsTail,n.nextDep=void 0,_e.depsTail.nextDep=n,_e.depsTail=n,_e.deps===n&&(_e.deps=o)}return n}trigger(t){this.version++,Nr++,this.notify(t)}notify(t){dl();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{hl()}}};function pu(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let o=t.deps;o;o=o.nextDep)pu(o)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}var Hi=new WeakMap,Qn=Symbol(""),il=Symbol(""),Sr=Symbol("");function je(e,t,n){if(Ut&&_e){let o=Hi.get(e);o||Hi.set(e,o=new Map);let r=o.get(n);r||(o.set(n,r=new Io),r.map=o,r.key=n),r.track()}}function qt(e,t,n,o,r,i){let s=Hi.get(e);if(!s){Nr++;return}let a=l=>{l&&l.trigger()};if(dl(),t==="clear")s.forEach(a);else{let l=H(e),c=l&&gr(n);if(l&&n==="length"){let u=Number(o);s.forEach((f,d)=>{(d==="length"||d===Sr||!De(d)&&d>=u)&&a(f)})}else switch((n!==void 0||s.has(void 0))&&a(s.get(n)),c&&a(s.get(Sr)),t){case"add":l?c&&a(s.get("length")):(a(s.get(Qn)),an(e)&&a(s.get(il)));break;case"delete":l||(a(s.get(Qn)),an(e)&&a(s.get(il)));break;case"set":an(e)&&a(s.get(Qn));break}}hl()}function mg(e,t){let n=Hi.get(e);return n&&n.get(t)}function Do(e){let t=Q(e);return t===e||(je(t,"iterate",Sr),Ue(e))?t:tt(e)?Et(e)?t.map(n=>un(_t(n))):t.map(un):t.map(_t)}function Tr(e){return je(e=Q(e),"iterate",Sr),e}function Gt(e,t){return tt(e)?un(Et(e)?_t(t):t):_t(t)}var gg={__proto__:null,[Symbol.iterator](){return tl(this,Symbol.iterator,e=>Gt(this,e))},concat(...e){return Do(this).concat(...e.map(t=>H(t)?Do(t):t))},entries(){return tl(this,"entries",e=>(e[1]=Gt(this,e[1]),e))},every(e,t){return cn(this,"every",e,t,void 0,arguments)},filter(e,t){return cn(this,"filter",e,t,n=>n.map(o=>Gt(this,o)),arguments)},find(e,t){return cn(this,"find",e,t,n=>Gt(this,n),arguments)},findIndex(e,t){return cn(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return cn(this,"findLast",e,t,n=>Gt(this,n),arguments)},findLastIndex(e,t){return cn(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return cn(this,"forEach",e,t,void 0,arguments)},includes(...e){return nl(this,"includes",e)},indexOf(...e){return nl(this,"indexOf",e)},join(e){return Do(this).join(e)},lastIndexOf(...e){return nl(this,"lastIndexOf",e)},map(e,t){return cn(this,"map",e,t,void 0,arguments)},pop(){return _r(this,"pop")},push(...e){return _r(this,"push",e)},reduce(e,...t){return nu(this,"reduce",e,t)},reduceRight(e,...t){return nu(this,"reduceRight",e,t)},shift(){return _r(this,"shift")},some(e,t){return cn(this,"some",e,t,void 0,arguments)},splice(...e){return _r(this,"splice",e)},toReversed(){return Do(this).toReversed()},toSorted(e){return Do(this).toSorted(e)},toSpliced(...e){return Do(this).toSpliced(...e)},unshift(...e){return _r(this,"unshift",e)},values(){return tl(this,"values",e=>Gt(this,e))}};function tl(e,t,n){let o=Tr(e),r=o[t],i=r.call(o);if(o!==e&&!Ue(e)){if(i[Symbol.toStringTag]==="Array Iterator"){let s=Object.create(Object.getPrototypeOf(i));return s.next=()=>tu(i.next(),n),r!==du[t]&&Object.defineProperties(s,{return:{get(){let a=i.return;return typeof a=="function"?a.bind(i):a}},throw:{get(){let a=i.throw;return typeof a=="function"?a.bind(i):a}}}),s}i._next=i.next,i.next=()=>tu(i._next(),n)}return i}function tu(e,t){return e.done||(e.value=t(e.value)),e}var du=Array.prototype;function cn(e,t,n,o,r,i){let s=Tr(e),a=s!==e&&!Ue(e),l=s[t];if(l!==du[t]){let f=l.apply(e,i);return a?_t(f):f}let c=n;s!==e&&(a?c=function(f,d){return n.call(this,Gt(e,f),d,e)}:n.length>2&&(c=function(f,d){return n.call(this,f,d,e)}));let u=l.call(s,c,o);return a&&r?r(u):u}function nu(e,t,n,o){let r=Tr(e),i=r!==e&&!Ue(e),s=n,a=!1;r!==e&&(i?(a=o.length===0,s=function(c,u,f){return a&&(a=!1,c=Gt(e,c)),n.call(this,c,Gt(e,u),f,e)}):n.length>3&&(s=function(c,u,f){return n.call(this,c,u,f,e)}));let l=r[t](s,...o);return a?Gt(e,l):l}function nl(e,t,n){let o=Q(e);je(o,"iterate",Sr);let r=o[t](...n);return(r===-1||r===!1)&&eo(n[0])?(n[0]=Q(n[0]),o[t](...n)):r}function _r(e,t,n=[]){It(),dl();let o=Q(e)[t].apply(e,n);return hl(),kt(),o}var vg=He("__proto__,__v_isRef,__isVue"),hu=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(De));function Eg(e){De(e)||(e=String(e));let t=Q(this);return je(t,"has",e),t.hasOwnProperty(e)}var ji=class{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,o){if(n==="__v_skip")return t.__v_skip;let r=this._isReadonly,i=this._isShallow;if(n==="__v_isReactive")return!r;if(n==="__v_isReadonly")return r;if(n==="__v_isShallow")return i;if(n==="__v_raw")return o===(r?i?Eu:vu:i?gu:mu).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(o)?t:void 0;let s=H(t);if(!r){let l;if(s&&(l=gg[n]))return l;if(n==="hasOwnProperty")return Eg}let a=Reflect.get(t,n,xe(t)?t:o);if((De(n)?hu.has(n):vg(n))||(r||je(t,"get",n),i))return a;if(xe(a)){let l=s&&gr(n)?a:a.value;return r&&se(l)?xr(l):l}return se(a)?r?xr(a):Bt(a):a}},Wi=class extends ji{constructor(t=!1){super(!1,t)}set(t,n,o,r){let i=t[n],s=H(t)&&gr(n);if(!this._isShallow){let c=tt(i);if(!Ue(o)&&!tt(o)&&(i=Q(i),o=Q(o)),!s&&xe(i)&&!xe(o))return c||(i.value=o),!0}let a=s?Number(n)<t.length:le(t,n),l=Reflect.set(t,n,o,xe(t)?t:r);return t===Q(r)&&l&&(a?ke(o,i)&&qt(t,"set",n,o,i):qt(t,"add",n,o)),l}deleteProperty(t,n){let o=le(t,n),r=t[n],i=Reflect.deleteProperty(t,n);return i&&o&&qt(t,"delete",n,void 0,r),i}has(t,n){let o=Reflect.has(t,n);return(!De(n)||!hu.has(n))&&je(t,"has",n),o}ownKeys(t){return je(t,"iterate",H(t)?"length":Qn),Reflect.ownKeys(t)}},Ki=class extends ji{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}},_g=new Wi,yg=new Ki,bg=new Wi(!0),Ng=new Ki(!0),sl=e=>e,Fi=e=>Reflect.getPrototypeOf(e);function Sg(e,t,n){return function(...o){let r=this.__v_raw,i=Q(r),s=an(i),a=e==="entries"||e===Symbol.iterator&&s,l=e==="keys"&&s,c=r[e](...o),u=n?sl:t?un:_t;return!t&&je(i,"iterate",l?il:Qn),J(Object.create(c),{next(){let{value:f,done:d}=c.next();return d?{value:f,done:d}:{value:a?[u(f[0]),u(f[1])]:u(f),done:d}}})}}function Ui(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function xg(e,t){let n={get(r){let i=this.__v_raw,s=Q(i),a=Q(r);e||(ke(r,a)&&je(s,"get",r),je(s,"get",a));let{has:l}=Fi(s),c=t?sl:e?un:_t;if(l.call(s,r))return c(i.get(r));if(l.call(s,a))return c(i.get(a));i!==s&&i.get(r)},get size(){let r=this.__v_raw;return!e&&je(Q(r),"iterate",Qn),r.size},has(r){let i=this.__v_raw,s=Q(i),a=Q(r);return e||(ke(r,a)&&je(s,"has",r),je(s,"has",a)),r===a?i.has(r):i.has(r)||i.has(a)},forEach(r,i){let s=this,a=s.__v_raw,l=Q(a),c=t?sl:e?un:_t;return!e&&je(l,"iterate",Qn),a.forEach((u,f)=>r.call(i,c(u),c(f),s))}};return J(n,e?{add:Ui("add"),set:Ui("set"),delete:Ui("delete"),clear:Ui("clear")}:{add(r){let i=Q(this),s=Fi(i),a=Q(r),l=!t&&!Ue(r)&&!tt(r)?a:r;return s.has.call(i,l)||ke(r,l)&&s.has.call(i,r)||ke(a,l)&&s.has.call(i,a)||(i.add(l),qt(i,"add",l,l)),this},set(r,i){!t&&!Ue(i)&&!tt(i)&&(i=Q(i));let s=Q(this),{has:a,get:l}=Fi(s),c=a.call(s,r);c||(r=Q(r),c=a.call(s,r));let u=l.call(s,r);return s.set(r,i),c?ke(i,u)&&qt(s,"set",r,i,u):qt(s,"add",r,i),this},delete(r){let i=Q(this),{has:s,get:a}=Fi(i),l=s.call(i,r);l||(r=Q(r),l=s.call(i,r));let c=a?a.call(i,r):void 0,u=i.delete(r);return l&&qt(i,"delete",r,void 0,c),u},clear(){let r=Q(this),i=r.size!==0,s=void 0,a=r.clear();return i&&qt(r,"clear",void 0,void 0,s),a}}),["keys","values","entries",Symbol.iterator].forEach(r=>{n[r]=Sg(r,e,t)}),n}function zi(e,t){let n=xg(e,t);return(o,r,i)=>r==="__v_isReactive"?!e:r==="__v_isReadonly"?e:r==="__v_isShallow"?t:r==="__v_raw"?o:Reflect.get(le(n,r)&&r in o?n:o,r,i)}var Tg={get:zi(!1,!1)},wg={get:zi(!1,!0)},Og={get:zi(!0,!1)},Cg={get:zi(!0,!0)};var mu=new WeakMap,gu=new WeakMap,vu=new WeakMap,Eu=new WeakMap;function Ag(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Bt(e){return tt(e)?e:qi(e,!1,_g,Tg,mu)}function Gi(e){return qi(e,!1,bg,wg,gu)}function xr(e){return qi(e,!0,yg,Og,vu)}function _u(e){return qi(e,!0,Ng,Cg,Eu)}function qi(e,t,n,o,r){if(!se(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;let i=r.get(e);if(i)return i;let s=Ag(Xa(e));if(s===0)return e;let a=new Proxy(e,s===2?o:n);return r.set(e,a),a}function Et(e){return tt(e)?Et(e.__v_raw):!!(e&&e.__v_isReactive)}function tt(e){return!!(e&&e.__v_isReadonly)}function Ue(e){return!!(e&&e.__v_isShallow)}function eo(e){return e?!!e.__v_raw:!1}function Q(e){let t=e&&e.__v_raw;return t?Q(t):e}function Ji(e){return!le(e,"__v_skip")&&Object.isExtensible(e)&&Li(e,"__v_skip",!0),e}var _t=e=>se(e)?Bt(e):e,un=e=>se(e)?xr(e):e;function xe(e){return e?e.__v_isRef===!0:!1}function yt(e){return yu(e,!1)}function Yi(e){return yu(e,!0)}function yu(e,t){return xe(e)?e:new al(e,t)}var al=class{constructor(t,n){this.dep=new Io,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:Q(t),this._value=n?t:_t(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){let n=this._rawValue,o=this.__v_isShallow||Ue(t)||tt(t);t=o?t:Q(t),ke(t,n)&&(this._rawValue=t,this._value=o?t:_t(t),this.dep.trigger())}};function bu(e){e.dep&&e.dep.trigger()}function to(e){return xe(e)?e.value:e}function Nu(e){return Z(e)?e():to(e)}var Dg={get:(e,t,n)=>t==="__v_raw"?e:to(Reflect.get(e,t,n)),set:(e,t,n,o)=>{let r=e[t];return xe(r)&&!xe(n)?(r.value=n,!0):Reflect.set(e,t,n,o)}};function wr(e){return Et(e)?e:new Proxy(e,Dg)}var ll=class{constructor(t){this.__v_isRef=!0,this._value=void 0;let n=this.dep=new Io,{get:o,set:r}=t(n.track.bind(n),n.trigger.bind(n));this._get=o,this._set=r}get value(){return this._value=this._get()}set value(t){this._set(t)}};function Qi(e){return new ll(e)}function Su(e){let t=H(e)?new Array(e.length):{};for(let n in e)t[n]=Tu(e,n);return t}var cl=class{constructor(t,n,o){this._object=t,this._defaultValue=o,this.__v_isRef=!0,this._value=void 0,this._key=De(n)?n:String(n),this._raw=Q(t);let r=!0,i=t;if(!H(t)||De(this._key)||!gr(this._key))do r=!eo(i)||Ue(i);while(r&&(i=i.__v_raw));this._shallow=r}get value(){let t=this._object[this._key];return this._shallow&&(t=to(t)),this._value=t===void 0?this._defaultValue:t}set value(t){if(this._shallow&&xe(this._raw[this._key])){let n=this._object[this._key];if(xe(n)){n.value=t;return}}this._object[this._key]=t}get dep(){return mg(this._raw,this._key)}},fl=class{constructor(t){this._getter=t,this.__v_isRef=!0,this.__v_isReadonly=!0,this._value=void 0}get value(){return this._value=this._getter()}};function xu(e,t,n){return xe(e)?e:Z(e)?new fl(e):se(e)&&arguments.length>1?Tu(e,t,n):yt(e)}function Tu(e,t,n){return new cl(e,t,n)}var ul=class{constructor(t,n,o){this.fn=t,this.setter=n,this._value=void 0,this.dep=new Io(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Nr-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=o}notify(){if(this.flags|=16,!(this.flags&8)&&_e!==this)return iu(this,!0),!0}get value(){let t=this.dep.track();return lu(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}};function wu(e,t,n=!1){let o,r;return Z(e)?o=e:(o=e.get,r=e.set),new ul(o,r,n)}var Ou={GET:"get",HAS:"has",ITERATE:"iterate"},Cu={SET:"set",ADD:"add",DELETE:"delete",CLEAR:"clear"};var Bi={},Xi=new WeakMap,kn;function Au(){return kn}function gl(e,t=!1,n=kn){if(n){let o=Xi.get(n);o||Xi.set(n,o=[]),o.push(e)}}function Du(e,t,n=ee){let{immediate:o,deep:r,once:i,scheduler:s,augmentJob:a,call:l}=n,c=g=>{(n.onWarn||dg)("Invalid watch source: ",g,"A watch source can only be a getter/effect function, a ref, a reactive object, or an array of these types.")},u=g=>r?g:Ue(g)||r===!1||r===0?Jt(g,1):Jt(g),f,d,p,E,m=!1,S=!1;if(xe(e)?(d=()=>e.value,m=Ue(e)):Et(e)?(d=()=>u(e),m=!0):H(e)?(S=!0,m=e.some(g=>Et(g)||Ue(g)),d=()=>e.map(g=>{if(xe(g))return g.value;if(Et(g))return u(g);if(Z(g))return l?l(g,2):g()})):Z(e)?t?d=l?()=>l(e,2):e:d=()=>{if(p){It();try{p()}finally{kt()}}let g=kn;kn=f;try{return l?l(e,3,[E]):e(E)}finally{kn=g}}:d=Ie,t&&r){let g=d,D=r===!0?1/0:r;d=()=>Jt(g(),D)}let T=pl(),b=()=>{f.stop(),T&&T.active&&mr(T.effects,f)};if(i&&t){let g=t;t=(...D)=>{try{return g(...D)}finally{b()}}}let v=S?new Array(e.length).fill(Bi):Bi,y=g=>{if(!(!(f.flags&1)||!f.dirty&&!g))if(t){let D=f.run();if(g||r||m||(S?D.some((I,x)=>ke(I,v[x])):ke(D,v))){let I=kn;It();try{p&&p(),kn=f;let x=[D,v===Bi?void 0:S&&v[0]===Bi?[]:v,E];v=D,l?l(t,3,x):t(...x)}finally{kn=I,kt()}}}else f.run()};return a&&a(y),f=new fn(d),f.scheduler=s?()=>s(y,!1):y,E=g=>gl(g,!1,f),p=f.onStop=()=>{let g=Xi.get(f);if(g){if(l)l(g,4);else for(let D of g)D();Xi.delete(f)}},t?o?y(!0):v=f.run():s?s(y.bind(null,!0),!0):f.run(),b.pause=f.pause.bind(f),b.resume=f.resume.bind(f),b.stop=b,b}function Jt(e,t=1/0,n){if(t<=0||!se(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,xe(e))Jt(e.value,t,n);else if(H(e))for(let o=0;o<e.length;o++)Jt(e[o],t,n);else if(At(e)||an(e))e.forEach(o=>{Jt(o,t,n)});else if(Co(e)){for(let o in e)Jt(e[o],t,n);for(let o of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,o)&&Jt(e[o],t,n)}return e}var ro=[];function Ig(e){ro.push(e)}function kg(){ro.pop()}var vl=!1;function Iu(e,...t){if(vl)return;vl=!0,It();let n=ro.length?ro[ro.length-1].component:null,o=n&&n.appContext.config.warnHandler,r=Rg();if(o)co(o,n,11,[e+t.map(i=>{var s,a;return(a=(s=i.toString)==null?void 0:s.call(i))!=null?a:JSON.stringify(i)}).join(""),n&&n.proxy,r.map(({vnode:i})=>`at <${Vp(n,i.type)}>`).join(`
`),r]);else{let i=[`[Vue warn]: ${e}`,...t];r.length&&i.push(`
`,...Vg(r)),console.warn(...i)}kt(),vl=!1}function Rg(){let e=ro[ro.length-1];if(!e)return[];let t=[];for(;e;){let n=t[0];n&&n.vnode===e?n.recurseCount++:t.push({vnode:e,recurseCount:0});let o=e.component&&e.component.parent;e=o&&o.vnode}return t}function Vg(e){let t=[];return e.forEach((n,o)=>{t.push(...o===0?[]:[`
`],...Pg(n))}),t}function Pg({vnode:e,recurseCount:t}){let n=t>0?`... (${t} recursive calls)`:"",o=e.component?e.component.parent==null:!1,r=` at <${Vp(e.component,e.type,o)}`,i=">"+n;return e.props?[r,...Mg(e.props),i]:[r+i]}function Mg(e){let t=[],n=Object.keys(e);return n.slice(0,3).forEach(o=>{t.push(...ju(o,e[o]))}),n.length>3&&t.push(" ..."),t}function ju(e,t,n){return z(t)?(t=JSON.stringify(t),n?t:[`${e}=${t}`]):typeof t=="number"||typeof t=="boolean"||t==null?n?t:[`${e}=${t}`]:xe(t)?(t=ju(e,Q(t.value),!0),n?t:[`${e}=Ref<`,t,">"]):Z(t)?[`${e}=fn${t.name?`<${t.name}>`:""}`]:(t=Q(t),n?t:[`${e}=`,t])}function Lg(e,t){}var $g={SETUP_FUNCTION:0,0:"SETUP_FUNCTION",RENDER_FUNCTION:1,1:"RENDER_FUNCTION",NATIVE_EVENT_HANDLER:5,5:"NATIVE_EVENT_HANDLER",COMPONENT_EVENT_HANDLER:6,6:"COMPONENT_EVENT_HANDLER",VNODE_HOOK:7,7:"VNODE_HOOK",DIRECTIVE_HOOK:8,8:"DIRECTIVE_HOOK",TRANSITION_HOOK:9,9:"TRANSITION_HOOK",APP_ERROR_HANDLER:10,10:"APP_ERROR_HANDLER",APP_WARN_HANDLER:11,11:"APP_WARN_HANDLER",FUNCTION_REF:12,12:"FUNCTION_REF",ASYNC_COMPONENT_LOADER:13,13:"ASYNC_COMPONENT_LOADER",SCHEDULER:14,14:"SCHEDULER",COMPONENT_UPDATE:15,15:"COMPONENT_UPDATE",APP_UNMOUNT_CLEANUP:16,16:"APP_UNMOUNT_CLEANUP"},Fg={sp:"serverPrefetch hook",bc:"beforeCreate hook",c:"created hook",bm:"beforeMount hook",m:"mounted hook",bu:"beforeUpdate hook",u:"updated",bum:"beforeUnmount hook",um:"unmounted hook",a:"activated hook",da:"deactivated hook",ec:"errorCaptured hook",rtc:"renderTracked hook",rtg:"renderTriggered hook",0:"setup function",1:"render function",2:"watcher getter",3:"watcher callback",4:"watcher cleanup function",5:"native event handler",6:"component event handler",7:"vnode hook",8:"directive hook",9:"transition hook",10:"app errorHandler",11:"app warnHandler",12:"ref function",13:"async component loader",14:"scheduler flush",15:"component update",16:"app unmount cleanup function"};function co(e,t,n,o){try{return o?e(...o):e()}catch(r){fo(r,t,n)}}function Nt(e,t,n,o){if(Z(e)){let r=co(e,t,n,o);return r&&Pi(r)&&r.catch(i=>{fo(i,t,n,void 0,!0)}),r}if(H(e)){let r=[];for(let i=0;i<e.length;i++)r.push(Nt(e[i],t,n,o));return r}}function fo(e,t,n,o=!0,r=!1){let i=t?t.vnode:null,{errorHandler:s,throwUnhandledErrorInProduction:a}=t&&t.appContext.config||ee;if(t){let l=t.parent,c=t.proxy,u=`https://vuejs.org/error-reference/#runtime-${n}`;for(;l;){let f=l.ec;if(f&&!l.isUnmounted&&(!r||l.scope.active)){for(let d=0;d<f.length;d++)if(f[d](e,c,u)===!1)return}l=l.parent}if(s){It(),co(s,null,10,[e,c,u]),kt();return}}Ug(e,n,i,o,a)}function Ug(e,t,n,o=!0,r=!1){if(r)throw e;console.error(e)}var nt=[],Ht=-1,Qt=[],Vn=null,Vo=0,Wu=Promise.resolve(),ls=null;function Fr(e){let t=ls||Wu;return e?t.then(this?e.bind(this):e):t}function Bg(e){let t=Ht+1,n=nt.length;for(;t<n;){let o=t+n>>>1,r=nt[o],i=Ir(r);i<e||i===e&&r.flags&2?t=o+1:n=o}return t}function bs(e){if(!(e.flags&1)){let t=Ir(e),n=nt[nt.length-1];!n||!(e.flags&2)&&t>=Ir(n)?nt.push(e):nt.splice(Bg(t),0,e),e.flags|=1,Ku()}}function Ku(){ls||(ls=Wu.then(zu))}function Zt(e){if(!H(e))Vn&&e.id===-1?Vn.splice(Vo+1,0,e):e.flags&1||(Qt.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)Qt.push(e[t]);Ku()}function Xu(e,t,n,o=Ht+1){for(;o<nt.length;o++){let r=nt[o];if(r&&r.flags&2){if(e&&r.id!==e.uid||t!==void 0&&!(r.id>=t))continue;nt.splice(o,1),o=e?o-1:Ht,r.flags&4&&(r.flags&=-2),r(),r.flags&4||(r.flags&=-2)}}}function cs(e,t,n=0){if(Qt.length){let o=Qt,r=0;if(t){o=[];for(let s=0;s<Qt.length;s++){let a=Qt[s];(a.i!==void 0?!a.i||a.i.uid<n:t.has(a))?Qt[r++]=a:o.push(a)}}let i=[...new Set(o)].sort((s,a)=>Ir(s)-Ir(a));if(Qt.length=r,Vn){for(let s=0;s<i.length;s++)Vn.push(i[s]);return}for(Vn=i,Vo=0;Vo<Vn.length;Vo++){let s=Vn[Vo];s.flags&4&&(s.flags&=-2),s.flags&8||s(),s.flags&=-2}Vn=null,Vo=0}}var El=!1;function Hg(e,t){if(El){e();return}let n=t===void 0?void 0:new Set(Qt);e(),El=!0;try{Xu(void 0,t),cs(void 0,n,t)}finally{El=!1}}var Ir=e=>e.id==null?e.flags&2?-1:1/0:e.id;function zu(e){let t=Ie;try{for(Ht=0;Ht<nt.length;Ht++){let n=nt[Ht];n&&!(n.flags&8)&&(n.flags&4&&(n.flags&=-2),co(n,n.i,n.i?15:14),n.flags&4||(n.flags&=-2))}}finally{for(;Ht<nt.length;Ht++){let n=nt[Ht];n&&(n.flags&=-2)}Ht=-1,nt.length=0,cs(e),ls=null,(nt.length||Qt.length)&&zu(e)}}var jg=!1;var Po,Zi=[],ku=!1;function Gu(e,t){var n,o;Po=e,Po?(Po.enabled=!0,Zi.forEach(({event:r,args:i})=>Po.emit(r,...i)),Zi=[]):typeof window<"u"&&window.HTMLElement&&!((o=(n=window.navigator)==null?void 0:n.userAgent)!=null&&o.includes("jsdom"))?((t.__VUE_DEVTOOLS_HOOK_REPLAY__=t.__VUE_DEVTOOLS_HOOK_REPLAY__||[]).push(i=>{Gu(i,t)}),setTimeout(()=>{Po||(t.__VUE_DEVTOOLS_HOOK_REPLAY__=null,ku=!0,Zi=[])},3e3)):(ku=!0,Zi=[])}var Ke=null,Ns=null;function kr(e){let t=Ke;return Ke=e,Ns=e&&e.type.__scopeId||null,t}function Wg(e){Ns=e}function Kg(){Ns=null}var Xg=e=>Rl;function Rl(e,t=Ke,n){if(!t||e._n)return e;let o=(...r)=>{o._d&&Lr(-1);let i=kr(t),s=mn.length,a;try{a=e(...r)}finally{for(let l=mn.length;l>s;l--)Ds();kr(i),o._d&&Lr(1)}return a};return o._n=!0,o._c=!0,o._d=!0,o}function zg(e,t){if(Ke===null)return e;let n=Wr(Ke),o=e.dirs||(e.dirs=[]);for(let r=0;r<t.length;r++){let[i,s,a,l=ee]=t[r];i&&(Z(i)&&(i={mounted:i,updated:i}),i.deep&&Jt(s),o.push({dir:i,instance:n,value:s,oldValue:void 0,arg:a,modifiers:l}))}return e}function Yt(e,t,n,o){let r=e;if(o==="beforeMount")e._mount=e;else if(o==="beforeUpdate"){let a=t&&t._mount;a&&(a._latest=e,e._mount=a)}else if(o==="mounted"){let a=e._latest;e._mount=e._latest=void 0,a&&(r=a,a._mount=void 0)}let i=r.dirs,s=t&&t.dirs;for(let a=0;a<i.length;a++){let l=i[a];s?l.oldValue=s[a].value:o==="mounted"&&l.oldValue!==void 0&&(l=J({},l,{oldValue:void 0}));let c=l.dir[o];c&&(It(),Nt(c,n,8,[e.el,l,r,t]),kt())}}function Gg(e,t){if(We){let n=We.provides,o=We.parent&&We.parent.provides;o===n&&(n=We.provides=Object.create(o)),n[e]=t}}function qu(e,t,n=!1){let o=qe();if(o||io){let r=io?io._context.provides:o?o.parent==null||o.ce?o.vnode.appContext&&o.vnode.appContext.provides:o.parent.provides:void 0;if(r&&e in r)return r[e];if(arguments.length>1)return n&&Z(t)?t.call(o&&o.proxy):t}}function qg(){return!!(qe()||io)}var Ju=Symbol.for("v-scx"),Yu=()=>{{let e=qu(Ju);return e}};function Jg(e,t){return Ss(e,null,t)}function Yg(e,t){return Ss(e,null,{flush:"post"})}function Qu(e,t){return Ss(e,null,{flush:"sync"})}function Uo(e,t,n){return Ss(e,t,n)}function Ss(e,t,n=ee){let{immediate:o,deep:r,flush:i,once:s}=n,a=J({},n),l=t&&o||!t&&i!=="post",c;if(lo){if(i==="sync"){let p=Yu();c=p.__watcherHandles||(p.__watcherHandles=[])}else if(!l){let p=()=>{};return p.stop=Ie,p.resume=Ie,p.pause=Ie,p}}let u=We;a.call=(p,E,m)=>Nt(p,u,E,m);let f=!1;i==="post"?a.scheduler=p=>{p.i=u,Oe(p,u&&u.suspense)}:i!=="sync"&&(f=!0,a.scheduler=(p,E)=>{E?p():bs(p)}),a.augmentJob=p=>{t&&(p.flags|=4),f&&(p.flags|=2,u&&(p.id=u.uid,p.i=u))};let d=Du(e,t,a);return lo&&(c?c.push(d):l&&d()),d}var Rn=new WeakMap,Zu=Symbol("_vte"),xs=e=>e.__isTeleport,oo=e=>e&&(e.disabled||e.disabled===""),Qg=e=>e&&(e.defer||e.defer===""),Ru=e=>typeof SVGElement<"u"&&e instanceof SVGElement,Vu=e=>typeof MathMLElement=="function"&&e instanceof MathMLElement,Nl=(e,t)=>{let n=e&&e.to;return z(n)?t?t(n):null:n},Zg={name:"Teleport",__isTeleport:!0,process(e,t,n,o,r,i,s,a,l,c){let{mc:u,pc:f,pbc:d,o:{insert:p,querySelector:E,createText:m,createComment:S,parentNode:T}}=c,b=oo(t.props),{dynamicChildren:v}=t,y=(I,x,N)=>{I.shapeFlag&16&&u(I.children,x,N,r,i,s,a,l)},g=(I=t)=>{let x=oo(I.props),N=I.target=Nl(I.props,E),C=Sl(N,I,m,p);N&&(s!=="svg"&&Ru(N)?s="svg":s!=="mathml"&&Vu(N)&&(s="mathml"),r&&r.isCE&&(r.ce._teleportTargets||(r.ce._teleportTargets=new Set)).add(N),x||(y(I,N,C),Cr(I,!1)))},D=I=>{let x=()=>{if(Rn.get(I)===x){if(Rn.delete(I),oo(I.props)){let N=T(I.el)||n;y(I,N,I.anchor),Cr(I,!0)}g(I)}};Rn.set(I,x),Oe(x,i)};if(e==null){let I=t.el=m(""),x=t.anchor=m("");if(p(I,n,o),p(x,n,o),Qg(t.props)||i&&i.pendingBranch){D(t);return}b&&(y(t,n,x),Cr(t,!0)),g()}else{t.el=e.el;let I=t.anchor=e.anchor,x=Rn.get(e);if(x){x.flags|=8,Rn.delete(e),D(t);return}t.targetStart=e.targetStart;let N=t.target=e.target,C=t.targetAnchor=e.targetAnchor,P=oo(e.props),w=P?n:N,L=P?I:C;if(s==="svg"||Ru(N)?s="svg":(s==="mathml"||Vu(N))&&(s="mathml"),v?(d(e.dynamicChildren,v,w,r,i,s,a),Xl(e,t,!0)):l||f(e,t,w,L,r,i,s,a,!1),b)P?t.props&&e.props&&t.props.to!==e.props.to&&(t.props.to=e.props.to):es(t,n,I,c,1);else if((t.props&&t.props.to)!==(e.props&&e.props.to)){let M=Nl(t.props,E);M&&(t.target=M,es(t,M,null,c,0))}else P&&es(t,N,C,c,1);Cr(t,b)}},remove(e,t,n,{um:o,o:{remove:r}},i){let{shapeFlag:s,children:a,anchor:l,targetStart:c,targetAnchor:u,target:f,props:d}=e,p=oo(d),E=i||!p,m=Rn.get(e);if(m&&(m.flags|=8,Rn.delete(e)),f&&(r(c),r(u)),i&&r(l),!m&&(p||f)&&s&16)for(let S=0;S<a.length;S++){let T=a[S];o(T,t,n,E,!!T.dynamicChildren)}},move:es,hydrate:ev};function es(e,t,n,{o:{insert:o},m:r},i=2){i===0&&(e.targetStart&&o(e.targetStart,t,n),o(e.targetAnchor,t,n),n=e.targetAnchor);let{el:s,anchor:a,shapeFlag:l,children:c,props:u}=e,f=i===2;if(f&&o(s,t,n),!Rn.has(e)&&(!f||oo(u))&&l&16)for(let d=0;d<c.length;d++)r(c[d],t,n,2);f&&o(a,t,n)}function ev(e,t,n,o,r,i,{o:{nextSibling:s,parentNode:a,querySelector:l,insert:c,createText:u}},f){function d(S,T){let b=T;for(;b;){if(b&&b.nodeType===8){if(b.data==="teleport start anchor")t.targetStart=b;else if(b.data==="teleport anchor"){t.targetAnchor=b,S._lpa=t.targetAnchor&&s(t.targetAnchor);break}}b=s(b)}}function p(S,T){T.anchor=f(s(S),T,a(S),n,o,r,i)}let E=t.target=Nl(t.props,l),m=oo(t.props);if(E){let S=E._lpa||E.firstChild;t.shapeFlag&16&&(m?(d(E,S),p(e,t),t.targetAnchor||Sl(E,t,u,c,a(e)===E?e:null)):(t.anchor=s(e),d(E,S),t.targetAnchor||Sl(E,t,u,c),f(S&&s(S),t,E,n,o,r,i))),Cr(t,m)}else m&&t.shapeFlag&16&&(p(e,t),t.targetStart=e,t.targetAnchor=s(e));return t.anchor&&s(t.anchor)}var tv=Zg;function Cr(e,t){let n=e.ctx;n&&n.ut&&(t?n.ut(e.el,e.anchor):n.ut(e.targetStart,e.targetAnchor))}function Sl(e,t,n,o,r=null){let i=t.targetStart=n(""),s=t.targetAnchor=n("");return i[Zu]=s,e&&(o(i,e,r),o(s,e,r)),s}var bt=Symbol("_leaveCb"),Or=Symbol("_enterCb");function Ts(){let e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Hr(()=>{e.isMounted=!0}),Ll(()=>{e.isUnmounting=!0}),e}var Rt=[Function,Array],ws={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:Rt,onEnter:Rt,onAfterEnter:Rt,onEnterCancelled:Rt,onBeforeLeave:Rt,onLeave:Rt,onAfterLeave:Rt,onLeaveCancelled:Rt,onBeforeAppear:Rt,onAppear:Rt,onAfterAppear:Rt,onAppearCancelled:Rt},nv={name:"BaseTransition",props:ws,setup(e,{slots:t}){let n=qe(),o=Ts();return()=>{let r=t.default&&Ur(t.default(),!0),i=r&&r.length?ep(r):n.subTree?xp():void 0;if(!i)return;let s=Q(e),{mode:a}=s;if(o.isLeaving)return _l(i);let l=fs(i);if(!l)return _l(i);let c=so(l,s,o,n);l.type!==Te&&Pt(l,c);let u=n.subTree&&fs(n.subTree);if(u&&u.type!==Te&&!Vt(u,l)&&Rr(n.subTree)){let f=so(u,s,o,n);if(Pt(u,f),a==="out-in"&&l.type!==Te)return o.isLeaving=!0,f.afterLeave=()=>{if(o.isLeaving=!1,!(n.job.flags&8))if(n.effect.flags&2){let d=()=>{n.job.flags&8||n.update()};d.i=n,bs(d)}else n.update();delete f.afterLeave,u=void 0},_l(i);a==="in-out"&&l.type!==Te?f.delayLeave=(d,p,E)=>{let m=tp(o,u);m[String(u.key)]=u,d[bt]=()=>{p(),d[bt]=void 0,delete c.delayedLeave,u=void 0},c.delayedLeave=()=>{E(),delete c.delayedLeave,u=void 0}}:u=void 0}else u&&(u=void 0);return i}}};function ep(e){let t=e[0];if(e.length>1){let n=!1;for(let o of e)if(o.type!==Te){t=o,n=!0;break}}return t}var Vl=nv;function tp(e,t){let{leavingVNodes:n}=e,o=n.get(t.type);return o||(o=Object.create(null),n.set(t.type,o)),o}function so(e,t,n,o){let{appear:r,mode:i,persisted:s=!1,onBeforeEnter:a,onEnter:l,onAfterEnter:c,onEnterCancelled:u,onBeforeLeave:f,onLeave:d,onAfterLeave:p,onLeaveCancelled:E,onBeforeAppear:m,onAppear:S,onAfterAppear:T,onAppearCancelled:b}=t,v=String(e.key),y=tp(n,e),g=(x,N)=>{x&&Nt(x,o,9,N)},D=(x,N)=>{let C=N[1];g(x,N),H(x)?x.every(P=>P.length<=1)&&C():x.length<=1&&C()},I={mode:i,persisted:s,beforeEnter(x){let N=a;if(!n.isMounted)if(r)N=m||a;else return;x[bt]&&x[bt](!0);let C=y[v];if(C&&Vt(e,C)){let P=C.el[bt];if(!P){let w=Rr(C);P=w&&w.el[bt]}P&&P()}g(N,[x])},enter(x){if(!jg&&x[bt]){I.delayedLeave&&I.delayedLeave();return}let N=l,C=c,P=u;if(!n.isMounted)if(r)N=S||l,C=T||c,P=b||u;else return;let w=!1;x[Or]=M=>{w||(w=!0,M?g(P,[x]):g(C,[x]),I.delayedLeave&&I.delayedLeave(),x[Or]=void 0)};let L=x[Or].bind(null,!1);N?D(N,[x,L]):L()},leave(x,N){let C=String(e.key);if(x[Or]&&x[Or](!0),n.isUnmounting)return N();g(f,[x]);let P=!1;x[bt]=L=>{P||(P=!0,N(),L?g(E,[x]):g(p,[x]),x[bt]=void 0,y[C]===e&&delete y[C])};let w=x[bt].bind(null,!1);y[C]=e,d?D(d,[x,w]):w()},clone(x){let N=so(x,t,n,o);return N.afterLeave=()=>{I.afterLeave&&I.afterLeave()},N.delayLeave=(C,P,w)=>{I.delayLeave?I.delayLeave(C,P,w):w()},N.delayedLeave=()=>{I.delayedLeave&&I.delayedLeave()},N}};return I}function _l(e){if(Br(e))return e=en(e),e.children=null,e}function fs(e){if(!Br(e))return xs(e.type)&&e.children?ep(e.children):e;if(e.component)return e.component.subTree;let{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&Z(n.default))return n.default()}}function Pt(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;let n=e.component.subTree;Pt(xs(n.type)&&fs(n)||n,t)}else if(e.shapeFlag&128){let n=e.suspense;if(n){let o=n.isHydrating?n.pendingBranch:n.activeBranch;o&&Pt(o,t.clone(o))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===Ve&&H(e.children)){let n=Bl(e.children,!1);n&&Pt(n,t)}}function Ur(e,t=!1,n){let o=[],r=0;for(let i=0;i<e.length;i++){let s=e[i],a=n==null?s.key:String(n)+String(s.key!=null?s.key:i);s.type===Ve?(s.patchFlag&128&&r++,o=o.concat(Ur(s.children,t,a))):(t||s.type!==Te)&&o.push(a!=null?en(s,{key:a}):s)}if(r>1)for(let i=0;i<o.length;i++)o[i].patchFlag=-2;return o}function Rr(e){if(e.component)return Rr(e.component.subTree);if(e.type===Ve){let t=H(e.children)&&Bl(e.children,!1);return t?Rr(t):void 0}if(e.type!==Te)return e}function at(e,t){return Z(e)?J({name:e.name},t,{setup:e}):e}function ov(){let e=qe();return e?(e.appContext.config.idPrefix||"v")+"-"+e.ids[0]+e.ids[1]++:""}function np(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function rv(e){let t=qe(),n=Yi(null);if(t){let r=t.refs===ee?t.refs={}:t.refs;Object.defineProperty(r,e,{enumerable:!0,get:()=>n.value,set:i=>n.value=i})}return n}function Pu(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}var us=new WeakMap;function Lo(e,t,n,o,r=!1){if(H(e)){e.forEach((m,S)=>Lo(m,t&&(H(t)?t[S]:t),n,o,r));return}if(dn(o)&&!r){o.shapeFlag&512&&o.type.__asyncResolved&&o.component.subTree.component&&Lo(e,t,n,o.component.subTree);return}let i=o.shapeFlag&4?Wr(o.component):o.el,s=r?null:i,{i:a,r:l}=e,c=t&&t.r,u=a.refs===ee?a.refs={}:a.refs,f=a.setupState,d=Q(f),p=f===ee?Dn:m=>Pu(u,m)?!1:le(d,m),E=(m,S)=>!(S&&Pu(u,S));if(c!=null&&c!==l){if(Mu(t),z(c))u[c]=null,p(c)&&(f[c]=null);else if(xe(c)){let m=t;E(c,m.k)&&(c.value=null),m.k&&(u[m.k]=null)}}if(Z(l))co(l,a,12,[s,u]);else{let m=z(l),S=xe(l);if(m||S){let T=()=>{if(e.f){let b=m?p(l)?f[l]:u[l]:E(l)||!e.k?l.value:u[e.k];if(r)H(b)&&mr(b,i);else if(H(b))b.includes(i)||b.push(i);else if(m)u[l]=[i],p(l)&&(f[l]=u[l]);else{let v=[i];E(l,e.k)&&(l.value=v),e.k&&(u[e.k]=v)}}else m?(u[l]=s,p(l)&&(f[l]=s)):S&&(E(l,e.k)&&(l.value=s),e.k&&(u[e.k]=s))};if(s){let b=()=>{T(),us.delete(e)};b.id=-1,us.set(e,b),Oe(b,n)}else Mu(e),T()}}}function Mu(e){let t=us.get(e);t&&(t.flags|=8,us.delete(e))}var Lu=!1,Ro=()=>{Lu||(console.error("Hydration completed but contains mismatches."),Lu=!0)},iv=e=>e.namespaceURI.includes("svg")&&e.tagName!=="foreignObject",sv=e=>e.namespaceURI.includes("MathML"),ts=e=>{if(e.nodeType===1){if(iv(e))return"svg";if(sv(e))return"mathml"}},Mo=e=>e.nodeType===8;function av(e){let{mt:t,p:n,o:{patchProp:o,createText:r,nextSibling:i,parentNode:s,remove:a,insert:l,createComment:c}}=e,u=(v,y)=>{if(!y.hasChildNodes()){n(null,v,y),cs(),y._vnode=v;return}f(y.firstChild,v,null,null,null),cs(),y._vnode=v},f=(v,y,g,D,I,x=!1)=>{x=x||!!y.dynamicChildren;let N=Mo(v)&&v.data==="[",C=()=>m(v,y,g,D,I,N),{type:P,ref:w,shapeFlag:L,patchFlag:M}=y,W=v.nodeType;y.el=v,M===-2&&(x=!1,y.dynamicChildren=null);let j=null;switch(P){case Pn:W!==3?y.children===""?(l(y.el=r(""),s(v),v),j=v):j=C():(v.data!==y.children&&(Ro(),v.data=y.children),j=i(v));break;case Te:b(v)?(j=i(v),T(y.el=v.content.firstChild,v,g)):W!==8||N?j=C():j=i(v);break;case hn:if(N&&(v=i(v),W=v.nodeType),W===1||W===3){j=v;let ae=!y.children.length;for(let pe=0;pe<y.staticCount;pe++)ae&&(y.children+=j.nodeType===1?j.outerHTML:j.data),pe===y.staticCount-1&&(y.anchor=j),j=i(j);return N?i(j):j}else C();break;case Ve:N?j=E(v,y,g,D,I,x):j=C();break;default:if(L&1)(W!==1||y.type.toLowerCase()!==v.tagName.toLowerCase())&&!b(v)?j=C():j=d(v,y,g,D,I,x);else if(L&6){y.slotScopeIds=I;let ae=s(v);if(N?j=S(v):Mo(v)&&v.data==="teleport start"?j=S(v,v.data,"teleport end"):j=i(v),t(y,ae,null,g,D,ts(ae),x),(dn(y)||y.component.asyncDep)&&!y.component.subTree){let pe;N?(pe=be(hn),pe.anchor=j?j.previousSibling:ae.lastChild):pe=v.nodeType===3?Gl(""):be(v.nodeType===8?Te:"div"),pe.el=v,y.component.subTree=pe}}else L&64?W!==8?j=C():j=y.type.hydrate(v,y,g,D,I,x,e,p):L&128&&(j=y.type.hydrate(v,y,g,D,ts(s(v)),I,x,e,f))}return w!=null&&Lo(w,null,D,y),j},d=(v,y,g,D,I,x)=>{x=x||!!y.dynamicChildren;let{type:N,dynamicProps:C,props:P,patchFlag:w,shapeFlag:L,dirs:M,transition:W}=y,j=N==="input"||N==="option",ae=!!C;if(j||ae||w!==-1){M&&Yt(y,null,g,"created");let pe=!1;if(b(v)){pe=vp(null,W)&&g&&g.vnode.props&&g.vnode.props.appear;let ie=v.content.firstChild;if(pe){let $e=ie.getAttribute("class");$e&&(ie.$cls=$e),W.beforeEnter(ie)}T(ie,v,g),y.el=v=ie}if(L&16&&!(P&&(P.innerHTML||P.textContent))){let ie=p(v.firstChild,y,v,g,D,I,x);for(ie&&!is(v,1)&&Ro();ie;){let $e=ie;ie=ie.nextSibling,a($e)}}else if(L&8){let ie=y.children;ie[0]===`
`&&(v.tagName==="PRE"||v.tagName==="TEXTAREA")&&(ie=ie.slice(1));let{textContent:$e}=v;$e!==ie&&$e!==ie.replace(/\r\n|\r/g,`
`)&&(is(v,0)||Ro(),v.textContent=y.children)}if(P){if(j||ae||!x||w&48){let ie=v.tagName.includes("-"),$e=v.namespaceURI.includes("svg")?"svg":v.namespaceURI.includes("MathML")?"mathml":void 0;for(let ve in P)if(j&&(ve.endsWith("value")||ve==="indeterminate")||zt(ve)&&!Ft(ve)||ve[0]==="."||ie&&!Ft(ve)||C&&C.includes(ve)){if(cv(v,ve,P[ve]))continue;o(v,ve,null,P[ve],$e,g)}}else if(P.onClick)o(v,"onClick",null,P.onClick,void 0,g);else if(w&4&&Et(P.style))for(let ie in P.style)P.style[ie]}let me;(me=P&&P.onVnodeBeforeMount)&&it(me,g,y),M&&Yt(y,null,g,"beforeMount"),((me=P&&P.onVnodeMounted)||M||pe)&&ms(()=>{me&&it(me,g,y),pe&&W.enter(v),M&&Yt(y,null,g,"mounted")},D)}return v.nextSibling},p=(v,y,g,D,I,x,N)=>{N=N||!!y.dynamicChildren;let C=y.children,P=C.length,w=!1;for(let L=0;L<P;L++){let M=N?C[L]:C[L]=st(C[L]),W=M.type===Pn;v?(W&&!N&&L+1<P&&st(C[L+1]).type===Pn&&(l(r(v.data.slice(M.children.length)),g,i(v)),v.data=M.children),v=f(v,M,D,I,x,N)):W&&!M.children?l(M.el=r(""),g):(w||(w=!0,is(g,1)||Ro()),n(null,M,g,null,D,I,ts(g),x))}return v},E=(v,y,g,D,I,x)=>{let{slotScopeIds:N}=y;N&&(I=I?I.concat(N):N);let C=s(v),P=p(i(v),y,C,g,D,I,x);return P&&Mo(P)&&P.data==="]"?i(y.anchor=P):(Ro(),l(y.anchor=c("]"),C,P),P)},m=(v,y,g,D,I,x)=>{if(uv(v,y)||Ro(),y.el=null,x){let P=S(v);for(;;){let w=i(v);if(w&&w!==P)a(w);else break}}let N=i(v),C=s(v);return a(v),n(null,y,C,N,g,D,ts(C),I),g&&g.vnode.el===v&&(g.vnode.el=y.el,As(g,y.el)),N},S=(v,y="[",g="]")=>{let D=0;for(;v;)if(v=i(v),v&&Mo(v)&&(v.data===y&&D++,v.data===g)){if(D===0)return i(v);D--}return v},T=(v,y,g)=>{let D=y.parentNode;D&&D.replaceChild(v,y);let I=g;for(;I;)I.vnode.el===y&&(I.vnode.el=I.subTree.el=v),I=I.parent},b=v=>v.nodeType===1&&v.tagName==="TEMPLATE";return[u,f]}var lv=new Set(["src","srcset","href","poster"]);function cv(e,t,n){return lv.has(t)?e.getAttribute(t)===(n==null?null:`${n}`):!1}var ps="data-allow-mismatch",fv={0:"text",1:"children",2:"class",3:"style",4:"attribute"};function is(e,t){if(t===0||t===1)for(;e&&!e.hasAttribute(ps);)e=e.parentElement;return Pl(e&&e.getAttribute(ps),t)}function Pl(e,t){if(e==null)return!1;if(e==="")return!0;{let n=e.split(",");return t===0&&n.includes("children")?!0:n.includes(fv[t])}}function uv(e,t){return is(e.parentElement,1)||pv(e)||dv(t)}function pv(e){return e.nodeType===1&&Pl(e.getAttribute(ps),1)}function dv({props:e}){let t=e&&e[ps];return typeof t=="string"&&Pl(t,1)}var hv=vr().requestIdleCallback||(e=>setTimeout(e,1)),mv=vr().cancelIdleCallback||(e=>clearTimeout(e)),gv=(e=1e4)=>t=>{let n=hv(t,{timeout:e});return()=>mv(n)};function vv(e){let{top:t,left:n,bottom:o,right:r}=e.getBoundingClientRect(),{innerHeight:i,innerWidth:s}=window;return(t>0&&t<i||o>0&&o<i)&&(n>0&&n<s||r>0&&r<s)}var Ev=e=>(t,n)=>{let o=new IntersectionObserver(i=>{for(let s of i)if(s.isIntersecting){o.disconnect(),t();break}},e),r=i=>{if(vv(i))return t(),o.disconnect(),!1;if(getComputedStyle(i).display==="contents"){for(let s=0;s<i.children.length;s++)if(r(i.children[s])===!1)return!1}o.observe(i)};return n(i=>{if(i instanceof Element)return r(i)}),()=>o.disconnect()},_v=e=>t=>{if(e){let n=matchMedia(e);if(n.matches)t();else return n.addEventListener("change",t,{once:!0}),()=>n.removeEventListener("change",t)}},yv=(e=[])=>(t,n)=>{z(e)&&(e=[e]);let o=!1,r=s=>{o||(o=!0,i(),t(),s.target.dispatchEvent(new s.constructor(s.type,s)))},i=()=>{n(s=>{for(let a of e)s.removeEventListener(a,r)})};return n(s=>{for(let a of e)s.addEventListener(a,r,{once:!0})}),i};function bv(e,t){if(Mo(e)&&e.data==="["){let n=1,o=e.nextSibling;for(;o;){if(o.nodeType===1){if(t(o)===!1)break}else if(Mo(o))if(o.data==="]"){if(--n===0)break}else o.data==="["&&n++;o=o.nextSibling}}else t(e)}var dn=e=>!!e.type.__asyncLoader;function Nv(e){Z(e)&&(e={loader:e});let{loader:t,loadingComponent:n,errorComponent:o,delay:r=200,hydrate:i,timeout:s,suspensible:a=!0,onError:l}=e,c=null,u,f=0,d=()=>(f++,c=null,p()),p=()=>{let E;return c||(E=c=t().catch(m=>{if(m=m instanceof Error?m:new Error(String(m)),l)return new Promise((S,T)=>{l(m,()=>S(d()),()=>T(m),f+1)});throw m}).then(m=>E!==c&&c?c:(m&&(m.__esModule||m[Symbol.toStringTag]==="Module")&&(m=m.default),u=m,m)))};return at({name:"AsyncComponentWrapper",__asyncLoader:p,__asyncHydrate(E,m,S){let T=E.isConnected,b=!1;(m.bu||(m.bu=[])).push(()=>b=!0);let v=()=>{b||!E.parentNode||T&&!E.isConnected||S()},y=i?()=>{let g=i(v,D=>bv(E,D));g&&(m.bum||(m.bum=[])).push(g)}:v;u?y():p().then(()=>!m.isUnmounted&&y())},get __asyncResolved(){return u},setup(){let E=We;if(np(E),u)return()=>ns(u,E);let m=g=>{c=null,fo(g,E,13,!o,!0)};if(a&&E.suspense||lo)return p().then(g=>()=>ns(g,E)).catch(g=>(m(g),()=>o?be(o,{error:g}):null));let S=yt(!1),T=yt(),b=yt(!!r),v,y;return ko(()=>{v!=null&&clearTimeout(v),y!=null&&clearTimeout(y)}),r&&(y=setTimeout(()=>{E.isUnmounted||(b.value=!1)},r)),s!=null&&(v=setTimeout(()=>{if(!E.isUnmounted&&!S.value&&!T.value){let g=new Error(`Async component timed out after ${s}ms.`);m(g),T.value=g}},s)),p().then(()=>{E.isUnmounted||(S.value=!0,E.parent&&Br(E.parent.vnode)&&E.parent.update())}).catch(g=>{if(E.isUnmounted){c=null;return}m(g),T.value=g}),()=>{if(S.value&&u)return ns(u,E);if(T.value&&o)return be(o,{error:T.value});if(n&&!b.value)return ns(n,E)}}})}function ns(e,t){let{ref:n,props:o,children:r,ce:i}=t.vnode,s=be(e,o,r);return s.ref=n,s.ce=i,delete t.vnode.ce,s}var Br=e=>e.type.__isKeepAlive,Sv={name:"KeepAlive",__isKeepAlive:!0,props:{include:[String,RegExp,Array],exclude:[String,RegExp,Array],max:[String,Number]},setup(e,{slots:t}){let n=qe(),o=n.ctx;if(!o.renderer)return()=>{let b=t.default&&t.default();return b&&b.length===1?b[0]:b};let r=new Map,i=new Set,s=null,a=n.suspense,{renderer:{p:l,m:c,um:u,o:{createElement:f}}}=o,d=f("div");o.activate=(b,v,y,g,D)=>{let I=b.component;c(b,v,y,0,a),l(I.vnode,b,v,y,I,a,g,b.slotScopeIds,D),Oe(()=>{I.isDeactivated=!1,I.a&&In(I.a);let x=b.props&&b.props.onVnodeMounted;x&&it(x,I.parent,b)},a)},o.deactivate=b=>{let v=r.get(b.key==null?b.type:b.key);if(!v||v.component!==b.component)return!1;let y=b.component;return ds(y.m),ds(y.a),c(b,d,null,1,a),Oe(()=>{y.da&&In(y.da);let g=b.props&&b.props.onVnodeUnmounted;g&&it(g,y.parent,b),y.isDeactivated=!0},a),!0};function p(b){os(b),u(b,n,a,!0)}function E(b){r.forEach((v,y)=>{let g=ys(dn(v)?v.type.__asyncResolved||{}:v.type);g&&!b(g)&&m(y)})}function m(b){let v=r.get(b);v&&(!s||!Vt(v,s))?p(v):s&&(os(s),v&&os(v)),r.delete(b),i.delete(b)}Uo(()=>[e.include,e.exclude],([b,v])=>{b&&E(y=>Ar(b,y)),v&&E(y=>!Ar(v,y))},{flush:"post",deep:!0});let S=null,T=()=>{if(S!=null)if(hs(n.subTree.type)){let b=()=>{let v=rs(n.subTree);v.component&&r.set(S,v)};n.subTree.suspense.pendingBranch?Oe(b,n.subTree.suspense):b()}else r.set(S,rs(n.subTree))};return Hr(T),Os(T),Ll(()=>{r.forEach(b=>{let{subTree:v,suspense:y}=n,g=rs(v);if(b.type===g.type&&b.key===g.key){os(g);let D=g.component.da;D&&Oe(D,y);return}p(b)})}),()=>{if(S=null,!t.default)return s=null;let b=t.default(),v=b[0];if(b.length>1)return s=null,b;if(!gn(v)||!(v.shapeFlag&4)&&!(v.shapeFlag&128))return s=null,v;let y=rs(v);if(y.type===Te)return s=null,y;let g=y.type,D=ys(dn(y)?y.type.__asyncResolved||{}:g),{include:I,exclude:x,max:N}=e;if(I&&(!D||!Ar(I,D))||x&&D&&Ar(x,D))return y.shapeFlag&=-257,s=y,v;let C=y.key==null?g:y.key,P=r.get(C);return y.el&&(y=en(y),v.shapeFlag&128&&(v.ssContent=y)),S=C,P?(y.el=P.el,y.component=P.component,y.transition&&Pt(y,y.transition),y.shapeFlag|=512,i.delete(C),i.add(C)):(i.add(C),N&&i.size>parseInt(N,10)&&m(i.values().next().value)),y.shapeFlag|=256,s=y,hs(v.type)?v:y}}},xv=Sv;function Ar(e,t){return H(e)?e.some(n=>Ar(n,t)):z(e)?e.split(",").includes(t):jf(e)?(e.lastIndex=0,e.test(t)):!1}function Tv(e,t){op(e,"a",t)}function wv(e,t){op(e,"da",t)}function op(e,t,n=We){let o=e.__wdc||(e.__wdc=()=>{let r=n;for(;r;){if(r.isDeactivated)return;r=r.parent}return e()});if(Vr(t,o,n),n){let r=n.parent;for(;r&&r.parent;)Br(r.parent.vnode)&&Ov(o,t,n,r),r=r.parent}}function Ov(e,t,n,o){let r=Vr(t,e,o,!0),i=Vr("um",()=>mr(o[t],r),n);i.flags=16}function os(e){e.shapeFlag&=-257,e.shapeFlag&=-513}function rs(e){return e.shapeFlag&128?e.ssContent:e}function Vr(e,t,n=We,o=!1){if(n){let r=n[e]||(n[e]=[]),i=t.__weh||(t.__weh=(...s)=>{It();let a=Is(n),l=Nt(t,n,e,s);return a(),kt(),l});return o?r.unshift(i):r.push(i),i}}var vn=e=>(t,n=We)=>{(!lo||e==="sp")&&Vr(e,(...o)=>t(...o),n)},Cv=vn("bm"),Hr=vn("m"),Ml=vn("bu"),Os=vn("u"),Ll=vn("bum"),jr=vn("um"),Av=vn("sp"),Dv=vn("rtg"),Iv=vn("rtc");function kv(e,t=We){Vr("ec",e,t)}var $l="components",Rv="directives";function Vv(e,t){return Fl($l,e,!0,t)||e}var rp=Symbol.for("v-ndc");function Pv(e){return z(e)?Fl($l,e,!1)||e:e||rp}function Mv(e){return Fl(Rv,e)}function Fl(e,t,n=!0,o=!1){let r=Ke||We;if(r){let i=r.type;if(e===$l){let a=ys(i,!1);if(a&&(a===t||a===ce(t)||a===Dt(ce(t))))return i}let s=$u(r[e]||i[e],t)||$u(r.appContext[e],t);return!s&&o?i:s}}function $u(e,t){return e&&(e[t]||e[ce(t)]||e[Dt(ce(t))])}function Lv(e,t,n,o){let r,i=n&&n[o],s=H(e);if(s||z(e)){let a=s&&Et(e),l=!1,c=!1;a&&(l=!Ue(e),c=tt(e),e=Tr(e)),r=new Array(e.length);for(let u=0,f=e.length;u<f;u++)r[u]=t(l?c?un(_t(e[u])):_t(e[u]):e[u],u,void 0,i&&i[u])}else if(typeof e=="number")if(!Number.isInteger(e)||e<0)r=[];else{r=new Array(e);for(let a=0;a<e;a++)r[a]=t(a+1,a,void 0,i&&i[a])}else if(se(e))if(e[Symbol.iterator])r=Array.from(e,(a,l)=>t(a,l,void 0,i&&i[l]));else{let a=Object.keys(e);r=new Array(a.length);for(let l=0,c=a.length;l<c;l++){let u=a[l];r[l]=t(e[u],u,l,i&&i[l])}}else r=[];return n&&(n[o]=r),r}function $v(e,t){for(let n=0;n<t.length;n++){let o=t[n];if(H(o))for(let r=0;r<o.length;r++)e[o[r].name]=o[r].fn;else o&&(e[o.name]=o.key?(...r)=>{let i=o.fn(...r);return i&&(i.key=o.key),i}:o.fn)}return e}function Fv(e,t,n,o,r,i){if(n==null&&(n={}),Ke.ce||Ke.parent&&dn(Ke.parent)&&Ke.parent.ce){let c=i!=null&&n.key==null?J({},n,{key:i}):n,u=Object.keys(c).length>0;return t!=="default"&&(c.name=t),Mr(),gs(Ve,null,[be("slot",c,o&&o())],u?-2:64)}let s=e[t];s&&s._c&&(s._d=!1);let a=mn.length;Mr();let l;try{let c=s&&Ul(s(n)),u=n.key||i||c&&c.key;l=gs(Ve,{key:(u&&!De(u)?u:`_${t}`)+(!c&&o?"_fb":"")},c||(o?o():[]),c&&e._===1?64:-2)}catch(c){for(let u=mn.length;u>a;u--)Ds();throw c}finally{s&&s._c&&(s._d=!0)}return!r&&l.scopeId&&(l.slotScopeIds=[l.scopeId+"-s"]),l}function Ul(e){return e.some(t=>gn(t)?!(t.type===Te||t.type===Ve&&!Ul(t.children)):!0)?e:null}function Uv(e,t){let n={};for(let o in e)n[t&&/[A-Z]/.test(o)?`on:${o}`:ln(o)]=e[o];return n}var xl=e=>e?Cp(e)?Wr(e):xl(e.parent):null;var Dr=J(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>xl(e.parent),$root:e=>xl(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>e.type,$forceUpdate:e=>e.f||(e.f=()=>{bs(e.update)}),$nextTick:e=>e.n||(e.n=Fr.bind(e.proxy)),$watch:e=>Ie});var yl=(e,t)=>e!==ee&&!e.__isScriptSetup&&le(e,t),Tl={get({_:e},t){if(t==="__v_skip")return!0;let{ctx:n,setupState:o,data:r,props:i,accessCache:s,type:a,appContext:l}=e;if(t[0]!=="$"){let d=s[t];if(d!==void 0)switch(d){case 1:return o[t];case 2:return r[t];case 4:return n[t];case 3:return i[t]}else{if(yl(o,t))return s[t]=1,o[t];if(le(i,t))return s[t]=3,i[t];if(n!==ee&&le(n,t))return s[t]=4,n[t];s[t]=0}}let c=Dr[t],u,f;if(c)return t==="$attrs"&&je(e.attrs,"get",""),c(e);if((u=a.__cssModules)&&(u=u[t]))return u;if(n!==ee&&le(n,t))return s[t]=4,n[t];if(f=l.config.globalProperties,le(f,t))return f[t]},set({_:e},t,n){let{data:o,setupState:r,ctx:i}=e;return yl(r,t)?(r[t]=n,!0):le(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(i[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:o,appContext:r,props:i,type:s}},a){let l;return!!(n[a]||yl(t,a)||le(i,a)||le(o,a)||le(Dr,a)||le(r.config.globalProperties,a)||(l=s.__cssModules)&&l[a])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:le(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}},Bv=J({},Tl,{get(e,t){if(t!==Symbol.unscopables)return Tl.get(e,t,e)},has(e,t){return t[0]!=="_"&&!Xf(t)}});function Hv(){return null}function jv(){return null}function Wv(e){}function Kv(e){}function Xv(){return null}function zv(){}function Gv(e,t){return null}function qv(){return ip("useSlots").slots}function Jv(){return ip("useAttrs").attrs}function ip(e){let t=qe();return t.setupContext||(t.setupContext=Rp(t))}function wl(e){return H(e)?e.reduce((t,n)=>(t[n]=null,t),{}):e}function Yv(e,t){let n=wl(e);for(let o in t){if(o.startsWith("__skip"))continue;let r=n[o];r?H(r)||Z(r)?r=n[o]={type:r,default:t[o]}:r.default=t[o]:r===null&&(r=n[o]={default:t[o]}),r&&t[`__skip_${o}`]&&(r.skipFactory=!0)}return n}function Qv(e,t){return!e||!t?e||t:H(e)&&H(t)?e.concat(t):J({},wl(e),wl(t))}function Zv(e,t){let n={};for(let o in e)t.includes(o)||Object.defineProperty(n,o,{enumerable:!0,get:()=>e[o]});return n}function eE(e){let t=qe(),n=lo,o=e();$r(),n&&Mn(!1);let r=()=>{Is(t),n&&Mn(!0)},i=()=>{qe()!==t&&t.scope.off(),$r(),n&&Mn(!1)};return Pi(o)&&(o=o.catch(s=>{throw r(),Promise.resolve().then(()=>Promise.resolve().then(i)),s})),[o,()=>{r(),Promise.resolve().then(i)}]}function sp(){return{app:null,config:{isNativeTag:Dn,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}var tE=0;function nE(e,t){return function(o,r=null){Z(o)||(o=J({},o)),r!=null&&!se(r)&&(r=null);let i=sp(),s=new WeakSet,a=[],l=!1,c=i.app={_uid:tE++,_component:o,_props:r,_container:null,_context:i,_instance:null,version:Lp,get config(){return i.config},set config(u){},use(u,...f){return s.has(u)||(u&&Z(u.install)?(s.add(u),u.install(c,...f)):Z(u)&&(s.add(u),u(c,...f))),c},mixin(u){return c},component(u,f){return f?(i.components[u]=f,c):i.components[u]},directive(u,f){return f?(i.directives[u]=f,c):i.directives[u]},mount(u,f,d){if(!l){let p=c._ceVNode||be(o,r);return p.appContext=i,d===!0?d="svg":d===!1&&(d=void 0),f&&t?t(p,u):e(p,u,d),l=!0,c._container=u,u.__vue_app__=c,Wr(p.component)}},onUnmount(u){a.push(u)},unmount(){l&&(Nt(a,c._instance,16),e(null,c._container),delete c._container.__vue_app__)},provide(u,f){return i.provides[u]=f,c},runWithContext(u){let f=io;io=c;try{return u()}finally{io=f}}};return c}}var io=null;function oE(e,t,n=ee){let o=qe(),r=ce(t),i=ze(t),s=ap(e,r),a=Qi((l,c)=>{let u,f=ee,d;return Qu(()=>{let p=e[r];ke(u,p)&&(u=p,c())}),{get(){return l(),n.get?n.get(u):u},set(p){let E=n.set?n.set(p):p;if(!ke(E,u)&&!(f!==ee&&ke(p,f)))return;let m=o.vnode.props,S=!!(m&&(t in m||r in m||i in m)&&(`onUpdate:${t}`in m||`onUpdate:${r}`in m||`onUpdate:${i}`in m));S||(u=p,c()),o.emit(`update:${t}`,E),ke(p,f)&&(ke(p,E)&&!ke(E,d)||S&&f!==ee&&!ke(E,u))&&c(),f=p,d=E}}});return a[Symbol.iterator]=()=>{let l=0;return{next(){return l<2?{value:l++?s||ee:a,done:!1}:{done:!0}}}},a}var ap=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${ce(t)}Modifiers`]||e[`${ze(t)}Modifiers`];function rE(e,t,...n){if(e.isUnmounted)return;let o=e.vnode.props||ee,r=n,i=t.startsWith("update:"),s=i&&ap(o,t.slice(7));s&&(s.trim&&(r=n.map(u=>z(u)?u.trim():u)),s.number&&(r=r.map(qn)));let a,l=o[a=ln(t)]||o[a=ln(ce(t))];!l&&i&&(l=o[a=ln(ze(t))]),l&&Nt(l,e,6,r);let c=o[a+"Once"];if(c){if(!e.emitted)e.emitted={};else if(e.emitted[a])return;e.emitted[a]=!0,Nt(c,e,6,r)}}function iE(e,t,n=!1){let o=t.emitsCache,r=o.get(e);if(r!==void 0)return r;let i=e.emits,s={};return!i&&!!1?(se(e)&&o.set(e,null),null):(H(i)?i.forEach(l=>s[l]=null):J(s,i),se(e)&&o.set(e,s),s)}function Cs(e,t){return!e||!zt(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),le(e,t[0].toLowerCase()+t.slice(1))||le(e,ze(t))||le(e,t))}function ss(e){let{type:t,vnode:n,proxy:o,withProxy:r,propsOptions:[i],slots:s,attrs:a,emit:l,render:c,renderCache:u,props:f,data:d,setupState:p,ctx:E,inheritAttrs:m}=e,S=kr(e),T,b;try{if(n.shapeFlag&4){let g=r||o,D=g;T=st(c.call(D,g,u,f,p,d,E)),b=a}else{let g=t;T=st(g.length>1?g(f,{attrs:a,slots:s,emit:l}):g(f,null)),b=t.props?a:sE(a)}}catch(g){mn.length=0,fo(g,e,1),T=be(Te)}let v=T,y;if(b&&m!==!1){let g=Object.keys(b),{shapeFlag:D}=v;g.length&&D&7&&(i&&g.some(Oo)&&(b=aE(b,i)),v=en(v,b,!1,!0))}if(n.dirs&&(v=en(v,null,!1,!0),v.dirs=v.dirs?v.dirs.concat(n.dirs):n.dirs),n.transition){let g=xs(v.type)&&fs(v)||v;Pt(g,n.transition)}return T=v,kr(S),T}function Bl(e,t=!0){let n;for(let o=0;o<e.length;o++){let r=e[o];if(gn(r)){if(r.type!==Te||r.children==="v-if"){if(n)return;n=r}}else return}return n}var sE=e=>{let t;for(let n in e)(n==="class"||n==="style"||zt(n))&&((t||(t={}))[n]=e[n]);return t},aE=(e,t)=>{let n={};for(let o in e)(!Oo(o)||!(o.slice(9)in t))&&(n[o]=e[o]);return n};function lE(e,t,n){let{props:o,children:r,component:i}=e,{props:s,children:a,patchFlag:l}=t,c=i.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&l>=0){if(l&1024)return!0;if(l&16)return o?Fu(o,s,c):!!s;if(l&8){let u=t.dynamicProps;for(let f=0;f<u.length;f++){let d=u[f];if(lp(s,o,d)&&!Cs(c,d))return!0}}}else return(r||a)&&(!a||!a.$stable)?!0:o===s?!1:o?s?Fu(o,s,c):!0:!!s;return!1}function Fu(e,t,n){let o=Object.keys(t);if(o.length!==Object.keys(e).length)return!0;for(let r=0;r<o.length;r++){let i=o[r];if(!le(e,i)||lp(t,e,i)&&!Cs(n,i))return!0}return!1}function lp(e,t,n){let o=e[n],r=t[n];return n==="style"&&se(o)&&se(r)?!rt(o,r):o!==r}function As({vnode:e,parent:t,suspense:n},o){for(;t;){let r=t.subTree;if(r.suspense&&r.suspense.activeBranch===e&&(r.suspense.vnode.el=r.el=o,e=r),r===e)(e=t.vnode).el=o,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=o)}var cp={},fp=()=>Object.create(cp),up=e=>Object.getPrototypeOf(e)===cp;function cE(e,t,n,o=!1){let r={},i=fp();e.propsDefaults=Object.create(null),pp(e,t,r,i);for(let s in e.propsOptions[0])s in r||(r[s]=void 0);n?e.props=o?r:Gi(r):e.type.props?e.props=r:e.props=i,e.attrs=i}function fE(e,t,n,o){let{props:r,attrs:i,vnode:{patchFlag:s}}=e,a=Q(r),[l]=e.propsOptions,c=!1;if((o||s>0)&&!(s&16)){if(s&8){let u=e.vnode.dynamicProps;for(let f=0;f<u.length;f++){let d=u[f];if(Cs(e.emitsOptions,d))continue;let p=t[d];if(l)if(le(i,d))p!==i[d]&&(i[d]=p,c=!0);else{let E=ce(d);r[E]=Ol(l,a,E,p,e,!1)}else p!==i[d]&&(i[d]=p,c=!0)}}}else{pp(e,t,r,i)&&(c=!0);let u;for(let f in a)(!t||!le(t,f)&&((u=ze(f))===f||!le(t,u)))&&(l?n&&(n[f]!==void 0||n[u]!==void 0)&&(r[f]=Ol(l,a,f,void 0,e,!0)):delete r[f]);if(i!==a)for(let f in i)(!t||!le(t,f))&&(delete i[f],c=!0)}c&&qt(e.attrs,"set","")}function pp(e,t,n,o){let[r,i]=e.propsOptions,s=!1,a;if(t)for(let l in t){if(Ft(l))continue;let c=t[l],u;r&&le(r,u=ce(l))?!i||!i.includes(u)?n[u]=c:(a||(a={}))[u]=c:Cs(e.emitsOptions,l)||(!(l in o)||c!==o[l])&&(o[l]=c,s=!0)}if(i){let l=Q(n),c=a||ee;for(let u=0;u<i.length;u++){let f=i[u];n[f]=Ol(r,l,f,c[f],e,!le(c,f))}}return s}function Ol(e,t,n,o,r,i){let s=e[n];if(s!=null){let a=le(s,"default");if(a&&o===void 0){let l=s.default;if(s.type!==Function&&!s.skipFactory&&Z(l)){let{propsDefaults:c}=r;if(n in c)o=c[n];else{let u=Is(r);o=c[n]=l.call(null,t),u()}}else o=l;r.ce&&r.ce._setProp(n,o)}s[0]&&(i&&!a?o=!1:s[1]&&(o===""||o===ze(n))&&(o=!0))}return o}function uE(e,t,n=!1){let o=t.propsCache,r=o.get(e);if(r)return r;let i=e.props,s={},a=[];if(!i&&!!1)return se(e)&&o.set(e,An),An;if(H(i))for(let u=0;u<i.length;u++){let f=ce(i[u]);Uu(f)&&(s[f]=ee)}else if(i)for(let u in i){let f=ce(u);if(Uu(f)){let d=i[u],p=s[f]=H(d)||Z(d)?{type:d}:J({},d),E=p.type,m=!1,S=!0;if(H(E))for(let T=0;T<E.length;++T){let b=E[T],v=Z(b)&&b.name;if(v==="Boolean"){m=!0;break}else v==="String"&&(S=!1)}else m=Z(E)&&E.name==="Boolean";p[0]=m,p[1]=S,(m||le(p,"default"))&&a.push(f)}}let c=[s,a];return se(e)&&o.set(e,c),c}function Uu(e){return e[0]!=="$"&&!Ft(e)}var Hl=e=>e==="_"||e==="_ctx"||e==="$stable",jl=e=>H(e)?e.map(st):[st(e)],pE=(e,t,n)=>{if(t._n)return t;let o=Rl((...r)=>jl(t(...r)),n);return o._c=!1,o},dp=(e,t,n)=>{let o=e._ctx;for(let r in e){if(Hl(r))continue;let i=e[r];if(Z(i))t[r]=pE(r,i,o);else if(i!=null){let s=jl(i);t[r]=()=>s}}},hp=(e,t)=>{let n=jl(t);e.slots.default=()=>n},mp=(e,t,n)=>{for(let o in t)(n||!Hl(o))&&(e[o]=t[o])},dE=(e,t,n)=>{let o=e.slots=fp();if(e.vnode.shapeFlag&32){let r=t._;r?(mp(o,t,n),n&&Li(o,"_",r,!0)):dp(t,o)}else t&&hp(e,t)},hE=(e,t,n)=>{let{vnode:o,slots:r}=e,i=!0,s=ee;if(o.shapeFlag&32){let a=t._;a?n&&a===1?i=!1:mp(r,t,n):(i=!t.$stable,dp(t,r)),s=t}else t&&(hp(e,t),s={default:1});if(i)for(let a in r)!Hl(a)&&s[a]==null&&delete r[a]};function mE(){let e=[]}var Oe=ms;function Wl(e){return gp(e)}function Kl(e){return gp(e,av)}function gp(e,t){mE();let n=vr();n.__VUE__=!0;let{insert:o,remove:r,patchProp:i,createElement:s,createText:a,createComment:l,setText:c,setElementText:u,parentNode:f,nextSibling:d,setScopeId:p=Ie,insertStaticContent:E}=e,m=(h,_,O,V=null,A=null,R=null,U=void 0,F=null,$=!!_.dynamicChildren)=>{if(h===_)return;h&&!Vt(h,_)&&(V=vi(h),et(h,A,R,!0),h=null),_.patchFlag===-2&&($=!1,_.dynamicChildren=null),_.dynamicChildren&&h&&h.dynamicChildren&&h.dynamicChildren.hasOnce&&(_.dynamicChildren===An&&(_.dynamicChildren=[]),_.dynamicChildren.hasOnce=!0);let{type:k,ref:X,shapeFlag:B}=_;switch(k){case Pn:S(h,_,O,V);break;case Te:T(h,_,O,V);break;case hn:h==null&&b(_,O,V,U);break;case Ve:L(h,_,O,V,A,R,U,F,$);break;default:B&1?D(h,_,O,V,A,R,U,F,$):B&6?M(h,_,O,V,A,R,U,F,$):(B&64||B&128)&&k.process(h,_,O,V,A,R,U,F,$,bo)}X!=null&&A?Lo(X,h&&h.ref,R,_||h,!_):X==null&&h&&h.ref!=null&&Lo(h.ref,null,R,h,!0)},S=(h,_,O,V)=>{if(h==null)o(_.el=a(_.children),O,V);else{let A=_.el=h.el;_.children!==h.children&&c(A,_.children)}},T=(h,_,O,V)=>{h==null?o(_.el=l(_.children||""),O,V):_.el=h.el},b=(h,_,O,V)=>{[h.el,h.anchor]=E(h.children,_,O,V,h.el,h.anchor)},v=(h,_,O,V)=>{if(_.children!==h.children){let A=d(h.anchor);g(h),[_.el,_.anchor]=E(_.children,O,A,V)}else _.el=h.el,_.anchor=h.anchor},y=({el:h,anchor:_},O,V)=>{let A;for(;h&&h!==_;)A=d(h),o(h,O,V),h=A;o(_,O,V)},g=({el:h,anchor:_})=>{let O;for(;h&&h!==_;)O=d(h),r(h),h=O;r(_)},D=(h,_,O,V,A,R,U,F,$)=>{if(_.type==="svg"?U="svg":_.type==="math"&&(U="mathml"),h==null)I(_,O,V,A,R,U,F,$);else{let k=h.el&&h.el._isVueCE?h.el:null;try{k&&k._beginPatch(),C(h,_,A,R,U,F,$)}finally{k&&k._endPatch()}}},I=(h,_,O,V,A,R,U,F)=>{let $,k,{props:X,shapeFlag:B,transition:K,dirs:G}=h;if($=h.el=s(h.type,R,X&&X.is,X),B&8?u($,h.children):B&16&&N(h.children,$,null,V,A,bl(h,R),U,F),G&&Yt(h,null,V,"created"),x($,h,h.scopeId,U,V),X){for(let ge in X)ge!=="value"&&!Ft(ge)&&i($,ge,null,X[ge],R,V);"value"in X&&i($,"value",null,X.value,R),(k=X.onVnodeBeforeMount)&&it(k,V,h)}G&&Yt(h,null,V,"beforeMount");let fe=vp(A,K);fe?K.beforeEnter($):K&&!K.persisted&&($[Al]=!0),o($,_,O),((k=X&&X.onVnodeMounted)||fe||G)&&Oe(()=>{let de;k&&it(k,V,h),fe&&K.enter($),G&&Yt(h,null,V,"mounted")},A)},x=(h,_,O,V,A)=>{if(O&&p(h,O),V)for(let R=0;R<V.length;R++)p(h,V[R]);if(A){let R=A.subTree;if(_===R||hs(R.type)&&(R.ssContent===_||R.ssFallback===_)){let U=A.vnode;x(h,U,U.scopeId,U.slotScopeIds,A.parent)}}},N=(h,_,O,V,A,R,U,F,$=0)=>{for(let k=$;k<h.length;k++){let X=h[k]=F?pn(h[k]):st(h[k]);m(null,X,_,O,V,A,R,U,F)}},C=(h,_,O,V,A,R,U)=>{let F=_.el=h.el,{patchFlag:$,dynamicChildren:k,dirs:X}=_;$|=h.patchFlag&16;let B=h.props||ee,K=_.props||ee,G;if(O&&no(O,!1),(G=K.onVnodeBeforeUpdate)&&it(G,O,_,h),X&&Yt(_,h,O,"beforeUpdate"),O&&no(O,!0),k&&(!h.dynamicChildren||h.dynamicChildren.length!==k.length)&&($=0,U=!1,k=null),(B.innerHTML&&K.innerHTML==null||B.textContent&&K.textContent==null)&&u(F,""),k?P(h.dynamicChildren,k,F,O,V,bl(_,A),R):U||me(h,_,F,null,O,V,bl(_,A),R,!1),$>0){if($&16)w(F,B,K,O,A);else if($&2&&B.class!==K.class&&i(F,"class",null,K.class,A),$&4&&i(F,"style",B.style,K.style,A),$&8){let fe=_.dynamicProps;for(let ge=0;ge<fe.length;ge++){let de=fe[ge],Ae=B[de],Fe=K[de];(Fe!==Ae||de==="value")&&i(F,de,Ae,Fe,A,O)}}$&1&&h.children!==_.children&&u(F,_.children)}else!U&&k==null&&w(F,B,K,O,A);((G=K.onVnodeUpdated)||X)&&Oe(()=>{G&&it(G,O,_,h),X&&Yt(_,h,O,"updated")},V)},P=(h,_,O,V,A,R,U)=>{for(let F=0;F<_.length;F++){let $=h[F],k=_[F],X=$.el||$o($),B=X&&($.type===Ve||!Vt($,k)||$.shapeFlag&198)?f(X):O;m($,k,B,null,V,A,R,U,!0)}},w=(h,_,O,V,A)=>{if(_!==O){if(_!==ee)for(let R in _)!Ft(R)&&!(R in O)&&i(h,R,_[R],null,A,V);for(let R in O){if(Ft(R))continue;let U=O[R],F=_[R];U!==F&&R!=="value"&&i(h,R,F,U,A,V)}"value"in O&&i(h,"value",_.value,O.value,A)}},L=(h,_,O,V,A,R,U,F,$)=>{let k=_.el=h?h.el:a(""),X=_.anchor=h?h.anchor:a(""),{patchFlag:B,dynamicChildren:K,slotScopeIds:G}=_;G&&(F=F?F.concat(G):G),h==null?(o(k,O,V),o(X,O,V),N(_.children||[],O,X,A,R,U,F,$)):B>0&&B&64&&K&&h.dynamicChildren&&h.dynamicChildren.length===K.length?(P(h.dynamicChildren,K,O,A,R,U,F),(_.key!=null||A&&_===A.subTree)&&Xl(h,_,!0)):me(h,_,O,X,A,R,U,F,$)},M=(h,_,O,V,A,R,U,F,$)=>{_.slotScopeIds=F,h==null?_.shapeFlag&512?A.ctx.activate(_,O,V,U,$):W(_,O,V,A,R,U,$):j(h,_,$)},W=(h,_,O,V,A,R,U)=>{let F=h.component=Op(h,V,A);if(Br(h)&&(F.ctx.renderer=bo),Ap(F,!1,U),F.asyncDep){if(A&&A.registerDep(F,ae,U,R),!h.el){let $=F.subTree=be(Te);T(null,$,_,O),h.placeholder=$.el}}else ae(F,h,_,O,A,R,U)},j=(h,_,O)=>{let V=_.component=h.component;if(lE(h,_,O))if(V.asyncDep&&!V.asyncResolved){_.el=h.el,_.placeholder=h.placeholder,pe(V,_,O);return}else V.next=_,V.update();else _.el=h.el,_.placeholder=h.placeholder,V.vnode=_},ae=(h,_,O,V,A,R,U)=>{let F=()=>{if(h.isMounted){let{next:B,bu:K,u:G,parent:fe,vnode:ge}=h;{let ht=Ep(h);if(ht){B&&(B.el=ge.el,pe(h,B,U)),ht.asyncDep.then(()=>{let nn=()=>{h.job.flags&8||(A&&A.pendingBranch?Oe(nn,A):k())};nn.flags=48,Oe(nn,A)});return}}let de=B,Ae;no(h,!1),B?(B.el=ge.el,pe(h,B,U)):B=ge,K&&In(K),(Ae=B.props&&B.props.onVnodeBeforeUpdate)&&it(Ae,fe,B,ge),no(h,!0);let Fe=ss(h),Ot=h.subTree;h.subTree=Fe,m(Ot,Fe,f(Ot.el||$o(Ot)),vi(Ot),h,A,R),B.el=Fe.el,de===null&&As(h,Fe.el),G&&Oe(G,A),(Ae=B.props&&B.props.onVnodeUpdated)&&Oe(()=>it(Ae,fe,B,ge),A)}else{let B,{el:K,props:G}=_,{bm:fe,m:ge,parent:de,root:Ae,type:Fe}=h,Ot=dn(_);if(no(h,!1),fe&&In(fe),!Ot&&(B=G&&G.onVnodeBeforeMount)&&it(B,de,_),no(h,!0),K&&ya){let ht=()=>{h.subTree=ss(h),ya(K,h.subTree,h,A,null)};Ot&&Fe.__asyncHydrate?Fe.__asyncHydrate(K,h,ht):ht()}else{Ae.ce&&Ae.ce._hasShadowRoot()&&Ae.ce._injectChildStyle(Fe,h.parent?h.parent.type:void 0);let ht=h.subTree=ss(h);m(null,ht,O,V,h,A,R),_.el=ht.el}if(ge&&Oe(ge,A),!Ot&&(B=G&&G.onVnodeMounted)){let ht=_;Oe(()=>it(B,de,ht),A)}(_.shapeFlag&256||de&&dn(de.vnode)&&de.vnode.shapeFlag&256)&&h.a&&Oe(h.a,A),h.isMounted=!0,_=O=V=null}};h.scope.on();let $=h.effect=new fn(F);h.scope.off();let k=h.update=$.run.bind($),X=h.job=$.runIfDirty.bind($);X.i=h,X.id=h.uid,$.scheduler=()=>bs(X),no(h,!0),k()},pe=(h,_,O)=>{_.component=h;let V=h.vnode.props;h.vnode=_,h.next=null,fE(h,_.props,V,O),hE(h,_.children,O),It(),Xu(h),kt()},me=(h,_,O,V,A,R,U,F,$=!1)=>{let k=h&&h.children,X=h?h.shapeFlag:0,B=_.children,{patchFlag:K,shapeFlag:G}=_;if(K>0){if(K&128){$e(k,B,O,V,A,R,U,F,$);return}else if(K&256){ie(k,B,O,V,A,R,U,F,$);return}}G&8?(X&16&&rr(k,A,R),B!==k&&u(O,B)):X&16?G&16?$e(k,B,O,V,A,R,U,F,$):rr(k,A,R,!0):(X&8&&u(O,""),G&16&&N(B,O,V,A,R,U,F,$))},ie=(h,_,O,V,A,R,U,F,$)=>{h=h||An,_=_||An;let k=h.length,X=_.length,B=Math.min(k,X),K;for(K=0;K<B;K++){let G=_[K]=$?pn(_[K]):st(_[K]);m(h[K],G,O,null,A,R,U,F,$)}k>X?rr(h,A,R,!0,!1,B):N(_,O,V,A,R,U,F,$,B)},$e=(h,_,O,V,A,R,U,F,$)=>{let k=0,X=_.length,B=h.length-1,K=X-1;for(;k<=B&&k<=K;){let G=h[k],fe=_[k]=$?pn(_[k]):st(_[k]);if(Vt(G,fe))m(G,fe,O,null,A,R,U,F,$);else break;k++}for(;k<=B&&k<=K;){let G=h[B],fe=_[K]=$?pn(_[K]):st(_[K]);if(Vt(G,fe))m(G,fe,O,null,A,R,U,F,$);else break;B--,K--}if(k>B){if(k<=K){let G=K+1,fe=G<X?_[G].el:V;for(;k<=K;)m(null,_[k]=$?pn(_[k]):st(_[k]),O,fe,A,R,U,F,$),k++}}else if(k>K)for(;k<=B;)et(h[k],A,R,!0),k++;else{let G=k,fe=k,ge=new Map;for(k=fe;k<=K;k++){let mt=_[k]=$?pn(_[k]):st(_[k]);mt.key!=null&&ge.set(mt.key,k)}let de,Ae=0,Fe=K-fe+1,Ot=!1,ht=0,nn=new Array(Fe);for(k=0;k<Fe;k++)nn[k]=0;for(k=G;k<=B;k++){let mt=h[k];if(Ae>=Fe){et(mt,A,R,!0);continue}let Wt;if(mt.key!=null)Wt=ge.get(mt.key);else for(de=fe;de<=K;de++)if(nn[de-fe]===0&&Vt(mt,_[de])){Wt=de;break}Wt===void 0?et(mt,A,R,!0):(nn[Wt-fe]=k+1,Wt>=ht?ht=Wt:Ot=!0,m(mt,_[Wt],O,null,A,R,U,F,$),Ae++)}let df=Ot?gE(nn):An;for(de=df.length-1,k=Fe-1;k>=0;k--){let mt=fe+k,Wt=_[mt],hf=_[mt+1],mf=mt+1<X?hf.el||$o(hf):V;nn[k]===0?m(null,Wt,O,mf,A,R,U,F,$):Ot&&(de<0||k!==df[de]?ve(Wt,O,mf,2):de--)}}},ve=(h,_,O,V,A=null)=>{let{el:R,type:U,transition:F,children:$,shapeFlag:k}=h;if(k&6){ve(h.component.subTree,_,O,V);return}if(k&128){h.suspense.move(_,O,V);return}if(k&64){U.move(h,_,O,bo);return}if(U===Ve){o(R,_,O);for(let B=0;B<$.length;B++)ve($[B],_,O,V);o(h.anchor,_,O);return}if(U===hn){y(h,_,O);return}if(V!==2&&k&1&&F)if(V===0)F.persisted&&!R[bt]?o(R,_,O):(F.beforeEnter(R),o(R,_,O),Oe(()=>F.enter(R),A));else{let{leave:B,delayLeave:K,afterLeave:G}=F,fe=()=>{h.ctx.isUnmounted?r(R):o(R,_,O)},ge=()=>{let de=R._isLeaving||!!R[bt];R._isLeaving&&R[bt](!0),F.persisted&&!de?fe():B(R,()=>{fe(),G&&G()})};K?K(R,fe,ge):ge()}else o(R,_,O)},et=(h,_,O,V=!1,A=!1)=>{let{type:R,props:U,ref:F,children:$,dynamicChildren:k,shapeFlag:X,patchFlag:B,dirs:K,cacheIndex:G,memo:fe}=h;if((B===-2||k&&k.hasOnce)&&(A=!1),F!=null&&(It(),Lo(F,null,O,h,!0),kt()),G!=null&&(!h.ctx||h.ctx===_)&&(_.renderCache[G]=void 0),X&256&&_.ctx.deactivate(h))return;let ge=X&1&&K,de=!dn(h),Ae;if(de&&(Ae=U&&U.onVnodeBeforeUnmount)&&it(Ae,_,h),X&6)Am(h.component,O,V);else{if(X&128){h.suspense.unmount(O,V);return}ge&&Yt(h,null,_,"beforeUnmount"),X&64?h.type.remove(h,_,O,bo,V):k&&!k.hasOnce&&(R!==Ve||B>0&&B&64)?rr(k,_,O,!1,!0):(R===Ve&&B&384||!A&&X&16)&&rr($,_,O),V&&Ea(h)}let Fe=fe!=null&&G==null;(de&&(Ae=U&&U.onVnodeUnmounted)||ge||Fe)&&Oe(()=>{Ae&&it(Ae,_,h),ge&&Yt(h,null,_,"unmounted"),Fe&&(h.el=null)},O)},Ea=h=>{let{type:_,el:O,anchor:V,transition:A}=h,R=_===Ve;if(R&&!A){uf(O,V);return}if(_===hn){g(h),A&&!A.persisted&&A.afterLeave&&A.afterLeave();return}let U=R?Rr(h):h,F=()=>{R?f(O)&&uf(O,V):r(O),A&&!A.persisted&&A.afterLeave&&A.afterLeave()};if(U&&U.shapeFlag&1&&A&&!A.persisted){let{leave:$,delayLeave:k}=A,X=U.el,B=()=>$(X,F);k?k(X,F,B):B()}else F()},uf=(h,_)=>{let O;for(;h!==_;)O=d(h),r(h),h=O;r(_)},Am=(h,_,O)=>{let{bum:V,scope:A,job:R,subTree:U,um:F,m:$,a:k}=h;ds($),ds(k),V&&In(V),A.stop(),R?(R.flags|=8,et(U,h,_,O)):U&&(U.transition=h.vnode.transition,et(U,h,_,O)),F&&Oe(F,_);let X=()=>{h.isUnmounted=!0};X.flags=16,Oe(X,_)},rr=(h,_,O,V=!1,A=!1,R=0)=>{for(let U=R;U<h.length;U++)et(h[U],_,O,V,A)},vi=h=>{if(h.shapeFlag&6)return vi(h.component.subTree);if(h.shapeFlag&128)return h.suspense.next();let _=d(h.anchor||h.el),O=_&&_[Zu];return O?d(O):_},pf=(h,_,O)=>{let V=h&&_._vnode?void 0:h&&h.component?h.component.uid:DE();Hg(()=>{h==null?_._vnode&&et(_._vnode,null,null,!0):m(_._vnode||null,h,_,null,null,null,O),_._vnode=h},V)},bo={p:m,um:et,m:ve,r:Ea,mt:W,mc:N,pc:me,pbc:P,n:vi,o:e},_a,ya;return t&&([_a,ya]=t(bo)),{render:pf,hydrate:_a,createApp:nE(pf,_a)}}function bl({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function no({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function vp(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function Xl(e,t,n=!1){let o=e.children,r=t.children;if(H(o)&&H(r))for(let i=0;i<o.length;i++){let s=o[i],a=r[i];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=r[i]=pn(r[i]),a.el=s.el),!n&&a.patchFlag!==-2&&Xl(s,a)),a.type===Pn&&(a.patchFlag===-1&&(a=r[i]=pn(a)),a.el=s.el),a.type===Te&&!a.el&&(a.el=s.el)}}function gE(e){let t=e.slice(),n=[0],o,r,i,s,a,l=e.length;for(o=0;o<l;o++){let c=e[o];if(c!==0){if(r=n[n.length-1],e[r]<c){t[o]=r,n.push(o);continue}for(i=0,s=n.length-1;i<s;)a=i+s>>1,e[n[a]]<c?i=a+1:s=a;c<e[n[i]]&&(i>0&&(t[o]=n[i-1]),n[i]=o)}}for(i=n.length,s=n[i-1];i-- >0;)n[i]=s,s=t[s];return n}function Ep(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Ep(t)}function ds(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function $o(e){if(e.placeholder)return e.placeholder;let t=e.component;if(t)return $o(t.subTree);let n=e.suspense;return n&&n.activeBranch?$o(n.activeBranch):null}var hs=e=>e.__isSuspense,Cl=0,Al=Symbol("_deferredEnter"),vE={name:"Suspense",__isSuspense:!0,process(e,t,n,o,r,i,s,a,l,c){if(e==null)_E(t,n,o,r,i,s,a,l,c);else{let u=e.suspense;if(i&&i.deps>0&&!i.isHydrating){let f=u.parentComponent;if(!!f&&f.suspense===i&&f.suspenseId!==i.pendingId?i.pendingBranch&&!Vt(t.ssContent,u.pendingBranch||u.activeBranch):!u.isInFallback){t.suspense=u,u.vnode=t,t.el=e.el;return}}yE(e,t,n,o,r,s,a,l,c)}},hydrate:bE,normalize:NE},EE=vE;function Pr(e,t){let n=e.props&&e.props[t];Z(n)&&n()}function Bu(e){let t=[];Dl(e,t,!0),t.length&&Zt(t)}function Dl(e,t,n){let{el:o,transition:r,children:i,shapeFlag:s}=e;if(s&6){Dl(e.component.subTree,t,n);return}if(!(s&192)&&(s&1&&(!n&&o&&o[Al]&&(o[Al]=void 0,r&&!r.persisted&&(r.beforeEnter(o),t.push(()=>r.enter(o)))),n=!1),s&16))for(let a=0;a<i.length;a++)Dl(i[a],t,n)}function _E(e,t,n,o,r,i,s,a,l){let{p:c,o:{createElement:u}}=l,f=u("div"),d=e.suspense=_p(e,r,o,t,f,n,i,s,a,l);c(null,d.pendingBranch=e.ssContent,f,null,o,d,i,s),d.deps>0?(Pr(e,"onPending"),Pr(e,"onFallback"),c(null,e.ssFallback,t,n,o,null,i,s),Fo(d,e.ssFallback)):d.resolve(!1,!0)}function yE(e,t,n,o,r,i,s,a,{p:l,um:c,o:{createElement:u}}){let f=t.suspense=e.suspense;f.vnode=t,t.el=e.el;let d=t.ssContent,p=t.ssFallback,{activeBranch:E,pendingBranch:m,isInFallback:S,isHydrating:T}=f;if(m)f.pendingBranch=d,Vt(m,d)?(f.deps++,l(m,d,T?n:f.hiddenContainer,null,r,f,i,s,a),f.deps--,f.deps<=0?f.resolve():S&&!T&&!f.isFallbackMountPending&&(l(E,p,n,o,r,null,i,s,a),Fo(f,p))):(f.pendingId=Cl++,T?(f.isHydrating=!1,f.activeBranch=m):c(m,r,f),f.deps=0,yp(f),f.hiddenContainer=u("div"),S?(l(null,d,f.hiddenContainer,null,r,f,i,s,a),f.deps<=0?f.resolve():f.isFallbackMountPending||(l(E,p,n,o,r,null,i,s,a),Fo(f,p))):E&&Vt(E,d)?(l(E,d,n,o,r,f,i,s,a),f.resolve(!0)):(l(null,d,f.hiddenContainer,null,r,f,i,s,a),f.deps<=0&&f.resolve()));else if(E&&Vt(E,d))l(E,d,n,o,r,f,i,s,a),Fo(f,d);else if(Pr(t,"onPending"),f.pendingBranch=d,f.pendingId=Cl++,l(null,d,f.hiddenContainer,null,r,f,i,s,a),f.deps<=0)f.resolve();else{let{timeout:b}=f;b>0?f.timeoutTimer=setTimeout(()=>{f.timeoutTimer=void 0,f.fallback(f.vnode.ssFallback)},b):b===0&&f.fallback(p)}}function _p(e,t,n,o,r,i,s,a,l,c,u=!1){let{p:f,m:d,um:p,n:E,o:{parentNode:m,remove:S}}=c,T,b=SE(e);b&&t&&t.pendingBranch&&(T=t.pendingId,t.deps++);let v=e.props?Ao(e.props.timeout):void 0,y=i,g={vnode:e,parent:t,parentComponent:n,namespace:s,container:o,hiddenContainer:r,deps:0,pendingId:Cl++,timeout:typeof v=="number"?v:-1,timeoutTimer:void 0,activeBranch:null,isFallbackMountPending:!1,pendingBranch:null,isInFallback:!u,isHydrating:u,isUnmounted:!1,effects:[],resolve(D=!1,I=!1){let{vnode:x,activeBranch:N,pendingBranch:C,pendingId:P,effects:w,parentComponent:L,container:M,isInFallback:W}=g,j=g.parent;for(;j&&!j.pendingBranch;)j=j.parent;let ae=!1;if(g.isHydrating)g.isHydrating=!1;else if(!D){ae=N&&C.transition&&C.transition.mode==="out-in";let me=!1;ae&&(N.transition.afterLeave=()=>{if(P===g.pendingId&&!g.isUnmounted){Bu(C),d(C,M,i===y&&!me?E(N):i,0);let ie=!1;if(j){let $e=M,ve;for(;ve=m($e);)$e=ve;ie=$e===j.hiddenContainer}ie||Zt(w),W&&x.ssFallback&&(x.ssFallback.el=null)}}),N&&!g.isFallbackMountPending&&(m(N.el||$o(N))===M&&(i=E(N),me=!0),p(N,L,g,!0),!ae&&W&&x.ssFallback&&Oe(()=>x.ssFallback.el=null,g)),ae||(Bu(C),d(C,M,i,0))}clearTimeout(g.timeoutTimer),g.timeoutTimer=void 0,g.isFallbackMountPending=!1,Fo(g,C),g.pendingBranch=null,g.isInFallback=!1;let pe=0;for(let me=0;me<w.length;me++){let ie=w[me];ie.flags&32?Zt(ie):w[pe++]=ie}if(w.length=pe,j)for(let me=0;me<w.length;me++)j.effects.push(w[me]);else ae||Zt(w);g.effects=[],b&&t&&t.pendingBranch&&T===t.pendingId&&(T=void 0,t.deps--,t.deps===0&&!I&&t.resolve()),Pr(x,"onResolve")},fallback(D){if(g.isUnmounted||!g.pendingBranch)return;let{vnode:I,activeBranch:x,parentComponent:N,container:C,namespace:P}=g;Pr(I,"onFallback");let w=E(x),L=()=>{if(g.isFallbackMountPending=!1,g.isUnmounted||!g.isInFallback)return;let W=g.vnode.ssFallback;f(null,W,C,w,N,null,P,a,l),Fo(g,W)},M=D.transition&&D.transition.mode==="out-in";M&&(g.isFallbackMountPending=!0,x.transition.afterLeave=L),g.isInFallback=!0,p(x,N,null,!0),M||L()},move(D,I,x){g.activeBranch&&d(g.activeBranch,D,I,x),g.container=D},next(){return g.activeBranch&&E(g.activeBranch)},registerDep(D,I,x,N){let C=!!g.pendingBranch;C&&g.deps++;let P=D.vnode.el,w=L=>{D.asyncResolved=!0;let{vnode:M}=D;Il(D,L,!1),P&&(M.el=P);let W=!P&&D.subTree.el;I(D,M,m(P||D.subTree.el),P?null:E(D.subTree),g,N,x),W&&(M.placeholder=null,S(W)),As(D,M.el)};D.asyncDep.catch(L=>(D.scope.active&&fo(L,D,0,!1,!0),()=>null)).then(L=>{if(D.isUnmounted||g.isUnmounted)return;let M=C&&g.pendingId===D.suspenseId;if($r(),!D.scope.active){M&&--g.deps===0&&g.resolve();return}if(!M&&g.pendingBranch){let W=()=>{D.isUnmounted||g.isUnmounted||!D.scope.active||(g.pendingBranch?ms(W,g):w(L))};W.flags=48,ms(W,g);return}w(L),M&&--g.deps===0&&g.resolve()})},unmount(D,I){if(g.isUnmounted=!0,clearTimeout(g.timeoutTimer),g.timeoutTimer=void 0,T!==void 0){let x=g.parent,N=T;T=void 0,Zt(()=>{x.pendingId===N&&!x.isUnmounted&&--x.deps===0&&x.resolve()})}g.activeBranch&&p(g.activeBranch,n,D,I),g.pendingBranch&&(p(g.pendingBranch,n,g,I),yp(g))}};return g}function bE(e,t,n,o,r,i,s,a,l){let c=t.suspense=_p(t,o,n,e.parentNode,document.createElement("div"),null,r,i,s,a,!0),u=l(e,c.pendingBranch=t.ssContent,n,c,i,s);return c.deps===0&&c.resolve(!1,!0),u}function NE(e){let{shapeFlag:t,children:n}=e,o=t&32;e.ssContent=Hu(o?n.default:n),e.ssFallback=o?Hu(n.fallback):be(Te)}function Hu(e){let t;if(Z(e)){let n=ao&&e._c;n&&(e._d=!1,Mr()),e=e(),n&&(e._d=!0,t=Ge,Ds())}return H(e)&&(e=Bl(e)),e=st(e),t&&!e.dynamicChildren&&(e.dynamicChildren=t.filter(n=>n!==e)),e}function yp(e){let{effects:t}=e;for(let n=0;n<t.length;n++){let o=t[n];o.flags&16&&Zt(o)}t.length=0}function ms(e,t){t&&t.pendingBranch?H(e)?t.effects.push(...e):t.effects.push(e):Zt(e)}function Fo(e,t){e.activeBranch=t;let{vnode:n,parentComponent:o}=e,r=t.el;for(;!r&&t.component;)t=t.component.subTree,r=t.el;n.el=r,o&&o.subTree===n&&(o.vnode.el=r,As(o,r))}function SE(e){let t=e.props&&e.props.suspensible;return t!=null&&t!==!1}var Ve=Symbol.for("v-fgt"),Pn=Symbol.for("v-txt"),Te=Symbol.for("v-cmt"),hn=Symbol.for("v-stc"),mn=[],Ge=null;function Mr(e=!1){mn.push(Ge=e?null:[])}function Ds(){mn.pop(),Ge=mn[mn.length-1]||null}var ao=1;function Lr(e,t=!1){ao+=e,e<0&&Ge&&t&&(Ge.hasOnce=!0)}function bp(e){return e.dynamicChildren=ao>0?Ge||An:null,Ds(),ao>0&&Ge&&Ge.push(e),e}function xE(e,t,n,o,r,i){return bp(zl(e,t,n,o,r,i,!0))}function gs(e,t,n,o,r){return bp(be(e,t,n,o,r,!0))}function gn(e){return e?e.__v_isVNode===!0:!1}function Vt(e,t){return e.type===t.type&&e.key===t.key}var TE;function wE(e){TE=e}var Np=({key:e})=>e??null,as=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?z(e)||xe(e)||Z(e)?{i:Ke,r:e,k:t,f:!!n}:e:null);function zl(e,t=null,n=null,o=0,r=null,i=e===Ve?0:1,s=!1,a=!1){let l={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&Np(t),ref:t&&as(t),scopeId:Ns,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:i,patchFlag:o,dynamicProps:r,dynamicChildren:null,appContext:null,ctx:Ke};return a?(vs(l,n),i&128&&e.normalize(l)):n&&(l.shapeFlag|=z(n)?8:16),ao>0&&!s&&Ge&&(l.patchFlag>0||i&6)&&l.patchFlag!==32&&Ge.push(l),l}var be=OE;function OE(e,t=null,n=null,o=0,r=null,i=!1){if((!e||e===rp)&&(e=Te),gn(e)){let a=en(e,t,!0);return n&&vs(a,n),ao>0&&!i&&Ge&&(a.shapeFlag&6?Ge[Ge.indexOf(e)]=a:Ge.push(a)),a.patchFlag=-2,a}if(PE(e)&&(e=e.__vccOpts),t){t=Sp(t);let{class:a,style:l}=t;a&&!z(a)&&(t.class=Yn(a)),se(l)&&(eo(l)&&!H(l)&&(l=J({},l)),t.style=Jn(l))}let s=z(e)?1:hs(e)?128:xs(e)?64:se(e)?4:Z(e)?2:0;return zl(e,t,n,o,r,s,i,!0)}function Sp(e){return e?eo(e)?J({},e):up(e)?J({},e[kp]||e):e:null}function en(e,t,n=!1,o=!1){let{props:r,ref:i,patchFlag:s,children:a,transition:l}=e,c=t?Tp(r||{},t):r,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:c,key:c&&Np(c),ref:t&&t.ref?n&&i?H(i)?i.concat(as(t)):[i,as(t)]:as(t):i,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:a,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==Ve?s===-1?16:s|16:s,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:l,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&en(e.ssContent),ssFallback:e.ssFallback&&en(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return l&&o&&Pt(u,l.clone(u)),u}function Gl(e=" ",t=0){return be(Pn,null,e,t)}function CE(e,t){let n=be(hn,null,e);return n.staticCount=t,n}function xp(e="",t=!1){return t?(Mr(),gs(Te,null,e)):be(Te,null,e)}function st(e){return e==null||typeof e=="boolean"?be(Te):H(e)?be(Ve,null,e.slice()):gn(e)?pn(e):be(Pn,null,String(e))}function pn(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:en(e)}function vs(e,t){let n=0,{shapeFlag:o}=e;if(t==null)t=null;else if(H(t))n=16;else if(typeof t=="object")if(o&65){let r=t.default;r&&(r._c&&(r._d=!1),vs(e,r()),r._c&&(r._d=!0));return}else{n=32;let r=t._;!r&&!up(t)?t._ctx=Ke:r===3&&Ke&&(Ke.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else if(Z(t)){if(o&65){vs(e,{default:t});return}t={default:t,_ctx:Ke},n=32}else t=String(t),o&64?(n=16,t=[Gl(t)]):n=8;e.children=t,e.shapeFlag|=n}function Tp(...e){let t={};for(let n=0;n<e.length;n++){let o=e[n];for(let r in o)if(r==="class")t.class!==o.class&&(t.class=Yn([t.class,o.class]));else if(r==="style")t.style=Jn([t.style,o.style]);else if(zt(r)){let i=t[r],s=o[r];s&&i!==s&&!(H(i)&&i.includes(s))?t[r]=i?[].concat(i,s):s:s==null&&i==null&&!Oo(r)&&(t[r]=s)}else r!==""&&(t[r]=o[r])}return t}function it(e,t,n,o=null){Nt(e,t,7,[n,o])}var AE=sp(),wp=0;function DE(){return wp}function Op(e,t,n){let o=e.type,r=(t?t.appContext:e.appContext)||AE,i={uid:wp++,vnode:e,type:o,parent:t,appContext:r,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Zn(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(r.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:uE(o,r),emitsOptions:iE(o,r),emit:null,emitted:null,propsDefaults:ee,inheritAttrs:o.inheritAttrs,ctx:ee,data:ee,props:ee,attrs:ee,slots:ee,refs:ee,setupState:ee,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return i.ctx={_:i},i.root=t?t.root:i,i.emit=rE.bind(null,i),e.ce&&e.ce(i),i}var We=null,qe=()=>We||Ke,Es,Mn;{let e=vr(),t=(n,o)=>{let r;return(r=e[n])||(r=e[n]=[]),r.push(o),i=>{r.length>1?r.forEach(s=>s(i)):r[0](i)}};Es=t("__VUE_INSTANCE_SETTERS__",n=>We=n),Mn=t("__VUE_SSR_SETTERS__",n=>lo=n)}var Is=e=>{let t=We;return Es(e),e.scope.on(),()=>{e.scope.off(),Es(t)}},$r=()=>{We&&We.scope.off(),Es(null)};function Cp(e){return e.vnode.shapeFlag&4}var lo=!1;function Ap(e,t=!1,n=!1){t&&Mn(t);let{props:o,children:r}=e.vnode,i=Cp(e);cE(e,o,i,t),dE(e,r,n||t);let s=i?IE(e,t):void 0;return t&&Mn(!1),s}function IE(e,t){let n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Tl);let{setup:o}=n;if(o){It();let r=e.setupContext=o.length>1?Rp(e):null,i=Is(e),s=co(o,e,0,[e.props,r]),a=Pi(s);if(kt(),i(),(a||e.sp)&&!dn(e)&&np(e),a){if(s.then($r,$r),t)return s.then(l=>{Mn(!0);try{Il(e,l,t)}finally{Mn(!1)}}).catch(l=>{fo(l,e,0,void 0,!0),e.ssrRender=(c,u)=>u("<!---->")});e.asyncDep=s}else Il(e,s,t)}else Ip(e,t)}function Il(e,t,n){Z(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:se(t)&&(e.setupState=wr(t)),Ip(e,n)}var _s,kl;function ql(e){_s=e,kl=t=>{t.render._rc&&(t.withProxy=new Proxy(t.ctx,Bv))}}var Dp=()=>!_s;function Ip(e,t,n){let o=e.type;if(!e.render){if(!t&&_s&&!o.render){let r=o.template||!1;if(r){let{isCustomElement:i,compilerOptions:s}=e.appContext.config,{delimiters:a,compilerOptions:l}=o,c=J(J({isCustomElement:i,delimiters:a},s),l);o.render=_s(r,c)}}e.render=o.render||Ie,kl&&kl(e)}}var kp=Symbol(),kE={get(e,t){return je(e,"get",""),t===kp?e:e[t]}};function Rp(e){let t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,kE),slots:e.slots,emit:e.emit,expose:t}}function Wr(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(wr(Ji(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Dr)return Dr[n](e)},has(t,n){return n in t||n in Dr}})):e.proxy}var RE=/(?:^|[-_])\w/g,VE=e=>e.replace(RE,t=>t.toUpperCase()).replace(/[-_]/g,"");function ys(e,t=!0){return Z(e)?e.displayName||e.name:e.name||t&&e.__name}function Vp(e,t,n=!1){let o=ys(t);if(!o&&t.__file){let r=t.__file.match(/([^/\\]+)\.\w+$/);r&&(o=r[1])}if(!o&&e){let r=i=>{for(let s in i)if(i[s]===t)return s};o=r(e.components)||e.parent&&r(e.parent.type.components)||r(e.appContext.components)}return o?VE(o):n?"App":"Anonymous"}function PE(e){return Z(e)&&"__vccOpts"in e}var Pe=(e,t)=>wu(e,t,lo);function Jl(e,t,n){try{Lr(-1);let o=arguments.length;return o===2?se(t)&&!H(t)?gn(t)?be(e,null,[t]):be(e,t):be(e,null,t):(o>3?n=Array.prototype.slice.call(arguments,2):o===3&&gn(n)&&(n=[n]),be(e,t,n))}finally{Lr(1)}}function Pp(){return;function i(f){let d=[];f.type.props&&f.props&&d.push(s("props",Q(f.props))),f.setupState!==ee&&d.push(s("setup",f.setupState)),f.data!==ee&&d.push(s("data",Q(f.data)));let p=l(f,"computed");p&&d.push(s("computed",p));let E=l(f,"inject");return E&&d.push(s("injected",E)),d.push(["div",{},["span",{style:o.style+";opacity:0.66"},"$ (internal): "],["object",{object:f}]]),d}function s(f,d){return d=J({},d),Object.keys(d).length?["div",{style:"line-height:1.25em;margin-bottom:0.6em"},["div",{style:"color:#476582"},f],["div",{style:"padding-left:1.25em"},...Object.keys(d).map(p=>["div",{},["span",o,p+": "],a(d[p],!1)])]]:["span",{}]}function a(f,d=!0){return typeof f=="number"?["span",t,f]:typeof f=="string"?["span",n,JSON.stringify(f)]:typeof f=="boolean"?["span",o,f]:se(f)?["object",{object:d?Q(f):f}]:["span",n,String(f)]}function l(f,d){let p=f.type;if(Z(p))return;let E={};for(let m in f.ctx)c(p,m,d)&&(E[m]=f.ctx[m]);return E}function c(f,d,p){let E=f[p];if(H(E)&&E.includes(d)||se(E)&&d in E||f.extends&&c(f.extends,d,p)||f.mixins&&f.mixins.some(m=>c(m,d,p)))return!0}function u(f){return Ue(f)?"ShallowRef":f.effect?"ComputedRef":"Ref"}}function ME(e,t,n,o){let r=n[o];if(r&&Mp(r,e))return r;let i=t();return i.memo=e.slice(),i.cacheIndex=o,n[o]=i}function Mp(e,t){let n=e.memo;if(n.length!=t.length)return!1;for(let o=0;o<n.length;o++)if(ke(n[o],t[o]))return!1;return ao>0&&Ge&&Ge.push(e),!0}var Lp="3.5.46",ks=Ie,LE=Fg,$E=Po,FE=Gu,UE={createComponentInstance:Op,setupComponent:Ap,renderComponentRoot:ss,setCurrentRenderingInstance:kr,isVNode:gn,normalizeVNode:st,getComponentPublicInstance:Wr,ensureValidVNode:Ul,pushWarningContext:Ig,popWarningContext:kg},BE=UE,HE=null,jE=null,WE=null;var tc,$p=typeof window<"u"&&window.trustedTypes;if($p)try{tc=$p.createPolicy("vue",{createHTML:e=>e})}catch{}var id=tc?e=>tc.createHTML(e):e=>e,KE="http://www.w3.org/2000/svg",XE="http://www.w3.org/1998/Math/MathML",En=typeof document<"u"?document:null,Fp=En&&En.createElement("template"),sd={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,o)=>{let r=t==="svg"?En.createElementNS(KE,e):t==="mathml"?En.createElementNS(XE,e):n?En.createElement(e,{is:n}):En.createElement(e);return e==="select"&&o&&o.multiple!=null&&r.setAttribute("multiple",o.multiple),r},createText:e=>En.createTextNode(e),createComment:e=>En.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>En.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,o,r,i){let s=n?n.previousSibling:t.lastChild;if(r&&(r===i||r.nextSibling))for(;t.insertBefore(r.cloneNode(!0),n),!(r===i||!(r=r.nextSibling)););else{Fp.innerHTML=id(o==="svg"?`<svg>${e}</svg>`:o==="mathml"?`<math>${e}</math>`:e);let a=Fp.content;if(o==="svg"||o==="mathml"){let l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}t.insertBefore(a,n)}return[s?s.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},Ln="transition",Kr="animation",Bo=Symbol("_vtc"),ad={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},ld=J({},ws,ad),zE=e=>(e.displayName="Transition",e.props=ld,e),GE=zE((e,{slots:t})=>Jl(Vl,cd(e),t)),uo=(e,t=[])=>{H(e)?e.forEach(n=>n(...t)):e&&e(...t)},Up=e=>e?H(e)?e.some(t=>t.length>1):e.length>1:!1;function cd(e){let t={};for(let w in e)w in ad||(t[w]=e[w]);if(e.css===!1)return t;let{name:n="v",type:o,duration:r,enterFromClass:i=`${n}-enter-from`,enterActiveClass:s=`${n}-enter-active`,enterToClass:a=`${n}-enter-to`,appearFromClass:l=i,appearActiveClass:c=s,appearToClass:u=a,leaveFromClass:f=`${n}-leave-from`,leaveActiveClass:d=`${n}-leave-active`,leaveToClass:p=`${n}-leave-to`}=e,E=qE(r),m=E&&E[0],S=E&&E[1],{onBeforeEnter:T,onEnter:b,onEnterCancelled:v,onLeave:y,onLeaveCancelled:g,onBeforeAppear:D=T,onAppear:I=b,onAppearCancelled:x=v}=t,N=(w,L,M,W)=>{w._enterResolve=void 0,w._enterCancelled=W,$n(w,L?u:a),$n(w,L?c:s),M&&M()},C=(w,L)=>{w._leaveResolve=void 0,w._isLeaving=!1,$n(w,f),$n(w,p),$n(w,d),L&&L()},P=w=>(L,M)=>{let W=w?I:b,j=()=>{L._enterResolve===j&&N(L,w,M)};L._enterResolve=j,uo(W,[L,j]),Bp(()=>{$n(L,w?l:i),L._enterResolve===j&&(tn(L,w?u:a),Up(W)||Hp(L,o,m,j))})};return J(t,{onBeforeEnter(w){uo(T,[w]),tn(w,i),tn(w,s)},onBeforeAppear(w){uo(D,[w]),tn(w,l),tn(w,c)},onEnter:P(!1),onAppear:P(!0),onLeave(w,L){w._isLeaving=!0;let M=()=>{w._leaveResolve===M&&C(w,L)};w._leaveResolve=M,tn(w,f),w._enterCancelled?(tn(w,d),nc(w)):(nc(w),tn(w,d)),Bp(()=>{w._leaveResolve===M&&($n(w,f),tn(w,p),Up(y)||Hp(w,o,S,M))}),uo(y,[w,M])},onEnterCancelled(w){N(w,!1,void 0,!0),uo(v,[w])},onAppearCancelled(w){N(w,!0,void 0,!0),uo(x,[w])},onLeaveCancelled(w){C(w),uo(g,[w])}})}function qE(e){if(e==null)return null;if(se(e))return[Yl(e.enter),Yl(e.leave)];{let t=Yl(e);return[t,t]}}function Yl(e){return Ao(e)}function tn(e,t){t.split(/\s+/).forEach(n=>n&&e.classList.add(n)),(e[Bo]||(e[Bo]=new Set)).add(t)}function $n(e,t){t.split(/\s+/).forEach(o=>o&&e.classList.remove(o));let n=e[Bo];n&&(n.delete(t),n.size||(e[Bo]=void 0))}function Bp(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}var JE=0;function Hp(e,t,n,o){let r=e._endId=++JE,i=()=>{r===e._endId&&o()};if(n!=null)return setTimeout(i,n);let{type:s,timeout:a,propCount:l}=fd(e,t);if(!s)return o();let c=s+"end",u=0,f=()=>{e.removeEventListener(c,d),i()},d=p=>{p.target===e&&++u>=l&&f()};setTimeout(()=>{u<l&&f()},a+1),e.addEventListener(c,d)}function fd(e,t){let n=window.getComputedStyle(e),o=E=>(n[E]||"").split(", "),r=o(`${Ln}Delay`),i=o(`${Ln}Duration`),s=jp(r,i),a=o(`${Kr}Delay`),l=o(`${Kr}Duration`),c=jp(a,l),u=null,f=0,d=0;t===Ln?s>0&&(u=Ln,f=s,d=i.length):t===Kr?c>0&&(u=Kr,f=c,d=l.length):(f=Math.max(s,c),u=f>0?s>c?Ln:Kr:null,d=u?u===Ln?i.length:l.length:0);let p=u===Ln&&/\b(?:transform|all)(?:,|$)/.test(o(`${Ln}Property`).toString());return{type:u,timeout:f,propCount:d,hasTransform:p}}function jp(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((n,o)=>Wp(n)+Wp(e[o])))}function Wp(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function nc(e){return(e?e.ownerDocument:document).body.offsetHeight}function YE(e,t,n){let o=e[Bo];o&&(t=(t?[t,...o]:[...o]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}var Ms=Symbol("_vod"),sc=Symbol("_vsh"),ud={name:"show",beforeMount(e,{value:t},{transition:n}){e[Ms]=e.style.display==="none"?"":e.style.display,n&&t?n.beforeEnter(e):Xr(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:o}){!t!=!n&&(o?t?(o.beforeEnter(e),Xr(e,!0),o.enter(e)):o.leave(e,()=>{Xr(e,!1)}):Xr(e,t))},beforeUnmount(e,{value:t}){Xr(e,t)}};function Xr(e,t){e.style.display=t?e[Ms]:"none",e[sc]=!t}function QE(){ud.getSSRProps=({value:e})=>{if(!e)return{style:{display:"none"}}}}var pd=Symbol("");function ZE(e){let t=qe();if(!t)return;let n=(i=e(t.proxy))=>{Array.from(document.querySelectorAll(`[data-v-owner="${t.uid}"]`)).forEach(s=>Ls(s,i))},o={uid:String(t.uid),update:n};ko(()=>o.update=void 0),t.ut=(i,s)=>{i&&(i[Ho]=[s,o],dd(i),oc(i)),n()};let r=()=>{let i=e(t.proxy);t.ce?Ls(t.ce,i):rc(t.subTree,i),n(i)};Ml(()=>{Zt(r)}),Hr(()=>{Uo(r,Ie,{flush:"post"});let i=new MutationObserver(r);i.observe(t.subTree.el.parentNode,{childList:!0}),jr(()=>i.disconnect())})}var Ho=Symbol("");function oc(e,t){let[n,o]=e[Ho],r;if(o.update)for(let i=e;i&&i!==n;i=i.nextSibling)i.nodeType===1&&(!t||(t===!0||t.has(i))&&(i.getAttribute("data-v-owner")||o.uid)===o.uid)&&(i.setAttribute("data-v-owner",o.uid),r=o.update);return r}function dd(e){let t=e.parentNode;if(t){let n=t[Ho];n||(n=t[Ho]=new Set,new MutationObserver(e_).observe(t,{childList:!0})),n.add(e)}}function e_(e,t){let n=e[0].target,o=n[Ho],r=new Set;for(let{addedNodes:s}of e)s.forEach(a=>r.add(a));let i=new Set;o.forEach(s=>{s.parentNode!==n?(o.delete(s),dd(s),i.add(oc(s,!0))):r.size&&i.add(oc(s,r))}),i.forEach(s=>s&&s()),o.size||(t.disconnect(),n[Ho]=void 0)}function rc(e,t){if(e.shapeFlag&128){let n=e.suspense;e=n.activeBranch,n.pendingBranch&&!n.isHydrating&&n.effects.push(()=>{rc(n.activeBranch,t)})}for(;e.component;)e=e.component.subTree;if(e.shapeFlag&1&&e.el)Ls(e.el,t);else if(e.type===Ve)e.children.forEach(n=>rc(n,t));else if(e.type===hn){let{el:n,anchor:o}=e;for(;n&&(Ls(n,t),n!==o);)n=n.nextSibling}}function Ls(e,t){if(e.nodeType===1){let n=e.style,o="";for(let r in t){let i=Za(t[r]);n.setProperty(`--${r}`,i),o+=`--${r}: ${i};`}n[pd]=o}}var t_=/(?:^|;)\s*display\s*:/;function n_(e,t,n){let o=e.style,r=z(n),i=!1;if(n&&!r){if(t)if(z(t))for(let s of t.split(";")){let a=s.slice(0,s.indexOf(":")).trim();n[a]==null&&zr(o,a,"")}else for(let s in t)n[s]==null&&zr(o,s,"");for(let s in n){s==="display"&&(i=!0);let a=n[s];a!=null?r_(e,s,!z(t)&&t?t[s]:void 0,a)||zr(o,s,a):zr(o,s,"")}}else if(r){if(t!==n){let s=o[pd];s&&(n+=";"+s),o.cssText=n,i=t_.test(n)}}else t&&e.removeAttribute("style");Ms in e&&((!r||t!==n)&&(e[Ms]=i?o.display:""),e[sc]&&(o.display="none"))}var Rs=/\s*!important$/;function zr(e,t,n){if(H(n))n.forEach(o=>zr(e,t,o));else if(n==null&&(n=""),t.startsWith("--"))Rs.test(n)?e.setProperty(t,n.replace(Rs,""),"important"):e.setProperty(t,n);else{let o=o_(e,t);Rs.test(n)?e.setProperty(ze(o),n.replace(Rs,""),"important"):e[o]=n}}var Kp=["Webkit","Moz","ms"],Ql={};function o_(e,t){let n=Ql[t];if(n)return n;let o=ce(t);if(o!=="filter"&&o in e)return Ql[t]=o;o=Dt(o);for(let r=0;r<Kp.length;r++){let i=Kp[r]+o;if(i in e)return Ql[t]=i}return t}function r_(e,t,n,o){return e.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&z(o)&&n===o}var Xp="http://www.w3.org/1999/xlink";function zp(e,t,n,o,r,i=Yf(t)){o&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(Xp,t.slice(6,t.length)):e.setAttributeNS(Xp,t,n):n==null||i&&!$i(n)?e.removeAttribute(t):e.setAttribute(t,i?"":De(n)?String(n):n)}function Gp(e,t,n,o,r){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?id(n):n);return}let i=e.tagName;if(t==="value"&&i!=="PROGRESS"&&!i.includes("-")){let a=i==="OPTION"?e.getAttribute("value")||"":e.value,l=n==null?e.type==="checkbox"?"on":"":String(n);(a!==l||!("_value"in e))&&(e.value=l),n==null&&e.removeAttribute(t),e._value=n;return}let s=!1;if(n===""||n==null){let a=typeof e[t];a==="boolean"?n=$i(n):n==null&&a==="string"?(n="",s=!0):a==="number"&&(n=0,s=!0)}try{e[t]=n}catch{}s&&e.removeAttribute(r||t)}function _n(e,t,n,o){e.addEventListener(t,n,o)}function i_(e,t,n,o){e.removeEventListener(t,n,o)}var qp=Symbol("_vei");function s_(e,t,n,o,r=null){let i=e[qp]||(e[qp]={}),s=i[t];if(o&&s)s.value=o;else{let[a,l]=c_(t);if(o){let c=i[t]=p_(o,r);_n(e,a,c,l)}else s&&(i_(e,a,s,l),i[t]=void 0)}}var a_=/(Once|Passive|Capture)$/,l_=/^on:?(?:Once|Passive|Capture)$/;function c_(e){let t,n;for(;(n=e.match(a_))&&!l_.test(e);)t||(t={}),e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===":"?e.slice(3):ze(e.slice(2)),t]}var Zl=0,f_=Promise.resolve(),u_=()=>Zl||(f_.then(()=>Zl=0),Zl=Date.now());function p_(e,t){let n=o=>{if(!o._vts)o._vts=Date.now();else if(o._vts<=n.attached)return;let r=n.value;if(H(r)){let i=o.stopImmediatePropagation;o.stopImmediatePropagation=()=>{i.call(o),o._stopped=!0};let s=r.slice(),a=[o];for(let l=0;l<s.length&&!o._stopped;l++){let c=s[l];c&&Nt(c,t,5,a)}}else Nt(r,t,5,[o])};return n.value=e,n.attached=u_(),n}var Jp=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,hd=(e,t,n,o,r,i)=>{let s=r==="svg";t==="class"?YE(e,o,s):t==="style"?n_(e,n,o):zt(t)?Oo(t)||s_(e,t,n,o,i):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):d_(e,t,o,s))?(Gp(e,t,o),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&zp(e,t,o,s,i,t!=="value")):e._isVueCE&&(h_(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!z(o)))?Gp(e,ce(t),o,i,t):(t==="true-value"?e._trueValue=o:t==="false-value"&&(e._falseValue=o),zp(e,t,o,s))};function d_(e,t,n,o){if(o)return!!(t==="innerHTML"||t==="textContent"||t in e&&Jp(t)&&Z(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){let r=e.tagName;if(r==="IMG"||r==="VIDEO"||r==="CANVAS"||r==="SOURCE")return!1}return Jp(t)&&z(n)?!1:t in e}function h_(e,t){let n=e._def.props;if(!n)return!1;let o=ce(t);return Array.isArray(n)?n.some(r=>ce(r)===o):Object.keys(n).some(r=>ce(r)===o)}var Yp={};function md(e,t,n){let o=at(e,t);Co(o)&&(o=J({},o,t));class r extends $s{constructor(s){super(o,s,n)}}return r.def=o,r}var m_=((e,t)=>md(e,t,Od)),g_=typeof HTMLElement<"u"?HTMLElement:class{},$s=class e extends g_{constructor(t,n={},o=qr){super(),this._def=t,this._props=n,this._createApp=o,this._isVueCE=!0,this._instance=null,this._app=null,this._nonce=this._def.nonce,this._connected=!1,this._resolved=!1,this._patching=!1,this._dirty=!1,this._numberProps=null,this._styleChildren=new WeakSet,this._styleAnchors=new WeakMap,this._ob=null,this.shadowRoot&&o!==qr?this._root=this.shadowRoot:t.shadowRoot!==!1?(this.attachShadow(J({},t.shadowRootOptions,{mode:"open"})),this._root=this.shadowRoot):this._root=this}connectedCallback(){if(!this.isConnected)return;!this.shadowRoot&&!this._resolved&&this._parseSlots(),this._connected=!0;let t=this;for(;t=t&&(t.assignedSlot||t.parentNode||t.host);)if(t instanceof e){this._parent=t;break}this._instance||(this._resolved?this._mount(this._def):t&&t._pendingResolve?this._pendingResolve=t._pendingResolve.then(()=>{if(this._pendingResolve=void 0,this.isConnected)return this._resolveDef()}):this._resolveDef())}_setParent(t=this._parent){t&&(this._instance.parent=t._instance,this._inheritParentContext(t))}_inheritParentContext(t=this._parent){t&&this._app&&Object.setPrototypeOf(this._app._context.provides,t._instance.provides)}disconnectedCallback(){this._connected=!1,Fr(()=>{this._connected||(this._ob&&(this._ob.disconnect(),this._ob=null),this._app&&this._app.unmount(),this._instance&&(this._instance.ce=void 0),this._app=this._instance=null,this._teleportTargets&&(this._teleportTargets.clear(),this._teleportTargets=void 0))})}_processMutations(t){for(let n of t)this._setAttr(n.attributeName)}_resolveDef(){if(this._pendingResolve)return this._pendingResolve;for(let o=0;o<this.attributes.length;o++)this._setAttr(this.attributes[o].name);this._ob=new MutationObserver(this._processMutations.bind(this)),this._ob.observe(this,{attributes:!0});let t=(o,r=!1)=>{this._resolved=!0,this._pendingResolve=void 0;let{props:i,styles:s}=o,a;if(i&&!H(i))for(let l in i){let c=i[l];(c===Number||c&&c.type===Number)&&(l in this._props&&(this._props[l]=Ao(this._props[l])),(a||(a=Object.create(null)))[ce(l)]=!0)}this._numberProps=a,this._resolveProps(o),this.shadowRoot&&this._applyStyles(s),this._connected&&this._mount(o)},n=this._def.__asyncLoader;if(n)return this._pendingResolve=n().then(o=>{o.configureApp=this._def.configureApp,t(this._def=o,!0)}),this._pendingResolve;t(this._def)}_mount(t){this._app=this._createApp(t),this._inheritParentContext(),t.configureApp&&t.configureApp(this._app),this._app._ceVNode=this._createVNode(),this._app.mount(this._root);let n=this._instance&&this._instance.exposed;if(n)for(let o in n)le(this,o)||Object.defineProperty(this,o,{get:()=>to(n[o])})}_resolveProps(t){let{props:n}=t,o=H(n)?n:Object.keys(n||{});for(let r of Object.keys(this))r[0]!=="_"&&o.includes(r)&&this._setProp(r,this[r]);for(let r of o.map(ce))Object.defineProperty(this,r,{get(){return this._getProp(r)},set(i){this._setProp(r,i,!0,!this._patching)}})}_setAttr(t){if(t.startsWith("data-v-"))return;let n=this.hasAttribute(t),o=n?this.getAttribute(t):Yp,r=ce(t);n&&this._numberProps&&this._numberProps[r]&&(o=Ao(o)),this._setProp(r,o,!1,!0)}_getProp(t){return this._props[t]}_setProp(t,n,o=!0,r=!1){if(n!==this._props[t]&&(this._dirty=!0,n===Yp?delete this._props[t]:(this._props[t]=n,t==="key"&&this._app&&(this._app._ceVNode.key=n)),r&&this._instance&&this._update(),o)){let i=this._ob;i&&(this._processMutations(i.takeRecords()),i.disconnect()),n===!0?this.setAttribute(ze(t),""):typeof n=="string"||typeof n=="number"?this.setAttribute(ze(t),n+""):n||this.removeAttribute(ze(t)),i&&i.observe(this,{attributes:!0})}}_update(){let t=this._createVNode();this._app&&(t.appContext=this._app._context),wd(t,this._root)}_createVNode(){let t={};this.shadowRoot||(t.onVnodeMounted=t.onVnodeUpdated=this._renderSlots.bind(this));let n=be(this._def,J(t,this._props));return this._instance||(n.ce=o=>{this._instance=o,o.ce=this,o.isCE=!0;let r=(i,s)=>{this.dispatchEvent(new CustomEvent(i,Co(s[0])?J({detail:s},s[0]):{detail:s}))};o.emit=(i,...s)=>{r(i,s),ze(i)!==i&&r(ze(i),s)},this._setParent()}),n}_applyStyles(t,n,o){if(!t)return;if(n){if(n===this._def||this._styleChildren.has(n))return;this._styleChildren.add(n)}let r=this._nonce,i=this.shadowRoot,s=o?this._getStyleAnchor(o)||this._getStyleAnchor(this._def):this._getRootStyleInsertionAnchor(i),a=null;for(let l=t.length-1;l>=0;l--){let c=document.createElement("style");r&&c.setAttribute("nonce",r),c.textContent=t[l],i.insertBefore(c,a||s),a=c,l===0&&(o||this._styleAnchors.set(this._def,c),n&&this._styleAnchors.set(n,c))}}_getStyleAnchor(t){if(!t)return null;let n=this._styleAnchors.get(t);return n&&n.parentNode===this.shadowRoot?n:(n&&this._styleAnchors.delete(t),null)}_getRootStyleInsertionAnchor(t){for(let n=0;n<t.childNodes.length;n++){let o=t.childNodes[n];if(!(o instanceof HTMLStyleElement))return o}return null}_parseSlots(){let t=this._slots={},n;for(;n=this.firstChild;){let o=n.nodeType===1&&n.getAttribute("slot")||"default";(t[o]||(t[o]=[])).push(n),this.removeChild(n)}}_renderSlots(){let t=this._getSlots(),n=this._instance.type.__scopeId;for(let o=0;o<t.length;o++){let r=t[o],i=r.getAttribute("name")||"default",s=this._slots[i],a=r.parentNode;if(s)for(let l of s){if(n&&l.nodeType===1){let c=n+"-s",u=document.createTreeWalker(l,1);l.setAttribute(c,"");let f;for(;f=u.nextNode();)f.setAttribute(c,"")}a.insertBefore(l,r)}else for(;r.firstChild;)a.insertBefore(r.firstChild,r);a.removeChild(r)}}_getSlots(){let t=[this];this._teleportTargets&&t.push(...this._teleportTargets);let n=new Set;for(let o of t){let r=o.querySelectorAll("slot");for(let i=0;i<r.length;i++)n.add(r[i])}return Array.from(n)}_injectChildStyle(t,n){this._applyStyles(t.styles,t,n)}_beginPatch(){this._patching=!0,this._dirty=!1}_endPatch(){this._patching=!1,this._dirty&&this._instance&&this._update()}_hasShadowRoot(){return this._def.shadowRoot!==!1}_removeChildStyle(t){}};function gd(e){let t=qe(),n=t&&t.ce;return n||null}function v_(){let e=gd();return e&&e.shadowRoot}function E_(e="$style"){{let t=qe();if(!t)return ee;let n=t.type.__cssModules;if(!n)return ee;let o=n[e];return o||ee}}var vd=new WeakMap,Ed=new WeakMap,Fs=Symbol("_moveCb"),Qp=Symbol("_enterCb"),ic=new WeakMap,__=e=>(delete e.props.mode,e),y_=__({name:"TransitionGroup",props:J({},ld,{tag:String,moveClass:String}),setup(e,{slots:t}){let n=qe(),o=Ts(),r,i,s,a,l=()=>(a===void 0&&(a=r.length>0&&C_(r[0].el,n.vnode.el,Zp(e))),a);return Os(()=>{if(ic.delete(n),!l()){r=[],s=void 0;return}let c=Zp(e);r.forEach(N_);let u=s&&O_(s,n.vnode.el);s=void 0,r.forEach(d=>S_(d,u));let f=r.filter(x_);nc(n.vnode.el),f.forEach(d=>{let p=d.el,E=p.style;tn(p,c),E.transform=E.webkitTransform=E.transitionDuration="";let m=p[Fs]=S=>{S&&S.target!==p||(!S||S.propertyName.endsWith("transform"))&&(p.removeEventListener("transitionend",m),p[Fs]=null,$n(p,c))};p.addEventListener("transitionend",m)}),r=[]}),()=>{let c=Q(e),u=cd(c),f=c.tag||Ve;if(r=[],a=void 0,i)for(let d=0;d<i.length;d++){let p=i[d];p.el&&p.el instanceof Element&&!p.el[sc]&&(r.push(p),Pt(p,so(p,u,o,n)),vd.set(p,Bs(p.el)))}i=t.default?Ur(t.default()):[];for(let d=0;d<i.length;d++){let p=i[d];p.key!=null&&Pt(p,so(p,u,o,n))}return r.length&&(s=T_(n),ic.set(n,l)),be(f,null,i)}}}),b_=y_;function N_(e){let t=e.el;t[Fs]&&t[Fs](),t[Qp]&&t[Qp]()}function Zp(e){return e.moveClass||`${e.name||"v"}-move`}function S_(e,t){Ed.set(e,Bs(e.el,t))}function x_(e){let t=vd.get(e),n=Ed.get(e),o=t.left-n.left,r=t.top-n.top;if(o||r){let i=e.el,s=i.style,a=i.getBoundingClientRect(),l=1,c=1;return i.offsetWidth&&(l=a.width/i.offsetWidth),i.offsetHeight&&(c=a.height/i.offsetHeight),(!Number.isFinite(l)||l===0)&&(l=1),(!Number.isFinite(c)||c===0)&&(c=1),Math.abs(l-1)<.01&&(l=1),Math.abs(c-1)<.01&&(c=1),s.transform=s.webkitTransform=`translate(${o/l}px,${r/c}px)`,s.transitionDuration="0s",e}}function Bs(e,t){let n=e.getBoundingClientRect();return{left:n.left-(t?t.left:0),top:n.top-(t?t.top:0)}}function T_(e){let t;for(let n=e.parent;n;n=n.parent){let o=ic.get(n);if(o){let r=w_(n.vnode.el,e.vnode.el);r&&(t||(t=[])).push(J(Bs(r),{item:r,willMove:o}))}}return t}function w_(e,t){let n=e.nodeType===1?e:e.parentNode;for(;t&&t.parentNode!==n;)t=t.parentNode;if(t&&t.nodeType===1)return t}function O_(e,t){let n=e.find(o=>o.willMove()&&o.item.contains(t));return n&&Bs(n.item,n)}function C_(e,t,n){let o=e.cloneNode(),r=e[Bo];r&&r.forEach(a=>{a.split(/\s+/).forEach(l=>l&&o.classList.remove(l))}),n.split(/\s+/).forEach(a=>a&&o.classList.add(a)),o.style.display="none";let i=t.nodeType===1?t:t.parentNode;i.appendChild(o);let{hasTransform:s}=fd(o);return i.removeChild(o),s}var Fn=e=>{let t=e.props["onUpdate:modelValue"]||!1;return H(t)?n=>In(t,n):t};function A_(e){e.target.composing=!0}function ed(e){let t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}var St=Symbol("_assign"),Vs=Symbol("_initialValue");function ec(e,t,n){return t&&(e=e.trim()),n&&(e=qn(e)),e}var Us={created(e,{modifiers:{lazy:t,trim:n,number:o}},r){e.parentNode&&(e.type==="text"?e[Vs]=e.defaultValue.replace(/[\r\n]/g,""):e.type==="textarea"&&(e[Vs]=e.defaultValue.replace(/\r\n?/g,`
`))),e[St]=Fn(r);let i=o||r.props&&r.props.type==="number";_n(e,t?"change":"input",s=>{s.target.composing||e[St](ec(e.value,n,i))}),(n||i)&&_n(e,"change",()=>{e.value=ec(e.value,n,i)}),t||(_n(e,"compositionstart",A_),_n(e,"compositionend",ed),_n(e,"change",ed))},mounted(e,{value:t,modifiers:{trim:n,number:o}}){let r=t??"",i=e[Vs];delete e[Vs],i!==void 0&&(e.type==="text"||e.type==="textarea")&&e.value!==i?e[St](ec(e.value,n,o)):e.value=r},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:o,trim:r,number:i}},s){if(e[St]=Fn(s),e.composing)return;let a=(i||e.type==="number")&&!/^0\d/.test(e.value)?qn(e.value):e.value,l=t??"";if(a===l)return;let c=e.getRootNode();(c instanceof Document||c instanceof ShadowRoot)&&c.activeElement===e&&e.type!=="range"&&(o&&t===n||r&&e.value.trim()===l)||(e.value=l)}},ac={deep:!0,created(e,t,n){e[St]=Fn(n),_n(e,"change",()=>{let o=e._modelValue,r=jo(e),i=e.checked,s=e[St];if(H(o)){let a=Er(o,r),l=a!==-1;if(i&&!l)s(o.concat(r));else if(!i&&l){let c=[...o];c.splice(a,1),s(c)}}else if(At(o)){let a=new Set(o);i?a.add(r):a.delete(r),s(a)}else s(yd(e,i))})},mounted:td,beforeUpdate(e,t,n){e[St]=Fn(n),td(e,t,n)}};function td(e,{value:t,oldValue:n},o){e._modelValue=t;let r;if(H(t))r=Er(t,o.props.value)>-1;else if(At(t))r=t.has(o.props.value);else{if(t===n)return;r=rt(t,yd(e,!0))}e.checked!==r&&(e.checked=r)}var lc={created(e,{value:t},n){e.checked=rt(t,n.props.value),e[St]=Fn(n),_n(e,"change",()=>{e[St](jo(e))})},beforeUpdate(e,{value:t,oldValue:n},o){e[St]=Fn(o),t!==n&&(e.checked=rt(t,o.props.value))}},_d={deep:!0,created(e,{value:t,modifiers:{number:n}},o){e._modelValue=t,_n(e,"change",()=>{let r=Array.prototype.filter.call(e.options,l=>l.selected).map(l=>n?qn(jo(l)):jo(l)),i=e.multiple,s=i?At(e._modelValue)?new Set(r):r:r[0],a=e._pendingValue=[i,i?H(s)?r.slice():r:s];try{e[St](s)}finally{Fr(()=>{e._pendingValue===a&&(e._pendingValue=void 0)})}}),e[St]=Fn(o)},mounted(e,{value:t,modifiers:{number:n}}){nd(e,t,n)},beforeUpdate(e,{value:t},n){e._modelValue=t,e[St]=Fn(n)},updated(e,{value:t,modifiers:{number:n}}){let o=e._pendingValue;e._pendingValue=void 0,(!o||o[0]!==e.multiple||!D_(t,o[1],o[0]))&&nd(e,t,n)}};function D_(e,t,n){if(!n)return rt(e,t);if(H(e))return rt(e,t);if(At(e)){if(e.size!==t.length)return!1;for(let o of t)if(!e.has(o))return!1;return!0}return!1}function nd(e,t,n=!1){let o=e.multiple,r=H(t);if(!(o&&!r&&!At(t))){for(let i=0,s=e.options.length;i<s;i++){let a=e.options[i],l=jo(a);if(o)if(r){let c=typeof l;c==="string"||c==="number"?a.selected=t.some(u=>String(u)===String(l)):a.selected=Er(t,l)>-1}else a.selected=t.has(l)||n&&typeof l=="string"&&t.has(qn(l));else if(rt(jo(a),t)){e.selectedIndex!==i&&(e.selectedIndex=i);return}}!o&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function jo(e){return"_value"in e?e._value:e.value}function yd(e,t){let n=t?"_trueValue":"_falseValue";return n in e?e[n]:t}var bd={created(e,t,n){Ps(e,t,n,null,"created")},mounted(e,t,n){Ps(e,t,n,null,"mounted")},beforeUpdate(e,t,n,o){Ps(e,t,n,o,"beforeUpdate")},updated(e,t,n,o){Ps(e,t,n,o,"updated")}};function Nd(e,t){switch(e){case"SELECT":return _d;case"TEXTAREA":return Us;default:switch(t){case"checkbox":return ac;case"radio":return lc;default:return Us}}}function Ps(e,t,n,o,r){let s=Nd(e.tagName,n.props&&n.props.type)[r];s&&s(e,t,n,o)}function I_(){Us.getSSRProps=({value:e})=>({value:e}),lc.getSSRProps=({value:e},t)=>{if(t.props&&rt(t.props.value,e))return{checked:!0}},ac.getSSRProps=({value:e},t)=>{if(H(e)){if(t.props&&Er(e,t.props.value)>-1)return{checked:!0}}else if(At(e)){if(t.props&&e.has(t.props.value))return{checked:!0}}else if(e)return{checked:!0}},bd.getSSRProps=(e,t)=>{if(typeof t.type!="string")return;let n=Nd(t.type.toUpperCase(),t.props&&t.props.type);if(n.getSSRProps)return n.getSSRProps(e,t)}}var k_=["ctrl","shift","alt","meta"],R_={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>k_.some(n=>e[`${n}Key`]&&!t.includes(n))},V_=(e,t)=>{if(!e)return e;let n=e._withMods||(e._withMods={}),o=t.join(".");return n[o]||(n[o]=((r,...i)=>{for(let s=0;s<t.length;s++){let a=R_[t[s]];if(a&&a(r,t))return}return e(r,...i)}))},P_={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},M_=(e,t)=>{let n=e._withKeys||(e._withKeys={}),o=t.join(".");return n[o]||(n[o]=(r=>{if(!("key"in r))return;let i=ze(r.key);if(t.some(s=>s===i||P_[s]===i))return e(r)}))},Sd=J({patchProp:hd},sd),Gr,od=!1;function xd(){return Gr||(Gr=Wl(Sd))}function Td(){return Gr=od?Gr:Kl(Sd),od=!0,Gr}var wd=((...e)=>{xd().render(...e)}),L_=((...e)=>{Td().hydrate(...e)}),qr=((...e)=>{let t=xd().createApp(...e),{mount:n}=t;return t.mount=o=>{let r=Ad(o);if(!r)return;let i=t._component;!Z(i)&&!i.render&&!i.template&&(i.template=r.innerHTML),r.nodeType===1&&(r.textContent="");let s=n(r,!1,Cd(r));return r instanceof Element&&(r.removeAttribute("v-cloak"),r.setAttribute("data-v-app","")),s},t}),Od=((...e)=>{let t=Td().createApp(...e),{mount:n}=t;return t.mount=o=>{let r=Ad(o);if(r)return n(r,!0,Cd(r))},t});function Cd(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function Ad(e){return z(e)?document.querySelector(e):e}var rd=!1,$_=()=>{rd||(rd=!0,I_(),QE())};var Qr=Symbol(""),Yr=Symbol(""),bc=Symbol(""),Gs=Symbol(""),zd=Symbol(""),vo=Symbol(""),Gd=Symbol(""),qd=Symbol(""),Nc=Symbol(""),Sc=Symbol(""),oi=Symbol(""),xc=Symbol(""),Jd=Symbol(""),Tc=Symbol(""),wc=Symbol(""),Oc=Symbol(""),Cc=Symbol(""),Ac=Symbol(""),Dc=Symbol(""),Yd=Symbol(""),Qd=Symbol(""),ri=Symbol(""),qs=Symbol(""),Ic=Symbol(""),kc=Symbol(""),Zr=Symbol(""),ii=Symbol(""),Rc=Symbol(""),pc=Symbol(""),F_=Symbol(""),dc=Symbol(""),Js=Symbol(""),U_=Symbol(""),B_=Symbol(""),Vc=Symbol(""),H_=Symbol(""),j_=Symbol(""),Pc=Symbol(""),Zd=Symbol(""),Wo={[Qr]:"Fragment",[Yr]:"Teleport",[bc]:"Suspense",[Gs]:"KeepAlive",[zd]:"BaseTransition",[vo]:"openBlock",[Gd]:"createBlock",[qd]:"createElementBlock",[Nc]:"createVNode",[Sc]:"createElementVNode",[oi]:"createCommentVNode",[xc]:"createTextVNode",[Jd]:"createStaticVNode",[Tc]:"resolveComponent",[wc]:"resolveDynamicComponent",[Oc]:"resolveDirective",[Cc]:"resolveFilter",[Ac]:"withDirectives",[Dc]:"renderList",[Yd]:"renderSlot",[Qd]:"createSlots",[ri]:"toDisplayString",[qs]:"mergeProps",[Ic]:"normalizeClass",[kc]:"normalizeStyle",[Zr]:"normalizeProps",[ii]:"guardReactiveProps",[Rc]:"toHandlers",[pc]:"camelize",[F_]:"capitalize",[dc]:"toHandlerKey",[Js]:"setBlockTracking",[U_]:"pushScopeId",[B_]:"popScopeId",[Vc]:"withCtx",[H_]:"unref",[j_]:"isRef",[Pc]:"withMemo",[Zd]:"isMemoSame"};function eh(e){Object.getOwnPropertySymbols(e).forEach(t=>{Wo[t]=e[t]})}var Tt={start:{line:1,column:1,offset:0},end:{line:1,column:1,offset:0},source:""};function W_(e,t=""){return{type:0,source:t,children:e,helpers:new Set,components:[],directives:[],hoists:[],imports:[],cached:[],temps:0,codegenNode:void 0,loc:Tt}}function ei(e,t,n,o,r,i,s,a=!1,l=!1,c=!1,u=Tt){return e&&(a?(e.helper(vo),e.helper(zo(e.inSSR,c))):e.helper(Xo(e.inSSR,c)),s&&e.helper(Ac)),{type:13,tag:t,props:n,children:o,patchFlag:r,dynamicProps:i,directives:s,isBlock:a,disableTracking:l,isComponent:c,loc:u}}function mo(e,t=Tt){return{type:17,loc:t,elements:e}}function Mt(e,t=Tt){return{type:15,loc:t,properties:e}}function Ce(e,t){return{type:16,loc:Tt,key:z(e)?Y(e,!0):e,value:t}}function Y(e,t=!1,n=Tt,o=0){return{type:4,loc:n,content:e,isStatic:t,constType:t?3:o}}function Lt(e,t=Tt){return{type:8,loc:t,children:e}}function Le(e,t=[],n=Tt){return{type:14,loc:n,callee:e,arguments:t}}function Ko(e,t=void 0,n=!1,o=!1,r=Tt){return{type:18,params:e,returns:t,newline:n,isSlot:o,loc:r}}function hc(e,t,n,o=!0){return{type:19,test:e,consequent:t,alternate:n,newline:o,loc:Tt}}function K_(e,t,n=!1,o=!1){return{type:20,index:e,value:t,needPauseTracking:n,inVOnce:o,needArraySpread:!1,loc:Tt}}function X_(e){return{type:21,body:e,loc:Tt}}function Xo(e,t){return e||t?Nc:Sc}function zo(e,t){return e||t?Gd:qd}function Mc(e,{helper:t,removeHelper:n,inSSR:o}){e.isBlock||(e.isBlock=!0,n(Xo(o,e.isComponent)),t(vo),t(zo(o,e.isComponent)))}var Dd=new Uint8Array([123,123]),Id=new Uint8Array([125,125]);function kd(e){return e>=97&&e<=122||e>=65&&e<=90}function xt(e){return e===32||e===10||e===9||e===12||e===13}function Un(e){return e===47||e===62||xt(e)}function Ys(e){let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}var Je={Cdata:new Uint8Array([67,68,65,84,65,91]),CdataEnd:new Uint8Array([93,93,62]),CommentEnd:new Uint8Array([45,45,62]),ScriptEnd:new Uint8Array([60,47,115,99,114,105,112,116]),StyleEnd:new Uint8Array([60,47,115,116,121,108,101]),TitleEnd:new Uint8Array([60,47,116,105,116,108,101]),TextareaEnd:new Uint8Array([60,47,116,101,120,116,97,114,101,97])},mc=class{constructor(t,n){this.stack=t,this.cbs=n,this.state=1,this.buffer="",this.sectionStart=0,this.index=0,this.entityStart=0,this.baseState=1,this.inRCDATA=!1,this.inXML=!1,this.inVPre=!1,this.newlines=[],this.mode=0,this.delimiterOpen=Dd,this.delimiterClose=Id,this.delimiterIndex=-1,this.currentSequence=void 0,this.sequenceIndex=0}get inSFCRoot(){return this.mode===2&&this.stack.length===0}reset(){this.state=1,this.mode=0,this.buffer="",this.sectionStart=0,this.index=0,this.baseState=1,this.inRCDATA=!1,this.currentSequence=void 0,this.newlines.length=0,this.delimiterOpen=Dd,this.delimiterClose=Id}getPos(t){let n=1,o=t+1,r=this.newlines.length,i=-1;if(r>100){let s=-1,a=r;for(;s+1<a;){let l=s+a>>>1;this.newlines[l]<t?s=l:a=l}i=s}else for(let s=r-1;s>=0;s--)if(t>this.newlines[s]){i=s;break}return i>=0&&(n=i+2,o=t-this.newlines[i]),{column:o,line:n,offset:t}}peek(){return this.buffer.charCodeAt(this.index+1)}stateText(t){t===60?(this.index>this.sectionStart&&this.cbs.ontext(this.sectionStart,this.index),this.state=5,this.sectionStart=this.index):!this.inVPre&&t===this.delimiterOpen[0]&&(this.state=2,this.delimiterIndex=0,this.stateInterpolationOpen(t))}stateInterpolationOpen(t){if(t===this.delimiterOpen[this.delimiterIndex])if(this.delimiterIndex===this.delimiterOpen.length-1){let n=this.index+1-this.delimiterOpen.length;n>this.sectionStart&&this.cbs.ontext(this.sectionStart,n),this.state=3,this.sectionStart=n}else this.delimiterIndex++;else this.inRCDATA?(this.state=32,this.stateInRCDATA(t)):(this.state=1,this.stateText(t))}stateInterpolation(t){t===this.delimiterClose[0]&&(this.state=4,this.delimiterIndex=0,this.stateInterpolationClose(t))}stateInterpolationClose(t){t===this.delimiterClose[this.delimiterIndex]?this.delimiterIndex===this.delimiterClose.length-1?(this.cbs.oninterpolation(this.sectionStart,this.index+1),this.inRCDATA?this.state=32:this.state=1,this.sectionStart=this.index+1):this.delimiterIndex++:(this.state=3,this.stateInterpolation(t))}stateSpecialStartSequence(t){let n=this.sequenceIndex===this.currentSequence.length;if(!(n?Un(t):(t|32)===this.currentSequence[this.sequenceIndex]))this.inRCDATA=!1;else if(!n){this.sequenceIndex++;return}this.sequenceIndex=0,this.state=6,this.stateInTagName(t)}stateInRCDATA(t){if(this.sequenceIndex===this.currentSequence.length){if(t===62||xt(t)){let n=this.index-this.currentSequence.length;if(this.sectionStart<n){let o=this.index;this.index=n,this.cbs.ontext(this.sectionStart,n),this.index=o}this.sectionStart=n+2,this.stateInClosingTagName(t),this.inRCDATA=!1;return}this.sequenceIndex=0}(t|32)===this.currentSequence[this.sequenceIndex]?this.sequenceIndex+=1:this.sequenceIndex===0?this.currentSequence===Je.TitleEnd||this.currentSequence===Je.TextareaEnd&&!this.inSFCRoot?!this.inVPre&&t===this.delimiterOpen[0]&&(this.state=2,this.delimiterIndex=0,this.stateInterpolationOpen(t)):this.fastForwardTo(60)&&(this.sequenceIndex=1):this.sequenceIndex=+(t===60)}stateCDATASequence(t){t===Je.Cdata[this.sequenceIndex]?++this.sequenceIndex===Je.Cdata.length&&(this.state=28,this.currentSequence=Je.CdataEnd,this.sequenceIndex=0,this.sectionStart=this.index+1):(this.sequenceIndex=0,this.state=23,this.stateInDeclaration(t))}fastForwardTo(t){for(;++this.index<this.buffer.length;){let n=this.buffer.charCodeAt(this.index);if(n===10&&this.newlines.push(this.index),n===t)return!0}return this.index=this.buffer.length-1,!1}stateInCommentLike(t){t===this.currentSequence[this.sequenceIndex]?++this.sequenceIndex===this.currentSequence.length&&(this.currentSequence===Je.CdataEnd?this.cbs.oncdata(this.sectionStart,this.index-2):this.cbs.oncomment(this.sectionStart,this.index-2),this.sequenceIndex=0,this.sectionStart=this.index+1,this.state=1):this.sequenceIndex===0?this.fastForwardTo(this.currentSequence[0])&&(this.sequenceIndex=1):t!==this.currentSequence[this.sequenceIndex-1]&&(this.sequenceIndex=0)}startSpecial(t,n){this.enterRCDATA(t,n),this.state=31}enterRCDATA(t,n){this.inRCDATA=!0,this.currentSequence=t,this.sequenceIndex=n}stateBeforeTagName(t){t===33?(this.state=22,this.sectionStart=this.index+1):t===63?(this.state=24,this.sectionStart=this.index+1):kd(t)?(this.sectionStart=this.index,this.mode===0?this.state=6:this.inSFCRoot?this.state=34:this.inXML?this.state=6:t===116?this.state=30:this.state=t===115?29:6):t===47?this.state=8:(this.state=1,this.stateText(t))}stateInTagName(t){Un(t)&&this.handleTagName(t)}stateInSFCRootTagName(t){if(Un(t)){let n=this.buffer.slice(this.sectionStart,this.index);n!=="template"&&this.enterRCDATA(Ys("</"+n),0),this.handleTagName(t)}}handleTagName(t){this.cbs.onopentagname(this.sectionStart,this.index),this.sectionStart=-1,this.state=11,this.stateBeforeAttrName(t)}stateBeforeClosingTagName(t){xt(t)||(t===62?(this.state=1,this.sectionStart=this.index+1):(this.state=kd(t)?9:27,this.sectionStart=this.index))}stateInClosingTagName(t){(t===62||xt(t))&&(this.cbs.onclosetag(this.sectionStart,this.index),this.sectionStart=-1,this.state=10,this.stateAfterClosingTagName(t))}stateAfterClosingTagName(t){t===62&&(this.state=1,this.sectionStart=this.index+1)}stateBeforeAttrName(t){t===62?(this.cbs.onopentagend(this.index),this.inRCDATA?this.state=32:this.state=1,this.sectionStart=this.index+1):t===47?this.state=7:t===60&&this.peek()===47?(this.cbs.onopentagend(this.index),this.state=5,this.sectionStart=this.index):xt(t)||this.handleAttrStart(t)}handleAttrStart(t){t===118&&this.peek()===45?(this.state=13,this.sectionStart=this.index):t===46||t===58||t===64||t===35?(this.cbs.ondirname(this.index,this.index+1),this.state=14,this.sectionStart=this.index+1):(this.state=12,this.sectionStart=this.index)}stateInSelfClosingTag(t){t===62?(this.cbs.onselfclosingtag(this.index),this.state=1,this.sectionStart=this.index+1,this.inRCDATA=!1):xt(t)||(this.state=11,this.stateBeforeAttrName(t))}stateInAttrName(t){(t===61||Un(t))&&(this.cbs.onattribname(this.sectionStart,this.index),this.handleAttrNameEnd(t))}stateInDirName(t){t===61||Un(t)?(this.cbs.ondirname(this.sectionStart,this.index),this.handleAttrNameEnd(t)):t===58?(this.cbs.ondirname(this.sectionStart,this.index),this.state=14,this.sectionStart=this.index+1):t===46&&(this.cbs.ondirname(this.sectionStart,this.index),this.state=16,this.sectionStart=this.index+1)}stateInDirArg(t){t===61||Un(t)?(this.cbs.ondirarg(this.sectionStart,this.index),this.handleAttrNameEnd(t)):t===91?this.state=15:t===46&&(this.cbs.ondirarg(this.sectionStart,this.index),this.state=16,this.sectionStart=this.index+1)}stateInDynamicDirArg(t){t===93?this.state=14:(t===61||Un(t))&&(this.cbs.ondirarg(this.sectionStart,this.index+1),this.handleAttrNameEnd(t))}stateInDirModifier(t){t===61||Un(t)?(this.cbs.ondirmodifier(this.sectionStart,this.index),this.handleAttrNameEnd(t)):t===46&&(this.cbs.ondirmodifier(this.sectionStart,this.index),this.sectionStart=this.index+1)}handleAttrNameEnd(t){this.sectionStart=this.index,this.state=17,this.cbs.onattribnameend(this.index),this.stateAfterAttrName(t)}stateAfterAttrName(t){t===61?this.state=18:t===47||t===62?(this.cbs.onattribend(0,this.sectionStart),this.sectionStart=-1,this.state=11,this.stateBeforeAttrName(t)):xt(t)||(this.cbs.onattribend(0,this.sectionStart),this.handleAttrStart(t))}stateBeforeAttrValue(t){t===34?(this.state=19,this.sectionStart=this.index+1):t===39?(this.state=20,this.sectionStart=this.index+1):xt(t)||(this.sectionStart=this.index,this.state=21,this.stateInAttrValueNoQuotes(t))}handleInAttrValue(t,n){(t===n||this.fastForwardTo(n))&&(this.cbs.onattribdata(this.sectionStart,this.index),this.sectionStart=-1,this.cbs.onattribend(n===34?3:2,this.index+1),this.state=11)}stateInAttrValueDoubleQuotes(t){this.handleInAttrValue(t,34)}stateInAttrValueSingleQuotes(t){this.handleInAttrValue(t,39)}stateInAttrValueNoQuotes(t){xt(t)||t===62?(this.cbs.onattribdata(this.sectionStart,this.index),this.sectionStart=-1,this.cbs.onattribend(1,this.index),this.state=11,this.stateBeforeAttrName(t)):(t===39||t===60||t===61||t===96)&&this.cbs.onerr(18,this.index)}stateBeforeDeclaration(t){t===91?(this.state=26,this.sequenceIndex=0):this.state=t===45?25:23}stateInDeclaration(t){(t===62||this.fastForwardTo(62))&&(this.state=1,this.sectionStart=this.index+1)}stateInProcessingInstruction(t){(t===62||this.fastForwardTo(62))&&(this.cbs.onprocessinginstruction(this.sectionStart,this.index),this.state=1,this.sectionStart=this.index+1)}stateBeforeComment(t){t===45?(this.state=28,this.currentSequence=Je.CommentEnd,this.sequenceIndex=2,this.sectionStart=this.index+1):this.state=23}stateInSpecialComment(t){(t===62||this.fastForwardTo(62))&&(this.cbs.oncomment(this.sectionStart,this.index),this.state=1,this.sectionStart=this.index+1)}stateBeforeSpecialS(t){t===Je.ScriptEnd[3]?this.startSpecial(Je.ScriptEnd,4):t===Je.StyleEnd[3]?this.startSpecial(Je.StyleEnd,4):(this.state=6,this.stateInTagName(t))}stateBeforeSpecialT(t){t===Je.TitleEnd[3]?this.startSpecial(Je.TitleEnd,4):t===Je.TextareaEnd[3]?this.startSpecial(Je.TextareaEnd,4):(this.state=6,this.stateInTagName(t))}startEntity(){}stateInEntity(){}parse(t){for(this.buffer=t;this.index<this.buffer.length;){let n=this.buffer.charCodeAt(this.index);switch(n===10&&this.state!==33&&this.newlines.push(this.index),this.state){case 1:{this.stateText(n);break}case 2:{this.stateInterpolationOpen(n);break}case 3:{this.stateInterpolation(n);break}case 4:{this.stateInterpolationClose(n);break}case 31:{this.stateSpecialStartSequence(n);break}case 32:{this.stateInRCDATA(n);break}case 26:{this.stateCDATASequence(n);break}case 19:{this.stateInAttrValueDoubleQuotes(n);break}case 12:{this.stateInAttrName(n);break}case 13:{this.stateInDirName(n);break}case 14:{this.stateInDirArg(n);break}case 15:{this.stateInDynamicDirArg(n);break}case 16:{this.stateInDirModifier(n);break}case 28:{this.stateInCommentLike(n);break}case 27:{this.stateInSpecialComment(n);break}case 11:{this.stateBeforeAttrName(n);break}case 6:{this.stateInTagName(n);break}case 34:{this.stateInSFCRootTagName(n);break}case 9:{this.stateInClosingTagName(n);break}case 5:{this.stateBeforeTagName(n);break}case 17:{this.stateAfterAttrName(n);break}case 20:{this.stateInAttrValueSingleQuotes(n);break}case 18:{this.stateBeforeAttrValue(n);break}case 8:{this.stateBeforeClosingTagName(n);break}case 10:{this.stateAfterClosingTagName(n);break}case 29:{this.stateBeforeSpecialS(n);break}case 30:{this.stateBeforeSpecialT(n);break}case 21:{this.stateInAttrValueNoQuotes(n);break}case 7:{this.stateInSelfClosingTag(n);break}case 23:{this.stateInDeclaration(n);break}case 22:{this.stateBeforeDeclaration(n);break}case 25:{this.stateBeforeComment(n);break}case 24:{this.stateInProcessingInstruction(n);break}case 33:{this.stateInEntity();break}}this.index++}this.cleanup(),this.finish()}cleanup(){this.sectionStart!==this.index&&(this.state===1||this.state===32&&this.sequenceIndex===0?(this.cbs.ontext(this.sectionStart,this.index),this.sectionStart=this.index):(this.state===19||this.state===20||this.state===21)&&(this.cbs.onattribdata(this.sectionStart,this.index),this.sectionStart=this.index))}finish(){this.handleTrailingData(),this.cbs.onend()}handleTrailingData(){let t=this.buffer.length;this.sectionStart>=t||(this.state===28?this.currentSequence===Je.CdataEnd?this.cbs.oncdata(this.sectionStart,t):this.cbs.oncomment(this.sectionStart,t):this.state===6||this.state===11||this.state===18||this.state===17||this.state===12||this.state===13||this.state===14||this.state===15||this.state===16||this.state===20||this.state===19||this.state===21||this.state===9||this.cbs.ontext(this.sectionStart,t))}emitCodePoint(t,n){}};function Rd(e,{compatConfig:t}){let n=t&&t[e];return e==="MODE"?n||3:n}function go(e,t){let n=Rd("MODE",t),o=Rd(e,t);return n===3?o===!0:o!==!1}function Go(e,t,n,...o){return go(e,t)}function Lc(e){throw e}function th(e){}function ye(e,t,n,o){let r=`https://vuejs.org/error-reference/#compiler-${e}`,i=new SyntaxError(String(r));return i.code=e,i.loc=t,i}var Qe=e=>e.type===4&&e.isStatic;function nh(e){switch(e){case"Teleport":case"teleport":return Yr;case"Suspense":case"suspense":return bc;case"KeepAlive":case"keep-alive":return Gs;case"BaseTransition":case"base-transition":return zd}}var z_=/^$|^\d|[^\$\w\xA0-\uFFFF]/,$c=e=>!z_.test(e),oh=/[A-Za-z_$\xA0-\uFFFF]/,G_=/[\.\?\w$\xA0-\uFFFF]/,q_=/\s+[.[]\s*|\s*[.[]\s+/g,rh=e=>e.type===4?e.content:e.loc.source,J_=e=>{let t=rh(e).trim().replace(q_,a=>a.trim()),n=0,o=[],r=0,i=0,s=null;for(let a=0;a<t.length;a++){let l=t.charAt(a);switch(n){case 0:if(l==="[")o.push(n),n=1,r++;else if(l==="(")o.push(n),n=2,i++;else if(!(a===0?oh:G_).test(l))return!1;break;case 1:l==="'"||l==='"'||l==="`"?(o.push(n),n=3,s=l):l==="["?r++:l==="]"&&(--r||(n=o.pop()));break;case 2:if(l==="'"||l==='"'||l==="`")o.push(n),n=3,s=l;else if(l==="(")i++;else if(l===")"){if(a===t.length-1)return!1;--i||(n=o.pop())}break;case 3:l===s&&(n=o.pop(),s=null);break}}return!r&&!i};var ih=J_,Y_=/^\s*(?:async\s*)?(?:\([^)]*?\)|[\w$_]+)\s*(?::[^=]+)?=>|^\s*(?:async\s+)?function(?:\s+[\w$]+)?\s*\(/,Q_=e=>Y_.test(rh(e));var Z_=Q_;function ct(e,t,n=!1){for(let o=0;o<e.props.length;o++){let r=e.props[o];if(r.type===7&&(n||r.exp)&&(z(t)?r.name===t:t.test(r.name)))return r}}function si(e,t,n=!1,o=!1){for(let r=0;r<e.props.length;r++){let i=e.props[r];if(i.type===6){if(n)continue;if(i.name===t&&(i.value||o))return i}else if(i.name==="bind"&&(i.exp||o)&&Hn(i.arg,t))return i}}function Hn(e,t){return!!(e&&Qe(e)&&e.content===t)}function sh(e){return e.props.some(t=>t.type===7&&t.name==="bind"&&(!t.arg||t.arg.type!==4||!t.arg.isStatic))}function fc(e){return e.type===5||e.type===2}function Vd(e){return e.type===7&&e.name==="pre"}function ey(e){return e.type===7&&e.name==="slot"}function Qs(e){return e.type===1&&e.tagType===3}function Zs(e){return e.type===1&&e.tagType===2}var ty=new Set([Zr,ii]);function Fc(e,t=[]){if(e&&!z(e)&&e.type===14){let n=e.callee;if(!z(n)&&ty.has(n))return Fc(e.arguments[0],t.concat(e))}return[e,t]}function ea(e,t,n){if(e.type!==13&&ny(e,t))return;let o,r=e.type===13?e.props:e.arguments[2],i=[],s;if(r&&!z(r)&&r.type===14){let a=Fc(r);r=a[0],i=a[1],s=i[i.length-1]}if(r==null||z(r))o=Mt([t]);else if(r.type===14){let a=r.arguments[0];!z(a)&&a.type===15?gc(t,a)||a.properties.unshift(t):r.callee===Rc?o=Le(n.helper(qs),[Mt([t]),r]):r.arguments.unshift(Mt([t])),!o&&(o=r)}else r.type===15?(gc(t,r)||r.properties.unshift(t),o=r):(o=Le(n.helper(qs),[Mt([t]),r]),s&&s.callee===ii&&(s=i[i.length-2]));e.type===13?s?s.arguments[0]=o:e.props=o:s?s.arguments[0]=o:e.arguments[2]=o}function ny(e,t){var n,o,r;if(t.key.type!==4||t.key.content!=="key")return!1;let i=e.arguments[2];if(i&&!z(i)){let[s]=Fc(i);if(s&&!z(s)&&s.type===15&&gc(t,s))return!0}return(n=e.arguments)[2]||(n[2]="{}"),(o=e.arguments)[3]||(o[3]="undefined"),(r=e.arguments)[4]||(r[4]="undefined"),e.arguments[5]=t.value,!0}function gc(e,t){let n=!1;if(e.key.type===4){let o=e.key.content;n=t.properties.some(r=>r.key.type===4&&r.key.content===o)}return n}function ti(e,t){return`_${t}_${e.replace(/[^\w]/g,(n,o)=>n==="-"?"_":e.charCodeAt(o).toString())}`}function oy(e){return e.type===14&&e.callee===Pc?e.arguments[1].returns:e}var ry=/([\s\S]*?)\s+(?:in|of)\s+(\S[\s\S]*)/;function ah(e){for(let t=0;t<e.length;t++)if(!xt(e.charCodeAt(t)))return!1;return!0}function Uc(e){return e.type===2&&ah(e.content)||e.type===12&&Uc(e.content)}function na(e){return e.type===3||Uc(e)}var lh={parseMode:"base",ns:0,delimiters:["{{","}}"],getNamespace:()=>0,isVoidTag:Dn,isPreTag:Dn,isIgnoreNewlineTag:Dn,isCustomElement:Dn,onError:Lc,onWarn:th,comments:!1,prefixIdentifiers:!1},ue=lh,ni=null,Nn="",Ye=null,oe=null,lt="",bn=-1,po=-1,Bc=0,Bn=!1,vc=null,Ne=[],we=new mc(Ne,{onerr:yn,ontext(e,t){Hs(Xe(e,t),e,t)},ontextentity(e,t,n){Hs(e,t,n)},oninterpolation(e,t){if(Bn)return Hs(Xe(e,t),e,t);let n=e+we.delimiterOpen.length,o=t-we.delimiterClose.length;for(;xt(Nn.charCodeAt(n));)n++;for(;xt(Nn.charCodeAt(o-1));)o--;let r=Xe(n,o);r.includes("&")&&(r=ue.decodeEntities(r,!1)),Ec({type:5,content:Ks(r,!1,Me(n,o)),loc:Me(e,t)})},onopentagname(e,t){let n=Xe(e,t);Ye={type:1,tag:n,ns:ue.getNamespace(n,Ne[0],ue.ns),tagType:0,props:[],children:[],loc:Me(e-1,t),codegenNode:void 0}},onopentagend(e){Md(e)},onclosetag(e,t){let n=Xe(e,t);if(!ue.isVoidTag(n)){let o=!1;for(let r=0;r<Ne.length;r++)if(Ne[r].tag.toLowerCase()===n.toLowerCase()){o=!0,r>0&&yn(24,Ne[0].loc.start.offset);for(let s=0;s<=r;s++){let a=Ne.shift();Ws(a,t,s<r)}break}o||yn(23,ch(e,60))}},onselfclosingtag(e){let t=Ye.tag;Ye.isSelfClosing=!0,Md(e),Ne[0]&&Ne[0].tag===t&&Ws(Ne.shift(),e)},onattribname(e,t){oe={type:6,name:Xe(e,t),nameLoc:Me(e,t),value:void 0,loc:Me(e)}},ondirname(e,t){let n=Xe(e,t),o=n==="."||n===":"?"bind":n==="@"?"on":n==="#"?"slot":n.slice(2);if(!Bn&&o===""&&yn(26,e),Bn||o==="")oe={type:6,name:n,nameLoc:Me(e,t),value:void 0,loc:Me(e)};else if(oe={type:7,name:o,rawName:n,exp:void 0,arg:void 0,modifiers:n==="."?[Y("prop")]:[],loc:Me(e)},o==="pre"){Bn=we.inVPre=!0,vc=Ye;let r=Ye.props;for(let i=0;i<r.length;i++)r[i].type===7&&(r[i]=hy(r[i]))}},ondirarg(e,t){if(e===t)return;let n=Xe(e,t);if(Bn&&!Vd(oe))oe.name+=n,ho(oe.nameLoc,t);else{let o=n[0]!=="[";oe.arg=Ks(o?n:n.slice(1,-1),o,Me(e,t),o?3:0)}},ondirmodifier(e,t){let n=Xe(e,t);if(Bn&&!Vd(oe))oe.name+="."+n,ho(oe.nameLoc,t);else if(oe.name==="slot"){let o=oe.arg;o&&(o.content+="."+n,ho(o.loc,t))}else{let o=Y(n,!0,Me(e,t));oe.modifiers.push(o)}},onattribdata(e,t){lt+=Xe(e,t),bn<0&&(bn=e),po=t},onattribentity(e,t,n){lt+=e,bn<0&&(bn=t),po=n},onattribnameend(e){let t=oe.loc.start.offset,n=Xe(t,e);oe.type===7&&(oe.rawName=n),Ye.props.some(o=>(o.type===7?o.rawName:o.name)===n)&&yn(2,t)},onattribend(e,t){if(Ye&&oe){if(ho(oe.loc,t),e!==0)if(lt.includes("&")&&(lt=ue.decodeEntities(lt,!0)),oe.type===6)oe.name==="class"&&(lt=uh(lt).trim()),e===1&&!lt&&yn(13,t),oe.value={type:2,content:lt,loc:e===1?Me(bn,po):Me(bn-1,po+1)},we.inSFCRoot&&Ye.tag==="template"&&oe.name==="lang"&&lt&&lt!=="html"&&we.enterRCDATA(Ys("</template"),0);else{let n=0;oe.exp=Ks(lt,!1,Me(bn,po),0,n),oe.name==="for"&&(oe.forParseResult=sy(oe.exp));let o=-1;oe.name==="bind"&&(o=oe.modifiers.findIndex(r=>r.content==="sync"))>-1&&Go("COMPILER_V_BIND_SYNC",ue,oe.loc,oe.arg.loc.source)&&(oe.name="model",oe.modifiers.splice(o,1))}(oe.type!==7||oe.name!=="pre")&&Ye.props.push(oe)}lt="",bn=po=-1},oncomment(e,t){ue.comments&&Ec({type:3,content:Xe(e,t),loc:Me(e-4,t+3)})},onend(){let e=Nn.length;for(let t=0;t<Ne.length;t++)Ws(Ne[t],e-1),yn(24,Ne[t].loc.start.offset)},oncdata(e,t){(Ne[0]?Ne[0].ns:ue.ns)!==0?Hs(Xe(e,t),e,t):yn(1,e-9)},onprocessinginstruction(e){(Ne[0]?Ne[0].ns:ue.ns)===0&&yn(21,e-1)}}),Pd=/,([^,\}\]]*)(?:,([^,\}\]]*))?$/,iy=/^\(|\)$/g;function sy(e){let t=e.loc,n=e.content,o=n.match(ry);if(!o)return;let[,r,i]=o,s=(f,d,p=!1)=>{let E=t.start.offset+d,m=E+f.length;return Ks(f,!1,Me(E,m),0,p?1:0)},a={source:s(i.trim(),n.indexOf(i,r.length)),value:void 0,key:void 0,index:void 0,finalized:!1},l=r.trim().replace(iy,"").trim(),c=r.indexOf(l),u=l.match(Pd);if(u){l=l.replace(Pd,"").trim();let f=u[1].trim(),d;if(f&&(d=n.indexOf(f,c+l.length),a.key=s(f,d,!0)),u[2]){let p=u[2].trim();p&&(a.index=s(p,n.indexOf(p,a.key?d+f.length:c+l.length),!0))}}return l&&(a.value=s(l,c,!0)),a}function Xe(e,t){return Nn.slice(e,t)}function Md(e){we.inSFCRoot&&(Ye.innerLoc=Me(e+1,e+1)),Ec(Ye);let{tag:t,ns:n}=Ye;n===0&&ue.isPreTag(t)&&Bc++,ue.isVoidTag(t)?Ws(Ye,e):(Ne.unshift(Ye),(n===1||n===2)&&(we.inXML=!0)),Ye=null}function Hs(e,t,n){{let i=Ne[0]&&Ne[0].tag;i!=="script"&&i!=="style"&&e.includes("&")&&(e=ue.decodeEntities(e,!1))}let o=Ne[0]||ni,r=o.children[o.children.length-1];r&&r.type===2?(r.content+=e,ho(r.loc,n)):o.children.push({type:2,content:e,loc:Me(t,n)})}function Ws(e,t,n=!1){n?ho(e.loc,ch(t,60)):ho(e.loc,ay(t,62)+1),we.inSFCRoot&&(e.children.length?e.innerLoc.end=J({},e.children[e.children.length-1].loc.end):e.innerLoc.end=J({},e.innerLoc.start),e.innerLoc.source=Xe(e.innerLoc.start.offset,e.innerLoc.end.offset));let{tag:o,ns:r,children:i}=e;if(Bn||(o==="slot"?e.tagType=2:Ld(e)?e.tagType=3:cy(e)&&(e.tagType=1)),we.inRCDATA||(e.children=fh(i)),r===0&&ue.isIgnoreNewlineTag(o)){let s=i[0];s&&s.type===2&&(s.content=s.content.replace(/^\r?\n/,""))}r===0&&ue.isPreTag(o)&&Bc--,vc===e&&(Bn=we.inVPre=!1,vc=null),we.inXML&&(Ne[0]?Ne[0].ns:ue.ns)===0&&(we.inXML=!1);{let s=e.props;if(!we.inSFCRoot&&go("COMPILER_NATIVE_TEMPLATE",ue)&&e.tag==="template"&&!Ld(e)){let l=Ne[0]||ni,c=l.children.indexOf(e);l.children.splice(c,1,...e.children)}let a=s.find(l=>l.type===6&&l.name==="inline-template");a&&Go("COMPILER_INLINE_TEMPLATE",ue,a.loc)&&e.children.length&&(a.value={type:2,content:Xe(e.children[0].loc.start.offset,e.children[e.children.length-1].loc.end.offset),loc:a.loc})}}function ay(e,t){let n=e;for(;Nn.charCodeAt(n)!==t&&n<Nn.length-1;)n++;return n}function ch(e,t){let n=e;for(;Nn.charCodeAt(n)!==t&&n>=0;)n--;return n}var ly=new Set(["if","else","else-if","for","slot"]);function Ld({tag:e,props:t}){if(e==="template"){for(let n=0;n<t.length;n++)if(t[n].type===7&&ly.has(t[n].name))return!0}return!1}function cy({tag:e,props:t}){if(ue.isCustomElement(e))return!1;if(e==="component"||fy(e.charCodeAt(0))||nh(e)||ue.isBuiltInComponent&&ue.isBuiltInComponent(e)||ue.isNativeTag&&!ue.isNativeTag(e))return!0;for(let n=0;n<t.length;n++){let o=t[n];if(o.type===6){if(o.name==="is"&&o.value){if(o.value.content.startsWith("vue:"))return!0;if(Go("COMPILER_IS_ON_ELEMENT",ue,o.loc))return!0}}else if(o.name==="bind"&&Hn(o.arg,"is")&&Go("COMPILER_IS_ON_ELEMENT",ue,o.loc))return!0}return!1}function fy(e){return e>64&&e<91}var uy=/\r\n/g;function fh(e){let t=ue.whitespace!=="preserve",n=!1;for(let o=0;o<e.length;o++){let r=e[o];if(r.type===2)if(Bc)r.content=r.content.replace(uy,`
`);else if(ah(r.content)){let i=e[o-1]&&e[o-1].type,s=e[o+1]&&e[o+1].type;!i||!s||t&&(i===3&&(s===3||s===1)||i===1&&(s===3||s===1&&py(r.content)))?(n=!0,e[o]=null):r.content=" "}else t&&(r.content=uh(r.content))}return n?e.filter(Boolean):e}function py(e){for(let t=0;t<e.length;t++){let n=e.charCodeAt(t);if(n===10||n===13)return!0}return!1}function uh(e){let t="",n=!1;for(let o=0;o<e.length;o++)xt(e.charCodeAt(o))?n||(t+=" ",n=!0):(t+=e[o],n=!1);return t}function Ec(e){(Ne[0]||ni).children.push(e)}function Me(e,t){return{start:we.getPos(e),end:t==null?t:we.getPos(t),source:t==null?t:Xe(e,t)}}function dy(e){return{start:J({},e.start),end:J({},e.end),source:e.source}}function ho(e,t){e.end=we.getPos(t),e.source=Xe(e.start.offset,t)}function hy(e){let t={type:6,name:e.rawName,nameLoc:Me(e.loc.start.offset,e.loc.start.offset+e.rawName.length),value:void 0,loc:e.loc};if(e.exp){let n=e.exp.loc;n.end.offset<e.loc.end.offset&&(n.start.offset--,n.start.column--,n.end.offset++,n.end.column++),t.value={type:2,content:e.exp.content,loc:n}}return t}function Ks(e,t=!1,n,o=0,r=0){return Y(e,t,n,o)}function yn(e,t,n){ue.onError(ye(e,Me(t,t),void 0,n))}function my(){we.reset(),Ye=null,oe=null,lt="",bn=-1,po=-1,Ne.length=0}function ph(e,t){if(my(),Nn=e,ue=J({},lh),t){let r;for(r in t)t[r]!=null&&(ue[r]=t[r])}we.mode=ue.parseMode==="html"?1:ue.parseMode==="sfc"?2:0,we.inXML=ue.ns===1||ue.ns===2;let n=t&&t.delimiters;n&&(we.delimiterOpen=Ys(n[0]),we.delimiterClose=Ys(n[1]));let o=ni=W_([],e);return we.parse(Nn),o.loc=Me(0,e.length),o.children=fh(o.children),ni=null,o}function gy(e,t){Xs(e,void 0,t,!!dh(e))}function dh(e){let t=e.children.filter(n=>n.type!==3);return t.length===1&&t[0].type===1&&!Zs(t[0])?t[0]:null}function Xs(e,t,n,o=!1,r=!1){let{children:i}=e,s=[];for(let u=0;u<i.length;u++){let f=i[u];if(f.type===1&&f.tagType===0){let d=o?0:ft(f,n);if(d>0){if(d>=2){f.codegenNode.patchFlag=-1,s.push(f);continue}}else{let p=f.codegenNode;if(p.type===13){let E=p.patchFlag;if((E===void 0||E===512||E===1)&&mh(f,n)>=2){let m=gh(f);m&&(p.props=n.hoist(m))}p.dynamicProps&&(p.dynamicProps=n.hoist(p.dynamicProps))}}}else if(f.type===12&&(o?0:ft(f,n))>=2){f.codegenNode.type===14&&f.codegenNode.arguments.length>0&&f.codegenNode.arguments.push("-1"),s.push(f);continue}if(f.type===1){let d=f.tagType===1;d&&n.scopes.vSlot++,Xs(f,e,n,!1,r),d&&n.scopes.vSlot--}else if(f.type===11)Xs(f,e,n,f.children.length===1,!0);else if(f.type===9)for(let d=0;d<f.branches.length;d++)Xs(f.branches[d],e,n,f.branches[d].children.length===1,r)}let a=!1;if(s.length===i.length&&e.type===1){if(e.tagType===0&&e.codegenNode&&e.codegenNode.type===13&&H(e.codegenNode.children))e.codegenNode.children=l(mo(e.codegenNode.children)),a=!0;else if(e.tagType===1&&e.codegenNode&&e.codegenNode.type===13&&e.codegenNode.children&&!H(e.codegenNode.children)&&e.codegenNode.children.type===15){let u=c(e.codegenNode,"default");u&&(u.returns=l(mo(u.returns)),a=!0)}else if(e.tagType===3&&t&&t.type===1&&t.tagType===1&&t.codegenNode&&t.codegenNode.type===13&&t.codegenNode.children&&!H(t.codegenNode.children)&&t.codegenNode.children.type===15){let u=ct(e,"slot",!0),f=u&&u.arg&&c(t.codegenNode,u.arg);f&&(f.returns=l(mo(f.returns)),a=!0)}}if(!a)for(let u of s)u.codegenNode=n.cache(u.codegenNode);function l(u){let f=n.cache(u);return f.needArraySpread=!0,f}function c(u,f){if(u.children&&!H(u.children)&&u.children.type===15){let d=u.children.properties.find(p=>p.key===f||p.key.content===f);return d&&d.value}}s.length&&n.transformHoist&&n.transformHoist(i,n,e)}function ft(e,t){let{constantCache:n}=t;switch(e.type){case 1:if(e.tagType!==0)return 0;let o=n.get(e);if(o!==void 0)return o;let r=e.codegenNode;if(r.type!==13||r.isBlock&&e.tag!=="svg"&&e.tag!=="foreignObject"&&e.tag!=="math")return 0;if(r.patchFlag===void 0){let s=3,a=mh(e,t);if(a===0)return n.set(e,0),0;a<s&&(s=a);for(let l=0;l<e.children.length;l++){let c=ft(e.children[l],t);if(c===0)return n.set(e,0),0;c<s&&(s=c)}if(s>1)for(let l=0;l<e.props.length;l++){let c=e.props[l];if(c.type===7&&c.name==="bind"&&c.exp){let u=ft(c.exp,t);if(u===0)return n.set(e,0),0;u<s&&(s=u)}}if(r.isBlock){for(let l=0;l<e.props.length;l++)if(e.props[l].type===7)return n.set(e,0),0;t.removeHelper(vo),t.removeHelper(zo(t.inSSR,r.isComponent)),r.isBlock=!1,t.helper(Xo(t.inSSR,r.isComponent))}return n.set(e,s),s}else return n.set(e,0),0;case 2:case 3:return 3;case 9:case 11:case 10:return 0;case 5:case 12:return ft(e.content,t);case 4:return e.constType;case 8:let i=3;for(let s=0;s<e.children.length;s++){let a=e.children[s];if(z(a)||De(a))continue;let l=ft(a,t);if(l===0)return 0;l<i&&(i=l)}return i;case 20:return 2;default:return 0}}var vy=new Set([Ic,kc,Zr,ii]);function hh(e,t){if(e.type===14&&!z(e.callee)&&vy.has(e.callee)){let n=e.arguments[0];if(n.type===4)return ft(n,t);if(n.type===14)return hh(n,t)}return 0}function mh(e,t){let n=3,o=gh(e);if(o&&o.type===15){let{properties:r}=o;for(let i=0;i<r.length;i++){let{key:s,value:a}=r[i],l=ft(s,t);if(l===0)return l;l<n&&(n=l);let c;if(a.type===4?c=ft(a,t):a.type===14?c=hh(a,t):c=0,c===0)return c;c<n&&(n=c)}}return n}function gh(e){let t=e.codegenNode;if(t.type===13)return t.props}function Ey(e,{filename:t="",prefixIdentifiers:n=!1,hoistStatic:o=!1,hmr:r=!1,cacheHandlers:i=!1,nodeTransforms:s=[],directiveTransforms:a={},transformHoist:l=null,isBuiltInComponent:c=Ie,isCustomElement:u=Ie,expressionPlugins:f=[],scopeId:d=null,slotted:p=!0,ssr:E=!1,inSSR:m=!1,ssrCssVars:S="",bindingMetadata:T=ee,inline:b=!1,isTS:v=!1,onError:y=Lc,onWarn:g=th,compatConfig:D}){let I=t.replace(/\?.*$/,"").match(/([^/\\]+)\.\w+$/),x={filename:t,selfName:I&&Dt(ce(I[1])),prefixIdentifiers:n,hoistStatic:o,hmr:r,cacheHandlers:i,nodeTransforms:s,directiveTransforms:a,transformHoist:l,isBuiltInComponent:c,isCustomElement:u,expressionPlugins:f,scopeId:d,slotted:p,ssr:E,inSSR:m,ssrCssVars:S,bindingMetadata:T,inline:b,isTS:v,onError:y,onWarn:g,compatConfig:D,root:e,helpers:new Map,components:new Set,directives:new Set,hoists:[],imports:[],cached:[],constantCache:new WeakMap,vForMemoKeyedNodes:new WeakSet,temps:0,identifiers:Object.create(null),scopes:{vFor:0,vSlot:0,vPre:0,vOnce:0},parent:null,grandParent:null,currentNode:e,childIndex:0,inVOnce:!1,helper(N){let C=x.helpers.get(N)||0;return x.helpers.set(N,C+1),N},removeHelper(N){let C=x.helpers.get(N);if(C){let P=C-1;P?x.helpers.set(N,P):x.helpers.delete(N)}},helperString(N){return`_${Wo[x.helper(N)]}`},replaceNode(N){x.parent.children[x.childIndex]=x.currentNode=N},removeNode(N){let C=x.parent.children,P=N?C.indexOf(N):x.currentNode?x.childIndex:-1;!N||N===x.currentNode?(x.currentNode=null,x.onNodeRemoved()):x.childIndex>P&&(x.childIndex--,x.onNodeRemoved()),x.parent.children.splice(P,1)},onNodeRemoved:Ie,addIdentifiers(N){},removeIdentifiers(N){},hoist(N){z(N)&&(N=Y(N)),x.hoists.push(N);let C=Y(`_hoisted_${x.hoists.length}`,!1,N.loc,2);return C.hoisted=N,C},cache(N,C=!1,P=!1){let w=K_(x.cached.length,N,C,P);return x.cached.push(w),w}};return x.filters=new Set,x}function _y(e,t){let n=Ey(e,t);oa(e,n),t.hoistStatic&&gy(e,n),t.ssr||yy(e,n),e.helpers=new Set([...n.helpers.keys()]),e.components=[...n.components],e.directives=[...n.directives],e.imports=n.imports,e.hoists=n.hoists,e.temps=n.temps,e.cached=n.cached,e.transformed=!0,e.filters=[...n.filters]}function yy(e,t){let{helper:n}=t,{children:o}=e;if(o.length===1){let r=dh(e);if(r&&r.codegenNode){let i=r.codegenNode;i.type===13&&Mc(i,t),e.codegenNode=i}else e.codegenNode=o[0]}else if(o.length>1){let r=64;e.codegenNode=ei(t,n(Qr),void 0,e.children,r,void 0,void 0,!0,void 0,!1)}}function by(e,t){let n=0,o=()=>{n--};for(;n<e.children.length;n++){let r=e.children[n];z(r)||(t.grandParent=t.parent,t.parent=e,t.childIndex=n,t.onNodeRemoved=o,oa(r,t))}}function oa(e,t){t.currentNode=e;let{nodeTransforms:n}=t,o=[];for(let i=0;i<n.length;i++){let s=n[i](e,t);if(s&&(H(s)?o.push(...s):o.push(s)),t.currentNode)e=t.currentNode;else return}switch(e.type){case 3:t.ssr||t.helper(oi);break;case 5:t.ssr||t.helper(ri);break;case 9:for(let i=0;i<e.branches.length;i++)oa(e.branches[i],t);break;case 10:case 11:case 1:case 0:by(e,t);break}t.currentNode=e;let r=o.length;for(;r--;)o[r]()}function vh(e,t){let n=z(e)?o=>o===e:o=>e.test(o);return(o,r)=>{if(o.type===1){let{props:i}=o;if(o.tagType===3&&i.some(ey))return;let s=[];for(let a=0;a<i.length;a++){let l=i[a];if(l.type===7&&n(l.name)){i.splice(a,1),a--;let c=t(o,l,r);c&&s.push(c)}}return s}}}var ra="/*@__PURE__*/",Eh=e=>`${Wo[e]}: _${Wo[e]}`;function Ny(e,{mode:t="function",prefixIdentifiers:n=t==="module",sourceMap:o=!1,filename:r="template.vue.html",scopeId:i=null,optimizeImports:s=!1,runtimeGlobalName:a="Vue",runtimeModuleName:l="vue",ssrRuntimeModuleName:c="vue/server-renderer",ssr:u=!1,isTS:f=!1,inSSR:d=!1}){let p={mode:t,prefixIdentifiers:n,sourceMap:o,filename:r,scopeId:i,optimizeImports:s,runtimeGlobalName:a,runtimeModuleName:l,ssrRuntimeModuleName:c,ssr:u,isTS:f,inSSR:d,source:e.source,code:"",column:1,line:1,offset:0,indentLevel:0,pure:!1,map:void 0,helper(m){return`_${Wo[m]}`},push(m,S=-2,T){p.code+=m},indent(){E(++p.indentLevel)},deindent(m=!1){m?--p.indentLevel:E(--p.indentLevel)},newline(){E(p.indentLevel)}};function E(m){p.push(`
`+"  ".repeat(m),0)}return p}function Sy(e,t={}){let n=Ny(e,t);t.onContextCreated&&t.onContextCreated(n);let{mode:o,push:r,prefixIdentifiers:i,indent:s,deindent:a,newline:l,scopeId:c,ssr:u}=n,f=Array.from(e.helpers),d=f.length>0,p=!i&&o!=="module";xy(e,n);let m=u?"ssrRender":"render",T=(u?["_ctx","_push","_parent","_attrs"]:["_ctx","_cache"]).join(", ");if(r(`function ${m}(${T}) {`),s(),p&&(r("with (_ctx) {"),s(),d&&(r(`const { ${f.map(Eh).join(", ")} } = _Vue
`,-1),l())),e.components.length&&(uc(e.components,"component",n),(e.directives.length||e.temps>0)&&l()),e.directives.length&&(uc(e.directives,"directive",n),e.temps>0&&l()),e.filters&&e.filters.length&&(l(),uc(e.filters,"filter",n),l()),e.temps>0){r("let ");for(let b=0;b<e.temps;b++)r(`${b>0?", ":""}_temp${b}`)}return(e.components.length||e.directives.length||e.temps)&&(r(`
`,0),l()),u||r("return "),e.codegenNode?Ze(e.codegenNode,n):r("null"),p&&(a(),r("}")),a(),r("}"),{ast:e,code:n.code,preamble:"",map:n.map?n.map.toJSON():void 0}}function xy(e,t){let{ssr:n,prefixIdentifiers:o,push:r,newline:i,runtimeModuleName:s,runtimeGlobalName:a,ssrRuntimeModuleName:l}=t,c=a,u=Array.from(e.helpers);if(u.length>0&&(r(`const _Vue = ${c}
`,-1),e.hoists.length)){let f=[Nc,Sc,oi,xc,Jd].filter(d=>u.includes(d)).map(Eh).join(", ");r(`const { ${f} } = _Vue
`,-1)}Ty(e.hoists,t),i(),r("return ")}function uc(e,t,{helper:n,push:o,newline:r,isTS:i}){let s=n(t==="filter"?Cc:t==="component"?Tc:Oc);for(let a=0;a<e.length;a++){let l=e[a],c=l.endsWith("__self");c&&(l=l.slice(0,-6)),o(`const ${ti(l,t)} = ${s}(${JSON.stringify(l)}${c?", true":""})${i?"!":""}`),a<e.length-1&&r()}}function Ty(e,t){if(!e.length)return;t.pure=!0;let{push:n,newline:o}=t;o();for(let r=0;r<e.length;r++){let i=e[r];i&&(n(`const _hoisted_${r+1} = `),Ze(i,t),o())}t.pure=!1}function Hc(e,t){let n=e.length>3||!1;t.push("["),n&&t.indent(),ai(e,t,n),n&&t.deindent(),t.push("]")}function ai(e,t,n=!1,o=!0){let{push:r,newline:i}=t;for(let s=0;s<e.length;s++){let a=e[s];z(a)?r(a,-3):H(a)?Hc(a,t):Ze(a,t),s<e.length-1&&(n?(o&&r(","),i()):o&&r(", "))}}function Ze(e,t){if(z(e)){t.push(e,-3);return}if(De(e)){t.push(t.helper(e));return}switch(e.type){case 1:case 9:case 11:Ze(e.codegenNode,t);break;case 2:wy(e,t);break;case 4:_h(e,t);break;case 5:Oy(e,t);break;case 12:Ze(e.codegenNode,t);break;case 8:yh(e,t);break;case 3:Ay(e,t);break;case 13:Dy(e,t);break;case 14:ky(e,t);break;case 15:Ry(e,t);break;case 17:Vy(e,t);break;case 18:Py(e,t);break;case 19:My(e,t);break;case 20:Ly(e,t);break;case 21:ai(e.body,t,!0,!1);break;case 22:break;case 23:break;case 24:break;case 25:break;case 26:break;case 10:break;default:}}function wy(e,t){t.push(JSON.stringify(e.content),-3,e)}function _h(e,t){let{content:n,isStatic:o}=e;t.push(o?JSON.stringify(n):n,-3,e)}function Oy(e,t){let{push:n,helper:o,pure:r}=t;r&&n(ra),n(`${o(ri)}(`),Ze(e.content,t),n(")")}function yh(e,t){for(let n=0;n<e.children.length;n++){let o=e.children[n];z(o)?t.push(o,-3):Ze(o,t)}}function Cy(e,t){let{push:n}=t;if(e.type===8)n("["),yh(e,t),n("]");else if(e.isStatic){let o=$c(e.content)?e.content:JSON.stringify(e.content);n(o,-2,e)}else n(`[${e.content}]`,-3,e)}function Ay(e,t){let{push:n,helper:o,pure:r}=t;r&&n(ra),n(`${o(oi)}(${JSON.stringify(e.content)})`,-3,e)}function Dy(e,t){let{push:n,helper:o,pure:r}=t,{tag:i,props:s,children:a,patchFlag:l,dynamicProps:c,directives:u,isBlock:f,disableTracking:d,isComponent:p}=e,E;l&&(E=String(l)),u&&n(o(Ac)+"("),f&&n(`(${o(vo)}(${d?"true":""}), `),r&&n(ra);let m=f?zo(t.inSSR,p):Xo(t.inSSR,p);n(o(m)+"(",-2,e),ai(Iy([i,s,a,E,c]),t),n(")"),f&&n(")"),u&&(n(", "),Ze(u,t),n(")"))}function Iy(e){let t=e.length;for(;t--&&e[t]==null;);return e.slice(0,t+1).map(n=>n||"null")}function ky(e,t){let{push:n,helper:o,pure:r}=t,i=z(e.callee)?e.callee:o(e.callee);r&&n(ra),n(i+"(",-2,e),ai(e.arguments,t),n(")")}function Ry(e,t){let{push:n,indent:o,deindent:r,newline:i}=t,{properties:s}=e;if(!s.length){n("{}",-2,e);return}let a=s.length>1||!1;n(a?"{":"{ "),a&&o();for(let l=0;l<s.length;l++){let{key:c,value:u}=s[l];Cy(c,t),n(": "),Ze(u,t),l<s.length-1&&(n(","),i())}a&&r(),n(a?"}":" }")}function Vy(e,t){Hc(e.elements,t)}function Py(e,t){let{push:n,indent:o,deindent:r}=t,{params:i,returns:s,body:a,newline:l,isSlot:c}=e;c&&n(`_${Wo[Vc]}(`),n("(",-2,e),H(i)?ai(i,t):i&&Ze(i,t),n(") => "),(l||a)&&(n("{"),o()),s?(l&&n("return "),H(s)?Hc(s,t):Ze(s,t)):a&&Ze(a,t),(l||a)&&(r(),n("}")),c&&(e.isNonScopedSlot&&n(", undefined, true"),n(")"))}function My(e,t){let{test:n,consequent:o,alternate:r,newline:i}=e,{push:s,indent:a,deindent:l,newline:c}=t;if(n.type===4){let f=!$c(n.content);f&&s("("),_h(n,t),f&&s(")")}else s("("),Ze(n,t),s(")");i&&a(),t.indentLevel++,i||s(" "),s("? "),Ze(o,t),t.indentLevel--,i&&c(),i||s(" "),s(": ");let u=r.type===19;u||t.indentLevel++,Ze(r,t),u||t.indentLevel--,i&&l(!0)}function Ly(e,t){let{push:n,helper:o,indent:r,deindent:i,newline:s}=t,{needPauseTracking:a,needArraySpread:l}=e;l&&n("[...("),n(`_cache[${e.index}] || (`),a&&(r(),n(`${o(Js)}(-1`),e.inVOnce&&n(", true"),n("),"),s(),n("(")),n(`_cache[${e.index}] = `),Ze(e.value,t),a&&(n(`).cacheIndex = ${e.index},`),s(),n(`${o(Js)}(1),`),s(),n(`_cache[${e.index}]`),i()),n(")"),l&&n(")]")}var vS=new RegExp("\\b"+"arguments,await,break,case,catch,class,const,continue,debugger,default,delete,do,else,export,extends,finally,for,function,if,import,let,new,return,super,switch,throw,try,var,void,while,with,yield".split(",").join("\\b|\\b")+"\\b");var $y=vh(/^(?:if|else|else-if)$/,(e,t,n)=>Fy(e,t,n,(o,r,i)=>{let s=n.parent.children,a=s.indexOf(o),l=0;for(;a-->=0;){let c=s[a];c&&c.type===9&&(l+=c.branches.length)}return()=>{if(i)o.codegenNode=Fd(r,l,n);else{let c=Uy(o.codegenNode);c.alternate=Fd(r,l+o.branches.length-1,n)}}}));function Fy(e,t,n,o){if(t.name!=="else"&&(!t.exp||!t.exp.content.trim())){let r=t.exp?t.exp.loc:e.loc;n.onError(ye(28,t.loc)),t.exp=Y("true",!1,r)}if(t.name==="if"){let r=$d(e,t),i={type:9,loc:dy(e.loc),branches:[r]};if(n.replaceNode(i),o)return o(i,r,!0)}else{let r=n.parent.children,i=[],s=r.indexOf(e);for(;s-->=-1;){let a=r[s];if(a&&na(a)){n.removeNode(a);continue}if(a&&a.type===9){(t.name==="else-if"||t.name==="else")&&a.branches[a.branches.length-1].condition===void 0&&n.onError(ye(30,e.loc)),n.removeNode();let l=$d(e,t);a.branches.push(l);let c=o&&o(a,l,!1);oa(l,n),c&&c(),n.currentNode=null}else n.onError(ye(30,e.loc));break}}}function $d(e,t){let n=e.tagType===3;return{type:10,loc:e.loc,condition:t.name==="else"?void 0:t.exp,children:n&&!ct(e,"for")?e.children:[e],userKey:si(e,"key"),isTemplateIf:n}}function Fd(e,t,n){return e.condition?hc(e.condition,Ud(e,t,n),Le(n.helper(oi),['""',"true"])):Ud(e,t,n)}function Ud(e,t,n){let{helper:o}=n,r=Ce("key",Y(`${t}`,!1,Tt,2)),{children:i}=e,s=i[0];if(i.length!==1||s.type!==1)if(i.length===1&&s.type===11){let l=s.codegenNode;return ea(l,r,n),l}else return ei(n,o(Qr),Mt([r]),i,64,void 0,void 0,!0,!1,!1,e.loc);else{let l=s.codegenNode,c=oy(l);return c.type===13&&Mc(c,n),ea(c,r,n),l}}function Uy(e){for(;;)if(e.type===19)if(e.alternate.type===19)e=e.alternate;else return e;else e.type===20&&(e=e.value)}var By=vh("for",(e,t,n)=>{let{helper:o,removeHelper:r}=n;return Hy(e,t,n,i=>{let s=Le(o(Dc),[i.source]),a=Qs(e),l=ct(e,"memo"),c=si(e,"key",!1,!0);c&&c.type;let u=c&&(c.type===6?c.value?Y(c.value.content,!0):void 0:c.exp),f=u?Ce("key",u):null,d=i.source.type===4&&i.source.constType>0,p=d?64:c?128:256;return i.codegenNode=ei(n,o(Qr),void 0,s,p,void 0,void 0,!0,!d,!1,e.loc),()=>{var E;let m,{children:S}=i,T=S.length!==1||S[0].type!==1,b=Zs(e)?e:a&&e.children.length===1&&Zs(e.children[0])?e.children[0]:null;if(b)m=b.codegenNode,a&&f&&ea(m,f,n);else if(T)m=ei(n,o(Qr),f?Mt([f]):void 0,e.children,64,void 0,void 0,!0,void 0,!1);else{m=S[0].codegenNode,a&&f&&ea(m,f,n);let v=!d||m.isBlockRequired===!0;m.isBlock!==v&&(m.isBlock?(r(vo),r(zo(n.inSSR,m.isComponent))):r(Xo(n.inSSR,m.isComponent))),m.isBlock=v,m.isBlock?(o(vo),o(zo(n.inSSR,m.isComponent))):(o(Xo(n.inSSR,m.isComponent)),m.needsPatch&&(m.patchFlag=((E=m.patchFlag)!=null?E:0)|512))}if(l){let v=Ko(_c(i.parseResult,[Y("_cached")]));v.body=X_([Lt(["const _memo = (",l.exp,")"]),Lt(["if (_cached && _cached.el",...u?[" && _cached.key === (",u,")"]:[],` && ${n.helperString(Zd)}(_cached, _memo)) return _cached`]),Lt(["const _item = ",m]),Y("_item.memo = _memo"),Y("return _item")]),s.arguments.push(v,Y("_cache"),Y(String(n.cached.length))),n.cached.push(null)}else s.arguments.push(Ko(_c(i.parseResult),m,!0))}})});function Hy(e,t,n,o){if(!t.exp){n.onError(ye(31,t.loc));return}let r=t.forParseResult;if(!r){n.onError(ye(32,t.loc));return}bh(r,n);let{addIdentifiers:i,removeIdentifiers:s,scopes:a}=n,{source:l,value:c,key:u,index:f}=r,d={type:11,loc:t.loc,source:l,valueAlias:c,keyAlias:u,objectIndexAlias:f,parseResult:r,children:Qs(e)?e.children:[e]};n.replaceNode(d),a.vFor++;let p=o&&o(d);return()=>{a.vFor--,p&&p()}}function bh(e,t){e.finalized||(e.finalized=!0)}function _c({value:e,key:t,index:n},o=[]){return jy([e,t,n,...o])}function jy(e){let t=e.length;for(;t--&&!e[t];);return e.slice(0,t+1).map((n,o)=>n||Y("_".repeat(o+1),!1))}var Bd=Y("undefined",!1),Wy=(e,t)=>{if(e.type===1&&(e.tagType===1||e.tagType===3)){let n=ct(e,"slot");if(n)return n.exp,t.scopes.vSlot++,()=>{t.scopes.vSlot--}}};var Ky=(e,t,n,o)=>Ko(e,n,!1,!0,n.length?n[0].loc:o);function Xy(e,t,n=Ky){t.helper(Vc);let{children:o,loc:r}=e,i=[],s=[],a=t.scopes.vSlot>0||t.scopes.vFor>0,l=ct(e,"slot",!0);if(l){let{arg:S,exp:T}=l;S&&!Qe(S)&&(a=!0),i.push(Ce(S||Y("default",!0),n(T,void 0,o,r)))}let c=!1,u=!1,f=[],d=new Set,p=0;for(let S=0;S<o.length;S++){let T=o[S],b;if(!Qs(T)||!(b=ct(T,"slot",!0))){T.type!==3&&f.push(T);continue}if(l){t.onError(ye(37,b.loc));break}c=!0;let{children:v,loc:y}=T,{arg:g=Y("default",!0),exp:D,loc:I}=b,x;Qe(g)?x=g?g.content:"default":a=!0;let N=ct(T,"for"),C=n(D,N,v,y),P,w;if(P=ct(T,"if"))a=!0,s.push(hc(P.exp,js(g,C,p++),Bd));else if(w=ct(T,/^else(?:-if)?$/,!0)){let L=S,M;for(;L--&&(M=o[L],!!na(M)););if(M&&Qs(M)&&ct(M,/^(?:else-)?if$/)){let W=s[s.length-1];for(;W.alternate.type===19;)W=W.alternate;W.alternate=w.exp?hc(w.exp,js(g,C,p++),Bd):js(g,C,p++)}else t.onError(ye(30,w.loc))}else if(N){a=!0;let L=N.forParseResult;L?(bh(L,t),s.push(Le(t.helper(Dc),[L.source,Ko(_c(L),js(g,C),!0)]))):t.onError(ye(32,N.loc))}else{if(x){if(d.has(x)){t.onError(ye(38,I));continue}d.add(x),x==="default"&&(u=!0)}i.push(Ce(g,C))}}if(!l){let S=(T,b)=>{let v=n(T,void 0,b,r);return t.compatConfig&&(v.isNonScopedSlot=!0),Ce("default",v)};c?f.length&&!f.every(Uc)&&(u?t.onError(ye(39,f[0].loc)):i.push(S(void 0,f))):i.push(S(void 0,o))}let E=a?2:zs(e.children)?3:1,m=Mt(i.concat(Ce("_",Y(E+"",!1))),r);return s.length&&(m=Le(t.helper(Qd),[m,mo(s)])),{slots:m,hasDynamicSlots:a}}function js(e,t,n){let o=[Ce("name",e),Ce("fn",t)];return n!=null&&o.push(Ce("key",Y(String(n),!0))),Mt(o)}function zs(e){for(let t=0;t<e.length;t++){let n=e[t];switch(n.type){case 1:if(n.tagType===2||zs(n.children))return!0;break;case 9:if(zs(n.branches))return!0;break;case 10:case 11:if(zs(n.children))return!0;break}}return!1}var Nh=new WeakMap,zy=(e,t)=>function(){if(e=t.currentNode,!(e.type===1&&(e.tagType===0||e.tagType===1)))return;let{tag:o,props:r}=e,i=e.tagType===1,s=i?Gy(e,t):`"${o}"`,a=se(s)&&s.callee===wc,l,c,u=0,f,d,p,E=!1,m=!1,S=a||s===Yr||s===bc||!i&&(o==="svg"||o==="foreignObject"||o==="math");if(r.length>0){let b=Sh(e,t,void 0,i,a);l=b.props,u=b.patchFlag,d=b.dynamicPropNames,E=b.needsPatch,m=b.isBlockRequired;let v=b.directives;p=v&&v.length?mo(v.map(y=>Jy(y,t))):void 0,b.shouldUseBlock&&(S=!0)}if(e.children.length>0)if(s===Gs&&(S=!0,u|=1024),i&&s!==Yr&&s!==Gs){let{slots:v,hasDynamicSlots:y}=Xy(e,t);c=v,y&&(u|=1024)}else if(e.children.length===1&&s!==Yr){let v=e.children[0],y=v.type,g=y===5||y===8;g&&ft(v,t)===0&&(u|=1),g||y===2?c=v:c=e.children}else c=e.children;d&&d.length&&(f=Yy(d));let T=e.codegenNode=ei(t,s,l,c,u===0?void 0:u,f,p,!!S,!1,i,e.loc);E=E&&(u===0||u===32),E&&(T.needsPatch=!0),m&&(T.isBlockRequired=!0)};function Gy(e,t,n=!1){let{tag:o}=e,r=yc(o),i=si(e,"is",!1,!0);if(i)if(r||go("COMPILER_IS_ON_ELEMENT",t)){let a;if(i.type===6?a=i.value&&Y(i.value.content,!0):(a=i.exp,a||(a=Y("is",!1,i.arg.loc))),a)return Le(t.helper(wc),[a])}else i.type===6&&i.value.content.startsWith("vue:")&&(o=i.value.content.slice(4));let s=nh(o)||t.isBuiltInComponent(o);return s?(n||t.helper(s),s):(t.helper(Tc),t.components.add(o),ti(o,"component"))}function Sh(e,t,n=e.props,o,r,i=!1){let{tag:s,loc:a,children:l}=e,c=[],u=[],f=[],d=l.length>0,p=!1,E=!1,m=0,S=!1,T=!1,b=!1,v=!1,y=!1,g=!1,D=[],I=w=>{c.length&&(u.push(Mt(Hd(c),a)),c=[]),w&&u.push(w)},x=()=>{t.scopes.vFor>0&&c.push(Ce(Y("ref_for",!0),Y("true")))},N=({key:w,value:L})=>{if(Qe(w)){let M=w.content,W=zt(M);if(W&&(!o||r)&&M.toLowerCase()!=="onclick"&&M!=="onUpdate:modelValue"&&!Ft(M)&&(v=!0),W&&Ft(M)&&(g=!0),M==="ref"&&(S=!0),W&&L.type===14&&(L=L.arguments[0]),L.type===20||(L.type===4||L.type===8)&&ft(L,t)>0)return;M==="class"?T=!0:M==="style"?b=!0:M!=="ref"&&M!=="key"&&!D.includes(M)&&D.push(M),o&&(M==="class"||M==="style")&&!D.includes(M)&&D.push(M)}else y=!0};for(let w=0;w<n.length;w++){let L=n[w];if(L.type===6){let{loc:M,name:W,nameLoc:j,value:ae}=L,pe=!0;if(W==="ref"&&(S=!0,x()),W==="is"&&(yc(s)||ae&&ae.content.startsWith("vue:")||go("COMPILER_IS_ON_ELEMENT",t)))continue;c.push(Ce(Y(W,!0,j),Y(ae?ae.content:"",pe,ae?ae.loc:M)))}else{let{name:M,arg:W,exp:j,loc:ae,modifiers:pe}=L,me=M==="bind",ie=M==="on";if(M==="slot"){o||t.onError(ye(40,ae));continue}if(M==="once"||M==="memo"||M==="is"||me&&Hn(W,"is")&&(yc(s)||go("COMPILER_IS_ON_ELEMENT",t))||ie&&i)continue;if(me&&Hn(W,"key")&&(p=!0),ie&&d&&W&&Qe(W)&&ce(W.content)==="vue:beforeUpdate"&&(p=!0,E=!0),me&&Hn(W,"ref")&&x(),!W&&(me||ie)){if(y=!0,j)if(me){if(I(),go("COMPILER_V_BIND_OBJECT_ORDER",t)){u.unshift(j);continue}x(),I(),u.push(j)}else I({type:14,loc:ae,callee:t.helper(Rc),arguments:o?[j]:[j,"true"]});else t.onError(ye(me?34:35,ae));continue}me&&pe.some(ve=>ve.content==="prop")&&(m|=32);let $e=t.directiveTransforms[M];if($e){let{props:ve,needRuntime:et}=$e(L,e,t);!i&&ve.forEach(N),ie&&W&&!Qe(W)?I(Mt(ve,a)):c.push(...ve),et&&(f.push(L),De(et)&&Nh.set(L,et))}else za(M)||(f.push(L),d&&(p=!0,E=!0))}}let C;u.length?(I(),u.length>1?C=Le(t.helper(qs),u,a):C=u[0]):c.length&&(C=Mt(Hd(c),a)),y?m|=16:(T&&!o&&(m|=2),b&&!o&&(m|=4),D.length&&(m|=8),v&&(m|=32));let P=(m===0||m===32)&&(S||g||f.length>0);if(!p&&P&&(m|=512),!t.inSSR&&C)switch(C.type){case 15:let w=-1,L=-1,M=!1;for(let ae=0;ae<C.properties.length;ae++){let pe=C.properties[ae].key;Qe(pe)?pe.content==="class"?w=ae:pe.content==="style"&&(L=ae):pe.isHandlerKey||(M=!0)}let W=C.properties[w],j=C.properties[L];M?C=Le(t.helper(Zr),[C]):(W&&!Qe(W.value)&&(W.value=Le(t.helper(Ic),[W.value])),j&&(b||j.value.type===4&&j.value.content.trim()[0]==="["||j.value.type===17)&&(j.value=Le(t.helper(kc),[j.value])));break;case 14:break;default:C=Le(t.helper(Zr),[Le(t.helper(ii),[C])]);break}return{props:C,directives:f,patchFlag:m,dynamicPropNames:D,shouldUseBlock:p,needsPatch:P,isBlockRequired:E}}function Hd(e){let t=new Map,n=[];for(let o=0;o<e.length;o++){let r=e[o];if(r.key.type===8||!r.key.isStatic){n.push(r);continue}let i=r.key.content,s=t.get(i);s?(i==="style"||i==="class"||zt(i))&&qy(s,r):(t.set(i,r),n.push(r))}return n}function qy(e,t){e.value.type===17?e.value.elements.push(t.value):e.value=mo([e.value,t.value],e.loc)}function Jy(e,t){let n=[],o=Nh.get(e);o?n.push(t.helperString(o)):(t.helper(Oc),t.directives.add(e.name),n.push(ti(e.name,"directive")));let{loc:r}=e;if(e.exp&&n.push(e.exp),e.arg&&(e.exp||n.push("void 0"),n.push(e.arg)),Object.keys(e.modifiers).length){e.arg||(e.exp||n.push("void 0"),n.push("void 0"));let i=Y("true",!1,r);n.push(Mt(e.modifiers.map(s=>Ce(s,i)),r))}return mo(n,e.loc)}function Yy(e){let t="[";for(let n=0,o=e.length;n<o;n++)t+=JSON.stringify(e[n]),n<o-1&&(t+=", ");return t+"]"}function yc(e){return e==="component"||e==="Component"}var Qy=(e,t)=>{if(Zs(e)){let{children:n,loc:o}=e,{slotName:r,slotProps:i}=Zy(e,t),s=[t.prefixIdentifiers?"_ctx.$slots":"$slots",r,"{}","undefined","true"],a=2;i&&(s[2]=i,a=3),n.length&&(s[3]=Ko([],n,!1,!1,o),a=4),t.scopeId&&!t.slotted&&(a=5),s.splice(a),e.codegenNode=Le(t.helper(Yd),s,o)}};function Zy(e,t){let n='"default"',o,r=[];for(let i=0;i<e.props.length;i++){let s=e.props[i];if(s.type===6)s.value&&(s.name==="name"?n=JSON.stringify(s.value.content):(s.name=ce(s.name),r.push(s)));else if(s.name==="bind"&&Hn(s.arg,"name")){if(s.exp)n=s.exp;else if(s.arg&&s.arg.type===4){let a=ce(s.arg.content);n=s.exp=Y(a,!1,s.arg.loc)}}else s.name==="bind"&&s.arg&&Qe(s.arg)&&(s.arg.content=ce(s.arg.content)),r.push(s)}if(r.length>0){let{props:i,directives:s}=Sh(e,t,r,!1,!1);o=i,s.length&&t.onError(ye(36,s[0].loc))}return{slotName:n,slotProps:o}}var jc=(e,t,n,o)=>{let{loc:r,modifiers:i,arg:s}=e;!e.exp&&!i.length&&n.onError(ye(35,r));let a;if(s.type===4)if(s.isStatic){let f=s.content;f.startsWith("vue:")&&(f=`vnode-${f.slice(4)}`);let d=t.tagType!==0||f.startsWith("vnode")||!/[A-Z]/.test(f)?ln(ce(f)):`on:${f}`;a=Y(d,!0,s.loc)}else a=Lt([`${n.helperString(dc)}(`,s,")"]);else a=s,a.children.unshift(`${n.helperString(dc)}(`),a.children.push(")");let l=e.exp;l&&!l.content.trim()&&(l=void 0);let c=n.cacheHandlers&&!l&&!n.inVOnce;if(l){let f=ih(l),d=!(f||Z_(l)),p=l.content.includes(";");(d||c&&f)&&(l=Lt([`${d?"$event":"(...args)"} => ${p?"{":"("}`,l,p?"}":")"]))}let u={props:[Ce(a,l||Y("() => {}",!1,r))]};return o&&(u=o(u)),c&&(u.props[0].value=n.cache(u.props[0].value)),u.props.forEach(f=>f.key.isHandlerKey=!0),u},eb=(e,t,n)=>{let{modifiers:o,loc:r}=e,i=e.arg,{exp:s}=e;return s&&s.type===4&&!s.content.trim()&&(s=void 0),i.type!==4?(i.children.unshift("("),i.children.push(') || ""')):i.isStatic||(i.content=i.content?`${i.content} || ""`:'""'),o.some(a=>a.content==="camel")&&(i.type===4?i.isStatic?i.content=ce(i.content):i.content=`${n.helperString(pc)}(${i.content})`:(i.children.unshift(`${n.helperString(pc)}(`),i.children.push(")"))),n.inSSR||(o.some(a=>a.content==="prop")&&jd(i,"."),o.some(a=>a.content==="attr")&&jd(i,"^")),{props:[Ce(i,s)]}},jd=(e,t)=>{e.type===4?e.isStatic?e.content=t+e.content:e.content=`\`${t}\${${e.content}}\``:(e.children.unshift(`'${t}' + (`),e.children.push(")"))},tb=(e,t)=>{if(e.type===0||e.type===1||e.type===11||e.type===10)return()=>{let n=e.children,o,r=!1;for(let i=0;i<n.length;i++){let s=n[i];if(fc(s)){r=!0;for(let a=i+1;a<n.length;a++){let l=n[a];if(fc(l))o||(o=n[i]=Lt([s],s.loc)),o.children.push(" + ",l),n.splice(a,1),a--;else{o=void 0;break}}}}if(!(!r||n.length===1&&(e.type===0||e.type===1&&e.tagType===0&&!e.props.find(i=>i.type===7&&!t.directiveTransforms[i.name])&&e.tag!=="template")))for(let i=0;i<n.length;i++){let s=n[i];if(fc(s)||s.type===8){let a=[];(s.type!==2||s.content!==" ")&&a.push(s),!t.ssr&&ft(s,t)===0&&a.push("1"),n[i]={type:12,content:s,loc:s.loc,codegenNode:Le(t.helper(xc),a)}}}}},Wd=new WeakSet,nb=(e,t)=>{if(e.type===1&&ct(e,"once",!0))return Wd.has(e)||t.inVOnce||t.inSSR?void 0:(Wd.add(e),t.inVOnce=!0,t.helper(Js),()=>{t.inVOnce=!1;let n=t.currentNode;n.codegenNode&&(n.codegenNode=t.cache(n.codegenNode,!0,!0))})},Wc=(e,t,n)=>{let{exp:o,arg:r}=e;if(!o)return n.onError(ye(41,e.loc)),Jr();let i=o.loc.source.trim(),s=o.type===4?o.content:i,a=n.bindingMetadata[i];if(a==="props"||a==="props-aliased")return n.onError(ye(44,o.loc)),Jr();if(a==="literal-const"||a==="setup-const")return n.onError(ye(45,o.loc)),Jr();if(!s.trim()||!ih(o))return n.onError(ye(42,o.loc)),Jr();let l=r||Y("modelValue",!0),c=r?Qe(r)?`onUpdate:${ce(r.content)}`:Lt(['"onUpdate:" + ',r]):"onUpdate:modelValue",u,f=n.isTS?"($event: any)":"$event";u=Lt([`${f} => ((`,o,") = $event)"]);let d=[Ce(l,e.exp),Ce(c,u)];if(e.modifiers.length&&t.tagType===1){let p=e.modifiers.map(m=>m.content).map(m=>($c(m)?m:JSON.stringify(m))+": true").join(", "),E=r?Qe(r)?`${r.content}Modifiers`:Lt([r,' + "Modifiers"']):"modelModifiers";d.push(Ce(E,Y(`{ ${p} }`,!1,e.loc,2)))}return Jr(d)};function Jr(e=[]){return{props:e}}var ob=/[\w).+\-_$\]]/,rb=(e,t)=>{go("COMPILER_FILTERS",t)&&(e.type===5?ta(e.content,t):e.type===1&&e.props.forEach(n=>{n.type===7&&n.name!=="for"&&n.exp&&ta(n.exp,t)}))};function ta(e,t){if(e.type===4)Kd(e,t);else for(let n=0;n<e.children.length;n++){let o=e.children[n];typeof o=="object"&&(o.type===4?Kd(o,t):o.type===8?ta(o,t):o.type===5&&ta(o.content,t))}}function Kd(e,t){let n=e.content,o=!1,r=!1,i=!1,s=!1,a=0,l=0,c=0,u=0,f,d,p,E,m=[];for(p=0;p<n.length;p++)if(d=f,f=n.charCodeAt(p),o)f===39&&d!==92&&(o=!1);else if(r)f===34&&d!==92&&(r=!1);else if(i)f===96&&d!==92&&(i=!1);else if(s)f===47&&d!==92&&(s=!1);else if(f===124&&n.charCodeAt(p+1)!==124&&n.charCodeAt(p-1)!==124&&!a&&!l&&!c)E===void 0?(u=p+1,E=n.slice(0,p).trim()):S();else{switch(f){case 34:r=!0;break;case 39:o=!0;break;case 96:i=!0;break;case 40:c++;break;case 41:c--;break;case 91:l++;break;case 93:l--;break;case 123:a++;break;case 125:a--;break}if(f===47){let T=p-1,b;for(;T>=0&&(b=n.charAt(T),b===" ");T--);(!b||!ob.test(b))&&(s=!0)}}E===void 0?E=n.slice(0,p).trim():u!==0&&S();function S(){m.push(n.slice(u,p).trim()),u=p+1}if(m.length){for(p=0;p<m.length;p++)E=ib(E,m[p],t);e.content=E,e.ast=void 0}}function ib(e,t,n){n.helper(Cc);let o=t.indexOf("(");if(o<0)return n.filters.add(t),`${ti(t,"filter")}(${e})`;{let r=t.slice(0,o),i=t.slice(o+1);return n.filters.add(r),`${ti(r,"filter")}(${e}${i!==")"?","+i:i}`}}var Xd=new WeakSet,sb=(e,t)=>{if(e.type===1){let n=ct(e,"memo");return!n||Xd.has(e)||t.inSSR?void 0:(Xd.add(e),()=>{let o=e.codegenNode||t.currentNode.codegenNode;o&&o.type===13&&(e.tagType!==1&&Mc(o,t),e.codegenNode=Le(t.helper(Pc),[n.exp,Ko(void 0,o),"_cache",String(t.cached.length)]),t.cached.push(null))})}},ab=(e,t)=>{if(e.type===1){for(let n of e.props)if(n.type===7&&n.name==="bind"&&(!n.exp||n.exp.type===4&&!n.exp.content.trim())&&n.arg){let o=n.arg;if(o.type!==4||!o.isStatic)t.onError(ye(53,o.loc)),n.exp=Y("",!0,o.loc);else{let r=ce(o.content);(oh.test(r[0])||r[0]==="-")&&(n.exp=Y(r,!1,o.loc))}}}};function lb(e){return[[ab,nb,$y,sb,By,rb,Qy,zy,Wy,tb],{on:jc,bind:eb,model:Wc}]}function xh(e,t={}){let n=t.onError||Lc,o=t.mode==="module";t.prefixIdentifiers===!0?n(ye(48)):o&&n(ye(49));let r=!1;t.cacheHandlers&&n(ye(50)),t.scopeId&&!o&&n(ye(51));let i=J({},t,{prefixIdentifiers:r}),s=z(e)?ph(e,i):e,[a,l]=lb();return _y(s,J({},i,{nodeTransforms:[...a,...t.nodeTransforms||[]],directiveTransforms:J({},l,t.directiveTransforms||{})})),Sy(s,i)}var Th=()=>({props:[]});var Oh=Symbol(""),Ch=Symbol(""),Ah=Symbol(""),Dh=Symbol(""),Kc=Symbol(""),Ih=Symbol(""),kh=Symbol(""),Rh=Symbol(""),Xc=Symbol(""),Vh=Symbol("");eh({[Oh]:"vModelRadio",[Ch]:"vModelCheckbox",[Ah]:"vModelText",[Dh]:"vModelSelect",[Kc]:"vModelDynamic",[Ih]:"withModifiers",[kh]:"withKeys",[Rh]:"vShow",[Xc]:"Transition",[Vh]:"TransitionGroup"});var qo;function cb(e,t=!1){return qo||(qo=document.createElement("div")),t?(qo.innerHTML=`<div foo="${e.replace(/"/g,"&quot;")}">`,qo.children[0].getAttribute("foo")):(qo.innerHTML=e,qo.textContent)}var fb={parseMode:"html",isVoidTag:qf,isNativeTag:e=>qa(e)||Ja(e)||Ya(e),isPreTag:e=>e==="pre",isIgnoreNewlineTag:e=>e==="pre"||e==="textarea",decodeEntities:cb,isBuiltInComponent:e=>{if(e==="Transition"||e==="transition")return Xc;if(e==="TransitionGroup"||e==="transition-group")return Vh},getNamespace(e,t,n){let o=t?t.ns:n;if(t&&o===2)if(t.tag==="annotation-xml"){if(e==="svg")return 1;t.props.some(r=>r.type===6&&r.name==="encoding"&&r.value!=null&&(r.value.content==="text/html"||r.value.content==="application/xhtml+xml"))&&(o=0)}else/^m(?:[ions]|text)$/.test(t.tag)&&e!=="mglyph"&&e!=="malignmark"&&(o=0);else t&&o===1&&(t.tag==="foreignObject"||t.tag==="desc"||t.tag==="title")&&(o=0);if(o===0){if(e==="svg")return 1;if(e==="math")return 2}return o}},ub=e=>{e.type===1&&e.props.forEach((t,n)=>{t.type===6&&t.name==="style"&&t.value&&(e.props[n]={type:7,name:"bind",arg:Y("style",!0,t.loc),exp:pb(t.value.content,t.loc),modifiers:[],loc:t.loc})})},pb=(e,t)=>{let n=Ga(e);return Y(JSON.stringify(n),!1,t,3)};function Sn(e,t){return ye(e,t,void 0)}var db=(e,t,n)=>{let{exp:o,loc:r}=e;return o||n.onError(Sn(54,r)),t.children.length&&(n.onError(Sn(55,r)),t.children.length=0),{props:[Ce(Y("innerHTML",!0,r),o||Y("",!0))]}},hb=(e,t,n)=>{let{exp:o,loc:r}=e;return o||n.onError(Sn(56,r)),t.children.length&&(n.onError(Sn(57,r)),t.children.length=0),{props:[Ce(Y("textContent",!0),o?ft(o,n)>0?o:Le(n.helperString(ri),[o],r):Y("",!0))]}},mb=(e,t,n)=>{let o=Wc(e,t,n);if(!o.props.length||t.tagType===1)return o;e.arg&&n.onError(Sn(59,e.arg.loc));function r(){let a=ct(t,"bind");a&&Hn(a.arg,"value")&&n.onError(Sn(61,a.loc))}let{tag:i}=t,s=n.isCustomElement(i);if(i==="input"||i==="textarea"||i==="select"||s){let a=Ah,l=!1;if(i==="input"||s){let c=si(t,"type");if(c){if(c.type===7)a=Kc;else if(c.value)switch(c.value.content){case"radio":a=Oh;break;case"checkbox":a=Ch;break;case"file":l=!0,n.onError(Sn(60,e.loc));break;default:break}}else sh(t)&&(a=Kc)}else i==="select"&&(a=Dh);l||(o.needRuntime=n.helper(a))}else n.onError(Sn(58,e.loc));return o.props=o.props.filter(a=>!(a.key.type===4&&a.key.content==="modelValue")),o},gb=He("passive,once,capture"),vb=He("stop,prevent,self,ctrl,shift,alt,meta,exact,middle"),Eb=He("left,right"),Ph=He("onkeyup,onkeydown,onkeypress"),_b=(e,t,n,o)=>{let r=[],i=[],s=[];for(let a=0;a<t.length;a++){let l=t[a].content;l==="native"&&Go("COMPILER_V_ON_NATIVE",n,o)||gb(l)?s.push(l):Eb(l)?Qe(e)?Ph(e.content.toLowerCase())?r.push(l):i.push(l):(r.push(l),i.push(l)):vb(l)?i.push(l):r.push(l)}return{keyModifiers:r,nonKeyModifiers:i,eventOptionModifiers:s}},wh=(e,t)=>Qe(e)&&e.content.toLowerCase()==="onclick"?Y(t,!0):e.type!==4?Lt(["(",e,`) === "onClick" ? "${t}" : (`,e,")"]):e,yb=(e,t,n)=>jc(e,t,n,o=>{let{modifiers:r}=e;if(!r.length)return o;let{key:i,value:s}=o.props[0],{keyModifiers:a,nonKeyModifiers:l,eventOptionModifiers:c}=_b(i,r,n,e.loc);if(l.includes("right")&&(i=wh(i,"onContextmenu")),l.includes("middle")&&(i=wh(i,"onMouseup")),l.length&&(s=Le(n.helper(Ih),[s,JSON.stringify(l)])),a.length&&(!Qe(i)||Ph(i.content.toLowerCase()))&&(s=Le(n.helper(kh),[s,JSON.stringify(a)])),c.length){let u=c.map(Dt).join("");i=Qe(i)?Y(`${i.content}${u}`,!0):Lt(["(",i,`) + "${u}"`])}return{props:[Ce(i,s)]}}),bb=(e,t,n)=>{let{exp:o,loc:r}=e;return o||n.onError(Sn(62,r)),{props:[],needRuntime:n.helper(Rh)}},Nb=(e,t)=>{if(e.type===1&&e.tagType===1&&t.isBuiltInComponent(e.tag)===Xc)return()=>{if(!e.children.length)return;let o=Mh(e),r=e.children[0];if(r.type===1)for(let i of r.props)i.type===7&&i.name==="show"&&e.props.push({type:6,name:"persisted",nameLoc:e.loc,value:void 0,loc:e.loc})}};function Mh(e){let t=e.children=e.children.filter(o=>!na(o)),n=t[0];return t.length!==1||n.type===11||n.type===9&&n.branches.some(Mh)}var Sb=(e,t)=>{e.type===1&&e.tagType===0&&(e.tag==="script"||e.tag==="style")&&t.removeNode()};var xb=[ub,Nb],Tb={cloak:Th,html:db,text:hb,model:mb,on:yb,show:bb};function Lh(e,t={}){return xh(e,J({},fb,t,{nodeTransforms:[Sb,...xb,...t.nodeTransforms||[]],directiveTransforms:J({},Tb,t.directiveTransforms||{}),transformHoist:null}))}var $h=Object.create(null);function wb(e,t){if(!z(e))if(e.nodeType)e=e.innerHTML;else return Ie;let n=Kf(e,t),o=$h[n];if(o)return o;if(e[0]==="#"){let l=document.querySelector(e);e=l?l.innerHTML:""}let r=J({hoistStatic:!0,onError:void 0,onWarn:Ie},t);!r.isCustomElement&&typeof customElements<"u"&&(r.isCustomElement=l=>!!customElements.get(l));let{code:i}=Lh(e,r);function s(l,c=!1){let u=c?l.message:`Template compilation error: ${l.message}`,f=l.loc&&zf(e,l.loc.start.offset,l.loc.end.offset);ks(f?`${u}
${f}`:u)}let a=new Function("Vue",i)(cc);return a._rc=!0,$h[n]=a}ql(wb);var Fh="tavern_language_vocab_v1",zc="default";function Ob(){return{activeBookId:zc,books:[{id:zc,name:"\u9ED8\u8BA4\u751F\u8BCD\u672C",createdAt:Date.now()}],items:[]}}var re=Ob(),Cb=new Set;function Uh(){Cb.forEach(e=>{try{e(re)}catch{}})}function jn(){Kt(Fh,JSON.parse(JSON.stringify(re))).catch(e=>{console.warn("[TavernLanguage] \u4FDD\u5B58\u751F\u8BCD\u672C\u5230 IndexedDB \u5931\u8D25:",e)}),Uh()}function Bh(){return re}async function Hh(){try{let e=await Tn(Fh,!0);if(e&&Array.isArray(e.books)&&Array.isArray(e.items))return e.books.length===0&&e.books.push({id:zc,name:"\u9ED8\u8BA4\u751F\u8BCD\u672C",createdAt:Date.now()}),e.books.some(t=>t.id===e.activeBookId)||(e.activeBookId=e.books[0].id),re=e,Uh(),re}catch{}return re}function Gc(){return re}function ia(e,t){return`${String(t||"en").toLowerCase()}::${String(e||"").trim().toLowerCase()}`}function jh(e,t){let n=ia(e,t);return re.items.find(o=>o.key===n)||null}function sa(e){re.books.some(t=>t.id===e)&&(re.activeBookId=e,jn())}function Wh(e){let t=String(e||"").trim();if(!t)return null;let n=`book_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,o={id:n,name:t,createdAt:Date.now()};return re.books.push(o),re.activeBookId=n,jn(),o}function Kh(e){if(re.books.length<=1)return!1;let t=re.books.findIndex(o=>o.id===e);if(t<0)return!1;re.books.splice(t,1);let n=re.books[0].id;return re.items.forEach(o=>{o.bookId===e&&(o.bookId=n)}),re.activeBookId===e&&(re.activeBookId=n),jn(),!0}function qc(e){let t=String(e.word||"").trim(),n=String(e.lang||"en").toLowerCase();if(!t)return null;let o=ia(t,n),r=e.bookId||re.activeBookId||re.books[0].id,i=re.items.find(a=>a.key===o);if(i)return i.bookId=r,e.phonetic&&(i.phonetic=e.phonetic),e.reading&&(i.reading=e.reading),e.briefCn&&(i.briefCn=e.briefCn),e.pos&&(i.pos=e.pos),e.context&&(i.context=e.context),e.audioUrl&&(i.audioUrl=e.audioUrl),i.updatedAt=Date.now(),jn(),i;let s={id:`w_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,key:o,word:t,lang:n,bookId:r,phonetic:e.phonetic||"",reading:e.reading||"",pos:e.pos||"",briefCn:e.briefCn||"",context:e.context||"",audioUrl:e.audioUrl||"",createdAt:Date.now(),updatedAt:Date.now()};return re.items.unshift(s),jn(),s}function aa(e,t=null){let n=-1;if(t){let o=ia(e,t);n=re.items.findIndex(r=>r.key===o)}else n=re.items.findIndex(o=>o.id===e);return n<0?!1:(re.items.splice(n,1),jn(),!0)}function Xh(e,t){let n=re.items.find(o=>o.id===e);return!n||!re.books.some(o=>o.id===t)?!1:(n.bookId=t,n.updatedAt=Date.now(),jn(),!0)}function zh(){return JSON.stringify(re,null,2)}function Gh(e){let t=JSON.parse(e);if(!t||!Array.isArray(t.books)||!Array.isArray(t.items))throw new Error("\u65E0\u6548\u7684\u751F\u8BCD\u672C JSON \u683C\u5F0F");for(let n of t.books)n?.id&&n?.name&&!re.books.some(o=>o.id===n.id)&&re.books.push({id:n.id,name:n.name,createdAt:n.createdAt||Date.now()});for(let n of t.items){if(!n?.word||!n?.lang)continue;let o=ia(n.word,n.lang);if(!re.items.some(r=>r.key===o)){let r=re.books.some(i=>i.id===n.bookId)?n.bookId:re.books[0].id;re.items.push({...n,key:o,bookId:r})}}return jn(),re.items.length}var ne=Bt({config:q(),vocab:Gc(),popover:{visible:!1,loading:!1,word:"",lang:"en",contextSentence:"",entry:null,activeSourceId:"",sentenceTranslation:"",sentenceLoading:!1,showBookPicker:!1,placement:"below",style:{}},selection:{visible:!1,text:"",lang:"en",translation:"",loading:!1,style:{}},modal:{visible:!1,activeTab:"vocab"}});function Jo(){ne.config=JSON.parse(JSON.stringify(q()))}function wt(){ne.vocab=JSON.parse(JSON.stringify(Gc()))}function qh(){vf(),Bh(),Jo(),wt(),Ef().then(()=>Jo()).catch(()=>{}),Hh().then(()=>wt()).catch(()=>{})}function Eo(e="general"){ne.modal.activeTab=e,ne.modal.visible=!0}function Jc(){ne.modal.visible=!1}var Yc="tl-option-language-settings",Qc="tl-option-vocab-book",Yo=null;function Ab(e){let t=e.getElementById("options");t&&(t.style.display="none")}function Jh(e,t,n,o,r){let i=e.createElement("a");return i.id=t,i.className="tl-ignore",i.innerHTML=`<i class="fa-lg fa-solid ${n}"></i><span>${o}</span>`,i.addEventListener("click",s=>{s.preventDefault(),s.stopPropagation(),Ab(e),Eo(r)}),i}function Yh(){let e=he();e.getElementById("tl-settings-entry")?.remove(),e.getElementById("tl-options-entry")?.remove();let t=e.querySelector("#options .options-content")||e.getElementById("options_content")||e.getElementById("options");return t?(e.getElementById(Qc)||t.appendChild(Jh(e,Qc,"fa-star","\u6211\u7684\u751F\u8BCD\u672C","vocab")),e.getElementById(Yc)||t.appendChild(Jh(e,Yc,"fa-language","\u5916\u8BED\u5B66\u4E60\u8BBE\u7F6E","general")),!0):!1}function Qh(){if(Zc(),Yh())return;let e=0;Yo=setInterval(()=>{e++,(Yh()||e>=20)&&(clearInterval(Yo),Yo=null)},500)}function Zc(){Yo&&(clearInterval(Yo),Yo=null);let e=he();e.getElementById(Yc)?.remove(),e.getElementById(Qc)?.remove(),e.getElementById("tl-settings-entry")?.remove(),e.getElementById("tl-options-entry")?.remove()}var jt=new Map,ut=new Map,Qo=new Map,ca="tavern_language_dict_cache_v1",tm=400,Db=4e3,Zh=!1,ef=null,$t={noun:{abbr:"n.",cn:"\u540D\u8BCD",tone:"noun"},"proper noun":{abbr:"prop.n.",cn:"\u4E13\u6709\u540D\u8BCD",tone:"noun"},verb:{abbr:"v.",cn:"\u52A8\u8BCD",tone:"verb"},adjective:{abbr:"adj.",cn:"\u5F62\u5BB9\u8BCD",tone:"adj"},adverb:{abbr:"adv.",cn:"\u526F\u8BCD",tone:"adv"},pronoun:{abbr:"pron.",cn:"\u4EE3\u8BCD",tone:"other"},preposition:{abbr:"prep.",cn:"\u4ECB\u8BCD",tone:"other"},conjunction:{abbr:"conj.",cn:"\u8FDE\u8BCD",tone:"other"},interjection:{abbr:"int.",cn:"\u611F\u53F9\u8BCD",tone:"other"},article:{abbr:"art.",cn:"\u51A0\u8BCD",tone:"other"},determiner:{abbr:"det.",cn:"\u9650\u5B9A\u8BCD",tone:"other"},particle:{abbr:"part.",cn:"\u52A9\u8BCD",tone:"other"},expression:{abbr:"expr.",cn:"\u60EF\u7528\u8BED",tone:"other"},numeral:{abbr:"num.",cn:"\u6570\u8BCD",tone:"other"},prefix:{abbr:"pref.",cn:"\u524D\u7F00",tone:"other"},suffix:{abbr:"suff.",cn:"\u540E\u7F00",tone:"other"}};function Be(e){let t=String(e||"").toLowerCase().trim();return $t[t]?$t[t]:t.includes("noun")?$t.noun:t.includes("verb")?$t.verb:t.includes("adj")?$t.adjective:t.includes("adv")?$t.adverb:t.includes("pron")?$t.pronoun:t.includes("prep")?$t.preposition:t.includes("conj")?$t.conjunction:t.includes("interj")?$t.interjection:t.includes("part")?$t.particle:t.includes("expr")?$t.expression:{abbr:e||"\u8BCD\u9879",cn:"",tone:"other"}}function tf(){Zh||(Zh=!0,Tn(ca,!0).then(e=>{if(Array.isArray(e))for(let[t,n]of e)t&&n&&!ut.has(t)&&ut.set(t,n)}).catch(()=>{}))}function Ib(){ef||(ef=setTimeout(()=>{ef=null;let e=[...ut.entries()].slice(-tm);Kt(ca,e).catch(()=>{})},600))}function em(e,t){if(tf(),ut.has(e)&&ut.delete(e),ut.size>=tm){let n=ut.keys().next().value;ut.delete(n)}ut.set(e,t),Ib()}function kb(e,t){return new Promise((n,o)=>{let r=setTimeout(()=>o(new Error("\u8BCD\u5178\u8BF7\u6C42\u8D85\u65F6")),t);e.then(i=>{clearTimeout(r),n(i)},i=>{clearTimeout(r),o(i)})})}function pt(e){if(!e||!e.id)throw new Error("[TavernLanguage] registerDictionary \u9700\u8981 id \u5B57\u6BB5");return jt.set(e.id,e),e}function fa(e=null){let t=[...jt.values()];return e?t.filter(n=>n.languages.includes("*")||n.languages.includes(e)):t}function nm(e){return jt.get(e)||null}function om(){ut.clear(),Qo.clear(),_i(ca).catch(()=>{});try{te().localStorage.removeItem(ca)}catch{}}function Zo(e){let t=q(),n=ot(e),o=t.dictionaryChains?.[e];return(Array.isArray(o)&&o.length>0?o:n?.defaultDictionaries||["google-dict","wiktionary","ai-context"]).filter(i=>jt.has(i))}async function Rb(e){let t=q();if(!t.autoTranslateDict||!e||!Array.isArray(e.meanings))return e;let n=[];for(let o of e.meanings)for(let r of o.definitions||[])!r.cn&&r.text&&n.length<5&&n.push(r);if(n.length===0)return e;try{let o=n.map(s=>s.text).join(`
`),i=(await gt(o,{from:"en",to:"zh-CN",providerId:t.translator==="tavern-ai"?"google":t.translator})).split(/\r?\n/).map(s=>s.trim());i.length===n.length&&n.forEach((s,a)=>{s.cn=i[a]||""})}catch{}return e}async function la(e,t,n){let o=e.id==="ai-context"?15e3:Db,r=await kb(e.lookup(t,n),o);return r&&r.meanings&&r.meanings.length>0?(r.sourceId=e.id,r.sourceName=e.name,r):null}function nf(e,t={}){let n=String(e||"").trim();if(!n)return null;tf();let o=q(),r=t.lang||o.targetLang||"en",i=t.sourceId||null,s=`${i||"auto"}|${r}|${n.toLowerCase()}`;if(!t.bypassCache&&ut.has(s))return ut.get(s);let a=i?[i]:Zo(r);for(let l of a){let c=jt.get(l);if(c?.isLocal&&typeof c.lookupSync=="function")try{let u=c.lookupSync(n,{lang:r,config:o});if(u&&u.meanings&&u.meanings.length>0)return u.sourceId=c.id,u.sourceName=c.name,u}catch{}if(i)break}return null}function rm(e,t=null){let n=String(e||"").trim();if(!n)return;let o=t||q().targetLang||"en";if(nf(n,{lang:o}))return;let r=`auto|${o}|${n.toLowerCase()}`;Qo.has(r)||li(n,{lang:o}).catch(()=>{})}async function li(e,t={}){let n=String(e||"").trim();if(!n)return null;tf();let o=q(),r=t.lang||o.targetLang||"en",i=ot(r),s=t.sourceId||null,a=typeof t.onUpdate=="function"?t.onUpdate:null,l=`${s||"auto"}|${r}|${n.toLowerCase()}`;if(!t.bypassCache&&ut.has(l)){let u=ut.get(l);return a&&a(u,!1),u}if(!t.bypassCache&&Qo.has(l)){let u=await Qo.get(l);return u&&a&&a(u,!1),u}let c=(async()=>{let u=s?[s]:Zo(r),f={lang:r,langDef:i,context:t.context||"",config:o},d=s?u:u.filter(S=>S!=="ai-context"||u.length===1),p=null,E=!1;if(!s){let S=d.filter(T=>jt.get(T)?.isLocal);for(let T of S){let b=jt.get(T);if(b)try{if(p=await la(b,n,f),p){E=!0;break}}catch{}}}let m=s?d:d.filter(S=>!jt.get(S)?.isLocal);if(!p&&m.length>=2&&!s){let S=m.slice(0,2).map(T=>{let b=jt.get(T);return b?la(b,n,f).then(v=>{if(!v)throw new Error("empty");return v}):Promise.reject(new Error("missing"))});try{p=await Promise.any(S)}catch{p=null}if(!p&&m.length>2)for(let T of m.slice(2)){let b=jt.get(T);if(b)try{if(p=await la(b,n,f),p)break}catch{}}}else if(!p)for(let S of m){let T=jt.get(S);if(T)try{if(p=await la(T,n,f),p)break}catch(b){console.warn(`[TavernLanguage] \u8BCD\u5178 ${S} \u67E5\u8BCD\u5931\u8D25 (${n}):`,b?.message||b)}}if(p)return a&&a({...p},!1),p.meanings.some(T=>(T.definitions||[]).some(b=>!b.cn&&b.text))&&o.autoTranslateDict&&(await Rb(p),a&&a({...p},!1)),E||em(l,p),p;try{let S=await gt(n,{from:r,to:"zh-CN"});if(S){let T={word:n,phonetic:"",reading:"",audioUrl:"",briefCn:S,tags:[],sourceId:"fallback-translate",sourceName:"\u76F4\u8BD1",meanings:[{pos:"translation",posInfo:{abbr:"\u8BD1",cn:"\u76F4\u8BD1",tone:"other"},definitions:[{text:"",cn:S,example:""}]}]};return em(l,T),a&&a(T,!1),T}}catch{}return null})();Qo.set(l,c);try{return await c}finally{Qo.delete(l)}}var ua=null,ci=null,fi=null,ui=null,of=0;function im(e){try{let t=te();if(!t.CSS?.highlights||typeof t.Highlight!="function")return;e?t.CSS.highlights.set("tl-active-word",new t.Highlight(e)):t.CSS.highlights.delete("tl-active-word")}catch{}}function pa(){ne.popover.visible=!1,ne.popover.showBookPicker=!1,ua=null,im(null)}function Vb(e){let t=te(),n=he(),o=t.visualViewport?.width||t.innerWidth,r=t.visualViewport?.height||t.innerHeight,i=10,s=26,a=()=>{try{if(e.range){let T=e.range.getBoundingClientRect();if(T&&(T.width>0||T.height>0))return T}}catch{}return e.rect},l=a(),c=l.top-s-i,u=r-(l.bottom+s)-i;if(c<210&&u<210){let T=n.getElementById("chat");if(T&&T.scrollHeight>T.clientHeight){let b=Math.round(r*.28),v=l.top-b;T.scrollTop+=v,l=a()}}let f=Math.max(i,l.top-s),d=Math.min(r-i,l.bottom+s),p=f-i,m=r-d-i>=p?"below":"above",S={};if(m==="below"){let T=Math.min(r-180,Math.round(d+6)),b=Math.max(170,Math.min(400,Math.round(r-T-i-6)));S.top=`${T}px`,S.bottom="auto",S.maxHeight=`${b}px`}else{let T=Math.min(r-180,Math.round(r-f+6)),b=Math.max(170,Math.min(400,Math.round(r-T-i-6)));S.bottom=`${T}px`,S.top="auto",S.maxHeight=`${b}px`}if(o<=640)S.left=`${i}px`,S.right=`${i}px`,S.width="auto";else{let T=Math.min(368,o-i*2),b=Math.max(i,Math.min(l.left+l.width/2-T/2,o-T-i));S.left=`${Math.round(b)}px`,S.right="auto",S.width=`${T}px`}return{placement:m,style:S}}async function sm(e,t=null){if(!e||!e.lookup?.trim())return;let n=e.lookup,o=e.lang||q().targetLang||"en",r=e.contextSentence||"";ua=e,im(e.range||null);let{placement:i,style:s}=Vb(e),a=++of,l=ne.popover,c=nf(n,{lang:o,sourceId:t});if(l.visible=!0,l.word=n,l.lang=o,l.contextSentence=r,l.sentenceTranslation="",l.sentenceLoading=!1,l.showBookPicker=!1,l.placement=i,l.style=s,c){l.entry=c,l.loading=!1,l.activeSourceId=t||c.sourceId||"",!t&&q().autoSpeakWord&&Xn(n,{lang:o,audioUrl:c.audioUrl||""}).catch(()=>{});return}l.loading=!0,l.entry=null,l.activeSourceId=t||"",!t&&q().autoSpeakWord&&Xn(n,{lang:o}).catch(()=>{});let u=await li(n,{lang:o,context:r,sourceId:t,onUpdate(f,d){a!==of||!ne.popover.visible||(l.entry=f,l.loading=d,f?.sourceId&&(l.activeSourceId=t||f.sourceId),!t&&q().autoSpeakWord&&f?.audioUrl&&Xn(n,{lang:o,audioUrl:f.audioUrl}).catch(()=>{}))}});a!==of||!ne.popover.visible||(l.loading=!1,u&&(l.entry=u,l.activeSourceId=t||u.sourceId||""))}function am(){rf();let e=he();ci=t=>{if(!t.target?.closest?.(".tl-popover, .tl-sel-bar, .tl-modal-backdrop")){if(q().enabled&&t.target?.closest?.("#chat .mes .mes_text")&&Vf(t)){let n=Ia(t.clientX,t.clientY);if(n){t.stopPropagation(),sm(n);return}}ne.popover.visible&&pa()}},fi=t=>{if(!q().enabled||!t.target?.closest?.("#chat .mes .mes_text"))return;let n=Ia(t.clientX,t.clientY);n?.lookup&&rm(n.lookup,n.lang)},ui=t=>{t.key==="Escape"&&ne.popover.visible&&pa()},e.addEventListener("pointerdown",fi,{passive:!0}),e.addEventListener("click",ci,!1),e.addEventListener("keydown",ui,!1)}function rf(){pa();let e=he();fi&&(e.removeEventListener("pointerdown",fi),fi=null),ci&&(e.removeEventListener("click",ci,!1),ci=null),ui&&(e.removeEventListener("keydown",ui,!1),ui=null)}var lm=at({name:"WordPopover",setup(){let e=ne.popover,t=Pe(()=>Zo(e.lang).map(E=>nm(E)).filter(Boolean)),n=Pe(()=>(ne.vocab.items,jh(e.entry?.word||e.word,e.lang))),o=Pe(()=>ne.vocab.books||[]);function r(){return e.entry?.word||e.word}function i(){Xn(r(),{lang:e.lang,audioUrl:e.entry?.audioUrl||""}).catch(()=>{})}function s(p){p&&on(p,{lang:e.lang}).catch(()=>{})}function a(){e.contextSentence&&on(e.contextSentence,{lang:e.lang}).catch(()=>{})}async function l(){if(!(!e.contextSentence||e.sentenceLoading)){e.sentenceLoading=!0,e.sentenceTranslation="";try{e.sentenceTranslation=await gt(e.contextSentence,{from:e.lang,to:"zh-CN"})}catch(p){e.sentenceTranslation=`\u7FFB\u8BD1\u5931\u8D25\uFF1A${p?.message||"\u7F51\u7EDC\u5F02\u5E38"}`}finally{e.sentenceLoading=!1}}}function c(p){ua&&sm(ua,p)}function u(p){let E=e.entry?.meanings?.[0],m=E?.definitions?.[0];return{word:r(),lang:e.lang,bookId:p,phonetic:e.entry?.phonetic||"",reading:e.entry?.reading||"",pos:E?.posInfo?.abbr||E?.pos||"",briefCn:e.entry?.briefCn||m?.cn||m?.text||"",context:e.contextSentence||"",audioUrl:e.entry?.audioUrl||""}}function f(){let p=r();if(n.value)aa(p,e.lang),wt(),Se(`\u5DF2\u79FB\u51FA\u751F\u8BCD\u672C\uFF1A${p}`,"info");else{let E=ne.vocab.activeBookId;qc(u(E)),wt();let m=o.value.find(S=>S.id===E)?.name||"\u751F\u8BCD\u672C";Se(`\u5DF2\u6536\u85CF\u5230\u300C${m}\u300D`,"success")}}function d(p){sa(p),qc(u(p)),wt(),e.showBookPicker=!1;let E=o.value.find(m=>m.id===p)?.name||"\u751F\u8BCD\u672C";Se(`\u5DF2\u4FDD\u5B58\u5230\u300C${E}\u300D`,"success")}return{pop:e,sources:t,starredItem:n,books:o,closeWordPopover:pa,onSpeakWord:i,onSpeakExample:s,onSpeakSentence:a,onTranslateSentence:l,onSwitchSource:c,onToggleStar:f,onSaveToBook:d}},template:`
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
  `});var _o=null,pi=null,er=null;function da(){ne.selection.visible=!1,ne.selection.text="",ne.selection.translation="",ne.selection.loading=!1}function Pb(e){let t=te(),n=t.visualViewport?.width||t.innerWidth,o=t.visualViewport?.height||t.innerHeight,r=10;if(n<=640)return e.top<110?{left:`${r}px`,right:`${r}px`,top:`${Math.min(o-90,Math.round(e.bottom+12))}px`}:{left:`${r}px`,right:`${r}px`,bottom:`${Math.max(r,Math.round(o-e.top+12))}px`};let i=310,s=Math.max(r,Math.min(e.left+e.width/2-i/2,n-i-r));return e.top<110?{left:`${Math.round(s)}px`,top:`${Math.min(o-80,Math.round(e.bottom+10))}px`}:{left:`${Math.round(s)}px`,bottom:`${Math.max(r,Math.round(o-e.top+10))}px`}}function Mb(){if(!q().enabled){da();return}let t=te().getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return;let n=t.toString().replace(/\s+/g," ").trim();if(n.length<2)return;let o=t.getRangeAt(0),r=o.commonAncestorContainer.nodeType===1?o.commonAncestorContainer:o.commonAncestorContainer.parentElement;if(!r||!r.closest(".mes_text")||r.closest(".tl-trans-block, .tl-mes-footer"))return;let i=o.getBoundingClientRect();!i||i.width===0&&i.height===0||(ne.selection.text=n,ne.selection.lang=q().targetLang||"en",ne.selection.translation="",ne.selection.loading=!1,ne.selection.style=Pb(i),ne.selection.visible=!0)}function cm(){sf();let e=he();_o=t=>{t.target?.closest?.(".tl-sel-bar, .tl-popover, .tl-modal-backdrop")||(er&&clearTimeout(er),er=setTimeout(Mb,70))},pi=t=>{ne.selection.visible&&!t.target?.closest?.(".tl-sel-bar")&&da()},e.addEventListener("mouseup",_o,!1),e.addEventListener("touchend",_o,!1),e.addEventListener("mousedown",pi,!1)}function sf(){er&&(clearTimeout(er),er=null),da();let e=he();_o&&(e.removeEventListener("mouseup",_o,!1),e.removeEventListener("touchend",_o,!1),_o=null),pi&&(e.removeEventListener("mousedown",pi,!1),pi=null)}var fm=at({name:"SelectionBar",setup(){let e=ne.selection;async function t(){if(!(!e.text||e.loading)){e.loading=!0,e.translation="";try{e.translation=await gt(e.text,{from:e.lang,to:"zh-CN"})}catch(r){e.translation=`\u7FFB\u8BD1\u5931\u8D25\uFF1A${r?.message||"\u7F51\u7EDC\u5F02\u5E38"}`}finally{e.loading=!1}}}function n(){e.text&&on(e.text,{lang:e.lang}).catch(()=>{})}async function o(){try{await te().navigator.clipboard.writeText(e.text),Se("\u5DF2\u590D\u5236\u9009\u4E2D\u6587\u672C","success")}catch{Se("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u590D\u5236","warning")}}return{sel:e,onTranslate:t,onSpeak:n,onCopy:o,closeSelectionBar:da}},template:`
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
  `});var um=at({name:"VocabBookView",setup(){let e=yt("all"),t=yt("all"),n=yt(""),o=yt(""),r=yt(!1),i=Pe(()=>ne.vocab.books||[]),s=Pe(()=>(ne.vocab.items||[]).length),a=Pe(()=>ne.vocab.activeBookId),l=Pe(()=>So()),c=Pe(()=>{let y=n.value.trim().toLowerCase();return(ne.vocab.items||[]).filter(g=>!(e.value!=="all"&&g.bookId!==e.value||t.value!=="all"&&g.lang!==t.value||y&&!`${g.word} ${g.briefCn} ${g.reading} ${g.context}`.toLowerCase().includes(y)))});function u(y){return(ne.vocab.items||[]).filter(g=>g.bookId===y).length}function f(){let y=o.value.trim();if(!y)return;let g=Wh(y);g&&(wt(),e.value=g.id,o.value="",r.value=!1,Se(`\u5DF2\u65B0\u5EFA\u5355\u8BCD\u672C\u300C${g.name}\u300D`,"success"))}function d(y){sa(y),wt(),Se("\u5DF2\u8BBE\u4E3A\u9ED8\u8BA4\u6536\u85CF\u5355\u8BCD\u672C","success")}function p(y){if(i.value.length<=1){Se("\u81F3\u5C11\u4FDD\u7559\u4E00\u4E2A\u5355\u8BCD\u672C","warning");return}Kh(y.id),wt(),e.value===y.id&&(e.value="all"),Se(`\u5DF2\u5220\u9664\u300C${y.name}\u300D\uFF0C\u8BCD\u6761\u5DF2\u4FDD\u7559\u5230\u9ED8\u8BA4\u672C`,"info")}function E(y,g){Xh(y.id,g.target.value),wt(),Se("\u5DF2\u79FB\u52A8\u81F3\u76EE\u6807\u5355\u8BCD\u672C","success")}function m(y){aa(y.id),wt()}function S(y){Xn(y.word,{lang:y.lang,audioUrl:y.audioUrl}).catch(()=>{})}function T(y){y.context&&on(y.context,{lang:y.lang}).catch(()=>{})}async function b(){try{await te().navigator.clipboard.writeText(zh()),Se("\u751F\u8BCD\u672C JSON \u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F","success")}catch{Se("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u526A\u8D34\u677F\u6743\u9650","warning")}}function v(){let g=te().prompt("\u8BF7\u7C98\u8D34\u4E4B\u524D\u5BFC\u51FA\u7684\u751F\u8BCD\u672C JSON\uFF1A");if(g)try{let D=Gh(g);wt(),Se(`\u5BFC\u5165\u6210\u529F\uFF0C\u5F53\u524D\u5171 ${D} \u6761\u751F\u8BCD`,"success")}catch(D){Se(`\u5BFC\u5165\u5931\u8D25\uFF1A${D?.message||"\u683C\u5F0F\u9519\u8BEF"}`,"error")}}return{selectedBookId:e,selectedLang:t,searchQuery:n,newBookName:o,showCreateBook:r,books:i,totalCount:s,activeBookId:a,languages:l,filteredItems:c,countByBook:u,onCreateBook:f,onSetDefaultBook:d,onDeleteBook:p,onMoveItem:E,onRemoveItem:m,onSpeakItem:S,onSpeakContext:T,onExport:b,onImport:v}},template:`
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
  `});var Lb="tavern_language_offline_dicts",nr="dicts",hm="en-core",mm="v1",$b=["https://fastly.jsdelivr.net/gh/cone97218-alt/language@main/data/dict-en-core.tsv","https://cdn.jsdelivr.net/gh/cone97218-alt/language@main/data/dict-en-core.tsv","https://raw.githubusercontent.com/cone97218-alt/language/main/data/dict-en-core.tsv"],dt=new Map,ha=new Map,hi="idle",af=0,gm="",vm=0,di=null,lf=new Set;function tr(e,t=""){hi=e,gm=t,e==="error"&&(vm=Date.now());let n=yo();lf.forEach(o=>{try{o(n)}catch{}})}function yo(){return{status:hi,count:af,error:gm}}function Em(e){return lf.add(e),()=>lf.delete(e)}function _m(){return new Promise((e,t)=>{let n=te().indexedDB;if(!n){t(new Error("\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 IndexedDB"));return}let o=n.open(Lb,1);o.onupgradeneeded=()=>{let r=o.result;r.objectStoreNames.contains(nr)||r.createObjectStore(nr,{keyPath:"id"})},o.onsuccess=()=>e(o.result),o.onerror=()=>t(o.error||new Error("\u6253\u5F00\u79BB\u7EBF\u8BCD\u5E93\u6570\u636E\u5E93\u5931\u8D25"))})}async function Fb(){let e=await _m();return new Promise((t,n)=>{let r=e.transaction(nr,"readonly").objectStore(nr).get(hm);r.onsuccess=()=>{e.close(),t(r.result||null)},r.onerror=()=>{e.close(),n(r.error)}})}async function Ub(e,t){let n=await _m();return new Promise((o,r)=>{let i=n.transaction(nr,"readwrite");i.objectStore(nr).put({id:hm,version:mm,count:t,text:e,updatedAt:Date.now()}),i.oncomplete=()=>{n.close(),o()},i.onerror=()=>{n.close(),r(i.error)}})}function pm(e){dt.clear(),ha.clear();let t=e.split(`
`),n=!1;for(let o=0;o<t.length;o++){let r=t[o];if(!r||r.charCodeAt(0)===35)continue;if(r==="===LEMMA==="){n=!0;continue}let i=r.indexOf("	");if(i<=0)continue;let s=r.slice(0,i),a=r.slice(i+1);n?ha.set(s,a):dt.set(s,a)}return af=dt.size,af}async function Bb(){let e=$b.map(async t=>{let n=await fetch(t,{cache:"default"});if(!n.ok)throw new Error(`HTTP ${n.status}`);let o=await n.text();if(!o.startsWith("#v1")||!o.includes("===LEMMA==="))throw new Error("\u8BCD\u5E93\u6570\u636E\u683C\u5F0F\u65E0\u6548");return o});return Promise.any(e)}function mi({forceDownload:e=!1}={}){return!e&&hi==="ready"&&dt.size>0?Promise.resolve(yo()):(!e&&di||(di=(async()=>{try{if(!e){tr("loading");try{let o=await Fb();if(o&&o.version===mm&&typeof o.text=="string"&&o.text.length>1e4&&(pm(o.text),dt.size>0))return tr("ready"),yo()}catch{}}tr("downloading");let t=await Bb(),n=pm(t);return n>0?(Ub(t,n).catch(()=>{}),tr("ready")):tr("error","\u8BCD\u5E93\u4E3A\u7A7A"),yo()}catch(t){return tr("error",t?.message||"\u4E0B\u8F7D\u5931\u8D25"),yo()}finally{di=null}})()),di)}var Hb={n:"noun",pl:"noun",v:"verb",vt:"verb",vi:"verb",aux:"verb",modal:"verb",a:"adjective",adj:"adjective",ad:"adverb",adv:"adverb",prep:"preposition",conj:"conjunction",pron:"pronoun",int:"interjection",interj:"interjection",art:"article",num:"numeral",det:"determiner",abbr:"noun"};function jb(e){let t=String(e||"").split("\\n").map(r=>r.trim()).filter(Boolean),n=new Map,o="";for(let r of t){let i="",s=r,a=r.match(/^([a-z]{1,6})\.(?:\/[a-z]{1,6}\.)*\s+(.+)$/i);a&&(i=a[1].toLowerCase(),s=a[2].trim()),o||(o=s);let l=Hb[i]||i||"other",c=l==="other"?{abbr:"\u91CA\u4E49",cn:"",tone:"other"}:Be(l),u=c.abbr||l;n.has(u)||n.set(u,{pos:l,posInfo:c,definitions:[]}),n.get(u).definitions.push({cn:s,text:"",example:""})}return{briefCn:o,meanings:[...n.values()]}}function Wb(e){let t=[],n=o=>{o&&o.length>=2&&o!==e&&!t.includes(o)&&t.push(o)};if((e.endsWith("'s")||e.endsWith("\u2019s"))&&n(e.slice(0,-2)),(e.endsWith("n't")||e.endsWith("n\u2019t"))&&n(e.slice(0,-3)),e.endsWith("ies")&&e.length>4&&n(e.slice(0,-3)+"y"),e.endsWith("ves")&&e.length>4&&(n(e.slice(0,-3)+"f"),n(e.slice(0,-3)+"fe")),e.endsWith("es")&&e.length>3&&n(e.slice(0,-2)),e.endsWith("s")&&!e.endsWith("ss")&&e.length>3&&n(e.slice(0,-1)),e.endsWith("ied")&&e.length>4&&n(e.slice(0,-3)+"y"),e.endsWith("ed")&&e.length>4){let o=e.slice(0,-2);o.length>=3&&o[o.length-1]===o[o.length-2]&&n(o.slice(0,-1)),n(o),n(o+"e")}if(e.endsWith("ying")&&e.length>5&&n(e.slice(0,-4)+"ie"),e.endsWith("ing")&&e.length>5){let o=e.slice(0,-3);o.length>=3&&o[o.length-1]===o[o.length-2]&&n(o.slice(0,-1)),n(o),n(o+"e")}if(e.endsWith("ier")&&e.length>4&&n(e.slice(0,-3)+"y"),e.endsWith("iest")&&e.length>5&&n(e.slice(0,-4)+"y"),e.endsWith("er")&&e.length>4){let o=e.slice(0,-2);o.length>=3&&o[o.length-1]===o[o.length-2]&&n(o.slice(0,-1)),n(o),n(o+"e")}if(e.endsWith("est")&&e.length>5){let o=e.slice(0,-3);o.length>=3&&o[o.length-1]===o[o.length-2]&&n(o.slice(0,-1)),n(o),n(o+"e")}return e.endsWith("ily")&&e.length>5?n(e.slice(0,-3)+"y"):e.endsWith("ly")&&e.length>4&&(n(e.slice(0,-2)),n(e.slice(0,-2)+"e")),t}function Kb(e){let t=String(e||"").trim().toLowerCase().replace(/^['’]+|['’]+$/g,"");if(!t)return null;if(dt.has(t))return{matchedWord:t,raw:dt.get(t),isLemma:!1};let n=ha.get(t);if(n&&dt.has(n))return{matchedWord:n,raw:dt.get(n),isLemma:!0};let o=Wb(t);for(let r of o){if(dt.has(r))return{matchedWord:r,raw:dt.get(r),isLemma:!0};let i=ha.get(r);if(i&&dt.has(i))return{matchedWord:i,raw:dt.get(i),isLemma:!0}}return null}function dm(e){if(dt.size===0)return(hi==="idle"||hi==="error"&&Date.now()-vm>15e3)&&mi().catch(()=>{}),null;let t=Kb(e);if(!t)return null;let n=t.raw.indexOf("	"),o=n>=0?t.raw.slice(0,n).trim():"",r=n>=0?t.raw.slice(n+1):t.raw,{briefCn:i,meanings:s}=jb(r);return s.length===0?null:{word:e,phonetic:o?`/${o}/`:"",reading:"",audioUrl:"",briefCn:i,tags:t.isLemma?[`\u539F\u5F62 ${t.matchedWord}`]:[],meanings:s,sourceId:"offline-en",sourceName:"\u672C\u5730\u8BCD\u5178"}}var gx=pt({id:"offline-en",name:"\u672C\u5730\u8BCD\u5178",description:"\u79BB\u7EBF 3 \u4E07\u6838\u5FC3\u82F1\u8BED\u8BCD\u5E93\uFF0C0ms \u77AC\u5F00\uFF0C\u65E0\u9700\u8054\u7F51",languages:["en"],isLocal:!0,lookupSync(e){return dm(e)},async lookup(e){return dm(e)}});var Xb="/api/backends/chat-completions/generate";function zb(e){let t=String(e||"").trim().replace(/\/+$/,"");return t?/\/chat\/completions$/i.test(t)?t.replace(/\/chat\/completions$/i,""):/^https?:\/\/[^/?#]+$/i.test(t)?`${t}/v1`:t:""}function cf(){let t=Ei()?.extensionSettings?.apiVault?.profiles;if(!Array.isArray(t))return[];let n=[],o=new Set;for(let r of t){if(!r||typeof r!="object")continue;let i=String(r.id||"").trim(),s=String(r.url||"").trim();if(!i||!s||o.has(i))continue;o.add(i);let a=Array.isArray(r.models)?Array.from(new Set(r.models.filter(c=>typeof c=="string"&&c.trim()).map(c=>c.trim()))):[],l=String(r.model||"").trim()||a[0]||"";n.push({id:i,name:String(r.name||s).trim(),url:s,key:String(r.key||"").trim(),model:l,models:a})}return n}function Gb(e){let t=cf();if(!t.length)return null;let n=Ei()?.extensionSettings?.apiVault?.extensionRoutes?.language,o=typeof n?.profileId=="string"?n.profileId.trim():"",r=typeof n?.model=="string"?n.model.trim():"",i=e?.stApi||{},s=o||String(i.profileId||"").trim(),a=(s?t.find(c=>c.id===s):null)||t[0],l=r||String(i.model||"").trim()||a.model||a.models[0]||"";return{id:a.id,name:a.name,url:a.url,key:a.key,model:l}}async function ma(e,t,{temperature:n=.2,maxTokens:o=2048}={}){let r=Ei();if(!r)throw new Error("SillyTavern \u4E0A\u4E0B\u6587\u4E0D\u53EF\u7528");let i=Gb(t);if(!i)throw new Error("\u672A\u68C0\u6D4B\u5230 ST-API \u6E20\u9053\uFF0C\u8BF7\u5148\u5728 ST-API \u4E2D\u6DFB\u52A0\u6E20\u9053");if(!i.url||!i.model)throw new Error("\u6240\u9009 ST-API \u6E20\u9053\u7F3A\u5C11\u5730\u5740\u6216\u6A21\u578B\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u6216 ST-API \u4E2D\u9009\u62E9\u6A21\u578B");let s=te(),a=typeof r.getRequestHeaders=="function"?r.getRequestHeaders():{"Content-Type":"application/json"},l=await s.fetch(Xb,{method:"POST",headers:a,body:JSON.stringify({chat_completion_source:"openai",reverse_proxy:zb(i.url),proxy_password:i.key||"",model:i.model,messages:e,temperature:n,max_tokens:o,stream:!1,tool_choice:"none"})});if(!l.ok){let p=await l.text().catch(()=>"");throw new Error(`ST-API \u8BF7\u6C42\u5931\u8D25 (${l.status})\uFF1A${p.slice(0,200)}`)}let c=await l.json().catch(()=>null);if(c?.error)throw new Error(c.error.message||"ST-API \u8FD4\u56DE\u9519\u8BEF");let u=c?.choices?.[0]?.message,d=((typeof u?.content=="string"?u.content:"")||(typeof c?.choices?.[0]?.text=="string"?c.choices[0].text:"")||(typeof c?.content=="string"?c.content:"")).trim();if(!d)throw new Error("ST-API \u672A\u8FD4\u56DE\u5185\u5BB9");return d}var qb=["details","blockquote","table","thinking","status",".status-bar","em","strong"],ym=at({name:"SettingsModal",components:{VocabBookView:um},setup(){let e=ne.modal,t=Bt(yo()),n=Em(N=>{t.status=N.status,t.count=N.count,t.error=N.error});jr(()=>n());let o=Pe(()=>t.status==="ready"?`\u5DF2\u5C31\u7EEA \xB7 ${t.count.toLocaleString()} \u8BCD`:t.status==="downloading"?"\u4E0B\u8F7D\u4E2D...":t.status==="loading"?"\u52A0\u8F7D\u4E2D...":t.status==="error"?`\u672A\u5C31\u7EEA \xB7 ${t.error||"\u7F51\u7EDC\u5F02\u5E38"}`:"\u672A\u52A0\u8F7D");async function r(){if(t.status==="downloading")return;let N=await mi({forceDownload:!0});N.status==="ready"?Se(`\u672C\u5730\u8BCD\u5E93\u5DF2\u66F4\u65B0\uFF08${N.count.toLocaleString()} \u8BCD\uFF09`,"success"):Se(`\u672C\u5730\u8BCD\u5E93\u4E0B\u8F7D\u5931\u8D25\uFF1A${N.error||"\u8BF7\u68C0\u67E5\u7F51\u7EDC"}`,"error")}let i=Bt({enabled:!0,targetLang:"en",theme:"tavern",promptInjection:{enabled:!0,level:"B1",promptText:"",depth:0},dictionaryChains:{},autoTranslateDict:!0,autoSpeakWord:!1,translator:"google",stApi:{profileId:"",model:""},tts:{engine:"auto",rate:1,enAccent:"us"},ui:{showWordUnderline:!0,autoShowMesButtons:!0,autoTranslateNewMessage:!1},excludeText:""}),s=Bt({list:[]});function a(){s.list=cf(),s.list.length&&!s.list.some(N=>N.id===i.stApi.profileId)&&(i.stApi.profileId=s.list[0].id)}let l=Pe(()=>s.list.find(N=>N.id===i.stApi.profileId)||s.list[0]||null);function c(){let N=JSON.parse(JSON.stringify(q()));Object.assign(i,N),(!i.stApi||typeof i.stApi!="object")&&(i.stApi={profileId:"",model:""}),a(),i.promptInjection.promptText=wa(N),i.excludeText=sr(N.excludeSelectors).join(", ")}Uo(()=>e.visible,N=>{N&&c()},{immediate:!0});let u=Pe(()=>So()),f=Pe(()=>wi()),d=Pe(()=>ot(i.targetLang)),p=Pe(()=>d.value?.levels||[]),E=Pe(()=>{let N=i.targetLang,C=i.dictionaryChains?.[N];return Array.isArray(C)&&C.length>0?C:Zo(N)}),m=Pe(()=>{let N=fa(i.targetLang),C=E.value;return[...C.map(P=>N.find(w=>w.id===P)).filter(Boolean),...N.filter(P=>!C.includes(P.id))]});function S(){let N=p.value;N.length&&!N.some(C=>C.id===i.promptInjection.level)&&(i.promptInjection.level=N[1]?.id||N[0].id),i.promptInjection.promptText=lr(i.targetLang,i.promptInjection.level)}function T(){i.promptInjection.promptText=lr(i.targetLang,i.promptInjection.level)}function b(){i.promptInjection.promptText=lr(i.targetLang,i.promptInjection.level)}function v(N){return E.value.includes(N)}function y(N,C){let P=i.targetLang,w=[...E.value];if(C&&!w.includes(N))w.push(N);else if(!C){let L=w.indexOf(N);L>=0&&w.splice(L,1)}i.dictionaryChains={...i.dictionaryChains,[P]:w}}function g(N,C){let P=i.targetLang,w=[...E.value],L=w.indexOf(N),M=L+C;L>=0&&M>=0&&M<w.length&&([w[L],w[M]]=[w[M],w[L]],i.dictionaryChains={...i.dictionaryChains,[P]:w})}function D(N){let C=sr(i.excludeText);C.includes(N)||(C.push(N),i.excludeText=C.join(", "))}function I(){om(),xf(),Se("\u7F13\u5B58\u5DF2\u6E05\u7406","success")}function x(){let N=JSON.parse(JSON.stringify(i));N.excludeSelectors=sr(i.excludeText),N.tts.rate=Number(i.tts.rate)||1,delete N.excludeText,bi(N),Jo(),Jc(),Se("\u8BBE\u7F6E\u5DF2\u4FDD\u5B58","success")}return{VERSION:ir,QUICK_EXCLUDE_CHIPS:qb,modal:e,draft:i,languages:u,translators:f,stApiProfiles:s,selectedStApiProfile:l,refreshStApiProfiles:a,currentLangDef:d,currentLevels:p,orderedDictionaries:m,closeModal:Jc,onLangChange:S,onLevelChange:T,onResetPrompt:b,isDictEnabled:v,toggleDict:y,moveDict:g,addExcludeChip:D,offlineDict:t,offlineStatusText:o,onRefreshOfflineDict:r,onClearCache:I,onSave:x}},template:`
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
              <div class="tl-label-row">
                <label class="tl-label" style="margin:0;">ST-API \u6E20\u9053\uFF08AI \u7FFB\u8BD1 / \u7CBE\u8BB2\uFF09</label>
                <button type="button" class="tl-icon-btn" @click="refreshStApiProfiles" title="\u5237\u65B0 ST-API \u6E20\u9053">
                  <i class="fa-solid fa-rotate"></i>
                </button>
              </div>
              <select class="tl-select" style="margin-bottom:6px;" v-model="draft.stApi.profileId">
                <option v-if="!stApiProfiles.list.length" value="">\u672A\u68C0\u6D4B\u5230 ST-API \u6E20\u9053\uFF08\u8BF7\u5148\u5728 ST-API \u6DFB\u52A0\uFF09</option>
                <option v-for="p in stApiProfiles.list" :key="p.id" :value="p.id">
                  {{ p.name }}{{ p.model ? ' \xB7 ' + p.model : '' }}
                </option>
              </select>
              <input
                type="text"
                class="tl-input"
                v-model="draft.stApi.model"
                list="tl-stapi-models"
                :placeholder="selectedStApiProfile?.model ? '\u7559\u7A7A\u9ED8\u8BA4\uFF1A' + selectedStApiProfile.model : '\u6A21\u578B\u540D\u79F0\uFF08\u7559\u7A7A\u8DDF\u968F\u6E20\u9053\u9ED8\u8BA4\uFF09'"
              />
              <datalist id="tl-stapi-models">
                <option v-for="m in (selectedStApiProfile?.models || [])" :key="m" :value="m"></option>
              </datalist>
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
  `});var bm="tl-vue-root",gi=null,Wn=null,Jb=at({name:"TavernLanguageRoot",components:{WordPopover:lm,SelectionBar:fm,SettingsModal:ym},template:`
    <WordPopover />
    <SelectionBar />
    <SettingsModal />
  `});function Nm(){ff();let e=he();Wn=e.createElement("div"),Wn.id=bm,Wn.className="tl-ignore",e.body.appendChild(Wn),gi=qr(Jb),gi.mount(Wn)}function ff(){if(gi){try{gi.unmount()}catch{}gi=null}Wn&&(Wn.remove(),Wn=null);let e=he().getElementById(bm);e&&e.remove()}var Sm=/([A-Za-z]+(?:['’][A-Za-z]+)?(?:-[A-Za-z]+)*)/g,Fx=wn({code:"en",name:"\u82F1\u8BED",nativeName:"English",bcp47:"en-US",googleCode:"en",wiktionaryLang:"English",youdaoLang:"en",defaultDictionaries:["offline-en","google-dict","free-dict","wiktionary","ai-context"],levels:[{id:"A2",label:"A2 \u521D\u7EA7",desc:"Use simple A2-level English with short, clear sentences and high-frequency daily vocabulary."},{id:"B1",label:"B1 \u4E2D\u7EA7",desc:"Use natural B1-level intermediate English with everyday expressions and moderate sentence complexity."},{id:"B2",label:"B2 \u4E2D\u9AD8\u7EA7",desc:"Use rich, idiomatic B2-level upper-intermediate English with nuanced phrasing."},{id:"C1",label:"C1 \u9AD8\u7EA7",desc:"Use sophisticated C1-level advanced English with vivid literary vocabulary and natural idioms."},{id:"native",label:"\u6BCD\u8BED\u7EA7",desc:"Use completely natural, authentic native-level English matching the character and setting."}],tokenize(e){let t=[],n=0;Sm.lastIndex=0;let o;for(;(o=Sm.exec(e))!==null;){o.index>n&&t.push({text:e.slice(n,o.index),isWord:!1});let r=o[0];t.push({text:r,lookup:r.replace(/’/g,"'"),isWord:r.length>=1}),n=o.index+r.length}return n<e.length&&t.push({text:e.slice(n),isWord:!1}),t},buildPrompt(e,t){return["[Language Learning Mode: English]","Write your ENTIRE response strictly in English (dialogue, narration, actions, and thoughts). Do not translate into Chinese unless explicitly asked in-character.",(this.levels.find(o=>o.id===e)||this.levels[1]).desc,t?`Additional preference: ${t}`:""].filter(Boolean).join(`
`)}});var Yb=/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF\u3400-\u4DBFー]/,xm=/([\u4E00-\u9FFF\u3400-\u4DBF]+[\u3040-\u309F]*|[\u30A0-\u30FFー]+|[\u3040-\u309F]{2,})/g,ga=null;try{typeof Intl<"u"&&typeof Intl.Segmenter=="function"&&(ga=new Intl.Segmenter("ja",{granularity:"word"}))}catch{ga=null}var Hx=wn({code:"ja",name:"\u65E5\u8BED",nativeName:"\u65E5\u672C\u8A9E",bcp47:"ja-JP",googleCode:"ja",wiktionaryLang:"Japanese",youdaoLang:"ja",defaultDictionaries:["google-dict","jotoba","wiktionary","ai-context"],levels:[{id:"N5",label:"JLPT N5",desc:"Use beginner JLPT N5-level Japanese with simple grammar and basic everyday words."},{id:"N4",label:"JLPT N4",desc:"Use JLPT N4-level Japanese with clear conversational expressions."},{id:"N3",label:"JLPT N3",desc:"Use natural JLPT N3-level intermediate Japanese suitable for everyday conversation and light fiction."},{id:"N2",label:"JLPT N2",desc:"Use natural JLPT N2-level Japanese with rich expressions and nuanced tone."},{id:"native",label:"\u6BCD\u8BED\u7EA7",desc:"Use completely natural, authentic native Japanese matching the character personality and context."}],tokenize(e){if(ga){let r=[];for(let i of ga.segment(e)){let s=!!(i.isWordLike&&Yb.test(i.segment));r.push({text:i.segment,lookup:i.segment,isWord:s})}return r}let t=[],n=0;xm.lastIndex=0;let o;for(;(o=xm.exec(e))!==null;)o.index>n&&t.push({text:e.slice(n,o.index),isWord:!1}),t.push({text:o[0],lookup:o[0],isWord:!0}),n=o.index+o[0].length;return n<e.length&&t.push({text:e.slice(n),isWord:!1}),t},buildPrompt(e,t){return["[Language Learning Mode: Japanese]","Write your ENTIRE response strictly in Japanese (dialogue, narration, actions, and thoughts). Do not include Chinese translations or romaji unless explicitly asked.",(this.levels.find(o=>o.id===e)||this.levels[2]).desc,t?`Additional preference: ${t}`:""].filter(Boolean).join(`
`)}});var Tm="A-Za-z\xC0-\xD6\xD8-\xF6\xF8-\xFF\u0152\u0153\xC6\xE6",wm=new RegExp(`([${Tm}]+(?:-[${Tm}]+)*)`,"g"),Kx=wn({code:"fr",name:"\u6CD5\u8BED",nativeName:"Fran\xE7ais",bcp47:"fr-FR",googleCode:"fr",wiktionaryLang:"French",youdaoLang:"fr",defaultDictionaries:["google-dict","wiktionary","ai-context"],levels:[{id:"A2",label:"A2 \u521D\u7EA7",desc:"Use clear A2-level French with simple sentences and everyday vocabulary."},{id:"B1",label:"B1 \u4E2D\u7EA7",desc:"Use natural B1-level intermediate French with common idiomatic expressions."},{id:"B2",label:"B2 \u4E2D\u9AD8\u7EA7",desc:"Use expressive, idiomatic B2-level French with natural nuance."},{id:"C1",label:"C1 \u9AD8\u7EA7",desc:"Use refined C1-level French with rich literary vocabulary and authentic turns of phrase."},{id:"native",label:"\u6BCD\u8BED\u7EA7",desc:"Use completely authentic, natural native-level French matching the character and atmosphere."}],tokenize(e){let t=[],n=0;wm.lastIndex=0;let o;for(;(o=wm.exec(e))!==null;){o.index>n&&t.push({text:e.slice(n,o.index),isWord:!1});let r=o[0];t.push({text:r,lookup:r,isWord:r.length>=1}),n=o.index+r.length}return n<e.length&&t.push({text:e.slice(n),isWord:!1}),t},buildPrompt(e,t){return["[Language Learning Mode: French]","Write your ENTIRE response strictly in French (dialogue, narration, actions, and thoughts). Do not translate into Chinese unless explicitly asked in-character.",(this.levels.find(o=>o.id===e)||this.levels[1]).desc,t?`Additional preference: ${t}`:""].filter(Boolean).join(`
`)}});var Gx=pt({id:"google-dict",name:"\u6781\u901F\u8BCD\u5178",description:"\u5355\u6B21\u8BF7\u6C42\u76F4\u51FA\u8BCD\u6027\u4E0E\u4E2D\u6587\u91CA\u4E49\uFF0C\u54CD\u5E94\u6700\u5FEB\uFF0C\u652F\u6301\u6240\u6709\u8BED\u79CD",languages:["*"],async lookup(e,{lang:t}){let o=`https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(t||"auto")}&tl=zh-CN&dt=t&dt=bd&dt=rm&q=${encodeURIComponent(e)}`,r=await fetch(o);if(!r.ok)return null;let i=await r.json();if(!Array.isArray(i))return null;let s=Array.isArray(i[0])?i[0].map(c=>Array.isArray(c)?c[0]:"").join("").trim():"",a="";if(Array.isArray(i[0])){for(let c of i[0])if(Array.isArray(c)&&typeof c[3]=="string"&&c[3].trim()){a=c[3].trim();break}}let l=[];if(Array.isArray(i[1]))for(let c of i[1]){if(!Array.isArray(c))continue;let u=c[0]||"",f=Array.isArray(c[1])?c[1].slice(0,6):[];f.length!==0&&l.push({pos:u,posInfo:Be(u),definitions:[{cn:f.join("\uFF1B"),text:"",example:""}]})}return l.length===0&&s&&l.push({pos:"translation",posInfo:{abbr:"\u8BD1",cn:"\u91CA\u4E49",tone:"other"},definitions:[{cn:s,text:"",example:""}]}),l.length===0?null:{word:e,phonetic:"",reading:t==="ja"?a:"",audioUrl:"",briefCn:s,tags:[],meanings:l}}});var Yx=pt({id:"free-dict",name:"Free Dictionary",description:"\u82F1\u8BED\u6743\u5A01\u5F00\u6E90\u8BCD\u5178\uFF0C\u63D0\u4F9B\u97F3\u6807\u3001\u8BCD\u6027\u3001\u4F8B\u53E5\u4E0E\u771F\u4EBA\u53D1\u97F3",languages:["en"],async lookup(e,{config:t}){let n=e.toLowerCase().replace(/^['’]+|['’]+$/g,""),o=`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(n)}`,r=await fetch(o);if(!r.ok)return null;let i=await r.json();if(!Array.isArray(i)||i.length===0)return null;let s=i[0],a=t?.tts?.enAccent||"us",l=s.phonetic||"",c="",u=Array.isArray(s.phonetics)?s.phonetics:[];for(let d of u)if(!l&&d.text&&(l=d.text),d.audio){let p=d.audio.toLowerCase();if(c||(c=d.audio),a==="uk"&&p.includes("-uk")){c=d.audio,d.text&&(l=d.text);break}if(a==="us"&&p.includes("-us")){c=d.audio,d.text&&(l=d.text);break}}let f=[];for(let d of s.meanings||[]){let p=(d.definitions||[]).slice(0,3).map(E=>({text:E.definition||"",cn:"",example:E.example||""}));p.length>0&&f.push({pos:d.partOfSpeech||"",posInfo:Be(d.partOfSpeech),definitions:p})}return f.length===0?null:{word:s.word||e,phonetic:l,reading:"",audioUrl:c,briefCn:"",tags:[],meanings:f}}});function Qb(e){if(!Array.isArray(e)||e.length===0)return{raw:"word",info:Be("")};let t=e[0],n="";typeof t=="string"?n=t:t&&typeof t=="object"&&(n=Object.keys(t)[0]||"");let o=n.toLowerCase();return o.includes("noun")?{raw:"noun",info:Be("noun")}:o.includes("verb")||o.includes("godan")||o.includes("ichidan")?{raw:"verb",info:Be("verb")}:o.includes("adj")?{raw:"adjective",info:Be("adjective")}:o.includes("adv")?{raw:"adverb",info:Be("adverb")}:o.includes("part")?{raw:"particle",info:Be("particle")}:o.includes("expr")?{raw:"expression",info:Be("expression")}:{raw:n,info:Be(n)}}var eT=pt({id:"jotoba",name:"Jotoba",description:"\u65E5\u8BED\u8BCD\u5178\uFF0C\u542B\u5047\u540D\u8BFB\u97F3\u3001\u8BCD\u6027\u4E0E\u53D1\u97F3",languages:["ja"],async lookup(e){let t=await fetch("https://jotoba.de/api/search/words",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({query:e,language:"English",no_english:!1})});if(!t.ok)return null;let o=(await t.json())?.words;if(!Array.isArray(o)||o.length===0)return null;let r=o.find(f=>f.reading?.kanji===e||f.reading?.kana===e)||o[0],i=r.reading?.kanji||"",s=r.reading?.kana||"",a=r.audio?`https://jotoba.de${r.audio}`:"",l=[];r.common&&l.push("\u5E38\u7528\u8BCD");let c=new Map;for(let f of(r.senses||[]).slice(0,5)){let{raw:d,info:p}=Qb(f.pos),E=Array.isArray(f.glosses)?f.glosses.slice(0,4).join("; "):"";if(!E)continue;let m=p.abbr||d;c.has(m)||c.set(m,{pos:d,posInfo:p,definitions:[]}),c.get(m).definitions.push({text:E,cn:"",example:""})}let u=[...c.values()];return u.length===0?null:{word:i||s||e,phonetic:"",reading:s&&s!==i?s:"",audioUrl:a,briefCn:"",tags:l,meanings:u}}});function Om(e){return String(e||"").replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/\s+/g," ").trim()}var oT=pt({id:"wiktionary",name:"Wiktionary",description:"\u591A\u8BED\u79CD\u5F00\u6E90\u8BCD\u5178\uFF0C\u8986\u76D6\u82F1/\u65E5/\u6CD5\u53CA\u5C0F\u8BED\u79CD",languages:["*"],async lookup(e,{lang:t,langDef:n}){let o=[e];e!==e.toLowerCase()&&o.push(e.toLowerCase());let r=null,i=e;for(let l of o){let c=`https://en.wiktionary.org/api/rest_v1/page/definition/${encodeURIComponent(l)}`,u=await fetch(c);if(u.ok){r=await u.json(),i=l;break}}if(!r||typeof r!="object")return null;let s=r[t]||r[n?.code]||null;if(!Array.isArray(s)||s.length===0)return null;let a=[];for(let l of s.slice(0,4)){let c=[];for(let u of(l.definitions||[]).slice(0,3)){let f=Om(u.definition);if(!f)continue;let d=Array.isArray(u.examples)&&u.examples[0]?Om(u.examples[0]):"";c.push({text:f,cn:"",example:d})}c.length>0&&a.push({pos:l.partOfSpeech||"",posInfo:Be(l.partOfSpeech),definitions:c})}return a.length===0?null:{word:i,phonetic:"",reading:"",audioUrl:"",briefCn:"",tags:[n?.nativeName||t],meanings:a}}});async function Zb(e,t){return await ma([{role:"system",content:'You are a concise multilingual dictionary. Respond ONLY in valid JSON: {"phonetic":"","reading":"","pos":"noun|verb|adjective|adverb|expression|other","briefCn":"","definitions":[{"cn":"","text":"","example":""}]}'},{role:"user",content:e}],t,{temperature:.2,maxTokens:1024})}var aT=pt({id:"ai-context",name:"AI \u7CBE\u8BB2",description:"\u4F7F\u7528 ST-API \u7ED3\u5408\u5F53\u524D\u53E5\u5B50\u89E3\u6790\u8BCD\u6027\u4E0E\u8BED\u5883\u542B\u4E49",languages:["*"],async lookup(e,{langDef:t,context:n,config:o}){let r=[`Language: ${t?.name||"Foreign"} (${t?.nativeName||""})`,`Word: ${e}`,n?`Sentence context: "${n}"`:"","Give the base form/reading/IPA, part of speech, exact Chinese meaning in this context, a concise explanation, and one short example."].filter(Boolean).join(`
`),i=await Zb(r,o),s=String(i).match(/\{[\s\S]*\}/);if(!s)throw new Error("AI \u8BCD\u5178\u8FD4\u56DE\u683C\u5F0F\u65E0\u6CD5\u89E3\u6790");let a=JSON.parse(s[0]),l=Array.isArray(a.definitions)?a.definitions.slice(0,3).map(c=>({cn:c.cn||"",text:c.text||"",example:c.example||""})):[{cn:a.briefCn||"",text:"",example:""}];return{word:e,phonetic:a.phonetic||"",reading:a.reading||"",audioUrl:"",briefCn:a.briefCn||l[0]?.cn||"",tags:["AI \u8BED\u5883\u89E3\u6790"],meanings:[{pos:a.pos||"expression",posInfo:Be(a.pos),definitions:l}]}}});function eN(e,t=1400){if(e.length<=t)return[e];let n=e.split(/(?<=[.!?。！？\n])/).filter(Boolean),o=[],r="";for(let i of n)if(i.length>t){r&&(o.push(r),r="");for(let s=0;s<i.length;s+=t)o.push(i.slice(s,s+t))}else r.length+i.length>t?(o.push(r),r=i):r+=i;return r&&o.push(r),o}async function tN(e,t,n){let o=`https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(t)}&tl=${encodeURIComponent(n)}&dt=t&q=${encodeURIComponent(e)}`,r=await fetch(o);if(!r.ok)throw new Error(`Google HTTP ${r.status}`);let i=await r.json();if(!Array.isArray(i)||!Array.isArray(i[0]))throw new Error("Google \u8FD4\u56DE\u683C\u5F0F\u5F02\u5E38");return i[0].map(s=>Array.isArray(s)?s[0]:"").join("")}async function nN(e,t,n){let o=`https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=${encodeURIComponent(t)}&tl=${encodeURIComponent(n)}&q=${encodeURIComponent(e)}`,r=await fetch(o);if(!r.ok)throw new Error(`Google-C5 HTTP ${r.status}`);let i=await r.json();if(Array.isArray(i)){if(typeof i[0]=="string")return i[0];if(Array.isArray(i[0])&&typeof i[0][0]=="string")return i[0][0]}throw new Error("Google-C5 \u8FD4\u56DE\u683C\u5F0F\u5F02\u5E38")}async function oN(e,t,n){try{return await tN(e,t,n)}catch(o){try{return await nN(e,t,n)}catch{throw o}}}var fT=On({id:"google",name:"Google \u7FFB\u8BD1",description:"\u514D Key\u3001\u901F\u5EA6\u5FEB",async translate(e,{from:t="auto",to:n="zh-CN"}){let o=t==="auto"?"auto":t,r=eN(e,1400),i=[];for(let s of r)i.push(await oN(s,o,n));return i.join("")}});function rN(e,t=420){if(e.length<=t)return[e];let n=e.split(/(?<=[.!?。！？\n])\s*/).filter(Boolean),o=[],r="";for(let i of n)if(i.length>t){r&&(o.push(r),r="");let s=i;for(;s.length>t;){let a=s.lastIndexOf(" ",t);a<Math.floor(t*.5)&&(a=t),o.push(s.slice(0,a).trim()),s=s.slice(a).trim()}s&&(r=s)}else r?r.length+1+i.length<=t?r+=" "+i:(o.push(r),r=i):r=i;return r&&o.push(r),o}async function iN(e,t,n){let o=`https://api.mymemory.translated.net/get?q=${encodeURIComponent(e)}&langpair=${encodeURIComponent(t)}|${encodeURIComponent(n)}`,r=await fetch(o);if(!r.ok)throw new Error(`MyMemory HTTP ${r.status}`);let s=(await r.json())?.responseData?.translatedText;if(!s||/QUERY LENGTH LIMIT EXCEEDED|MYMEMORY WARNING/i.test(s))throw new Error(s||"MyMemory \u672A\u8FD4\u56DE\u8BD1\u6587");return s}var dT=On({id:"mymemory",name:"MyMemory",description:"\u514D\u8D39\u515C\u5E95\u7FFB\u8BD1",async translate(e,{from:t="en",to:n="zh-CN"}){let o=t==="auto"?"en":t,r=rN(e,420),i=[];for(let s of r)i.push(await iN(s,o,n));return i.join(" ")}});var vT=On({id:"st-api",name:"ST-API \u8BED\u5883\u7FFB\u8BD1",description:"\u4F7F\u7528 ST-API \u6E20\u9053\u8FDB\u884C\u9AD8\u8D28\u91CF\u8BED\u5883\u7FFB\u8BD1",async translate(e,{from:t,to:n="\u7B80\u4F53\u4E2D\u6587",context:o,config:r}){let i=`You are a literary translator. Translate the user's ${t||"foreign"} text into natural, fluent ${n==="zh-CN"?"Simplified Chinese":n}. Preserve tone, emotion, and character voice. Output ONLY the translation without explanation.`,s=o&&o!==e?`Context:
${o}

Translate this text:
${e}`:e;return await ma([{role:"system",content:i},{role:"user",content:s}],r,{temperature:.2,maxTokens:2048})}});var or="__TAVERN_LANG_INSTANCE__",va=null;function Cm(){va&&(va(),va=null),xo(),Oa(),Fa(),rf(),sf(),Rf(),Zc(),ff(),$a(),Mf();let e=te();e[or]?.destroy===Cm&&delete e[or]}function sN(){let e=he(),t=["https://translate.googleapis.com","https://api.dictionaryapi.dev","https://en.wiktionary.org","https://jotoba.de"];for(let n of t){let o=`tl-preconnect-${n.replace(/[^a-z0-9]/gi,"")}`;if(e.getElementById(o))continue;let r=e.createElement("link");r.id=o,r.rel="preconnect",r.href=n,r.crossOrigin="anonymous",e.head.appendChild(r)}}function aN(e={}){let t=te();if(t[or]&&typeof t[or].destroy=="function")try{t[or].destroy()}catch(o){console.warn("[TavernLanguage] \u6E05\u7406\u65E7\u5B9E\u4F8B\u65F6\u51FA\u73B0\u8B66\u544A:",o)}sN(),qh(),Pf(),Nm(),kf(),am(),cm(),Qh(),Ca(),Af(),setTimeout(()=>{mi().catch(()=>{})},250),va=_f(o=>{Jo(),Wa(o),Ca(),o.enabled?La({force:!0}):$a()});let n={version:ir,init:aN,destroy:Cm,openSettings:()=>Eo("general"),openVocabBook:()=>Eo("vocab"),getConfig:q,updateConfig:bi,registerLanguage:wn,getLanguage:ot,listLanguages:So,registerDictionary:pt,listDictionaries:fa,lookupWord:li,registerTranslator:On,listTranslators:wi,translateText:gt};if(t[or]=n,!e.silent){let o=ot(q().targetLang)?.name||q().targetLang;Se(`\u5DF2\u52A0\u8F7D v${ir}\uFF08\u5F53\u524D\u8BED\u79CD\uFF1A${o}\uFF09`,"success")}return n}function XT(){Eo("general")}function zT(){Eo("vocab")}export{Cm as destroy,aN as init,XT as openSettings,zT as openVocabBook,pt as registerDictionary,wn as registerLanguage,On as registerTranslator,ir as version};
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
