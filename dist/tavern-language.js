/**
 * Tavern Language v2.6.0 (Vue 3)
 * SillyTavern 酒馆助手沉浸式外语学习插件
 * Repo: https://github.com/cone97218-alt/language
 */
var Rm=Object.defineProperty;var Vm=(e,t)=>{for(var n in t)Rm(e,n,{get:t[n],enumerable:!0})};function Z(){try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return window}function he(){return Z().document}function Na(){let e=Z();return window.TavernHelper||e.TavernHelper||null}function Sa(){let e=Z();return{eventOn:window.eventOn||e.eventOn||null,eventRemoveListener:window.eventRemoveListener||e.eventRemoveListener||null,tavern_events:window.tavern_events||e.tavern_events||null,iframe_events:window.iframe_events||e.iframe_events||null}}function Se(e,t="info"){let n=Z(),o=window.toastr||n.toastr;o&&typeof o[t]=="function"?o[t](e,"\u9152\u9986\u5916\u8BED\u5B66\u4E60"):console.log(`[TavernLanguage][${t}] ${e}`)}function So(){let e=Z();try{if(typeof e.SillyTavern?.getContext=="function")return e.SillyTavern.getContext()}catch{}return null}var Pm="/api/backends/chat-completions/generate";function Mm(e){let t=String(e||"").trim().replace(/\/+$/,"");return t?/\/chat\/completions$/i.test(t)?t.replace(/\/chat\/completions$/i,""):/^https?:\/\/[^/?#]+$/i.test(t)?`${t}/v1`:t:""}function xa(){let t=So()?.extensionSettings?.apiVault?.profiles;if(!Array.isArray(t))return[];let n=[],o=new Set;for(let r of t){if(!r||typeof r!="object")continue;let i=String(r.id||"").trim(),s=String(r.url||"").trim();if(!i||!s||o.has(i))continue;o.add(i);let a=Array.isArray(r.models)?Array.from(new Set(r.models.filter(c=>typeof c=="string"&&c.trim()).map(c=>c.trim()))):[],l=String(r.model||"").trim()||a[0]||"";n.push({id:i,name:String(r.name||s).trim(),url:s,key:String(r.key||"").trim(),model:l,models:a})}return n}function Lm(e){let t=xa();if(!t.length)return null;let n=So()?.extensionSettings?.apiVault?.extensionRoutes?.language,o=typeof n?.profileId=="string"?n.profileId.trim():"",r=typeof n?.model=="string"?n.model.trim():"",i=e?.stApi||{},s=o||String(i.profileId||"").trim(),a=(s?t.find(c=>c.id===s):null)||t[0],l=r||String(i.model||"").trim()||a.model||a.models[0]||"";return{id:a.id,name:a.name,url:a.url,key:a.key,model:l}}async function yi(e,t,{temperature:n=.2,maxTokens:o=2048}={}){let r=So();if(!r)throw new Error("SillyTavern \u4E0A\u4E0B\u6587\u4E0D\u53EF\u7528");let i=Lm(t);if(!i)throw new Error("\u672A\u68C0\u6D4B\u5230 ST-API \u6E20\u9053\uFF0C\u8BF7\u5148\u5728 ST-API \u4E2D\u6DFB\u52A0\u6E20\u9053");if(!i.url||!i.model)throw new Error("\u6240\u9009 ST-API \u6E20\u9053\u7F3A\u5C11\u5730\u5740\u6216\u6A21\u578B\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u6216 ST-API \u4E2D\u9009\u62E9\u6A21\u578B");let s=Z(),a=typeof r.getRequestHeaders=="function"?r.getRequestHeaders():{"Content-Type":"application/json"},l=await s.fetch(Pm,{method:"POST",headers:a,body:JSON.stringify({chat_completion_source:"openai",reverse_proxy:Mm(i.url),proxy_password:i.key||"",model:i.model,messages:e,temperature:n,max_tokens:o,stream:!1})});if(!l.ok){let p=await l.text().catch(()=>""),E=l.status===401&&!i.key?"\uFF08\u8BE5 ST-API \u6E20\u9053\u7F3A\u5C11\u660E\u6587\u5BC6\u94A5\uFF0C\u8BF7\u5728 ST-API \u4E2D\u8865\u586B\uFF09":"";throw new Error(`ST-API \u8BF7\u6C42\u5931\u8D25 (${l.status})${E}\uFF1A${p.slice(0,200)}`)}let c=await l.json().catch(()=>null);if(c?.error)throw new Error(c.error.message||"ST-API \u8FD4\u56DE\u9519\u8BEF");let u=c?.choices?.[0]?.message,d=((typeof u?.content=="string"?u.content:"")||(typeof c?.choices?.[0]?.text=="string"?c.choices[0].text:"")||(typeof c?.content=="string"?c.content:"")||(typeof u?.reasoning=="string"?u.reasoning:"")||(typeof u?.reasoning_content=="string"?u.reasoning_content:"")).trim();if(!d)throw new Error("ST-API \u672A\u8FD4\u56DE\u5185\u5BB9");return d}function vf(e){let t=So(),n=t?.extensionSettings?.apiVault;if(!n||typeof n!="object")return;(!n.extensionRoutes||typeof n.extensionRoutes!="object")&&(n.extensionRoutes={});let o=String(e?.profileId||"").trim(),r=String(e?.model||"").trim(),i=n.extensionRoutes.language;if(!(i?.profileId===o&&i?.model===r)){n.extensionRoutes.language={profileId:o,model:r},t?.saveSettingsDebounced?.();try{Z().dispatchEvent(new CustomEvent("stapi:route-updated-from-ext",{detail:{extId:"language",profileId:o,model:r}}))}catch{}}}function Ef({getConfig:e,updateConfig:t,syncConfigToState:n}){let o=Z(),i=So()?.extensionSettings?.apiVault?.extensionRoutes?.language;if(i&&typeof i=="object"){let l=typeof i.profileId=="string"?i.profileId.trim():"",c=typeof i.model=="string"?i.model.trim():"";(l||c)&&(t({stApi:{profileId:l,model:c}}),n?.())}let s=o.__STAPI_CONSUMERS__||(o.__STAPI_CONSUMERS__={}),a={id:"language",name:"\u5916\u8BED\u5B66\u4E60",desc:"\u8BED\u5883\u7FFB\u8BD1 \xB7 AI \u7CBE\u8BB2\u8BCD\u5178",icon:"fa-language",order:50,getRoute:()=>{let l=e()?.stApi||{};return{profileId:String(l.profileId||"").trim(),model:String(l.model||"").trim()}},onRouteChange:l=>{let c=typeof l?.profileId=="string"?l.profileId.trim():"",u=typeof l?.model=="string"?l.model.trim():"";t({stApi:{profileId:c,model:u}}),n?.()}};s.language=a;try{o.dispatchEvent(new CustomEvent("stapi:consumers-changed"))}catch{}return()=>{if(o.__STAPI_CONSUMERS__?.language===a){delete o.__STAPI_CONSUMERS__.language;try{o.dispatchEvent(new CustomEvent("stapi:consumers-changed"))}catch{}}}}var $m="tavern_language_storage",xn="kv",Fm=1,Kn=null;function Ta(){return Kn||(Kn=new Promise((e,t)=>{let n=Z().indexedDB;if(!n){Kn=null,t(new Error("IndexedDB \u4E0D\u53EF\u7528"));return}let o=n.open($m,Fm);o.onupgradeneeded=()=>{let r=o.result;r.objectStoreNames.contains(xn)||r.createObjectStore(xn,{keyPath:"k"})},o.onsuccess=()=>{let r=o.result;r.onversionchange=()=>{r.close(),Kn=null},e(r)},o.onerror=()=>{Kn=null,t(o.error||new Error("\u6253\u5F00 IndexedDB \u5931\u8D25"))}}),Kn)}async function Um(e){try{let t=await Ta();return await new Promise((n,o)=>{let i=t.transaction(xn,"readonly").objectStore(xn).get(e);i.onsuccess=()=>n(i.result?i.result.v:void 0),i.onerror=()=>o(i.error)})}catch{return}}async function Kt(e,t){try{let n=await Ta();return await new Promise((o,r)=>{let i=n.transaction(xn,"readwrite");i.objectStore(xn).put({k:e,v:t,updatedAt:Date.now()}),i.oncomplete=()=>o(),i.onerror=()=>r(i.error)}),!0}catch{return!1}}async function bi(e){try{let t=await Ta();return await new Promise((n,o)=>{let r=t.transaction(xn,"readwrite");r.objectStore(xn).delete(e),r.oncomplete=()=>n(),r.onerror=()=>o(r.error)}),!0}catch{return!1}}async function Tn(e,t=!0){let n=await Um(e),o=null;try{o=Z().localStorage.getItem(e)}catch{o=null}if(n!==void 0){if(o!==null)try{Z().localStorage.removeItem(e)}catch{}return n}if(o!==null){let r=o;if(t)try{r=JSON.parse(o)}catch{r=void 0}if(r!==void 0){if(await Kt(e,r))try{Z().localStorage.removeItem(e)}catch{}return r}}}var sr="2.6.0",wa="tavern_language_config_v1",Bm=["script","style","noscript","iframe","svg","canvas","audio","video",".tl-ignore",".tl-trans-block",".tl-mes-footer",".tl-word",".tl-popover",".tl-sel-bar",".tl-modal-backdrop","#tl-vue-root"],Ni={enabled:!0,targetLang:"en",promptInjection:{enabled:!0,level:"B1",promptText:"",depth:0},theme:"tavern",excludeSelectors:["code","pre","kbd","math","summary","button","input","textarea","select"],dictionaryChains:{en:["offline-en","google-dict","free-dict","wiktionary","ai-context"],ja:["google-dict","jotoba","wiktionary","ai-context"],fr:["google-dict","wiktionary","ai-context"]},autoTranslateDict:!0,autoSpeakWord:!1,translator:"google",stApi:{profileId:"",model:""},tts:{engine:"auto",rate:1,enAccent:"us"},ui:{showWordUnderline:!0,autoShowMesButtons:!0,autoTranslateNewMessage:!1}};function xo(e,t){if(!t||typeof t!="object")return e;let n=Array.isArray(e)?[...e]:{...e};for(let o of Object.keys(t)){let r=t[o];r&&typeof r=="object"&&!Array.isArray(r)&&e[o]&&typeof e[o]=="object"&&!Array.isArray(e[o])?n[o]=xo(e[o],r):r!==void 0&&(n[o]=Array.isArray(r)?[...r]:r)}return n}var Ee=xo(Ni,{}),Oa=new Set;function Hm(e){if(!e||typeof e!="object")return Ee=xo(Ni,{}),Ee._migratedGoogleDict=!0,Ee._migratedOfflineEn=!0,!1;Ee=xo(Ni,e);let t=!1;if(!e._migratedGoogleDict){for(let n of["en","ja","fr"]){let o=Ee.dictionaryChains?.[n];Array.isArray(o)&&!o.includes("google-dict")&&(Ee.dictionaryChains[n]=["google-dict",...o])}Ee._migratedGoogleDict=!0,t=!0}if(!e._migratedOfflineEn){let n=Ee.dictionaryChains?.en;Array.isArray(n)&&!n.includes("offline-en")&&(Ee.dictionaryChains.en=["offline-en",...n]),Ee._migratedOfflineEn=!0,t=!0}return(Ee.translator==="custom-ai"||Ee.translator==="tavern-ai")&&(Ee.translator="st-api",t=!0),t}function _f(){Oa.forEach(e=>{try{e(Ee)}catch(t){console.error("[TavernLanguage] \u914D\u7F6E\u76D1\u542C\u56DE\u8C03\u5F02\u5E38:",t)}})}function yf(){return Ee=xo(Ni,{}),Ee._migratedGoogleDict=!0,Ee._migratedOfflineEn=!0,Ee}async function bf(){try{let e=await Tn(wa,!0);e&&typeof e=="object"&&(Hm(e)&&Kt(wa,Ee).catch(()=>{}),_f())}catch(e){console.warn("[TavernLanguage] \u4ECE IndexedDB \u8BFB\u53D6\u914D\u7F6E\u5931\u8D25:",e)}return Ee}function q(){return Ee}function ar(e){return Ee=xo(Ee,e),Kt(wa,Ee).catch(t=>{console.warn("[TavernLanguage] \u4FDD\u5B58\u914D\u7F6E\u5230 IndexedDB \u5931\u8D25:",t)}),_f(),Ee}function Nf(e){return Oa.add(e),()=>Oa.delete(e)}function lr(e){return Array.isArray(e)?e.map(t=>String(t).trim()).filter(Boolean):String(e||"").split(/[\n,;，；]+/).map(t=>t.trim()).filter(Boolean)}function Si(e=Ee){let t=lr(e.excludeSelectors);return[...new Set([...Bm,...t])]}var cr=new Map;function wn(e){if(!e||!e.code)throw new Error("[TavernLanguage] registerLanguage \u9700\u8981\u5305\u542B code \u5B57\u6BB5");return cr.set(e.code,e),e}function ot(e){return cr.get(e)||cr.get("en")||[...cr.values()][0]||null}function To(){return[...cr.values()]}var Sf="tavern-language-immersive-prompt",xi=null;function fr(e,t){let n=ot(e);return n?n.buildPrompt(t,""):""}function Ca(e=q()){let t=String(e.promptInjection?.promptText||"").trim();return t||fr(e.targetLang,e.promptInjection?.level)}function Aa(){if(typeof xi=="function"){try{xi()}catch{}xi=null}let e=Na();if(e&&typeof e.uninjectPrompts=="function")try{e.uninjectPrompts([Sf])}catch{}}function Da(){Aa();let e=q();if(!e.enabled||!e.promptInjection?.enabled)return!1;let t=Na();if(!t||typeof t.injectPrompts!="function")return!1;let n=Ca(e);if(!n)return!1;try{let o=t.injectPrompts([{id:Sf,role:"system",content:n,position:"in_chat",depth:Number.isFinite(Number(e.promptInjection.depth))?Number(e.promptInjection.depth):0,should_scan:!1}]);return o&&typeof o.uninject=="function"&&(xi=o.uninject),!0}catch(o){return console.warn("[TavernLanguage] injectPrompts \u6CE8\u5165\u5931\u8D25:",o),!1}}function Ia(e,t){if(!e||e.nodeType!==1)return!1;let n=e.tagName?e.tagName.toLowerCase():"";for(let o of t)if(o){if(/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(o)){if(n===o.toLowerCase())return!0;continue}try{if(e.matches(o))return!0}catch{}}return!1}function ur(e,t,n){let o=e.nodeType===1?e:e.parentElement;for(;o&&o!==t;){if(Ia(o,n))return!0;o=o.parentElement}return!1}function ka(e){if(!e||!e.dataset?.tlTokenizedLang&&!e.querySelector("span.tl-word"))return;let t=e.querySelectorAll("span.tl-word");for(let n of t){let o=e.ownerDocument.createTextNode(n.textContent||"");n.replaceWith(o)}e.normalize(),delete e.dataset.tlTokenizedLang,delete e.dataset.tlExcludeHash}function jm(e,t,n){if(typeof e.caretPositionFromPoint=="function"){let o=e.caretPositionFromPoint(t,n);if(o&&o.offsetNode)return{node:o.offsetNode,offset:o.offset}}if(typeof e.caretRangeFromPoint=="function"){let o=e.caretRangeFromPoint(t,n);if(o&&o.startContainer)return{node:o.startContainer,offset:o.startOffset}}return null}function Wm(e,t,n){let o=n.tokenize(e);if(!o||o.length===0)return null;let r=0,i=null;for(let s of o){let a=s.text.length,l=r,c=r+a;if(r=c,s.isWord){if(t>=l&&t<c)return{text:s.text,lookup:s.lookup||s.text,start:l,end:c};t===c&&(i={text:s.text,lookup:s.lookup||s.text,start:l,end:c})}}return i}function Km(e,t,n){if(!e)return"";let o=e.parentElement,r=o?.closest("p, li, blockquote, div.mes_text, h1, h2, h3, h4, h5, h6")||o;if(!r)return e.nodeValue||"";let i="",s=-1,a=-1,l=r.ownerDocument.createTreeWalker(r,4,{acceptNode(p){return p.parentElement?.closest(".tl-trans-block, .tl-mes-footer")?2:1}}),c;for(;c=l.nextNode();){let p=c.nodeValue||"";c===e&&s===-1&&(s=i.length+Math.max(0,t),a=i.length+Math.min(p.length,n)),i+=p}if(s===-1)return i.trim();let u=/[.!?。！？\n]/,f=s;for(;f>0&&!u.test(i[f-1]);)f--;let d=a;for(;d<i.length&&!u.test(i[d]);)d++;return d<i.length&&/[.!?。！？]/.test(i[d])&&d++,i.slice(f,d).replace(/\s+/g," ").trim()}function Ra(e,t){let n=q();if(!n.enabled)return null;let o=he(),r=o.elementFromPoint(e,t);if(!r)return null;let i=r.closest?.("#chat .mes .mes_text");if(!i)return null;let s=[...Si(n),"a"];if(ur(r,i,s))return null;let a=jm(o,e,t);if(!a||a.node.nodeType!==3||!i.contains(a.node)||ur(a.node,i,s))return null;let l=a.node.nodeValue||"";if(!l.trim())return null;let c=n.targetLang||"en",u=ot(c);if(!u)return null;let f=Wm(l,a.offset,u);if(!f||!f.lookup.trim())return null;let d=o.createRange();d.setStart(a.node,f.start),d.setEnd(a.node,f.end);let p=d.getBoundingClientRect();if(!p||p.width===0&&p.height===0)return null;let E=14,m=12;return e<p.left-E||e>p.right+E||t<p.top-m||t>p.bottom+m?null:{word:f.text,lookup:f.lookup,lang:c,rect:p,range:d,contextSentence:Km(a.node,f.start,f.end)}}var Ti=new Map,Ct=new Map,wi="tavern_language_trans_cache_v1",Tf=300,xf=!1,Va=null;function wf(){xf||(xf=!0,Tn(wi,!0).then(e=>{if(Array.isArray(e))for(let[t,n]of e)t&&n&&!Ct.has(t)&&Ct.set(t,n)}).catch(()=>{}))}function Xm(){Va||(Va=setTimeout(()=>{Va=null;let e=[...Ct.entries()].slice(-Tf);Kt(wi,e).catch(()=>{})},800))}function zm(e,t){if(wf(),Ct.has(e)&&Ct.delete(e),Ct.size>=Tf){let n=Ct.keys().next().value;Ct.delete(n)}Ct.set(e,t),Xm()}function On(e){if(!e||!e.id)throw new Error("[TavernLanguage] registerTranslator \u9700\u8981 id \u5B57\u6BB5");return Ti.set(e.id,e),e}function Oi(){return[...Ti.values()]}function Of(){Ct.clear(),bi(wi).catch(()=>{});try{Z().localStorage.removeItem(wi)}catch{}}async function gt(e,t={}){let n=String(e||"").trim();if(!n)return"";wf();let o=q(),r=t.from||o.targetLang||"auto",i=t.to||"zh-CN",s=t.providerId||o.translator||"google",a=`${s}|${r}|${i}|${n}`;if(!t.bypassCache&&Ct.has(a))return Ct.get(a);let l=[s,"google","mymemory"].filter((f,d,p)=>p.indexOf(f)===d&&Ti.has(f)),c=null,u=!1;for(let f of l){let d=Ti.get(f);try{let p=await d.translate(n,{from:r,to:i,context:t.context||"",config:o});if(p&&p.trim())return zm(a,p.trim()),p.trim()}catch(p){c=p,String(p?.message||"").includes("429")&&(u=!0),console.warn(`[TavernLanguage] \u7FFB\u8BD1\u6E90 ${f} \u5931\u8D25\uFF0C\u5C1D\u8BD5\u4E0B\u4E00\u4E2A:`,p?.message||p)}}throw u?new Error("\u514D\u8D39\u7FFB\u8BD1\u9650\u6D41\uFF08429\uFF09\uFF0C\u53EF\u7A0D\u540E\u91CD\u8BD5\u6216\u5207\u6362\u4E3A\u300C\u9152\u9986 API\u300D/\u300C\u81EA\u5B9A\u4E49 AI\u300D"):c||new Error("\u6240\u6709\u7FFB\u8BD1\u6E90\u5747\u4E0D\u53EF\u7528")}var vt=null,Xt=0;function wo(){if(Xt++,vt){try{vt.onended=null,vt.onerror=null,vt.pause(),vt.currentTime=0}catch{}vt=null}let e=Z();if(e.speechSynthesis)try{e.speechSynthesis.cancel()}catch{}}function Ci(e,t=1){let n=Z().Audio||Audio,o=new n(e);return o.preload="auto",o.playbackRate=Math.max(.5,Math.min(2,t||1)),o}function Pa(e,t){return new Promise((n,o)=>{if(t!==Xt){n(!1);return}vt=e,e.onended=()=>{vt===e&&(vt=null),n(!0)},e.onerror=i=>{vt===e&&(vt=null),o(i||new Error("\u97F3\u9891\u64AD\u653E\u5931\u8D25"))};let r=e.play();r&&typeof r.catch=="function"&&r.catch(i=>{vt===e&&(vt=null),o(i)})})}function Ma(e,t,n="us"){let o=encodeURIComponent(e);if(t==="en")return`https://dict.youdao.com/dictvoice?audio=${o}&type=${n==="uk"?1:2}`;let i={ja:"jap",fr:"fr",ko:"ko",de:"de",es:"es"}[t]||t;return`https://dict.youdao.com/dictvoice?audio=${o}&le=${encodeURIComponent(i)}`}function Gm(e,t=140){let n=String(e||"").replace(/\s+/g," ").trim();if(!n)return[];if(n.length<=t)return[n];let o=n.split(/(?<=[.!?。！？\n])\s*/).map(i=>i.trim()).filter(Boolean),r=[];for(let i of o){if(i.length<=t){r.length>0&&r[r.length-1].length+1+i.length<=t?r[r.length-1]+=" "+i:r.push(i);continue}let s=i.split(/(?<=[,;，；：—])\s*/).map(l=>l.trim()).filter(Boolean),a="";for(let l of s)if(l.length>t){a&&(r.push(a),a="");let c=l;for(;c.length>t;){let u=c.lastIndexOf(" ",t);u<Math.floor(t*.5)&&(u=t),r.push(c.slice(0,u).trim()),c=c.slice(u).trim()}c&&(a=c)}else a?a.length+1+l.length<=t?a+=" "+l:(r.push(a),a=l):a=l;a&&r.push(a)}return r.filter(Boolean)}function qm(e,t){if(!Array.isArray(e)||e.length===0)return null;let n=t.toLowerCase(),o=n.split("-")[0],r=e.filter(s=>s.lang&&s.lang.toLowerCase().startsWith(o));if(r.length===0)return null;let i=/(natural|neural|google|online|enhanced|premium|wavenet|siri)/i;return r.sort((s,a)=>{let l=s.lang.toLowerCase()===n?2:0,c=a.lang.toLowerCase()===n?2:0,u=i.test(s.name||"")?4:0,f=i.test(a.name||"")?4:0;return c+f-(l+u)}),r[0]}function Ai(e,t,n=1,o=Xt){return new Promise((r,i)=>{if(o!==Xt){r(!1);return}let s=Z(),a=s.speechSynthesis,l=s.SpeechSynthesisUtterance||window.SpeechSynthesisUtterance;if(!a||!l){i(new Error("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 Web Speech"));return}try{a.cancel()}catch{}let u=ot(t)?.bcp47||t||"en-US",f=new l(e);f.lang=u,f.rate=Math.max(.5,Math.min(2,n||1));let d=a.getVoices?a.getVoices():[],p=qm(d,u);p&&(f.voice=p),f.onend=()=>r(!0),f.onerror=E=>i(E),a.speak(f)})}async function Jm(e,t,n,o,r){if(e.length===0)return;let i=Ci(Ma(e[0],t,n),o);for(let s=0;s<e.length;s++){if(r!==Xt)return;let a=i;i=s+1<e.length?Ci(Ma(e[s+1],t,n),o):null;try{await Pa(a,r)}catch{if(r!==Xt)return;try{await Ai(e[s],t,o,r)}catch{}}}}async function Xn(e,t={}){let n=String(e||"").trim();if(!n)return;wo();let o=Xt,r=q(),i=t.lang||r.targetLang||"en",s=t.rate??r.tts?.rate??1;if((r.tts?.engine||"auto")==="webspeech")return Ai(n,i,s,o);if(t.audioUrl)try{await Pa(Ci(t.audioUrl,s),o);return}catch{if(o!==Xt)return}try{let l=Ma(n,i,r.tts?.enAccent||"us");await Pa(Ci(l,s),o);return}catch{if(o!==Xt)return}return Ai(n,i,s,o)}async function on(e,t={}){let n=String(e||"").replace(/\s+/g," ").trim();if(!n)return;wo();let o=Xt,r=q(),i=t.lang||r.targetLang||"en",s=t.rate??r.tts?.rate??1;if((r.tts?.engine||"auto")==="webspeech")return Ai(n,i,s,o);let l=Gm(n,140);await Jm(l,i,r.tts?.enAccent||"us",s,o)}var pr=null;function Cf(e){return Si(e).filter(t=>t!==".tl-word")}function Di(e,t,n){let o="",r=e.ownerDocument.createTreeWalker(e,4,{acceptNode(s){return s.parentElement?.closest(".tl-trans-block, .tl-mes-footer")||ur(s,t,n)?2:1}}),i;for(;i=r.nextNode();)o+=i.nodeValue||"";return o.replace(/\s+/g," ").trim()}function Ym(e,t){let n=[...e.querySelectorAll("p, li, blockquote")].filter(r=>r.closest(".tl-mes-footer, .tl-trans-block")||Ia(r,t)||ur(r,e,t)||r.parentElement?.closest("p, li, blockquote")?!1:Di(r,e,t).length>0);return n.length>0?n:Di(e,e,t)?[e]:[]}async function Af(e,t){let n=e.querySelector(".mes_text");if(!n)return;let o=[...n.querySelectorAll(".tl-trans-block")];if(o.length>0){let E=o[0].classList.contains("tl-hidden");o.forEach(m=>m.classList.toggle("tl-hidden",!E)),t.classList.toggle("tl-active",E);return}let r=q(),i=Cf(r),s=Ym(n,i);if(s.length===0)return;t.classList.add("tl-active"),t.innerHTML='<i class="fa-solid fa-spinner fa-spin"></i>';let a=n.ownerDocument,l=r.targetLang||"en",c=n.querySelector(".tl-mes-footer"),u=s.map(E=>{let m=Di(E,n,i),S=a.createElement("div");return S.className="tl-trans-block tl-trans-loading tl-ignore",S.textContent="\u7FFB\u8BD1\u4E2D...",E===n?c?c.insertAdjacentElement("beforebegin",S):n.appendChild(S):E.insertAdjacentElement("afterend",S),{text:m,transDiv:S}}),f=[],d=[],p=0;for(let E of u){let m=E.text.replace(/\r?\n+/g," ");d.length>0&&p+m.length+1>1500&&(f.push(d),d=[],p=0),d.push({...E,lineText:m}),p+=m.length+1}d.length>0&&f.push(d);for(let E of f){if(E.length===1){try{let m=await gt(E[0].lineText,{from:l,to:"zh-CN"});E[0].transDiv.classList.remove("tl-trans-loading"),E[0].transDiv.textContent=m}catch(m){E[0].transDiv.classList.remove("tl-trans-loading"),E[0].transDiv.textContent=`\u7FFB\u8BD1\u5931\u8D25\uFF1A${m?.message||"\u8BF7\u91CD\u8BD5"}`}continue}try{let m=E.map(b=>b.lineText).join(`
`),T=(await gt(m,{from:l,to:"zh-CN"})).split(/\r?\n/).map(b=>b.trim()).filter(Boolean);if(T.length===E.length){E.forEach((b,v)=>{b.transDiv.classList.remove("tl-trans-loading"),b.transDiv.textContent=T[v]});continue}}catch(m){if(String(m?.message||"").includes("429")){E.forEach(S=>{S.transDiv.classList.remove("tl-trans-loading"),S.transDiv.textContent=`\u7FFB\u8BD1\u5931\u8D25\uFF1A${m.message}`});continue}}for(let m of E)try{let S=await gt(m.lineText,{from:l,to:"zh-CN"});m.transDiv.classList.remove("tl-trans-loading"),m.transDiv.textContent=S}catch(S){m.transDiv.classList.remove("tl-trans-loading"),m.transDiv.textContent=`\u7FFB\u8BD1\u5931\u8D25\uFF1A${S?.message||"\u8BF7\u91CD\u8BD5"}`}}t.innerHTML='<i class="fa-solid fa-language"></i>'}function dr(e,t){e.classList.toggle("tl-active",t),e.innerHTML=t?'<i class="fa-solid fa-stop"></i>':'<i class="fa-solid fa-volume-high"></i>'}async function Qm(e,t){if(pr===e){wo(),pr=null,dr(t,!1);return}let n=e.querySelector(".mes_text");if(!n)return;let o=q(),r=Cf(o),i=Di(n,n,r);if(i){e.ownerDocument.querySelectorAll('.tl-footer-icon[data-tl-mes-action="speak"].tl-active').forEach(s=>dr(s,!1)),pr=e,dr(t,!0);try{await on(i,{lang:o.targetLang||"en"})}catch{}finally{pr===e&&(pr=null),dr(t,!1)}}}function La(e){e?.querySelectorAll(".tl-mes-btn").forEach(a=>a.remove());let t=q();if(!t.enabled||t.ui?.autoShowMesButtons===!1){e?.querySelector(".tl-mes-footer")?.remove();return}let n=e?.querySelector(".mes_text");if(!n||n.querySelector(".tl-mes-footer")||!n.textContent||!n.textContent.trim())return;let o=e.ownerDocument,r=o.createElement("div");r.className="tl-mes-footer tl-ignore";let i=o.createElement("button");i.type="button",i.className="tl-footer-icon",i.dataset.tlMesAction="translate",i.title="\u53CC\u8BED\u5BF9\u7167",i.innerHTML='<i class="fa-solid fa-language"></i>',i.addEventListener("click",a=>{a.stopPropagation(),Af(e,i)});let s=o.createElement("button");s.type="button",s.className="tl-footer-icon",s.dataset.tlMesAction="speak",s.title="\u6717\u8BFB",dr(s,!1),s.addEventListener("click",a=>{a.stopPropagation(),Qm(e,s)}),r.appendChild(i),r.appendChild(s),n.appendChild(r)}async function Df(e){if(!e)return;let t=e.querySelector(".mes_text");if(!t||t.querySelector(".tl-trans-block")||e.dataset.tlAutoTranslating==="1")return;La(e);let n=e.querySelector('.tl-footer-icon[data-tl-mes-action="translate"]');e.dataset.tlAutoTranslating="1";try{await Af(e,n||{classList:{add(){},toggle(){}},innerHTML:""})}finally{delete e.dataset.tlAutoTranslating}}var hr=null,zn=null,sn=!1,$a=[];function Zm(){return[...he().querySelectorAll("#chat .mes")]}function If(e){if(!e)return;let t=e.querySelector(".mes_text");t&&(ka(t),La(e))}function Fa(e={}){let t=Zm();for(let n of t)If(n,e)}function Ua(){let e=he();e.querySelectorAll("#chat .mes .mes_text").forEach(t=>ka(t)),e.querySelectorAll("#chat .mes .tl-trans-block").forEach(t=>t.remove()),e.querySelectorAll("#chat .mes .tl-mes-btn").forEach(t=>t.remove()),e.querySelectorAll("#chat .mes .tl-mes-footer").forEach(t=>t.remove())}function eg(){let e=q();if(!e.enabled||!e.ui?.autoTranslateNewMessage)return;let n=[...he().querySelectorAll("#chat .mes")].filter(r=>r.getAttribute("is_user")!=="true"),o=n[n.length-1];o&&(If(o),Df(o).catch(()=>{}))}function rn(e=280,t=!1){zn&&clearTimeout(zn),zn=setTimeout(()=>{zn=null,!sn&&q().enabled&&(Fa(),t&&eg())},e)}function Cn(e,t){let{eventOn:n,eventRemoveListener:o}=Sa();if(!(!n||!e))try{let r=n(e,t);$a.push(()=>{try{r&&typeof r.stop=="function"?r.stop():typeof o=="function"&&o(e,t)}catch{}})}catch{}}function kf(){Ba();let t=he().getElementById("chat");t&&(hr=new MutationObserver(r=>{if(sn||!q().enabled)return;r.some(s=>{let a=s.target;return!(a?.nodeType===1&&(a.classList?.contains("tl-word")||a.classList?.contains("tl-trans-block")||a.classList?.contains("tl-mes-btn")||a.classList?.contains("tl-mes-footer")||a.closest?.(".tl-popover, .tl-sel-bar, .tl-modal-backdrop, .tl-mes-footer, #tl-vue-root")))})&&rn(320)}),hr.observe(t,{childList:!0,subtree:!0}));let{tavern_events:n,iframe_events:o}=Sa();n&&(Cn(n.GENERATION_STARTED,()=>{sn=!0}),Cn(n.GENERATION_STOPPED,()=>{sn=!1,rn(200)}),Cn(n.GENERATION_ENDED,()=>{sn=!1,rn(220,!0)}),Cn(n.MESSAGE_RECEIVED,()=>{sn=!1,rn(240,!0)}),Cn(n.MESSAGE_UPDATED,()=>{rn(200)}),Cn(n.MESSAGE_SWIPED,()=>{rn(260,!0)}),Cn(n.CHAT_CHANGED,()=>{sn=!1,rn(350)})),o&&Cn(o.STREAM_TOKEN_RECEIVED_FULLY,()=>{sn=!1,rn(260,!0)}),rn(150)}function Ba(){for(zn&&(clearTimeout(zn),zn=null),hr&&(hr.disconnect(),hr=null);$a.length>0;)$a.pop()();sn=!1}var Rf=18,tg=600,ng=120,Ha=0,ja=0,Ii=0,mr=!1,gr=!1,Wa=!1,Vf=0,ki=!1,Ri=null,Vi=null,Oo=null,Pi=null,Co=null;function Pf(){if(ki)return;let e=he(),t=Z();Ri=n=>{n.button&&n.button!==0||(mr=!0,Ha=n.clientX,ja=n.clientY,Ii=Date.now(),gr=!1,Wa=!1)},Vi=n=>{if(!mr||gr)return;let o=n.clientX-Ha,r=n.clientY-ja;Math.hypot(o,r)>Rf&&(gr=!0)},Oo=()=>{mr=!1},Pi=n=>{n.touches&&n.touches.length>1&&(Wa=!0)},Co=()=>{Vf=Date.now(),mr&&(gr=!0)},e.addEventListener("pointerdown",Ri,{passive:!0,capture:!0}),e.addEventListener("pointermove",Vi,{passive:!0,capture:!0}),e.addEventListener("pointerup",Oo,{passive:!0,capture:!0}),e.addEventListener("pointercancel",Oo,{passive:!0,capture:!0}),e.addEventListener("touchstart",Pi,{passive:!0,capture:!0}),t.addEventListener("scroll",Co,{passive:!0,capture:!0}),e.addEventListener("scroll",Co,{passive:!0,capture:!0}),ki=!0}function Mf(){if(!ki)return;let e=he(),t=Z();Ri&&e.removeEventListener("pointerdown",Ri,!0),Vi&&e.removeEventListener("pointermove",Vi,!0),Oo&&(e.removeEventListener("pointerup",Oo,!0),e.removeEventListener("pointercancel",Oo,!0)),Pi&&e.removeEventListener("touchstart",Pi,!0),Co&&(t.removeEventListener("scroll",Co,!0),e.removeEventListener("scroll",Co,!0)),mr=!1,ki=!1}function Lf(e){let t=Date.now();if(Wa||gr||t-Vf<ng||Ii>0&&t-Ii>tg)return!1;if(e&&typeof e.clientX=="number"&&Ii>0){let o=e.clientX-Ha,r=e.clientY-ja;if(Math.hypot(o,r)>Rf)return!1}let n=Z().getSelection();return!(n&&n.toString().trim().length>0)}var Ka="tl-injected-styles",og=`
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
`;function Xa(e=q()){let t=he().documentElement;t&&(t.setAttribute("data-tl-theme",e.theme||"tavern"),t.setAttribute("data-tl-underline",e.ui?.showWordUnderline===!1?"0":"1"))}function $f(){let e=he(),t=e.getElementById(Ka);t||(t=e.createElement("style"),t.id=Ka,e.head.appendChild(t)),t.textContent=og,Xa()}function Ff(){let e=he(),t=e.getElementById(Ka);t&&t.remove(),e.documentElement.removeAttribute("data-tl-theme"),e.documentElement.removeAttribute("data-tl-underline")}var uc={};Vm(uc,{BaseTransition:()=>Ml,BaseTransitionPropsValidators:()=>Os,Comment:()=>Te,DeprecationTypes:()=>JE,EffectScope:()=>Zn,ErrorCodes:()=>Wg,ErrorTypeStrings:()=>jE,Fragment:()=>Ve,KeepAlive:()=>Dv,ReactiveEffect:()=>fn,Static:()=>hn,Suspense:()=>xE,Teleport:()=>av,Text:()=>Pn,TrackOpTypes:()=>Du,Transition:()=>e_,TransitionGroup:()=>O_,TriggerOpTypes:()=>Iu,VueElement:()=>Fs,assertNumber:()=>jg,callWithAsyncErrorHandling:()=>Nt,callWithErrorHandling:()=>co,camelize:()=>ce,capitalize:()=>Dt,cloneVNode:()=>en,compatUtils:()=>qE,computed:()=>Pe,createApp:()=>Yr,createBlock:()=>vs,createCommentVNode:()=>Op,createElementBlock:()=>DE,createElementVNode:()=>ql,createHydrationRenderer:()=>zl,createPropsRestProxy:()=>iE,createRenderer:()=>Xl,createSSRApp:()=>Dd,createSlots:()=>Wv,createStaticVNode:()=>VE,createTextVNode:()=>Jl,createVNode:()=>be,customRef:()=>Zi,defineAsyncComponent:()=>Cv,defineComponent:()=>at,defineCustomElement:()=>Ed,defineEmits:()=>qv,defineExpose:()=>Jv,defineModel:()=>Zv,defineOptions:()=>Yv,defineProps:()=>Gv,defineSSRCustomElement:()=>b_,defineSlots:()=>Qv,devtools:()=>WE,effect:()=>pu,effectScope:()=>su,getCurrentInstance:()=>qe,getCurrentScope:()=>hl,getCurrentWatcher:()=>ku,getTransitionRawChildren:()=>Hr,guardReactiveProps:()=>wp,h:()=>Ql,handleError:()=>fo,hasInjectionContext:()=>tv,hydrate:()=>j_,hydrateOnIdle:()=>Nv,hydrateOnInteraction:()=>wv,hydrateOnMediaQuery:()=>Tv,hydrateOnVisible:()=>xv,initCustomFormatter:()=>$p,initDirectivesForSSR:()=>W_,inject:()=>Qu,isMemoSame:()=>Fp,isProxy:()=>eo,isReactive:()=>Et,isReadonly:()=>tt,isRef:()=>xe,isRuntimeOnly:()=>Rp,isShallow:()=>Ue,isVNode:()=>gn,markRaw:()=>Yi,mergeDefaults:()=>oE,mergeModels:()=>rE,mergeProps:()=>Cp,nextTick:()=>Br,nodeOps:()=>cd,normalizeClass:()=>Yn,normalizeProps:()=>Yf,normalizeStyle:()=>Jn,onActivated:()=>Iv,onBeforeMount:()=>Vv,onBeforeUnmount:()=>Fl,onBeforeUpdate:()=>$l,onDeactivated:()=>kv,onErrorCaptured:()=>$v,onMounted:()=>Wr,onRenderTracked:()=>Lv,onRenderTriggered:()=>Mv,onScopeDispose:()=>Vo,onServerPrefetch:()=>Pv,onUnmounted:()=>Kr,onUpdated:()=>Cs,onWatcherCleanup:()=>El,openBlock:()=>$r,patchProp:()=>vd,popScopeId:()=>Yg,provide:()=>ev,proxyRefs:()=>Cr,pushScopeId:()=>Jg,queuePostFlushCb:()=>Zt,reactive:()=>Bt,readonly:()=>wr,ref:()=>yt,registerRuntimeCompiler:()=>Yl,render:()=>Ad,renderList:()=>jv,renderSlot:()=>Kv,resolveComponent:()=>Uv,resolveDirective:()=>Hv,resolveDynamicComponent:()=>Bv,resolveFilter:()=>GE,resolveTransitionHooks:()=>so,setBlockTracking:()=>Fr,setDevtoolsHook:()=>KE,setTransitionHooks:()=>Pt,shallowReactive:()=>qi,shallowReadonly:()=>Nu,shallowRef:()=>Qi,ssrContextKey:()=>Zu,ssrUtils:()=>zE,stop:()=>du,toDisplayString:()=>el,toHandlerKey:()=>ln,toHandlers:()=>Xv,toRaw:()=>Q,toRef:()=>Ou,toRefs:()=>wu,toValue:()=>Tu,transformVNodeArgs:()=>kE,triggerRef:()=>xu,unref:()=>to,useAttrs:()=>nE,useCssModule:()=>x_,useCssVars:()=>i_,useHost:()=>_d,useId:()=>cv,useModel:()=>cE,useSSRContext:()=>ep,useShadowRoot:()=>S_,useSlots:()=>tE,useTemplateRef:()=>fv,useTransitionState:()=>ws,vModelCheckbox:()=>cc,vModelDynamic:()=>xd,vModelRadio:()=>fc,vModelSelect:()=>Nd,vModelText:()=>Bs,vShow:()=>hd,version:()=>Up,warn:()=>Rs,watch:()=>Ho,watchEffect:()=>nv,watchPostEffect:()=>ov,watchSyncEffect:()=>tp,withAsyncContext:()=>sE,withCtx:()=>Pl,withDefaults:()=>eE,withDirectives:()=>Zg,withKeys:()=>H_,withMemo:()=>HE,withModifiers:()=>U_,withScopeId:()=>Qg});function He(e){let t=Object.create(null);for(let n of e.split(","))t[n]=1;return n=>n in t}var te={},An=[],Ie=()=>{},Dn=()=>!1,zt=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Ao=e=>e.startsWith("onUpdate:"),J=Object.assign,vr=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},rg=Object.prototype.hasOwnProperty,le=(e,t)=>rg.call(e,t),H=Array.isArray,an=e=>Gn(e)==="[object Map]",At=e=>Gn(e)==="[object Set]",Uf=e=>Gn(e)==="[object Date]",Xf=e=>Gn(e)==="[object RegExp]",ee=e=>typeof e=="function",z=e=>typeof e=="string",De=e=>typeof e=="symbol",se=e=>e!==null&&typeof e=="object",Mi=e=>(se(e)||ee(e))&&ee(e.then)&&ee(e.catch),zf=Object.prototype.toString,Gn=e=>zf.call(e),Ga=e=>Gn(e).slice(8,-1),Do=e=>Gn(e)==="[object Object]",Er=e=>z(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Ft=He(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),qa=He("bind,cloak,else-if,else,for,html,if,model,on,once,pre,show,slot,text,memo"),ig=1e4,Li=e=>{let t=Object.create(null),n=0;return(o=>{let r=t[o];return r!==void 0?r:(++n>ig&&(t=Object.create(null),n=1),t[o]=e(o))})},sg=/-\w/g,ce=Li(e=>e.replace(sg,t=>t.slice(1).toUpperCase())),ag=/\B([A-Z])/g,ze=Li(e=>e.replace(ag,"-$1").toLowerCase()),Dt=Li(e=>e.charAt(0).toUpperCase()+e.slice(1)),ln=Li(e=>e?`on${Dt(e)}`:""),ke=(e,t)=>!Object.is(e,t),In=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},$i=(e,t,n,o=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:o,value:n})},qn=e=>{let t=parseFloat(e);return isNaN(t)?e:t},Io=e=>{let t=z(e)?Number(e):NaN;return isNaN(t)?e:t},Bf,_r=()=>Bf||(Bf=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Gf(e,t){return e+JSON.stringify(t,(n,o)=>typeof o=="function"?o.toString():o)}var lg="Infinity,undefined,NaN,isFinite,isNaN,parseFloat,parseInt,decodeURI,decodeURIComponent,encodeURI,encodeURIComponent,Math,Number,Date,Array,Object,Boolean,String,RegExp,Map,Set,JSON,Intl,BigInt,console,Error,Symbol",qf=He(lg);var Hf=2;function Jf(e,t=0,n=e.length){if(t=Math.max(0,Math.min(t,e.length)),n=Math.max(0,Math.min(n,e.length)),t>n)return"";let o=e.split(/(\r?\n)/),r=o.filter((a,l)=>l%2===1);o=o.filter((a,l)=>l%2===0);let i=0,s=[];for(let a=0;a<o.length;a++)if(i+=o[a].length+(r[a]&&r[a].length||0),i>=t){for(let l=a-Hf;l<=a+Hf||n>i;l++){if(l<0||l>=o.length)continue;let c=l+1;s.push(`${c}${" ".repeat(Math.max(3-String(c).length,0))}|  ${o[l]}`);let u=o[l].length,f=r[l]&&r[l].length||0;if(l===a){let d=t-(i-(u+f)),p=Math.max(1,n>i?u-d:n-t);s.push("   |  "+" ".repeat(d)+"^".repeat(p))}else if(l>a){if(n>i){let d=Math.max(Math.min(n-i,u),1);s.push("   |  "+"^".repeat(d))}i+=u+f}}break}return s.join(`
`)}function Jn(e){if(H(e)){let t={};for(let n=0;n<e.length;n++){let o=e[n],r=z(o)?Ja(o):Jn(o);if(r)for(let i in r)t[i]=r[i]}return t}else if(z(e)||se(e))return e}var cg=/;(?![^(]*\))/g,fg=/:([^]+)/,ug=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Ja(e){let t={};return e.replace(ug,n=>n.startsWith("/*")?"":n).split(cg).forEach(n=>{if(n){let o=n.split(fg);o.length>1&&(t[o[0].trim()]=o[1].trim())}}),t}function Yn(e){let t="";if(z(e))t=e;else if(H(e))for(let n=0;n<e.length;n++){let o=Yn(e[n]);o&&(t+=o+" ")}else if(se(e))for(let n in e)e[n]&&(t+=n+" ");return t.trim()}function Yf(e){if(!e)return null;let{class:t,style:n}=e;return t&&!z(t)&&(e.class=Yn(t)),n&&(e.style=Jn(n)),e}var pg="html,body,base,head,link,meta,style,title,address,article,aside,footer,header,hgroup,h1,h2,h3,h4,h5,h6,nav,section,div,dd,dl,dt,figcaption,figure,picture,hr,img,li,main,ol,p,pre,ul,a,b,abbr,bdi,bdo,br,cite,code,data,dfn,em,i,kbd,mark,q,rp,rt,ruby,s,samp,small,span,strong,sub,sup,time,u,var,wbr,area,audio,map,track,video,embed,object,param,source,canvas,script,noscript,del,ins,caption,col,colgroup,table,thead,tbody,td,th,tr,button,datalist,fieldset,form,input,label,legend,meter,optgroup,option,output,progress,select,textarea,details,dialog,menu,summary,template,blockquote,iframe,tfoot",dg="svg,animate,animateMotion,animateTransform,circle,clipPath,color-profile,defs,desc,discard,ellipse,feBlend,feColorMatrix,feComponentTransfer,feComposite,feConvolveMatrix,feDiffuseLighting,feDisplacementMap,feDistantLight,feDropShadow,feFlood,feFuncA,feFuncB,feFuncG,feFuncR,feGaussianBlur,feImage,feMerge,feMergeNode,feMorphology,feOffset,fePointLight,feSpecularLighting,feSpotLight,feTile,feTurbulence,filter,foreignObject,g,hatch,hatchpath,image,line,linearGradient,marker,mask,mesh,meshgradient,meshpatch,meshrow,metadata,mpath,path,pattern,polygon,polyline,radialGradient,rect,set,solidcolor,stop,switch,symbol,text,textPath,title,tspan,unknown,use,view",hg="annotation,annotation-xml,maction,maligngroup,malignmark,math,menclose,merror,mfenced,mfrac,mfraction,mglyph,mi,mlabeledtr,mlongdiv,mmultiscripts,mn,mo,mover,mpadded,mphantom,mprescripts,mroot,mrow,ms,mscarries,mscarry,msgroup,msline,mspace,msqrt,msrow,mstack,mstyle,msub,msubsup,msup,mtable,mtd,mtext,mtr,munder,munderover,none,semantics",mg="area,base,br,col,embed,hr,img,input,link,meta,param,source,track,wbr",Ya=He(pg),Qa=He(dg),Za=He(hg),Qf=He(mg),Zf="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",eu=He(Zf),gg=He(Zf+",async,autofocus,autoplay,controls,default,defer,disabled,inert,loop,open,required,reversed,scoped,seamless,checked,muted,multiple,selected");function Fi(e){return!!e||e===""}function vg(e,t,n){if(e.length!==t.length)return!1;let o=!0;for(let r=0;o&&r<e.length;r++)o=rt(e[r],t[r],n);return o}function jf(e,t,n){if(e.size!==t.size)return!1;let o=Array.from(t),r=new Uint8Array(o.length);for(let i of e){let s=-1;for(let a=0;a<o.length;a++)if(!r[a]&&rt(i,o[a],n)){s=a;break}if(s<0)return!1;r[s]=1}return!0}function Eg(e,t,n){let o=an(e),r=an(t);if(o||r||(o=At(e),r=At(t),o||r))return o&&r?jf(e,t,n):!1;let i=Object.keys(e).length,s=Object.keys(t).length;if(i!==s)return!1;for(let a in e){let l=le(e,a),c=le(t,a);if(l&&!c||!l&&c||!rt(e[a],t[a],n))return!1}return Kf(e)===Kf(t)}function Wf(e,t,n,o){n||(n=[new Map,new Map]);let[r,i]=n;if(r.has(e)||i.has(t))return r.get(e)===t&&i.get(t)===e;r.set(e,t),i.set(t,e);let s=o(e,t,n);return r.delete(e),i.delete(t),s}function rt(e,t,n){if(e===t)return!0;let o=Uf(e),r=Uf(t);return o||r?o&&r?e.getTime()===t.getTime():!1:(o=De(e),r=De(t),o||r?e===t:(o=H(e),r=H(t),o||r?o&&r?Wf(e,t,n,vg):!1:(o=se(e),r=se(t),o||r?!o||!r?!1:Wf(e,t,n,Eg):String(e)===String(t))))}function yr(e,t){return e.findIndex(n=>rt(n,t))}function Kf(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!="function"&&typeof e.valueOf!="function"?Gn(e):String(e)}var tu=e=>!!(e&&e.__v_isRef===!0),el=e=>z(e)?e:e==null?"":H(e)||se(e)&&(e.toString===zf||!ee(e.toString))?tu(e)?el(e.value):JSON.stringify(e,nu,2):String(e),nu=(e,t)=>tu(t)?nu(e,t.value):an(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[o,r],i)=>(n[za(o,i)+" =>"]=r,n),{})}:At(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>za(n))}:De(t)?za(t):se(t)&&!H(t)&&!Do(t)?String(t):t,za=(e,t="")=>{var n;return De(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};function tl(e){return e==null?"initial":typeof e=="string"?e===""?" ":e:(typeof e!="number"||Number.isFinite(e),String(e))}function _g(e,...t){console.warn(`[Vue warn] ${e}`,...t)}var Re,Zn=class{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&Re&&(Re.active?(this.parent=Re,this.index=(Re.scopes||(Re.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes){let o=this.scopes.slice();for(t=0,n=o.length;t<n;t++)o[t].pause()}for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes){let r=this.scopes.slice();for(t=0,n=r.length;t<n;t++)r[t].resume()}let o=this.effects.slice();for(t=0,n=o.length;t<n;t++)o[t].resume()}}run(t){if(this._active){let n=Re;try{return Re=this,t()}finally{Re=n}}}on(){++this._on===1&&(this.prevScope=Re,Re=this)}off(){if(this._on>0&&--this._on===0){if(Re===this)Re=this.prevScope;else{let t=Re;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let n,o;for(n=0,o=this.effects.length;n<o;n++)this.effects[n].stop();for(this.effects.length=0,n=0,o=this.cleanups.length;n<o;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){let r=this.scopes.slice();for(n=0,o=r.length;n<o;n++)r[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){let r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0}}};function su(e){return new Zn(e)}function hl(){return Re}function Vo(e,t=!1){Re&&(Re.active?Re.cleanups.push(e):e())}var _e;var nl=new WeakSet,fn=class{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Re&&(Re.active?Re.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,nl.has(this)&&(nl.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||lu(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,ou(this),cu(this);let t=_e,n=Ut;_e=this,Ut=!0;try{return this.fn()}finally{fu(this),_e=t,Ut=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)vl(t);this.deps=this.depsTail=void 0,ou(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?nl.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){il(this)&&this.run()}get dirty(){return il(this)}},au=0,Nr,Sr;function lu(e,t=!1){if(e.flags|=8,t){e.next=Sr,Sr=e;return}e.next=Nr,Nr=e}function ml(){au++}function gl(){if(--au>0)return;if(Sr){let t=Sr;for(Sr=void 0;t;){let n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;Nr;){let t=Nr;for(Nr=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(o){e||(e=o)}t=n}}if(e)throw e}function cu(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function fu(e){let t,n=e.depsTail,o=n;for(;o;){let r=o.prevDep;o.version===-1?(o===n&&(n=r),vl(o),yg(o)):t=o,o.dep.activeLink=o.prevActiveLink,o.prevActiveLink=void 0,o=r}e.deps=t,e.depsTail=n}function il(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(uu(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function uu(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===xr)||(e.globalVersion=xr,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!il(e))))return;e.flags|=2;let t=e.dep,n=_e,o=Ut;_e=e,Ut=!0;try{cu(e);let r=e.fn(e._value);(t.version===0||ke(r,e._value))&&(e.flags|=128,e._value=r,t.version++)}catch(r){throw t.version++,r}finally{_e=n,Ut=o,fu(e),e.flags&=-3}}function vl(e,t=!1){let{dep:n,prevSub:o,nextSub:r}=e;if(o&&(o.nextSub=r,e.prevSub=void 0),r&&(r.prevSub=o,e.nextSub=void 0),n.subs===e&&(n.subs=o,!o&&n.computed)){n.computed.flags&=-5;for(let i=n.computed.deps;i;i=i.nextDep)vl(i,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function yg(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}function pu(e,t){e.effect instanceof fn&&(e=e.effect.fn);let n=new fn(e);t&&J(n,t);try{n.run()}catch(r){throw n.stop(),r}let o=n.run.bind(n);return o.effect=n,o}function du(e){e.effect.stop()}var Ut=!0,hu=[];function It(){hu.push(Ut),Ut=!1}function kt(){let e=hu.pop();Ut=e===void 0?!0:e}function ou(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let n=_e;_e=void 0;try{t()}finally{_e=n}}}var xr=0,sl=class{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},Ro=class{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!_e||!Ut||_e===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==_e)n=this.activeLink=new sl(_e,this),_e.deps?(n.prevDep=_e.depsTail,_e.depsTail.nextDep=n,_e.depsTail=n):_e.deps=_e.depsTail=n,mu(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){let o=n.nextDep;o.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=o),n.prevDep=_e.depsTail,n.nextDep=void 0,_e.depsTail.nextDep=n,_e.depsTail=n,_e.deps===n&&(_e.deps=o)}return n}trigger(t){this.version++,xr++,this.notify(t)}notify(t){ml();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{gl()}}};function mu(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let o=t.deps;o;o=o.nextDep)mu(o)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}var ji=new WeakMap,Qn=Symbol(""),al=Symbol(""),Tr=Symbol("");function je(e,t,n){if(Ut&&_e){let o=ji.get(e);o||ji.set(e,o=new Map);let r=o.get(n);r||(o.set(n,r=new Ro),r.map=o,r.key=n),r.track()}}function qt(e,t,n,o,r,i){let s=ji.get(e);if(!s){xr++;return}let a=l=>{l&&l.trigger()};if(ml(),t==="clear")s.forEach(a);else{let l=H(e),c=l&&Er(n);if(l&&n==="length"){let u=Number(o);s.forEach((f,d)=>{(d==="length"||d===Tr||!De(d)&&d>=u)&&a(f)})}else switch((n!==void 0||s.has(void 0))&&a(s.get(n)),c&&a(s.get(Tr)),t){case"add":l?c&&a(s.get("length")):(a(s.get(Qn)),an(e)&&a(s.get(al)));break;case"delete":l||(a(s.get(Qn)),an(e)&&a(s.get(al)));break;case"set":an(e)&&a(s.get(Qn));break}}gl()}function bg(e,t){let n=ji.get(e);return n&&n.get(t)}function ko(e){let t=Q(e);return t===e||(je(t,"iterate",Tr),Ue(e))?t:tt(e)?Et(e)?t.map(n=>un(_t(n))):t.map(un):t.map(_t)}function Or(e){return je(e=Q(e),"iterate",Tr),e}function Gt(e,t){return tt(e)?un(Et(e)?_t(t):t):_t(t)}var Ng={__proto__:null,[Symbol.iterator](){return ol(this,Symbol.iterator,e=>Gt(this,e))},concat(...e){return ko(this).concat(...e.map(t=>H(t)?ko(t):t))},entries(){return ol(this,"entries",e=>(e[1]=Gt(this,e[1]),e))},every(e,t){return cn(this,"every",e,t,void 0,arguments)},filter(e,t){return cn(this,"filter",e,t,n=>n.map(o=>Gt(this,o)),arguments)},find(e,t){return cn(this,"find",e,t,n=>Gt(this,n),arguments)},findIndex(e,t){return cn(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return cn(this,"findLast",e,t,n=>Gt(this,n),arguments)},findLastIndex(e,t){return cn(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return cn(this,"forEach",e,t,void 0,arguments)},includes(...e){return rl(this,"includes",e)},indexOf(...e){return rl(this,"indexOf",e)},join(e){return ko(this).join(e)},lastIndexOf(...e){return rl(this,"lastIndexOf",e)},map(e,t){return cn(this,"map",e,t,void 0,arguments)},pop(){return br(this,"pop")},push(...e){return br(this,"push",e)},reduce(e,...t){return iu(this,"reduce",e,t)},reduceRight(e,...t){return iu(this,"reduceRight",e,t)},shift(){return br(this,"shift")},some(e,t){return cn(this,"some",e,t,void 0,arguments)},splice(...e){return br(this,"splice",e)},toReversed(){return ko(this).toReversed()},toSorted(e){return ko(this).toSorted(e)},toSpliced(...e){return ko(this).toSpliced(...e)},unshift(...e){return br(this,"unshift",e)},values(){return ol(this,"values",e=>Gt(this,e))}};function ol(e,t,n){let o=Or(e),r=o[t],i=r.call(o);if(o!==e&&!Ue(e)){if(i[Symbol.toStringTag]==="Array Iterator"){let s=Object.create(Object.getPrototypeOf(i));return s.next=()=>ru(i.next(),n),r!==gu[t]&&Object.defineProperties(s,{return:{get(){let a=i.return;return typeof a=="function"?a.bind(i):a}},throw:{get(){let a=i.throw;return typeof a=="function"?a.bind(i):a}}}),s}i._next=i.next,i.next=()=>ru(i._next(),n)}return i}function ru(e,t){return e.done||(e.value=t(e.value)),e}var gu=Array.prototype;function cn(e,t,n,o,r,i){let s=Or(e),a=s!==e&&!Ue(e),l=s[t];if(l!==gu[t]){let f=l.apply(e,i);return a?_t(f):f}let c=n;s!==e&&(a?c=function(f,d){return n.call(this,Gt(e,f),d,e)}:n.length>2&&(c=function(f,d){return n.call(this,f,d,e)}));let u=l.call(s,c,o);return a&&r?r(u):u}function iu(e,t,n,o){let r=Or(e),i=r!==e&&!Ue(e),s=n,a=!1;r!==e&&(i?(a=o.length===0,s=function(c,u,f){return a&&(a=!1,c=Gt(e,c)),n.call(this,c,Gt(e,u),f,e)}):n.length>3&&(s=function(c,u,f){return n.call(this,c,u,f,e)}));let l=r[t](s,...o);return a?Gt(e,l):l}function rl(e,t,n){let o=Q(e);je(o,"iterate",Tr);let r=o[t](...n);return(r===-1||r===!1)&&eo(n[0])?(n[0]=Q(n[0]),o[t](...n)):r}function br(e,t,n=[]){It(),ml();let o=Q(e)[t].apply(e,n);return gl(),kt(),o}var Sg=He("__proto__,__v_isRef,__isVue"),vu=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(De));function xg(e){De(e)||(e=String(e));let t=Q(this);return je(t,"has",e),t.hasOwnProperty(e)}var Wi=class{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,o){if(n==="__v_skip")return t.__v_skip;let r=this._isReadonly,i=this._isShallow;if(n==="__v_isReactive")return!r;if(n==="__v_isReadonly")return r;if(n==="__v_isShallow")return i;if(n==="__v_raw")return o===(r?i?bu:yu:i?_u:Eu).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(o)?t:void 0;let s=H(t);if(!r){let l;if(s&&(l=Ng[n]))return l;if(n==="hasOwnProperty")return xg}let a=Reflect.get(t,n,xe(t)?t:o);if((De(n)?vu.has(n):Sg(n))||(r||je(t,"get",n),i))return a;if(xe(a)){let l=s&&Er(n)?a:a.value;return r&&se(l)?wr(l):l}return se(a)?r?wr(a):Bt(a):a}},Ki=class extends Wi{constructor(t=!1){super(!1,t)}set(t,n,o,r){let i=t[n],s=H(t)&&Er(n);if(!this._isShallow){let c=tt(i);if(!Ue(o)&&!tt(o)&&(i=Q(i),o=Q(o)),!s&&xe(i)&&!xe(o))return c||(i.value=o),!0}let a=s?Number(n)<t.length:le(t,n),l=Reflect.set(t,n,o,xe(t)?t:r);return t===Q(r)&&l&&(a?ke(o,i)&&qt(t,"set",n,o,i):qt(t,"add",n,o)),l}deleteProperty(t,n){let o=le(t,n),r=t[n],i=Reflect.deleteProperty(t,n);return i&&o&&qt(t,"delete",n,void 0,r),i}has(t,n){let o=Reflect.has(t,n);return(!De(n)||!vu.has(n))&&je(t,"has",n),o}ownKeys(t){return je(t,"iterate",H(t)?"length":Qn),Reflect.ownKeys(t)}},Xi=class extends Wi{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}},Tg=new Ki,wg=new Xi,Og=new Ki(!0),Cg=new Xi(!0),ll=e=>e,Ui=e=>Reflect.getPrototypeOf(e);function Ag(e,t,n){return function(...o){let r=this.__v_raw,i=Q(r),s=an(i),a=e==="entries"||e===Symbol.iterator&&s,l=e==="keys"&&s,c=r[e](...o),u=n?ll:t?un:_t;return!t&&je(i,"iterate",l?al:Qn),J(Object.create(c),{next(){let{value:f,done:d}=c.next();return d?{value:f,done:d}:{value:a?[u(f[0]),u(f[1])]:u(f),done:d}}})}}function Bi(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function Dg(e,t){let n={get(r){let i=this.__v_raw,s=Q(i),a=Q(r);e||(ke(r,a)&&je(s,"get",r),je(s,"get",a));let{has:l}=Ui(s),c=t?ll:e?un:_t;if(l.call(s,r))return c(i.get(r));if(l.call(s,a))return c(i.get(a));i!==s&&i.get(r)},get size(){let r=this.__v_raw;return!e&&je(Q(r),"iterate",Qn),r.size},has(r){let i=this.__v_raw,s=Q(i),a=Q(r);return e||(ke(r,a)&&je(s,"has",r),je(s,"has",a)),r===a?i.has(r):i.has(r)||i.has(a)},forEach(r,i){let s=this,a=s.__v_raw,l=Q(a),c=t?ll:e?un:_t;return!e&&je(l,"iterate",Qn),a.forEach((u,f)=>r.call(i,c(u),c(f),s))}};return J(n,e?{add:Bi("add"),set:Bi("set"),delete:Bi("delete"),clear:Bi("clear")}:{add(r){let i=Q(this),s=Ui(i),a=Q(r),l=!t&&!Ue(r)&&!tt(r)?a:r;return s.has.call(i,l)||ke(r,l)&&s.has.call(i,r)||ke(a,l)&&s.has.call(i,a)||(i.add(l),qt(i,"add",l,l)),this},set(r,i){!t&&!Ue(i)&&!tt(i)&&(i=Q(i));let s=Q(this),{has:a,get:l}=Ui(s),c=a.call(s,r);c||(r=Q(r),c=a.call(s,r));let u=l.call(s,r);return s.set(r,i),c?ke(i,u)&&qt(s,"set",r,i,u):qt(s,"add",r,i),this},delete(r){let i=Q(this),{has:s,get:a}=Ui(i),l=s.call(i,r);l||(r=Q(r),l=s.call(i,r));let c=a?a.call(i,r):void 0,u=i.delete(r);return l&&qt(i,"delete",r,void 0,c),u},clear(){let r=Q(this),i=r.size!==0,s=void 0,a=r.clear();return i&&qt(r,"clear",void 0,void 0,s),a}}),["keys","values","entries",Symbol.iterator].forEach(r=>{n[r]=Ag(r,e,t)}),n}function Gi(e,t){let n=Dg(e,t);return(o,r,i)=>r==="__v_isReactive"?!e:r==="__v_isReadonly"?e:r==="__v_isShallow"?t:r==="__v_raw"?o:Reflect.get(le(n,r)&&r in o?n:o,r,i)}var Ig={get:Gi(!1,!1)},kg={get:Gi(!1,!0)},Rg={get:Gi(!0,!1)},Vg={get:Gi(!0,!0)};var Eu=new WeakMap,_u=new WeakMap,yu=new WeakMap,bu=new WeakMap;function Pg(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Bt(e){return tt(e)?e:Ji(e,!1,Tg,Ig,Eu)}function qi(e){return Ji(e,!1,Og,kg,_u)}function wr(e){return Ji(e,!0,wg,Rg,yu)}function Nu(e){return Ji(e,!0,Cg,Vg,bu)}function Ji(e,t,n,o,r){if(!se(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;let i=r.get(e);if(i)return i;let s=Pg(Ga(e));if(s===0)return e;let a=new Proxy(e,s===2?o:n);return r.set(e,a),a}function Et(e){return tt(e)?Et(e.__v_raw):!!(e&&e.__v_isReactive)}function tt(e){return!!(e&&e.__v_isReadonly)}function Ue(e){return!!(e&&e.__v_isShallow)}function eo(e){return e?!!e.__v_raw:!1}function Q(e){let t=e&&e.__v_raw;return t?Q(t):e}function Yi(e){return!le(e,"__v_skip")&&Object.isExtensible(e)&&$i(e,"__v_skip",!0),e}var _t=e=>se(e)?Bt(e):e,un=e=>se(e)?wr(e):e;function xe(e){return e?e.__v_isRef===!0:!1}function yt(e){return Su(e,!1)}function Qi(e){return Su(e,!0)}function Su(e,t){return xe(e)?e:new cl(e,t)}var cl=class{constructor(t,n){this.dep=new Ro,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:Q(t),this._value=n?t:_t(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){let n=this._rawValue,o=this.__v_isShallow||Ue(t)||tt(t);t=o?t:Q(t),ke(t,n)&&(this._rawValue=t,this._value=o?t:_t(t),this.dep.trigger())}};function xu(e){e.dep&&e.dep.trigger()}function to(e){return xe(e)?e.value:e}function Tu(e){return ee(e)?e():to(e)}var Mg={get:(e,t,n)=>t==="__v_raw"?e:to(Reflect.get(e,t,n)),set:(e,t,n,o)=>{let r=e[t];return xe(r)&&!xe(n)?(r.value=n,!0):Reflect.set(e,t,n,o)}};function Cr(e){return Et(e)?e:new Proxy(e,Mg)}var fl=class{constructor(t){this.__v_isRef=!0,this._value=void 0;let n=this.dep=new Ro,{get:o,set:r}=t(n.track.bind(n),n.trigger.bind(n));this._get=o,this._set=r}get value(){return this._value=this._get()}set value(t){this._set(t)}};function Zi(e){return new fl(e)}function wu(e){let t=H(e)?new Array(e.length):{};for(let n in e)t[n]=Cu(e,n);return t}var ul=class{constructor(t,n,o){this._object=t,this._defaultValue=o,this.__v_isRef=!0,this._value=void 0,this._key=De(n)?n:String(n),this._raw=Q(t);let r=!0,i=t;if(!H(t)||De(this._key)||!Er(this._key))do r=!eo(i)||Ue(i);while(r&&(i=i.__v_raw));this._shallow=r}get value(){let t=this._object[this._key];return this._shallow&&(t=to(t)),this._value=t===void 0?this._defaultValue:t}set value(t){if(this._shallow&&xe(this._raw[this._key])){let n=this._object[this._key];if(xe(n)){n.value=t;return}}this._object[this._key]=t}get dep(){return bg(this._raw,this._key)}},pl=class{constructor(t){this._getter=t,this.__v_isRef=!0,this.__v_isReadonly=!0,this._value=void 0}get value(){return this._value=this._getter()}};function Ou(e,t,n){return xe(e)?e:ee(e)?new pl(e):se(e)&&arguments.length>1?Cu(e,t,n):yt(e)}function Cu(e,t,n){return new ul(e,t,n)}var dl=class{constructor(t,n,o){this.fn=t,this.setter=n,this._value=void 0,this.dep=new Ro(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=xr-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=o}notify(){if(this.flags|=16,!(this.flags&8)&&_e!==this)return lu(this,!0),!0}get value(){let t=this.dep.track();return uu(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}};function Au(e,t,n=!1){let o,r;return ee(e)?o=e:(o=e.get,r=e.set),new dl(o,r,n)}var Du={GET:"get",HAS:"has",ITERATE:"iterate"},Iu={SET:"set",ADD:"add",DELETE:"delete",CLEAR:"clear"};var Hi={},zi=new WeakMap,kn;function ku(){return kn}function El(e,t=!1,n=kn){if(n){let o=zi.get(n);o||zi.set(n,o=[]),o.push(e)}}function Ru(e,t,n=te){let{immediate:o,deep:r,once:i,scheduler:s,augmentJob:a,call:l}=n,c=g=>{(n.onWarn||_g)("Invalid watch source: ",g,"A watch source can only be a getter/effect function, a ref, a reactive object, or an array of these types.")},u=g=>r?g:Ue(g)||r===!1||r===0?Jt(g,1):Jt(g),f,d,p,E,m=!1,S=!1;if(xe(e)?(d=()=>e.value,m=Ue(e)):Et(e)?(d=()=>u(e),m=!0):H(e)?(S=!0,m=e.some(g=>Et(g)||Ue(g)),d=()=>e.map(g=>{if(xe(g))return g.value;if(Et(g))return u(g);if(ee(g))return l?l(g,2):g()})):ee(e)?t?d=l?()=>l(e,2):e:d=()=>{if(p){It();try{p()}finally{kt()}}let g=kn;kn=f;try{return l?l(e,3,[E]):e(E)}finally{kn=g}}:d=Ie,t&&r){let g=d,D=r===!0?1/0:r;d=()=>Jt(g(),D)}let T=hl(),b=()=>{f.stop(),T&&T.active&&vr(T.effects,f)};if(i&&t){let g=t;t=(...D)=>{try{return g(...D)}finally{b()}}}let v=S?new Array(e.length).fill(Hi):Hi,y=g=>{if(!(!(f.flags&1)||!f.dirty&&!g))if(t){let D=f.run();if(g||r||m||(S?D.some((I,x)=>ke(I,v[x])):ke(D,v))){let I=kn;It();try{p&&p(),kn=f;let x=[D,v===Hi?void 0:S&&v[0]===Hi?[]:v,E];v=D,l?l(t,3,x):t(...x)}finally{kn=I,kt()}}}else f.run()};return a&&a(y),f=new fn(d),f.scheduler=s?()=>s(y,!1):y,E=g=>El(g,!1,f),p=f.onStop=()=>{let g=zi.get(f);if(g){if(l)l(g,4);else for(let D of g)D();zi.delete(f)}},t?o?y(!0):v=f.run():s?s(y.bind(null,!0),!0):f.run(),b.pause=f.pause.bind(f),b.resume=f.resume.bind(f),b.stop=b,b}function Jt(e,t=1/0,n){if(t<=0||!se(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,xe(e))Jt(e.value,t,n);else if(H(e))for(let o=0;o<e.length;o++)Jt(e[o],t,n);else if(At(e)||an(e))e.forEach(o=>{Jt(o,t,n)});else if(Do(e)){for(let o in e)Jt(e[o],t,n);for(let o of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,o)&&Jt(e[o],t,n)}return e}var ro=[];function Lg(e){ro.push(e)}function $g(){ro.pop()}var _l=!1;function Vu(e,...t){if(_l)return;_l=!0,It();let n=ro.length?ro[ro.length-1].component:null,o=n&&n.appContext.config.warnHandler,r=Fg();if(o)co(o,n,11,[e+t.map(i=>{var s,a;return(a=(s=i.toString)==null?void 0:s.call(i))!=null?a:JSON.stringify(i)}).join(""),n&&n.proxy,r.map(({vnode:i})=>`at <${Lp(n,i.type)}>`).join(`
`),r]);else{let i=[`[Vue warn]: ${e}`,...t];r.length&&i.push(`
`,...Ug(r)),console.warn(...i)}kt(),_l=!1}function Fg(){let e=ro[ro.length-1];if(!e)return[];let t=[];for(;e;){let n=t[0];n&&n.vnode===e?n.recurseCount++:t.push({vnode:e,recurseCount:0});let o=e.component&&e.component.parent;e=o&&o.vnode}return t}function Ug(e){let t=[];return e.forEach((n,o)=>{t.push(...o===0?[]:[`
`],...Bg(n))}),t}function Bg({vnode:e,recurseCount:t}){let n=t>0?`... (${t} recursive calls)`:"",o=e.component?e.component.parent==null:!1,r=` at <${Lp(e.component,e.type,o)}`,i=">"+n;return e.props?[r,...Hg(e.props),i]:[r+i]}function Hg(e){let t=[],n=Object.keys(e);return n.slice(0,3).forEach(o=>{t.push(...Xu(o,e[o]))}),n.length>3&&t.push(" ..."),t}function Xu(e,t,n){return z(t)?(t=JSON.stringify(t),n?t:[`${e}=${t}`]):typeof t=="number"||typeof t=="boolean"||t==null?n?t:[`${e}=${t}`]:xe(t)?(t=Xu(e,Q(t.value),!0),n?t:[`${e}=Ref<`,t,">"]):ee(t)?[`${e}=fn${t.name?`<${t.name}>`:""}`]:(t=Q(t),n?t:[`${e}=`,t])}function jg(e,t){}var Wg={SETUP_FUNCTION:0,0:"SETUP_FUNCTION",RENDER_FUNCTION:1,1:"RENDER_FUNCTION",NATIVE_EVENT_HANDLER:5,5:"NATIVE_EVENT_HANDLER",COMPONENT_EVENT_HANDLER:6,6:"COMPONENT_EVENT_HANDLER",VNODE_HOOK:7,7:"VNODE_HOOK",DIRECTIVE_HOOK:8,8:"DIRECTIVE_HOOK",TRANSITION_HOOK:9,9:"TRANSITION_HOOK",APP_ERROR_HANDLER:10,10:"APP_ERROR_HANDLER",APP_WARN_HANDLER:11,11:"APP_WARN_HANDLER",FUNCTION_REF:12,12:"FUNCTION_REF",ASYNC_COMPONENT_LOADER:13,13:"ASYNC_COMPONENT_LOADER",SCHEDULER:14,14:"SCHEDULER",COMPONENT_UPDATE:15,15:"COMPONENT_UPDATE",APP_UNMOUNT_CLEANUP:16,16:"APP_UNMOUNT_CLEANUP"},Kg={sp:"serverPrefetch hook",bc:"beforeCreate hook",c:"created hook",bm:"beforeMount hook",m:"mounted hook",bu:"beforeUpdate hook",u:"updated",bum:"beforeUnmount hook",um:"unmounted hook",a:"activated hook",da:"deactivated hook",ec:"errorCaptured hook",rtc:"renderTracked hook",rtg:"renderTriggered hook",0:"setup function",1:"render function",2:"watcher getter",3:"watcher callback",4:"watcher cleanup function",5:"native event handler",6:"component event handler",7:"vnode hook",8:"directive hook",9:"transition hook",10:"app errorHandler",11:"app warnHandler",12:"ref function",13:"async component loader",14:"scheduler flush",15:"component update",16:"app unmount cleanup function"};function co(e,t,n,o){try{return o?e(...o):e()}catch(r){fo(r,t,n)}}function Nt(e,t,n,o){if(ee(e)){let r=co(e,t,n,o);return r&&Mi(r)&&r.catch(i=>{fo(i,t,n,void 0,!0)}),r}if(H(e)){let r=[];for(let i=0;i<e.length;i++)r.push(Nt(e[i],t,n,o));return r}}function fo(e,t,n,o=!0,r=!1){let i=t?t.vnode:null,{errorHandler:s,throwUnhandledErrorInProduction:a}=t&&t.appContext.config||te;if(t){let l=t.parent,c=t.proxy,u=`https://vuejs.org/error-reference/#runtime-${n}`;for(;l;){let f=l.ec;if(f&&!l.isUnmounted&&(!r||l.scope.active)){for(let d=0;d<f.length;d++)if(f[d](e,c,u)===!1)return}l=l.parent}if(s){It(),co(s,null,10,[e,c,u]),kt();return}}Xg(e,n,i,o,a)}function Xg(e,t,n,o=!0,r=!1){if(r)throw e;console.error(e)}var nt=[],Ht=-1,Qt=[],Vn=null,Mo=0,zu=Promise.resolve(),cs=null;function Br(e){let t=cs||zu;return e?t.then(this?e.bind(this):e):t}function zg(e){let t=Ht+1,n=nt.length;for(;t<n;){let o=t+n>>>1,r=nt[o],i=Rr(r);i<e||i===e&&r.flags&2?t=o+1:n=o}return t}function Ns(e){if(!(e.flags&1)){let t=Rr(e),n=nt[nt.length-1];!n||!(e.flags&2)&&t>=Rr(n)?nt.push(e):nt.splice(zg(t),0,e),e.flags|=1,Gu()}}function Gu(){cs||(cs=zu.then(Ju))}function Zt(e){if(!H(e))Vn&&e.id===-1?Vn.splice(Mo+1,0,e):e.flags&1||(Qt.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)Qt.push(e[t]);Gu()}function qu(e,t,n,o=Ht+1){for(;o<nt.length;o++){let r=nt[o];if(r&&r.flags&2){if(e&&r.id!==e.uid||t!==void 0&&!(r.id>=t))continue;nt.splice(o,1),o=e?o-1:Ht,r.flags&4&&(r.flags&=-2),r(),r.flags&4||(r.flags&=-2)}}}function fs(e,t,n=0){if(Qt.length){let o=Qt,r=0;if(t){o=[];for(let s=0;s<Qt.length;s++){let a=Qt[s];(a.i!==void 0?!a.i||a.i.uid<n:t.has(a))?Qt[r++]=a:o.push(a)}}let i=[...new Set(o)].sort((s,a)=>Rr(s)-Rr(a));if(Qt.length=r,Vn){for(let s=0;s<i.length;s++)Vn.push(i[s]);return}for(Vn=i,Mo=0;Mo<Vn.length;Mo++){let s=Vn[Mo];s.flags&4&&(s.flags&=-2),s.flags&8||s(),s.flags&=-2}Vn=null,Mo=0}}var yl=!1;function Gg(e,t){if(yl){e();return}let n=t===void 0?void 0:new Set(Qt);e(),yl=!0;try{qu(void 0,t),fs(void 0,n,t)}finally{yl=!1}}var Rr=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Ju(e){let t=Ie;try{for(Ht=0;Ht<nt.length;Ht++){let n=nt[Ht];n&&!(n.flags&8)&&(n.flags&4&&(n.flags&=-2),co(n,n.i,n.i?15:14),n.flags&4||(n.flags&=-2))}}finally{for(;Ht<nt.length;Ht++){let n=nt[Ht];n&&(n.flags&=-2)}Ht=-1,nt.length=0,fs(e),cs=null,(nt.length||Qt.length)&&Ju(e)}}var qg=!1;var Lo,es=[],Pu=!1;function Yu(e,t){var n,o;Lo=e,Lo?(Lo.enabled=!0,es.forEach(({event:r,args:i})=>Lo.emit(r,...i)),es=[]):typeof window<"u"&&window.HTMLElement&&!((o=(n=window.navigator)==null?void 0:n.userAgent)!=null&&o.includes("jsdom"))?((t.__VUE_DEVTOOLS_HOOK_REPLAY__=t.__VUE_DEVTOOLS_HOOK_REPLAY__||[]).push(i=>{Yu(i,t)}),setTimeout(()=>{Lo||(t.__VUE_DEVTOOLS_HOOK_REPLAY__=null,Pu=!0,es=[])},3e3)):(Pu=!0,es=[])}var Ke=null,Ss=null;function Vr(e){let t=Ke;return Ke=e,Ss=e&&e.type.__scopeId||null,t}function Jg(e){Ss=e}function Yg(){Ss=null}var Qg=e=>Pl;function Pl(e,t=Ke,n){if(!t||e._n)return e;let o=(...r)=>{o._d&&Fr(-1);let i=Vr(t),s=mn.length,a;try{a=e(...r)}finally{for(let l=mn.length;l>s;l--)Is();Vr(i),o._d&&Fr(1)}return a};return o._n=!0,o._c=!0,o._d=!0,o}function Zg(e,t){if(Ke===null)return e;let n=Xr(Ke),o=e.dirs||(e.dirs=[]);for(let r=0;r<t.length;r++){let[i,s,a,l=te]=t[r];i&&(ee(i)&&(i={mounted:i,updated:i}),i.deep&&Jt(s),o.push({dir:i,instance:n,value:s,oldValue:void 0,arg:a,modifiers:l}))}return e}function Yt(e,t,n,o){let r=e;if(o==="beforeMount")e._mount=e;else if(o==="beforeUpdate"){let a=t&&t._mount;a&&(a._latest=e,e._mount=a)}else if(o==="mounted"){let a=e._latest;e._mount=e._latest=void 0,a&&(r=a,a._mount=void 0)}let i=r.dirs,s=t&&t.dirs;for(let a=0;a<i.length;a++){let l=i[a];s?l.oldValue=s[a].value:o==="mounted"&&l.oldValue!==void 0&&(l=J({},l,{oldValue:void 0}));let c=l.dir[o];c&&(It(),Nt(c,n,8,[e.el,l,r,t]),kt())}}function ev(e,t){if(We){let n=We.provides,o=We.parent&&We.parent.provides;o===n&&(n=We.provides=Object.create(o)),n[e]=t}}function Qu(e,t,n=!1){let o=qe();if(o||io){let r=io?io._context.provides:o?o.parent==null||o.ce?o.vnode.appContext&&o.vnode.appContext.provides:o.parent.provides:void 0;if(r&&e in r)return r[e];if(arguments.length>1)return n&&ee(t)?t.call(o&&o.proxy):t}}function tv(){return!!(qe()||io)}var Zu=Symbol.for("v-scx"),ep=()=>{{let e=Qu(Zu);return e}};function nv(e,t){return xs(e,null,t)}function ov(e,t){return xs(e,null,{flush:"post"})}function tp(e,t){return xs(e,null,{flush:"sync"})}function Ho(e,t,n){return xs(e,t,n)}function xs(e,t,n=te){let{immediate:o,deep:r,flush:i,once:s}=n,a=J({},n),l=t&&o||!t&&i!=="post",c;if(lo){if(i==="sync"){let p=ep();c=p.__watcherHandles||(p.__watcherHandles=[])}else if(!l){let p=()=>{};return p.stop=Ie,p.resume=Ie,p.pause=Ie,p}}let u=We;a.call=(p,E,m)=>Nt(p,u,E,m);let f=!1;i==="post"?a.scheduler=p=>{p.i=u,Oe(p,u&&u.suspense)}:i!=="sync"&&(f=!0,a.scheduler=(p,E)=>{E?p():Ns(p)}),a.augmentJob=p=>{t&&(p.flags|=4),f&&(p.flags|=2,u&&(p.id=u.uid,p.i=u))};let d=Ru(e,t,a);return lo&&(c?c.push(d):l&&d()),d}var Rn=new WeakMap,np=Symbol("_vte"),Ts=e=>e.__isTeleport,oo=e=>e&&(e.disabled||e.disabled===""),rv=e=>e&&(e.defer||e.defer===""),Mu=e=>typeof SVGElement<"u"&&e instanceof SVGElement,Lu=e=>typeof MathMLElement=="function"&&e instanceof MathMLElement,xl=(e,t)=>{let n=e&&e.to;return z(n)?t?t(n):null:n},iv={name:"Teleport",__isTeleport:!0,process(e,t,n,o,r,i,s,a,l,c){let{mc:u,pc:f,pbc:d,o:{insert:p,querySelector:E,createText:m,createComment:S,parentNode:T}}=c,b=oo(t.props),{dynamicChildren:v}=t,y=(I,x,N)=>{I.shapeFlag&16&&u(I.children,x,N,r,i,s,a,l)},g=(I=t)=>{let x=oo(I.props),N=I.target=xl(I.props,E),C=Tl(N,I,m,p);N&&(s!=="svg"&&Mu(N)?s="svg":s!=="mathml"&&Lu(N)&&(s="mathml"),r&&r.isCE&&(r.ce._teleportTargets||(r.ce._teleportTargets=new Set)).add(N),x||(y(I,N,C),Dr(I,!1)))},D=I=>{let x=()=>{if(Rn.get(I)===x){if(Rn.delete(I),oo(I.props)){let N=T(I.el)||n;y(I,N,I.anchor),Dr(I,!0)}g(I)}};Rn.set(I,x),Oe(x,i)};if(e==null){let I=t.el=m(""),x=t.anchor=m("");if(p(I,n,o),p(x,n,o),rv(t.props)||i&&i.pendingBranch){D(t);return}b&&(y(t,n,x),Dr(t,!0)),g()}else{t.el=e.el;let I=t.anchor=e.anchor,x=Rn.get(e);if(x){x.flags|=8,Rn.delete(e),D(t);return}t.targetStart=e.targetStart;let N=t.target=e.target,C=t.targetAnchor=e.targetAnchor,P=oo(e.props),w=P?n:N,L=P?I:C;if(s==="svg"||Mu(N)?s="svg":(s==="mathml"||Lu(N))&&(s="mathml"),v?(d(e.dynamicChildren,v,w,r,i,s,a),Gl(e,t,!0)):l||f(e,t,w,L,r,i,s,a,!1),b)P?t.props&&e.props&&t.props.to!==e.props.to&&(t.props.to=e.props.to):ts(t,n,I,c,1);else if((t.props&&t.props.to)!==(e.props&&e.props.to)){let M=xl(t.props,E);M&&(t.target=M,ts(t,M,null,c,0))}else P&&ts(t,N,C,c,1);Dr(t,b)}},remove(e,t,n,{um:o,o:{remove:r}},i){let{shapeFlag:s,children:a,anchor:l,targetStart:c,targetAnchor:u,target:f,props:d}=e,p=oo(d),E=i||!p,m=Rn.get(e);if(m&&(m.flags|=8,Rn.delete(e)),f&&(r(c),r(u)),i&&r(l),!m&&(p||f)&&s&16)for(let S=0;S<a.length;S++){let T=a[S];o(T,t,n,E,!!T.dynamicChildren)}},move:ts,hydrate:sv};function ts(e,t,n,{o:{insert:o},m:r},i=2){i===0&&(e.targetStart&&o(e.targetStart,t,n),o(e.targetAnchor,t,n),n=e.targetAnchor);let{el:s,anchor:a,shapeFlag:l,children:c,props:u}=e,f=i===2;if(f&&o(s,t,n),!Rn.has(e)&&(!f||oo(u))&&l&16)for(let d=0;d<c.length;d++)r(c[d],t,n,2);f&&o(a,t,n)}function sv(e,t,n,o,r,i,{o:{nextSibling:s,parentNode:a,querySelector:l,insert:c,createText:u}},f){function d(S,T){let b=T;for(;b;){if(b&&b.nodeType===8){if(b.data==="teleport start anchor")t.targetStart=b;else if(b.data==="teleport anchor"){t.targetAnchor=b,S._lpa=t.targetAnchor&&s(t.targetAnchor);break}}b=s(b)}}function p(S,T){T.anchor=f(s(S),T,a(S),n,o,r,i)}let E=t.target=xl(t.props,l),m=oo(t.props);if(E){let S=E._lpa||E.firstChild;t.shapeFlag&16&&(m?(d(E,S),p(e,t),t.targetAnchor||Tl(E,t,u,c,a(e)===E?e:null)):(t.anchor=s(e),d(E,S),t.targetAnchor||Tl(E,t,u,c),f(S&&s(S),t,E,n,o,r,i))),Dr(t,m)}else m&&t.shapeFlag&16&&(p(e,t),t.targetStart=e,t.targetAnchor=s(e));return t.anchor&&s(t.anchor)}var av=iv;function Dr(e,t){let n=e.ctx;n&&n.ut&&(t?n.ut(e.el,e.anchor):n.ut(e.targetStart,e.targetAnchor))}function Tl(e,t,n,o,r=null){let i=t.targetStart=n(""),s=t.targetAnchor=n("");return i[np]=s,e&&(o(i,e,r),o(s,e,r)),s}var bt=Symbol("_leaveCb"),Ar=Symbol("_enterCb");function ws(){let e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Wr(()=>{e.isMounted=!0}),Fl(()=>{e.isUnmounting=!0}),e}var Rt=[Function,Array],Os={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:Rt,onEnter:Rt,onAfterEnter:Rt,onEnterCancelled:Rt,onBeforeLeave:Rt,onLeave:Rt,onAfterLeave:Rt,onLeaveCancelled:Rt,onBeforeAppear:Rt,onAppear:Rt,onAfterAppear:Rt,onAppearCancelled:Rt},lv={name:"BaseTransition",props:Os,setup(e,{slots:t}){let n=qe(),o=ws();return()=>{let r=t.default&&Hr(t.default(),!0),i=r&&r.length?op(r):n.subTree?Op():void 0;if(!i)return;let s=Q(e),{mode:a}=s;if(o.isLeaving)return bl(i);let l=us(i);if(!l)return bl(i);let c=so(l,s,o,n);l.type!==Te&&Pt(l,c);let u=n.subTree&&us(n.subTree);if(u&&u.type!==Te&&!Vt(u,l)&&Pr(n.subTree)){let f=so(u,s,o,n);if(Pt(u,f),a==="out-in"&&l.type!==Te)return o.isLeaving=!0,f.afterLeave=()=>{if(o.isLeaving=!1,!(n.job.flags&8))if(n.effect.flags&2){let d=()=>{n.job.flags&8||n.update()};d.i=n,Ns(d)}else n.update();delete f.afterLeave,u=void 0},bl(i);a==="in-out"&&l.type!==Te?f.delayLeave=(d,p,E)=>{let m=rp(o,u);m[String(u.key)]=u,d[bt]=()=>{p(),d[bt]=void 0,delete c.delayedLeave,u=void 0},c.delayedLeave=()=>{E(),delete c.delayedLeave,u=void 0}}:u=void 0}else u&&(u=void 0);return i}}};function op(e){let t=e[0];if(e.length>1){let n=!1;for(let o of e)if(o.type!==Te){t=o,n=!0;break}}return t}var Ml=lv;function rp(e,t){let{leavingVNodes:n}=e,o=n.get(t.type);return o||(o=Object.create(null),n.set(t.type,o)),o}function so(e,t,n,o){let{appear:r,mode:i,persisted:s=!1,onBeforeEnter:a,onEnter:l,onAfterEnter:c,onEnterCancelled:u,onBeforeLeave:f,onLeave:d,onAfterLeave:p,onLeaveCancelled:E,onBeforeAppear:m,onAppear:S,onAfterAppear:T,onAppearCancelled:b}=t,v=String(e.key),y=rp(n,e),g=(x,N)=>{x&&Nt(x,o,9,N)},D=(x,N)=>{let C=N[1];g(x,N),H(x)?x.every(P=>P.length<=1)&&C():x.length<=1&&C()},I={mode:i,persisted:s,beforeEnter(x){let N=a;if(!n.isMounted)if(r)N=m||a;else return;x[bt]&&x[bt](!0);let C=y[v];if(C&&Vt(e,C)){let P=C.el[bt];if(!P){let w=Pr(C);P=w&&w.el[bt]}P&&P()}g(N,[x])},enter(x){if(!qg&&x[bt]){I.delayedLeave&&I.delayedLeave();return}let N=l,C=c,P=u;if(!n.isMounted)if(r)N=S||l,C=T||c,P=b||u;else return;let w=!1;x[Ar]=M=>{w||(w=!0,M?g(P,[x]):g(C,[x]),I.delayedLeave&&I.delayedLeave(),x[Ar]=void 0)};let L=x[Ar].bind(null,!1);N?D(N,[x,L]):L()},leave(x,N){let C=String(e.key);if(x[Ar]&&x[Ar](!0),n.isUnmounting)return N();g(f,[x]);let P=!1;x[bt]=L=>{P||(P=!0,N(),L?g(E,[x]):g(p,[x]),x[bt]=void 0,y[C]===e&&delete y[C])};let w=x[bt].bind(null,!1);y[C]=e,d?D(d,[x,w]):w()},clone(x){let N=so(x,t,n,o);return N.afterLeave=()=>{I.afterLeave&&I.afterLeave()},N.delayLeave=(C,P,w)=>{I.delayLeave?I.delayLeave(C,P,w):w()},N.delayedLeave=()=>{I.delayedLeave&&I.delayedLeave()},N}};return I}function bl(e){if(jr(e))return e=en(e),e.children=null,e}function us(e){if(!jr(e))return Ts(e.type)&&e.children?op(e.children):e;if(e.component)return e.component.subTree;let{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&ee(n.default))return n.default()}}function Pt(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;let n=e.component.subTree;Pt(Ts(n.type)&&us(n)||n,t)}else if(e.shapeFlag&128){let n=e.suspense;if(n){let o=n.isHydrating?n.pendingBranch:n.activeBranch;o&&Pt(o,t.clone(o))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===Ve&&H(e.children)){let n=jl(e.children,!1);n&&Pt(n,t)}}function Hr(e,t=!1,n){let o=[],r=0;for(let i=0;i<e.length;i++){let s=e[i],a=n==null?s.key:String(n)+String(s.key!=null?s.key:i);s.type===Ve?(s.patchFlag&128&&r++,o=o.concat(Hr(s.children,t,a))):(t||s.type!==Te)&&o.push(a!=null?en(s,{key:a}):s)}if(r>1)for(let i=0;i<o.length;i++)o[i].patchFlag=-2;return o}function Pr(e){if(e.component)return Pr(e.component.subTree);if(e.type===Ve){let t=H(e.children)&&jl(e.children,!1);return t?Pr(t):void 0}if(e.type!==Te)return e}function at(e,t){return ee(e)?J({name:e.name},t,{setup:e}):e}function cv(){let e=qe();return e?(e.appContext.config.idPrefix||"v")+"-"+e.ids[0]+e.ids[1]++:""}function ip(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function fv(e){let t=qe(),n=Qi(null);if(t){let r=t.refs===te?t.refs={}:t.refs;Object.defineProperty(r,e,{enumerable:!0,get:()=>n.value,set:i=>n.value=i})}return n}function $u(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}var ps=new WeakMap;function Fo(e,t,n,o,r=!1){if(H(e)){e.forEach((m,S)=>Fo(m,t&&(H(t)?t[S]:t),n,o,r));return}if(dn(o)&&!r){o.shapeFlag&512&&o.type.__asyncResolved&&o.component.subTree.component&&Fo(e,t,n,o.component.subTree);return}let i=o.shapeFlag&4?Xr(o.component):o.el,s=r?null:i,{i:a,r:l}=e,c=t&&t.r,u=a.refs===te?a.refs={}:a.refs,f=a.setupState,d=Q(f),p=f===te?Dn:m=>$u(u,m)?!1:le(d,m),E=(m,S)=>!(S&&$u(u,S));if(c!=null&&c!==l){if(Fu(t),z(c))u[c]=null,p(c)&&(f[c]=null);else if(xe(c)){let m=t;E(c,m.k)&&(c.value=null),m.k&&(u[m.k]=null)}}if(ee(l))co(l,a,12,[s,u]);else{let m=z(l),S=xe(l);if(m||S){let T=()=>{if(e.f){let b=m?p(l)?f[l]:u[l]:E(l)||!e.k?l.value:u[e.k];if(r)H(b)&&vr(b,i);else if(H(b))b.includes(i)||b.push(i);else if(m)u[l]=[i],p(l)&&(f[l]=u[l]);else{let v=[i];E(l,e.k)&&(l.value=v),e.k&&(u[e.k]=v)}}else m?(u[l]=s,p(l)&&(f[l]=s)):S&&(E(l,e.k)&&(l.value=s),e.k&&(u[e.k]=s))};if(s){let b=()=>{T(),ps.delete(e)};b.id=-1,ps.set(e,b),Oe(b,n)}else Fu(e),T()}}}function Fu(e){let t=ps.get(e);t&&(t.flags|=8,ps.delete(e))}var Uu=!1,Po=()=>{Uu||(console.error("Hydration completed but contains mismatches."),Uu=!0)},uv=e=>e.namespaceURI.includes("svg")&&e.tagName!=="foreignObject",pv=e=>e.namespaceURI.includes("MathML"),ns=e=>{if(e.nodeType===1){if(uv(e))return"svg";if(pv(e))return"mathml"}},$o=e=>e.nodeType===8;function dv(e){let{mt:t,p:n,o:{patchProp:o,createText:r,nextSibling:i,parentNode:s,remove:a,insert:l,createComment:c}}=e,u=(v,y)=>{if(!y.hasChildNodes()){n(null,v,y),fs(),y._vnode=v;return}f(y.firstChild,v,null,null,null),fs(),y._vnode=v},f=(v,y,g,D,I,x=!1)=>{x=x||!!y.dynamicChildren;let N=$o(v)&&v.data==="[",C=()=>m(v,y,g,D,I,N),{type:P,ref:w,shapeFlag:L,patchFlag:M}=y,W=v.nodeType;y.el=v,M===-2&&(x=!1,y.dynamicChildren=null);let j=null;switch(P){case Pn:W!==3?y.children===""?(l(y.el=r(""),s(v),v),j=v):j=C():(v.data!==y.children&&(Po(),v.data=y.children),j=i(v));break;case Te:b(v)?(j=i(v),T(y.el=v.content.firstChild,v,g)):W!==8||N?j=C():j=i(v);break;case hn:if(N&&(v=i(v),W=v.nodeType),W===1||W===3){j=v;let ae=!y.children.length;for(let pe=0;pe<y.staticCount;pe++)ae&&(y.children+=j.nodeType===1?j.outerHTML:j.data),pe===y.staticCount-1&&(y.anchor=j),j=i(j);return N?i(j):j}else C();break;case Ve:N?j=E(v,y,g,D,I,x):j=C();break;default:if(L&1)(W!==1||y.type.toLowerCase()!==v.tagName.toLowerCase())&&!b(v)?j=C():j=d(v,y,g,D,I,x);else if(L&6){y.slotScopeIds=I;let ae=s(v);if(N?j=S(v):$o(v)&&v.data==="teleport start"?j=S(v,v.data,"teleport end"):j=i(v),t(y,ae,null,g,D,ns(ae),x),(dn(y)||y.component.asyncDep)&&!y.component.subTree){let pe;N?(pe=be(hn),pe.anchor=j?j.previousSibling:ae.lastChild):pe=v.nodeType===3?Jl(""):be(v.nodeType===8?Te:"div"),pe.el=v,y.component.subTree=pe}}else L&64?W!==8?j=C():j=y.type.hydrate(v,y,g,D,I,x,e,p):L&128&&(j=y.type.hydrate(v,y,g,D,ns(s(v)),I,x,e,f))}return w!=null&&Fo(w,null,D,y),j},d=(v,y,g,D,I,x)=>{x=x||!!y.dynamicChildren;let{type:N,dynamicProps:C,props:P,patchFlag:w,shapeFlag:L,dirs:M,transition:W}=y,j=N==="input"||N==="option",ae=!!C;if(j||ae||w!==-1){M&&Yt(y,null,g,"created");let pe=!1;if(b(v)){pe=yp(null,W)&&g&&g.vnode.props&&g.vnode.props.appear;let ie=v.content.firstChild;if(pe){let $e=ie.getAttribute("class");$e&&(ie.$cls=$e),W.beforeEnter(ie)}T(ie,v,g),y.el=v=ie}if(L&16&&!(P&&(P.innerHTML||P.textContent))){let ie=p(v.firstChild,y,v,g,D,I,x);for(ie&&!ss(v,1)&&Po();ie;){let $e=ie;ie=ie.nextSibling,a($e)}}else if(L&8){let ie=y.children;ie[0]===`
`&&(v.tagName==="PRE"||v.tagName==="TEXTAREA")&&(ie=ie.slice(1));let{textContent:$e}=v;$e!==ie&&$e!==ie.replace(/\r\n|\r/g,`
`)&&(ss(v,0)||Po(),v.textContent=y.children)}if(P){if(j||ae||!x||w&48){let ie=v.tagName.includes("-"),$e=v.namespaceURI.includes("svg")?"svg":v.namespaceURI.includes("MathML")?"mathml":void 0;for(let ve in P)if(j&&(ve.endsWith("value")||ve==="indeterminate")||zt(ve)&&!Ft(ve)||ve[0]==="."||ie&&!Ft(ve)||C&&C.includes(ve)){if(mv(v,ve,P[ve]))continue;o(v,ve,null,P[ve],$e,g)}}else if(P.onClick)o(v,"onClick",null,P.onClick,void 0,g);else if(w&4&&Et(P.style))for(let ie in P.style)P.style[ie]}let me;(me=P&&P.onVnodeBeforeMount)&&it(me,g,y),M&&Yt(y,null,g,"beforeMount"),((me=P&&P.onVnodeMounted)||M||pe)&&gs(()=>{me&&it(me,g,y),pe&&W.enter(v),M&&Yt(y,null,g,"mounted")},D)}return v.nextSibling},p=(v,y,g,D,I,x,N)=>{N=N||!!y.dynamicChildren;let C=y.children,P=C.length,w=!1;for(let L=0;L<P;L++){let M=N?C[L]:C[L]=st(C[L]),W=M.type===Pn;v?(W&&!N&&L+1<P&&st(C[L+1]).type===Pn&&(l(r(v.data.slice(M.children.length)),g,i(v)),v.data=M.children),v=f(v,M,D,I,x,N)):W&&!M.children?l(M.el=r(""),g):(w||(w=!0,ss(g,1)||Po()),n(null,M,g,null,D,I,ns(g),x))}return v},E=(v,y,g,D,I,x)=>{let{slotScopeIds:N}=y;N&&(I=I?I.concat(N):N);let C=s(v),P=p(i(v),y,C,g,D,I,x);return P&&$o(P)&&P.data==="]"?i(y.anchor=P):(Po(),l(y.anchor=c("]"),C,P),P)},m=(v,y,g,D,I,x)=>{if(vv(v,y)||Po(),y.el=null,x){let P=S(v);for(;;){let w=i(v);if(w&&w!==P)a(w);else break}}let N=i(v),C=s(v);return a(v),n(null,y,C,N,g,D,ns(C),I),g&&g.vnode.el===v&&(g.vnode.el=y.el,Ds(g,y.el)),N},S=(v,y="[",g="]")=>{let D=0;for(;v;)if(v=i(v),v&&$o(v)&&(v.data===y&&D++,v.data===g)){if(D===0)return i(v);D--}return v},T=(v,y,g)=>{let D=y.parentNode;D&&D.replaceChild(v,y);let I=g;for(;I;)I.vnode.el===y&&(I.vnode.el=I.subTree.el=v),I=I.parent},b=v=>v.nodeType===1&&v.tagName==="TEMPLATE";return[u,f]}var hv=new Set(["src","srcset","href","poster"]);function mv(e,t,n){return hv.has(t)?e.getAttribute(t)===(n==null?null:`${n}`):!1}var ds="data-allow-mismatch",gv={0:"text",1:"children",2:"class",3:"style",4:"attribute"};function ss(e,t){if(t===0||t===1)for(;e&&!e.hasAttribute(ds);)e=e.parentElement;return Ll(e&&e.getAttribute(ds),t)}function Ll(e,t){if(e==null)return!1;if(e==="")return!0;{let n=e.split(",");return t===0&&n.includes("children")?!0:n.includes(gv[t])}}function vv(e,t){return ss(e.parentElement,1)||Ev(e)||_v(t)}function Ev(e){return e.nodeType===1&&Ll(e.getAttribute(ds),1)}function _v({props:e}){let t=e&&e[ds];return typeof t=="string"&&Ll(t,1)}var yv=_r().requestIdleCallback||(e=>setTimeout(e,1)),bv=_r().cancelIdleCallback||(e=>clearTimeout(e)),Nv=(e=1e4)=>t=>{let n=yv(t,{timeout:e});return()=>bv(n)};function Sv(e){let{top:t,left:n,bottom:o,right:r}=e.getBoundingClientRect(),{innerHeight:i,innerWidth:s}=window;return(t>0&&t<i||o>0&&o<i)&&(n>0&&n<s||r>0&&r<s)}var xv=e=>(t,n)=>{let o=new IntersectionObserver(i=>{for(let s of i)if(s.isIntersecting){o.disconnect(),t();break}},e),r=i=>{if(Sv(i))return t(),o.disconnect(),!1;if(getComputedStyle(i).display==="contents"){for(let s=0;s<i.children.length;s++)if(r(i.children[s])===!1)return!1}o.observe(i)};return n(i=>{if(i instanceof Element)return r(i)}),()=>o.disconnect()},Tv=e=>t=>{if(e){let n=matchMedia(e);if(n.matches)t();else return n.addEventListener("change",t,{once:!0}),()=>n.removeEventListener("change",t)}},wv=(e=[])=>(t,n)=>{z(e)&&(e=[e]);let o=!1,r=s=>{o||(o=!0,i(),t(),s.target.dispatchEvent(new s.constructor(s.type,s)))},i=()=>{n(s=>{for(let a of e)s.removeEventListener(a,r)})};return n(s=>{for(let a of e)s.addEventListener(a,r,{once:!0})}),i};function Ov(e,t){if($o(e)&&e.data==="["){let n=1,o=e.nextSibling;for(;o;){if(o.nodeType===1){if(t(o)===!1)break}else if($o(o))if(o.data==="]"){if(--n===0)break}else o.data==="["&&n++;o=o.nextSibling}}else t(e)}var dn=e=>!!e.type.__asyncLoader;function Cv(e){ee(e)&&(e={loader:e});let{loader:t,loadingComponent:n,errorComponent:o,delay:r=200,hydrate:i,timeout:s,suspensible:a=!0,onError:l}=e,c=null,u,f=0,d=()=>(f++,c=null,p()),p=()=>{let E;return c||(E=c=t().catch(m=>{if(m=m instanceof Error?m:new Error(String(m)),l)return new Promise((S,T)=>{l(m,()=>S(d()),()=>T(m),f+1)});throw m}).then(m=>E!==c&&c?c:(m&&(m.__esModule||m[Symbol.toStringTag]==="Module")&&(m=m.default),u=m,m)))};return at({name:"AsyncComponentWrapper",__asyncLoader:p,__asyncHydrate(E,m,S){let T=E.isConnected,b=!1;(m.bu||(m.bu=[])).push(()=>b=!0);let v=()=>{b||!E.parentNode||T&&!E.isConnected||S()},y=i?()=>{let g=i(v,D=>Ov(E,D));g&&(m.bum||(m.bum=[])).push(g)}:v;u?y():p().then(()=>!m.isUnmounted&&y())},get __asyncResolved(){return u},setup(){let E=We;if(ip(E),u)return()=>os(u,E);let m=g=>{c=null,fo(g,E,13,!o,!0)};if(a&&E.suspense||lo)return p().then(g=>()=>os(g,E)).catch(g=>(m(g),()=>o?be(o,{error:g}):null));let S=yt(!1),T=yt(),b=yt(!!r),v,y;return Vo(()=>{v!=null&&clearTimeout(v),y!=null&&clearTimeout(y)}),r&&(y=setTimeout(()=>{E.isUnmounted||(b.value=!1)},r)),s!=null&&(v=setTimeout(()=>{if(!E.isUnmounted&&!S.value&&!T.value){let g=new Error(`Async component timed out after ${s}ms.`);m(g),T.value=g}},s)),p().then(()=>{E.isUnmounted||(S.value=!0,E.parent&&jr(E.parent.vnode)&&E.parent.update())}).catch(g=>{if(E.isUnmounted){c=null;return}m(g),T.value=g}),()=>{if(S.value&&u)return os(u,E);if(T.value&&o)return be(o,{error:T.value});if(n&&!b.value)return os(n,E)}}})}function os(e,t){let{ref:n,props:o,children:r,ce:i}=t.vnode,s=be(e,o,r);return s.ref=n,s.ce=i,delete t.vnode.ce,s}var jr=e=>e.type.__isKeepAlive,Av={name:"KeepAlive",__isKeepAlive:!0,props:{include:[String,RegExp,Array],exclude:[String,RegExp,Array],max:[String,Number]},setup(e,{slots:t}){let n=qe(),o=n.ctx;if(!o.renderer)return()=>{let b=t.default&&t.default();return b&&b.length===1?b[0]:b};let r=new Map,i=new Set,s=null,a=n.suspense,{renderer:{p:l,m:c,um:u,o:{createElement:f}}}=o,d=f("div");o.activate=(b,v,y,g,D)=>{let I=b.component;c(b,v,y,0,a),l(I.vnode,b,v,y,I,a,g,b.slotScopeIds,D),Oe(()=>{I.isDeactivated=!1,I.a&&In(I.a);let x=b.props&&b.props.onVnodeMounted;x&&it(x,I.parent,b)},a)},o.deactivate=b=>{let v=r.get(b.key==null?b.type:b.key);if(!v||v.component!==b.component)return!1;let y=b.component;return hs(y.m),hs(y.a),c(b,d,null,1,a),Oe(()=>{y.da&&In(y.da);let g=b.props&&b.props.onVnodeUnmounted;g&&it(g,y.parent,b),y.isDeactivated=!0},a),!0};function p(b){rs(b),u(b,n,a,!0)}function E(b){r.forEach((v,y)=>{let g=bs(dn(v)?v.type.__asyncResolved||{}:v.type);g&&!b(g)&&m(y)})}function m(b){let v=r.get(b);v&&(!s||!Vt(v,s))?p(v):s&&(rs(s),v&&rs(v)),r.delete(b),i.delete(b)}Ho(()=>[e.include,e.exclude],([b,v])=>{b&&E(y=>Ir(b,y)),v&&E(y=>!Ir(v,y))},{flush:"post",deep:!0});let S=null,T=()=>{if(S!=null)if(ms(n.subTree.type)){let b=()=>{let v=is(n.subTree);v.component&&r.set(S,v)};n.subTree.suspense.pendingBranch?Oe(b,n.subTree.suspense):b()}else r.set(S,is(n.subTree))};return Wr(T),Cs(T),Fl(()=>{r.forEach(b=>{let{subTree:v,suspense:y}=n,g=is(v);if(b.type===g.type&&b.key===g.key){rs(g);let D=g.component.da;D&&Oe(D,y);return}p(b)})}),()=>{if(S=null,!t.default)return s=null;let b=t.default(),v=b[0];if(b.length>1)return s=null,b;if(!gn(v)||!(v.shapeFlag&4)&&!(v.shapeFlag&128))return s=null,v;let y=is(v);if(y.type===Te)return s=null,y;let g=y.type,D=bs(dn(y)?y.type.__asyncResolved||{}:g),{include:I,exclude:x,max:N}=e;if(I&&(!D||!Ir(I,D))||x&&D&&Ir(x,D))return y.shapeFlag&=-257,s=y,v;let C=y.key==null?g:y.key,P=r.get(C);return y.el&&(y=en(y),v.shapeFlag&128&&(v.ssContent=y)),S=C,P?(y.el=P.el,y.component=P.component,y.transition&&Pt(y,y.transition),y.shapeFlag|=512,i.delete(C),i.add(C)):(i.add(C),N&&i.size>parseInt(N,10)&&m(i.values().next().value)),y.shapeFlag|=256,s=y,ms(v.type)?v:y}}},Dv=Av;function Ir(e,t){return H(e)?e.some(n=>Ir(n,t)):z(e)?e.split(",").includes(t):Xf(e)?(e.lastIndex=0,e.test(t)):!1}function Iv(e,t){sp(e,"a",t)}function kv(e,t){sp(e,"da",t)}function sp(e,t,n=We){let o=e.__wdc||(e.__wdc=()=>{let r=n;for(;r;){if(r.isDeactivated)return;r=r.parent}return e()});if(Mr(t,o,n),n){let r=n.parent;for(;r&&r.parent;)jr(r.parent.vnode)&&Rv(o,t,n,r),r=r.parent}}function Rv(e,t,n,o){let r=Mr(t,e,o,!0),i=Mr("um",()=>vr(o[t],r),n);i.flags=16}function rs(e){e.shapeFlag&=-257,e.shapeFlag&=-513}function is(e){return e.shapeFlag&128?e.ssContent:e}function Mr(e,t,n=We,o=!1){if(n){let r=n[e]||(n[e]=[]),i=t.__weh||(t.__weh=(...s)=>{It();let a=ks(n),l=Nt(t,n,e,s);return a(),kt(),l});return o?r.unshift(i):r.push(i),i}}var vn=e=>(t,n=We)=>{(!lo||e==="sp")&&Mr(e,(...o)=>t(...o),n)},Vv=vn("bm"),Wr=vn("m"),$l=vn("bu"),Cs=vn("u"),Fl=vn("bum"),Kr=vn("um"),Pv=vn("sp"),Mv=vn("rtg"),Lv=vn("rtc");function $v(e,t=We){Mr("ec",e,t)}var Ul="components",Fv="directives";function Uv(e,t){return Bl(Ul,e,!0,t)||e}var ap=Symbol.for("v-ndc");function Bv(e){return z(e)?Bl(Ul,e,!1)||e:e||ap}function Hv(e){return Bl(Fv,e)}function Bl(e,t,n=!0,o=!1){let r=Ke||We;if(r){let i=r.type;if(e===Ul){let a=bs(i,!1);if(a&&(a===t||a===ce(t)||a===Dt(ce(t))))return i}let s=Bu(r[e]||i[e],t)||Bu(r.appContext[e],t);return!s&&o?i:s}}function Bu(e,t){return e&&(e[t]||e[ce(t)]||e[Dt(ce(t))])}function jv(e,t,n,o){let r,i=n&&n[o],s=H(e);if(s||z(e)){let a=s&&Et(e),l=!1,c=!1;a&&(l=!Ue(e),c=tt(e),e=Or(e)),r=new Array(e.length);for(let u=0,f=e.length;u<f;u++)r[u]=t(l?c?un(_t(e[u])):_t(e[u]):e[u],u,void 0,i&&i[u])}else if(typeof e=="number")if(!Number.isInteger(e)||e<0)r=[];else{r=new Array(e);for(let a=0;a<e;a++)r[a]=t(a+1,a,void 0,i&&i[a])}else if(se(e))if(e[Symbol.iterator])r=Array.from(e,(a,l)=>t(a,l,void 0,i&&i[l]));else{let a=Object.keys(e);r=new Array(a.length);for(let l=0,c=a.length;l<c;l++){let u=a[l];r[l]=t(e[u],u,l,i&&i[l])}}else r=[];return n&&(n[o]=r),r}function Wv(e,t){for(let n=0;n<t.length;n++){let o=t[n];if(H(o))for(let r=0;r<o.length;r++)e[o[r].name]=o[r].fn;else o&&(e[o.name]=o.key?(...r)=>{let i=o.fn(...r);return i&&(i.key=o.key),i}:o.fn)}return e}function Kv(e,t,n,o,r,i){if(n==null&&(n={}),Ke.ce||Ke.parent&&dn(Ke.parent)&&Ke.parent.ce){let c=i!=null&&n.key==null?J({},n,{key:i}):n,u=Object.keys(c).length>0;return t!=="default"&&(c.name=t),$r(),vs(Ve,null,[be("slot",c,o&&o())],u?-2:64)}let s=e[t];s&&s._c&&(s._d=!1);let a=mn.length;$r();let l;try{let c=s&&Hl(s(n)),u=n.key||i||c&&c.key;l=vs(Ve,{key:(u&&!De(u)?u:`_${t}`)+(!c&&o?"_fb":"")},c||(o?o():[]),c&&e._===1?64:-2)}catch(c){for(let u=mn.length;u>a;u--)Is();throw c}finally{s&&s._c&&(s._d=!0)}return!r&&l.scopeId&&(l.slotScopeIds=[l.scopeId+"-s"]),l}function Hl(e){return e.some(t=>gn(t)?!(t.type===Te||t.type===Ve&&!Hl(t.children)):!0)?e:null}function Xv(e,t){let n={};for(let o in e)n[t&&/[A-Z]/.test(o)?`on:${o}`:ln(o)]=e[o];return n}var wl=e=>e?Ip(e)?Xr(e):wl(e.parent):null;var kr=J(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>wl(e.parent),$root:e=>wl(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>e.type,$forceUpdate:e=>e.f||(e.f=()=>{Ns(e.update)}),$nextTick:e=>e.n||(e.n=Br.bind(e.proxy)),$watch:e=>Ie});var Nl=(e,t)=>e!==te&&!e.__isScriptSetup&&le(e,t),Ol={get({_:e},t){if(t==="__v_skip")return!0;let{ctx:n,setupState:o,data:r,props:i,accessCache:s,type:a,appContext:l}=e;if(t[0]!=="$"){let d=s[t];if(d!==void 0)switch(d){case 1:return o[t];case 2:return r[t];case 4:return n[t];case 3:return i[t]}else{if(Nl(o,t))return s[t]=1,o[t];if(le(i,t))return s[t]=3,i[t];if(n!==te&&le(n,t))return s[t]=4,n[t];s[t]=0}}let c=kr[t],u,f;if(c)return t==="$attrs"&&je(e.attrs,"get",""),c(e);if((u=a.__cssModules)&&(u=u[t]))return u;if(n!==te&&le(n,t))return s[t]=4,n[t];if(f=l.config.globalProperties,le(f,t))return f[t]},set({_:e},t,n){let{data:o,setupState:r,ctx:i}=e;return Nl(r,t)?(r[t]=n,!0):le(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(i[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:o,appContext:r,props:i,type:s}},a){let l;return!!(n[a]||Nl(t,a)||le(i,a)||le(o,a)||le(kr,a)||le(r.config.globalProperties,a)||(l=s.__cssModules)&&l[a])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:le(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}},zv=J({},Ol,{get(e,t){if(t!==Symbol.unscopables)return Ol.get(e,t,e)},has(e,t){return t[0]!=="_"&&!qf(t)}});function Gv(){return null}function qv(){return null}function Jv(e){}function Yv(e){}function Qv(){return null}function Zv(){}function eE(e,t){return null}function tE(){return lp("useSlots").slots}function nE(){return lp("useAttrs").attrs}function lp(e){let t=qe();return t.setupContext||(t.setupContext=Mp(t))}function Cl(e){return H(e)?e.reduce((t,n)=>(t[n]=null,t),{}):e}function oE(e,t){let n=Cl(e);for(let o in t){if(o.startsWith("__skip"))continue;let r=n[o];r?H(r)||ee(r)?r=n[o]={type:r,default:t[o]}:r.default=t[o]:r===null&&(r=n[o]={default:t[o]}),r&&t[`__skip_${o}`]&&(r.skipFactory=!0)}return n}function rE(e,t){return!e||!t?e||t:H(e)&&H(t)?e.concat(t):J({},Cl(e),Cl(t))}function iE(e,t){let n={};for(let o in e)t.includes(o)||Object.defineProperty(n,o,{enumerable:!0,get:()=>e[o]});return n}function sE(e){let t=qe(),n=lo,o=e();Ur(),n&&Mn(!1);let r=()=>{ks(t),n&&Mn(!0)},i=()=>{qe()!==t&&t.scope.off(),Ur(),n&&Mn(!1)};return Mi(o)&&(o=o.catch(s=>{throw r(),Promise.resolve().then(()=>Promise.resolve().then(i)),s})),[o,()=>{r(),Promise.resolve().then(i)}]}function cp(){return{app:null,config:{isNativeTag:Dn,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}var aE=0;function lE(e,t){return function(o,r=null){ee(o)||(o=J({},o)),r!=null&&!se(r)&&(r=null);let i=cp(),s=new WeakSet,a=[],l=!1,c=i.app={_uid:aE++,_component:o,_props:r,_container:null,_context:i,_instance:null,version:Up,get config(){return i.config},set config(u){},use(u,...f){return s.has(u)||(u&&ee(u.install)?(s.add(u),u.install(c,...f)):ee(u)&&(s.add(u),u(c,...f))),c},mixin(u){return c},component(u,f){return f?(i.components[u]=f,c):i.components[u]},directive(u,f){return f?(i.directives[u]=f,c):i.directives[u]},mount(u,f,d){if(!l){let p=c._ceVNode||be(o,r);return p.appContext=i,d===!0?d="svg":d===!1&&(d=void 0),f&&t?t(p,u):e(p,u,d),l=!0,c._container=u,u.__vue_app__=c,Xr(p.component)}},onUnmount(u){a.push(u)},unmount(){l&&(Nt(a,c._instance,16),e(null,c._container),delete c._container.__vue_app__)},provide(u,f){return i.provides[u]=f,c},runWithContext(u){let f=io;io=c;try{return u()}finally{io=f}}};return c}}var io=null;function cE(e,t,n=te){let o=qe(),r=ce(t),i=ze(t),s=fp(e,r),a=Zi((l,c)=>{let u,f=te,d;return tp(()=>{let p=e[r];ke(u,p)&&(u=p,c())}),{get(){return l(),n.get?n.get(u):u},set(p){let E=n.set?n.set(p):p;if(!ke(E,u)&&!(f!==te&&ke(p,f)))return;let m=o.vnode.props,S=!!(m&&(t in m||r in m||i in m)&&(`onUpdate:${t}`in m||`onUpdate:${r}`in m||`onUpdate:${i}`in m));S||(u=p,c()),o.emit(`update:${t}`,E),ke(p,f)&&(ke(p,E)&&!ke(E,d)||S&&f!==te&&!ke(E,u))&&c(),f=p,d=E}}});return a[Symbol.iterator]=()=>{let l=0;return{next(){return l<2?{value:l++?s||te:a,done:!1}:{done:!0}}}},a}var fp=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${ce(t)}Modifiers`]||e[`${ze(t)}Modifiers`];function fE(e,t,...n){if(e.isUnmounted)return;let o=e.vnode.props||te,r=n,i=t.startsWith("update:"),s=i&&fp(o,t.slice(7));s&&(s.trim&&(r=n.map(u=>z(u)?u.trim():u)),s.number&&(r=r.map(qn)));let a,l=o[a=ln(t)]||o[a=ln(ce(t))];!l&&i&&(l=o[a=ln(ze(t))]),l&&Nt(l,e,6,r);let c=o[a+"Once"];if(c){if(!e.emitted)e.emitted={};else if(e.emitted[a])return;e.emitted[a]=!0,Nt(c,e,6,r)}}function uE(e,t,n=!1){let o=t.emitsCache,r=o.get(e);if(r!==void 0)return r;let i=e.emits,s={};return!i&&!!1?(se(e)&&o.set(e,null),null):(H(i)?i.forEach(l=>s[l]=null):J(s,i),se(e)&&o.set(e,s),s)}function As(e,t){return!e||!zt(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),le(e,t[0].toLowerCase()+t.slice(1))||le(e,ze(t))||le(e,t))}function as(e){let{type:t,vnode:n,proxy:o,withProxy:r,propsOptions:[i],slots:s,attrs:a,emit:l,render:c,renderCache:u,props:f,data:d,setupState:p,ctx:E,inheritAttrs:m}=e,S=Vr(e),T,b;try{if(n.shapeFlag&4){let g=r||o,D=g;T=st(c.call(D,g,u,f,p,d,E)),b=a}else{let g=t;T=st(g.length>1?g(f,{attrs:a,slots:s,emit:l}):g(f,null)),b=t.props?a:pE(a)}}catch(g){mn.length=0,fo(g,e,1),T=be(Te)}let v=T,y;if(b&&m!==!1){let g=Object.keys(b),{shapeFlag:D}=v;g.length&&D&7&&(i&&g.some(Ao)&&(b=dE(b,i)),v=en(v,b,!1,!0))}if(n.dirs&&(v=en(v,null,!1,!0),v.dirs=v.dirs?v.dirs.concat(n.dirs):n.dirs),n.transition){let g=Ts(v.type)&&us(v)||v;Pt(g,n.transition)}return T=v,Vr(S),T}function jl(e,t=!0){let n;for(let o=0;o<e.length;o++){let r=e[o];if(gn(r)){if(r.type!==Te||r.children==="v-if"){if(n)return;n=r}}else return}return n}var pE=e=>{let t;for(let n in e)(n==="class"||n==="style"||zt(n))&&((t||(t={}))[n]=e[n]);return t},dE=(e,t)=>{let n={};for(let o in e)(!Ao(o)||!(o.slice(9)in t))&&(n[o]=e[o]);return n};function hE(e,t,n){let{props:o,children:r,component:i}=e,{props:s,children:a,patchFlag:l}=t,c=i.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&l>=0){if(l&1024)return!0;if(l&16)return o?Hu(o,s,c):!!s;if(l&8){let u=t.dynamicProps;for(let f=0;f<u.length;f++){let d=u[f];if(up(s,o,d)&&!As(c,d))return!0}}}else return(r||a)&&(!a||!a.$stable)?!0:o===s?!1:o?s?Hu(o,s,c):!0:!!s;return!1}function Hu(e,t,n){let o=Object.keys(t);if(o.length!==Object.keys(e).length)return!0;for(let r=0;r<o.length;r++){let i=o[r];if(!le(e,i)||up(t,e,i)&&!As(n,i))return!0}return!1}function up(e,t,n){let o=e[n],r=t[n];return n==="style"&&se(o)&&se(r)?!rt(o,r):o!==r}function Ds({vnode:e,parent:t,suspense:n},o){for(;t;){let r=t.subTree;if(r.suspense&&r.suspense.activeBranch===e&&(r.suspense.vnode.el=r.el=o,e=r),r===e)(e=t.vnode).el=o,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=o)}var pp={},dp=()=>Object.create(pp),hp=e=>Object.getPrototypeOf(e)===pp;function mE(e,t,n,o=!1){let r={},i=dp();e.propsDefaults=Object.create(null),mp(e,t,r,i);for(let s in e.propsOptions[0])s in r||(r[s]=void 0);n?e.props=o?r:qi(r):e.type.props?e.props=r:e.props=i,e.attrs=i}function gE(e,t,n,o){let{props:r,attrs:i,vnode:{patchFlag:s}}=e,a=Q(r),[l]=e.propsOptions,c=!1;if((o||s>0)&&!(s&16)){if(s&8){let u=e.vnode.dynamicProps;for(let f=0;f<u.length;f++){let d=u[f];if(As(e.emitsOptions,d))continue;let p=t[d];if(l)if(le(i,d))p!==i[d]&&(i[d]=p,c=!0);else{let E=ce(d);r[E]=Al(l,a,E,p,e,!1)}else p!==i[d]&&(i[d]=p,c=!0)}}}else{mp(e,t,r,i)&&(c=!0);let u;for(let f in a)(!t||!le(t,f)&&((u=ze(f))===f||!le(t,u)))&&(l?n&&(n[f]!==void 0||n[u]!==void 0)&&(r[f]=Al(l,a,f,void 0,e,!0)):delete r[f]);if(i!==a)for(let f in i)(!t||!le(t,f))&&(delete i[f],c=!0)}c&&qt(e.attrs,"set","")}function mp(e,t,n,o){let[r,i]=e.propsOptions,s=!1,a;if(t)for(let l in t){if(Ft(l))continue;let c=t[l],u;r&&le(r,u=ce(l))?!i||!i.includes(u)?n[u]=c:(a||(a={}))[u]=c:As(e.emitsOptions,l)||(!(l in o)||c!==o[l])&&(o[l]=c,s=!0)}if(i){let l=Q(n),c=a||te;for(let u=0;u<i.length;u++){let f=i[u];n[f]=Al(r,l,f,c[f],e,!le(c,f))}}return s}function Al(e,t,n,o,r,i){let s=e[n];if(s!=null){let a=le(s,"default");if(a&&o===void 0){let l=s.default;if(s.type!==Function&&!s.skipFactory&&ee(l)){let{propsDefaults:c}=r;if(n in c)o=c[n];else{let u=ks(r);o=c[n]=l.call(null,t),u()}}else o=l;r.ce&&r.ce._setProp(n,o)}s[0]&&(i&&!a?o=!1:s[1]&&(o===""||o===ze(n))&&(o=!0))}return o}function vE(e,t,n=!1){let o=t.propsCache,r=o.get(e);if(r)return r;let i=e.props,s={},a=[];if(!i&&!!1)return se(e)&&o.set(e,An),An;if(H(i))for(let u=0;u<i.length;u++){let f=ce(i[u]);ju(f)&&(s[f]=te)}else if(i)for(let u in i){let f=ce(u);if(ju(f)){let d=i[u],p=s[f]=H(d)||ee(d)?{type:d}:J({},d),E=p.type,m=!1,S=!0;if(H(E))for(let T=0;T<E.length;++T){let b=E[T],v=ee(b)&&b.name;if(v==="Boolean"){m=!0;break}else v==="String"&&(S=!1)}else m=ee(E)&&E.name==="Boolean";p[0]=m,p[1]=S,(m||le(p,"default"))&&a.push(f)}}let c=[s,a];return se(e)&&o.set(e,c),c}function ju(e){return e[0]!=="$"&&!Ft(e)}var Wl=e=>e==="_"||e==="_ctx"||e==="$stable",Kl=e=>H(e)?e.map(st):[st(e)],EE=(e,t,n)=>{if(t._n)return t;let o=Pl((...r)=>Kl(t(...r)),n);return o._c=!1,o},gp=(e,t,n)=>{let o=e._ctx;for(let r in e){if(Wl(r))continue;let i=e[r];if(ee(i))t[r]=EE(r,i,o);else if(i!=null){let s=Kl(i);t[r]=()=>s}}},vp=(e,t)=>{let n=Kl(t);e.slots.default=()=>n},Ep=(e,t,n)=>{for(let o in t)(n||!Wl(o))&&(e[o]=t[o])},_E=(e,t,n)=>{let o=e.slots=dp();if(e.vnode.shapeFlag&32){let r=t._;r?(Ep(o,t,n),n&&$i(o,"_",r,!0)):gp(t,o)}else t&&vp(e,t)},yE=(e,t,n)=>{let{vnode:o,slots:r}=e,i=!0,s=te;if(o.shapeFlag&32){let a=t._;a?n&&a===1?i=!1:Ep(r,t,n):(i=!t.$stable,gp(t,r)),s=t}else t&&(vp(e,t),s={default:1});if(i)for(let a in r)!Wl(a)&&s[a]==null&&delete r[a]};function bE(){let e=[]}var Oe=gs;function Xl(e){return _p(e)}function zl(e){return _p(e,dv)}function _p(e,t){bE();let n=_r();n.__VUE__=!0;let{insert:o,remove:r,patchProp:i,createElement:s,createText:a,createComment:l,setText:c,setElementText:u,parentNode:f,nextSibling:d,setScopeId:p=Ie,insertStaticContent:E}=e,m=(h,_,O,V=null,A=null,R=null,U=void 0,F=null,$=!!_.dynamicChildren)=>{if(h===_)return;h&&!Vt(h,_)&&(V=_i(h),et(h,A,R,!0),h=null),_.patchFlag===-2&&($=!1,_.dynamicChildren=null),_.dynamicChildren&&h&&h.dynamicChildren&&h.dynamicChildren.hasOnce&&(_.dynamicChildren===An&&(_.dynamicChildren=[]),_.dynamicChildren.hasOnce=!0);let{type:k,ref:X,shapeFlag:B}=_;switch(k){case Pn:S(h,_,O,V);break;case Te:T(h,_,O,V);break;case hn:h==null&&b(_,O,V,U);break;case Ve:L(h,_,O,V,A,R,U,F,$);break;default:B&1?D(h,_,O,V,A,R,U,F,$):B&6?M(h,_,O,V,A,R,U,F,$):(B&64||B&128)&&k.process(h,_,O,V,A,R,U,F,$,No)}X!=null&&A?Fo(X,h&&h.ref,R,_||h,!_):X==null&&h&&h.ref!=null&&Fo(h.ref,null,R,h,!0)},S=(h,_,O,V)=>{if(h==null)o(_.el=a(_.children),O,V);else{let A=_.el=h.el;_.children!==h.children&&c(A,_.children)}},T=(h,_,O,V)=>{h==null?o(_.el=l(_.children||""),O,V):_.el=h.el},b=(h,_,O,V)=>{[h.el,h.anchor]=E(h.children,_,O,V,h.el,h.anchor)},v=(h,_,O,V)=>{if(_.children!==h.children){let A=d(h.anchor);g(h),[_.el,_.anchor]=E(_.children,O,A,V)}else _.el=h.el,_.anchor=h.anchor},y=({el:h,anchor:_},O,V)=>{let A;for(;h&&h!==_;)A=d(h),o(h,O,V),h=A;o(_,O,V)},g=({el:h,anchor:_})=>{let O;for(;h&&h!==_;)O=d(h),r(h),h=O;r(_)},D=(h,_,O,V,A,R,U,F,$)=>{if(_.type==="svg"?U="svg":_.type==="math"&&(U="mathml"),h==null)I(_,O,V,A,R,U,F,$);else{let k=h.el&&h.el._isVueCE?h.el:null;try{k&&k._beginPatch(),C(h,_,A,R,U,F,$)}finally{k&&k._endPatch()}}},I=(h,_,O,V,A,R,U,F)=>{let $,k,{props:X,shapeFlag:B,transition:K,dirs:G}=h;if($=h.el=s(h.type,R,X&&X.is,X),B&8?u($,h.children):B&16&&N(h.children,$,null,V,A,Sl(h,R),U,F),G&&Yt(h,null,V,"created"),x($,h,h.scopeId,U,V),X){for(let ge in X)ge!=="value"&&!Ft(ge)&&i($,ge,null,X[ge],R,V);"value"in X&&i($,"value",null,X.value,R),(k=X.onVnodeBeforeMount)&&it(k,V,h)}G&&Yt(h,null,V,"beforeMount");let fe=yp(A,K);fe?K.beforeEnter($):K&&!K.persisted&&($[Il]=!0),o($,_,O),((k=X&&X.onVnodeMounted)||fe||G)&&Oe(()=>{let de;k&&it(k,V,h),fe&&K.enter($),G&&Yt(h,null,V,"mounted")},A)},x=(h,_,O,V,A)=>{if(O&&p(h,O),V)for(let R=0;R<V.length;R++)p(h,V[R]);if(A){let R=A.subTree;if(_===R||ms(R.type)&&(R.ssContent===_||R.ssFallback===_)){let U=A.vnode;x(h,U,U.scopeId,U.slotScopeIds,A.parent)}}},N=(h,_,O,V,A,R,U,F,$=0)=>{for(let k=$;k<h.length;k++){let X=h[k]=F?pn(h[k]):st(h[k]);m(null,X,_,O,V,A,R,U,F)}},C=(h,_,O,V,A,R,U)=>{let F=_.el=h.el,{patchFlag:$,dynamicChildren:k,dirs:X}=_;$|=h.patchFlag&16;let B=h.props||te,K=_.props||te,G;if(O&&no(O,!1),(G=K.onVnodeBeforeUpdate)&&it(G,O,_,h),X&&Yt(_,h,O,"beforeUpdate"),O&&no(O,!0),k&&(!h.dynamicChildren||h.dynamicChildren.length!==k.length)&&($=0,U=!1,k=null),(B.innerHTML&&K.innerHTML==null||B.textContent&&K.textContent==null)&&u(F,""),k?P(h.dynamicChildren,k,F,O,V,Sl(_,A),R):U||me(h,_,F,null,O,V,Sl(_,A),R,!1),$>0){if($&16)w(F,B,K,O,A);else if($&2&&B.class!==K.class&&i(F,"class",null,K.class,A),$&4&&i(F,"style",B.style,K.style,A),$&8){let fe=_.dynamicProps;for(let ge=0;ge<fe.length;ge++){let de=fe[ge],Ae=B[de],Fe=K[de];(Fe!==Ae||de==="value")&&i(F,de,Ae,Fe,A,O)}}$&1&&h.children!==_.children&&u(F,_.children)}else!U&&k==null&&w(F,B,K,O,A);((G=K.onVnodeUpdated)||X)&&Oe(()=>{G&&it(G,O,_,h),X&&Yt(_,h,O,"updated")},V)},P=(h,_,O,V,A,R,U)=>{for(let F=0;F<_.length;F++){let $=h[F],k=_[F],X=$.el||Uo($),B=X&&($.type===Ve||!Vt($,k)||$.shapeFlag&198)?f(X):O;m($,k,B,null,V,A,R,U,!0)}},w=(h,_,O,V,A)=>{if(_!==O){if(_!==te)for(let R in _)!Ft(R)&&!(R in O)&&i(h,R,_[R],null,A,V);for(let R in O){if(Ft(R))continue;let U=O[R],F=_[R];U!==F&&R!=="value"&&i(h,R,F,U,A,V)}"value"in O&&i(h,"value",_.value,O.value,A)}},L=(h,_,O,V,A,R,U,F,$)=>{let k=_.el=h?h.el:a(""),X=_.anchor=h?h.anchor:a(""),{patchFlag:B,dynamicChildren:K,slotScopeIds:G}=_;G&&(F=F?F.concat(G):G),h==null?(o(k,O,V),o(X,O,V),N(_.children||[],O,X,A,R,U,F,$)):B>0&&B&64&&K&&h.dynamicChildren&&h.dynamicChildren.length===K.length?(P(h.dynamicChildren,K,O,A,R,U,F),(_.key!=null||A&&_===A.subTree)&&Gl(h,_,!0)):me(h,_,O,X,A,R,U,F,$)},M=(h,_,O,V,A,R,U,F,$)=>{_.slotScopeIds=F,h==null?_.shapeFlag&512?A.ctx.activate(_,O,V,U,$):W(_,O,V,A,R,U,$):j(h,_,$)},W=(h,_,O,V,A,R,U)=>{let F=h.component=Dp(h,V,A);if(jr(h)&&(F.ctx.renderer=No),kp(F,!1,U),F.asyncDep){if(A&&A.registerDep(F,ae,U,R),!h.el){let $=F.subTree=be(Te);T(null,$,_,O),h.placeholder=$.el}}else ae(F,h,_,O,A,R,U)},j=(h,_,O)=>{let V=_.component=h.component;if(hE(h,_,O))if(V.asyncDep&&!V.asyncResolved){_.el=h.el,_.placeholder=h.placeholder,pe(V,_,O);return}else V.next=_,V.update();else _.el=h.el,_.placeholder=h.placeholder,V.vnode=_},ae=(h,_,O,V,A,R,U)=>{let F=()=>{if(h.isMounted){let{next:B,bu:K,u:G,parent:fe,vnode:ge}=h;{let ht=bp(h);if(ht){B&&(B.el=ge.el,pe(h,B,U)),ht.asyncDep.then(()=>{let nn=()=>{h.job.flags&8||(A&&A.pendingBranch?Oe(nn,A):k())};nn.flags=48,Oe(nn,A)});return}}let de=B,Ae;no(h,!1),B?(B.el=ge.el,pe(h,B,U)):B=ge,K&&In(K),(Ae=B.props&&B.props.onVnodeBeforeUpdate)&&it(Ae,fe,B,ge),no(h,!0);let Fe=as(h),Ot=h.subTree;h.subTree=Fe,m(Ot,Fe,f(Ot.el||Uo(Ot)),_i(Ot),h,A,R),B.el=Fe.el,de===null&&Ds(h,Fe.el),G&&Oe(G,A),(Ae=B.props&&B.props.onVnodeUpdated)&&Oe(()=>it(Ae,fe,B,ge),A)}else{let B,{el:K,props:G}=_,{bm:fe,m:ge,parent:de,root:Ae,type:Fe}=h,Ot=dn(_);if(no(h,!1),fe&&In(fe),!Ot&&(B=G&&G.onVnodeBeforeMount)&&it(B,de,_),no(h,!0),K&&ba){let ht=()=>{h.subTree=as(h),ba(K,h.subTree,h,A,null)};Ot&&Fe.__asyncHydrate?Fe.__asyncHydrate(K,h,ht):ht()}else{Ae.ce&&Ae.ce._hasShadowRoot()&&Ae.ce._injectChildStyle(Fe,h.parent?h.parent.type:void 0);let ht=h.subTree=as(h);m(null,ht,O,V,h,A,R),_.el=ht.el}if(ge&&Oe(ge,A),!Ot&&(B=G&&G.onVnodeMounted)){let ht=_;Oe(()=>it(B,de,ht),A)}(_.shapeFlag&256||de&&dn(de.vnode)&&de.vnode.shapeFlag&256)&&h.a&&Oe(h.a,A),h.isMounted=!0,_=O=V=null}};h.scope.on();let $=h.effect=new fn(F);h.scope.off();let k=h.update=$.run.bind($),X=h.job=$.runIfDirty.bind($);X.i=h,X.id=h.uid,$.scheduler=()=>Ns(X),no(h,!0),k()},pe=(h,_,O)=>{_.component=h;let V=h.vnode.props;h.vnode=_,h.next=null,gE(h,_.props,V,O),yE(h,_.children,O),It(),qu(h),kt()},me=(h,_,O,V,A,R,U,F,$=!1)=>{let k=h&&h.children,X=h?h.shapeFlag:0,B=_.children,{patchFlag:K,shapeFlag:G}=_;if(K>0){if(K&128){$e(k,B,O,V,A,R,U,F,$);return}else if(K&256){ie(k,B,O,V,A,R,U,F,$);return}}G&8?(X&16&&ir(k,A,R),B!==k&&u(O,B)):X&16?G&16?$e(k,B,O,V,A,R,U,F,$):ir(k,A,R,!0):(X&8&&u(O,""),G&16&&N(B,O,V,A,R,U,F,$))},ie=(h,_,O,V,A,R,U,F,$)=>{h=h||An,_=_||An;let k=h.length,X=_.length,B=Math.min(k,X),K;for(K=0;K<B;K++){let G=_[K]=$?pn(_[K]):st(_[K]);m(h[K],G,O,null,A,R,U,F,$)}k>X?ir(h,A,R,!0,!1,B):N(_,O,V,A,R,U,F,$,B)},$e=(h,_,O,V,A,R,U,F,$)=>{let k=0,X=_.length,B=h.length-1,K=X-1;for(;k<=B&&k<=K;){let G=h[k],fe=_[k]=$?pn(_[k]):st(_[k]);if(Vt(G,fe))m(G,fe,O,null,A,R,U,F,$);else break;k++}for(;k<=B&&k<=K;){let G=h[B],fe=_[K]=$?pn(_[K]):st(_[K]);if(Vt(G,fe))m(G,fe,O,null,A,R,U,F,$);else break;B--,K--}if(k>B){if(k<=K){let G=K+1,fe=G<X?_[G].el:V;for(;k<=K;)m(null,_[k]=$?pn(_[k]):st(_[k]),O,fe,A,R,U,F,$),k++}}else if(k>K)for(;k<=B;)et(h[k],A,R,!0),k++;else{let G=k,fe=k,ge=new Map;for(k=fe;k<=K;k++){let mt=_[k]=$?pn(_[k]):st(_[k]);mt.key!=null&&ge.set(mt.key,k)}let de,Ae=0,Fe=K-fe+1,Ot=!1,ht=0,nn=new Array(Fe);for(k=0;k<Fe;k++)nn[k]=0;for(k=G;k<=B;k++){let mt=h[k];if(Ae>=Fe){et(mt,A,R,!0);continue}let Wt;if(mt.key!=null)Wt=ge.get(mt.key);else for(de=fe;de<=K;de++)if(nn[de-fe]===0&&Vt(mt,_[de])){Wt=de;break}Wt===void 0?et(mt,A,R,!0):(nn[Wt-fe]=k+1,Wt>=ht?ht=Wt:Ot=!0,m(mt,_[Wt],O,null,A,R,U,F,$),Ae++)}let hf=Ot?NE(nn):An;for(de=hf.length-1,k=Fe-1;k>=0;k--){let mt=fe+k,Wt=_[mt],mf=_[mt+1],gf=mt+1<X?mf.el||Uo(mf):V;nn[k]===0?m(null,Wt,O,gf,A,R,U,F,$):Ot&&(de<0||k!==hf[de]?ve(Wt,O,gf,2):de--)}}},ve=(h,_,O,V,A=null)=>{let{el:R,type:U,transition:F,children:$,shapeFlag:k}=h;if(k&6){ve(h.component.subTree,_,O,V);return}if(k&128){h.suspense.move(_,O,V);return}if(k&64){U.move(h,_,O,No);return}if(U===Ve){o(R,_,O);for(let B=0;B<$.length;B++)ve($[B],_,O,V);o(h.anchor,_,O);return}if(U===hn){y(h,_,O);return}if(V!==2&&k&1&&F)if(V===0)F.persisted&&!R[bt]?o(R,_,O):(F.beforeEnter(R),o(R,_,O),Oe(()=>F.enter(R),A));else{let{leave:B,delayLeave:K,afterLeave:G}=F,fe=()=>{h.ctx.isUnmounted?r(R):o(R,_,O)},ge=()=>{let de=R._isLeaving||!!R[bt];R._isLeaving&&R[bt](!0),F.persisted&&!de?fe():B(R,()=>{fe(),G&&G()})};K?K(R,fe,ge):ge()}else o(R,_,O)},et=(h,_,O,V=!1,A=!1)=>{let{type:R,props:U,ref:F,children:$,dynamicChildren:k,shapeFlag:X,patchFlag:B,dirs:K,cacheIndex:G,memo:fe}=h;if((B===-2||k&&k.hasOnce)&&(A=!1),F!=null&&(It(),Fo(F,null,O,h,!0),kt()),G!=null&&(!h.ctx||h.ctx===_)&&(_.renderCache[G]=void 0),X&256&&_.ctx.deactivate(h))return;let ge=X&1&&K,de=!dn(h),Ae;if(de&&(Ae=U&&U.onVnodeBeforeUnmount)&&it(Ae,_,h),X&6)km(h.component,O,V);else{if(X&128){h.suspense.unmount(O,V);return}ge&&Yt(h,null,_,"beforeUnmount"),X&64?h.type.remove(h,_,O,No,V):k&&!k.hasOnce&&(R!==Ve||B>0&&B&64)?ir(k,_,O,!1,!0):(R===Ve&&B&384||!A&&X&16)&&ir($,_,O),V&&_a(h)}let Fe=fe!=null&&G==null;(de&&(Ae=U&&U.onVnodeUnmounted)||ge||Fe)&&Oe(()=>{Ae&&it(Ae,_,h),ge&&Yt(h,null,_,"unmounted"),Fe&&(h.el=null)},O)},_a=h=>{let{type:_,el:O,anchor:V,transition:A}=h,R=_===Ve;if(R&&!A){pf(O,V);return}if(_===hn){g(h),A&&!A.persisted&&A.afterLeave&&A.afterLeave();return}let U=R?Pr(h):h,F=()=>{R?f(O)&&pf(O,V):r(O),A&&!A.persisted&&A.afterLeave&&A.afterLeave()};if(U&&U.shapeFlag&1&&A&&!A.persisted){let{leave:$,delayLeave:k}=A,X=U.el,B=()=>$(X,F);k?k(X,F,B):B()}else F()},pf=(h,_)=>{let O;for(;h!==_;)O=d(h),r(h),h=O;r(_)},km=(h,_,O)=>{let{bum:V,scope:A,job:R,subTree:U,um:F,m:$,a:k}=h;hs($),hs(k),V&&In(V),A.stop(),R?(R.flags|=8,et(U,h,_,O)):U&&(U.transition=h.vnode.transition,et(U,h,_,O)),F&&Oe(F,_);let X=()=>{h.isUnmounted=!0};X.flags=16,Oe(X,_)},ir=(h,_,O,V=!1,A=!1,R=0)=>{for(let U=R;U<h.length;U++)et(h[U],_,O,V,A)},_i=h=>{if(h.shapeFlag&6)return _i(h.component.subTree);if(h.shapeFlag&128)return h.suspense.next();let _=d(h.anchor||h.el),O=_&&_[np];return O?d(O):_},df=(h,_,O)=>{let V=h&&_._vnode?void 0:h&&h.component?h.component.uid:ME();Gg(()=>{h==null?_._vnode&&et(_._vnode,null,null,!0):m(_._vnode||null,h,_,null,null,null,O),_._vnode=h},V)},No={p:m,um:et,m:ve,r:_a,mt:W,mc:N,pc:me,pbc:P,n:_i,o:e},ya,ba;return t&&([ya,ba]=t(No)),{render:df,hydrate:ya,createApp:lE(df,ya)}}function Sl({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function no({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function yp(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function Gl(e,t,n=!1){let o=e.children,r=t.children;if(H(o)&&H(r))for(let i=0;i<o.length;i++){let s=o[i],a=r[i];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=r[i]=pn(r[i]),a.el=s.el),!n&&a.patchFlag!==-2&&Gl(s,a)),a.type===Pn&&(a.patchFlag===-1&&(a=r[i]=pn(a)),a.el=s.el),a.type===Te&&!a.el&&(a.el=s.el)}}function NE(e){let t=e.slice(),n=[0],o,r,i,s,a,l=e.length;for(o=0;o<l;o++){let c=e[o];if(c!==0){if(r=n[n.length-1],e[r]<c){t[o]=r,n.push(o);continue}for(i=0,s=n.length-1;i<s;)a=i+s>>1,e[n[a]]<c?i=a+1:s=a;c<e[n[i]]&&(i>0&&(t[o]=n[i-1]),n[i]=o)}}for(i=n.length,s=n[i-1];i-- >0;)n[i]=s,s=t[s];return n}function bp(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:bp(t)}function hs(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Uo(e){if(e.placeholder)return e.placeholder;let t=e.component;if(t)return Uo(t.subTree);let n=e.suspense;return n&&n.activeBranch?Uo(n.activeBranch):null}var ms=e=>e.__isSuspense,Dl=0,Il=Symbol("_deferredEnter"),SE={name:"Suspense",__isSuspense:!0,process(e,t,n,o,r,i,s,a,l,c){if(e==null)TE(t,n,o,r,i,s,a,l,c);else{let u=e.suspense;if(i&&i.deps>0&&!i.isHydrating){let f=u.parentComponent;if(!!f&&f.suspense===i&&f.suspenseId!==i.pendingId?i.pendingBranch&&!Vt(t.ssContent,u.pendingBranch||u.activeBranch):!u.isInFallback){t.suspense=u,u.vnode=t,t.el=e.el;return}}wE(e,t,n,o,r,s,a,l,c)}},hydrate:OE,normalize:CE},xE=SE;function Lr(e,t){let n=e.props&&e.props[t];ee(n)&&n()}function Wu(e){let t=[];kl(e,t,!0),t.length&&Zt(t)}function kl(e,t,n){let{el:o,transition:r,children:i,shapeFlag:s}=e;if(s&6){kl(e.component.subTree,t,n);return}if(!(s&192)&&(s&1&&(!n&&o&&o[Il]&&(o[Il]=void 0,r&&!r.persisted&&(r.beforeEnter(o),t.push(()=>r.enter(o)))),n=!1),s&16))for(let a=0;a<i.length;a++)kl(i[a],t,n)}function TE(e,t,n,o,r,i,s,a,l){let{p:c,o:{createElement:u}}=l,f=u("div"),d=e.suspense=Np(e,r,o,t,f,n,i,s,a,l);c(null,d.pendingBranch=e.ssContent,f,null,o,d,i,s),d.deps>0?(Lr(e,"onPending"),Lr(e,"onFallback"),c(null,e.ssFallback,t,n,o,null,i,s),Bo(d,e.ssFallback)):d.resolve(!1,!0)}function wE(e,t,n,o,r,i,s,a,{p:l,um:c,o:{createElement:u}}){let f=t.suspense=e.suspense;f.vnode=t,t.el=e.el;let d=t.ssContent,p=t.ssFallback,{activeBranch:E,pendingBranch:m,isInFallback:S,isHydrating:T}=f;if(m)f.pendingBranch=d,Vt(m,d)?(f.deps++,l(m,d,T?n:f.hiddenContainer,null,r,f,i,s,a),f.deps--,f.deps<=0?f.resolve():S&&!T&&!f.isFallbackMountPending&&(l(E,p,n,o,r,null,i,s,a),Bo(f,p))):(f.pendingId=Dl++,T?(f.isHydrating=!1,f.activeBranch=m):c(m,r,f),f.deps=0,Sp(f),f.hiddenContainer=u("div"),S?(l(null,d,f.hiddenContainer,null,r,f,i,s,a),f.deps<=0?f.resolve():f.isFallbackMountPending||(l(E,p,n,o,r,null,i,s,a),Bo(f,p))):E&&Vt(E,d)?(l(E,d,n,o,r,f,i,s,a),f.resolve(!0)):(l(null,d,f.hiddenContainer,null,r,f,i,s,a),f.deps<=0&&f.resolve()));else if(E&&Vt(E,d))l(E,d,n,o,r,f,i,s,a),Bo(f,d);else if(Lr(t,"onPending"),f.pendingBranch=d,f.pendingId=Dl++,l(null,d,f.hiddenContainer,null,r,f,i,s,a),f.deps<=0)f.resolve();else{let{timeout:b}=f;b>0?f.timeoutTimer=setTimeout(()=>{f.timeoutTimer=void 0,f.fallback(f.vnode.ssFallback)},b):b===0&&f.fallback(p)}}function Np(e,t,n,o,r,i,s,a,l,c,u=!1){let{p:f,m:d,um:p,n:E,o:{parentNode:m,remove:S}}=c,T,b=AE(e);b&&t&&t.pendingBranch&&(T=t.pendingId,t.deps++);let v=e.props?Io(e.props.timeout):void 0,y=i,g={vnode:e,parent:t,parentComponent:n,namespace:s,container:o,hiddenContainer:r,deps:0,pendingId:Dl++,timeout:typeof v=="number"?v:-1,timeoutTimer:void 0,activeBranch:null,isFallbackMountPending:!1,pendingBranch:null,isInFallback:!u,isHydrating:u,isUnmounted:!1,effects:[],resolve(D=!1,I=!1){let{vnode:x,activeBranch:N,pendingBranch:C,pendingId:P,effects:w,parentComponent:L,container:M,isInFallback:W}=g,j=g.parent;for(;j&&!j.pendingBranch;)j=j.parent;let ae=!1;if(g.isHydrating)g.isHydrating=!1;else if(!D){ae=N&&C.transition&&C.transition.mode==="out-in";let me=!1;ae&&(N.transition.afterLeave=()=>{if(P===g.pendingId&&!g.isUnmounted){Wu(C),d(C,M,i===y&&!me?E(N):i,0);let ie=!1;if(j){let $e=M,ve;for(;ve=m($e);)$e=ve;ie=$e===j.hiddenContainer}ie||Zt(w),W&&x.ssFallback&&(x.ssFallback.el=null)}}),N&&!g.isFallbackMountPending&&(m(N.el||Uo(N))===M&&(i=E(N),me=!0),p(N,L,g,!0),!ae&&W&&x.ssFallback&&Oe(()=>x.ssFallback.el=null,g)),ae||(Wu(C),d(C,M,i,0))}clearTimeout(g.timeoutTimer),g.timeoutTimer=void 0,g.isFallbackMountPending=!1,Bo(g,C),g.pendingBranch=null,g.isInFallback=!1;let pe=0;for(let me=0;me<w.length;me++){let ie=w[me];ie.flags&32?Zt(ie):w[pe++]=ie}if(w.length=pe,j)for(let me=0;me<w.length;me++)j.effects.push(w[me]);else ae||Zt(w);g.effects=[],b&&t&&t.pendingBranch&&T===t.pendingId&&(T=void 0,t.deps--,t.deps===0&&!I&&t.resolve()),Lr(x,"onResolve")},fallback(D){if(g.isUnmounted||!g.pendingBranch)return;let{vnode:I,activeBranch:x,parentComponent:N,container:C,namespace:P}=g;Lr(I,"onFallback");let w=E(x),L=()=>{if(g.isFallbackMountPending=!1,g.isUnmounted||!g.isInFallback)return;let W=g.vnode.ssFallback;f(null,W,C,w,N,null,P,a,l),Bo(g,W)},M=D.transition&&D.transition.mode==="out-in";M&&(g.isFallbackMountPending=!0,x.transition.afterLeave=L),g.isInFallback=!0,p(x,N,null,!0),M||L()},move(D,I,x){g.activeBranch&&d(g.activeBranch,D,I,x),g.container=D},next(){return g.activeBranch&&E(g.activeBranch)},registerDep(D,I,x,N){let C=!!g.pendingBranch;C&&g.deps++;let P=D.vnode.el,w=L=>{D.asyncResolved=!0;let{vnode:M}=D;Rl(D,L,!1),P&&(M.el=P);let W=!P&&D.subTree.el;I(D,M,m(P||D.subTree.el),P?null:E(D.subTree),g,N,x),W&&(M.placeholder=null,S(W)),Ds(D,M.el)};D.asyncDep.catch(L=>(D.scope.active&&fo(L,D,0,!1,!0),()=>null)).then(L=>{if(D.isUnmounted||g.isUnmounted)return;let M=C&&g.pendingId===D.suspenseId;if(Ur(),!D.scope.active){M&&--g.deps===0&&g.resolve();return}if(!M&&g.pendingBranch){let W=()=>{D.isUnmounted||g.isUnmounted||!D.scope.active||(g.pendingBranch?gs(W,g):w(L))};W.flags=48,gs(W,g);return}w(L),M&&--g.deps===0&&g.resolve()})},unmount(D,I){if(g.isUnmounted=!0,clearTimeout(g.timeoutTimer),g.timeoutTimer=void 0,T!==void 0){let x=g.parent,N=T;T=void 0,Zt(()=>{x.pendingId===N&&!x.isUnmounted&&--x.deps===0&&x.resolve()})}g.activeBranch&&p(g.activeBranch,n,D,I),g.pendingBranch&&(p(g.pendingBranch,n,g,I),Sp(g))}};return g}function OE(e,t,n,o,r,i,s,a,l){let c=t.suspense=Np(t,o,n,e.parentNode,document.createElement("div"),null,r,i,s,a,!0),u=l(e,c.pendingBranch=t.ssContent,n,c,i,s);return c.deps===0&&c.resolve(!1,!0),u}function CE(e){let{shapeFlag:t,children:n}=e,o=t&32;e.ssContent=Ku(o?n.default:n),e.ssFallback=o?Ku(n.fallback):be(Te)}function Ku(e){let t;if(ee(e)){let n=ao&&e._c;n&&(e._d=!1,$r()),e=e(),n&&(e._d=!0,t=Ge,Is())}return H(e)&&(e=jl(e)),e=st(e),t&&!e.dynamicChildren&&(e.dynamicChildren=t.filter(n=>n!==e)),e}function Sp(e){let{effects:t}=e;for(let n=0;n<t.length;n++){let o=t[n];o.flags&16&&Zt(o)}t.length=0}function gs(e,t){t&&t.pendingBranch?H(e)?t.effects.push(...e):t.effects.push(e):Zt(e)}function Bo(e,t){e.activeBranch=t;let{vnode:n,parentComponent:o}=e,r=t.el;for(;!r&&t.component;)t=t.component.subTree,r=t.el;n.el=r,o&&o.subTree===n&&(o.vnode.el=r,Ds(o,r))}function AE(e){let t=e.props&&e.props.suspensible;return t!=null&&t!==!1}var Ve=Symbol.for("v-fgt"),Pn=Symbol.for("v-txt"),Te=Symbol.for("v-cmt"),hn=Symbol.for("v-stc"),mn=[],Ge=null;function $r(e=!1){mn.push(Ge=e?null:[])}function Is(){mn.pop(),Ge=mn[mn.length-1]||null}var ao=1;function Fr(e,t=!1){ao+=e,e<0&&Ge&&t&&(Ge.hasOnce=!0)}function xp(e){return e.dynamicChildren=ao>0?Ge||An:null,Is(),ao>0&&Ge&&Ge.push(e),e}function DE(e,t,n,o,r,i){return xp(ql(e,t,n,o,r,i,!0))}function vs(e,t,n,o,r){return xp(be(e,t,n,o,r,!0))}function gn(e){return e?e.__v_isVNode===!0:!1}function Vt(e,t){return e.type===t.type&&e.key===t.key}var IE;function kE(e){IE=e}var Tp=({key:e})=>e??null,ls=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?z(e)||xe(e)||ee(e)?{i:Ke,r:e,k:t,f:!!n}:e:null);function ql(e,t=null,n=null,o=0,r=null,i=e===Ve?0:1,s=!1,a=!1){let l={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&Tp(t),ref:t&&ls(t),scopeId:Ss,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:i,patchFlag:o,dynamicProps:r,dynamicChildren:null,appContext:null,ctx:Ke};return a?(Es(l,n),i&128&&e.normalize(l)):n&&(l.shapeFlag|=z(n)?8:16),ao>0&&!s&&Ge&&(l.patchFlag>0||i&6)&&l.patchFlag!==32&&Ge.push(l),l}var be=RE;function RE(e,t=null,n=null,o=0,r=null,i=!1){if((!e||e===ap)&&(e=Te),gn(e)){let a=en(e,t,!0);return n&&Es(a,n),ao>0&&!i&&Ge&&(a.shapeFlag&6?Ge[Ge.indexOf(e)]=a:Ge.push(a)),a.patchFlag=-2,a}if(BE(e)&&(e=e.__vccOpts),t){t=wp(t);let{class:a,style:l}=t;a&&!z(a)&&(t.class=Yn(a)),se(l)&&(eo(l)&&!H(l)&&(l=J({},l)),t.style=Jn(l))}let s=z(e)?1:ms(e)?128:Ts(e)?64:se(e)?4:ee(e)?2:0;return ql(e,t,n,o,r,s,i,!0)}function wp(e){return e?eo(e)?J({},e):hp(e)?J({},e[Pp]||e):e:null}function en(e,t,n=!1,o=!1){let{props:r,ref:i,patchFlag:s,children:a,transition:l}=e,c=t?Cp(r||{},t):r,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:c,key:c&&Tp(c),ref:t&&t.ref?n&&i?H(i)?i.concat(ls(t)):[i,ls(t)]:ls(t):i,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:a,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==Ve?s===-1?16:s|16:s,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:l,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&en(e.ssContent),ssFallback:e.ssFallback&&en(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return l&&o&&Pt(u,l.clone(u)),u}function Jl(e=" ",t=0){return be(Pn,null,e,t)}function VE(e,t){let n=be(hn,null,e);return n.staticCount=t,n}function Op(e="",t=!1){return t?($r(),vs(Te,null,e)):be(Te,null,e)}function st(e){return e==null||typeof e=="boolean"?be(Te):H(e)?be(Ve,null,e.slice()):gn(e)?pn(e):be(Pn,null,String(e))}function pn(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:en(e)}function Es(e,t){let n=0,{shapeFlag:o}=e;if(t==null)t=null;else if(H(t))n=16;else if(typeof t=="object")if(o&65){let r=t.default;r&&(r._c&&(r._d=!1),Es(e,r()),r._c&&(r._d=!0));return}else{n=32;let r=t._;!r&&!hp(t)?t._ctx=Ke:r===3&&Ke&&(Ke.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else if(ee(t)){if(o&65){Es(e,{default:t});return}t={default:t,_ctx:Ke},n=32}else t=String(t),o&64?(n=16,t=[Jl(t)]):n=8;e.children=t,e.shapeFlag|=n}function Cp(...e){let t={};for(let n=0;n<e.length;n++){let o=e[n];for(let r in o)if(r==="class")t.class!==o.class&&(t.class=Yn([t.class,o.class]));else if(r==="style")t.style=Jn([t.style,o.style]);else if(zt(r)){let i=t[r],s=o[r];s&&i!==s&&!(H(i)&&i.includes(s))?t[r]=i?[].concat(i,s):s:s==null&&i==null&&!Ao(r)&&(t[r]=s)}else r!==""&&(t[r]=o[r])}return t}function it(e,t,n,o=null){Nt(e,t,7,[n,o])}var PE=cp(),Ap=0;function ME(){return Ap}function Dp(e,t,n){let o=e.type,r=(t?t.appContext:e.appContext)||PE,i={uid:Ap++,vnode:e,type:o,parent:t,appContext:r,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Zn(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(r.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:vE(o,r),emitsOptions:uE(o,r),emit:null,emitted:null,propsDefaults:te,inheritAttrs:o.inheritAttrs,ctx:te,data:te,props:te,attrs:te,slots:te,refs:te,setupState:te,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return i.ctx={_:i},i.root=t?t.root:i,i.emit=fE.bind(null,i),e.ce&&e.ce(i),i}var We=null,qe=()=>We||Ke,_s,Mn;{let e=_r(),t=(n,o)=>{let r;return(r=e[n])||(r=e[n]=[]),r.push(o),i=>{r.length>1?r.forEach(s=>s(i)):r[0](i)}};_s=t("__VUE_INSTANCE_SETTERS__",n=>We=n),Mn=t("__VUE_SSR_SETTERS__",n=>lo=n)}var ks=e=>{let t=We;return _s(e),e.scope.on(),()=>{e.scope.off(),_s(t)}},Ur=()=>{We&&We.scope.off(),_s(null)};function Ip(e){return e.vnode.shapeFlag&4}var lo=!1;function kp(e,t=!1,n=!1){t&&Mn(t);let{props:o,children:r}=e.vnode,i=Ip(e);mE(e,o,i,t),_E(e,r,n||t);let s=i?LE(e,t):void 0;return t&&Mn(!1),s}function LE(e,t){let n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Ol);let{setup:o}=n;if(o){It();let r=e.setupContext=o.length>1?Mp(e):null,i=ks(e),s=co(o,e,0,[e.props,r]),a=Mi(s);if(kt(),i(),(a||e.sp)&&!dn(e)&&ip(e),a){if(s.then(Ur,Ur),t)return s.then(l=>{Mn(!0);try{Rl(e,l,t)}finally{Mn(!1)}}).catch(l=>{fo(l,e,0,void 0,!0),e.ssrRender=(c,u)=>u("<!---->")});e.asyncDep=s}else Rl(e,s,t)}else Vp(e,t)}function Rl(e,t,n){ee(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:se(t)&&(e.setupState=Cr(t)),Vp(e,n)}var ys,Vl;function Yl(e){ys=e,Vl=t=>{t.render._rc&&(t.withProxy=new Proxy(t.ctx,zv))}}var Rp=()=>!ys;function Vp(e,t,n){let o=e.type;if(!e.render){if(!t&&ys&&!o.render){let r=o.template||!1;if(r){let{isCustomElement:i,compilerOptions:s}=e.appContext.config,{delimiters:a,compilerOptions:l}=o,c=J(J({isCustomElement:i,delimiters:a},s),l);o.render=ys(r,c)}}e.render=o.render||Ie,Vl&&Vl(e)}}var Pp=Symbol(),$E={get(e,t){return je(e,"get",""),t===Pp?e:e[t]}};function Mp(e){let t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,$E),slots:e.slots,emit:e.emit,expose:t}}function Xr(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(Cr(Yi(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in kr)return kr[n](e)},has(t,n){return n in t||n in kr}})):e.proxy}var FE=/(?:^|[-_])\w/g,UE=e=>e.replace(FE,t=>t.toUpperCase()).replace(/[-_]/g,"");function bs(e,t=!0){return ee(e)?e.displayName||e.name:e.name||t&&e.__name}function Lp(e,t,n=!1){let o=bs(t);if(!o&&t.__file){let r=t.__file.match(/([^/\\]+)\.\w+$/);r&&(o=r[1])}if(!o&&e){let r=i=>{for(let s in i)if(i[s]===t)return s};o=r(e.components)||e.parent&&r(e.parent.type.components)||r(e.appContext.components)}return o?UE(o):n?"App":"Anonymous"}function BE(e){return ee(e)&&"__vccOpts"in e}var Pe=(e,t)=>Au(e,t,lo);function Ql(e,t,n){try{Fr(-1);let o=arguments.length;return o===2?se(t)&&!H(t)?gn(t)?be(e,null,[t]):be(e,t):be(e,null,t):(o>3?n=Array.prototype.slice.call(arguments,2):o===3&&gn(n)&&(n=[n]),be(e,t,n))}finally{Fr(1)}}function $p(){return;function i(f){let d=[];f.type.props&&f.props&&d.push(s("props",Q(f.props))),f.setupState!==te&&d.push(s("setup",f.setupState)),f.data!==te&&d.push(s("data",Q(f.data)));let p=l(f,"computed");p&&d.push(s("computed",p));let E=l(f,"inject");return E&&d.push(s("injected",E)),d.push(["div",{},["span",{style:o.style+";opacity:0.66"},"$ (internal): "],["object",{object:f}]]),d}function s(f,d){return d=J({},d),Object.keys(d).length?["div",{style:"line-height:1.25em;margin-bottom:0.6em"},["div",{style:"color:#476582"},f],["div",{style:"padding-left:1.25em"},...Object.keys(d).map(p=>["div",{},["span",o,p+": "],a(d[p],!1)])]]:["span",{}]}function a(f,d=!0){return typeof f=="number"?["span",t,f]:typeof f=="string"?["span",n,JSON.stringify(f)]:typeof f=="boolean"?["span",o,f]:se(f)?["object",{object:d?Q(f):f}]:["span",n,String(f)]}function l(f,d){let p=f.type;if(ee(p))return;let E={};for(let m in f.ctx)c(p,m,d)&&(E[m]=f.ctx[m]);return E}function c(f,d,p){let E=f[p];if(H(E)&&E.includes(d)||se(E)&&d in E||f.extends&&c(f.extends,d,p)||f.mixins&&f.mixins.some(m=>c(m,d,p)))return!0}function u(f){return Ue(f)?"ShallowRef":f.effect?"ComputedRef":"Ref"}}function HE(e,t,n,o){let r=n[o];if(r&&Fp(r,e))return r;let i=t();return i.memo=e.slice(),i.cacheIndex=o,n[o]=i}function Fp(e,t){let n=e.memo;if(n.length!=t.length)return!1;for(let o=0;o<n.length;o++)if(ke(n[o],t[o]))return!1;return ao>0&&Ge&&Ge.push(e),!0}var Up="3.5.46",Rs=Ie,jE=Kg,WE=Lo,KE=Yu,XE={createComponentInstance:Dp,setupComponent:kp,renderComponentRoot:as,setCurrentRenderingInstance:Vr,isVNode:gn,normalizeVNode:st,getComponentPublicInstance:Xr,ensureValidVNode:Hl,pushWarningContext:Lg,popWarningContext:$g},zE=XE,GE=null,qE=null,JE=null;var oc,Bp=typeof window<"u"&&window.trustedTypes;if(Bp)try{oc=Bp.createPolicy("vue",{createHTML:e=>e})}catch{}var ld=oc?e=>oc.createHTML(e):e=>e,YE="http://www.w3.org/2000/svg",QE="http://www.w3.org/1998/Math/MathML",En=typeof document<"u"?document:null,Hp=En&&En.createElement("template"),cd={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,o)=>{let r=t==="svg"?En.createElementNS(YE,e):t==="mathml"?En.createElementNS(QE,e):n?En.createElement(e,{is:n}):En.createElement(e);return e==="select"&&o&&o.multiple!=null&&r.setAttribute("multiple",o.multiple),r},createText:e=>En.createTextNode(e),createComment:e=>En.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>En.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,o,r,i){let s=n?n.previousSibling:t.lastChild;if(r&&(r===i||r.nextSibling))for(;t.insertBefore(r.cloneNode(!0),n),!(r===i||!(r=r.nextSibling)););else{Hp.innerHTML=ld(o==="svg"?`<svg>${e}</svg>`:o==="mathml"?`<math>${e}</math>`:e);let a=Hp.content;if(o==="svg"||o==="mathml"){let l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}t.insertBefore(a,n)}return[s?s.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},Ln="transition",zr="animation",jo=Symbol("_vtc"),fd={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},ud=J({},Os,fd),ZE=e=>(e.displayName="Transition",e.props=ud,e),e_=ZE((e,{slots:t})=>Ql(Ml,pd(e),t)),uo=(e,t=[])=>{H(e)?e.forEach(n=>n(...t)):e&&e(...t)},jp=e=>e?H(e)?e.some(t=>t.length>1):e.length>1:!1;function pd(e){let t={};for(let w in e)w in fd||(t[w]=e[w]);if(e.css===!1)return t;let{name:n="v",type:o,duration:r,enterFromClass:i=`${n}-enter-from`,enterActiveClass:s=`${n}-enter-active`,enterToClass:a=`${n}-enter-to`,appearFromClass:l=i,appearActiveClass:c=s,appearToClass:u=a,leaveFromClass:f=`${n}-leave-from`,leaveActiveClass:d=`${n}-leave-active`,leaveToClass:p=`${n}-leave-to`}=e,E=t_(r),m=E&&E[0],S=E&&E[1],{onBeforeEnter:T,onEnter:b,onEnterCancelled:v,onLeave:y,onLeaveCancelled:g,onBeforeAppear:D=T,onAppear:I=b,onAppearCancelled:x=v}=t,N=(w,L,M,W)=>{w._enterResolve=void 0,w._enterCancelled=W,$n(w,L?u:a),$n(w,L?c:s),M&&M()},C=(w,L)=>{w._leaveResolve=void 0,w._isLeaving=!1,$n(w,f),$n(w,p),$n(w,d),L&&L()},P=w=>(L,M)=>{let W=w?I:b,j=()=>{L._enterResolve===j&&N(L,w,M)};L._enterResolve=j,uo(W,[L,j]),Wp(()=>{$n(L,w?l:i),L._enterResolve===j&&(tn(L,w?u:a),jp(W)||Kp(L,o,m,j))})};return J(t,{onBeforeEnter(w){uo(T,[w]),tn(w,i),tn(w,s)},onBeforeAppear(w){uo(D,[w]),tn(w,l),tn(w,c)},onEnter:P(!1),onAppear:P(!0),onLeave(w,L){w._isLeaving=!0;let M=()=>{w._leaveResolve===M&&C(w,L)};w._leaveResolve=M,tn(w,f),w._enterCancelled?(tn(w,d),rc(w)):(rc(w),tn(w,d)),Wp(()=>{w._leaveResolve===M&&($n(w,f),tn(w,p),jp(y)||Kp(w,o,S,M))}),uo(y,[w,M])},onEnterCancelled(w){N(w,!1,void 0,!0),uo(v,[w])},onAppearCancelled(w){N(w,!0,void 0,!0),uo(x,[w])},onLeaveCancelled(w){C(w),uo(g,[w])}})}function t_(e){if(e==null)return null;if(se(e))return[Zl(e.enter),Zl(e.leave)];{let t=Zl(e);return[t,t]}}function Zl(e){return Io(e)}function tn(e,t){t.split(/\s+/).forEach(n=>n&&e.classList.add(n)),(e[jo]||(e[jo]=new Set)).add(t)}function $n(e,t){t.split(/\s+/).forEach(o=>o&&e.classList.remove(o));let n=e[jo];n&&(n.delete(t),n.size||(e[jo]=void 0))}function Wp(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}var n_=0;function Kp(e,t,n,o){let r=e._endId=++n_,i=()=>{r===e._endId&&o()};if(n!=null)return setTimeout(i,n);let{type:s,timeout:a,propCount:l}=dd(e,t);if(!s)return o();let c=s+"end",u=0,f=()=>{e.removeEventListener(c,d),i()},d=p=>{p.target===e&&++u>=l&&f()};setTimeout(()=>{u<l&&f()},a+1),e.addEventListener(c,d)}function dd(e,t){let n=window.getComputedStyle(e),o=E=>(n[E]||"").split(", "),r=o(`${Ln}Delay`),i=o(`${Ln}Duration`),s=Xp(r,i),a=o(`${zr}Delay`),l=o(`${zr}Duration`),c=Xp(a,l),u=null,f=0,d=0;t===Ln?s>0&&(u=Ln,f=s,d=i.length):t===zr?c>0&&(u=zr,f=c,d=l.length):(f=Math.max(s,c),u=f>0?s>c?Ln:zr:null,d=u?u===Ln?i.length:l.length:0);let p=u===Ln&&/\b(?:transform|all)(?:,|$)/.test(o(`${Ln}Property`).toString());return{type:u,timeout:f,propCount:d,hasTransform:p}}function Xp(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((n,o)=>zp(n)+zp(e[o])))}function zp(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function rc(e){return(e?e.ownerDocument:document).body.offsetHeight}function o_(e,t,n){let o=e[jo];o&&(t=(t?[t,...o]:[...o]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}var Ls=Symbol("_vod"),lc=Symbol("_vsh"),hd={name:"show",beforeMount(e,{value:t},{transition:n}){e[Ls]=e.style.display==="none"?"":e.style.display,n&&t?n.beforeEnter(e):Gr(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:o}){!t!=!n&&(o?t?(o.beforeEnter(e),Gr(e,!0),o.enter(e)):o.leave(e,()=>{Gr(e,!1)}):Gr(e,t))},beforeUnmount(e,{value:t}){Gr(e,t)}};function Gr(e,t){e.style.display=t?e[Ls]:"none",e[lc]=!t}function r_(){hd.getSSRProps=({value:e})=>{if(!e)return{style:{display:"none"}}}}var md=Symbol("");function i_(e){let t=qe();if(!t)return;let n=(i=e(t.proxy))=>{Array.from(document.querySelectorAll(`[data-v-owner="${t.uid}"]`)).forEach(s=>$s(s,i))},o={uid:String(t.uid),update:n};Vo(()=>o.update=void 0),t.ut=(i,s)=>{i&&(i[Wo]=[s,o],gd(i),ic(i)),n()};let r=()=>{let i=e(t.proxy);t.ce?$s(t.ce,i):sc(t.subTree,i),n(i)};$l(()=>{Zt(r)}),Wr(()=>{Ho(r,Ie,{flush:"post"});let i=new MutationObserver(r);i.observe(t.subTree.el.parentNode,{childList:!0}),Kr(()=>i.disconnect())})}var Wo=Symbol("");function ic(e,t){let[n,o]=e[Wo],r;if(o.update)for(let i=e;i&&i!==n;i=i.nextSibling)i.nodeType===1&&(!t||(t===!0||t.has(i))&&(i.getAttribute("data-v-owner")||o.uid)===o.uid)&&(i.setAttribute("data-v-owner",o.uid),r=o.update);return r}function gd(e){let t=e.parentNode;if(t){let n=t[Wo];n||(n=t[Wo]=new Set,new MutationObserver(s_).observe(t,{childList:!0})),n.add(e)}}function s_(e,t){let n=e[0].target,o=n[Wo],r=new Set;for(let{addedNodes:s}of e)s.forEach(a=>r.add(a));let i=new Set;o.forEach(s=>{s.parentNode!==n?(o.delete(s),gd(s),i.add(ic(s,!0))):r.size&&i.add(ic(s,r))}),i.forEach(s=>s&&s()),o.size||(t.disconnect(),n[Wo]=void 0)}function sc(e,t){if(e.shapeFlag&128){let n=e.suspense;e=n.activeBranch,n.pendingBranch&&!n.isHydrating&&n.effects.push(()=>{sc(n.activeBranch,t)})}for(;e.component;)e=e.component.subTree;if(e.shapeFlag&1&&e.el)$s(e.el,t);else if(e.type===Ve)e.children.forEach(n=>sc(n,t));else if(e.type===hn){let{el:n,anchor:o}=e;for(;n&&($s(n,t),n!==o);)n=n.nextSibling}}function $s(e,t){if(e.nodeType===1){let n=e.style,o="";for(let r in t){let i=tl(t[r]);n.setProperty(`--${r}`,i),o+=`--${r}: ${i};`}n[md]=o}}var a_=/(?:^|;)\s*display\s*:/;function l_(e,t,n){let o=e.style,r=z(n),i=!1;if(n&&!r){if(t)if(z(t))for(let s of t.split(";")){let a=s.slice(0,s.indexOf(":")).trim();n[a]==null&&qr(o,a,"")}else for(let s in t)n[s]==null&&qr(o,s,"");for(let s in n){s==="display"&&(i=!0);let a=n[s];a!=null?f_(e,s,!z(t)&&t?t[s]:void 0,a)||qr(o,s,a):qr(o,s,"")}}else if(r){if(t!==n){let s=o[md];s&&(n+=";"+s),o.cssText=n,i=a_.test(n)}}else t&&e.removeAttribute("style");Ls in e&&((!r||t!==n)&&(e[Ls]=i?o.display:""),e[lc]&&(o.display="none"))}var Vs=/\s*!important$/;function qr(e,t,n){if(H(n))n.forEach(o=>qr(e,t,o));else if(n==null&&(n=""),t.startsWith("--"))Vs.test(n)?e.setProperty(t,n.replace(Vs,""),"important"):e.setProperty(t,n);else{let o=c_(e,t);Vs.test(n)?e.setProperty(ze(o),n.replace(Vs,""),"important"):e[o]=n}}var Gp=["Webkit","Moz","ms"],ec={};function c_(e,t){let n=ec[t];if(n)return n;let o=ce(t);if(o!=="filter"&&o in e)return ec[t]=o;o=Dt(o);for(let r=0;r<Gp.length;r++){let i=Gp[r]+o;if(i in e)return ec[t]=i}return t}function f_(e,t,n,o){return e.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&z(o)&&n===o}var qp="http://www.w3.org/1999/xlink";function Jp(e,t,n,o,r,i=eu(t)){o&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(qp,t.slice(6,t.length)):e.setAttributeNS(qp,t,n):n==null||i&&!Fi(n)?e.removeAttribute(t):e.setAttribute(t,i?"":De(n)?String(n):n)}function Yp(e,t,n,o,r){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?ld(n):n);return}let i=e.tagName;if(t==="value"&&i!=="PROGRESS"&&!i.includes("-")){let a=i==="OPTION"?e.getAttribute("value")||"":e.value,l=n==null?e.type==="checkbox"?"on":"":String(n);(a!==l||!("_value"in e))&&(e.value=l),n==null&&e.removeAttribute(t),e._value=n;return}let s=!1;if(n===""||n==null){let a=typeof e[t];a==="boolean"?n=Fi(n):n==null&&a==="string"?(n="",s=!0):a==="number"&&(n=0,s=!0)}try{e[t]=n}catch{}s&&e.removeAttribute(r||t)}function _n(e,t,n,o){e.addEventListener(t,n,o)}function u_(e,t,n,o){e.removeEventListener(t,n,o)}var Qp=Symbol("_vei");function p_(e,t,n,o,r=null){let i=e[Qp]||(e[Qp]={}),s=i[t];if(o&&s)s.value=o;else{let[a,l]=m_(t);if(o){let c=i[t]=E_(o,r);_n(e,a,c,l)}else s&&(u_(e,a,s,l),i[t]=void 0)}}var d_=/(Once|Passive|Capture)$/,h_=/^on:?(?:Once|Passive|Capture)$/;function m_(e){let t,n;for(;(n=e.match(d_))&&!h_.test(e);)t||(t={}),e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===":"?e.slice(3):ze(e.slice(2)),t]}var tc=0,g_=Promise.resolve(),v_=()=>tc||(g_.then(()=>tc=0),tc=Date.now());function E_(e,t){let n=o=>{if(!o._vts)o._vts=Date.now();else if(o._vts<=n.attached)return;let r=n.value;if(H(r)){let i=o.stopImmediatePropagation;o.stopImmediatePropagation=()=>{i.call(o),o._stopped=!0};let s=r.slice(),a=[o];for(let l=0;l<s.length&&!o._stopped;l++){let c=s[l];c&&Nt(c,t,5,a)}}else Nt(r,t,5,[o])};return n.value=e,n.attached=v_(),n}var Zp=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,vd=(e,t,n,o,r,i)=>{let s=r==="svg";t==="class"?o_(e,o,s):t==="style"?l_(e,n,o):zt(t)?Ao(t)||p_(e,t,n,o,i):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):__(e,t,o,s))?(Yp(e,t,o),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&Jp(e,t,o,s,i,t!=="value")):e._isVueCE&&(y_(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!z(o)))?Yp(e,ce(t),o,i,t):(t==="true-value"?e._trueValue=o:t==="false-value"&&(e._falseValue=o),Jp(e,t,o,s))};function __(e,t,n,o){if(o)return!!(t==="innerHTML"||t==="textContent"||t in e&&Zp(t)&&ee(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){let r=e.tagName;if(r==="IMG"||r==="VIDEO"||r==="CANVAS"||r==="SOURCE")return!1}return Zp(t)&&z(n)?!1:t in e}function y_(e,t){let n=e._def.props;if(!n)return!1;let o=ce(t);return Array.isArray(n)?n.some(r=>ce(r)===o):Object.keys(n).some(r=>ce(r)===o)}var ed={};function Ed(e,t,n){let o=at(e,t);Do(o)&&(o=J({},o,t));class r extends Fs{constructor(s){super(o,s,n)}}return r.def=o,r}var b_=((e,t)=>Ed(e,t,Dd)),N_=typeof HTMLElement<"u"?HTMLElement:class{},Fs=class e extends N_{constructor(t,n={},o=Yr){super(),this._def=t,this._props=n,this._createApp=o,this._isVueCE=!0,this._instance=null,this._app=null,this._nonce=this._def.nonce,this._connected=!1,this._resolved=!1,this._patching=!1,this._dirty=!1,this._numberProps=null,this._styleChildren=new WeakSet,this._styleAnchors=new WeakMap,this._ob=null,this.shadowRoot&&o!==Yr?this._root=this.shadowRoot:t.shadowRoot!==!1?(this.attachShadow(J({},t.shadowRootOptions,{mode:"open"})),this._root=this.shadowRoot):this._root=this}connectedCallback(){if(!this.isConnected)return;!this.shadowRoot&&!this._resolved&&this._parseSlots(),this._connected=!0;let t=this;for(;t=t&&(t.assignedSlot||t.parentNode||t.host);)if(t instanceof e){this._parent=t;break}this._instance||(this._resolved?this._mount(this._def):t&&t._pendingResolve?this._pendingResolve=t._pendingResolve.then(()=>{if(this._pendingResolve=void 0,this.isConnected)return this._resolveDef()}):this._resolveDef())}_setParent(t=this._parent){t&&(this._instance.parent=t._instance,this._inheritParentContext(t))}_inheritParentContext(t=this._parent){t&&this._app&&Object.setPrototypeOf(this._app._context.provides,t._instance.provides)}disconnectedCallback(){this._connected=!1,Br(()=>{this._connected||(this._ob&&(this._ob.disconnect(),this._ob=null),this._app&&this._app.unmount(),this._instance&&(this._instance.ce=void 0),this._app=this._instance=null,this._teleportTargets&&(this._teleportTargets.clear(),this._teleportTargets=void 0))})}_processMutations(t){for(let n of t)this._setAttr(n.attributeName)}_resolveDef(){if(this._pendingResolve)return this._pendingResolve;for(let o=0;o<this.attributes.length;o++)this._setAttr(this.attributes[o].name);this._ob=new MutationObserver(this._processMutations.bind(this)),this._ob.observe(this,{attributes:!0});let t=(o,r=!1)=>{this._resolved=!0,this._pendingResolve=void 0;let{props:i,styles:s}=o,a;if(i&&!H(i))for(let l in i){let c=i[l];(c===Number||c&&c.type===Number)&&(l in this._props&&(this._props[l]=Io(this._props[l])),(a||(a=Object.create(null)))[ce(l)]=!0)}this._numberProps=a,this._resolveProps(o),this.shadowRoot&&this._applyStyles(s),this._connected&&this._mount(o)},n=this._def.__asyncLoader;if(n)return this._pendingResolve=n().then(o=>{o.configureApp=this._def.configureApp,t(this._def=o,!0)}),this._pendingResolve;t(this._def)}_mount(t){this._app=this._createApp(t),this._inheritParentContext(),t.configureApp&&t.configureApp(this._app),this._app._ceVNode=this._createVNode(),this._app.mount(this._root);let n=this._instance&&this._instance.exposed;if(n)for(let o in n)le(this,o)||Object.defineProperty(this,o,{get:()=>to(n[o])})}_resolveProps(t){let{props:n}=t,o=H(n)?n:Object.keys(n||{});for(let r of Object.keys(this))r[0]!=="_"&&o.includes(r)&&this._setProp(r,this[r]);for(let r of o.map(ce))Object.defineProperty(this,r,{get(){return this._getProp(r)},set(i){this._setProp(r,i,!0,!this._patching)}})}_setAttr(t){if(t.startsWith("data-v-"))return;let n=this.hasAttribute(t),o=n?this.getAttribute(t):ed,r=ce(t);n&&this._numberProps&&this._numberProps[r]&&(o=Io(o)),this._setProp(r,o,!1,!0)}_getProp(t){return this._props[t]}_setProp(t,n,o=!0,r=!1){if(n!==this._props[t]&&(this._dirty=!0,n===ed?delete this._props[t]:(this._props[t]=n,t==="key"&&this._app&&(this._app._ceVNode.key=n)),r&&this._instance&&this._update(),o)){let i=this._ob;i&&(this._processMutations(i.takeRecords()),i.disconnect()),n===!0?this.setAttribute(ze(t),""):typeof n=="string"||typeof n=="number"?this.setAttribute(ze(t),n+""):n||this.removeAttribute(ze(t)),i&&i.observe(this,{attributes:!0})}}_update(){let t=this._createVNode();this._app&&(t.appContext=this._app._context),Ad(t,this._root)}_createVNode(){let t={};this.shadowRoot||(t.onVnodeMounted=t.onVnodeUpdated=this._renderSlots.bind(this));let n=be(this._def,J(t,this._props));return this._instance||(n.ce=o=>{this._instance=o,o.ce=this,o.isCE=!0;let r=(i,s)=>{this.dispatchEvent(new CustomEvent(i,Do(s[0])?J({detail:s},s[0]):{detail:s}))};o.emit=(i,...s)=>{r(i,s),ze(i)!==i&&r(ze(i),s)},this._setParent()}),n}_applyStyles(t,n,o){if(!t)return;if(n){if(n===this._def||this._styleChildren.has(n))return;this._styleChildren.add(n)}let r=this._nonce,i=this.shadowRoot,s=o?this._getStyleAnchor(o)||this._getStyleAnchor(this._def):this._getRootStyleInsertionAnchor(i),a=null;for(let l=t.length-1;l>=0;l--){let c=document.createElement("style");r&&c.setAttribute("nonce",r),c.textContent=t[l],i.insertBefore(c,a||s),a=c,l===0&&(o||this._styleAnchors.set(this._def,c),n&&this._styleAnchors.set(n,c))}}_getStyleAnchor(t){if(!t)return null;let n=this._styleAnchors.get(t);return n&&n.parentNode===this.shadowRoot?n:(n&&this._styleAnchors.delete(t),null)}_getRootStyleInsertionAnchor(t){for(let n=0;n<t.childNodes.length;n++){let o=t.childNodes[n];if(!(o instanceof HTMLStyleElement))return o}return null}_parseSlots(){let t=this._slots={},n;for(;n=this.firstChild;){let o=n.nodeType===1&&n.getAttribute("slot")||"default";(t[o]||(t[o]=[])).push(n),this.removeChild(n)}}_renderSlots(){let t=this._getSlots(),n=this._instance.type.__scopeId;for(let o=0;o<t.length;o++){let r=t[o],i=r.getAttribute("name")||"default",s=this._slots[i],a=r.parentNode;if(s)for(let l of s){if(n&&l.nodeType===1){let c=n+"-s",u=document.createTreeWalker(l,1);l.setAttribute(c,"");let f;for(;f=u.nextNode();)f.setAttribute(c,"")}a.insertBefore(l,r)}else for(;r.firstChild;)a.insertBefore(r.firstChild,r);a.removeChild(r)}}_getSlots(){let t=[this];this._teleportTargets&&t.push(...this._teleportTargets);let n=new Set;for(let o of t){let r=o.querySelectorAll("slot");for(let i=0;i<r.length;i++)n.add(r[i])}return Array.from(n)}_injectChildStyle(t,n){this._applyStyles(t.styles,t,n)}_beginPatch(){this._patching=!0,this._dirty=!1}_endPatch(){this._patching=!1,this._dirty&&this._instance&&this._update()}_hasShadowRoot(){return this._def.shadowRoot!==!1}_removeChildStyle(t){}};function _d(e){let t=qe(),n=t&&t.ce;return n||null}function S_(){let e=_d();return e&&e.shadowRoot}function x_(e="$style"){{let t=qe();if(!t)return te;let n=t.type.__cssModules;if(!n)return te;let o=n[e];return o||te}}var yd=new WeakMap,bd=new WeakMap,Us=Symbol("_moveCb"),td=Symbol("_enterCb"),ac=new WeakMap,T_=e=>(delete e.props.mode,e),w_=T_({name:"TransitionGroup",props:J({},ud,{tag:String,moveClass:String}),setup(e,{slots:t}){let n=qe(),o=ws(),r,i,s,a,l=()=>(a===void 0&&(a=r.length>0&&V_(r[0].el,n.vnode.el,nd(e))),a);return Cs(()=>{if(ac.delete(n),!l()){r=[],s=void 0;return}let c=nd(e);r.forEach(C_);let u=s&&R_(s,n.vnode.el);s=void 0,r.forEach(d=>A_(d,u));let f=r.filter(D_);rc(n.vnode.el),f.forEach(d=>{let p=d.el,E=p.style;tn(p,c),E.transform=E.webkitTransform=E.transitionDuration="";let m=p[Us]=S=>{S&&S.target!==p||(!S||S.propertyName.endsWith("transform"))&&(p.removeEventListener("transitionend",m),p[Us]=null,$n(p,c))};p.addEventListener("transitionend",m)}),r=[]}),()=>{let c=Q(e),u=pd(c),f=c.tag||Ve;if(r=[],a=void 0,i)for(let d=0;d<i.length;d++){let p=i[d];p.el&&p.el instanceof Element&&!p.el[lc]&&(r.push(p),Pt(p,so(p,u,o,n)),yd.set(p,Hs(p.el)))}i=t.default?Hr(t.default()):[];for(let d=0;d<i.length;d++){let p=i[d];p.key!=null&&Pt(p,so(p,u,o,n))}return r.length&&(s=I_(n),ac.set(n,l)),be(f,null,i)}}}),O_=w_;function C_(e){let t=e.el;t[Us]&&t[Us](),t[td]&&t[td]()}function nd(e){return e.moveClass||`${e.name||"v"}-move`}function A_(e,t){bd.set(e,Hs(e.el,t))}function D_(e){let t=yd.get(e),n=bd.get(e),o=t.left-n.left,r=t.top-n.top;if(o||r){let i=e.el,s=i.style,a=i.getBoundingClientRect(),l=1,c=1;return i.offsetWidth&&(l=a.width/i.offsetWidth),i.offsetHeight&&(c=a.height/i.offsetHeight),(!Number.isFinite(l)||l===0)&&(l=1),(!Number.isFinite(c)||c===0)&&(c=1),Math.abs(l-1)<.01&&(l=1),Math.abs(c-1)<.01&&(c=1),s.transform=s.webkitTransform=`translate(${o/l}px,${r/c}px)`,s.transitionDuration="0s",e}}function Hs(e,t){let n=e.getBoundingClientRect();return{left:n.left-(t?t.left:0),top:n.top-(t?t.top:0)}}function I_(e){let t;for(let n=e.parent;n;n=n.parent){let o=ac.get(n);if(o){let r=k_(n.vnode.el,e.vnode.el);r&&(t||(t=[])).push(J(Hs(r),{item:r,willMove:o}))}}return t}function k_(e,t){let n=e.nodeType===1?e:e.parentNode;for(;t&&t.parentNode!==n;)t=t.parentNode;if(t&&t.nodeType===1)return t}function R_(e,t){let n=e.find(o=>o.willMove()&&o.item.contains(t));return n&&Hs(n.item,n)}function V_(e,t,n){let o=e.cloneNode(),r=e[jo];r&&r.forEach(a=>{a.split(/\s+/).forEach(l=>l&&o.classList.remove(l))}),n.split(/\s+/).forEach(a=>a&&o.classList.add(a)),o.style.display="none";let i=t.nodeType===1?t:t.parentNode;i.appendChild(o);let{hasTransform:s}=dd(o);return i.removeChild(o),s}var Fn=e=>{let t=e.props["onUpdate:modelValue"]||!1;return H(t)?n=>In(t,n):t};function P_(e){e.target.composing=!0}function od(e){let t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}var St=Symbol("_assign"),Ps=Symbol("_initialValue");function nc(e,t,n){return t&&(e=e.trim()),n&&(e=qn(e)),e}var Bs={created(e,{modifiers:{lazy:t,trim:n,number:o}},r){e.parentNode&&(e.type==="text"?e[Ps]=e.defaultValue.replace(/[\r\n]/g,""):e.type==="textarea"&&(e[Ps]=e.defaultValue.replace(/\r\n?/g,`
`))),e[St]=Fn(r);let i=o||r.props&&r.props.type==="number";_n(e,t?"change":"input",s=>{s.target.composing||e[St](nc(e.value,n,i))}),(n||i)&&_n(e,"change",()=>{e.value=nc(e.value,n,i)}),t||(_n(e,"compositionstart",P_),_n(e,"compositionend",od),_n(e,"change",od))},mounted(e,{value:t,modifiers:{trim:n,number:o}}){let r=t??"",i=e[Ps];delete e[Ps],i!==void 0&&(e.type==="text"||e.type==="textarea")&&e.value!==i?e[St](nc(e.value,n,o)):e.value=r},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:o,trim:r,number:i}},s){if(e[St]=Fn(s),e.composing)return;let a=(i||e.type==="number")&&!/^0\d/.test(e.value)?qn(e.value):e.value,l=t??"";if(a===l)return;let c=e.getRootNode();(c instanceof Document||c instanceof ShadowRoot)&&c.activeElement===e&&e.type!=="range"&&(o&&t===n||r&&e.value.trim()===l)||(e.value=l)}},cc={deep:!0,created(e,t,n){e[St]=Fn(n),_n(e,"change",()=>{let o=e._modelValue,r=Ko(e),i=e.checked,s=e[St];if(H(o)){let a=yr(o,r),l=a!==-1;if(i&&!l)s(o.concat(r));else if(!i&&l){let c=[...o];c.splice(a,1),s(c)}}else if(At(o)){let a=new Set(o);i?a.add(r):a.delete(r),s(a)}else s(Sd(e,i))})},mounted:rd,beforeUpdate(e,t,n){e[St]=Fn(n),rd(e,t,n)}};function rd(e,{value:t,oldValue:n},o){e._modelValue=t;let r;if(H(t))r=yr(t,o.props.value)>-1;else if(At(t))r=t.has(o.props.value);else{if(t===n)return;r=rt(t,Sd(e,!0))}e.checked!==r&&(e.checked=r)}var fc={created(e,{value:t},n){e.checked=rt(t,n.props.value),e[St]=Fn(n),_n(e,"change",()=>{e[St](Ko(e))})},beforeUpdate(e,{value:t,oldValue:n},o){e[St]=Fn(o),t!==n&&(e.checked=rt(t,o.props.value))}},Nd={deep:!0,created(e,{value:t,modifiers:{number:n}},o){e._modelValue=t,_n(e,"change",()=>{let r=Array.prototype.filter.call(e.options,l=>l.selected).map(l=>n?qn(Ko(l)):Ko(l)),i=e.multiple,s=i?At(e._modelValue)?new Set(r):r:r[0],a=e._pendingValue=[i,i?H(s)?r.slice():r:s];try{e[St](s)}finally{Br(()=>{e._pendingValue===a&&(e._pendingValue=void 0)})}}),e[St]=Fn(o)},mounted(e,{value:t,modifiers:{number:n}}){id(e,t,n)},beforeUpdate(e,{value:t},n){e._modelValue=t,e[St]=Fn(n)},updated(e,{value:t,modifiers:{number:n}}){let o=e._pendingValue;e._pendingValue=void 0,(!o||o[0]!==e.multiple||!M_(t,o[1],o[0]))&&id(e,t,n)}};function M_(e,t,n){if(!n)return rt(e,t);if(H(e))return rt(e,t);if(At(e)){if(e.size!==t.length)return!1;for(let o of t)if(!e.has(o))return!1;return!0}return!1}function id(e,t,n=!1){let o=e.multiple,r=H(t);if(!(o&&!r&&!At(t))){for(let i=0,s=e.options.length;i<s;i++){let a=e.options[i],l=Ko(a);if(o)if(r){let c=typeof l;c==="string"||c==="number"?a.selected=t.some(u=>String(u)===String(l)):a.selected=yr(t,l)>-1}else a.selected=t.has(l)||n&&typeof l=="string"&&t.has(qn(l));else if(rt(Ko(a),t)){e.selectedIndex!==i&&(e.selectedIndex=i);return}}!o&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function Ko(e){return"_value"in e?e._value:e.value}function Sd(e,t){let n=t?"_trueValue":"_falseValue";return n in e?e[n]:t}var xd={created(e,t,n){Ms(e,t,n,null,"created")},mounted(e,t,n){Ms(e,t,n,null,"mounted")},beforeUpdate(e,t,n,o){Ms(e,t,n,o,"beforeUpdate")},updated(e,t,n,o){Ms(e,t,n,o,"updated")}};function Td(e,t){switch(e){case"SELECT":return Nd;case"TEXTAREA":return Bs;default:switch(t){case"checkbox":return cc;case"radio":return fc;default:return Bs}}}function Ms(e,t,n,o,r){let s=Td(e.tagName,n.props&&n.props.type)[r];s&&s(e,t,n,o)}function L_(){Bs.getSSRProps=({value:e})=>({value:e}),fc.getSSRProps=({value:e},t)=>{if(t.props&&rt(t.props.value,e))return{checked:!0}},cc.getSSRProps=({value:e},t)=>{if(H(e)){if(t.props&&yr(e,t.props.value)>-1)return{checked:!0}}else if(At(e)){if(t.props&&e.has(t.props.value))return{checked:!0}}else if(e)return{checked:!0}},xd.getSSRProps=(e,t)=>{if(typeof t.type!="string")return;let n=Td(t.type.toUpperCase(),t.props&&t.props.type);if(n.getSSRProps)return n.getSSRProps(e,t)}}var $_=["ctrl","shift","alt","meta"],F_={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>$_.some(n=>e[`${n}Key`]&&!t.includes(n))},U_=(e,t)=>{if(!e)return e;let n=e._withMods||(e._withMods={}),o=t.join(".");return n[o]||(n[o]=((r,...i)=>{for(let s=0;s<t.length;s++){let a=F_[t[s]];if(a&&a(r,t))return}return e(r,...i)}))},B_={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},H_=(e,t)=>{let n=e._withKeys||(e._withKeys={}),o=t.join(".");return n[o]||(n[o]=(r=>{if(!("key"in r))return;let i=ze(r.key);if(t.some(s=>s===i||B_[s]===i))return e(r)}))},wd=J({patchProp:vd},cd),Jr,sd=!1;function Od(){return Jr||(Jr=Xl(wd))}function Cd(){return Jr=sd?Jr:zl(wd),sd=!0,Jr}var Ad=((...e)=>{Od().render(...e)}),j_=((...e)=>{Cd().hydrate(...e)}),Yr=((...e)=>{let t=Od().createApp(...e),{mount:n}=t;return t.mount=o=>{let r=kd(o);if(!r)return;let i=t._component;!ee(i)&&!i.render&&!i.template&&(i.template=r.innerHTML),r.nodeType===1&&(r.textContent="");let s=n(r,!1,Id(r));return r instanceof Element&&(r.removeAttribute("v-cloak"),r.setAttribute("data-v-app","")),s},t}),Dd=((...e)=>{let t=Cd().createApp(...e),{mount:n}=t;return t.mount=o=>{let r=kd(o);if(r)return n(r,!0,Id(r))},t});function Id(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function kd(e){return z(e)?document.querySelector(e):e}var ad=!1,W_=()=>{ad||(ad=!0,L_(),r_())};var ei=Symbol(""),Zr=Symbol(""),Sc=Symbol(""),qs=Symbol(""),Jd=Symbol(""),vo=Symbol(""),Yd=Symbol(""),Qd=Symbol(""),xc=Symbol(""),Tc=Symbol(""),ii=Symbol(""),wc=Symbol(""),Zd=Symbol(""),Oc=Symbol(""),Cc=Symbol(""),Ac=Symbol(""),Dc=Symbol(""),Ic=Symbol(""),kc=Symbol(""),eh=Symbol(""),th=Symbol(""),si=Symbol(""),Js=Symbol(""),Rc=Symbol(""),Vc=Symbol(""),ti=Symbol(""),ai=Symbol(""),Pc=Symbol(""),hc=Symbol(""),K_=Symbol(""),mc=Symbol(""),Ys=Symbol(""),X_=Symbol(""),z_=Symbol(""),Mc=Symbol(""),G_=Symbol(""),q_=Symbol(""),Lc=Symbol(""),nh=Symbol(""),Xo={[ei]:"Fragment",[Zr]:"Teleport",[Sc]:"Suspense",[qs]:"KeepAlive",[Jd]:"BaseTransition",[vo]:"openBlock",[Yd]:"createBlock",[Qd]:"createElementBlock",[xc]:"createVNode",[Tc]:"createElementVNode",[ii]:"createCommentVNode",[wc]:"createTextVNode",[Zd]:"createStaticVNode",[Oc]:"resolveComponent",[Cc]:"resolveDynamicComponent",[Ac]:"resolveDirective",[Dc]:"resolveFilter",[Ic]:"withDirectives",[kc]:"renderList",[eh]:"renderSlot",[th]:"createSlots",[si]:"toDisplayString",[Js]:"mergeProps",[Rc]:"normalizeClass",[Vc]:"normalizeStyle",[ti]:"normalizeProps",[ai]:"guardReactiveProps",[Pc]:"toHandlers",[hc]:"camelize",[K_]:"capitalize",[mc]:"toHandlerKey",[Ys]:"setBlockTracking",[X_]:"pushScopeId",[z_]:"popScopeId",[Mc]:"withCtx",[G_]:"unref",[q_]:"isRef",[Lc]:"withMemo",[nh]:"isMemoSame"};function oh(e){Object.getOwnPropertySymbols(e).forEach(t=>{Xo[t]=e[t]})}var Tt={start:{line:1,column:1,offset:0},end:{line:1,column:1,offset:0},source:""};function J_(e,t=""){return{type:0,source:t,children:e,helpers:new Set,components:[],directives:[],hoists:[],imports:[],cached:[],temps:0,codegenNode:void 0,loc:Tt}}function ni(e,t,n,o,r,i,s,a=!1,l=!1,c=!1,u=Tt){return e&&(a?(e.helper(vo),e.helper(qo(e.inSSR,c))):e.helper(Go(e.inSSR,c)),s&&e.helper(Ic)),{type:13,tag:t,props:n,children:o,patchFlag:r,dynamicProps:i,directives:s,isBlock:a,disableTracking:l,isComponent:c,loc:u}}function mo(e,t=Tt){return{type:17,loc:t,elements:e}}function Mt(e,t=Tt){return{type:15,loc:t,properties:e}}function Ce(e,t){return{type:16,loc:Tt,key:z(e)?Y(e,!0):e,value:t}}function Y(e,t=!1,n=Tt,o=0){return{type:4,loc:n,content:e,isStatic:t,constType:t?3:o}}function Lt(e,t=Tt){return{type:8,loc:t,children:e}}function Le(e,t=[],n=Tt){return{type:14,loc:n,callee:e,arguments:t}}function zo(e,t=void 0,n=!1,o=!1,r=Tt){return{type:18,params:e,returns:t,newline:n,isSlot:o,loc:r}}function gc(e,t,n,o=!0){return{type:19,test:e,consequent:t,alternate:n,newline:o,loc:Tt}}function Y_(e,t,n=!1,o=!1){return{type:20,index:e,value:t,needPauseTracking:n,inVOnce:o,needArraySpread:!1,loc:Tt}}function Q_(e){return{type:21,body:e,loc:Tt}}function Go(e,t){return e||t?xc:Tc}function qo(e,t){return e||t?Yd:Qd}function $c(e,{helper:t,removeHelper:n,inSSR:o}){e.isBlock||(e.isBlock=!0,n(Go(o,e.isComponent)),t(vo),t(qo(o,e.isComponent)))}var Rd=new Uint8Array([123,123]),Vd=new Uint8Array([125,125]);function Pd(e){return e>=97&&e<=122||e>=65&&e<=90}function xt(e){return e===32||e===10||e===9||e===12||e===13}function Un(e){return e===47||e===62||xt(e)}function Qs(e){let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}var Je={Cdata:new Uint8Array([67,68,65,84,65,91]),CdataEnd:new Uint8Array([93,93,62]),CommentEnd:new Uint8Array([45,45,62]),ScriptEnd:new Uint8Array([60,47,115,99,114,105,112,116]),StyleEnd:new Uint8Array([60,47,115,116,121,108,101]),TitleEnd:new Uint8Array([60,47,116,105,116,108,101]),TextareaEnd:new Uint8Array([60,47,116,101,120,116,97,114,101,97])},vc=class{constructor(t,n){this.stack=t,this.cbs=n,this.state=1,this.buffer="",this.sectionStart=0,this.index=0,this.entityStart=0,this.baseState=1,this.inRCDATA=!1,this.inXML=!1,this.inVPre=!1,this.newlines=[],this.mode=0,this.delimiterOpen=Rd,this.delimiterClose=Vd,this.delimiterIndex=-1,this.currentSequence=void 0,this.sequenceIndex=0}get inSFCRoot(){return this.mode===2&&this.stack.length===0}reset(){this.state=1,this.mode=0,this.buffer="",this.sectionStart=0,this.index=0,this.baseState=1,this.inRCDATA=!1,this.currentSequence=void 0,this.newlines.length=0,this.delimiterOpen=Rd,this.delimiterClose=Vd}getPos(t){let n=1,o=t+1,r=this.newlines.length,i=-1;if(r>100){let s=-1,a=r;for(;s+1<a;){let l=s+a>>>1;this.newlines[l]<t?s=l:a=l}i=s}else for(let s=r-1;s>=0;s--)if(t>this.newlines[s]){i=s;break}return i>=0&&(n=i+2,o=t-this.newlines[i]),{column:o,line:n,offset:t}}peek(){return this.buffer.charCodeAt(this.index+1)}stateText(t){t===60?(this.index>this.sectionStart&&this.cbs.ontext(this.sectionStart,this.index),this.state=5,this.sectionStart=this.index):!this.inVPre&&t===this.delimiterOpen[0]&&(this.state=2,this.delimiterIndex=0,this.stateInterpolationOpen(t))}stateInterpolationOpen(t){if(t===this.delimiterOpen[this.delimiterIndex])if(this.delimiterIndex===this.delimiterOpen.length-1){let n=this.index+1-this.delimiterOpen.length;n>this.sectionStart&&this.cbs.ontext(this.sectionStart,n),this.state=3,this.sectionStart=n}else this.delimiterIndex++;else this.inRCDATA?(this.state=32,this.stateInRCDATA(t)):(this.state=1,this.stateText(t))}stateInterpolation(t){t===this.delimiterClose[0]&&(this.state=4,this.delimiterIndex=0,this.stateInterpolationClose(t))}stateInterpolationClose(t){t===this.delimiterClose[this.delimiterIndex]?this.delimiterIndex===this.delimiterClose.length-1?(this.cbs.oninterpolation(this.sectionStart,this.index+1),this.inRCDATA?this.state=32:this.state=1,this.sectionStart=this.index+1):this.delimiterIndex++:(this.state=3,this.stateInterpolation(t))}stateSpecialStartSequence(t){let n=this.sequenceIndex===this.currentSequence.length;if(!(n?Un(t):(t|32)===this.currentSequence[this.sequenceIndex]))this.inRCDATA=!1;else if(!n){this.sequenceIndex++;return}this.sequenceIndex=0,this.state=6,this.stateInTagName(t)}stateInRCDATA(t){if(this.sequenceIndex===this.currentSequence.length){if(t===62||xt(t)){let n=this.index-this.currentSequence.length;if(this.sectionStart<n){let o=this.index;this.index=n,this.cbs.ontext(this.sectionStart,n),this.index=o}this.sectionStart=n+2,this.stateInClosingTagName(t),this.inRCDATA=!1;return}this.sequenceIndex=0}(t|32)===this.currentSequence[this.sequenceIndex]?this.sequenceIndex+=1:this.sequenceIndex===0?this.currentSequence===Je.TitleEnd||this.currentSequence===Je.TextareaEnd&&!this.inSFCRoot?!this.inVPre&&t===this.delimiterOpen[0]&&(this.state=2,this.delimiterIndex=0,this.stateInterpolationOpen(t)):this.fastForwardTo(60)&&(this.sequenceIndex=1):this.sequenceIndex=+(t===60)}stateCDATASequence(t){t===Je.Cdata[this.sequenceIndex]?++this.sequenceIndex===Je.Cdata.length&&(this.state=28,this.currentSequence=Je.CdataEnd,this.sequenceIndex=0,this.sectionStart=this.index+1):(this.sequenceIndex=0,this.state=23,this.stateInDeclaration(t))}fastForwardTo(t){for(;++this.index<this.buffer.length;){let n=this.buffer.charCodeAt(this.index);if(n===10&&this.newlines.push(this.index),n===t)return!0}return this.index=this.buffer.length-1,!1}stateInCommentLike(t){t===this.currentSequence[this.sequenceIndex]?++this.sequenceIndex===this.currentSequence.length&&(this.currentSequence===Je.CdataEnd?this.cbs.oncdata(this.sectionStart,this.index-2):this.cbs.oncomment(this.sectionStart,this.index-2),this.sequenceIndex=0,this.sectionStart=this.index+1,this.state=1):this.sequenceIndex===0?this.fastForwardTo(this.currentSequence[0])&&(this.sequenceIndex=1):t!==this.currentSequence[this.sequenceIndex-1]&&(this.sequenceIndex=0)}startSpecial(t,n){this.enterRCDATA(t,n),this.state=31}enterRCDATA(t,n){this.inRCDATA=!0,this.currentSequence=t,this.sequenceIndex=n}stateBeforeTagName(t){t===33?(this.state=22,this.sectionStart=this.index+1):t===63?(this.state=24,this.sectionStart=this.index+1):Pd(t)?(this.sectionStart=this.index,this.mode===0?this.state=6:this.inSFCRoot?this.state=34:this.inXML?this.state=6:t===116?this.state=30:this.state=t===115?29:6):t===47?this.state=8:(this.state=1,this.stateText(t))}stateInTagName(t){Un(t)&&this.handleTagName(t)}stateInSFCRootTagName(t){if(Un(t)){let n=this.buffer.slice(this.sectionStart,this.index);n!=="template"&&this.enterRCDATA(Qs("</"+n),0),this.handleTagName(t)}}handleTagName(t){this.cbs.onopentagname(this.sectionStart,this.index),this.sectionStart=-1,this.state=11,this.stateBeforeAttrName(t)}stateBeforeClosingTagName(t){xt(t)||(t===62?(this.state=1,this.sectionStart=this.index+1):(this.state=Pd(t)?9:27,this.sectionStart=this.index))}stateInClosingTagName(t){(t===62||xt(t))&&(this.cbs.onclosetag(this.sectionStart,this.index),this.sectionStart=-1,this.state=10,this.stateAfterClosingTagName(t))}stateAfterClosingTagName(t){t===62&&(this.state=1,this.sectionStart=this.index+1)}stateBeforeAttrName(t){t===62?(this.cbs.onopentagend(this.index),this.inRCDATA?this.state=32:this.state=1,this.sectionStart=this.index+1):t===47?this.state=7:t===60&&this.peek()===47?(this.cbs.onopentagend(this.index),this.state=5,this.sectionStart=this.index):xt(t)||this.handleAttrStart(t)}handleAttrStart(t){t===118&&this.peek()===45?(this.state=13,this.sectionStart=this.index):t===46||t===58||t===64||t===35?(this.cbs.ondirname(this.index,this.index+1),this.state=14,this.sectionStart=this.index+1):(this.state=12,this.sectionStart=this.index)}stateInSelfClosingTag(t){t===62?(this.cbs.onselfclosingtag(this.index),this.state=1,this.sectionStart=this.index+1,this.inRCDATA=!1):xt(t)||(this.state=11,this.stateBeforeAttrName(t))}stateInAttrName(t){(t===61||Un(t))&&(this.cbs.onattribname(this.sectionStart,this.index),this.handleAttrNameEnd(t))}stateInDirName(t){t===61||Un(t)?(this.cbs.ondirname(this.sectionStart,this.index),this.handleAttrNameEnd(t)):t===58?(this.cbs.ondirname(this.sectionStart,this.index),this.state=14,this.sectionStart=this.index+1):t===46&&(this.cbs.ondirname(this.sectionStart,this.index),this.state=16,this.sectionStart=this.index+1)}stateInDirArg(t){t===61||Un(t)?(this.cbs.ondirarg(this.sectionStart,this.index),this.handleAttrNameEnd(t)):t===91?this.state=15:t===46&&(this.cbs.ondirarg(this.sectionStart,this.index),this.state=16,this.sectionStart=this.index+1)}stateInDynamicDirArg(t){t===93?this.state=14:(t===61||Un(t))&&(this.cbs.ondirarg(this.sectionStart,this.index+1),this.handleAttrNameEnd(t))}stateInDirModifier(t){t===61||Un(t)?(this.cbs.ondirmodifier(this.sectionStart,this.index),this.handleAttrNameEnd(t)):t===46&&(this.cbs.ondirmodifier(this.sectionStart,this.index),this.sectionStart=this.index+1)}handleAttrNameEnd(t){this.sectionStart=this.index,this.state=17,this.cbs.onattribnameend(this.index),this.stateAfterAttrName(t)}stateAfterAttrName(t){t===61?this.state=18:t===47||t===62?(this.cbs.onattribend(0,this.sectionStart),this.sectionStart=-1,this.state=11,this.stateBeforeAttrName(t)):xt(t)||(this.cbs.onattribend(0,this.sectionStart),this.handleAttrStart(t))}stateBeforeAttrValue(t){t===34?(this.state=19,this.sectionStart=this.index+1):t===39?(this.state=20,this.sectionStart=this.index+1):xt(t)||(this.sectionStart=this.index,this.state=21,this.stateInAttrValueNoQuotes(t))}handleInAttrValue(t,n){(t===n||this.fastForwardTo(n))&&(this.cbs.onattribdata(this.sectionStart,this.index),this.sectionStart=-1,this.cbs.onattribend(n===34?3:2,this.index+1),this.state=11)}stateInAttrValueDoubleQuotes(t){this.handleInAttrValue(t,34)}stateInAttrValueSingleQuotes(t){this.handleInAttrValue(t,39)}stateInAttrValueNoQuotes(t){xt(t)||t===62?(this.cbs.onattribdata(this.sectionStart,this.index),this.sectionStart=-1,this.cbs.onattribend(1,this.index),this.state=11,this.stateBeforeAttrName(t)):(t===39||t===60||t===61||t===96)&&this.cbs.onerr(18,this.index)}stateBeforeDeclaration(t){t===91?(this.state=26,this.sequenceIndex=0):this.state=t===45?25:23}stateInDeclaration(t){(t===62||this.fastForwardTo(62))&&(this.state=1,this.sectionStart=this.index+1)}stateInProcessingInstruction(t){(t===62||this.fastForwardTo(62))&&(this.cbs.onprocessinginstruction(this.sectionStart,this.index),this.state=1,this.sectionStart=this.index+1)}stateBeforeComment(t){t===45?(this.state=28,this.currentSequence=Je.CommentEnd,this.sequenceIndex=2,this.sectionStart=this.index+1):this.state=23}stateInSpecialComment(t){(t===62||this.fastForwardTo(62))&&(this.cbs.oncomment(this.sectionStart,this.index),this.state=1,this.sectionStart=this.index+1)}stateBeforeSpecialS(t){t===Je.ScriptEnd[3]?this.startSpecial(Je.ScriptEnd,4):t===Je.StyleEnd[3]?this.startSpecial(Je.StyleEnd,4):(this.state=6,this.stateInTagName(t))}stateBeforeSpecialT(t){t===Je.TitleEnd[3]?this.startSpecial(Je.TitleEnd,4):t===Je.TextareaEnd[3]?this.startSpecial(Je.TextareaEnd,4):(this.state=6,this.stateInTagName(t))}startEntity(){}stateInEntity(){}parse(t){for(this.buffer=t;this.index<this.buffer.length;){let n=this.buffer.charCodeAt(this.index);switch(n===10&&this.state!==33&&this.newlines.push(this.index),this.state){case 1:{this.stateText(n);break}case 2:{this.stateInterpolationOpen(n);break}case 3:{this.stateInterpolation(n);break}case 4:{this.stateInterpolationClose(n);break}case 31:{this.stateSpecialStartSequence(n);break}case 32:{this.stateInRCDATA(n);break}case 26:{this.stateCDATASequence(n);break}case 19:{this.stateInAttrValueDoubleQuotes(n);break}case 12:{this.stateInAttrName(n);break}case 13:{this.stateInDirName(n);break}case 14:{this.stateInDirArg(n);break}case 15:{this.stateInDynamicDirArg(n);break}case 16:{this.stateInDirModifier(n);break}case 28:{this.stateInCommentLike(n);break}case 27:{this.stateInSpecialComment(n);break}case 11:{this.stateBeforeAttrName(n);break}case 6:{this.stateInTagName(n);break}case 34:{this.stateInSFCRootTagName(n);break}case 9:{this.stateInClosingTagName(n);break}case 5:{this.stateBeforeTagName(n);break}case 17:{this.stateAfterAttrName(n);break}case 20:{this.stateInAttrValueSingleQuotes(n);break}case 18:{this.stateBeforeAttrValue(n);break}case 8:{this.stateBeforeClosingTagName(n);break}case 10:{this.stateAfterClosingTagName(n);break}case 29:{this.stateBeforeSpecialS(n);break}case 30:{this.stateBeforeSpecialT(n);break}case 21:{this.stateInAttrValueNoQuotes(n);break}case 7:{this.stateInSelfClosingTag(n);break}case 23:{this.stateInDeclaration(n);break}case 22:{this.stateBeforeDeclaration(n);break}case 25:{this.stateBeforeComment(n);break}case 24:{this.stateInProcessingInstruction(n);break}case 33:{this.stateInEntity();break}}this.index++}this.cleanup(),this.finish()}cleanup(){this.sectionStart!==this.index&&(this.state===1||this.state===32&&this.sequenceIndex===0?(this.cbs.ontext(this.sectionStart,this.index),this.sectionStart=this.index):(this.state===19||this.state===20||this.state===21)&&(this.cbs.onattribdata(this.sectionStart,this.index),this.sectionStart=this.index))}finish(){this.handleTrailingData(),this.cbs.onend()}handleTrailingData(){let t=this.buffer.length;this.sectionStart>=t||(this.state===28?this.currentSequence===Je.CdataEnd?this.cbs.oncdata(this.sectionStart,t):this.cbs.oncomment(this.sectionStart,t):this.state===6||this.state===11||this.state===18||this.state===17||this.state===12||this.state===13||this.state===14||this.state===15||this.state===16||this.state===20||this.state===19||this.state===21||this.state===9||this.cbs.ontext(this.sectionStart,t))}emitCodePoint(t,n){}};function Md(e,{compatConfig:t}){let n=t&&t[e];return e==="MODE"?n||3:n}function go(e,t){let n=Md("MODE",t),o=Md(e,t);return n===3?o===!0:o!==!1}function Jo(e,t,n,...o){return go(e,t)}function Fc(e){throw e}function rh(e){}function ye(e,t,n,o){let r=`https://vuejs.org/error-reference/#compiler-${e}`,i=new SyntaxError(String(r));return i.code=e,i.loc=t,i}var Qe=e=>e.type===4&&e.isStatic;function ih(e){switch(e){case"Teleport":case"teleport":return Zr;case"Suspense":case"suspense":return Sc;case"KeepAlive":case"keep-alive":return qs;case"BaseTransition":case"base-transition":return Jd}}var Z_=/^$|^\d|[^\$\w\xA0-\uFFFF]/,Uc=e=>!Z_.test(e),sh=/[A-Za-z_$\xA0-\uFFFF]/,ey=/[\.\?\w$\xA0-\uFFFF]/,ty=/\s+[.[]\s*|\s*[.[]\s+/g,ah=e=>e.type===4?e.content:e.loc.source,ny=e=>{let t=ah(e).trim().replace(ty,a=>a.trim()),n=0,o=[],r=0,i=0,s=null;for(let a=0;a<t.length;a++){let l=t.charAt(a);switch(n){case 0:if(l==="[")o.push(n),n=1,r++;else if(l==="(")o.push(n),n=2,i++;else if(!(a===0?sh:ey).test(l))return!1;break;case 1:l==="'"||l==='"'||l==="`"?(o.push(n),n=3,s=l):l==="["?r++:l==="]"&&(--r||(n=o.pop()));break;case 2:if(l==="'"||l==='"'||l==="`")o.push(n),n=3,s=l;else if(l==="(")i++;else if(l===")"){if(a===t.length-1)return!1;--i||(n=o.pop())}break;case 3:l===s&&(n=o.pop(),s=null);break}}return!r&&!i};var lh=ny,oy=/^\s*(?:async\s*)?(?:\([^)]*?\)|[\w$_]+)\s*(?::[^=]+)?=>|^\s*(?:async\s+)?function(?:\s+[\w$]+)?\s*\(/,ry=e=>oy.test(ah(e));var iy=ry;function ct(e,t,n=!1){for(let o=0;o<e.props.length;o++){let r=e.props[o];if(r.type===7&&(n||r.exp)&&(z(t)?r.name===t:t.test(r.name)))return r}}function li(e,t,n=!1,o=!1){for(let r=0;r<e.props.length;r++){let i=e.props[r];if(i.type===6){if(n)continue;if(i.name===t&&(i.value||o))return i}else if(i.name==="bind"&&(i.exp||o)&&Hn(i.arg,t))return i}}function Hn(e,t){return!!(e&&Qe(e)&&e.content===t)}function ch(e){return e.props.some(t=>t.type===7&&t.name==="bind"&&(!t.arg||t.arg.type!==4||!t.arg.isStatic))}function pc(e){return e.type===5||e.type===2}function Ld(e){return e.type===7&&e.name==="pre"}function sy(e){return e.type===7&&e.name==="slot"}function Zs(e){return e.type===1&&e.tagType===3}function ea(e){return e.type===1&&e.tagType===2}var ay=new Set([ti,ai]);function Bc(e,t=[]){if(e&&!z(e)&&e.type===14){let n=e.callee;if(!z(n)&&ay.has(n))return Bc(e.arguments[0],t.concat(e))}return[e,t]}function ta(e,t,n){if(e.type!==13&&ly(e,t))return;let o,r=e.type===13?e.props:e.arguments[2],i=[],s;if(r&&!z(r)&&r.type===14){let a=Bc(r);r=a[0],i=a[1],s=i[i.length-1]}if(r==null||z(r))o=Mt([t]);else if(r.type===14){let a=r.arguments[0];!z(a)&&a.type===15?Ec(t,a)||a.properties.unshift(t):r.callee===Pc?o=Le(n.helper(Js),[Mt([t]),r]):r.arguments.unshift(Mt([t])),!o&&(o=r)}else r.type===15?(Ec(t,r)||r.properties.unshift(t),o=r):(o=Le(n.helper(Js),[Mt([t]),r]),s&&s.callee===ai&&(s=i[i.length-2]));e.type===13?s?s.arguments[0]=o:e.props=o:s?s.arguments[0]=o:e.arguments[2]=o}function ly(e,t){var n,o,r;if(t.key.type!==4||t.key.content!=="key")return!1;let i=e.arguments[2];if(i&&!z(i)){let[s]=Bc(i);if(s&&!z(s)&&s.type===15&&Ec(t,s))return!0}return(n=e.arguments)[2]||(n[2]="{}"),(o=e.arguments)[3]||(o[3]="undefined"),(r=e.arguments)[4]||(r[4]="undefined"),e.arguments[5]=t.value,!0}function Ec(e,t){let n=!1;if(e.key.type===4){let o=e.key.content;n=t.properties.some(r=>r.key.type===4&&r.key.content===o)}return n}function oi(e,t){return`_${t}_${e.replace(/[^\w]/g,(n,o)=>n==="-"?"_":e.charCodeAt(o).toString())}`}function cy(e){return e.type===14&&e.callee===Lc?e.arguments[1].returns:e}var fy=/([\s\S]*?)\s+(?:in|of)\s+(\S[\s\S]*)/;function fh(e){for(let t=0;t<e.length;t++)if(!xt(e.charCodeAt(t)))return!1;return!0}function Hc(e){return e.type===2&&fh(e.content)||e.type===12&&Hc(e.content)}function oa(e){return e.type===3||Hc(e)}var uh={parseMode:"base",ns:0,delimiters:["{{","}}"],getNamespace:()=>0,isVoidTag:Dn,isPreTag:Dn,isIgnoreNewlineTag:Dn,isCustomElement:Dn,onError:Fc,onWarn:rh,comments:!1,prefixIdentifiers:!1},ue=uh,ri=null,Nn="",Ye=null,oe=null,lt="",bn=-1,po=-1,jc=0,Bn=!1,_c=null,Ne=[],we=new vc(Ne,{onerr:yn,ontext(e,t){js(Xe(e,t),e,t)},ontextentity(e,t,n){js(e,t,n)},oninterpolation(e,t){if(Bn)return js(Xe(e,t),e,t);let n=e+we.delimiterOpen.length,o=t-we.delimiterClose.length;for(;xt(Nn.charCodeAt(n));)n++;for(;xt(Nn.charCodeAt(o-1));)o--;let r=Xe(n,o);r.includes("&")&&(r=ue.decodeEntities(r,!1)),yc({type:5,content:Xs(r,!1,Me(n,o)),loc:Me(e,t)})},onopentagname(e,t){let n=Xe(e,t);Ye={type:1,tag:n,ns:ue.getNamespace(n,Ne[0],ue.ns),tagType:0,props:[],children:[],loc:Me(e-1,t),codegenNode:void 0}},onopentagend(e){Fd(e)},onclosetag(e,t){let n=Xe(e,t);if(!ue.isVoidTag(n)){let o=!1;for(let r=0;r<Ne.length;r++)if(Ne[r].tag.toLowerCase()===n.toLowerCase()){o=!0,r>0&&yn(24,Ne[0].loc.start.offset);for(let s=0;s<=r;s++){let a=Ne.shift();Ks(a,t,s<r)}break}o||yn(23,ph(e,60))}},onselfclosingtag(e){let t=Ye.tag;Ye.isSelfClosing=!0,Fd(e),Ne[0]&&Ne[0].tag===t&&Ks(Ne.shift(),e)},onattribname(e,t){oe={type:6,name:Xe(e,t),nameLoc:Me(e,t),value:void 0,loc:Me(e)}},ondirname(e,t){let n=Xe(e,t),o=n==="."||n===":"?"bind":n==="@"?"on":n==="#"?"slot":n.slice(2);if(!Bn&&o===""&&yn(26,e),Bn||o==="")oe={type:6,name:n,nameLoc:Me(e,t),value:void 0,loc:Me(e)};else if(oe={type:7,name:o,rawName:n,exp:void 0,arg:void 0,modifiers:n==="."?[Y("prop")]:[],loc:Me(e)},o==="pre"){Bn=we.inVPre=!0,_c=Ye;let r=Ye.props;for(let i=0;i<r.length;i++)r[i].type===7&&(r[i]=yy(r[i]))}},ondirarg(e,t){if(e===t)return;let n=Xe(e,t);if(Bn&&!Ld(oe))oe.name+=n,ho(oe.nameLoc,t);else{let o=n[0]!=="[";oe.arg=Xs(o?n:n.slice(1,-1),o,Me(e,t),o?3:0)}},ondirmodifier(e,t){let n=Xe(e,t);if(Bn&&!Ld(oe))oe.name+="."+n,ho(oe.nameLoc,t);else if(oe.name==="slot"){let o=oe.arg;o&&(o.content+="."+n,ho(o.loc,t))}else{let o=Y(n,!0,Me(e,t));oe.modifiers.push(o)}},onattribdata(e,t){lt+=Xe(e,t),bn<0&&(bn=e),po=t},onattribentity(e,t,n){lt+=e,bn<0&&(bn=t),po=n},onattribnameend(e){let t=oe.loc.start.offset,n=Xe(t,e);oe.type===7&&(oe.rawName=n),Ye.props.some(o=>(o.type===7?o.rawName:o.name)===n)&&yn(2,t)},onattribend(e,t){if(Ye&&oe){if(ho(oe.loc,t),e!==0)if(lt.includes("&")&&(lt=ue.decodeEntities(lt,!0)),oe.type===6)oe.name==="class"&&(lt=hh(lt).trim()),e===1&&!lt&&yn(13,t),oe.value={type:2,content:lt,loc:e===1?Me(bn,po):Me(bn-1,po+1)},we.inSFCRoot&&Ye.tag==="template"&&oe.name==="lang"&&lt&&lt!=="html"&&we.enterRCDATA(Qs("</template"),0);else{let n=0;oe.exp=Xs(lt,!1,Me(bn,po),0,n),oe.name==="for"&&(oe.forParseResult=py(oe.exp));let o=-1;oe.name==="bind"&&(o=oe.modifiers.findIndex(r=>r.content==="sync"))>-1&&Jo("COMPILER_V_BIND_SYNC",ue,oe.loc,oe.arg.loc.source)&&(oe.name="model",oe.modifiers.splice(o,1))}(oe.type!==7||oe.name!=="pre")&&Ye.props.push(oe)}lt="",bn=po=-1},oncomment(e,t){ue.comments&&yc({type:3,content:Xe(e,t),loc:Me(e-4,t+3)})},onend(){let e=Nn.length;for(let t=0;t<Ne.length;t++)Ks(Ne[t],e-1),yn(24,Ne[t].loc.start.offset)},oncdata(e,t){(Ne[0]?Ne[0].ns:ue.ns)!==0?js(Xe(e,t),e,t):yn(1,e-9)},onprocessinginstruction(e){(Ne[0]?Ne[0].ns:ue.ns)===0&&yn(21,e-1)}}),$d=/,([^,\}\]]*)(?:,([^,\}\]]*))?$/,uy=/^\(|\)$/g;function py(e){let t=e.loc,n=e.content,o=n.match(fy);if(!o)return;let[,r,i]=o,s=(f,d,p=!1)=>{let E=t.start.offset+d,m=E+f.length;return Xs(f,!1,Me(E,m),0,p?1:0)},a={source:s(i.trim(),n.indexOf(i,r.length)),value:void 0,key:void 0,index:void 0,finalized:!1},l=r.trim().replace(uy,"").trim(),c=r.indexOf(l),u=l.match($d);if(u){l=l.replace($d,"").trim();let f=u[1].trim(),d;if(f&&(d=n.indexOf(f,c+l.length),a.key=s(f,d,!0)),u[2]){let p=u[2].trim();p&&(a.index=s(p,n.indexOf(p,a.key?d+f.length:c+l.length),!0))}}return l&&(a.value=s(l,c,!0)),a}function Xe(e,t){return Nn.slice(e,t)}function Fd(e){we.inSFCRoot&&(Ye.innerLoc=Me(e+1,e+1)),yc(Ye);let{tag:t,ns:n}=Ye;n===0&&ue.isPreTag(t)&&jc++,ue.isVoidTag(t)?Ks(Ye,e):(Ne.unshift(Ye),(n===1||n===2)&&(we.inXML=!0)),Ye=null}function js(e,t,n){{let i=Ne[0]&&Ne[0].tag;i!=="script"&&i!=="style"&&e.includes("&")&&(e=ue.decodeEntities(e,!1))}let o=Ne[0]||ri,r=o.children[o.children.length-1];r&&r.type===2?(r.content+=e,ho(r.loc,n)):o.children.push({type:2,content:e,loc:Me(t,n)})}function Ks(e,t,n=!1){n?ho(e.loc,ph(t,60)):ho(e.loc,dy(t,62)+1),we.inSFCRoot&&(e.children.length?e.innerLoc.end=J({},e.children[e.children.length-1].loc.end):e.innerLoc.end=J({},e.innerLoc.start),e.innerLoc.source=Xe(e.innerLoc.start.offset,e.innerLoc.end.offset));let{tag:o,ns:r,children:i}=e;if(Bn||(o==="slot"?e.tagType=2:Ud(e)?e.tagType=3:my(e)&&(e.tagType=1)),we.inRCDATA||(e.children=dh(i)),r===0&&ue.isIgnoreNewlineTag(o)){let s=i[0];s&&s.type===2&&(s.content=s.content.replace(/^\r?\n/,""))}r===0&&ue.isPreTag(o)&&jc--,_c===e&&(Bn=we.inVPre=!1,_c=null),we.inXML&&(Ne[0]?Ne[0].ns:ue.ns)===0&&(we.inXML=!1);{let s=e.props;if(!we.inSFCRoot&&go("COMPILER_NATIVE_TEMPLATE",ue)&&e.tag==="template"&&!Ud(e)){let l=Ne[0]||ri,c=l.children.indexOf(e);l.children.splice(c,1,...e.children)}let a=s.find(l=>l.type===6&&l.name==="inline-template");a&&Jo("COMPILER_INLINE_TEMPLATE",ue,a.loc)&&e.children.length&&(a.value={type:2,content:Xe(e.children[0].loc.start.offset,e.children[e.children.length-1].loc.end.offset),loc:a.loc})}}function dy(e,t){let n=e;for(;Nn.charCodeAt(n)!==t&&n<Nn.length-1;)n++;return n}function ph(e,t){let n=e;for(;Nn.charCodeAt(n)!==t&&n>=0;)n--;return n}var hy=new Set(["if","else","else-if","for","slot"]);function Ud({tag:e,props:t}){if(e==="template"){for(let n=0;n<t.length;n++)if(t[n].type===7&&hy.has(t[n].name))return!0}return!1}function my({tag:e,props:t}){if(ue.isCustomElement(e))return!1;if(e==="component"||gy(e.charCodeAt(0))||ih(e)||ue.isBuiltInComponent&&ue.isBuiltInComponent(e)||ue.isNativeTag&&!ue.isNativeTag(e))return!0;for(let n=0;n<t.length;n++){let o=t[n];if(o.type===6){if(o.name==="is"&&o.value){if(o.value.content.startsWith("vue:"))return!0;if(Jo("COMPILER_IS_ON_ELEMENT",ue,o.loc))return!0}}else if(o.name==="bind"&&Hn(o.arg,"is")&&Jo("COMPILER_IS_ON_ELEMENT",ue,o.loc))return!0}return!1}function gy(e){return e>64&&e<91}var vy=/\r\n/g;function dh(e){let t=ue.whitespace!=="preserve",n=!1;for(let o=0;o<e.length;o++){let r=e[o];if(r.type===2)if(jc)r.content=r.content.replace(vy,`
`);else if(fh(r.content)){let i=e[o-1]&&e[o-1].type,s=e[o+1]&&e[o+1].type;!i||!s||t&&(i===3&&(s===3||s===1)||i===1&&(s===3||s===1&&Ey(r.content)))?(n=!0,e[o]=null):r.content=" "}else t&&(r.content=hh(r.content))}return n?e.filter(Boolean):e}function Ey(e){for(let t=0;t<e.length;t++){let n=e.charCodeAt(t);if(n===10||n===13)return!0}return!1}function hh(e){let t="",n=!1;for(let o=0;o<e.length;o++)xt(e.charCodeAt(o))?n||(t+=" ",n=!0):(t+=e[o],n=!1);return t}function yc(e){(Ne[0]||ri).children.push(e)}function Me(e,t){return{start:we.getPos(e),end:t==null?t:we.getPos(t),source:t==null?t:Xe(e,t)}}function _y(e){return{start:J({},e.start),end:J({},e.end),source:e.source}}function ho(e,t){e.end=we.getPos(t),e.source=Xe(e.start.offset,t)}function yy(e){let t={type:6,name:e.rawName,nameLoc:Me(e.loc.start.offset,e.loc.start.offset+e.rawName.length),value:void 0,loc:e.loc};if(e.exp){let n=e.exp.loc;n.end.offset<e.loc.end.offset&&(n.start.offset--,n.start.column--,n.end.offset++,n.end.column++),t.value={type:2,content:e.exp.content,loc:n}}return t}function Xs(e,t=!1,n,o=0,r=0){return Y(e,t,n,o)}function yn(e,t,n){ue.onError(ye(e,Me(t,t),void 0,n))}function by(){we.reset(),Ye=null,oe=null,lt="",bn=-1,po=-1,Ne.length=0}function mh(e,t){if(by(),Nn=e,ue=J({},uh),t){let r;for(r in t)t[r]!=null&&(ue[r]=t[r])}we.mode=ue.parseMode==="html"?1:ue.parseMode==="sfc"?2:0,we.inXML=ue.ns===1||ue.ns===2;let n=t&&t.delimiters;n&&(we.delimiterOpen=Qs(n[0]),we.delimiterClose=Qs(n[1]));let o=ri=J_([],e);return we.parse(Nn),o.loc=Me(0,e.length),o.children=dh(o.children),ri=null,o}function Ny(e,t){zs(e,void 0,t,!!gh(e))}function gh(e){let t=e.children.filter(n=>n.type!==3);return t.length===1&&t[0].type===1&&!ea(t[0])?t[0]:null}function zs(e,t,n,o=!1,r=!1){let{children:i}=e,s=[];for(let u=0;u<i.length;u++){let f=i[u];if(f.type===1&&f.tagType===0){let d=o?0:ft(f,n);if(d>0){if(d>=2){f.codegenNode.patchFlag=-1,s.push(f);continue}}else{let p=f.codegenNode;if(p.type===13){let E=p.patchFlag;if((E===void 0||E===512||E===1)&&Eh(f,n)>=2){let m=_h(f);m&&(p.props=n.hoist(m))}p.dynamicProps&&(p.dynamicProps=n.hoist(p.dynamicProps))}}}else if(f.type===12&&(o?0:ft(f,n))>=2){f.codegenNode.type===14&&f.codegenNode.arguments.length>0&&f.codegenNode.arguments.push("-1"),s.push(f);continue}if(f.type===1){let d=f.tagType===1;d&&n.scopes.vSlot++,zs(f,e,n,!1,r),d&&n.scopes.vSlot--}else if(f.type===11)zs(f,e,n,f.children.length===1,!0);else if(f.type===9)for(let d=0;d<f.branches.length;d++)zs(f.branches[d],e,n,f.branches[d].children.length===1,r)}let a=!1;if(s.length===i.length&&e.type===1){if(e.tagType===0&&e.codegenNode&&e.codegenNode.type===13&&H(e.codegenNode.children))e.codegenNode.children=l(mo(e.codegenNode.children)),a=!0;else if(e.tagType===1&&e.codegenNode&&e.codegenNode.type===13&&e.codegenNode.children&&!H(e.codegenNode.children)&&e.codegenNode.children.type===15){let u=c(e.codegenNode,"default");u&&(u.returns=l(mo(u.returns)),a=!0)}else if(e.tagType===3&&t&&t.type===1&&t.tagType===1&&t.codegenNode&&t.codegenNode.type===13&&t.codegenNode.children&&!H(t.codegenNode.children)&&t.codegenNode.children.type===15){let u=ct(e,"slot",!0),f=u&&u.arg&&c(t.codegenNode,u.arg);f&&(f.returns=l(mo(f.returns)),a=!0)}}if(!a)for(let u of s)u.codegenNode=n.cache(u.codegenNode);function l(u){let f=n.cache(u);return f.needArraySpread=!0,f}function c(u,f){if(u.children&&!H(u.children)&&u.children.type===15){let d=u.children.properties.find(p=>p.key===f||p.key.content===f);return d&&d.value}}s.length&&n.transformHoist&&n.transformHoist(i,n,e)}function ft(e,t){let{constantCache:n}=t;switch(e.type){case 1:if(e.tagType!==0)return 0;let o=n.get(e);if(o!==void 0)return o;let r=e.codegenNode;if(r.type!==13||r.isBlock&&e.tag!=="svg"&&e.tag!=="foreignObject"&&e.tag!=="math")return 0;if(r.patchFlag===void 0){let s=3,a=Eh(e,t);if(a===0)return n.set(e,0),0;a<s&&(s=a);for(let l=0;l<e.children.length;l++){let c=ft(e.children[l],t);if(c===0)return n.set(e,0),0;c<s&&(s=c)}if(s>1)for(let l=0;l<e.props.length;l++){let c=e.props[l];if(c.type===7&&c.name==="bind"&&c.exp){let u=ft(c.exp,t);if(u===0)return n.set(e,0),0;u<s&&(s=u)}}if(r.isBlock){for(let l=0;l<e.props.length;l++)if(e.props[l].type===7)return n.set(e,0),0;t.removeHelper(vo),t.removeHelper(qo(t.inSSR,r.isComponent)),r.isBlock=!1,t.helper(Go(t.inSSR,r.isComponent))}return n.set(e,s),s}else return n.set(e,0),0;case 2:case 3:return 3;case 9:case 11:case 10:return 0;case 5:case 12:return ft(e.content,t);case 4:return e.constType;case 8:let i=3;for(let s=0;s<e.children.length;s++){let a=e.children[s];if(z(a)||De(a))continue;let l=ft(a,t);if(l===0)return 0;l<i&&(i=l)}return i;case 20:return 2;default:return 0}}var Sy=new Set([Rc,Vc,ti,ai]);function vh(e,t){if(e.type===14&&!z(e.callee)&&Sy.has(e.callee)){let n=e.arguments[0];if(n.type===4)return ft(n,t);if(n.type===14)return vh(n,t)}return 0}function Eh(e,t){let n=3,o=_h(e);if(o&&o.type===15){let{properties:r}=o;for(let i=0;i<r.length;i++){let{key:s,value:a}=r[i],l=ft(s,t);if(l===0)return l;l<n&&(n=l);let c;if(a.type===4?c=ft(a,t):a.type===14?c=vh(a,t):c=0,c===0)return c;c<n&&(n=c)}}return n}function _h(e){let t=e.codegenNode;if(t.type===13)return t.props}function xy(e,{filename:t="",prefixIdentifiers:n=!1,hoistStatic:o=!1,hmr:r=!1,cacheHandlers:i=!1,nodeTransforms:s=[],directiveTransforms:a={},transformHoist:l=null,isBuiltInComponent:c=Ie,isCustomElement:u=Ie,expressionPlugins:f=[],scopeId:d=null,slotted:p=!0,ssr:E=!1,inSSR:m=!1,ssrCssVars:S="",bindingMetadata:T=te,inline:b=!1,isTS:v=!1,onError:y=Fc,onWarn:g=rh,compatConfig:D}){let I=t.replace(/\?.*$/,"").match(/([^/\\]+)\.\w+$/),x={filename:t,selfName:I&&Dt(ce(I[1])),prefixIdentifiers:n,hoistStatic:o,hmr:r,cacheHandlers:i,nodeTransforms:s,directiveTransforms:a,transformHoist:l,isBuiltInComponent:c,isCustomElement:u,expressionPlugins:f,scopeId:d,slotted:p,ssr:E,inSSR:m,ssrCssVars:S,bindingMetadata:T,inline:b,isTS:v,onError:y,onWarn:g,compatConfig:D,root:e,helpers:new Map,components:new Set,directives:new Set,hoists:[],imports:[],cached:[],constantCache:new WeakMap,vForMemoKeyedNodes:new WeakSet,temps:0,identifiers:Object.create(null),scopes:{vFor:0,vSlot:0,vPre:0,vOnce:0},parent:null,grandParent:null,currentNode:e,childIndex:0,inVOnce:!1,helper(N){let C=x.helpers.get(N)||0;return x.helpers.set(N,C+1),N},removeHelper(N){let C=x.helpers.get(N);if(C){let P=C-1;P?x.helpers.set(N,P):x.helpers.delete(N)}},helperString(N){return`_${Xo[x.helper(N)]}`},replaceNode(N){x.parent.children[x.childIndex]=x.currentNode=N},removeNode(N){let C=x.parent.children,P=N?C.indexOf(N):x.currentNode?x.childIndex:-1;!N||N===x.currentNode?(x.currentNode=null,x.onNodeRemoved()):x.childIndex>P&&(x.childIndex--,x.onNodeRemoved()),x.parent.children.splice(P,1)},onNodeRemoved:Ie,addIdentifiers(N){},removeIdentifiers(N){},hoist(N){z(N)&&(N=Y(N)),x.hoists.push(N);let C=Y(`_hoisted_${x.hoists.length}`,!1,N.loc,2);return C.hoisted=N,C},cache(N,C=!1,P=!1){let w=Y_(x.cached.length,N,C,P);return x.cached.push(w),w}};return x.filters=new Set,x}function Ty(e,t){let n=xy(e,t);ra(e,n),t.hoistStatic&&Ny(e,n),t.ssr||wy(e,n),e.helpers=new Set([...n.helpers.keys()]),e.components=[...n.components],e.directives=[...n.directives],e.imports=n.imports,e.hoists=n.hoists,e.temps=n.temps,e.cached=n.cached,e.transformed=!0,e.filters=[...n.filters]}function wy(e,t){let{helper:n}=t,{children:o}=e;if(o.length===1){let r=gh(e);if(r&&r.codegenNode){let i=r.codegenNode;i.type===13&&$c(i,t),e.codegenNode=i}else e.codegenNode=o[0]}else if(o.length>1){let r=64;e.codegenNode=ni(t,n(ei),void 0,e.children,r,void 0,void 0,!0,void 0,!1)}}function Oy(e,t){let n=0,o=()=>{n--};for(;n<e.children.length;n++){let r=e.children[n];z(r)||(t.grandParent=t.parent,t.parent=e,t.childIndex=n,t.onNodeRemoved=o,ra(r,t))}}function ra(e,t){t.currentNode=e;let{nodeTransforms:n}=t,o=[];for(let i=0;i<n.length;i++){let s=n[i](e,t);if(s&&(H(s)?o.push(...s):o.push(s)),t.currentNode)e=t.currentNode;else return}switch(e.type){case 3:t.ssr||t.helper(ii);break;case 5:t.ssr||t.helper(si);break;case 9:for(let i=0;i<e.branches.length;i++)ra(e.branches[i],t);break;case 10:case 11:case 1:case 0:Oy(e,t);break}t.currentNode=e;let r=o.length;for(;r--;)o[r]()}function yh(e,t){let n=z(e)?o=>o===e:o=>e.test(o);return(o,r)=>{if(o.type===1){let{props:i}=o;if(o.tagType===3&&i.some(sy))return;let s=[];for(let a=0;a<i.length;a++){let l=i[a];if(l.type===7&&n(l.name)){i.splice(a,1),a--;let c=t(o,l,r);c&&s.push(c)}}return s}}}var ia="/*@__PURE__*/",bh=e=>`${Xo[e]}: _${Xo[e]}`;function Cy(e,{mode:t="function",prefixIdentifiers:n=t==="module",sourceMap:o=!1,filename:r="template.vue.html",scopeId:i=null,optimizeImports:s=!1,runtimeGlobalName:a="Vue",runtimeModuleName:l="vue",ssrRuntimeModuleName:c="vue/server-renderer",ssr:u=!1,isTS:f=!1,inSSR:d=!1}){let p={mode:t,prefixIdentifiers:n,sourceMap:o,filename:r,scopeId:i,optimizeImports:s,runtimeGlobalName:a,runtimeModuleName:l,ssrRuntimeModuleName:c,ssr:u,isTS:f,inSSR:d,source:e.source,code:"",column:1,line:1,offset:0,indentLevel:0,pure:!1,map:void 0,helper(m){return`_${Xo[m]}`},push(m,S=-2,T){p.code+=m},indent(){E(++p.indentLevel)},deindent(m=!1){m?--p.indentLevel:E(--p.indentLevel)},newline(){E(p.indentLevel)}};function E(m){p.push(`
`+"  ".repeat(m),0)}return p}function Ay(e,t={}){let n=Cy(e,t);t.onContextCreated&&t.onContextCreated(n);let{mode:o,push:r,prefixIdentifiers:i,indent:s,deindent:a,newline:l,scopeId:c,ssr:u}=n,f=Array.from(e.helpers),d=f.length>0,p=!i&&o!=="module";Dy(e,n);let m=u?"ssrRender":"render",T=(u?["_ctx","_push","_parent","_attrs"]:["_ctx","_cache"]).join(", ");if(r(`function ${m}(${T}) {`),s(),p&&(r("with (_ctx) {"),s(),d&&(r(`const { ${f.map(bh).join(", ")} } = _Vue
`,-1),l())),e.components.length&&(dc(e.components,"component",n),(e.directives.length||e.temps>0)&&l()),e.directives.length&&(dc(e.directives,"directive",n),e.temps>0&&l()),e.filters&&e.filters.length&&(l(),dc(e.filters,"filter",n),l()),e.temps>0){r("let ");for(let b=0;b<e.temps;b++)r(`${b>0?", ":""}_temp${b}`)}return(e.components.length||e.directives.length||e.temps)&&(r(`
`,0),l()),u||r("return "),e.codegenNode?Ze(e.codegenNode,n):r("null"),p&&(a(),r("}")),a(),r("}"),{ast:e,code:n.code,preamble:"",map:n.map?n.map.toJSON():void 0}}function Dy(e,t){let{ssr:n,prefixIdentifiers:o,push:r,newline:i,runtimeModuleName:s,runtimeGlobalName:a,ssrRuntimeModuleName:l}=t,c=a,u=Array.from(e.helpers);if(u.length>0&&(r(`const _Vue = ${c}
`,-1),e.hoists.length)){let f=[xc,Tc,ii,wc,Zd].filter(d=>u.includes(d)).map(bh).join(", ");r(`const { ${f} } = _Vue
`,-1)}Iy(e.hoists,t),i(),r("return ")}function dc(e,t,{helper:n,push:o,newline:r,isTS:i}){let s=n(t==="filter"?Dc:t==="component"?Oc:Ac);for(let a=0;a<e.length;a++){let l=e[a],c=l.endsWith("__self");c&&(l=l.slice(0,-6)),o(`const ${oi(l,t)} = ${s}(${JSON.stringify(l)}${c?", true":""})${i?"!":""}`),a<e.length-1&&r()}}function Iy(e,t){if(!e.length)return;t.pure=!0;let{push:n,newline:o}=t;o();for(let r=0;r<e.length;r++){let i=e[r];i&&(n(`const _hoisted_${r+1} = `),Ze(i,t),o())}t.pure=!1}function Wc(e,t){let n=e.length>3||!1;t.push("["),n&&t.indent(),ci(e,t,n),n&&t.deindent(),t.push("]")}function ci(e,t,n=!1,o=!0){let{push:r,newline:i}=t;for(let s=0;s<e.length;s++){let a=e[s];z(a)?r(a,-3):H(a)?Wc(a,t):Ze(a,t),s<e.length-1&&(n?(o&&r(","),i()):o&&r(", "))}}function Ze(e,t){if(z(e)){t.push(e,-3);return}if(De(e)){t.push(t.helper(e));return}switch(e.type){case 1:case 9:case 11:Ze(e.codegenNode,t);break;case 2:ky(e,t);break;case 4:Nh(e,t);break;case 5:Ry(e,t);break;case 12:Ze(e.codegenNode,t);break;case 8:Sh(e,t);break;case 3:Py(e,t);break;case 13:My(e,t);break;case 14:$y(e,t);break;case 15:Fy(e,t);break;case 17:Uy(e,t);break;case 18:By(e,t);break;case 19:Hy(e,t);break;case 20:jy(e,t);break;case 21:ci(e.body,t,!0,!1);break;case 22:break;case 23:break;case 24:break;case 25:break;case 26:break;case 10:break;default:}}function ky(e,t){t.push(JSON.stringify(e.content),-3,e)}function Nh(e,t){let{content:n,isStatic:o}=e;t.push(o?JSON.stringify(n):n,-3,e)}function Ry(e,t){let{push:n,helper:o,pure:r}=t;r&&n(ia),n(`${o(si)}(`),Ze(e.content,t),n(")")}function Sh(e,t){for(let n=0;n<e.children.length;n++){let o=e.children[n];z(o)?t.push(o,-3):Ze(o,t)}}function Vy(e,t){let{push:n}=t;if(e.type===8)n("["),Sh(e,t),n("]");else if(e.isStatic){let o=Uc(e.content)?e.content:JSON.stringify(e.content);n(o,-2,e)}else n(`[${e.content}]`,-3,e)}function Py(e,t){let{push:n,helper:o,pure:r}=t;r&&n(ia),n(`${o(ii)}(${JSON.stringify(e.content)})`,-3,e)}function My(e,t){let{push:n,helper:o,pure:r}=t,{tag:i,props:s,children:a,patchFlag:l,dynamicProps:c,directives:u,isBlock:f,disableTracking:d,isComponent:p}=e,E;l&&(E=String(l)),u&&n(o(Ic)+"("),f&&n(`(${o(vo)}(${d?"true":""}), `),r&&n(ia);let m=f?qo(t.inSSR,p):Go(t.inSSR,p);n(o(m)+"(",-2,e),ci(Ly([i,s,a,E,c]),t),n(")"),f&&n(")"),u&&(n(", "),Ze(u,t),n(")"))}function Ly(e){let t=e.length;for(;t--&&e[t]==null;);return e.slice(0,t+1).map(n=>n||"null")}function $y(e,t){let{push:n,helper:o,pure:r}=t,i=z(e.callee)?e.callee:o(e.callee);r&&n(ia),n(i+"(",-2,e),ci(e.arguments,t),n(")")}function Fy(e,t){let{push:n,indent:o,deindent:r,newline:i}=t,{properties:s}=e;if(!s.length){n("{}",-2,e);return}let a=s.length>1||!1;n(a?"{":"{ "),a&&o();for(let l=0;l<s.length;l++){let{key:c,value:u}=s[l];Vy(c,t),n(": "),Ze(u,t),l<s.length-1&&(n(","),i())}a&&r(),n(a?"}":" }")}function Uy(e,t){Wc(e.elements,t)}function By(e,t){let{push:n,indent:o,deindent:r}=t,{params:i,returns:s,body:a,newline:l,isSlot:c}=e;c&&n(`_${Xo[Mc]}(`),n("(",-2,e),H(i)?ci(i,t):i&&Ze(i,t),n(") => "),(l||a)&&(n("{"),o()),s?(l&&n("return "),H(s)?Wc(s,t):Ze(s,t)):a&&Ze(a,t),(l||a)&&(r(),n("}")),c&&(e.isNonScopedSlot&&n(", undefined, true"),n(")"))}function Hy(e,t){let{test:n,consequent:o,alternate:r,newline:i}=e,{push:s,indent:a,deindent:l,newline:c}=t;if(n.type===4){let f=!Uc(n.content);f&&s("("),Nh(n,t),f&&s(")")}else s("("),Ze(n,t),s(")");i&&a(),t.indentLevel++,i||s(" "),s("? "),Ze(o,t),t.indentLevel--,i&&c(),i||s(" "),s(": ");let u=r.type===19;u||t.indentLevel++,Ze(r,t),u||t.indentLevel--,i&&l(!0)}function jy(e,t){let{push:n,helper:o,indent:r,deindent:i,newline:s}=t,{needPauseTracking:a,needArraySpread:l}=e;l&&n("[...("),n(`_cache[${e.index}] || (`),a&&(r(),n(`${o(Ys)}(-1`),e.inVOnce&&n(", true"),n("),"),s(),n("(")),n(`_cache[${e.index}] = `),Ze(e.value,t),a&&(n(`).cacheIndex = ${e.index},`),s(),n(`${o(Ys)}(1),`),s(),n(`_cache[${e.index}]`),i()),n(")"),l&&n(")]")}var NS=new RegExp("\\b"+"arguments,await,break,case,catch,class,const,continue,debugger,default,delete,do,else,export,extends,finally,for,function,if,import,let,new,return,super,switch,throw,try,var,void,while,with,yield".split(",").join("\\b|\\b")+"\\b");var Wy=yh(/^(?:if|else|else-if)$/,(e,t,n)=>Ky(e,t,n,(o,r,i)=>{let s=n.parent.children,a=s.indexOf(o),l=0;for(;a-->=0;){let c=s[a];c&&c.type===9&&(l+=c.branches.length)}return()=>{if(i)o.codegenNode=Hd(r,l,n);else{let c=Xy(o.codegenNode);c.alternate=Hd(r,l+o.branches.length-1,n)}}}));function Ky(e,t,n,o){if(t.name!=="else"&&(!t.exp||!t.exp.content.trim())){let r=t.exp?t.exp.loc:e.loc;n.onError(ye(28,t.loc)),t.exp=Y("true",!1,r)}if(t.name==="if"){let r=Bd(e,t),i={type:9,loc:_y(e.loc),branches:[r]};if(n.replaceNode(i),o)return o(i,r,!0)}else{let r=n.parent.children,i=[],s=r.indexOf(e);for(;s-->=-1;){let a=r[s];if(a&&oa(a)){n.removeNode(a);continue}if(a&&a.type===9){(t.name==="else-if"||t.name==="else")&&a.branches[a.branches.length-1].condition===void 0&&n.onError(ye(30,e.loc)),n.removeNode();let l=Bd(e,t);a.branches.push(l);let c=o&&o(a,l,!1);ra(l,n),c&&c(),n.currentNode=null}else n.onError(ye(30,e.loc));break}}}function Bd(e,t){let n=e.tagType===3;return{type:10,loc:e.loc,condition:t.name==="else"?void 0:t.exp,children:n&&!ct(e,"for")?e.children:[e],userKey:li(e,"key"),isTemplateIf:n}}function Hd(e,t,n){return e.condition?gc(e.condition,jd(e,t,n),Le(n.helper(ii),['""',"true"])):jd(e,t,n)}function jd(e,t,n){let{helper:o}=n,r=Ce("key",Y(`${t}`,!1,Tt,2)),{children:i}=e,s=i[0];if(i.length!==1||s.type!==1)if(i.length===1&&s.type===11){let l=s.codegenNode;return ta(l,r,n),l}else return ni(n,o(ei),Mt([r]),i,64,void 0,void 0,!0,!1,!1,e.loc);else{let l=s.codegenNode,c=cy(l);return c.type===13&&$c(c,n),ta(c,r,n),l}}function Xy(e){for(;;)if(e.type===19)if(e.alternate.type===19)e=e.alternate;else return e;else e.type===20&&(e=e.value)}var zy=yh("for",(e,t,n)=>{let{helper:o,removeHelper:r}=n;return Gy(e,t,n,i=>{let s=Le(o(kc),[i.source]),a=Zs(e),l=ct(e,"memo"),c=li(e,"key",!1,!0);c&&c.type;let u=c&&(c.type===6?c.value?Y(c.value.content,!0):void 0:c.exp),f=u?Ce("key",u):null,d=i.source.type===4&&i.source.constType>0,p=d?64:c?128:256;return i.codegenNode=ni(n,o(ei),void 0,s,p,void 0,void 0,!0,!d,!1,e.loc),()=>{var E;let m,{children:S}=i,T=S.length!==1||S[0].type!==1,b=ea(e)?e:a&&e.children.length===1&&ea(e.children[0])?e.children[0]:null;if(b)m=b.codegenNode,a&&f&&ta(m,f,n);else if(T)m=ni(n,o(ei),f?Mt([f]):void 0,e.children,64,void 0,void 0,!0,void 0,!1);else{m=S[0].codegenNode,a&&f&&ta(m,f,n);let v=!d||m.isBlockRequired===!0;m.isBlock!==v&&(m.isBlock?(r(vo),r(qo(n.inSSR,m.isComponent))):r(Go(n.inSSR,m.isComponent))),m.isBlock=v,m.isBlock?(o(vo),o(qo(n.inSSR,m.isComponent))):(o(Go(n.inSSR,m.isComponent)),m.needsPatch&&(m.patchFlag=((E=m.patchFlag)!=null?E:0)|512))}if(l){let v=zo(bc(i.parseResult,[Y("_cached")]));v.body=Q_([Lt(["const _memo = (",l.exp,")"]),Lt(["if (_cached && _cached.el",...u?[" && _cached.key === (",u,")"]:[],` && ${n.helperString(nh)}(_cached, _memo)) return _cached`]),Lt(["const _item = ",m]),Y("_item.memo = _memo"),Y("return _item")]),s.arguments.push(v,Y("_cache"),Y(String(n.cached.length))),n.cached.push(null)}else s.arguments.push(zo(bc(i.parseResult),m,!0))}})});function Gy(e,t,n,o){if(!t.exp){n.onError(ye(31,t.loc));return}let r=t.forParseResult;if(!r){n.onError(ye(32,t.loc));return}xh(r,n);let{addIdentifiers:i,removeIdentifiers:s,scopes:a}=n,{source:l,value:c,key:u,index:f}=r,d={type:11,loc:t.loc,source:l,valueAlias:c,keyAlias:u,objectIndexAlias:f,parseResult:r,children:Zs(e)?e.children:[e]};n.replaceNode(d),a.vFor++;let p=o&&o(d);return()=>{a.vFor--,p&&p()}}function xh(e,t){e.finalized||(e.finalized=!0)}function bc({value:e,key:t,index:n},o=[]){return qy([e,t,n,...o])}function qy(e){let t=e.length;for(;t--&&!e[t];);return e.slice(0,t+1).map((n,o)=>n||Y("_".repeat(o+1),!1))}var Wd=Y("undefined",!1),Jy=(e,t)=>{if(e.type===1&&(e.tagType===1||e.tagType===3)){let n=ct(e,"slot");if(n)return n.exp,t.scopes.vSlot++,()=>{t.scopes.vSlot--}}};var Yy=(e,t,n,o)=>zo(e,n,!1,!0,n.length?n[0].loc:o);function Qy(e,t,n=Yy){t.helper(Mc);let{children:o,loc:r}=e,i=[],s=[],a=t.scopes.vSlot>0||t.scopes.vFor>0,l=ct(e,"slot",!0);if(l){let{arg:S,exp:T}=l;S&&!Qe(S)&&(a=!0),i.push(Ce(S||Y("default",!0),n(T,void 0,o,r)))}let c=!1,u=!1,f=[],d=new Set,p=0;for(let S=0;S<o.length;S++){let T=o[S],b;if(!Zs(T)||!(b=ct(T,"slot",!0))){T.type!==3&&f.push(T);continue}if(l){t.onError(ye(37,b.loc));break}c=!0;let{children:v,loc:y}=T,{arg:g=Y("default",!0),exp:D,loc:I}=b,x;Qe(g)?x=g?g.content:"default":a=!0;let N=ct(T,"for"),C=n(D,N,v,y),P,w;if(P=ct(T,"if"))a=!0,s.push(gc(P.exp,Ws(g,C,p++),Wd));else if(w=ct(T,/^else(?:-if)?$/,!0)){let L=S,M;for(;L--&&(M=o[L],!!oa(M)););if(M&&Zs(M)&&ct(M,/^(?:else-)?if$/)){let W=s[s.length-1];for(;W.alternate.type===19;)W=W.alternate;W.alternate=w.exp?gc(w.exp,Ws(g,C,p++),Wd):Ws(g,C,p++)}else t.onError(ye(30,w.loc))}else if(N){a=!0;let L=N.forParseResult;L?(xh(L,t),s.push(Le(t.helper(kc),[L.source,zo(bc(L),Ws(g,C),!0)]))):t.onError(ye(32,N.loc))}else{if(x){if(d.has(x)){t.onError(ye(38,I));continue}d.add(x),x==="default"&&(u=!0)}i.push(Ce(g,C))}}if(!l){let S=(T,b)=>{let v=n(T,void 0,b,r);return t.compatConfig&&(v.isNonScopedSlot=!0),Ce("default",v)};c?f.length&&!f.every(Hc)&&(u?t.onError(ye(39,f[0].loc)):i.push(S(void 0,f))):i.push(S(void 0,o))}let E=a?2:Gs(e.children)?3:1,m=Mt(i.concat(Ce("_",Y(E+"",!1))),r);return s.length&&(m=Le(t.helper(th),[m,mo(s)])),{slots:m,hasDynamicSlots:a}}function Ws(e,t,n){let o=[Ce("name",e),Ce("fn",t)];return n!=null&&o.push(Ce("key",Y(String(n),!0))),Mt(o)}function Gs(e){for(let t=0;t<e.length;t++){let n=e[t];switch(n.type){case 1:if(n.tagType===2||Gs(n.children))return!0;break;case 9:if(Gs(n.branches))return!0;break;case 10:case 11:if(Gs(n.children))return!0;break}}return!1}var Th=new WeakMap,Zy=(e,t)=>function(){if(e=t.currentNode,!(e.type===1&&(e.tagType===0||e.tagType===1)))return;let{tag:o,props:r}=e,i=e.tagType===1,s=i?eb(e,t):`"${o}"`,a=se(s)&&s.callee===Cc,l,c,u=0,f,d,p,E=!1,m=!1,S=a||s===Zr||s===Sc||!i&&(o==="svg"||o==="foreignObject"||o==="math");if(r.length>0){let b=wh(e,t,void 0,i,a);l=b.props,u=b.patchFlag,d=b.dynamicPropNames,E=b.needsPatch,m=b.isBlockRequired;let v=b.directives;p=v&&v.length?mo(v.map(y=>nb(y,t))):void 0,b.shouldUseBlock&&(S=!0)}if(e.children.length>0)if(s===qs&&(S=!0,u|=1024),i&&s!==Zr&&s!==qs){let{slots:v,hasDynamicSlots:y}=Qy(e,t);c=v,y&&(u|=1024)}else if(e.children.length===1&&s!==Zr){let v=e.children[0],y=v.type,g=y===5||y===8;g&&ft(v,t)===0&&(u|=1),g||y===2?c=v:c=e.children}else c=e.children;d&&d.length&&(f=ob(d));let T=e.codegenNode=ni(t,s,l,c,u===0?void 0:u,f,p,!!S,!1,i,e.loc);E=E&&(u===0||u===32),E&&(T.needsPatch=!0),m&&(T.isBlockRequired=!0)};function eb(e,t,n=!1){let{tag:o}=e,r=Nc(o),i=li(e,"is",!1,!0);if(i)if(r||go("COMPILER_IS_ON_ELEMENT",t)){let a;if(i.type===6?a=i.value&&Y(i.value.content,!0):(a=i.exp,a||(a=Y("is",!1,i.arg.loc))),a)return Le(t.helper(Cc),[a])}else i.type===6&&i.value.content.startsWith("vue:")&&(o=i.value.content.slice(4));let s=ih(o)||t.isBuiltInComponent(o);return s?(n||t.helper(s),s):(t.helper(Oc),t.components.add(o),oi(o,"component"))}function wh(e,t,n=e.props,o,r,i=!1){let{tag:s,loc:a,children:l}=e,c=[],u=[],f=[],d=l.length>0,p=!1,E=!1,m=0,S=!1,T=!1,b=!1,v=!1,y=!1,g=!1,D=[],I=w=>{c.length&&(u.push(Mt(Kd(c),a)),c=[]),w&&u.push(w)},x=()=>{t.scopes.vFor>0&&c.push(Ce(Y("ref_for",!0),Y("true")))},N=({key:w,value:L})=>{if(Qe(w)){let M=w.content,W=zt(M);if(W&&(!o||r)&&M.toLowerCase()!=="onclick"&&M!=="onUpdate:modelValue"&&!Ft(M)&&(v=!0),W&&Ft(M)&&(g=!0),M==="ref"&&(S=!0),W&&L.type===14&&(L=L.arguments[0]),L.type===20||(L.type===4||L.type===8)&&ft(L,t)>0)return;M==="class"?T=!0:M==="style"?b=!0:M!=="ref"&&M!=="key"&&!D.includes(M)&&D.push(M),o&&(M==="class"||M==="style")&&!D.includes(M)&&D.push(M)}else y=!0};for(let w=0;w<n.length;w++){let L=n[w];if(L.type===6){let{loc:M,name:W,nameLoc:j,value:ae}=L,pe=!0;if(W==="ref"&&(S=!0,x()),W==="is"&&(Nc(s)||ae&&ae.content.startsWith("vue:")||go("COMPILER_IS_ON_ELEMENT",t)))continue;c.push(Ce(Y(W,!0,j),Y(ae?ae.content:"",pe,ae?ae.loc:M)))}else{let{name:M,arg:W,exp:j,loc:ae,modifiers:pe}=L,me=M==="bind",ie=M==="on";if(M==="slot"){o||t.onError(ye(40,ae));continue}if(M==="once"||M==="memo"||M==="is"||me&&Hn(W,"is")&&(Nc(s)||go("COMPILER_IS_ON_ELEMENT",t))||ie&&i)continue;if(me&&Hn(W,"key")&&(p=!0),ie&&d&&W&&Qe(W)&&ce(W.content)==="vue:beforeUpdate"&&(p=!0,E=!0),me&&Hn(W,"ref")&&x(),!W&&(me||ie)){if(y=!0,j)if(me){if(I(),go("COMPILER_V_BIND_OBJECT_ORDER",t)){u.unshift(j);continue}x(),I(),u.push(j)}else I({type:14,loc:ae,callee:t.helper(Pc),arguments:o?[j]:[j,"true"]});else t.onError(ye(me?34:35,ae));continue}me&&pe.some(ve=>ve.content==="prop")&&(m|=32);let $e=t.directiveTransforms[M];if($e){let{props:ve,needRuntime:et}=$e(L,e,t);!i&&ve.forEach(N),ie&&W&&!Qe(W)?I(Mt(ve,a)):c.push(...ve),et&&(f.push(L),De(et)&&Th.set(L,et))}else qa(M)||(f.push(L),d&&(p=!0,E=!0))}}let C;u.length?(I(),u.length>1?C=Le(t.helper(Js),u,a):C=u[0]):c.length&&(C=Mt(Kd(c),a)),y?m|=16:(T&&!o&&(m|=2),b&&!o&&(m|=4),D.length&&(m|=8),v&&(m|=32));let P=(m===0||m===32)&&(S||g||f.length>0);if(!p&&P&&(m|=512),!t.inSSR&&C)switch(C.type){case 15:let w=-1,L=-1,M=!1;for(let ae=0;ae<C.properties.length;ae++){let pe=C.properties[ae].key;Qe(pe)?pe.content==="class"?w=ae:pe.content==="style"&&(L=ae):pe.isHandlerKey||(M=!0)}let W=C.properties[w],j=C.properties[L];M?C=Le(t.helper(ti),[C]):(W&&!Qe(W.value)&&(W.value=Le(t.helper(Rc),[W.value])),j&&(b||j.value.type===4&&j.value.content.trim()[0]==="["||j.value.type===17)&&(j.value=Le(t.helper(Vc),[j.value])));break;case 14:break;default:C=Le(t.helper(ti),[Le(t.helper(ai),[C])]);break}return{props:C,directives:f,patchFlag:m,dynamicPropNames:D,shouldUseBlock:p,needsPatch:P,isBlockRequired:E}}function Kd(e){let t=new Map,n=[];for(let o=0;o<e.length;o++){let r=e[o];if(r.key.type===8||!r.key.isStatic){n.push(r);continue}let i=r.key.content,s=t.get(i);s?(i==="style"||i==="class"||zt(i))&&tb(s,r):(t.set(i,r),n.push(r))}return n}function tb(e,t){e.value.type===17?e.value.elements.push(t.value):e.value=mo([e.value,t.value],e.loc)}function nb(e,t){let n=[],o=Th.get(e);o?n.push(t.helperString(o)):(t.helper(Ac),t.directives.add(e.name),n.push(oi(e.name,"directive")));let{loc:r}=e;if(e.exp&&n.push(e.exp),e.arg&&(e.exp||n.push("void 0"),n.push(e.arg)),Object.keys(e.modifiers).length){e.arg||(e.exp||n.push("void 0"),n.push("void 0"));let i=Y("true",!1,r);n.push(Mt(e.modifiers.map(s=>Ce(s,i)),r))}return mo(n,e.loc)}function ob(e){let t="[";for(let n=0,o=e.length;n<o;n++)t+=JSON.stringify(e[n]),n<o-1&&(t+=", ");return t+"]"}function Nc(e){return e==="component"||e==="Component"}var rb=(e,t)=>{if(ea(e)){let{children:n,loc:o}=e,{slotName:r,slotProps:i}=ib(e,t),s=[t.prefixIdentifiers?"_ctx.$slots":"$slots",r,"{}","undefined","true"],a=2;i&&(s[2]=i,a=3),n.length&&(s[3]=zo([],n,!1,!1,o),a=4),t.scopeId&&!t.slotted&&(a=5),s.splice(a),e.codegenNode=Le(t.helper(eh),s,o)}};function ib(e,t){let n='"default"',o,r=[];for(let i=0;i<e.props.length;i++){let s=e.props[i];if(s.type===6)s.value&&(s.name==="name"?n=JSON.stringify(s.value.content):(s.name=ce(s.name),r.push(s)));else if(s.name==="bind"&&Hn(s.arg,"name")){if(s.exp)n=s.exp;else if(s.arg&&s.arg.type===4){let a=ce(s.arg.content);n=s.exp=Y(a,!1,s.arg.loc)}}else s.name==="bind"&&s.arg&&Qe(s.arg)&&(s.arg.content=ce(s.arg.content)),r.push(s)}if(r.length>0){let{props:i,directives:s}=wh(e,t,r,!1,!1);o=i,s.length&&t.onError(ye(36,s[0].loc))}return{slotName:n,slotProps:o}}var Kc=(e,t,n,o)=>{let{loc:r,modifiers:i,arg:s}=e;!e.exp&&!i.length&&n.onError(ye(35,r));let a;if(s.type===4)if(s.isStatic){let f=s.content;f.startsWith("vue:")&&(f=`vnode-${f.slice(4)}`);let d=t.tagType!==0||f.startsWith("vnode")||!/[A-Z]/.test(f)?ln(ce(f)):`on:${f}`;a=Y(d,!0,s.loc)}else a=Lt([`${n.helperString(mc)}(`,s,")"]);else a=s,a.children.unshift(`${n.helperString(mc)}(`),a.children.push(")");let l=e.exp;l&&!l.content.trim()&&(l=void 0);let c=n.cacheHandlers&&!l&&!n.inVOnce;if(l){let f=lh(l),d=!(f||iy(l)),p=l.content.includes(";");(d||c&&f)&&(l=Lt([`${d?"$event":"(...args)"} => ${p?"{":"("}`,l,p?"}":")"]))}let u={props:[Ce(a,l||Y("() => {}",!1,r))]};return o&&(u=o(u)),c&&(u.props[0].value=n.cache(u.props[0].value)),u.props.forEach(f=>f.key.isHandlerKey=!0),u},sb=(e,t,n)=>{let{modifiers:o,loc:r}=e,i=e.arg,{exp:s}=e;return s&&s.type===4&&!s.content.trim()&&(s=void 0),i.type!==4?(i.children.unshift("("),i.children.push(') || ""')):i.isStatic||(i.content=i.content?`${i.content} || ""`:'""'),o.some(a=>a.content==="camel")&&(i.type===4?i.isStatic?i.content=ce(i.content):i.content=`${n.helperString(hc)}(${i.content})`:(i.children.unshift(`${n.helperString(hc)}(`),i.children.push(")"))),n.inSSR||(o.some(a=>a.content==="prop")&&Xd(i,"."),o.some(a=>a.content==="attr")&&Xd(i,"^")),{props:[Ce(i,s)]}},Xd=(e,t)=>{e.type===4?e.isStatic?e.content=t+e.content:e.content=`\`${t}\${${e.content}}\``:(e.children.unshift(`'${t}' + (`),e.children.push(")"))},ab=(e,t)=>{if(e.type===0||e.type===1||e.type===11||e.type===10)return()=>{let n=e.children,o,r=!1;for(let i=0;i<n.length;i++){let s=n[i];if(pc(s)){r=!0;for(let a=i+1;a<n.length;a++){let l=n[a];if(pc(l))o||(o=n[i]=Lt([s],s.loc)),o.children.push(" + ",l),n.splice(a,1),a--;else{o=void 0;break}}}}if(!(!r||n.length===1&&(e.type===0||e.type===1&&e.tagType===0&&!e.props.find(i=>i.type===7&&!t.directiveTransforms[i.name])&&e.tag!=="template")))for(let i=0;i<n.length;i++){let s=n[i];if(pc(s)||s.type===8){let a=[];(s.type!==2||s.content!==" ")&&a.push(s),!t.ssr&&ft(s,t)===0&&a.push("1"),n[i]={type:12,content:s,loc:s.loc,codegenNode:Le(t.helper(wc),a)}}}}},zd=new WeakSet,lb=(e,t)=>{if(e.type===1&&ct(e,"once",!0))return zd.has(e)||t.inVOnce||t.inSSR?void 0:(zd.add(e),t.inVOnce=!0,t.helper(Ys),()=>{t.inVOnce=!1;let n=t.currentNode;n.codegenNode&&(n.codegenNode=t.cache(n.codegenNode,!0,!0))})},Xc=(e,t,n)=>{let{exp:o,arg:r}=e;if(!o)return n.onError(ye(41,e.loc)),Qr();let i=o.loc.source.trim(),s=o.type===4?o.content:i,a=n.bindingMetadata[i];if(a==="props"||a==="props-aliased")return n.onError(ye(44,o.loc)),Qr();if(a==="literal-const"||a==="setup-const")return n.onError(ye(45,o.loc)),Qr();if(!s.trim()||!lh(o))return n.onError(ye(42,o.loc)),Qr();let l=r||Y("modelValue",!0),c=r?Qe(r)?`onUpdate:${ce(r.content)}`:Lt(['"onUpdate:" + ',r]):"onUpdate:modelValue",u,f=n.isTS?"($event: any)":"$event";u=Lt([`${f} => ((`,o,") = $event)"]);let d=[Ce(l,e.exp),Ce(c,u)];if(e.modifiers.length&&t.tagType===1){let p=e.modifiers.map(m=>m.content).map(m=>(Uc(m)?m:JSON.stringify(m))+": true").join(", "),E=r?Qe(r)?`${r.content}Modifiers`:Lt([r,' + "Modifiers"']):"modelModifiers";d.push(Ce(E,Y(`{ ${p} }`,!1,e.loc,2)))}return Qr(d)};function Qr(e=[]){return{props:e}}var cb=/[\w).+\-_$\]]/,fb=(e,t)=>{go("COMPILER_FILTERS",t)&&(e.type===5?na(e.content,t):e.type===1&&e.props.forEach(n=>{n.type===7&&n.name!=="for"&&n.exp&&na(n.exp,t)}))};function na(e,t){if(e.type===4)Gd(e,t);else for(let n=0;n<e.children.length;n++){let o=e.children[n];typeof o=="object"&&(o.type===4?Gd(o,t):o.type===8?na(o,t):o.type===5&&na(o.content,t))}}function Gd(e,t){let n=e.content,o=!1,r=!1,i=!1,s=!1,a=0,l=0,c=0,u=0,f,d,p,E,m=[];for(p=0;p<n.length;p++)if(d=f,f=n.charCodeAt(p),o)f===39&&d!==92&&(o=!1);else if(r)f===34&&d!==92&&(r=!1);else if(i)f===96&&d!==92&&(i=!1);else if(s)f===47&&d!==92&&(s=!1);else if(f===124&&n.charCodeAt(p+1)!==124&&n.charCodeAt(p-1)!==124&&!a&&!l&&!c)E===void 0?(u=p+1,E=n.slice(0,p).trim()):S();else{switch(f){case 34:r=!0;break;case 39:o=!0;break;case 96:i=!0;break;case 40:c++;break;case 41:c--;break;case 91:l++;break;case 93:l--;break;case 123:a++;break;case 125:a--;break}if(f===47){let T=p-1,b;for(;T>=0&&(b=n.charAt(T),b===" ");T--);(!b||!cb.test(b))&&(s=!0)}}E===void 0?E=n.slice(0,p).trim():u!==0&&S();function S(){m.push(n.slice(u,p).trim()),u=p+1}if(m.length){for(p=0;p<m.length;p++)E=ub(E,m[p],t);e.content=E,e.ast=void 0}}function ub(e,t,n){n.helper(Dc);let o=t.indexOf("(");if(o<0)return n.filters.add(t),`${oi(t,"filter")}(${e})`;{let r=t.slice(0,o),i=t.slice(o+1);return n.filters.add(r),`${oi(r,"filter")}(${e}${i!==")"?","+i:i}`}}var qd=new WeakSet,pb=(e,t)=>{if(e.type===1){let n=ct(e,"memo");return!n||qd.has(e)||t.inSSR?void 0:(qd.add(e),()=>{let o=e.codegenNode||t.currentNode.codegenNode;o&&o.type===13&&(e.tagType!==1&&$c(o,t),e.codegenNode=Le(t.helper(Lc),[n.exp,zo(void 0,o),"_cache",String(t.cached.length)]),t.cached.push(null))})}},db=(e,t)=>{if(e.type===1){for(let n of e.props)if(n.type===7&&n.name==="bind"&&(!n.exp||n.exp.type===4&&!n.exp.content.trim())&&n.arg){let o=n.arg;if(o.type!==4||!o.isStatic)t.onError(ye(53,o.loc)),n.exp=Y("",!0,o.loc);else{let r=ce(o.content);(sh.test(r[0])||r[0]==="-")&&(n.exp=Y(r,!1,o.loc))}}}};function hb(e){return[[db,lb,Wy,pb,zy,fb,rb,Zy,Jy,ab],{on:Kc,bind:sb,model:Xc}]}function Oh(e,t={}){let n=t.onError||Fc,o=t.mode==="module";t.prefixIdentifiers===!0?n(ye(48)):o&&n(ye(49));let r=!1;t.cacheHandlers&&n(ye(50)),t.scopeId&&!o&&n(ye(51));let i=J({},t,{prefixIdentifiers:r}),s=z(e)?mh(e,i):e,[a,l]=hb();return Ty(s,J({},i,{nodeTransforms:[...a,...t.nodeTransforms||[]],directiveTransforms:J({},l,t.directiveTransforms||{})})),Ay(s,i)}var Ch=()=>({props:[]});var Dh=Symbol(""),Ih=Symbol(""),kh=Symbol(""),Rh=Symbol(""),zc=Symbol(""),Vh=Symbol(""),Ph=Symbol(""),Mh=Symbol(""),Gc=Symbol(""),Lh=Symbol("");oh({[Dh]:"vModelRadio",[Ih]:"vModelCheckbox",[kh]:"vModelText",[Rh]:"vModelSelect",[zc]:"vModelDynamic",[Vh]:"withModifiers",[Ph]:"withKeys",[Mh]:"vShow",[Gc]:"Transition",[Lh]:"TransitionGroup"});var Yo;function mb(e,t=!1){return Yo||(Yo=document.createElement("div")),t?(Yo.innerHTML=`<div foo="${e.replace(/"/g,"&quot;")}">`,Yo.children[0].getAttribute("foo")):(Yo.innerHTML=e,Yo.textContent)}var gb={parseMode:"html",isVoidTag:Qf,isNativeTag:e=>Ya(e)||Qa(e)||Za(e),isPreTag:e=>e==="pre",isIgnoreNewlineTag:e=>e==="pre"||e==="textarea",decodeEntities:mb,isBuiltInComponent:e=>{if(e==="Transition"||e==="transition")return Gc;if(e==="TransitionGroup"||e==="transition-group")return Lh},getNamespace(e,t,n){let o=t?t.ns:n;if(t&&o===2)if(t.tag==="annotation-xml"){if(e==="svg")return 1;t.props.some(r=>r.type===6&&r.name==="encoding"&&r.value!=null&&(r.value.content==="text/html"||r.value.content==="application/xhtml+xml"))&&(o=0)}else/^m(?:[ions]|text)$/.test(t.tag)&&e!=="mglyph"&&e!=="malignmark"&&(o=0);else t&&o===1&&(t.tag==="foreignObject"||t.tag==="desc"||t.tag==="title")&&(o=0);if(o===0){if(e==="svg")return 1;if(e==="math")return 2}return o}},vb=e=>{e.type===1&&e.props.forEach((t,n)=>{t.type===6&&t.name==="style"&&t.value&&(e.props[n]={type:7,name:"bind",arg:Y("style",!0,t.loc),exp:Eb(t.value.content,t.loc),modifiers:[],loc:t.loc})})},Eb=(e,t)=>{let n=Ja(e);return Y(JSON.stringify(n),!1,t,3)};function Sn(e,t){return ye(e,t,void 0)}var _b=(e,t,n)=>{let{exp:o,loc:r}=e;return o||n.onError(Sn(54,r)),t.children.length&&(n.onError(Sn(55,r)),t.children.length=0),{props:[Ce(Y("innerHTML",!0,r),o||Y("",!0))]}},yb=(e,t,n)=>{let{exp:o,loc:r}=e;return o||n.onError(Sn(56,r)),t.children.length&&(n.onError(Sn(57,r)),t.children.length=0),{props:[Ce(Y("textContent",!0),o?ft(o,n)>0?o:Le(n.helperString(si),[o],r):Y("",!0))]}},bb=(e,t,n)=>{let o=Xc(e,t,n);if(!o.props.length||t.tagType===1)return o;e.arg&&n.onError(Sn(59,e.arg.loc));function r(){let a=ct(t,"bind");a&&Hn(a.arg,"value")&&n.onError(Sn(61,a.loc))}let{tag:i}=t,s=n.isCustomElement(i);if(i==="input"||i==="textarea"||i==="select"||s){let a=kh,l=!1;if(i==="input"||s){let c=li(t,"type");if(c){if(c.type===7)a=zc;else if(c.value)switch(c.value.content){case"radio":a=Dh;break;case"checkbox":a=Ih;break;case"file":l=!0,n.onError(Sn(60,e.loc));break;default:break}}else ch(t)&&(a=zc)}else i==="select"&&(a=Rh);l||(o.needRuntime=n.helper(a))}else n.onError(Sn(58,e.loc));return o.props=o.props.filter(a=>!(a.key.type===4&&a.key.content==="modelValue")),o},Nb=He("passive,once,capture"),Sb=He("stop,prevent,self,ctrl,shift,alt,meta,exact,middle"),xb=He("left,right"),$h=He("onkeyup,onkeydown,onkeypress"),Tb=(e,t,n,o)=>{let r=[],i=[],s=[];for(let a=0;a<t.length;a++){let l=t[a].content;l==="native"&&Jo("COMPILER_V_ON_NATIVE",n,o)||Nb(l)?s.push(l):xb(l)?Qe(e)?$h(e.content.toLowerCase())?r.push(l):i.push(l):(r.push(l),i.push(l)):Sb(l)?i.push(l):r.push(l)}return{keyModifiers:r,nonKeyModifiers:i,eventOptionModifiers:s}},Ah=(e,t)=>Qe(e)&&e.content.toLowerCase()==="onclick"?Y(t,!0):e.type!==4?Lt(["(",e,`) === "onClick" ? "${t}" : (`,e,")"]):e,wb=(e,t,n)=>Kc(e,t,n,o=>{let{modifiers:r}=e;if(!r.length)return o;let{key:i,value:s}=o.props[0],{keyModifiers:a,nonKeyModifiers:l,eventOptionModifiers:c}=Tb(i,r,n,e.loc);if(l.includes("right")&&(i=Ah(i,"onContextmenu")),l.includes("middle")&&(i=Ah(i,"onMouseup")),l.length&&(s=Le(n.helper(Vh),[s,JSON.stringify(l)])),a.length&&(!Qe(i)||$h(i.content.toLowerCase()))&&(s=Le(n.helper(Ph),[s,JSON.stringify(a)])),c.length){let u=c.map(Dt).join("");i=Qe(i)?Y(`${i.content}${u}`,!0):Lt(["(",i,`) + "${u}"`])}return{props:[Ce(i,s)]}}),Ob=(e,t,n)=>{let{exp:o,loc:r}=e;return o||n.onError(Sn(62,r)),{props:[],needRuntime:n.helper(Mh)}},Cb=(e,t)=>{if(e.type===1&&e.tagType===1&&t.isBuiltInComponent(e.tag)===Gc)return()=>{if(!e.children.length)return;let o=Fh(e),r=e.children[0];if(r.type===1)for(let i of r.props)i.type===7&&i.name==="show"&&e.props.push({type:6,name:"persisted",nameLoc:e.loc,value:void 0,loc:e.loc})}};function Fh(e){let t=e.children=e.children.filter(o=>!oa(o)),n=t[0];return t.length!==1||n.type===11||n.type===9&&n.branches.some(Fh)}var Ab=(e,t)=>{e.type===1&&e.tagType===0&&(e.tag==="script"||e.tag==="style")&&t.removeNode()};var Db=[vb,Cb],Ib={cloak:Ch,html:_b,text:yb,model:bb,on:wb,show:Ob};function Uh(e,t={}){return Oh(e,J({},gb,t,{nodeTransforms:[Ab,...Db,...t.nodeTransforms||[]],directiveTransforms:J({},Ib,t.directiveTransforms||{}),transformHoist:null}))}var Bh=Object.create(null);function kb(e,t){if(!z(e))if(e.nodeType)e=e.innerHTML;else return Ie;let n=Gf(e,t),o=Bh[n];if(o)return o;if(e[0]==="#"){let l=document.querySelector(e);e=l?l.innerHTML:""}let r=J({hoistStatic:!0,onError:void 0,onWarn:Ie},t);!r.isCustomElement&&typeof customElements<"u"&&(r.isCustomElement=l=>!!customElements.get(l));let{code:i}=Uh(e,r);function s(l,c=!1){let u=c?l.message:`Template compilation error: ${l.message}`,f=l.loc&&Jf(e,l.loc.start.offset,l.loc.end.offset);Rs(f?`${u}
${f}`:u)}let a=new Function("Vue",i)(uc);return a._rc=!0,Bh[n]=a}Yl(kb);var Hh="tavern_language_vocab_v1",qc="default";function Rb(){return{activeBookId:qc,books:[{id:qc,name:"\u9ED8\u8BA4\u751F\u8BCD\u672C",createdAt:Date.now()}],items:[]}}var re=Rb(),Vb=new Set;function jh(){Vb.forEach(e=>{try{e(re)}catch{}})}function jn(){Kt(Hh,JSON.parse(JSON.stringify(re))).catch(e=>{console.warn("[TavernLanguage] \u4FDD\u5B58\u751F\u8BCD\u672C\u5230 IndexedDB \u5931\u8D25:",e)}),jh()}function Wh(){return re}async function Kh(){try{let e=await Tn(Hh,!0);if(e&&Array.isArray(e.books)&&Array.isArray(e.items))return e.books.length===0&&e.books.push({id:qc,name:"\u9ED8\u8BA4\u751F\u8BCD\u672C",createdAt:Date.now()}),e.books.some(t=>t.id===e.activeBookId)||(e.activeBookId=e.books[0].id),re=e,jh(),re}catch{}return re}function Jc(){return re}function sa(e,t){return`${String(t||"en").toLowerCase()}::${String(e||"").trim().toLowerCase()}`}function Xh(e,t){let n=sa(e,t);return re.items.find(o=>o.key===n)||null}function aa(e){re.books.some(t=>t.id===e)&&(re.activeBookId=e,jn())}function zh(e){let t=String(e||"").trim();if(!t)return null;let n=`book_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,o={id:n,name:t,createdAt:Date.now()};return re.books.push(o),re.activeBookId=n,jn(),o}function Gh(e){if(re.books.length<=1)return!1;let t=re.books.findIndex(o=>o.id===e);if(t<0)return!1;re.books.splice(t,1);let n=re.books[0].id;return re.items.forEach(o=>{o.bookId===e&&(o.bookId=n)}),re.activeBookId===e&&(re.activeBookId=n),jn(),!0}function Yc(e){let t=String(e.word||"").trim(),n=String(e.lang||"en").toLowerCase();if(!t)return null;let o=sa(t,n),r=e.bookId||re.activeBookId||re.books[0].id,i=re.items.find(a=>a.key===o);if(i)return i.bookId=r,e.phonetic&&(i.phonetic=e.phonetic),e.reading&&(i.reading=e.reading),e.briefCn&&(i.briefCn=e.briefCn),e.pos&&(i.pos=e.pos),e.context&&(i.context=e.context),e.audioUrl&&(i.audioUrl=e.audioUrl),i.updatedAt=Date.now(),jn(),i;let s={id:`w_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,key:o,word:t,lang:n,bookId:r,phonetic:e.phonetic||"",reading:e.reading||"",pos:e.pos||"",briefCn:e.briefCn||"",context:e.context||"",audioUrl:e.audioUrl||"",createdAt:Date.now(),updatedAt:Date.now()};return re.items.unshift(s),jn(),s}function la(e,t=null){let n=-1;if(t){let o=sa(e,t);n=re.items.findIndex(r=>r.key===o)}else n=re.items.findIndex(o=>o.id===e);return n<0?!1:(re.items.splice(n,1),jn(),!0)}function qh(e,t){let n=re.items.find(o=>o.id===e);return!n||!re.books.some(o=>o.id===t)?!1:(n.bookId=t,n.updatedAt=Date.now(),jn(),!0)}function Jh(){return JSON.stringify(re,null,2)}function Yh(e){let t=JSON.parse(e);if(!t||!Array.isArray(t.books)||!Array.isArray(t.items))throw new Error("\u65E0\u6548\u7684\u751F\u8BCD\u672C JSON \u683C\u5F0F");for(let n of t.books)n?.id&&n?.name&&!re.books.some(o=>o.id===n.id)&&re.books.push({id:n.id,name:n.name,createdAt:n.createdAt||Date.now()});for(let n of t.items){if(!n?.word||!n?.lang)continue;let o=sa(n.word,n.lang);if(!re.items.some(r=>r.key===o)){let r=re.books.some(i=>i.id===n.bookId)?n.bookId:re.books[0].id;re.items.push({...n,key:o,bookId:r})}}return jn(),re.items.length}var ne=Bt({config:q(),vocab:Jc(),popover:{visible:!1,loading:!1,word:"",lang:"en",contextSentence:"",entry:null,activeSourceId:"",sentenceTranslation:"",sentenceLoading:!1,showBookPicker:!1,placement:"below",style:{}},selection:{visible:!1,text:"",lang:"en",translation:"",loading:!1,style:{}},modal:{visible:!1,activeTab:"vocab"}});function Eo(){ne.config=JSON.parse(JSON.stringify(q()))}function wt(){ne.vocab=JSON.parse(JSON.stringify(Jc()))}function Qh(){yf(),Wh(),Eo(),wt(),bf().then(()=>Eo()).catch(()=>{}),Kh().then(()=>wt()).catch(()=>{})}function _o(e="general"){ne.modal.activeTab=e,ne.modal.visible=!0}function Qc(){ne.modal.visible=!1}var Zc="tl-option-language-settings",ef="tl-option-vocab-book",Qo=null;function Pb(e){let t=e.getElementById("options");t&&(t.style.display="none")}function Zh(e,t,n,o,r){let i=e.createElement("a");return i.id=t,i.className="tl-ignore",i.innerHTML=`<i class="fa-lg fa-solid ${n}"></i><span>${o}</span>`,i.addEventListener("click",s=>{s.preventDefault(),s.stopPropagation(),Pb(e),_o(r)}),i}function em(){let e=he();e.getElementById("tl-settings-entry")?.remove(),e.getElementById("tl-options-entry")?.remove();let t=e.querySelector("#options .options-content")||e.getElementById("options_content")||e.getElementById("options");return t?(e.getElementById(ef)||t.appendChild(Zh(e,ef,"fa-star","\u6211\u7684\u751F\u8BCD\u672C","vocab")),e.getElementById(Zc)||t.appendChild(Zh(e,Zc,"fa-language","\u5916\u8BED\u5B66\u4E60\u8BBE\u7F6E","general")),!0):!1}function tm(){if(tf(),em())return;let e=0;Qo=setInterval(()=>{e++,(em()||e>=20)&&(clearInterval(Qo),Qo=null)},500)}function tf(){Qo&&(clearInterval(Qo),Qo=null);let e=he();e.getElementById(Zc)?.remove(),e.getElementById(ef)?.remove(),e.getElementById("tl-settings-entry")?.remove(),e.getElementById("tl-options-entry")?.remove()}var jt=new Map,ut=new Map,Zo=new Map,fa="tavern_language_dict_cache_v1",rm=400,Mb=4e3,nm=!1,nf=null,$t={noun:{abbr:"n.",cn:"\u540D\u8BCD",tone:"noun"},"proper noun":{abbr:"prop.n.",cn:"\u4E13\u6709\u540D\u8BCD",tone:"noun"},verb:{abbr:"v.",cn:"\u52A8\u8BCD",tone:"verb"},adjective:{abbr:"adj.",cn:"\u5F62\u5BB9\u8BCD",tone:"adj"},adverb:{abbr:"adv.",cn:"\u526F\u8BCD",tone:"adv"},pronoun:{abbr:"pron.",cn:"\u4EE3\u8BCD",tone:"other"},preposition:{abbr:"prep.",cn:"\u4ECB\u8BCD",tone:"other"},conjunction:{abbr:"conj.",cn:"\u8FDE\u8BCD",tone:"other"},interjection:{abbr:"int.",cn:"\u611F\u53F9\u8BCD",tone:"other"},article:{abbr:"art.",cn:"\u51A0\u8BCD",tone:"other"},determiner:{abbr:"det.",cn:"\u9650\u5B9A\u8BCD",tone:"other"},particle:{abbr:"part.",cn:"\u52A9\u8BCD",tone:"other"},expression:{abbr:"expr.",cn:"\u60EF\u7528\u8BED",tone:"other"},numeral:{abbr:"num.",cn:"\u6570\u8BCD",tone:"other"},prefix:{abbr:"pref.",cn:"\u524D\u7F00",tone:"other"},suffix:{abbr:"suff.",cn:"\u540E\u7F00",tone:"other"}};function Be(e){let t=String(e||"").toLowerCase().trim();return $t[t]?$t[t]:t.includes("noun")?$t.noun:t.includes("verb")?$t.verb:t.includes("adj")?$t.adjective:t.includes("adv")?$t.adverb:t.includes("pron")?$t.pronoun:t.includes("prep")?$t.preposition:t.includes("conj")?$t.conjunction:t.includes("interj")?$t.interjection:t.includes("part")?$t.particle:t.includes("expr")?$t.expression:{abbr:e||"\u8BCD\u9879",cn:"",tone:"other"}}function of(){nm||(nm=!0,Tn(fa,!0).then(e=>{if(Array.isArray(e))for(let[t,n]of e)t&&n&&!ut.has(t)&&ut.set(t,n)}).catch(()=>{}))}function Lb(){nf||(nf=setTimeout(()=>{nf=null;let e=[...ut.entries()].slice(-rm);Kt(fa,e).catch(()=>{})},600))}function om(e,t){if(of(),ut.has(e)&&ut.delete(e),ut.size>=rm){let n=ut.keys().next().value;ut.delete(n)}ut.set(e,t),Lb()}function $b(e,t){return new Promise((n,o)=>{let r=setTimeout(()=>o(new Error("\u8BCD\u5178\u8BF7\u6C42\u8D85\u65F6")),t);e.then(i=>{clearTimeout(r),n(i)},i=>{clearTimeout(r),o(i)})})}function pt(e){if(!e||!e.id)throw new Error("[TavernLanguage] registerDictionary \u9700\u8981 id \u5B57\u6BB5");return jt.set(e.id,e),e}function ua(e=null){let t=[...jt.values()];return e?t.filter(n=>n.languages.includes("*")||n.languages.includes(e)):t}function im(e){return jt.get(e)||null}function sm(){ut.clear(),Zo.clear(),bi(fa).catch(()=>{});try{Z().localStorage.removeItem(fa)}catch{}}function er(e){let t=q(),n=ot(e),o=t.dictionaryChains?.[e];return(Array.isArray(o)&&o.length>0?o:n?.defaultDictionaries||["google-dict","wiktionary","ai-context"]).filter(i=>jt.has(i))}async function Fb(e){let t=q();if(!t.autoTranslateDict||!e||!Array.isArray(e.meanings))return e;let n=[];for(let o of e.meanings)for(let r of o.definitions||[])!r.cn&&r.text&&n.length<5&&n.push(r);if(n.length===0)return e;try{let o=n.map(s=>s.text).join(`
`),i=(await gt(o,{from:"en",to:"zh-CN",providerId:t.translator==="tavern-ai"?"google":t.translator})).split(/\r?\n/).map(s=>s.trim());i.length===n.length&&n.forEach((s,a)=>{s.cn=i[a]||""})}catch{}return e}async function ca(e,t,n){let o=e.id==="ai-context"?15e3:Mb,r=await $b(e.lookup(t,n),o);return r&&r.meanings&&r.meanings.length>0?(r.sourceId=e.id,r.sourceName=e.name,r):null}function rf(e,t={}){let n=String(e||"").trim();if(!n)return null;of();let o=q(),r=t.lang||o.targetLang||"en",i=t.sourceId||null,s=`${i||"auto"}|${r}|${n.toLowerCase()}`;if(!t.bypassCache&&ut.has(s))return ut.get(s);let a=i?[i]:er(r);for(let l of a){let c=jt.get(l);if(c?.isLocal&&typeof c.lookupSync=="function")try{let u=c.lookupSync(n,{lang:r,config:o});if(u&&u.meanings&&u.meanings.length>0)return u.sourceId=c.id,u.sourceName=c.name,u}catch{}if(i)break}return null}function am(e,t=null){let n=String(e||"").trim();if(!n)return;let o=t||q().targetLang||"en";if(rf(n,{lang:o}))return;let r=`auto|${o}|${n.toLowerCase()}`;Zo.has(r)||fi(n,{lang:o}).catch(()=>{})}async function fi(e,t={}){let n=String(e||"").trim();if(!n)return null;of();let o=q(),r=t.lang||o.targetLang||"en",i=ot(r),s=t.sourceId||null,a=typeof t.onUpdate=="function"?t.onUpdate:null,l=`${s||"auto"}|${r}|${n.toLowerCase()}`;if(!t.bypassCache&&ut.has(l)){let u=ut.get(l);return a&&a(u,!1),u}if(!t.bypassCache&&Zo.has(l)){let u=await Zo.get(l);return u&&a&&a(u,!1),u}let c=(async()=>{let u=s?[s]:er(r),f={lang:r,langDef:i,context:t.context||"",config:o},d=s?u:u.filter(S=>S!=="ai-context"||u.length===1),p=null,E=!1;if(!s){let S=d.filter(T=>jt.get(T)?.isLocal);for(let T of S){let b=jt.get(T);if(b)try{if(p=await ca(b,n,f),p){E=!0;break}}catch{}}}let m=s?d:d.filter(S=>!jt.get(S)?.isLocal);if(!p&&m.length>=2&&!s){let S=m.slice(0,2).map(T=>{let b=jt.get(T);return b?ca(b,n,f).then(v=>{if(!v)throw new Error("empty");return v}):Promise.reject(new Error("missing"))});try{p=await Promise.any(S)}catch{p=null}if(!p&&m.length>2)for(let T of m.slice(2)){let b=jt.get(T);if(b)try{if(p=await ca(b,n,f),p)break}catch{}}}else if(!p)for(let S of m){let T=jt.get(S);if(T)try{if(p=await ca(T,n,f),p)break}catch(b){console.warn(`[TavernLanguage] \u8BCD\u5178 ${S} \u67E5\u8BCD\u5931\u8D25 (${n}):`,b?.message||b)}}if(p)return a&&a({...p},!1),p.meanings.some(T=>(T.definitions||[]).some(b=>!b.cn&&b.text))&&o.autoTranslateDict&&(await Fb(p),a&&a({...p},!1)),E||om(l,p),p;try{let S=await gt(n,{from:r,to:"zh-CN"});if(S){let T={word:n,phonetic:"",reading:"",audioUrl:"",briefCn:S,tags:[],sourceId:"fallback-translate",sourceName:"\u76F4\u8BD1",meanings:[{pos:"translation",posInfo:{abbr:"\u8BD1",cn:"\u76F4\u8BD1",tone:"other"},definitions:[{text:"",cn:S,example:""}]}]};return om(l,T),a&&a(T,!1),T}}catch{}return null})();Zo.set(l,c);try{return await c}finally{Zo.delete(l)}}var pa=null,ui=null,pi=null,di=null,sf=0;function lm(e){try{let t=Z();if(!t.CSS?.highlights||typeof t.Highlight!="function")return;e?t.CSS.highlights.set("tl-active-word",new t.Highlight(e)):t.CSS.highlights.delete("tl-active-word")}catch{}}function da(){ne.popover.visible=!1,ne.popover.showBookPicker=!1,pa=null,lm(null)}function Ub(e){let t=Z(),n=he(),o=t.visualViewport?.width||t.innerWidth,r=t.visualViewport?.height||t.innerHeight,i=10,s=26,a=()=>{try{if(e.range){let T=e.range.getBoundingClientRect();if(T&&(T.width>0||T.height>0))return T}}catch{}return e.rect},l=a(),c=l.top-s-i,u=r-(l.bottom+s)-i;if(c<210&&u<210){let T=n.getElementById("chat");if(T&&T.scrollHeight>T.clientHeight){let b=Math.round(r*.28),v=l.top-b;T.scrollTop+=v,l=a()}}let f=Math.max(i,l.top-s),d=Math.min(r-i,l.bottom+s),p=f-i,m=r-d-i>=p?"below":"above",S={};if(m==="below"){let T=Math.min(r-180,Math.round(d+6)),b=Math.max(170,Math.min(400,Math.round(r-T-i-6)));S.top=`${T}px`,S.bottom="auto",S.maxHeight=`${b}px`}else{let T=Math.min(r-180,Math.round(r-f+6)),b=Math.max(170,Math.min(400,Math.round(r-T-i-6)));S.bottom=`${T}px`,S.top="auto",S.maxHeight=`${b}px`}if(o<=640)S.left=`${i}px`,S.right=`${i}px`,S.width="auto";else{let T=Math.min(368,o-i*2),b=Math.max(i,Math.min(l.left+l.width/2-T/2,o-T-i));S.left=`${Math.round(b)}px`,S.right="auto",S.width=`${T}px`}return{placement:m,style:S}}async function cm(e,t=null){if(!e||!e.lookup?.trim())return;let n=e.lookup,o=e.lang||q().targetLang||"en",r=e.contextSentence||"";pa=e,lm(e.range||null);let{placement:i,style:s}=Ub(e),a=++sf,l=ne.popover,c=rf(n,{lang:o,sourceId:t});if(l.visible=!0,l.word=n,l.lang=o,l.contextSentence=r,l.sentenceTranslation="",l.sentenceLoading=!1,l.showBookPicker=!1,l.placement=i,l.style=s,c){l.entry=c,l.loading=!1,l.activeSourceId=t||c.sourceId||"",!t&&q().autoSpeakWord&&Xn(n,{lang:o,audioUrl:c.audioUrl||""}).catch(()=>{});return}l.loading=!0,l.entry=null,l.activeSourceId=t||"",!t&&q().autoSpeakWord&&Xn(n,{lang:o}).catch(()=>{});let u=await fi(n,{lang:o,context:r,sourceId:t,onUpdate(f,d){a!==sf||!ne.popover.visible||(l.entry=f,l.loading=d,f?.sourceId&&(l.activeSourceId=t||f.sourceId),!t&&q().autoSpeakWord&&f?.audioUrl&&Xn(n,{lang:o,audioUrl:f.audioUrl}).catch(()=>{}))}});a!==sf||!ne.popover.visible||(l.loading=!1,u&&(l.entry=u,l.activeSourceId=t||u.sourceId||""))}function fm(){af();let e=he();ui=t=>{if(!t.target?.closest?.(".tl-popover, .tl-sel-bar, .tl-modal-backdrop")){if(q().enabled&&t.target?.closest?.("#chat .mes .mes_text")&&Lf(t)){let n=Ra(t.clientX,t.clientY);if(n){t.stopPropagation(),cm(n);return}}ne.popover.visible&&da()}},pi=t=>{if(!q().enabled||!t.target?.closest?.("#chat .mes .mes_text"))return;let n=Ra(t.clientX,t.clientY);n?.lookup&&am(n.lookup,n.lang)},di=t=>{t.key==="Escape"&&ne.popover.visible&&da()},e.addEventListener("pointerdown",pi,{passive:!0}),e.addEventListener("click",ui,!1),e.addEventListener("keydown",di,!1)}function af(){da();let e=he();pi&&(e.removeEventListener("pointerdown",pi),pi=null),ui&&(e.removeEventListener("click",ui,!1),ui=null),di&&(e.removeEventListener("keydown",di,!1),di=null)}var um=at({name:"WordPopover",setup(){let e=ne.popover,t=Pe(()=>er(e.lang).map(E=>im(E)).filter(Boolean)),n=Pe(()=>(ne.vocab.items,Xh(e.entry?.word||e.word,e.lang))),o=Pe(()=>ne.vocab.books||[]);function r(){return e.entry?.word||e.word}function i(){Xn(r(),{lang:e.lang,audioUrl:e.entry?.audioUrl||""}).catch(()=>{})}function s(p){p&&on(p,{lang:e.lang}).catch(()=>{})}function a(){e.contextSentence&&on(e.contextSentence,{lang:e.lang}).catch(()=>{})}async function l(){if(!(!e.contextSentence||e.sentenceLoading)){e.sentenceLoading=!0,e.sentenceTranslation="";try{e.sentenceTranslation=await gt(e.contextSentence,{from:e.lang,to:"zh-CN"})}catch(p){e.sentenceTranslation=`\u7FFB\u8BD1\u5931\u8D25\uFF1A${p?.message||"\u7F51\u7EDC\u5F02\u5E38"}`}finally{e.sentenceLoading=!1}}}function c(p){pa&&cm(pa,p)}function u(p){let E=e.entry?.meanings?.[0],m=E?.definitions?.[0];return{word:r(),lang:e.lang,bookId:p,phonetic:e.entry?.phonetic||"",reading:e.entry?.reading||"",pos:E?.posInfo?.abbr||E?.pos||"",briefCn:e.entry?.briefCn||m?.cn||m?.text||"",context:e.contextSentence||"",audioUrl:e.entry?.audioUrl||""}}function f(){let p=r();if(n.value)la(p,e.lang),wt(),Se(`\u5DF2\u79FB\u51FA\u751F\u8BCD\u672C\uFF1A${p}`,"info");else{let E=ne.vocab.activeBookId;Yc(u(E)),wt();let m=o.value.find(S=>S.id===E)?.name||"\u751F\u8BCD\u672C";Se(`\u5DF2\u6536\u85CF\u5230\u300C${m}\u300D`,"success")}}function d(p){aa(p),Yc(u(p)),wt(),e.showBookPicker=!1;let E=o.value.find(m=>m.id===p)?.name||"\u751F\u8BCD\u672C";Se(`\u5DF2\u4FDD\u5B58\u5230\u300C${E}\u300D`,"success")}return{pop:e,sources:t,starredItem:n,books:o,closeWordPopover:da,onSpeakWord:i,onSpeakExample:s,onSpeakSentence:a,onTranslateSentence:l,onSwitchSource:c,onToggleStar:f,onSaveToBook:d}},template:`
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
  `});var yo=null,hi=null,tr=null;function ha(){ne.selection.visible=!1,ne.selection.text="",ne.selection.translation="",ne.selection.loading=!1}function Bb(e){let t=Z(),n=t.visualViewport?.width||t.innerWidth,o=t.visualViewport?.height||t.innerHeight,r=10;if(n<=640)return e.top<110?{left:`${r}px`,right:`${r}px`,top:`${Math.min(o-90,Math.round(e.bottom+12))}px`}:{left:`${r}px`,right:`${r}px`,bottom:`${Math.max(r,Math.round(o-e.top+12))}px`};let i=310,s=Math.max(r,Math.min(e.left+e.width/2-i/2,n-i-r));return e.top<110?{left:`${Math.round(s)}px`,top:`${Math.min(o-80,Math.round(e.bottom+10))}px`}:{left:`${Math.round(s)}px`,bottom:`${Math.max(r,Math.round(o-e.top+10))}px`}}function Hb(){if(!q().enabled){ha();return}let t=Z().getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return;let n=t.toString().replace(/\s+/g," ").trim();if(n.length<2)return;let o=t.getRangeAt(0),r=o.commonAncestorContainer.nodeType===1?o.commonAncestorContainer:o.commonAncestorContainer.parentElement;if(!r||!r.closest(".mes_text")||r.closest(".tl-trans-block, .tl-mes-footer"))return;let i=o.getBoundingClientRect();!i||i.width===0&&i.height===0||(ne.selection.text=n,ne.selection.lang=q().targetLang||"en",ne.selection.translation="",ne.selection.loading=!1,ne.selection.style=Bb(i),ne.selection.visible=!0)}function pm(){lf();let e=he();yo=t=>{t.target?.closest?.(".tl-sel-bar, .tl-popover, .tl-modal-backdrop")||(tr&&clearTimeout(tr),tr=setTimeout(Hb,70))},hi=t=>{ne.selection.visible&&!t.target?.closest?.(".tl-sel-bar")&&ha()},e.addEventListener("mouseup",yo,!1),e.addEventListener("touchend",yo,!1),e.addEventListener("mousedown",hi,!1)}function lf(){tr&&(clearTimeout(tr),tr=null),ha();let e=he();yo&&(e.removeEventListener("mouseup",yo,!1),e.removeEventListener("touchend",yo,!1),yo=null),hi&&(e.removeEventListener("mousedown",hi,!1),hi=null)}var dm=at({name:"SelectionBar",setup(){let e=ne.selection;async function t(){if(!(!e.text||e.loading)){e.loading=!0,e.translation="";try{e.translation=await gt(e.text,{from:e.lang,to:"zh-CN"})}catch(r){e.translation=`\u7FFB\u8BD1\u5931\u8D25\uFF1A${r?.message||"\u7F51\u7EDC\u5F02\u5E38"}`}finally{e.loading=!1}}}function n(){e.text&&on(e.text,{lang:e.lang}).catch(()=>{})}async function o(){try{await Z().navigator.clipboard.writeText(e.text),Se("\u5DF2\u590D\u5236\u9009\u4E2D\u6587\u672C","success")}catch{Se("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u590D\u5236","warning")}}return{sel:e,onTranslate:t,onSpeak:n,onCopy:o,closeSelectionBar:ha}},template:`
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
  `});var hm=at({name:"VocabBookView",setup(){let e=yt("all"),t=yt("all"),n=yt(""),o=yt(""),r=yt(!1),i=Pe(()=>ne.vocab.books||[]),s=Pe(()=>(ne.vocab.items||[]).length),a=Pe(()=>ne.vocab.activeBookId),l=Pe(()=>To()),c=Pe(()=>{let y=n.value.trim().toLowerCase();return(ne.vocab.items||[]).filter(g=>!(e.value!=="all"&&g.bookId!==e.value||t.value!=="all"&&g.lang!==t.value||y&&!`${g.word} ${g.briefCn} ${g.reading} ${g.context}`.toLowerCase().includes(y)))});function u(y){return(ne.vocab.items||[]).filter(g=>g.bookId===y).length}function f(){let y=o.value.trim();if(!y)return;let g=zh(y);g&&(wt(),e.value=g.id,o.value="",r.value=!1,Se(`\u5DF2\u65B0\u5EFA\u5355\u8BCD\u672C\u300C${g.name}\u300D`,"success"))}function d(y){aa(y),wt(),Se("\u5DF2\u8BBE\u4E3A\u9ED8\u8BA4\u6536\u85CF\u5355\u8BCD\u672C","success")}function p(y){if(i.value.length<=1){Se("\u81F3\u5C11\u4FDD\u7559\u4E00\u4E2A\u5355\u8BCD\u672C","warning");return}Gh(y.id),wt(),e.value===y.id&&(e.value="all"),Se(`\u5DF2\u5220\u9664\u300C${y.name}\u300D\uFF0C\u8BCD\u6761\u5DF2\u4FDD\u7559\u5230\u9ED8\u8BA4\u672C`,"info")}function E(y,g){qh(y.id,g.target.value),wt(),Se("\u5DF2\u79FB\u52A8\u81F3\u76EE\u6807\u5355\u8BCD\u672C","success")}function m(y){la(y.id),wt()}function S(y){Xn(y.word,{lang:y.lang,audioUrl:y.audioUrl}).catch(()=>{})}function T(y){y.context&&on(y.context,{lang:y.lang}).catch(()=>{})}async function b(){try{await Z().navigator.clipboard.writeText(Jh()),Se("\u751F\u8BCD\u672C JSON \u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F","success")}catch{Se("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u526A\u8D34\u677F\u6743\u9650","warning")}}function v(){let g=Z().prompt("\u8BF7\u7C98\u8D34\u4E4B\u524D\u5BFC\u51FA\u7684\u751F\u8BCD\u672C JSON\uFF1A");if(g)try{let D=Yh(g);wt(),Se(`\u5BFC\u5165\u6210\u529F\uFF0C\u5F53\u524D\u5171 ${D} \u6761\u751F\u8BCD`,"success")}catch(D){Se(`\u5BFC\u5165\u5931\u8D25\uFF1A${D?.message||"\u683C\u5F0F\u9519\u8BEF"}`,"error")}}return{selectedBookId:e,selectedLang:t,searchQuery:n,newBookName:o,showCreateBook:r,books:i,totalCount:s,activeBookId:a,languages:l,filteredItems:c,countByBook:u,onCreateBook:f,onSetDefaultBook:d,onDeleteBook:p,onMoveItem:E,onRemoveItem:m,onSpeakItem:S,onSpeakContext:T,onExport:b,onImport:v}},template:`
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
  `});var jb="tavern_language_offline_dicts",or="dicts",vm="en-core",Em="v1",Wb=["https://fastly.jsdelivr.net/gh/cone97218-alt/language@main/data/dict-en-core.tsv","https://cdn.jsdelivr.net/gh/cone97218-alt/language@main/data/dict-en-core.tsv","https://raw.githubusercontent.com/cone97218-alt/language/main/data/dict-en-core.tsv"],dt=new Map,ma=new Map,gi="idle",cf=0,_m="",ym=0,mi=null,ff=new Set;function nr(e,t=""){gi=e,_m=t,e==="error"&&(ym=Date.now());let n=bo();ff.forEach(o=>{try{o(n)}catch{}})}function bo(){return{status:gi,count:cf,error:_m}}function bm(e){return ff.add(e),()=>ff.delete(e)}function Nm(){return new Promise((e,t)=>{let n=Z().indexedDB;if(!n){t(new Error("\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 IndexedDB"));return}let o=n.open(jb,1);o.onupgradeneeded=()=>{let r=o.result;r.objectStoreNames.contains(or)||r.createObjectStore(or,{keyPath:"id"})},o.onsuccess=()=>e(o.result),o.onerror=()=>t(o.error||new Error("\u6253\u5F00\u79BB\u7EBF\u8BCD\u5E93\u6570\u636E\u5E93\u5931\u8D25"))})}async function Kb(){let e=await Nm();return new Promise((t,n)=>{let r=e.transaction(or,"readonly").objectStore(or).get(vm);r.onsuccess=()=>{e.close(),t(r.result||null)},r.onerror=()=>{e.close(),n(r.error)}})}async function Xb(e,t){let n=await Nm();return new Promise((o,r)=>{let i=n.transaction(or,"readwrite");i.objectStore(or).put({id:vm,version:Em,count:t,text:e,updatedAt:Date.now()}),i.oncomplete=()=>{n.close(),o()},i.onerror=()=>{n.close(),r(i.error)}})}function mm(e){dt.clear(),ma.clear();let t=e.split(`
`),n=!1;for(let o=0;o<t.length;o++){let r=t[o];if(!r||r.charCodeAt(0)===35)continue;if(r==="===LEMMA==="){n=!0;continue}let i=r.indexOf("	");if(i<=0)continue;let s=r.slice(0,i),a=r.slice(i+1);n?ma.set(s,a):dt.set(s,a)}return cf=dt.size,cf}async function zb(){let e=Wb.map(async t=>{let n=await fetch(t,{cache:"default"});if(!n.ok)throw new Error(`HTTP ${n.status}`);let o=await n.text();if(!o.startsWith("#v1")||!o.includes("===LEMMA==="))throw new Error("\u8BCD\u5E93\u6570\u636E\u683C\u5F0F\u65E0\u6548");return o});return Promise.any(e)}function vi({forceDownload:e=!1}={}){return!e&&gi==="ready"&&dt.size>0?Promise.resolve(bo()):(!e&&mi||(mi=(async()=>{try{if(!e){nr("loading");try{let o=await Kb();if(o&&o.version===Em&&typeof o.text=="string"&&o.text.length>1e4&&(mm(o.text),dt.size>0))return nr("ready"),bo()}catch{}}nr("downloading");let t=await zb(),n=mm(t);return n>0?(Xb(t,n).catch(()=>{}),nr("ready")):nr("error","\u8BCD\u5E93\u4E3A\u7A7A"),bo()}catch(t){return nr("error",t?.message||"\u4E0B\u8F7D\u5931\u8D25"),bo()}finally{mi=null}})()),mi)}var Gb={n:"noun",pl:"noun",v:"verb",vt:"verb",vi:"verb",aux:"verb",modal:"verb",a:"adjective",adj:"adjective",ad:"adverb",adv:"adverb",prep:"preposition",conj:"conjunction",pron:"pronoun",int:"interjection",interj:"interjection",art:"article",num:"numeral",det:"determiner",abbr:"noun"};function qb(e){let t=String(e||"").split("\\n").map(r=>r.trim()).filter(Boolean),n=new Map,o="";for(let r of t){let i="",s=r,a=r.match(/^([a-z]{1,6})\.(?:\/[a-z]{1,6}\.)*\s+(.+)$/i);a&&(i=a[1].toLowerCase(),s=a[2].trim()),o||(o=s);let l=Gb[i]||i||"other",c=l==="other"?{abbr:"\u91CA\u4E49",cn:"",tone:"other"}:Be(l),u=c.abbr||l;n.has(u)||n.set(u,{pos:l,posInfo:c,definitions:[]}),n.get(u).definitions.push({cn:s,text:"",example:""})}return{briefCn:o,meanings:[...n.values()]}}function Jb(e){let t=[],n=o=>{o&&o.length>=2&&o!==e&&!t.includes(o)&&t.push(o)};if((e.endsWith("'s")||e.endsWith("\u2019s"))&&n(e.slice(0,-2)),(e.endsWith("n't")||e.endsWith("n\u2019t"))&&n(e.slice(0,-3)),e.endsWith("ies")&&e.length>4&&n(e.slice(0,-3)+"y"),e.endsWith("ves")&&e.length>4&&(n(e.slice(0,-3)+"f"),n(e.slice(0,-3)+"fe")),e.endsWith("es")&&e.length>3&&n(e.slice(0,-2)),e.endsWith("s")&&!e.endsWith("ss")&&e.length>3&&n(e.slice(0,-1)),e.endsWith("ied")&&e.length>4&&n(e.slice(0,-3)+"y"),e.endsWith("ed")&&e.length>4){let o=e.slice(0,-2);o.length>=3&&o[o.length-1]===o[o.length-2]&&n(o.slice(0,-1)),n(o),n(o+"e")}if(e.endsWith("ying")&&e.length>5&&n(e.slice(0,-4)+"ie"),e.endsWith("ing")&&e.length>5){let o=e.slice(0,-3);o.length>=3&&o[o.length-1]===o[o.length-2]&&n(o.slice(0,-1)),n(o),n(o+"e")}if(e.endsWith("ier")&&e.length>4&&n(e.slice(0,-3)+"y"),e.endsWith("iest")&&e.length>5&&n(e.slice(0,-4)+"y"),e.endsWith("er")&&e.length>4){let o=e.slice(0,-2);o.length>=3&&o[o.length-1]===o[o.length-2]&&n(o.slice(0,-1)),n(o),n(o+"e")}if(e.endsWith("est")&&e.length>5){let o=e.slice(0,-3);o.length>=3&&o[o.length-1]===o[o.length-2]&&n(o.slice(0,-1)),n(o),n(o+"e")}return e.endsWith("ily")&&e.length>5?n(e.slice(0,-3)+"y"):e.endsWith("ly")&&e.length>4&&(n(e.slice(0,-2)),n(e.slice(0,-2)+"e")),t}function Yb(e){let t=String(e||"").trim().toLowerCase().replace(/^['’]+|['’]+$/g,"");if(!t)return null;if(dt.has(t))return{matchedWord:t,raw:dt.get(t),isLemma:!1};let n=ma.get(t);if(n&&dt.has(n))return{matchedWord:n,raw:dt.get(n),isLemma:!0};let o=Jb(t);for(let r of o){if(dt.has(r))return{matchedWord:r,raw:dt.get(r),isLemma:!0};let i=ma.get(r);if(i&&dt.has(i))return{matchedWord:i,raw:dt.get(i),isLemma:!0}}return null}function gm(e){if(dt.size===0)return(gi==="idle"||gi==="error"&&Date.now()-ym>15e3)&&vi().catch(()=>{}),null;let t=Yb(e);if(!t)return null;let n=t.raw.indexOf("	"),o=n>=0?t.raw.slice(0,n).trim():"",r=n>=0?t.raw.slice(n+1):t.raw,{briefCn:i,meanings:s}=qb(r);return s.length===0?null:{word:e,phonetic:o?`/${o}/`:"",reading:"",audioUrl:"",briefCn:i,tags:t.isLemma?[`\u539F\u5F62 ${t.matchedWord}`]:[],meanings:s,sourceId:"offline-en",sourceName:"\u672C\u5730\u8BCD\u5178"}}var bx=pt({id:"offline-en",name:"\u672C\u5730\u8BCD\u5178",description:"\u79BB\u7EBF 3 \u4E07\u6838\u5FC3\u82F1\u8BED\u8BCD\u5E93\uFF0C0ms \u77AC\u5F00\uFF0C\u65E0\u9700\u8054\u7F51",languages:["en"],isLocal:!0,lookupSync(e){return gm(e)},async lookup(e){return gm(e)}});var Qb=["details","blockquote","table","thinking","status",".status-bar","em","strong"],Sm=at({name:"SettingsModal",components:{VocabBookView:hm},setup(){let e=ne.modal,t=Bt(bo()),n=bm(N=>{t.status=N.status,t.count=N.count,t.error=N.error});Kr(()=>n());let o=Pe(()=>t.status==="ready"?`\u5DF2\u5C31\u7EEA \xB7 ${t.count.toLocaleString()} \u8BCD`:t.status==="downloading"?"\u4E0B\u8F7D\u4E2D...":t.status==="loading"?"\u52A0\u8F7D\u4E2D...":t.status==="error"?`\u672A\u5C31\u7EEA \xB7 ${t.error||"\u7F51\u7EDC\u5F02\u5E38"}`:"\u672A\u52A0\u8F7D");async function r(){if(t.status==="downloading")return;let N=await vi({forceDownload:!0});N.status==="ready"?Se(`\u672C\u5730\u8BCD\u5E93\u5DF2\u66F4\u65B0\uFF08${N.count.toLocaleString()} \u8BCD\uFF09`,"success"):Se(`\u672C\u5730\u8BCD\u5E93\u4E0B\u8F7D\u5931\u8D25\uFF1A${N.error||"\u8BF7\u68C0\u67E5\u7F51\u7EDC"}`,"error")}let i=Bt({enabled:!0,targetLang:"en",theme:"tavern",promptInjection:{enabled:!0,level:"B1",promptText:"",depth:0},dictionaryChains:{},autoTranslateDict:!0,autoSpeakWord:!1,translator:"google",stApi:{profileId:"",model:""},tts:{engine:"auto",rate:1,enAccent:"us"},ui:{showWordUnderline:!0,autoShowMesButtons:!0,autoTranslateNewMessage:!1},excludeText:""}),s=Bt({list:[]});function a(){s.list=xa(),s.list.length&&!s.list.some(N=>N.id===i.stApi.profileId)&&(i.stApi.profileId=s.list[0].id)}let l=Pe(()=>s.list.find(N=>N.id===i.stApi.profileId)||s.list[0]||null);function c(){let N=JSON.parse(JSON.stringify(q()));Object.assign(i,N),(!i.stApi||typeof i.stApi!="object")&&(i.stApi={profileId:"",model:""}),a(),i.promptInjection.promptText=Ca(N),i.excludeText=lr(N.excludeSelectors).join(", ")}Ho(()=>e.visible,N=>{N&&c()},{immediate:!0});let u=Pe(()=>To()),f=Pe(()=>Oi()),d=Pe(()=>ot(i.targetLang)),p=Pe(()=>d.value?.levels||[]),E=Pe(()=>{let N=i.targetLang,C=i.dictionaryChains?.[N];return Array.isArray(C)&&C.length>0?C:er(N)}),m=Pe(()=>{let N=ua(i.targetLang),C=E.value;return[...C.map(P=>N.find(w=>w.id===P)).filter(Boolean),...N.filter(P=>!C.includes(P.id))]});function S(){let N=p.value;N.length&&!N.some(C=>C.id===i.promptInjection.level)&&(i.promptInjection.level=N[1]?.id||N[0].id),i.promptInjection.promptText=fr(i.targetLang,i.promptInjection.level)}function T(){i.promptInjection.promptText=fr(i.targetLang,i.promptInjection.level)}function b(){i.promptInjection.promptText=fr(i.targetLang,i.promptInjection.level)}function v(N){return E.value.includes(N)}function y(N,C){let P=i.targetLang,w=[...E.value];if(C&&!w.includes(N))w.push(N);else if(!C){let L=w.indexOf(N);L>=0&&w.splice(L,1)}i.dictionaryChains={...i.dictionaryChains,[P]:w}}function g(N,C){let P=i.targetLang,w=[...E.value],L=w.indexOf(N),M=L+C;L>=0&&M>=0&&M<w.length&&([w[L],w[M]]=[w[M],w[L]],i.dictionaryChains={...i.dictionaryChains,[P]:w})}function D(N){let C=lr(i.excludeText);C.includes(N)||(C.push(N),i.excludeText=C.join(", "))}function I(){sm(),Of(),Se("\u7F13\u5B58\u5DF2\u6E05\u7406","success")}function x(){let N=JSON.parse(JSON.stringify(i));N.excludeSelectors=lr(i.excludeText),N.tts.rate=Number(i.tts.rate)||1,delete N.excludeText,ar(N),vf(N.stApi),Eo(),Qc(),Se("\u8BBE\u7F6E\u5DF2\u4FDD\u5B58","success")}return{VERSION:sr,QUICK_EXCLUDE_CHIPS:Qb,modal:e,draft:i,languages:u,translators:f,stApiProfiles:s,selectedStApiProfile:l,refreshStApiProfiles:a,currentLangDef:d,currentLevels:p,orderedDictionaries:m,closeModal:Qc,onLangChange:S,onLevelChange:T,onResetPrompt:b,isDictEnabled:v,toggleDict:y,moveDict:g,addExcludeChip:D,offlineDict:t,offlineStatusText:o,onRefreshOfflineDict:r,onClearCache:I,onSave:x}},template:`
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
  `});var xm="tl-vue-root",Ei=null,Wn=null,Zb=at({name:"TavernLanguageRoot",components:{WordPopover:um,SelectionBar:dm,SettingsModal:Sm},template:`
    <WordPopover />
    <SelectionBar />
    <SettingsModal />
  `});function Tm(){uf();let e=he();Wn=e.createElement("div"),Wn.id=xm,Wn.className="tl-ignore",e.body.appendChild(Wn),Ei=Yr(Zb),Ei.mount(Wn)}function uf(){if(Ei){try{Ei.unmount()}catch{}Ei=null}Wn&&(Wn.remove(),Wn=null);let e=he().getElementById(xm);e&&e.remove()}var wm=/([A-Za-z]+(?:['’][A-Za-z]+)?(?:-[A-Za-z]+)*)/g,Hx=wn({code:"en",name:"\u82F1\u8BED",nativeName:"English",bcp47:"en-US",googleCode:"en",wiktionaryLang:"English",youdaoLang:"en",defaultDictionaries:["offline-en","google-dict","free-dict","wiktionary","ai-context"],levels:[{id:"A2",label:"A2 \u521D\u7EA7",desc:"Use simple A2-level English with short, clear sentences and high-frequency daily vocabulary."},{id:"B1",label:"B1 \u4E2D\u7EA7",desc:"Use natural B1-level intermediate English with everyday expressions and moderate sentence complexity."},{id:"B2",label:"B2 \u4E2D\u9AD8\u7EA7",desc:"Use rich, idiomatic B2-level upper-intermediate English with nuanced phrasing."},{id:"C1",label:"C1 \u9AD8\u7EA7",desc:"Use sophisticated C1-level advanced English with vivid literary vocabulary and natural idioms."},{id:"native",label:"\u6BCD\u8BED\u7EA7",desc:"Use completely natural, authentic native-level English matching the character and setting."}],tokenize(e){let t=[],n=0;wm.lastIndex=0;let o;for(;(o=wm.exec(e))!==null;){o.index>n&&t.push({text:e.slice(n,o.index),isWord:!1});let r=o[0];t.push({text:r,lookup:r.replace(/’/g,"'"),isWord:r.length>=1}),n=o.index+r.length}return n<e.length&&t.push({text:e.slice(n),isWord:!1}),t},buildPrompt(e,t){return["[Language Learning Mode: English]","Write your ENTIRE response strictly in English (dialogue, narration, actions, and thoughts). Do not translate into Chinese unless explicitly asked in-character.",(this.levels.find(o=>o.id===e)||this.levels[1]).desc,t?`Additional preference: ${t}`:""].filter(Boolean).join(`
`)}});var eN=/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF\u3400-\u4DBFー]/,Om=/([\u4E00-\u9FFF\u3400-\u4DBF]+[\u3040-\u309F]*|[\u30A0-\u30FFー]+|[\u3040-\u309F]{2,})/g,ga=null;try{typeof Intl<"u"&&typeof Intl.Segmenter=="function"&&(ga=new Intl.Segmenter("ja",{granularity:"word"}))}catch{ga=null}var Kx=wn({code:"ja",name:"\u65E5\u8BED",nativeName:"\u65E5\u672C\u8A9E",bcp47:"ja-JP",googleCode:"ja",wiktionaryLang:"Japanese",youdaoLang:"ja",defaultDictionaries:["google-dict","jotoba","wiktionary","ai-context"],levels:[{id:"N5",label:"JLPT N5",desc:"Use beginner JLPT N5-level Japanese with simple grammar and basic everyday words."},{id:"N4",label:"JLPT N4",desc:"Use JLPT N4-level Japanese with clear conversational expressions."},{id:"N3",label:"JLPT N3",desc:"Use natural JLPT N3-level intermediate Japanese suitable for everyday conversation and light fiction."},{id:"N2",label:"JLPT N2",desc:"Use natural JLPT N2-level Japanese with rich expressions and nuanced tone."},{id:"native",label:"\u6BCD\u8BED\u7EA7",desc:"Use completely natural, authentic native Japanese matching the character personality and context."}],tokenize(e){if(ga){let r=[];for(let i of ga.segment(e)){let s=!!(i.isWordLike&&eN.test(i.segment));r.push({text:i.segment,lookup:i.segment,isWord:s})}return r}let t=[],n=0;Om.lastIndex=0;let o;for(;(o=Om.exec(e))!==null;)o.index>n&&t.push({text:e.slice(n,o.index),isWord:!1}),t.push({text:o[0],lookup:o[0],isWord:!0}),n=o.index+o[0].length;return n<e.length&&t.push({text:e.slice(n),isWord:!1}),t},buildPrompt(e,t){return["[Language Learning Mode: Japanese]","Write your ENTIRE response strictly in Japanese (dialogue, narration, actions, and thoughts). Do not include Chinese translations or romaji unless explicitly asked.",(this.levels.find(o=>o.id===e)||this.levels[2]).desc,t?`Additional preference: ${t}`:""].filter(Boolean).join(`
`)}});var Cm="A-Za-z\xC0-\xD6\xD8-\xF6\xF8-\xFF\u0152\u0153\xC6\xE6",Am=new RegExp(`([${Cm}]+(?:-[${Cm}]+)*)`,"g"),Gx=wn({code:"fr",name:"\u6CD5\u8BED",nativeName:"Fran\xE7ais",bcp47:"fr-FR",googleCode:"fr",wiktionaryLang:"French",youdaoLang:"fr",defaultDictionaries:["google-dict","wiktionary","ai-context"],levels:[{id:"A2",label:"A2 \u521D\u7EA7",desc:"Use clear A2-level French with simple sentences and everyday vocabulary."},{id:"B1",label:"B1 \u4E2D\u7EA7",desc:"Use natural B1-level intermediate French with common idiomatic expressions."},{id:"B2",label:"B2 \u4E2D\u9AD8\u7EA7",desc:"Use expressive, idiomatic B2-level French with natural nuance."},{id:"C1",label:"C1 \u9AD8\u7EA7",desc:"Use refined C1-level French with rich literary vocabulary and authentic turns of phrase."},{id:"native",label:"\u6BCD\u8BED\u7EA7",desc:"Use completely authentic, natural native-level French matching the character and atmosphere."}],tokenize(e){let t=[],n=0;Am.lastIndex=0;let o;for(;(o=Am.exec(e))!==null;){o.index>n&&t.push({text:e.slice(n,o.index),isWord:!1});let r=o[0];t.push({text:r,lookup:r,isWord:r.length>=1}),n=o.index+r.length}return n<e.length&&t.push({text:e.slice(n),isWord:!1}),t},buildPrompt(e,t){return["[Language Learning Mode: French]","Write your ENTIRE response strictly in French (dialogue, narration, actions, and thoughts). Do not translate into Chinese unless explicitly asked in-character.",(this.levels.find(o=>o.id===e)||this.levels[1]).desc,t?`Additional preference: ${t}`:""].filter(Boolean).join(`
`)}});var Yx=pt({id:"google-dict",name:"\u6781\u901F\u8BCD\u5178",description:"\u5355\u6B21\u8BF7\u6C42\u76F4\u51FA\u8BCD\u6027\u4E0E\u4E2D\u6587\u91CA\u4E49\uFF0C\u54CD\u5E94\u6700\u5FEB\uFF0C\u652F\u6301\u6240\u6709\u8BED\u79CD",languages:["*"],async lookup(e,{lang:t}){let o=`https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(t||"auto")}&tl=zh-CN&dt=t&dt=bd&dt=rm&q=${encodeURIComponent(e)}`,r=await fetch(o);if(!r.ok)return null;let i=await r.json();if(!Array.isArray(i))return null;let s=Array.isArray(i[0])?i[0].map(c=>Array.isArray(c)?c[0]:"").join("").trim():"",a="";if(Array.isArray(i[0])){for(let c of i[0])if(Array.isArray(c)&&typeof c[3]=="string"&&c[3].trim()){a=c[3].trim();break}}let l=[];if(Array.isArray(i[1]))for(let c of i[1]){if(!Array.isArray(c))continue;let u=c[0]||"",f=Array.isArray(c[1])?c[1].slice(0,6):[];f.length!==0&&l.push({pos:u,posInfo:Be(u),definitions:[{cn:f.join("\uFF1B"),text:"",example:""}]})}return l.length===0&&s&&l.push({pos:"translation",posInfo:{abbr:"\u8BD1",cn:"\u91CA\u4E49",tone:"other"},definitions:[{cn:s,text:"",example:""}]}),l.length===0?null:{word:e,phonetic:"",reading:t==="ja"?a:"",audioUrl:"",briefCn:s,tags:[],meanings:l}}});var eT=pt({id:"free-dict",name:"Free Dictionary",description:"\u82F1\u8BED\u6743\u5A01\u5F00\u6E90\u8BCD\u5178\uFF0C\u63D0\u4F9B\u97F3\u6807\u3001\u8BCD\u6027\u3001\u4F8B\u53E5\u4E0E\u771F\u4EBA\u53D1\u97F3",languages:["en"],async lookup(e,{config:t}){let n=e.toLowerCase().replace(/^['’]+|['’]+$/g,""),o=`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(n)}`,r=await fetch(o);if(!r.ok)return null;let i=await r.json();if(!Array.isArray(i)||i.length===0)return null;let s=i[0],a=t?.tts?.enAccent||"us",l=s.phonetic||"",c="",u=Array.isArray(s.phonetics)?s.phonetics:[];for(let d of u)if(!l&&d.text&&(l=d.text),d.audio){let p=d.audio.toLowerCase();if(c||(c=d.audio),a==="uk"&&p.includes("-uk")){c=d.audio,d.text&&(l=d.text);break}if(a==="us"&&p.includes("-us")){c=d.audio,d.text&&(l=d.text);break}}let f=[];for(let d of s.meanings||[]){let p=(d.definitions||[]).slice(0,3).map(E=>({text:E.definition||"",cn:"",example:E.example||""}));p.length>0&&f.push({pos:d.partOfSpeech||"",posInfo:Be(d.partOfSpeech),definitions:p})}return f.length===0?null:{word:s.word||e,phonetic:l,reading:"",audioUrl:c,briefCn:"",tags:[],meanings:f}}});function tN(e){if(!Array.isArray(e)||e.length===0)return{raw:"word",info:Be("")};let t=e[0],n="";typeof t=="string"?n=t:t&&typeof t=="object"&&(n=Object.keys(t)[0]||"");let o=n.toLowerCase();return o.includes("noun")?{raw:"noun",info:Be("noun")}:o.includes("verb")||o.includes("godan")||o.includes("ichidan")?{raw:"verb",info:Be("verb")}:o.includes("adj")?{raw:"adjective",info:Be("adjective")}:o.includes("adv")?{raw:"adverb",info:Be("adverb")}:o.includes("part")?{raw:"particle",info:Be("particle")}:o.includes("expr")?{raw:"expression",info:Be("expression")}:{raw:n,info:Be(n)}}var oT=pt({id:"jotoba",name:"Jotoba",description:"\u65E5\u8BED\u8BCD\u5178\uFF0C\u542B\u5047\u540D\u8BFB\u97F3\u3001\u8BCD\u6027\u4E0E\u53D1\u97F3",languages:["ja"],async lookup(e){let t=await fetch("https://jotoba.de/api/search/words",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({query:e,language:"English",no_english:!1})});if(!t.ok)return null;let o=(await t.json())?.words;if(!Array.isArray(o)||o.length===0)return null;let r=o.find(f=>f.reading?.kanji===e||f.reading?.kana===e)||o[0],i=r.reading?.kanji||"",s=r.reading?.kana||"",a=r.audio?`https://jotoba.de${r.audio}`:"",l=[];r.common&&l.push("\u5E38\u7528\u8BCD");let c=new Map;for(let f of(r.senses||[]).slice(0,5)){let{raw:d,info:p}=tN(f.pos),E=Array.isArray(f.glosses)?f.glosses.slice(0,4).join("; "):"";if(!E)continue;let m=p.abbr||d;c.has(m)||c.set(m,{pos:d,posInfo:p,definitions:[]}),c.get(m).definitions.push({text:E,cn:"",example:""})}let u=[...c.values()];return u.length===0?null:{word:i||s||e,phonetic:"",reading:s&&s!==i?s:"",audioUrl:a,briefCn:"",tags:l,meanings:u}}});function Dm(e){return String(e||"").replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/\s+/g," ").trim()}var sT=pt({id:"wiktionary",name:"Wiktionary",description:"\u591A\u8BED\u79CD\u5F00\u6E90\u8BCD\u5178\uFF0C\u8986\u76D6\u82F1/\u65E5/\u6CD5\u53CA\u5C0F\u8BED\u79CD",languages:["*"],async lookup(e,{lang:t,langDef:n}){let o=[e];e!==e.toLowerCase()&&o.push(e.toLowerCase());let r=null,i=e;for(let l of o){let c=`https://en.wiktionary.org/api/rest_v1/page/definition/${encodeURIComponent(l)}`,u=await fetch(c);if(u.ok){r=await u.json(),i=l;break}}if(!r||typeof r!="object")return null;let s=r[t]||r[n?.code]||null;if(!Array.isArray(s)||s.length===0)return null;let a=[];for(let l of s.slice(0,4)){let c=[];for(let u of(l.definitions||[]).slice(0,3)){let f=Dm(u.definition);if(!f)continue;let d=Array.isArray(u.examples)&&u.examples[0]?Dm(u.examples[0]):"";c.push({text:f,cn:"",example:d})}c.length>0&&a.push({pos:l.partOfSpeech||"",posInfo:Be(l.partOfSpeech),definitions:c})}return a.length===0?null:{word:i,phonetic:"",reading:"",audioUrl:"",briefCn:"",tags:[n?.nativeName||t],meanings:a}}});async function nN(e,t){return await yi([{role:"system",content:'You are a concise multilingual dictionary. Respond ONLY in valid JSON: {"phonetic":"","reading":"","pos":"noun|verb|adjective|adverb|expression|other","briefCn":"","definitions":[{"cn":"","text":"","example":""}]}'},{role:"user",content:e}],t,{temperature:.2,maxTokens:1024})}var fT=pt({id:"ai-context",name:"AI \u7CBE\u8BB2",description:"\u4F7F\u7528 ST-API \u7ED3\u5408\u5F53\u524D\u53E5\u5B50\u89E3\u6790\u8BCD\u6027\u4E0E\u8BED\u5883\u542B\u4E49",languages:["*"],async lookup(e,{langDef:t,context:n,config:o}){let r=[`Language: ${t?.name||"Foreign"} (${t?.nativeName||""})`,`Word: ${e}`,n?`Sentence context: "${n}"`:"","Give the base form/reading/IPA, part of speech, exact Chinese meaning in this context, a concise explanation, and one short example."].filter(Boolean).join(`
`),i=await nN(r,o),s=String(i).match(/\{[\s\S]*\}/);if(!s)throw new Error("AI \u8BCD\u5178\u8FD4\u56DE\u683C\u5F0F\u65E0\u6CD5\u89E3\u6790");let a=JSON.parse(s[0]),l=Array.isArray(a.definitions)?a.definitions.slice(0,3).map(c=>({cn:c.cn||"",text:c.text||"",example:c.example||""})):[{cn:a.briefCn||"",text:"",example:""}];return{word:e,phonetic:a.phonetic||"",reading:a.reading||"",audioUrl:"",briefCn:a.briefCn||l[0]?.cn||"",tags:["AI \u8BED\u5883\u89E3\u6790"],meanings:[{pos:a.pos||"expression",posInfo:Be(a.pos),definitions:l}]}}});function oN(e,t=1400){if(e.length<=t)return[e];let n=e.split(/(?<=[.!?。！？\n])/).filter(Boolean),o=[],r="";for(let i of n)if(i.length>t){r&&(o.push(r),r="");for(let s=0;s<i.length;s+=t)o.push(i.slice(s,s+t))}else r.length+i.length>t?(o.push(r),r=i):r+=i;return r&&o.push(r),o}async function rN(e,t,n){let o=`https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(t)}&tl=${encodeURIComponent(n)}&dt=t&q=${encodeURIComponent(e)}`,r=await fetch(o);if(!r.ok)throw new Error(`Google HTTP ${r.status}`);let i=await r.json();if(!Array.isArray(i)||!Array.isArray(i[0]))throw new Error("Google \u8FD4\u56DE\u683C\u5F0F\u5F02\u5E38");return i[0].map(s=>Array.isArray(s)?s[0]:"").join("")}async function iN(e,t,n){let o=`https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=${encodeURIComponent(t)}&tl=${encodeURIComponent(n)}&q=${encodeURIComponent(e)}`,r=await fetch(o);if(!r.ok)throw new Error(`Google-C5 HTTP ${r.status}`);let i=await r.json();if(Array.isArray(i)){if(typeof i[0]=="string")return i[0];if(Array.isArray(i[0])&&typeof i[0][0]=="string")return i[0][0]}throw new Error("Google-C5 \u8FD4\u56DE\u683C\u5F0F\u5F02\u5E38")}async function sN(e,t,n){try{return await rN(e,t,n)}catch(o){try{return await iN(e,t,n)}catch{throw o}}}var dT=On({id:"google",name:"Google \u7FFB\u8BD1",description:"\u514D Key\u3001\u901F\u5EA6\u5FEB",async translate(e,{from:t="auto",to:n="zh-CN"}){let o=t==="auto"?"auto":t,r=oN(e,1400),i=[];for(let s of r)i.push(await sN(s,o,n));return i.join("")}});function aN(e,t=420){if(e.length<=t)return[e];let n=e.split(/(?<=[.!?。！？\n])\s*/).filter(Boolean),o=[],r="";for(let i of n)if(i.length>t){r&&(o.push(r),r="");let s=i;for(;s.length>t;){let a=s.lastIndexOf(" ",t);a<Math.floor(t*.5)&&(a=t),o.push(s.slice(0,a).trim()),s=s.slice(a).trim()}s&&(r=s)}else r?r.length+1+i.length<=t?r+=" "+i:(o.push(r),r=i):r=i;return r&&o.push(r),o}async function lN(e,t,n){let o=`https://api.mymemory.translated.net/get?q=${encodeURIComponent(e)}&langpair=${encodeURIComponent(t)}|${encodeURIComponent(n)}`,r=await fetch(o);if(!r.ok)throw new Error(`MyMemory HTTP ${r.status}`);let s=(await r.json())?.responseData?.translatedText;if(!s||/QUERY LENGTH LIMIT EXCEEDED|MYMEMORY WARNING/i.test(s))throw new Error(s||"MyMemory \u672A\u8FD4\u56DE\u8BD1\u6587");return s}var gT=On({id:"mymemory",name:"MyMemory",description:"\u514D\u8D39\u515C\u5E95\u7FFB\u8BD1",async translate(e,{from:t="en",to:n="zh-CN"}){let o=t==="auto"?"en":t,r=aN(e,420),i=[];for(let s of r)i.push(await lN(s,o,n));return i.join(" ")}});var yT=On({id:"st-api",name:"ST-API \u8BED\u5883\u7FFB\u8BD1",description:"\u4F7F\u7528 ST-API \u6E20\u9053\u8FDB\u884C\u9AD8\u8D28\u91CF\u8BED\u5883\u7FFB\u8BD1",async translate(e,{from:t,to:n="\u7B80\u4F53\u4E2D\u6587",context:o,config:r}){let i=`You are a literary translator. Translate the user's ${t||"foreign"} text into natural, fluent ${n==="zh-CN"?"Simplified Chinese":n}. Preserve tone, emotion, and character voice. Output ONLY the translation without explanation.`,s=o&&o!==e?`Context:
${o}

Translate this text:
${e}`:e;return await yi([{role:"system",content:i},{role:"user",content:s}],r,{temperature:.2,maxTokens:2048})}});var rr="__TAVERN_LANG_INSTANCE__",va=null,Ea=null;function Im(){Ea&&(Ea(),Ea=null),va&&(va(),va=null),wo(),Aa(),Ba(),af(),lf(),Mf(),tf(),uf(),Ua(),Ff();let e=Z();e[rr]?.destroy===Im&&delete e[rr]}function cN(){let e=he(),t=["https://translate.googleapis.com","https://api.dictionaryapi.dev","https://en.wiktionary.org","https://jotoba.de"];for(let n of t){let o=`tl-preconnect-${n.replace(/[^a-z0-9]/gi,"")}`;if(e.getElementById(o))continue;let r=e.createElement("link");r.id=o,r.rel="preconnect",r.href=n,r.crossOrigin="anonymous",e.head.appendChild(r)}}function fN(e={}){let t=Z();if(t[rr]&&typeof t[rr].destroy=="function")try{t[rr].destroy()}catch(o){console.warn("[TavernLanguage] \u6E05\u7406\u65E7\u5B9E\u4F8B\u65F6\u51FA\u73B0\u8B66\u544A:",o)}cN(),Qh(),$f(),Tm(),Pf(),fm(),pm(),tm(),Da(),kf(),setTimeout(()=>{vi().catch(()=>{})},250),va=Nf(o=>{Eo(),Xa(o),Da(),o.enabled?Fa({force:!0}):Ua()});let n={version:sr,init:fN,destroy:Im,openSettings:()=>_o("general"),openVocabBook:()=>_o("vocab"),getConfig:q,updateConfig:ar,registerLanguage:wn,getLanguage:ot,listLanguages:To,registerDictionary:pt,listDictionaries:ua,lookupWord:fi,registerTranslator:On,listTranslators:Oi,translateText:gt};if(t[rr]=n,Ea=Ef({getConfig:q,updateConfig:ar,syncConfigToState:Eo}),!e.silent){let o=ot(q().targetLang)?.name||q().targetLang;Se(`\u5DF2\u52A0\u8F7D v${sr}\uFF08\u5F53\u524D\u8BED\u79CD\uFF1A${o}\uFF09`,"success")}return n}function JT(){_o("general")}function YT(){_o("vocab")}export{Im as destroy,fN as init,JT as openSettings,YT as openVocabBook,pt as registerDictionary,wn as registerLanguage,On as registerTranslator,sr as version};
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
