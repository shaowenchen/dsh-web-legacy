(function(){
window.__ModuleLoader__.load({id:"dsh-kdbx",factory(ga){var Aa={exports:{}},Wr=Aa.exports,Bt=Object.create,fa=Object.defineProperty,Nt=Object.getOwnPropertyDescriptor,At=Object.getOwnPropertyNames,St=Object.getPrototypeOf,zt=Object.prototype.hasOwnProperty,Tt=(e,a)=>{for(var r in a)fa(e,r,{get:a[r],enumerable:!0})},Wa=(e,a,r,l)=>{if(a&&typeof a=="object"||typeof a=="function")for(let s of At(a))!zt.call(e,s)&&s!==r&&fa(e,s,{get:()=>a[s],enumerable:!(l=Nt(a,s))||l.enumerable});return e},ya=(e,a,r)=>(r=e!=null?Bt(St(e)):{},Wa(a||!e||!e.__esModule?fa(r,"default",{value:e,enumerable:!0}):r,e)),Pt=e=>Wa(fa({},"__esModule",{value:!0}),e),Ya={};Tt(Ya,{apply:()=>Hr,inject:()=>Pr,name:()=>Tr}),Aa.exports=Pt(Ya);var n=ya(ga("react"),1),Ht="api/dsh.kdbx",va=["Title","UserName","Password","URL","Notes"],Mt={"invalid-credentials":"errors.invalidCredentials","vault-locked":"errors.locked","file-exists":"errors.fileExists","file-changed":"errors.fileChanged","file-not-found":"errors.fileNotFound","not-kdbx":"errors.notKdbx","unsupported-format":"errors.unsupported","unsupported-feature":"errors.unsupported","file-corrupt":"errors.corrupt","invalid-keyfile":"errors.keyfile","too-large":"errors.tooLarge","path-not-allowed":"errors.pathNotAllowed","raw-password-disabled":"errors.rawPasswordDisabled","reveal-disabled":"errors.revealDisabled","mutations-disabled":"errors.mutationsDisabled","entry-not-found":"errors.notFound","group-not-found":"errors.notFound","attachment-not-found":"errors.notFound","custom-icon-not-found":"errors.notFound","too-many-vaults":"errors.tooManyVaults","vault-dirty":"errors.vaultDirty","local-write-failed":"errors.localWriteFailed","local-permission":"errors.localWritePermission","local-picker-failed":"errors.localPickerFailed","local-read-failed":"errors.localReadFailed"};function Rt(e,a){let r=typeof e=="string"?e:"";if(!a||typeof a!="object")return r;for(let[l,s]of Object.entries(a))r=r.split(`{${l}}`).join(s==null?"":String(s));return r}function Kt(e){return(a,r)=>{let l;try{l=typeof e=="function"?e(a):void 0}catch{l=void 0}return(l==null||l==="")&&(l=a),Rt(l,r)}}function X(e,a){let r=a&&typeof a=="object"?a.code:void 0,l=a instanceof Error?a.message:String(a!=null?a:"");if(r==="unsupported-feature"&&l)return l;if(r==="attachment-exists")return e("entry.attachmentExisting");let s=r?Mt[r]:void 0;return s?e(s,{message:l}):/key file|keyfile/i.test(l)?e("errors.keyfile"):/not a KDBX|BadSignature/i.test(l)?e("errors.notKdbx"):/password|InvalidKey|credential/i.test(l)&&/incorrect|invalid/i.test(l)?e("errors.invalidCredentials"):e("errors.generic",{message:l})}async function T(e,a={}){let r;try{r=await fetch(Ht,{method:"POST",credentials:"same-origin",headers:{"content-type":"application/json",accept:"application/json"},body:JSON.stringify({op:e,...a})})}catch(s){throw Object.assign(new Error(s instanceof Error?s.message:"Network request failed"),{code:"network"})}let l;try{l=await r.json()}catch{l=void 0}if(!r.ok||!l||l.ok===!1){let s=new Error(l&&typeof l.error=="string"?l.error:`Request failed (${r.status})`);throw s.code=l&&typeof l.code=="string"?l.code:"http-failed",s.details=l&&l.details,s.status=r.status,s}return l}function L(e){if(!e||typeof e!="object"||Array.isArray(e))return e;let{ok:a,...r}=e;return r}function Za(e){return[...new Set(String(e||"").split(/[,;]/).map(a=>a.trim()).filter(Boolean))]}function Lt(e){if(!e)return"";let a=new Date(e);if(Number.isNaN(a.getTime()))return"";let r=l=>String(l).padStart(2,"0");return`${a.getFullYear()}-${r(a.getMonth()+1)}-${r(a.getDate())}T${r(a.getHours())}:${r(a.getMinutes())}`}function It(e){if(!e)return null;let a=new Date(e);return Number.isNaN(a.getTime())?null:a.toISOString()}function Sa(e){if(!e)return"";let a=new Date(e);if(Number.isNaN(a.getTime()))return"";try{return a.toLocaleString()}catch{return a.toISOString()}}function wa(e){let a=Number(e);return!Number.isFinite(a)||a<0?"":a<1024?`${a} B`:a<1024*1024?`${Math.round(a/1024*10)/10} KiB`:`${Math.round(a/1024/1024*10)/10} MiB`}function ca(e,a){return(typeof(a==null?void 0:a.title)=="string"?a.title:"").trim()?a.title:(typeof(a==null?void 0:a.username)=="string"?a.username:"").trim()?a.username:(typeof(a==null?void 0:a.url)=="string"?a.url:"").trim()?a.url:e("entry.untitled")}function Ut(e,a){for(let r of[e==null?void 0:e.username,e==null?void 0:e.url])if(typeof r=="string"&&!(!r.trim()||r===a))return r;return"—"}async function _a(e){if(typeof navigator<"u"&&navigator.clipboard&&navigator.clipboard.writeText)try{return await navigator.clipboard.writeText(e),!0}catch{}try{let a=document.createElement("textarea");a.value=e,a.setAttribute("readonly",""),a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select();let r=document.execCommand("copy");return document.body.removeChild(a),r}catch{return!1}}function Ja(e){return new Promise((a,r)=>{let l=new FileReader;l.onerror=()=>r(l.error||new Error("Could not read the file")),l.onload=()=>{let s=typeof l.result=="string"?l.result:"",p=s.indexOf(",");a(p>=0?s.slice(p+1):s)},l.readAsDataURL(e)})}function Qa(e){let a=atob(String(e||"")),r=new Uint8Array(a.length);for(let l=0;l<a.length;l+=1)r[l]=a.charCodeAt(l);return r}function Ea(e,a){let r=Qa(a),l=new Blob([r]),s=URL.createObjectURL(l),p=document.createElement("a");p.href=s,p.download=e,p.rel="noopener",document.body.appendChild(p),p.click(),p.remove(),setTimeout(()=>URL.revokeObjectURL(s),1e4)}function et(e,a){if(!e||!a)return null;if(e.id===a)return e;for(let r of e.groups||[]){let l=et(r,a);if(l)return l}return null}function jt(e,a){var r,l,s,p;return a?a.algorithm==="AES-KDF"?e("settings.kdfSummaryAes",{rounds:(r=a.rounds)!=null?r:0}):e("settings.kdfSummaryArgon",{algorithm:a.algorithm||"unknown",memory:(l=a.memoryMiB)!=null?l:"?",iterations:(s=a.iterations)!=null?s:"?",parallelism:(p=a.parallelism)!=null?p:"?"}):""}function at(e,a){if(!a||a.agentTools===!1)return e("panel.agentToolsDisabled");let r=l=>e(l?"common.on":"common.off");return e("panel.agentAccessSummary",{reveal:r(a.allowAgentReveal),mutations:r(a.allowAgentMutations),passwordArgs:r(a.allowPasswordInTools)})}var Ot=ya(ga("react"),1),{useCallback:tt,useSyncExternalStore:$t}=Ot,pa=new Map,za=new Set;function rt(){for(let e of[...za])try{e()}catch{}}function Oe(e,a){let r=new Error(a||e);return r.code=e,r}function nt(e){return e?{code:typeof e.code=="string"&&e.code?e.code:"local-write-failed",message:e instanceof Error?e.message:String(e)}:null}function Ta(){if(typeof window>"u")return!1;let e=typeof navigator<"u"?String(navigator.userAgent||""):"";if(/Android|iPhone|iPad|iPod|Mobile|HarmonyOS/i.test(e)||typeof navigator<"u"&&navigator.userAgentData&&navigator.userAgentData.mobile)return!0;try{if(typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches)return!0}catch{}return!1}function Xt(){return typeof window<"u"&&typeof window.showOpenFilePicker=="function"&&!Ta()}function lt(){return typeof window<"u"&&typeof window.showSaveFilePicker=="function"&&!Ta()}function Vt({accept:e,multiple:a=!1}={}){return new Promise((r,l)=>{if(typeof document>"u"||!document.body){l(Oe("local-picker-failed","The browser file picker is unavailable"));return}let s=document.createElement("input");s.type="file",s.style.position="fixed",s.style.left="-10000px",s.style.top="0",s.style.width="1px",s.style.height="1px",s.style.opacity="0",e&&(s.accept=e),s.multiple=!!a;let p=!1,m=null,h=()=>{let k=s.files&&s.files[0];return k?{fileName:k.name,file:k,handle:null}:null},v=()=>{m&&clearTimeout(m),m=setTimeout(()=>{let k=h();b(k||null)},500)},c=()=>{m&&clearTimeout(m),typeof window<"u"&&window.removeEventListener("focus",v),s.remove()},b=k=>{p||(p=!0,c(),r(k))};s.addEventListener("change",()=>{b(h())}),s.addEventListener("cancel",()=>b(null)),document.body.appendChild(s),typeof window<"u"&&window.addEventListener("focus",v);try{s.click()}catch(k){b(null),l(Oe("local-picker-failed",k instanceof Error?k.message:String(k)))}})}function st(e,a){if(!(!Array.isArray(a)||a.length===0))return[{description:e||"Files",accept:{"application/octet-stream":a}}]}async function dt(e){if(!e||typeof e.queryPermission!="function")return;let a=await e.queryPermission({mode:"readwrite"});if(a!=="granted"&&typeof e.requestPermission=="function"&&(a=await e.requestPermission({mode:"readwrite"})),a!=="granted")throw Oe("local-permission","Write permission for the local file was denied")}async function na({description:e,extensions:a,writable:r=!1,multiple:l=!1}={}){if(Xt())try{let p={multiple:!!l,excludeAcceptAllOption:!1};r&&(p.mode="readwrite");let m=st(e,a);m&&(p.types=m);let h=await window.showOpenFilePicker(p),v=l?h:[h[0]],c=[];for(let b of v){if(!b)continue;let k;try{k=await b.getFile()}catch(w){throw Oe("local-read-failed",w instanceof Error?w.message:String(w))}let y=b;if(r)try{await dt(b)}catch{y=null}c.push({fileName:b.name||k.name,file:k,handle:y})}return l?c:c[0]||null}catch(p){if(p&&p.name==="AbortError")return null;if(p&&p.code)throw p;if(!(p&&["TypeError","SecurityError","NotSupportedError","NotAllowedError"].includes(p.name)))throw Oe("local-picker-failed",p instanceof Error?p.message:String(p))}let s=!Ta()&&Array.isArray(a)&&a.length>0?a.join(","):void 0;try{return await Vt({accept:s,multiple:l})}catch(p){throw p&&p.code?p:Oe("local-picker-failed",p instanceof Error?p.message:String(p))}}async function Gt({suggestedName:e,description:a,extensions:r}={}){if(!lt())return null;try{let l={suggestedName:e||"vault.kdbx"},s=st(a,r);s&&(l.types=s);let p=await window.showSaveFilePicker(l);return{fileName:p.name,handle:p}}catch(l){if(l&&l.name==="AbortError"||l&&["TypeError","SecurityError","NotSupportedError"].includes(l.name))return null;throw Oe("local-picker-failed",l instanceof Error?l.message:String(l))}}async function Qe(e){try{return await Ja(e)}catch(a){throw Oe("local-read-failed",a instanceof Error?a.message:String(a))}}async function qt(e){if(!e||typeof e.getFile!="function")return null;let a=!0;try{if(typeof e.requestPermission=="function"){let r=await e.requestPermission({mode:"readwrite"});if(a=r==="granted",!a&&(r=await e.requestPermission({mode:"read"}),r!=="granted"))return null}else if(typeof e.queryPermission=="function"){let r=await e.queryPermission({mode:"readwrite"});if(a=r==="granted",!a&&(r=await e.queryPermission({mode:"read"}),r!=="granted"))return null}return{file:await e.getFile(),handle:a?e:null}}catch{return null}}async function Pa(e,a){var r;if(!e||typeof e.createWritable!="function")throw Oe("local-write-failed","The local file is not writable");try{await dt(e);let l=Qa(a),s=await e.createWritable();try{await s.write(new Blob([l])),await s.close()}catch(p){try{await((r=s.abort)==null?void 0:r.call(s))}catch{}throw p}}catch(l){if(l&&l.code)throw l;let s=l&&l.name;throw s==="NotAllowedError"||s==="SecurityError"?Oe("local-permission","Write permission for the local file was denied"):Oe("local-write-failed",l instanceof Error?l.message:String(l))}}function Ze(e){return pa.get(e)||null}function Wt(e){return za.add(e),()=>za.delete(e)}function Ve(e,a={}){if(!e)return null;let r={...pa.get(e)||{id:e,fileName:"vault.kdbx",handle:null,needsDownload:!1,lastError:null,lastSyncedAt:null},...a,id:e};return pa.set(e,r),rt(),r}function it(e,{fileName:a,handle:r,needsDownload:l}={}){var p;if(!e)return null;let s=pa.get(e);return Ve(e,{fileName:a||(s==null?void 0:s.fileName)||"vault.kdbx",handle:r!==void 0?r:(p=s==null?void 0:s.handle)!=null?p:null,...l!==void 0?{needsDownload:!!l}:{}})}function la(e){e&&pa.delete(e)&&rt()}function ot(e){let a=tt(l=>Wt(l),[]),r=tt(()=>Ze(e),[e]);return $t(a,r,()=>null)}async function ut(e,a,r){let l=Ze(e);if(l){if(!l.handle){Ve(e,{fileName:a&&a.fileName||l.fileName,needsDownload:!0});return}try{let s=r&&typeof r=="object"?r:null;(!s||typeof s.dataBase64!="string")&&(s=L(await T("exportBytes",{vault:e}))),await Pa(l.handle,s.dataBase64),Ve(e,{fileName:s.fileName||l.fileName,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()})}catch(s){Ve(e,{needsDownload:!0,lastError:nt(s)})}}}async function Pe(e,{force:a=!1}={}){let r=Ze(e),l=L(await T("save",{vault:e,force:!!a,...r&&r.handle?{includeData:!0}:{}})),{exported:s,...p}=l;return await ut(e,p,s),p}async function Ha(e){await ut(e,null,null)}async function Yt(e,{force:a=!1}={}){let r=Ze(e),l=L(await T("save",{vault:e,force:!!a})),s=L(await T("exportBytes",{vault:e,force:!!a})),p=s.fileName||(r==null?void 0:r.fileName)||l.fileName||"vault.kdbx";if(r&&r.handle)try{await Pa(r.handle,s.dataBase64),Ve(e,{fileName:p,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()})}catch(m){throw Ve(e,{needsDownload:!0,lastError:nt(m)}),m}else Ea(p,s.dataBase64),r&&Ve(e,{fileName:p,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()});return{info:l,fileName:p}}async function Zt(e,{force:a=!1}={}){let r=Ze(e),l=L(await T("save",{vault:e,force:!!a})),s=L(await T("exportBytes",{vault:e,force:!!a})),p=s.fileName||(r==null?void 0:r.fileName)||l.fileName||"vault.kdbx";return Ea(p,s.dataBase64),r&&Ve(e,{fileName:p,...r.handle?{}:{needsDownload:!1,lastError:null}}),{info:l,fileName:p}}async function ct(e,{force:a=!0}={}){let r=Ze(e),l,s=null;if(r&&r.handle)try{l=await r.handle.getFile()}catch(h){throw Oe("local-read-failed",h instanceof Error?h.message:String(h))}else{let h=await na({description:"KDBX",extensions:[".kdbx"],writable:!0});if(!h)return null;l=h.file,s=h.handle||null}let p=await Qe(l),m=L(await T("reloadUploaded",{vault:e,dataBase64:p,force:!!a}));return Ve(e,{fileName:l.name||(r==null?void 0:r.fileName)||m.fileName,handle:s||(r==null?void 0:r.handle)||null,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()}),m}var pt="dsh-kdbx.recents.v2",bt="dsh-kdbx.hidden-files.v1",ht="dsh-kdbx.auto-lock-minutes.v1",_t="dsh-kdbx",Fa="file-handles",Ge,Ma;function mt(){try{if(typeof window>"u"||!window.localStorage)return[];let e=JSON.parse(window.localStorage.getItem(bt)||"[]");return Array.isArray(e)?[...new Set(e.filter(a=>typeof a=="string"&&a.trim()!==""))]:[]}catch{return[]}}function Da(e){let a=[...new Set((Array.isArray(e)?e:[]).filter(r=>typeof r=="string"&&r.trim()!==""))];try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(bt,JSON.stringify(a))}catch{}return a}function Jt(){try{if(typeof window>"u"||!window.localStorage)return null;let e=window.localStorage.getItem(ht);if(e===null||e==="")return null;let a=Number(e);return!Number.isInteger(a)||a<0||a>1440?null:a}catch{return null}}function Qt(e){let a=Number(e);if(!Number.isInteger(a)||a<0||a>1440)return!1;try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(ht,String(a))}catch{}return!0}function er(){try{if(typeof crypto<"u"&&typeof crypto.randomUUID=="function")return crypto.randomUUID()}catch{}return`r-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function ar(e){if(!e||typeof e!="object"||typeof e.id!="string"||!e.id.trim()||typeof e.fileName!="string"||!e.fileName.trim())return null;let a=typeof e.lastOpenedAt=="string"?e.lastOpenedAt:null,r=Number(e.size),l=typeof e.hostPath=="string"&&e.hostPath.trim()?e.hostPath.trim():null,s=typeof e.hostKeyFile=="string"&&e.hostKeyFile.trim()?e.hostKeyFile.trim():null;return{id:e.id,fileName:e.fileName,name:typeof e.name=="string"?e.name:"",size:Number.isFinite(r)&&r>=0?r:null,lastOpenedAt:a,hostPath:l,hostKeyFile:s}}function Ra(){if(Ge)return Ge;try{if(typeof window>"u"||!window.localStorage)return Ge=[],Ge;let e=window.localStorage.getItem(pt);if(!e)return Ge=[],Ge;let a=JSON.parse(e),r=Array.isArray(a)?a.map(ar).filter(Boolean):[];r.sort((l,s)=>String(s.lastOpenedAt||"").localeCompare(String(l.lastOpenedAt||""))),Ge=r.slice(0,10)}catch{Ge=[]}return Ge}function xt(e){Ge=e.slice(0,10);try{if(typeof window>"u"||!window.localStorage)return;window.localStorage.setItem(pt,JSON.stringify(Ge))}catch{}}function tr(){return typeof indexedDB>"u"?Promise.resolve(null):(Ma||(Ma=new Promise(e=>{try{let a=indexedDB.open(_t,1);a.onupgradeneeded=()=>{let r=a.result;r.objectStoreNames.contains(Fa)||r.createObjectStore(Fa)},a.onsuccess=()=>{let r=a.result;r.onversionchange=()=>{try{r.close()}catch{}},e(r)},a.onerror=()=>e(null),a.onblocked=()=>e(null)}catch{e(null)}})),Ma)}async function Ka(e,a){let r=await tr();return r?new Promise(l=>{try{let s=r.transaction(Fa,e),p=s.objectStore(Fa),m=a(p),h=null;m&&(m.onsuccess=()=>{var v;h=(v=m.result)!=null?v:null}),s.oncomplete=()=>l(e==="readonly"?h:!0),s.onerror=()=>l(null),s.onabort=()=>l(null)}catch{l(null)}}):null}function La(e){return Ka("readonly",a=>a.get(e))}async function rr(e,a){await Ka("readwrite",r=>r.put(a,e))}async function kt(e){await Ka("readwrite",a=>a.delete(e))}async function nr(){let e=Ra(),a=[];for(let r of e){let l=r.hostPath?null:await La(r.id);a.push({...r,handle:l||null})}return a}async function Ia({id:e,fileName:a,name:r,size:l,handle:s,hostPath:p,hostKeyFile:m}={}){let h=typeof a=="string"&&a.trim()?a.trim():"vault.kdbx",v=typeof p=="string"&&p.trim()?p.trim():null,c=m!==void 0,b=typeof m=="string"&&m.trim()?m.trim():null,k=[...Ra()],y=-1;if(typeof e=="string"&&e&&(y=k.findIndex(E=>E.id===e)),y<0&&v&&(y=k.findIndex(E=>E.hostPath===v)),y<0)if(s){for(let E=0;E<k.length;E+=1){if(k[E].hostPath)continue;let R=await La(k[E].id);if(R)try{if(R===s||typeof R.isSameEntry=="function"&&await R.isSameEntry(s)){y=E;break}}catch{}}if(y<0){let E=k.findIndex(R=>!R.hostPath&&R.fileName===h);E>=0&&(await La(k[E].id)||(y=E))}}else y=k.findIndex(E=>!E.hostPath&&E.fileName===h);let w;y>=0?(w=k[y].id,k.splice(y,1)):typeof e=="string"&&e?w=e:w=er();let F=Number(l),g={id:w,fileName:h,name:typeof r=="string"?r:"",size:Number.isFinite(F)&&F>=0?F:null,lastOpenedAt:new Date().toISOString(),...v?{hostPath:v}:{},...v&&c?{hostKeyFile:b}:{}};k.unshift(g);let A=k.slice(0,10),j=k.slice(10);xt(A);for(let E of j)await kt(E.id);return s&&await rr(w,s),{...g,handle:s||null}}function lr(e,a){let r=typeof e=="string"&&e.trim()?e.trim():"";if(!r)return!1;let l=typeof a=="string"&&a.trim()?a.trim():null,s=!1,p=Ra().map(m=>m.hostPath!==r||(m.hostKeyFile||null)===l?m:(s=!0,{...m,hostKeyFile:l}));return s&&xt(p),s}async function sr(e){e&&await kt(e)}var t=ya(ga("react"),1),d=ya(ga("react"),1),{useCallback:gt,useEffect:dr,useId:ir,useRef:Ua,useState:or}=d,ba=[],H={fill:"none",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"},ft={key:d.createElement(d.Fragment,null,d.createElement("circle",{cx:"8",cy:"15",r:"4",...H}),d.createElement("path",{d:"M11 12 20 3M16 7l2 2M18 5l2 2",...H})),shield:d.createElement(d.Fragment,null,d.createElement("path",{d:"M12 3 19 6v6c0 4-3 7-7 9-4-2-7-5-7-9V6Z",...H}),d.createElement("path",{d:"m9 12 2 2 4-4",...H})),folder:d.createElement(d.Fragment,null,d.createElement("path",{d:"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",...H})),folderOpen:d.createElement(d.Fragment,null,d.createElement("path",{d:"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v2H3Z",...H}),d.createElement("path",{d:"M3 11h18l-2 8H5Z",...H})),trash:d.createElement(d.Fragment,null,d.createElement("path",{d:"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6",...H})),lock:d.createElement(d.Fragment,null,d.createElement("rect",{x:"4",y:"10",width:"16",height:"11",rx:"2",...H}),d.createElement("path",{d:"M8 10V7a4 4 0 0 1 8 0v3",...H})),unlock:d.createElement(d.Fragment,null,d.createElement("rect",{x:"4",y:"10",width:"16",height:"11",rx:"2",...H}),d.createElement("path",{d:"M8 10V7a4 4 0 0 1 7-2.6",...H})),save:d.createElement(d.Fragment,null,d.createElement("path",{d:"M5 3h11l3 3v15H5Z",...H}),d.createElement("path",{d:"M8 3v6h8V3M8 21v-7h8v7",...H})),plus:d.createElement("path",{d:"M12 5v14M5 12h14",...H}),minus:d.createElement("path",{d:"M5 12h14",...H}),search:d.createElement(d.Fragment,null,d.createElement("circle",{cx:"11",cy:"11",r:"7",...H}),d.createElement("path",{d:"m20 20-4-4",...H})),copy:d.createElement(d.Fragment,null,d.createElement("rect",{x:"8",y:"8",width:"12",height:"12",rx:"2",...H}),d.createElement("path",{d:"M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2",...H})),eye:d.createElement(d.Fragment,null,d.createElement("path",{d:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z",...H}),d.createElement("circle",{cx:"12",cy:"12",r:"3",...H})),eyeOff:d.createElement(d.Fragment,null,d.createElement("path",{d:"M3 3l18 18M10.6 5.2A10.7 10.7 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3 3.8M6.2 6.4A17 17 0 0 0 2 12s4 7 10 7c1.3 0 2.5-.3 3.6-.8",...H}),d.createElement("path",{d:"M9.9 9.9a3 3 0 0 0 4.2 4.2",...H})),download:d.createElement(d.Fragment,null,d.createElement("path",{d:"M12 3v12M7 10l5 5 5-5M4 21h16",...H})),upload:d.createElement(d.Fragment,null,d.createElement("path",{d:"M12 21V9M7 14l5-5 5 5M4 3h16",...H})),close:d.createElement("path",{d:"M6 6l12 12M18 6 6 18",...H}),more:d.createElement(d.Fragment,null,d.createElement("circle",{cx:"5",cy:"12",r:"1.5",fill:"currentColor"}),d.createElement("circle",{cx:"12",cy:"12",r:"1.5",fill:"currentColor"}),d.createElement("circle",{cx:"19",cy:"12",r:"1.5",fill:"currentColor"})),settings:d.createElement(d.Fragment,null,d.createElement("circle",{cx:"12",cy:"12",r:"3",...H}),d.createElement("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1",...H})),back:d.createElement("path",{d:"M15 5l-7 7 7 7",...H}),chevronRight:d.createElement("path",{d:"M9 6l6 6-6 6",...H}),chevronDown:d.createElement("path",{d:"M6 9l6 6 6-6",...H}),file:d.createElement(d.Fragment,null,d.createElement("path",{d:"M6 3h8l4 4v14H6Z",...H}),d.createElement("path",{d:"M14 3v4h4",...H}),d.createElement("path",{d:"M9 12h6M9 16h6",...H})),clock:d.createElement(d.Fragment,null,d.createElement("circle",{cx:"12",cy:"12",r:"9",...H}),d.createElement("path",{d:"M12 7v5l3 2",...H})),info:d.createElement(d.Fragment,null,d.createElement("circle",{cx:"12",cy:"12",r:"9",...H}),d.createElement("path",{d:"M12 11v6",...H}),d.createElement("circle",{cx:"12",cy:"8",r:"1",fill:"currentColor"})),refresh:d.createElement(d.Fragment,null,d.createElement("path",{d:"M20 12a8 8 0 1 1-2.3-5.7M20 3v5h-5",...H})),warning:d.createElement(d.Fragment,null,d.createElement("path",{d:"M12 3 2 21h20Z",...H}),d.createElement("path",{d:"M12 9v5",...H}),d.createElement("circle",{cx:"12",cy:"17.5",r:"1",fill:"currentColor"})),eyeKey:d.createElement(d.Fragment,null,d.createElement("circle",{cx:"7",cy:"16",r:"4",...H}),d.createElement("path",{d:"M10 13 21 2M16 7l2 2M18 5l2 2",...H})),home:d.createElement(d.Fragment,null,d.createElement("path",{d:"M3 11 12 3l9 8M5 10v10h5v-6h4v6h5V10",...H})),arrowUp:d.createElement("path",{d:"M12 19V5M6 11l6-6 6 6",...H})};function D({name:e,size:a=16,className:r}){return d.createElement("svg",{className:r,width:a,height:a,viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},ft[e]||ft.key)}function yt(e){return e?[...e.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter(a=>!a.hasAttribute("disabled")&&a.getAttribute("aria-hidden")!=="true"):[]}function da({title:e,children:a,footer:r,onClose:l,wide:s=!1,tt:p}){let m=Ua(null),h=Ua(l);h.current=l;let v=ir();return dr(()=>{let c=typeof document<"u"?document.activeElement:null,b=m.current;if(!b)return;ba.push(v);let k=b.querySelector("[data-autofocus]")||yt(b)[0];k&&typeof k.focus=="function"&&k.focus();let y=w=>{var j;if(ba[ba.length-1]!==v)return;if(w.key==="Escape"){w.preventDefault(),w.stopPropagation(),(j=h.current)==null||j.call(h);return}if(w.key!=="Tab")return;let F=yt(b);if(F.length===0){w.preventDefault();return}let g=F[0],A=F[F.length-1];w.shiftKey&&document.activeElement===g?(w.preventDefault(),A.focus()):!w.shiftKey&&document.activeElement===A&&(w.preventDefault(),g.focus())};return document.addEventListener("keydown",y,!0),()=>{document.removeEventListener("keydown",y,!0);let w=ba.lastIndexOf(v);w>=0&&ba.splice(w,1),c&&typeof c.focus=="function"&&document.contains(c)&&c.focus()}},[]),d.createElement("div",{className:"dsh-kdbx-modal-layer",role:"presentation",onMouseDown:c=>{var b;c.target===c.currentTarget&&((b=h.current)==null||b.call(h))}},d.createElement("div",{ref:m,className:`dsh-kdbx-modal${s?" dsh-kdbx-modal-wide":""}`,role:"dialog","aria-modal":"true","aria-labelledby":v},d.createElement("header",{className:"dsh-kdbx-modal-header"},d.createElement("h2",{id:v,className:"dsh-kdbx-modal-title"},e),d.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn","aria-label":p?p("modal.close"):"Close",title:p?p("modal.close"):"Close",onClick:()=>{var c;return(c=h.current)==null?void 0:c.call(h)}},d.createElement(D,{name:"close",size:16}))),d.createElement("div",{className:"dsh-kdbx-modal-body"},a),r?d.createElement("footer",{className:"dsh-kdbx-modal-footer"},r):null))}function ur({tt:e,title:a,message:r,confirmLabel:l,danger:s=!1,onConfirm:p,onCancel:m}){return d.createElement(da,{title:a||e("common.confirmTitle"),onClose:m,tt:e,footer:d.createElement(d.Fragment,null,d.createElement("button",{type:"button",className:"dsh-kdbx-btn","data-autofocus":!0,onClick:m},e("common.cancel")),d.createElement("button",{type:"button",className:`dsh-kdbx-btn ${s?"dsh-kdbx-btn-danger":"dsh-kdbx-btn-primary"}`,onClick:p},l||e("common.confirm")))},d.createElement("p",{className:"dsh-kdbx-confirm-text"},r))}function Ca(e){let[a,r]=or(null),l=Ua(null),s=gt(h=>new Promise(v=>{l.current=v,r(h)}),[]),p=gt(h=>{let v=l.current;l.current=null,r(null),v&&v(h)},[]),m=a?d.createElement(ur,{tt:e,...a,onConfirm:()=>p(!0),onCancel:()=>p(!1)}):null;return[s,m]}function cr({message:e}){return e?d.createElement("div",{className:"dsh-kdbx-toast",role:"status","aria-live":"polite"},d.createElement(D,{name:"shield",size:15}),d.createElement("span",null,e)):null}function He({label:e}){return d.createElement("span",{className:"dsh-kdbx-spinner-wrap",role:"status"},d.createElement("span",{className:"dsh-kdbx-spinner","aria-hidden":"true"}),e?d.createElement("span",null,e):null)}function ia({icon:e="key",title:a,hint:r}){return d.createElement("div",{className:"dsh-kdbx-empty"},d.createElement("div",{className:"dsh-kdbx-empty-icon"},d.createElement(D,{name:e,size:24})),d.createElement("div",{className:"dsh-kdbx-empty-title"},a),r?d.createElement("div",{className:"dsh-kdbx-empty-hint"},r):null)}function de({label:e,hint:a,children:r}){return d.createElement("label",{className:"dsh-kdbx-field"},d.createElement("span",{className:"dsh-kdbx-field-label"},e),r,a?d.createElement("span",{className:"dsh-kdbx-field-hint"},a):null)}function ha({tt:e,label:a,value:r,detail:l,onChoose:s,onClear:p,chooseLabel:m,hint:h,prominent:v=!1,disabled:c=!1,readOnly:b=!1}){let k=r?String(r).split(/[\\/]/).pop():"";return d.createElement("div",{className:"dsh-kdbx-field"},d.createElement("span",{className:"dsh-kdbx-field-label"},a),r?d.createElement("div",{className:"dsh-kdbx-file-card","data-prominent":v?"true":void 0},d.createElement("span",{className:"dsh-kdbx-file-icon"},d.createElement(D,{name:"file",size:17})),d.createElement("div",{className:"dsh-kdbx-file-meta"},d.createElement("strong",{title:k},k),d.createElement("span",{title:l||r},l||r)),b?null:d.createElement("div",{className:"dsh-kdbx-file-actions"},d.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:c,onClick:s},e("common.change")),p?d.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("common.remove"),"aria-label":e("common.remove"),disabled:c,onClick:p},d.createElement(D,{name:"close",size:14})):null)):d.createElement("button",{type:"button",className:`dsh-kdbx-file-choose${v?" dsh-kdbx-file-choose-prominent":""}`,disabled:c,onClick:s},d.createElement(D,{name:"folder",size:17}),d.createElement("span",null,m)),h?d.createElement("span",{className:"dsh-kdbx-field-hint"},h):null)}function sa({checked:e,onChange:a,label:r,title:l}){return d.createElement("label",{className:"dsh-kdbx-switch",title:l},d.createElement("input",{type:"checkbox",role:"switch",checked:e,onChange:s=>a(s.target.checked)}),d.createElement("span",{className:"dsh-kdbx-switch-track","aria-hidden":"true"},d.createElement("span",null)),d.createElement("span",{className:"dsh-kdbx-switch-label"},r))}var{useCallback:pr,useEffect:_e,useRef:ra,useState:$}=t,br=/^#[0-9a-fA-F]{6}$/;function ma(e){var r,l,s,p,m,h,v,c,b;let a=(Array.isArray(e.fields)?e.fields:[]).filter(k=>!va.includes(k.name)).map((k,y)=>{var w;return{key:`${k.name||"field"}-${y}`,name:k.name,value:(w=k.value)!=null?w:"",protected:!!k.protected}});return{title:(r=e.title)!=null?r:"",username:(l=e.username)!=null?l:"",password:(s=e.password)!=null?s:"",url:(p=e.url)!=null?p:"",notes:(m=e.notes)!=null?m:"",tags:(e.tags||[]).join(", "),customFields:a,groupId:e.groupId||"",expires:!!e.expires,expiryTime:Lt(e.expiryTime),overrideUrl:(h=e.overrideUrl)!=null?h:"",icon:(v=e.icon)!=null?v:0,fgColor:(c=e.fgColor)!=null?c:"",bgColor:(b=e.bgColor)!=null?b:""}}async function vt(e,a,r,l){await _a(e)?r(a("common.copied")):l(a("common.copyFailed"))}function hr({tt:e,vault:a,entryId:r,notify:l}){let[s,p]=$(null),[m,h]=$(0),[v,c]=$(Date.now()),[b,k]=$(""),y=ra(!1),w=pr(async()=>{if(!y.current){y.current=!0;try{let A=L(await T("totp",{vault:a.id,entryId:r}));p(A),h(Date.now()+Math.max(0,Number(A.remaining)||0)*1e3),c(Date.now()),k("")}catch(A){k(X(e,A))}finally{y.current=!1}}},[a.id,r,e]);if(_e(()=>{w();let A=setInterval(()=>c(Date.now()),500);return()=>clearInterval(A)},[w]),_e(()=>{s&&v>=m&&w()},[v,m,s,w]),b)return t.createElement("section",{className:"dsh-kdbx-totp dsh-kdbx-totp-error","aria-label":e("totp.title")},t.createElement("div",{className:"dsh-kdbx-section-title"},t.createElement(D,{name:"clock",size:14})," ",e("totp.title")),t.createElement("div",{className:"dsh-kdbx-error-text"},e("totp.error",{message:b})));if(!s)return t.createElement("section",{className:"dsh-kdbx-totp","aria-label":e("totp.title")},t.createElement("div",{className:"dsh-kdbx-section-title"},t.createElement(D,{name:"clock",size:14})," ",e("totp.title")),t.createElement(He,{label:e("common.loading")}));let F=Math.max(0,Math.ceil((m-v)/1e3)),g=Math.max(0,Math.min(100,F/Math.max(1,s.period)*100));return t.createElement("section",{className:"dsh-kdbx-totp","aria-label":e("totp.title")},t.createElement("div",{className:"dsh-kdbx-section-title"},t.createElement(D,{name:"clock",size:14}),t.createElement("span",null,e("totp.title")),s.issuer?t.createElement("span",{className:"dsh-kdbx-muted"},"· ",s.issuer):null),t.createElement("div",{className:"dsh-kdbx-totp-row"},t.createElement("span",{className:"dsh-kdbx-totp-code"},s.code),t.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("totp.copy"),"aria-label":e("totp.copy"),onClick:()=>{vt(s.code,e,l,l)}},t.createElement(D,{name:"copy",size:15})),t.createElement("span",{className:"dsh-kdbx-muted"},e("totp.remaining",{seconds:F}))),t.createElement("div",{className:"dsh-kdbx-progress",role:"progressbar","aria-valuemin":"0","aria-valuemax":"100","aria-valuenow":Math.round(g)},t.createElement("span",{style:{width:`${g}%`}})))}function mr({tt:e,vault:a,entry:r,groups:l,recycleId:s,recycleAvailable:p=!0,onChanged:m,onDeleted:h,notify:v,onOpenGenerator:c,onError:b,onBackToList:k,onDirtyChange:y,saveRef:w,deleteRef:F}){var le;let[g,A]=$(()=>ma(r)),[j,E]=$(!1),[R,O]=$(!1),[q,x]=$(""),[M,z]=$(!1),[I,me]=$(null),[xe,Se]=$(!1),[ue,Ke]=$(""),[ye,Z]=$(!1),N=ra(null),Q=ra(0),[V,Me]=Ca(e),W=!!(s&&r.groupId===s),Le=W||!p,ve=JSON.stringify(g)!==JSON.stringify(ma(r));_e(()=>{typeof y=="function"&&y(ve)},[ve,y]),_e(()=>()=>{typeof y=="function"&&y(!1)},[y]);let ne=u=>A(B=>({...B,...u})),Ie=()=>{Q.current+=1,A(u=>({...u,customFields:[...u.customFields,{key:`new-field-${Q.current}`,name:"",value:"",protected:!1}]}))},be=u=>{A(B=>({...B,customFields:B.customFields.filter((_,se)=>se!==u)}))},pe=(u,B)=>{A(_=>({..._,customFields:_.customFields.map((se,Te)=>Te===u?{...se,...B}:se)}))};function $e(){let u=[],B=new Set(va);for(let ie of g.customFields){let ge=ie.name.trim();if(!ge){if(ie.value!=="")return{error:e("entry.fieldNameRequired")};continue}if(va.includes(ge))return{error:e("entry.standardField",{name:ge})};if(B.has(ge))return{error:e("entry.duplicateField",{name:ge})};B.add(ge),u.push({name:ge,value:ie.value,protected:!!ie.protected})}if(g.expires&&!g.expiryTime)return{error:e("entry.expiryRequired")};let _=Number(g.icon);if(!Number.isInteger(_)||_<0||_>68)return{error:e("entry.iconInvalid")};for(let ie of[g.fgColor,g.bgColor]){let ge=ie.trim();if(ge&&!br.test(ge))return{error:e("settings.invalidColor")}}let se=new Set(u.map(ie=>ie.name)),Te=(r.fields||[]).map(ie=>ie.name).filter(ie=>!va.includes(ie)).filter(ie=>!se.has(ie)),he={fields:[{name:"Title",value:g.title},{name:"UserName",value:g.username},{name:"Password",value:g.password},{name:"URL",value:g.url},{name:"Notes",value:g.notes},...u],removeFields:Te,tags:Za(g.tags),expires:!!g.expires,expiryTime:g.expiryTime?It(g.expiryTime):null,overrideUrl:g.overrideUrl.trim()||null,icon:_,fgColor:g.fgColor.trim()||null,bgColor:g.bgColor.trim()||null};return g.groupId&&g.groupId!==r.groupId&&(he.groupId=g.groupId),{patch:he}}async function te(){if(R)return!1;x("");let u=$e();if(u.error)return x(u.error),!1;O(!0);try{let B=L(await T("updateEntry",{vault:a.id,entryId:r.id,patch:u.patch})),_=L(await Pe(a.id));return A(ma(B)),me(null),m(B,_),v(e("entry.saveSuccess")),!0}catch(B){return x(X(e,B)),b(B),!1}finally{O(!1)}}async function ze(){x(""),O(!0);try{let u=L(await T("restoreEntry",{vault:a.id,entryId:r.id})),B=L(await Pe(a.id));A(ma(u)),m(u,B),v(e("entry.restoreSuccess"))}catch(u){x(X(e,u)),b(u)}finally{O(!1)}}async function Je(){let u=ca(e,r);if(await V({title:e("entry.delete"),message:W?e("entry.deletePermanentConfirm",{title:u}):p?e("entry.deleteConfirm",{title:u}):e("entry.deleteNoRecycleConfirm",{title:u}),confirmLabel:e(Le?"entry.deletePermanently":"common.delete"),danger:!0})){x(""),O(!0);try{await T("deleteEntry",{vault:a.id,entryId:r.id,permanent:Le});let B=L(await Pe(a.id));v(e("entry.deleteSuccess")),h(B)}catch(B){x(X(e,B)),b(B)}finally{O(!1)}}}async function qe(){Se(!0),Ke("");try{let u=L(await T("history",{vault:a.id,entryId:r.id,reveal:!1}));me(u.history||[])}catch(u){Ke(e("entry.historyLoadError",{message:X(e,u)}))}finally{Se(!1)}}function we(){let u=!M;z(u),u&&I===null&&qe()}async function J(u){var _;let B=Sa(((_=u.times)==null?void 0:_.lastModTime)||u.lastModTime)||"—";if(await V({title:e("entry.history"),message:ve?e("entry.restoreHistoryUnsavedConfirm",{time:B}):e("entry.restoreHistoryConfirm",{time:B}),confirmLabel:e("entry.restoreHistory")})){x(""),O(!0);try{let se=L(await T("restoreHistory",{vault:a.id,entryId:r.id,index:u.index})),Te=L(await Pe(a.id));A(ma(se)),m(se,Te),v(e("entry.restoreHistorySuccess")),await qe()}catch(se){x(X(e,se)),b(se)}finally{O(!1)}}}async function ce(u){let B=u.target.files&&u.target.files[0];if(u.target.value="",!B)return;let _=(r.attachments||[]).some(se=>se.name===B.name);if(!(_&&!await V({title:e("entry.replaceAttachmentTitle"),message:e("entry.replaceAttachmentConfirm",{name:B.name}),confirmLabel:e("common.replace"),danger:!0}))){x(""),Z(!0);try{let se=await Ja(B),Te=L(await T("addAttachment",{vault:a.id,entryId:r.id,name:B.name,dataBase64:se,overwrite:_})),he=L(await Pe(a.id));m(Te.entry,he),v(e("entry.attachmentAdded"))}catch(se){x(X(e,se)),b(se)}finally{Z(!1)}}}async function ke(u){x("");try{let B=L(await T("getAttachment",{vault:a.id,entryId:r.id,name:u}));Ea(u,B.dataBase64)}catch(B){x(X(e,B)),b(B)}}async function re(u){if(await V({title:e("entry.deleteAttachment"),message:e("entry.deleteAttachmentConfirm",{name:u}),confirmLabel:e("common.delete"),danger:!0})){x(""),Z(!0);try{let B=L(await T("deleteAttachment",{vault:a.id,entryId:r.id,name:u})),_=L(await Pe(a.id));m(B.entry,_),v(e("entry.attachmentRemoved"))}catch(B){x(X(e,B)),b(B)}finally{Z(!1)}}}function We(){if(typeof c=="function"){c(u=>{A(B=>({...B,password:u})),E(!0)});return}T("generatePassword",{length:20}).then(u=>{A(B=>({...B,password:u.value})),E(!0)}).catch(u=>x(X(e,u)))}let Re=r.attachments||[],Ee=g.overrideUrl.trim()||g.url.trim();return w&&(w.current=te),F&&(F.current=Je),t.createElement("div",{className:"dsh-kdbx-detail-body"},t.createElement("div",{className:"dsh-kdbx-detail-top"},k?t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-mobile-back",onClick:k},t.createElement(D,{name:"back",size:15})," ",e("entry.mobileBack")):null,t.createElement("div",{className:"dsh-kdbx-detail-heading"},t.createElement("div",{className:"dsh-kdbx-detail-title"},ca(e,r)),t.createElement("div",{className:"dsh-kdbx-muted"},(le=r.times)!=null&&le.lastModTime?e("entry.modified",{time:Sa(r.times.lastModTime)}):""))),t.createElement("div",{className:"dsh-kdbx-detail-scroll"},q?t.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},q):null,t.createElement(de,{label:e("entry.title")},t.createElement("input",{className:"dsh-kdbx-input",value:g.title,onChange:u=>ne({title:u.target.value}),autoComplete:"off"})),t.createElement(de,{label:e("entry.username")},t.createElement("input",{className:"dsh-kdbx-input",value:g.username,onChange:u=>ne({username:u.target.value}),autoComplete:"off",spellCheck:!1})),t.createElement("div",{className:"dsh-kdbx-field"},t.createElement("span",{className:"dsh-kdbx-field-label"},e("entry.password")),t.createElement("div",{className:"dsh-kdbx-input-row"},t.createElement("div",{className:"dsh-kdbx-input-with-actions"},t.createElement("input",{className:"dsh-kdbx-input",type:j?"text":"password","aria-label":e("entry.password"),value:g.password,onChange:u=>ne({password:u.target.value}),autoComplete:"new-password",spellCheck:!1}),t.createElement("button",{type:"button",className:"dsh-kdbx-inline-icon",title:e(j?"entry.hidePassword":"entry.showPassword"),"aria-label":e(j?"entry.hidePassword":"entry.showPassword"),onClick:()=>E(u=>!u)},t.createElement(D,{name:j?"eyeOff":"eye",size:15})),t.createElement("button",{type:"button",className:"dsh-kdbx-inline-icon",title:e("entry.copyPassword"),"aria-label":e("entry.copyPassword"),onClick:()=>{vt(g.password,e,v,x)},disabled:!g.password},t.createElement(D,{name:"copy",size:15}))),t.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:We},t.createElement(D,{name:"refresh",size:14})," ",e("entry.generate"))),t.createElement("span",{className:"dsh-kdbx-field-hint"},e("entry.markedProtected"))),t.createElement(de,{label:e("entry.url")},t.createElement("div",{className:"dsh-kdbx-input-row"},t.createElement("input",{className:"dsh-kdbx-input",value:g.url,onChange:u=>ne({url:u.target.value}),autoComplete:"off",spellCheck:!1}),/^https?:\/\//i.test(Ee)?t.createElement("a",{className:"dsh-kdbx-btn",href:Ee,target:"_blank",rel:"noreferrer",title:e("entry.openUrl")},t.createElement(D,{name:"file",size:14})," ",e("common.open")):null)),t.createElement(de,{label:e("entry.notes")},t.createElement("textarea",{className:"dsh-kdbx-input dsh-kdbx-textarea",rows:4,value:g.notes,onChange:u=>ne({notes:u.target.value})})),t.createElement("div",{className:"dsh-kdbx-section"},t.createElement("div",{className:"dsh-kdbx-section-title"},t.createElement("span",null,e("entry.customFields")),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",onClick:Ie},t.createElement(D,{name:"plus",size:13})," ",e("entry.addField"))),g.customFields.length===0?t.createElement("div",{className:"dsh-kdbx-muted"},e("entry.addField")):g.customFields.map((u,B)=>t.createElement("div",{className:"dsh-kdbx-custom-field",key:u.key},t.createElement("input",{className:"dsh-kdbx-input dsh-kdbx-custom-name",placeholder:e("entry.fieldName"),"aria-label":e("entry.fieldName"),value:u.name,onChange:_=>pe(B,{name:_.target.value}),autoComplete:"off",spellCheck:!1}),t.createElement("input",{className:"dsh-kdbx-input",placeholder:e("entry.fieldValue"),"aria-label":e("entry.fieldValue"),type:u.protected?"password":"text",value:u.value,onChange:_=>pe(B,{value:_.target.value}),autoComplete:"off",spellCheck:!1}),t.createElement("label",{className:"dsh-kdbx-check dsh-kdbx-custom-protected"},t.createElement("input",{type:"checkbox",checked:u.protected,onChange:_=>pe(B,{protected:_.target.checked})}),t.createElement("span",null,e("entry.fieldProtected"))),t.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("common.remove"),"aria-label":e("common.remove"),onClick:()=>be(B)},t.createElement(D,{name:"close",size:14}))))),t.createElement(de,{label:e("entry.tags"),hint:e("entry.tagsPlaceholder")},t.createElement("input",{className:"dsh-kdbx-input",value:g.tags,onChange:u=>ne({tags:u.target.value}),autoComplete:"off"})),t.createElement(de,{label:e("entry.group")},t.createElement("select",{className:"dsh-kdbx-input",value:g.groupId,onChange:u=>ne({groupId:u.target.value})},(l||[]).map(u=>t.createElement("option",{key:u.id,value:u.id,disabled:u.isRecycleBin&&u.id!==r.groupId},`${" ".repeat(Math.max(0,(u.depth||0)*2))}${u.name||"—"}${u.isRecycleBin?` (${e("tree.recycle")})`:""}`)))),t.createElement("div",{className:"dsh-kdbx-expiry-row"},t.createElement("label",{className:"dsh-kdbx-check"},t.createElement("input",{type:"checkbox",checked:g.expires,onChange:u=>ne({expires:u.target.checked})}),t.createElement("span",null,e("entry.expires"))),t.createElement("input",{className:"dsh-kdbx-input",type:"datetime-local","aria-label":e("entry.expiryTime"),value:g.expiryTime,disabled:!g.expires,onChange:u=>ne({expiryTime:u.target.value})})),t.createElement("details",{className:"dsh-kdbx-advanced"},t.createElement("summary",null,e("entry.advanced")),t.createElement(de,{label:e("entry.overrideUrl")},t.createElement("input",{className:"dsh-kdbx-input",value:g.overrideUrl,onChange:u=>ne({overrideUrl:u.target.value}),autoComplete:"off",spellCheck:!1})),t.createElement("div",{className:"dsh-kdbx-form-grid"},t.createElement(de,{label:e("entry.icon")},t.createElement("input",{className:"dsh-kdbx-input",type:"number",min:"0",max:"68",value:g.icon,onChange:u=>ne({icon:u.target.value})})),t.createElement(de,{label:e("entry.fgColor")},t.createElement("input",{className:"dsh-kdbx-input",placeholder:e("entry.colorPlaceholder"),value:g.fgColor,onChange:u=>ne({fgColor:u.target.value}),autoComplete:"off",spellCheck:!1})),t.createElement(de,{label:e("entry.bgColor")},t.createElement("input",{className:"dsh-kdbx-input",placeholder:e("entry.colorPlaceholder"),value:g.bgColor,onChange:u=>ne({bgColor:u.target.value}),autoComplete:"off",spellCheck:!1})))),r.hasTotp?t.createElement(hr,{tt:e,vault:a,entryId:r.id,notify:v}):null,t.createElement("section",{className:"dsh-kdbx-section"},t.createElement("div",{className:"dsh-kdbx-section-title"},t.createElement("span",null,t.createElement(D,{name:"file",size:14})," ",e("entry.attachments")),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:ye,onClick:()=>{var u;return(u=N.current)==null?void 0:u.click()}},ye?t.createElement(He,{label:e("entry.uploading")}):t.createElement(t.Fragment,null,t.createElement(D,{name:"upload",size:13})," ",e("entry.addAttachment"))),t.createElement("input",{ref:N,type:"file",className:"dsh-kdbx-hidden-input",onChange:u=>{ce(u)}})),Re.length===0?t.createElement("div",{className:"dsh-kdbx-muted"},e("entry.noAttachments")):t.createElement("div",{className:"dsh-kdbx-attachment-list"},Re.map(u=>t.createElement("div",{className:"dsh-kdbx-attachment-row",key:u.name},t.createElement("div",{className:"dsh-kdbx-attachment-name"},t.createElement(D,{name:"file",size:14}),t.createElement("span",{title:u.name},u.name),t.createElement("span",{className:"dsh-kdbx-muted"},wa(u.size))),t.createElement("div",{className:"dsh-kdbx-row-actions"},t.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("entry.download"),"aria-label":`${e("entry.download")} ${u.name}`,onClick:()=>{ke(u.name)}},t.createElement(D,{name:"download",size:14})),t.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("entry.deleteAttachment"),"aria-label":`${e("entry.deleteAttachment")} ${u.name}`,disabled:ye,onClick:()=>{re(u.name)}},t.createElement(D,{name:"trash",size:14}))))))),t.createElement("section",{className:"dsh-kdbx-section"},t.createElement("div",{className:"dsh-kdbx-section-title"},t.createElement("span",null,t.createElement(D,{name:"clock",size:14})," ",e("entry.history")),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",onClick:we},e(M?"common.close":"entry.historyLoad"))),M?xe?t.createElement(He,{label:e("common.loading")}):ue?t.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},ue):!I||I.length===0?t.createElement("div",{className:"dsh-kdbx-muted"},e("entry.historyEmpty")):t.createElement("div",{className:"dsh-kdbx-history-list"},I.map(u=>{var B;return t.createElement("div",{className:"dsh-kdbx-history-row",key:u.index},t.createElement("div",null,t.createElement("div",null,Sa(((B=u.times)==null?void 0:B.lastModTime)||u.lastModTime)||`#${u.index+1}`),t.createElement("div",{className:"dsh-kdbx-muted"},ca(e,u))),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:R,onClick:()=>{J(u)}},e("entry.restoreHistory")))})):null)),t.createElement("div",{className:"dsh-kdbx-detail-footer"},t.createElement("div",{className:"dsh-kdbx-detail-footer-left"},W?t.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:R,onClick:()=>{ze()}},t.createElement(D,{name:"unlock",size:14})," ",e("entry.restore")):null),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:R,onClick:()=>{te()}},R?t.createElement(He,{label:e("entry.saving")}):t.createElement(t.Fragment,null,t.createElement(D,{name:"save",size:14})," ",e("entry.save")))),Me)}function wt(e){return{name:e.name||"",notes:e.notes||"",tags:(e.tags||[]).join(", "),parentId:e.parentId||""}}function xr({tt:e,vault:a,group:r,groups:l,recycleId:s,recycleAvailable:p=!0,onChanged:m,onDeleted:h,notify:v,onError:c,onBackToList:b,onDirtyChange:k,saveRef:y}){var ye,Z;let[w,F]=$(()=>wt(r)),[g,A]=$(!1),[j,E]=$(""),[R,O]=Ca(e),q=!!(s&&r.parentId===s),x=q||!p,M=!!r.isRoot,z=!!r.isRecycleBin,I=(l||[]).filter(N=>N.id!==r.id),me=JSON.stringify(w)!==JSON.stringify(wt(r));_e(()=>{typeof k=="function"&&k(me)},[me,k]),_e(()=>()=>{typeof k=="function"&&k(!1)},[k]);async function xe(){if(g)return!1;if(E(""),!w.name.trim())return E(e("group.nameRequired")),!1;A(!0);try{let N={name:w.name.trim(),notes:w.notes,tags:Za(w.tags)};!M&&!z&&w.parentId&&w.parentId!==r.parentId&&(N.parentId=w.parentId),await T("updateGroup",{vault:a.id,groupId:r.id,patch:N});let Q=L(await Pe(a.id));return m(Q),v(e("group.saveSuccess")),!0}catch(N){return E(X(e,N)),c(N),!1}finally{A(!1)}}async function Se(){let N=r.name||e("group.title");if(await R({title:e("group.delete"),message:q?e("group.deletePermanentConfirm",{name:N}):p?e("group.deleteConfirm",{name:N}):e("group.deleteNoRecycleConfirm",{name:N}),confirmLabel:e(x?"group.deletePermanently":"common.delete"),danger:!0})){E(""),A(!0);try{await T("deleteGroup",{vault:a.id,groupId:r.id,permanent:x});let Q=L(await Pe(a.id));v(e("group.deleteSuccess")),h(Q,r.id)}catch(Q){E(X(e,Q)),c(Q)}finally{A(!1)}}}async function ue(){E(""),A(!0);try{await T("restoreGroup",{vault:a.id,groupId:r.id});let N=L(await Pe(a.id));m(N),v(e("group.restoreSuccess"))}catch(N){E(X(e,N)),c(N)}finally{A(!1)}}async function Ke(){if(await R({title:e("group.emptyRecycle"),message:e("group.emptyRecycleConfirm"),confirmLabel:e("group.emptyRecycle"),danger:!0})){E(""),A(!0);try{let N=L(await T("emptyRecycleBin",{vault:a.id})),Q=L(await Pe(a.id));m(Q),v(e("group.emptySuccess",{entries:N.removedEntries||0,groups:N.removedGroups||0}))}catch(N){E(X(e,N)),c(N)}finally{A(!1)}}}return y&&(y.current=xe),t.createElement("div",{className:"dsh-kdbx-detail-body"},t.createElement("div",{className:"dsh-kdbx-detail-top"},b?t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-mobile-back",onClick:b},t.createElement(D,{name:"back",size:15})," ",e("entry.mobileBack")):null,t.createElement("div",{className:"dsh-kdbx-detail-heading"},t.createElement("div",{className:"dsh-kdbx-detail-title"},t.createElement(D,{name:z?"trash":"folder",size:18}),z?e("group.recycle"):r.name||e("group.title")),t.createElement("div",{className:"dsh-kdbx-muted"},e("group.directEntries",{count:(ye=r.directEntryCount)!=null?ye:0})," · ",e("group.totalEntries",{count:(Z=r.totalEntryCount)!=null?Z:0})))),t.createElement("div",{className:"dsh-kdbx-detail-scroll"},j?t.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},j):null,t.createElement(de,{label:e("group.title")},t.createElement("input",{className:"dsh-kdbx-input",value:w.name,onChange:N=>F(Q=>({...Q,name:N.target.value})),autoComplete:"off"})),t.createElement(de,{label:e("group.notes")},t.createElement("textarea",{className:"dsh-kdbx-input dsh-kdbx-textarea",rows:4,value:w.notes,onChange:N=>F(Q=>({...Q,notes:N.target.value}))})),t.createElement(de,{label:e("group.tags"),hint:e("entry.tagsPlaceholder")},t.createElement("input",{className:"dsh-kdbx-input",value:w.tags,onChange:N=>F(Q=>({...Q,tags:N.target.value})),autoComplete:"off"})),!M&&!z?t.createElement(de,{label:e("group.parent")},t.createElement("select",{className:"dsh-kdbx-input",value:w.parentId,onChange:N=>F(Q=>({...Q,parentId:N.target.value}))},I.map(N=>t.createElement("option",{key:N.id,value:N.id,disabled:N.isRecycleBin},`${" ".repeat(Math.max(0,(N.depth||0)*2))}${N.name||"—"}`)))):null),t.createElement("div",{className:"dsh-kdbx-detail-footer"},t.createElement("div",{className:"dsh-kdbx-detail-footer-left"},q?t.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:g,onClick:()=>{ue()}},t.createElement(D,{name:"unlock",size:14})," ",e("group.restore")):null,z?t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:g,onClick:()=>{Ke()}},t.createElement(D,{name:"trash",size:14})," ",e("group.emptyRecycle")):null,!M&&!z?t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:g,onClick:()=>{Se()}},t.createElement(D,{name:"trash",size:14})," ",e(x?"group.deletePermanently":"group.delete")):null),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:g,onClick:()=>{xe()}},g?t.createElement(He,{label:e("common.saving")}):t.createElement(t.Fragment,null,t.createElement(D,{name:"save",size:14})," ",e("group.save")))),O)}var ja={mode:"password",length:20,lowercase:!0,uppercase:!0,digits:!0,symbols:!0,excludeAmbiguous:!1,words:5,separator:"-",capitalize:!1,includeNumber:!1};function kr(e){let a=Math.max(0,Number(e)||0),r=Math.min(100,Math.max(6,Math.round(a/128*100)));return a<45?{key:"gen.strengthWeak",level:"weak",percent:r}:a<70?{key:"gen.strengthFair",level:"fair",percent:r}:a<100?{key:"gen.strengthStrong",level:"strong",percent:r}:{key:"gen.strengthVeryStrong",level:"very",percent:r}}function Et({label:e,value:a,min:r,max:l,onChange:s}){let p=Number(a),m=Number.isFinite(p)?Math.max(r,Math.min(l,Math.round(p))):r;return t.createElement("label",{className:"dsh-kdbx-generator-slider"},t.createElement("span",{className:"dsh-kdbx-generator-slider-head"},t.createElement("span",{className:"dsh-kdbx-field-label"},e),t.createElement("span",{className:"dsh-kdbx-generator-slider-value"},m)),t.createElement("input",{className:"dsh-kdbx-range",type:"range",min:r,max:l,step:1,value:m,"aria-label":e,onChange:h=>s(Number(h.target.value))}))}function gr({tt:e,onClose:a,onUse:r,notify:l}){let[s,p]=$(ja),m=ra(ja);m.current=s;let[h,v]=$(null),[c,b]=$(!1),[k,y]=$(""),w=ra(0),F=ra(null);async function g(x){if(x.mode!=="passphrase"&&!x.lowercase&&!x.uppercase&&!x.digits&&!x.symbols){w.current+=1,b(!1),v(null),y(e("gen.needClass"));return}let M=++w.current;b(!0),y("");try{let z=L(await T("generatePassword",{mode:x.mode,length:x.length,lowercase:x.lowercase,uppercase:x.uppercase,digits:x.digits,symbols:x.symbols,excludeAmbiguous:x.excludeAmbiguous,words:x.words,separator:x.separator,capitalize:x.capitalize,includeNumber:x.includeNumber}));if(M!==w.current)return;v(z)}catch(z){if(M!==w.current)return;v(null),y(e("gen.error",{message:X(e,z)}))}finally{M===w.current&&b(!1)}}_e(()=>(g(ja),()=>{w.current+=1,F.current&&clearTimeout(F.current)}),[]);function A(x){F.current&&clearTimeout(F.current),F.current=setTimeout(()=>{F.current=null,g(x)},150)}function j(x,M){let z={...m.current,[x]:M};m.current=z,p(z),w.current+=1,b(!0),y(""),A(z)}function E(){F.current&&(clearTimeout(F.current),F.current=null),g(m.current)}async function R(){!h||!h.value||(typeof r=="function"&&r(h.value),a())}let O=h?kr(h.entropyBits):null,q=!!(h&&h.value)&&!c;return t.createElement(da,{title:e("gen.title"),onClose:a,tt:e,footer:t.createElement(t.Fragment,null,t.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:a},e("common.close")),t.createElement("button",{type:"button",className:`dsh-kdbx-btn${typeof r=="function"?"":" dsh-kdbx-btn-primary"}`,disabled:!q,onClick:()=>{_a(h.value).then(x=>l(e(x?"gen.copied":"common.copyFailed")))}},t.createElement(D,{name:"copy",size:14})," ",e("common.copy")),typeof r=="function"?t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:!q,onClick:()=>{R()}},e("gen.use")):null)},t.createElement("div",{className:"dsh-kdbx-tabs",role:"tablist"},t.createElement("button",{type:"button",role:"tab","aria-selected":s.mode==="password",className:`dsh-kdbx-tab${s.mode==="password"?" dsh-kdbx-tab-active":""}`,onClick:()=>j("mode","password")},e("gen.modePassword")),t.createElement("button",{type:"button",role:"tab","aria-selected":s.mode==="passphrase",className:`dsh-kdbx-tab${s.mode==="passphrase"?" dsh-kdbx-tab-active":""}`,onClick:()=>j("mode","passphrase")},e("gen.modePassphrase"))),k?t.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},k):null,t.createElement("div",{className:"dsh-kdbx-generator-result","aria-live":"polite","aria-busy":c?"true":void 0},t.createElement("div",{className:"dsh-kdbx-generator-result-head"},t.createElement("span",{className:"dsh-kdbx-field-label"},e("gen.result")),t.createElement("div",{className:"dsh-kdbx-generator-result-actions"},c?t.createElement(He,{label:e("gen.generating")}):null,t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-generator-again",disabled:c,onClick:E},t.createElement(D,{name:"refresh",size:12})," ",e("gen.another")))),t.createElement("div",{className:`dsh-kdbx-generator-value${c?" dsh-kdbx-generator-value-busy":""}`},(h==null?void 0:h.value)||"—"),h?t.createElement("div",{className:"dsh-kdbx-generator-meta"},t.createElement("span",null,e("gen.entropy",{bits:h.entropyBits})),t.createElement("span",null,e("gen.lengthInfo",{length:h.length})),O?t.createElement("span",{className:"dsh-kdbx-generator-strength","data-level":O.level},e(O.key)):null):null,O?t.createElement("div",{className:"dsh-kdbx-generator-meter","aria-hidden":"true"},t.createElement("span",{"data-level":O.level,style:{width:`${O.percent}%`}})):null),s.mode==="password"?t.createElement(t.Fragment,null,t.createElement(Et,{label:e("gen.length"),value:s.length,min:4,max:256,onChange:x=>j("length",x)}),t.createElement("div",{className:"dsh-kdbx-check-grid"},t.createElement(sa,{label:e("gen.lowercase"),checked:s.lowercase,onChange:x=>j("lowercase",x)}),t.createElement(sa,{label:e("gen.uppercase"),checked:s.uppercase,onChange:x=>j("uppercase",x)}),t.createElement(sa,{label:e("gen.digits"),checked:s.digits,onChange:x=>j("digits",x)}),t.createElement(sa,{label:e("gen.symbols"),checked:s.symbols,onChange:x=>j("symbols",x)}),t.createElement(sa,{label:e("gen.excludeAmbiguous"),checked:s.excludeAmbiguous,onChange:x=>j("excludeAmbiguous",x)}))):t.createElement(t.Fragment,null,t.createElement("div",{className:"dsh-kdbx-form-grid"},t.createElement(Et,{label:e("gen.words"),value:s.words,min:2,max:20,onChange:x=>j("words",x)}),t.createElement(de,{label:e("gen.separator")},t.createElement("input",{className:"dsh-kdbx-input",maxLength:8,value:s.separator,onChange:x=>j("separator",x.target.value)}))),t.createElement("div",{className:"dsh-kdbx-check-grid"},t.createElement(sa,{label:e("gen.capitalize"),checked:s.capitalize,onChange:x=>j("capitalize",x)}),t.createElement(sa,{label:e("gen.includeNumber"),checked:s.includeNumber,onChange:x=>j("includeNumber",x)}))))}function Oa(e){let a=String(e||"").toLowerCase();return a.includes("argon2id")?"argon2id":a.includes("argon2d")?"argon2d":"aes"}var fr=new Set(["cleanup","setVersion","setKdf","merge","mergeUploaded"]);function yr({tt:e,config:a,onConfigChange:r,notify:l,onClose:s}){var y;let[p,m]=$(String((y=a==null?void 0:a.autoLockMinutes)!=null?y:15)),[h,v]=$(!1),[c,b]=$("");_e(()=>{var w;m(String((w=a==null?void 0:a.autoLockMinutes)!=null?w:15))},[a==null?void 0:a.autoLockMinutes]);async function k(){let w=Number(p);if(!Number.isInteger(w)||w<0||w>1440){b(e("settings.autoLockInvalid"));return}v(!0),b("");try{let F=L(await T("updateSettings",{autoLockMinutes:w}));F&&F.config&&(r==null||r(F.config)),Qt(w),l==null||l(e("settings.autoLockSaved")),s==null||s()}catch(F){b(X(e,F))}finally{v(!1)}}return t.createElement(da,{title:e("settings.pluginTitle"),onClose:s,tt:e,footer:t.createElement(t.Fragment,null,t.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:h,onClick:s},e("common.close")),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:h,onClick:()=>{k()}},h?t.createElement(He,{label:e("common.saving")}):e("common.save")))},c?t.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},c):null,t.createElement("section",{className:"dsh-kdbx-settings-section"},t.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.general")),t.createElement(de,{label:e("settings.autoLock")},t.createElement("input",{className:"dsh-kdbx-input",type:"number",min:"0",max:"1440",step:"1",value:p,onChange:w=>{m(w.target.value),c&&b("")},style:{maxWidth:160}})),t.createElement("div",{className:"dsh-kdbx-field-hint"},e("settings.autoLockHint"))))}function vr({tt:e,vault:a,config:r,onQueueDownload:l,onClose:s,onChanged:p,onReloaded:m,notify:h,onError:v}){var B,_,se,Te,he,ie,ge;let[c,b]=$(a),[k,y]=$(!1),[w,F]=$(""),[g,A]=$(null),[j,E]=$(""),[R,O]=$(""),[q,x]=$(null),[M,z]=$(null),[I,me]=$(!1),[xe,Se]=$(!1),[ue,Ke]=$(!1),[ye,Z]=$(((B=c.version)==null?void 0:B.major)||4),[N,Q]=$(Oa((_=c.kdf)==null?void 0:_.algorithm)),[V,Me]=$(null),[W,Le]=$(""),[ve,ne]=$(null),Ie=ra(null),be=ra(null),pe=ot(a.id),$e=lt(),te=!!c.managed;_e(()=>{var f,K;Z(((f=c.version)==null?void 0:f.major)||4),Q(Oa((K=c.kdf)==null?void 0:K.algorithm))},[(se=c.version)==null?void 0:se.major,(Te=c.kdf)==null?void 0:Te.algorithm]),_e(()=>{var f,K,oe,ae;g&&((K=(f=Ie.current)==null?void 0:f.scrollIntoView)==null||K.call(f,{block:"nearest"}),(ae=(oe=be.current)==null?void 0:oe.focus)==null||ae.call(oe))},[g]);async function ze(){try{if(I){if(te)return;let f=String((pe==null?void 0:pe.fileName)||c.fileName||"vault.kdbx").replace(/\.kdbx$/i,"")||"vault",K=await Gt({suggestedName:`${f}.key`,description:e("local.keyFileDescription")});K&&z(K)}else{let f=await na({description:e("local.keyFileDescription")});if(!f)return;if(f.file.size>1024*1024){F(e("errors.keyfile"));return}x(f)}}catch(f){F(X(e,f))}}async function Je(){try{let f=await na({description:e("local.mergeDescription"),extensions:[".kdbx"]});f&&Me(f)}catch(f){F(X(e,f))}}async function qe(){try{let f=await na({description:e("local.keyFileDescription")});if(!f)return;if(f.file.size>1024*1024){F(e("errors.keyfile"));return}ne(f)}catch(f){F(X(e,f))}}function we(f){me(f),x(null),f||z(null)}async function J(){let f=L(await T("info",{vault:a.id}));return b(f),p(f),f}async function ce(f,K,{save:oe=!1,successKey:ae,messageParams:Fe={},refresh:Xe=!0,reloadView:ea=!1}={}){y(!0),F(""),A(null);try{return await T(f,{vault:a.id,...K}),oe?await Pe(a.id):fr.has(f)&&await Ha(a.id),Xe&&await J(),h(e(ae,Fe)),ea&&(m==null||m()),!0}catch(Ue){return F(X(e,Ue)),v(Ue),!1}finally{y(!1)}}async function ke(){var f;if(ue&&j){F(e("settings.passwordConflict"));return}if(j!==R){F(e("settings.passwordMismatch"));return}if(!j&&!ue&&!q&&!xe&&!I){F(e("settings.needChange"));return}y(!0),F("");try{let K=!I&&q?await Qe(q.file):void 0,oe=await T("changeCredentials",{vault:a.id,newPassword:ue?"":j||void 0,keyFileBase64:K,generateKeyFile:I,removeKeyFile:xe}),ae=L(oe);if(await Ha(a.id),te)lr(ae.path||a.path,((f=ae.keyFile)==null?void 0:f.path)||null);else if(ae.generatedKeyFile){let Fe=!1;if(M!=null&&M.handle)try{await Pa(M.handle,ae.generatedKeyFile.dataBase64),Fe=!0}catch{Fe=!1}Fe||(l==null||l({fileName:ae.generatedKeyFile.fileName,dataBase64:ae.generatedKeyFile.dataBase64,message:e("download.keyFileHint",{name:ae.generatedKeyFile.fileName})}))}await J(),E(""),O(""),x(null),z(null),me(!1),Se(!1),Ke(!1),h(e("settings.credentialsSuccess"))}catch(K){F(X(e,K)),v(K)}finally{y(!1)}}async function re(){y(!0),F(""),A(null);try{await T("forgetCredential",{vault:a.id}),await J(),h(e("settings.forgetSuccess"))}catch(f){F(X(e,f)),v(f)}finally{y(!1)}}async function We(){y(!0),F(""),A(null);try{if(!(c.temporary||pe?await ct(a.id,{force:!0}):L(await T("reload",{vault:a.id,force:!0}))))return;await J(),m==null||m(),h(e("settings.reloadSuccess"))}catch(f){F(X(e,f)),v(f)}finally{y(!1)}}async function Re(){if(!V){F(e("settings.mergePathRequired"));return}let f=Number(r&&r.maxUploadBytes)||0;if(f&&V.file.size>f){F(e("errors.uploadTooLarge",{limit:wa(f)}));return}y(!0),F(""),A(null);try{let K=await Qe(V.file),oe=ve?await Qe(ve.file):void 0;await T("mergeUploaded",{vault:a.id,fileName:V.fileName,dataBase64:K,password:W||void 0,keyFileBase64:oe}),await Ha(a.id),await J(),h(e("settings.mergeSuccess")),Le(""),ne(null),Me(null),m==null||m()}catch(K){F(X(e,K)),v(K)}finally{y(!1)}}let Ee=jt(e,c.kdf),le=((he=c.version)==null?void 0:he.major)===3,u=!!(c.recycleBinEnabled&&c.recycleBinId);return t.createElement(da,{title:e("settings.title"),onClose:s,tt:e,wide:!0,footer:t.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:s},e("settings.close"))},w?t.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},w):null,g?t.createElement("div",{ref:Ie,className:"dsh-kdbx-warning-block",role:"alertdialog","aria-label":e("common.confirmTitle")},t.createElement("div",null,t.createElement(D,{name:"warning",size:16})," ",g.message),t.createElement("div",{className:"dsh-kdbx-warning-actions"},t.createElement("button",{ref:be,type:"button",className:"dsh-kdbx-btn",disabled:k,onClick:()=>A(null)},e("common.cancel")),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:k,onClick:()=>{g.run()}},g.confirmLabel))):null,t.createElement("section",{className:"dsh-kdbx-settings-section"},t.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.overview")),t.createElement("div",{className:"dsh-kdbx-kv"},t.createElement("div",null,t.createElement("span",null,e("settings.name")),t.createElement("strong",null,c.name||e("entry.untitled"))),t.createElement("div",null,t.createElement("span",null,e("settings.path")),t.createElement("code",{title:c.temporary?c.fileName:c.path},c.temporary?e("settings.temporaryCopy"):c.path)),c.keyFile?t.createElement("div",null,t.createElement("span",null,e("settings.keyFile")),t.createElement("code",{title:c.keyFile.path},c.keyFile.path)):null,pe?t.createElement("div",null,t.createElement("span",null,e("settings.localFile")),t.createElement("strong",null,`${pe.fileName} · ${pe.handle?e("settings.localFileHandle"):e("settings.localFilePending")}`)):null,t.createElement("div",null,t.createElement("span",null,e("settings.format")),t.createElement("strong",null,c.format)),t.createElement("div",null,t.createElement("span",null,e("settings.kdf")),t.createElement("strong",null,Ee)),t.createElement("div",null,t.createElement("span",null,e("settings.cipher")),t.createElement("strong",null,c.cipher)),t.createElement("div",null,t.createElement("span",null,e("settings.entries")),t.createElement("strong",null,c.entryCount)),t.createElement("div",null,t.createElement("span",null,e("settings.groups")),t.createElement("strong",null,c.groupCount)),t.createElement("div",null,t.createElement("span",null,e("settings.savedCredential")),t.createElement("strong",null,c.savedCredential?e("settings.savedYes"):e("settings.savedNo")))),t.createElement("div",{className:"dsh-kdbx-field-hint"},at(e,r))),t.createElement("section",{className:"dsh-kdbx-settings-section"},t.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.credentials")),t.createElement("div",{className:"dsh-kdbx-form-grid"},t.createElement(de,{label:e("settings.newPassword")},t.createElement("input",{className:"dsh-kdbx-input",type:"password",value:j,autoComplete:"new-password",onChange:f=>E(f.target.value)})),t.createElement(de,{label:e("settings.confirmPassword")},t.createElement("input",{className:"dsh-kdbx-input",type:"password",value:R,autoComplete:"new-password",onChange:f=>O(f.target.value)}))),t.createElement("div",{className:"dsh-kdbx-check-grid"},t.createElement("label",{className:"dsh-kdbx-check"},t.createElement("input",{type:"checkbox",checked:ue,onChange:f=>Ke(f.target.checked)}),t.createElement("span",null,e("settings.removePassword"))),t.createElement("label",{className:"dsh-kdbx-check"},t.createElement("input",{type:"checkbox",checked:xe,onChange:f=>Se(f.target.checked)}),t.createElement("span",null,e("settings.removeKeyFile")))),I?te?t.createElement("div",{className:"dsh-kdbx-field"},t.createElement("span",{className:"dsh-kdbx-field-label"},e("panel.keyFileTarget")),t.createElement("span",{className:"dsh-kdbx-field-hint"},e("panel.keyFileSaveHintHost"))):$e?t.createElement(ha,{tt:e,label:e("panel.keyFileTarget"),value:(M==null?void 0:M.fileName)||"",detail:e("local.deviceFile"),onChoose:()=>{ze()},onClear:M?()=>z(null):void 0,chooseLabel:e("panel.chooseKeyFileTarget"),hint:M?void 0:e("panel.keyFileSaveHint"),disabled:k}):t.createElement("div",{className:"dsh-kdbx-field"},t.createElement("span",{className:"dsh-kdbx-field-label"},e("panel.keyFileTarget")),t.createElement("span",{className:"dsh-kdbx-field-hint"},e("panel.keyFileSaveHint"))):t.createElement(ha,{tt:e,label:e("settings.newKeyFile"),value:(q==null?void 0:q.fileName)||"",detail:e("local.deviceFile"),onChoose:()=>{ze()},onClear:q?()=>x(null):void 0,chooseLabel:e("panel.chooseKeyFile"),disabled:k}),t.createElement("div",{className:"dsh-kdbx-check-grid"},t.createElement("label",{className:"dsh-kdbx-check"},t.createElement("input",{type:"checkbox",checked:I,onChange:f=>we(f.target.checked)}),t.createElement("span",null,e("settings.generateKeyFile")))),t.createElement("div",{className:"dsh-kdbx-field-hint"},e("settings.credentialsHint")),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:k,onClick:()=>{ke()}},k?t.createElement(He,{label:e("common.saving")}):e("settings.applyCredentials"))),t.createElement("section",{className:"dsh-kdbx-settings-section"},t.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.formatKdf")),t.createElement("div",{className:"dsh-kdbx-form-grid"},t.createElement(de,{label:e("settings.version")},t.createElement("select",{className:"dsh-kdbx-input",value:ye,onChange:f=>Z(Number(f.target.value))},t.createElement("option",{value:4},"KDBX 4"),t.createElement("option",{value:3},"KDBX 3"))),t.createElement(de,{label:e("settings.kdfSelect"),hint:le?e("settings.kdfUnavailable3"):void 0},t.createElement("select",{className:"dsh-kdbx-input",value:le?"aes":N,disabled:le,onChange:f=>Q(f.target.value)},t.createElement("option",{value:"argon2id"},"Argon2id"),t.createElement("option",{value:"argon2d"},"Argon2d"),t.createElement("option",{value:"aes"},"AES-KDF")))),t.createElement("div",{className:"dsh-kdbx-field-hint"},e("settings.formatHint")),t.createElement("div",{className:"dsh-kdbx-button-row"},t.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:k||ye===(((ie=c.version)==null?void 0:ie.major)||4),onClick:()=>{ce("setVersion",{version:ye},{successKey:"settings.versionSuccess"})}},e("settings.applyVersion")),t.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:k||le||N===Oa((ge=c.kdf)==null?void 0:ge.algorithm),onClick:()=>{ce("setKdf",{kdf:N},{successKey:"settings.kdfSuccess"})}},e("settings.applyKdf")))),t.createElement("section",{className:"dsh-kdbx-settings-section"},t.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.maintenance")),t.createElement("div",{className:"dsh-kdbx-muted"},e("settings.cleanupHint")),t.createElement("div",{className:"dsh-kdbx-button-row"},t.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:k,onClick:()=>A({message:e("settings.confirmCleanup"),confirmLabel:e("settings.confirm"),run:()=>ce("cleanup",{},{successKey:"settings.cleanupSuccess"})})},e("settings.cleanup")),u?t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:k,onClick:()=>A({message:e("settings.confirmEmpty"),confirmLabel:e("settings.confirm"),run:()=>ce("emptyRecycleBin",{},{save:!0,successKey:"settings.emptySuccess",reloadView:!0})})},e("settings.emptyRecycle")):t.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:k,onClick:()=>{ce("createRecycleBin",{},{save:!0,successKey:"settings.createRecycleSuccess"})}},e("settings.createRecycle"))),t.createElement("div",{className:"dsh-kdbx-muted"},e("settings.reloadHint")),t.createElement("div",{className:"dsh-kdbx-button-row"},t.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:k,onClick:()=>A({message:e("settings.confirmReload"),confirmLabel:e("settings.confirm"),run:()=>We()})},t.createElement(D,{name:"refresh",size:14})," ",e("settings.reload"))),t.createElement("div",{className:"dsh-kdbx-muted"},e("settings.forgetCredentialHint")),t.createElement("div",{className:"dsh-kdbx-button-row"},t.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:k||!c.savedCredential,onClick:()=>A({message:e("settings.confirmForget"),confirmLabel:e("settings.confirm"),run:()=>re()})},e("settings.forgetCredential")))),t.createElement("section",{className:"dsh-kdbx-settings-section"},t.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.merge")),t.createElement("div",{className:"dsh-kdbx-muted"},e("settings.mergeHint")),t.createElement(ha,{tt:e,label:e("settings.mergePath"),value:(V==null?void 0:V.fileName)||"",detail:e("local.deviceFile"),onChoose:()=>{Je()},onClear:V?()=>Me(null):void 0,chooseLabel:e("settings.mergePath"),disabled:k}),t.createElement("div",{className:"dsh-kdbx-form-grid"},t.createElement(de,{label:e("settings.mergePassword")},t.createElement("input",{className:"dsh-kdbx-input",type:"password",value:W,onChange:f=>Le(f.target.value),autoComplete:"off"})),t.createElement(ha,{tt:e,label:e("settings.mergeKeyFile"),value:(ve==null?void 0:ve.fileName)||"",detail:e("local.deviceFile"),onChoose:()=>{qe()},onClear:ve?()=>ne(null):void 0,chooseLabel:e("panel.chooseKeyFile"),disabled:k})),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:k,onClick:()=>{Re()}},e("settings.mergeButton"))))}var wr={"panel.title":"密码库","panel.subtitle":"本地 KeePass KDBX 数据库","panel.unlockTitle":"解锁密码库","panel.unlockSubtitle":"从当前浏览器所在的设备打开 KDBX 文件；主密码只发送到当前 DSH Host，默认仅保存在内存中。","panel.recent":"最近使用","panel.noRecent":"还没有最近使用的密码库","panel.openVaults":"已解锁的密码库","panel.useVault":"切换","panel.tabUnlock":"解锁","panel.tabCreate":"新建密码库","panel.newVaultAction":"新建密码库","panel.pathPlaceholder":"/path/to/vault.kdbx","panel.pathRequired":"请先选择 KDBX 文件","panel.passwordPlaceholder":"输入主密码","panel.keyFilePlaceholder":"密钥文件路径（可选）","panel.remember":"记住主密码（供代理工具解锁）","panel.rememberHint":"主密码和密钥文件字节会写入本机 DSH 凭据库，以便代理工具免密解锁此文件；不勾选则只保存在内存中。","panel.keyFileHint":"可选；可同时使用主密码和密钥文件。","panel.keyFileHintHost":"可选；所选密钥文件会一并保存到 DSH Host，可与主密码同时使用。","panel.unlock":"解锁","panel.unlocking":"正在解锁…","panel.creating":"正在创建…","panel.createTitle":"新建 KDBX 密码库","panel.createName":"数据库名称","panel.createNamePlaceholder":"我的密码库","panel.createPassword":"主密码","panel.createConfirm":"确认主密码","panel.mismatch":"两次输入的密码不一致","panel.generateKeyFile":"生成新的密钥文件","panel.generateKeyFileHint":"勾选后会自动生成随机密钥文件；稍后会提示将其保存到当前设备。","panel.keyFileRequired":"勾选生成密钥文件时必须选择保存位置","panel.overwrite":"允许覆盖已有文件","panel.overwriteKeyFile":"允许覆盖已有密钥文件","panel.create":"创建并解锁","panel.strongPassword":"至少填写主密码，或配置一个密钥文件","panel.securityNote":"保存采用原子写入，文件权限为 600；主密码不会写入日志。","panel.noVault":"还未解锁任何密码库","panel.back":"返回","panel.refreshStatus":"刷新状态","panel.credentialsUnavailable":"当前 profile 没有可用的 DSH 凭据库，因此无法记住主密码。","panel.openExisting":"打开","common.cancel":"取消","common.confirm":"确认","common.save":"保存","common.saving":"保存中…","common.saved":"已保存","common.delete":"删除","common.close":"关闭","common.copy":"复制","common.copied":"已复制","common.use":"使用","common.generate":"生成","common.regenerate":"重新生成","common.loading":"加载中…","common.retry":"重试","common.back":"返回","common.open":"打开","common.optional":"可选","common.name":"名称","common.path":"路径","common.password":"主密码","common.error":"出错了","common.dismiss":"知道了","common.remove":"移除","common.add":"添加","common.confirmTitle":"请确认","common.discard":"放弃修改","errors.invalidCredentials":"主密码或密钥文件不正确。","errors.locked":"密码库已锁定，请重新解锁。","errors.fileExists":"目标文件已存在。","errors.fileChanged":"文件在解锁后被外部修改。请重新载入，或强制保存覆盖它。","errors.fileNotFound":"找不到文件。","errors.notKdbx":"选中的文件不是 KDBX 数据库。","errors.unsupported":"该 KDBX 版本或功能不受支持。","errors.corrupt":"文件已损坏，或无法解密。","errors.keyfile":"密钥文件无效。","errors.tooLarge":"文件超过了大小限制。","errors.pathNotAllowed":"路径不在插件允许的目录范围内。","errors.noCredentials":"需要主密码或密钥文件。","errors.rawPasswordDisabled":"工具不能直接接收主密码。请先在密码库面板解锁，或设置 passwordEnv。","errors.revealDisabled":"代理读取受保护内容的权限已关闭。","errors.mutationsDisabled":"代理修改权限已关闭。","errors.notFound":"找不到对应条目或分组。","errors.totp":"无法生成 TOTP：{message}","errors.generic":"操作失败：{message}","toolbar.save":"保存","toolbar.saving":"保存中…","toolbar.lock":"锁定","autolock.label":"自动锁定","autolock.off":"自动锁定已关闭","autolock.paused":"自动锁定已暂停","autolock.locking":"正在锁定…","autolock.lockNow":"立即锁定","autolock.aria":"空闲自动锁定倒计时","toolbar.settings":"数据库设置","toolbar.generator":"生成密码","toolbar.newEntry":"新建条目","toolbar.newGroup":"新建分组","toolbar.search":"搜索标题、用户名、URL、备注、标签…","toolbar.allEntries":"所有条目","toolbar.unsaved":"有未保存的修改","toolbar.saved":"已保存","toolbar.entryCount":"{count} 个条目","toolbar.filtered":"显示 {shown} / {total} 个条目","toolbar.searchInGroup":"在“{group}”中搜索…","toolbar.forceSave":"强制保存","toolbar.reload":"从设备文件重新载入","toolbar.refresh":"刷新","toolbar.back":"返回","toolbar.savedToast":"数据库已保存","toolbar.lockedToast":"已锁定","tree.all":"所有条目","tree.recycle":"回收站","tree.expand":"展开","tree.collapse":"收起","tree.groups":"分组","tree.loading":"正在读取分组…","tree.selectGroup":"选择分组","tree.root":"根分组","list.empty":"没有条目","list.emptySearch":"没有匹配的条目","list.emptyHint":"点击“新建条目”开始","list.expired":"已过期","list.totp":"TOTP","list.attachment":"{count} 个附件","list.newTitle":"新条目","list.loading":"正在读取条目…","list.noSelection":"选择一个条目","list.noSelectionHint":"从左侧列表选择条目，或新建一个。","list.groupHint":"选择一个分组查看或编辑它。","entry.untitled":"未命名","entry.title":"标题","entry.username":"用户名","entry.password":"密码","entry.url":"网址","entry.notes":"备注","entry.tags":"标签","entry.tagsPlaceholder":"用逗号分隔","entry.group":"分组","entry.customFields":"自定义字段","entry.addField":"添加字段","entry.fieldName":"字段名","entry.fieldValue":"字段值","entry.fieldProtected":"受保护","entry.fieldNameRequired":"自定义字段需要名称","entry.duplicateField":"字段名重复：{name}","entry.standardField":"不能使用标准字段名：{name}","entry.expires":"到期","entry.expiryTime":"到期时间","entry.expiryRequired":"勾选到期后需要设置时间","entry.advanced":"高级","entry.overrideUrl":"URL 覆盖","entry.icon":"标准图标编号","entry.iconInvalid":"图标编号必须是 0 到 68 的整数","entry.fgColor":"前景色","entry.bgColor":"背景色","entry.colorPlaceholder":"#rrggbb","entry.attachments":"附件","entry.addAttachment":"添加附件","entry.uploading":"正在添加…","entry.attachmentExisting":"已有同名附件，上传会覆盖它。","entry.noAttachments":"没有附件","entry.download":"下载","entry.deleteAttachment":"删除附件","entry.deleteAttachmentConfirm":"要从该条目移除附件“{name}”吗？","entry.history":"历史版本","entry.historyEmpty":"没有历史版本","entry.historyLoad":"查看历史","entry.restoreHistory":"恢复","entry.restoreHistoryConfirm":"恢复 {time} 的历史版本？当前内容会存入历史版本。","entry.historyTime":"时间","entry.save":"保存条目","entry.saving":"保存中…","entry.delete":"删除条目","entry.addAction":"新增","entry.removeAction":"移除","entry.deletePermanently":"永久删除","entry.deleteConfirm":"将“{title}”移入回收站？","entry.deletePermanentConfirm":"永久删除“{title}”？此操作不可撤销。","entry.restore":"从回收站恢复","entry.saveSuccess":"条目已保存","entry.deleteSuccess":"条目已删除","entry.restoreSuccess":"条目已恢复","entry.copyPassword":"复制密码","entry.showPassword":"显示密码","entry.hidePassword":"隐藏密码","entry.generate":"生成","entry.openUrl":"打开网址","entry.mobileBack":"返回列表","entry.modified":"修改时间：{time}","entry.markedProtected":"受保护字段默认以密码形式显示。","entry.restoreHistorySuccess":"已恢复历史版本","entry.attachmentAdded":"附件已添加","entry.attachmentRemoved":"附件已移除","entry.historyLoadError":"历史加载失败：{message}","entry.unsavedSwitchTitle":"未保存的修改","entry.unsavedSwitch":"当前编辑器有未保存的修改，继续将丢弃这些修改。继续吗？","totp.title":"一次性密码","totp.remaining":"{seconds} 秒后刷新","totp.copy":"复制验证码","totp.error":"无法生成验证码：{message}","group.title":"分组","group.root":"根分组","group.recycle":"回收站","group.notes":"备注","group.tags":"标签","group.parent":"上级分组","group.entries":"条目","group.groups":"子分组","group.save":"保存分组","group.delete":"删除分组","group.deleteConfirm":"将分组“{name}”移入回收站？其中的条目也会一起移动。","group.deletePermanentConfirm":"永久删除分组“{name}”及其内容？","group.deletePermanently":"永久删除分组","group.emptyRecycle":"清空回收站","group.emptyRecycleConfirm":"永久删除回收站中的所有内容？","group.restore":"恢复分组","group.restoreSuccess":"分组已恢复","group.saveSuccess":"分组已保存","group.deleteSuccess":"分组已删除","group.emptySuccess":"已清空 {entries} 个条目、{groups} 个分组","group.rootCannotDelete":"根分组不能删除","group.recycleCannotDelete":"回收站不能删除，只能清空","group.directEntries":"直接条目：{count}","group.totalEntries":"全部条目：{count}","group.nameRequired":"分组名称不能为空","settings.title":"数据库设置","settings.pluginTitle":"插件设置","settings.general":"通用","settings.autoLock":"空闲自动锁定（分钟）","settings.autoLockHint":"设为 0 关闭自动锁定；空闲超时后会锁定密码库，有未保存修改时先尝试保存。","settings.autoLockInvalid":"请输入 0 到 1440 之间的整数分钟","settings.autoLockSaved":"自动锁定时间已更新","settings.overview":"概览","settings.name":"名称","settings.path":"路径","settings.keyFile":"密钥文件","settings.format":"格式","settings.kdf":"密钥派生","settings.cipher":"加密算法","settings.entries":"条目","settings.groups":"分组","settings.savedCredential":"代理凭据","settings.savedYes":"已保存","settings.savedNo":"未保存","settings.credentials":"修改主密码 / 密钥文件","settings.newPassword":"新主密码","settings.confirmPassword":"确认新主密码","settings.passwordMismatch":"两次输入的密码不一致","settings.newKeyFile":"新密钥文件","settings.generateKeyFile":"生成新的密钥文件","settings.removeKeyFile":"不再使用密钥文件","settings.removePassword":"移除主密码（仅使用密钥文件）","settings.passwordConflict":"不能同时设置新主密码和移除主密码","settings.invalidColor":"颜色必须是 #RRGGBB 格式","settings.applyCredentials":"更新并保存","settings.credentialsHint":"留空“新主密码”则保持当前密码；更改会立即写回文件。已记住的代理凭据会同步更新；若缺少新因子则会被移除，需重新解锁并勾选记住。","settings.needChange":"填写新密码、新密钥文件，或勾选移除密钥文件","settings.credentialsSuccess":"主密码 / 密钥文件已更新","settings.formatKdf":"文件格式和 KDF","settings.version":"版本","settings.kdfSelect":"密钥派生","settings.applyVersion":"设置版本","settings.applyKdf":"设置 KDF","settings.formatHint":"更改格式 / KDF 会立即保存并重新加密文件。KDBX 3 只支持 AES-KDF。","settings.versionSuccess":"版本已更新","settings.kdfSuccess":"KDF 已更新","settings.maintenance":"维护","settings.cleanup":"清理未使用的数据","settings.cleanupHint":"按历史规则修剪历史版本，并移除未使用的附件和自定义图标。","settings.emptyRecycle":"清空回收站","settings.createRecycle":"创建回收站","settings.forgetCredential":"删除已保存的代理凭据","settings.forgetCredentialHint":"删除后，代理工具需要主密码、passwordEnv，或先在面板解锁。","settings.reload":"从设备文件重新载入","settings.reloadHint":"放弃未保存的内存修改，重新读取当前设备上的 KDBX 文件。","settings.merge":"合并另一个密码库","settings.mergePath":"另一个 KDBX 文件","settings.mergePassword":"另一个文件的主密码","settings.mergeKeyFile":"另一个文件的密钥文件","settings.mergeButton":"合并并保存","settings.mergeHint":"从当前设备选择另一个 KDBX 文件；两个数据库必须来自同一根 UUID，合并会按 KeePass 规则处理新增、修改和删除。","settings.mergeSuccess":"已合并并保存","settings.cleanupSuccess":"已清理并保存","settings.forgetSuccess":"已删除保存的代理凭据","settings.reloadSuccess":"已从设备文件重新载入","settings.confirmCleanup":"确认清理历史、未使用附件和图标？","settings.confirmEmpty":"永久删除回收站中的所有内容？","settings.confirmForget":"从 DSH 凭据库删除这个密码库的主密码？","settings.confirmReload":"放弃内存中未保存的修改并从磁盘重新载入？","settings.confirm":"确认","settings.warning":"此操作不可撤销。","settings.kdfUnavailable3":"KDBX 3 使用 AES-KDF","settings.mergePathRequired":"请先选择要合并的 KDBX 文件","settings.kdfSummaryArgon":"{algorithm} · {memory} MiB · {iterations} 轮 · 并行 {parallelism}","settings.kdfSummaryAes":"AES-KDF · {rounds} 轮","settings.emptySuccess":"回收站已清空","settings.createRecycleSuccess":"已创建回收站","settings.noRecycle":"这个数据库没有启用回收站","settings.close":"关闭","gen.title":"密码生成器","gen.modePassword":"随机密码","gen.modePassphrase":"口令短语","gen.length":"长度","gen.lowercase":"小写字母","gen.uppercase":"大写字母","gen.digits":"数字","gen.symbols":"符号","gen.excludeAmbiguous":"排除易混淆字符（Il1O0o）","gen.words":"单词数量","gen.separator":"分隔符","gen.capitalize":"首字母大写","gen.includeNumber":"随机加入一个数字","gen.generate":"生成","gen.generating":"生成中…","gen.result":"生成结果","gen.entropy":"约 {bits} 位熵","gen.lengthInfo":"{length} 个字符","gen.strengthWeak":"弱","gen.strengthFair":"一般","gen.strengthStrong":"强","gen.strengthVeryStrong":"很强","gen.use":"用于当前条目","gen.error":"生成失败：{message}","gen.needClass":"至少选择一种字符类型","gen.regenerate":"重新生成","gen.another":"换一个","gen.copied":"已复制生成结果","modal.close":"关闭","modal.unsavedWarn":"关闭此对话框不会丢失已经保存到文件的内容。","common.on":"开启","common.off":"关闭","common.copyFailed":"复制失败，请手动选择文本。","common.replace":"替换","panel.agentAccessSummary":"代理工具：读取受保护内容 {reveal}，修改密码库 {mutations}，直接传入主密码 {passwordArgs}。被读取的值和附件内容会进入工具结果和会话日志。","panel.agentToolsDisabled":"代理工具已在插件配置中关闭。","toolbar.vaults":"数据库与历史","toolbar.unsavedBanner":"有未保存的编辑内容；保存或放弃前不会自动锁定。","toolbar.newEntryHint":"立即创建并保存一个新条目","toolbar.newGroupHint":"立即创建并保存一个新分组","entry.deleteNoRecycleConfirm":"当前密码库没有启用回收站，将永久删除“{title}”。此操作不可撤销。","group.deleteNoRecycleConfirm":"当前密码库没有启用回收站，将永久删除分组“{name}”及其内容。此操作不可撤销。","entry.restoreHistoryUnsavedConfirm":"恢复 {time} 的历史版本？未保存的当前编辑会被丢弃，已保存的当前内容会存入历史版本。","entry.replaceAttachmentTitle":"替换附件","entry.replaceAttachmentConfirm":"已有同名附件“{name}”，上传会替换它。继续吗？","entry.createSuccess":"已创建并保存新条目","group.createSuccess":"已创建并保存分组“{name}”","group.edit":"编辑分组","settings.agentAccess":"代理访问","common.change":"更换","panel.kdbxFile":"KDBX 文件","panel.openKdbxFile":"打开 KDBX 文件","panel.saveLocation":"保存位置","panel.chooseSaveLocation":"选择保存位置","panel.keyFileChoice":"密钥文件（可选）","panel.chooseKeyFile":"选择密钥文件","panel.keyFileTarget":"密钥文件保存位置","panel.chooseKeyFileTarget":"选择密钥文件保存位置","file.fileName":"文件名","file.fileNameRequired":"请输入文件名","file.home":"主目录","file.up":"上一级","file.showAll":"显示所有文件","file.loading":"正在读取文件夹…","file.loadError":"无法读取文件夹：{message}","file.empty":"此文件夹中没有可显示的项","file.truncated":"列表已截断，仅显示前一部分","panel.openFileHint":"从当前浏览器所在的设备选择 .kdbx 文件。","panel.saveFileHint":"创建后可将新数据库保存到当前设备。","panel.openFileHintDevice":"从当前浏览器所在的设备选择 .kdbx 文件；文件会上传到 DSH Host 的临时工作副本，保存时写回此设备或提示下载。","panel.saveFileHintDevice":"创建后可在当前浏览器保存 .kdbx 文件；移动端会在创建后提示下载到设备。","panel.deviceSaveHint":"将下载 {name} 到当前设备；创建后也可以点击“保存到设备”。","panel.keyFileSaveHint":"勾选后会自动生成随机密钥文件；稍后会提示将其保存到当前设备。","panel.browserSession":"浏览器临时会话","panel.securityNoteDevice":"KDBX 字节只发送到当前 DSH Host 的私有临时副本；写回浏览器本地文件或下载后才算保存到设备。主密码不会写入日志。","panel.securityNoteHost":"该密码库保存在 DSH Host，保存会直接写回 Host 文件；主密码不会写入日志。","panel.securityNoteNew":"新密码库及其密钥文件直接保存在 DSH Host 的持久化目录，无需写回或下载；主密码不会写入日志。","local.deviceFile":"此设备上的文件","local.kdbxDescription":"KDBX 数据库","local.keyFileDescription":"密钥文件","local.mergeDescription":"要合并的 KDBX 文件","local.pending":"尚未保存到设备","toolbar.saveToDevice":"保存到设备","toolbar.savingToDevice":"正在保存到设备…","toolbar.deviceSavedToast":"已保存到设备","toolbar.savedHostOnlyToast":"已保存到服务器临时副本，尚未保存到设备","toolbar.saveTempTitle":"保存到服务器临时副本；写回设备请使用“保存到设备”","toolbar.downloadCopy":"下载副本","toolbar.downloadedToast":"已下载副本：{name}","toolbar.unsavedToDevice":"更改尚未保存到设备；当前只保存在服务器临时副本中。","toolbar.localWriteFailed":"无法写入本地文件：{message}","toolbar.browserCopy":"浏览器临时副本","toolbar.lockUnsavedToDeviceConfirm":"更改尚未保存到设备。锁定后服务器临时副本会被删除，未下载的修改将丢失。仍要锁定吗？","toolbar.lockUnsavedToDeviceLabel":"仍然锁定","settings.localFile":"本机文件","settings.localFileHandle":"可写回此设备上的文件","settings.localFilePending":"仅服务器临时副本，尚未保存到设备","settings.temporaryCopy":"浏览器临时副本","download.title":"保存到设备","download.save":"保存到设备","download.close":"稍后","download.vaultHint":"新数据库 {name} 尚未保存到当前设备。请保存，否则锁定或离开后会丢失。","download.keyFileHint":"新生成的密钥文件 {name} 需要保存到当前设备；丢失后将无法解密密码库。","download.savedToast":"已开始下载 {name}","download.failed":"无法保存到设备：{message}","errors.tooManyVaults":"同时打开的密码库过多，请先锁定一个。","errors.vaultDirty":"密码库有未保存的更改。","errors.localWriteFailed":"无法写入本地文件：{message}","errors.localWritePermission":"没有写入该文件的权限。请重新选择文件，或使用“下载副本”。","errors.localPickerFailed":"无法打开文件选择器：{message}","errors.localReadFailed":"无法读取所选文件：{message}","errors.uploadTooLarge":"文件超过上传大小限制（{limit}）。","recent.title":"最近使用的数据库","recent.clear":"清除","recent.clearConfirm":"清空最近使用记录？这不会删除设备上的 KDBX 文件。","recent.lastOpened":"上次打开 {time}","recent.pickAgain":"需重新选择文件","recent.remove":"从最近列表移除","recent.hint":"最近记录只保存数据库名称、文件名和打开时间；浏览器支持时会记住文件句柄以便直接打开，否则点击后会要求重新选择文件。","switcher.title":"数据库与历史","switcher.current":"当前","switcher.unlocked":"已解锁","switcher.noRecent":"还没有最近打开过的数据库","switcher.openOther":"打开其他文件…","switcher.loading":"正在读取最近记录…","panel.saveFileHintHost":"新数据库及其密钥文件保存在 DSH Host 的 {dir} 目录，无需下载。","panel.keyFileSaveHintHost":"生成的密钥文件保存在 DSH Host 的同一目录。","recent.hostVault":"Host 文件","files.title":"本地 Workspaces","files.refresh":"刷新","files.discover":"发现文件","files.refreshTitle":"重新读取 {root} 下的 KDBX 文件","files.upload":"上传文件","files.uploading":"上传中…","files.uploaded":"已上传 {name}","files.remove":"从列表移除","files.moreActions":"更多操作","files.deleteFile":"移除文件","files.deleteTitle":"移除文件","files.deleteConfirm":"将永久删除文件 {name}，此操作不可撤销。","files.deleted":"已移除文件 {name}","files.removeShort":"移除","files.removeCurrentTitle":"从列表移除当前文件（不删除磁盘文件）","files.restore":"恢复已移除（{count}）","files.empty":"没有找到 .kdbx 文件","files.allHidden":"所有文件都已从列表移除","files.loading":"正在读取文件…","files.selectPlaceholder":"选择 KDBX 文件","files.unlocked":"已解锁","files.recent":"最近","files.device":"设备文件","files.plugin":"插件目录","files.chooseHint":"请从上方下拉选择 KDBX 文件，或在右侧上传 .kdbx 文件。","files.current":"当前"},Er={"panel.title":"KDBX","panel.subtitle":"Local KeePass KDBX databases","panel.unlockTitle":"Unlock a vault","panel.unlockSubtitle":"Open a KDBX file from the device running this browser; the master password goes only to this Host and stays in memory by default.","panel.recent":"Recent","panel.noRecent":"No recent vaults yet","panel.openVaults":"Unlocked vaults","panel.useVault":"Switch","panel.tabUnlock":"Unlock","panel.tabCreate":"New vault","panel.newVaultAction":"Create a new KDBX vault","panel.pathPlaceholder":"/path/to/vault.kdbx","panel.pathRequired":"Choose a KDBX file first","panel.passwordPlaceholder":"Enter master password","panel.keyFilePlaceholder":"Key file path (optional)","panel.remember":"Remember password for agent tools","panel.rememberHint":"Stores the master password and key-file bytes in the local DSH credential store so agent tools can unlock this file; otherwise they stay only in memory.","panel.keyFileHint":"Optional; password and key file can be used together.","panel.keyFileHintHost":"Optional; the selected key file is also stored on the DSH Host and can be used with a password.","panel.unlock":"Unlock","panel.unlocking":"Unlocking…","panel.creating":"Creating…","panel.createTitle":"Create a new KDBX vault","panel.createName":"Database name","panel.createNamePlaceholder":"My vault","panel.createPassword":"Master password","panel.createConfirm":"Confirm master password","panel.mismatch":"The passwords do not match","panel.generateKeyFile":"Generate a new key file","panel.generateKeyFileHint":"Generates a random key file and later prompts you to save it to this device.","panel.keyFileRequired":"Choose a key file location when generating one","panel.overwrite":"Overwrite existing file","panel.overwriteKeyFile":"Overwrite existing key file","panel.create":"Create and unlock","panel.strongPassword":"Enter a master password or configure a key file","panel.securityNote":"Saves are atomic, the file mode is 600, and master passwords never enter logs.","panel.noVault":"No vault is unlocked","panel.back":"Back","panel.refreshStatus":"Refresh status","panel.credentialsUnavailable":"No DSH credential store is available in this profile, so the password cannot be remembered.","panel.openExisting":"Open","common.cancel":"Cancel","common.confirm":"Confirm","common.save":"Save","common.saving":"Saving…","common.saved":"Saved","common.delete":"Delete","common.close":"Close","common.copy":"Copy","common.copied":"Copied","common.use":"Use","common.generate":"Generate","common.regenerate":"Regenerate","common.loading":"Loading…","common.retry":"Retry","common.back":"Back","common.open":"Open","common.optional":"Optional","common.name":"Name","common.path":"Path","common.password":"Master password","common.error":"Something went wrong","common.dismiss":"Dismiss","common.remove":"Remove","common.add":"Add","common.confirmTitle":"Please confirm","common.discard":"Discard changes","errors.invalidCredentials":"The master password or key file is incorrect.","errors.locked":"The vault is locked. Unlock it again.","errors.fileExists":"The target file already exists.","errors.fileChanged":"The file changed on disk after unlocking. Reload it or force-save to overwrite it.","errors.fileNotFound":"The file was not found.","errors.notKdbx":"The selected file is not a KDBX database.","errors.unsupported":"This KDBX version or feature is not supported.","errors.corrupt":"The file is corrupt or cannot be decrypted.","errors.keyfile":"The key file is invalid.","errors.tooLarge":"The file exceeds the size limit.","errors.pathNotAllowed":"The path is outside the plugin allow-list.","errors.noCredentials":"A master password or key file is required.","errors.rawPasswordDisabled":"Tools cannot take a raw master password. Unlock in the vault panel or set passwordEnv.","errors.revealDisabled":"Agent reveal is disabled.","errors.mutationsDisabled":"Agent mutations are disabled.","errors.notFound":"The entry or group was not found.","errors.totp":"Could not generate TOTP: {message}","errors.generic":"Operation failed: {message}","toolbar.save":"Save","toolbar.saving":"Saving…","toolbar.lock":"Lock","autolock.label":"Auto-lock","autolock.off":"Auto-lock off","autolock.paused":"Auto-lock paused","autolock.locking":"Locking…","autolock.lockNow":"Lock now","autolock.aria":"Idle auto-lock countdown","toolbar.settings":"Database settings","toolbar.generator":"Password generator","toolbar.newEntry":"New entry","toolbar.newGroup":"New group","toolbar.search":"Search titles, usernames, URLs, notes, tags…","toolbar.allEntries":"All entries","toolbar.unsaved":"Unsaved changes","toolbar.saved":"Saved","toolbar.entryCount":"{count} entries","toolbar.filtered":"Showing {shown} of {total} entries","toolbar.searchInGroup":"Search in {group}…","toolbar.forceSave":"Force save","toolbar.reload":"Reload from device file","toolbar.refresh":"Refresh","toolbar.back":"Back","toolbar.savedToast":"Database saved","toolbar.lockedToast":"Locked","tree.all":"All entries","tree.recycle":"Recycle bin","tree.expand":"Expand","tree.collapse":"Collapse","tree.groups":"Groups","tree.loading":"Loading groups…","tree.selectGroup":"Select group","tree.root":"Root group","list.empty":"No entries","list.emptySearch":"No matching entries","list.emptyHint":"Use “New entry” to add one","list.expired":"Expired","list.totp":"TOTP","list.attachment":"{count} attachments","list.newTitle":"New entry","list.loading":"Loading entries…","list.noSelection":"Select an entry","list.noSelectionHint":"Select an entry from the list or create a new one.","list.groupHint":"Select a group to view or edit it.","entry.untitled":"Untitled","entry.title":"Title","entry.username":"Username","entry.password":"Password","entry.url":"URL","entry.notes":"Notes","entry.tags":"Tags","entry.tagsPlaceholder":"Separate with commas","entry.group":"Group","entry.customFields":"Custom fields","entry.addField":"Add field","entry.fieldName":"Field name","entry.fieldValue":"Field value","entry.fieldProtected":"Protected","entry.fieldNameRequired":"Custom fields need a name","entry.duplicateField":"Duplicate field name: {name}","entry.standardField":"Cannot use a standard field name: {name}","entry.expires":"Expires","entry.expiryTime":"Expiry time","entry.expiryRequired":"Set an expiry time when expiry is enabled","entry.advanced":"Advanced","entry.overrideUrl":"URL override","entry.icon":"Standard icon number","entry.iconInvalid":"The icon number must be an integer between 0 and 68","entry.fgColor":"Foreground color","entry.bgColor":"Background color","entry.colorPlaceholder":"#rrggbb","entry.attachments":"Attachments","entry.addAttachment":"Add attachment","entry.uploading":"Adding…","entry.attachmentExisting":"An attachment with this name exists and will be replaced.","entry.noAttachments":"No attachments","entry.download":"Download","entry.deleteAttachment":"Delete attachment","entry.deleteAttachmentConfirm":"Remove attachment “{name}” from this entry?","entry.history":"History","entry.historyEmpty":"No history yet","entry.historyLoad":"View history","entry.restoreHistory":"Restore","entry.restoreHistoryConfirm":"Restore the snapshot from {time}? The current state will be added to history.","entry.historyTime":"Time","entry.save":"Save entry","entry.saving":"Saving…","entry.delete":"Delete entry","entry.addAction":"Add","entry.removeAction":"Remove","entry.deletePermanently":"Delete permanently","entry.deleteConfirm":"Move “{title}” to the recycle bin?","entry.deletePermanentConfirm":"Permanently delete “{title}”? This cannot be undone.","entry.restore":"Restore from recycle bin","entry.saveSuccess":"Entry saved","entry.deleteSuccess":"Entry deleted","entry.restoreSuccess":"Entry restored","entry.copyPassword":"Copy password","entry.showPassword":"Show password","entry.hidePassword":"Hide password","entry.generate":"Generate","entry.openUrl":"Open URL","entry.mobileBack":"Back to list","entry.modified":"Modified: {time}","entry.markedProtected":"Protected fields are shown as password inputs by default.","entry.restoreHistorySuccess":"History restored","entry.attachmentAdded":"Attachment added","entry.attachmentRemoved":"Attachment removed","entry.historyLoadError":"Could not load history: {message}","entry.unsavedSwitchTitle":"Unsaved changes","entry.unsavedSwitch":"The current editor has unsaved changes. Continuing will discard them. Continue?","totp.title":"One-time password","totp.remaining":"Refreshes in {seconds}s","totp.copy":"Copy code","totp.error":"Could not generate code: {message}","group.title":"Group","group.root":"Root group","group.recycle":"Recycle bin","group.notes":"Notes","group.tags":"Tags","group.parent":"Parent group","group.entries":"Entries","group.groups":"Subgroups","group.save":"Save group","group.delete":"Delete group","group.deleteConfirm":"Move group “{name}” to the recycle bin? Its entries move with it.","group.deletePermanentConfirm":"Permanently delete group “{name}” and its contents?","group.deletePermanently":"Delete group permanently","group.emptyRecycle":"Empty recycle bin","group.emptyRecycleConfirm":"Permanently delete everything in the recycle bin?","group.restore":"Restore group","group.restoreSuccess":"Group restored","group.saveSuccess":"Group saved","group.deleteSuccess":"Group deleted","group.emptySuccess":"Removed {entries} entries and {groups} groups","group.rootCannotDelete":"The root group cannot be deleted","group.recycleCannotDelete":"The recycle bin cannot be deleted; empty it instead","group.directEntries":"Direct entries: {count}","group.totalEntries":"All entries: {count}","group.nameRequired":"The group name is required","settings.title":"Database settings","settings.pluginTitle":"Plugin settings","settings.general":"General","settings.autoLock":"Auto-lock after idle (minutes)","settings.autoLockHint":"Set 0 to disable. Idle vaults lock automatically after this time; dirty vaults are saved first when possible.","settings.autoLockInvalid":"Enter a whole number of minutes from 0 to 1440","settings.autoLockSaved":"Auto-lock time updated","settings.overview":"Overview","settings.name":"Name","settings.path":"Path","settings.keyFile":"Key file","settings.format":"Format","settings.kdf":"Key derivation","settings.cipher":"Cipher","settings.entries":"Entries","settings.groups":"Groups","settings.savedCredential":"Agent credential","settings.savedYes":"Saved","settings.savedNo":"Not saved","settings.credentials":"Change master password / key file","settings.newPassword":"New master password","settings.confirmPassword":"Confirm new password","settings.passwordMismatch":"The passwords do not match","settings.newKeyFile":"New key file","settings.generateKeyFile":"Generate a new key file","settings.removeKeyFile":"Stop using the key file","settings.removePassword":"Remove master password (use key file only)","settings.passwordConflict":"Cannot set a new password and remove the password at the same time","settings.invalidColor":"Colors must be in #RRGGBB format","settings.applyCredentials":"Update and save","settings.credentialsHint":"Leave the new password blank to keep the current one. Changes are written immediately. A remembered agent credential is updated when the new factors are available, or removed otherwise; unlock with Remember to store it again.","settings.needChange":"Enter a new password, a key file, or remove the key file","settings.credentialsSuccess":"Credentials updated","settings.formatKdf":"File format and KDF","settings.version":"Version","settings.kdfSelect":"Key derivation","settings.applyVersion":"Set version","settings.applyKdf":"Set KDF","settings.formatHint":"Changing format or KDF saves and re-encrypts the file immediately. KDBX 3 supports AES-KDF only.","settings.versionSuccess":"Version updated","settings.kdfSuccess":"KDF updated","settings.maintenance":"Maintenance","settings.cleanup":"Clean unused data","settings.cleanupHint":"Trim history to the database rules and remove unused attachments and custom icons.","settings.emptyRecycle":"Empty recycle bin","settings.createRecycle":"Create recycle bin","settings.forgetCredential":"Forget saved agent credential","settings.forgetCredentialHint":"After removal, agent tools need a password, passwordEnv, or an unlock in the panel.","settings.reload":"Reload from device file","settings.reloadHint":"Discard unsaved in-memory changes and reread the KDBX file on this device.","settings.merge":"Merge another vault","settings.mergePath":"Other KDBX file","settings.mergePassword":"Other vault master password","settings.mergeKeyFile":"Other vault key file","settings.mergeButton":"Merge and save","settings.mergeHint":"Choose another KDBX file from this device. Both databases must share the same root UUID; merge handles additions, edits and deletions with KeePass rules.","settings.mergeSuccess":"Merged and saved","settings.cleanupSuccess":"Cleaned and saved","settings.forgetSuccess":"Saved agent credential removed","settings.reloadSuccess":"Reloaded from the device file","settings.confirmCleanup":"Clean history, unused attachments and icons?","settings.confirmEmpty":"Permanently delete everything in the recycle bin?","settings.confirmForget":"Delete this vault’s master password from the DSH credential store?","settings.confirmReload":"Discard unsaved in-memory changes and reload from disk?","settings.confirm":"Confirm","settings.warning":"This cannot be undone.","settings.kdfUnavailable3":"KDBX 3 uses AES-KDF","settings.mergePathRequired":"Choose the KDBX file to merge first","settings.kdfSummaryArgon":"{algorithm} · {memory} MiB · {iterations} passes · parallelism {parallelism}","settings.kdfSummaryAes":"AES-KDF · {rounds} rounds","settings.emptySuccess":"Recycle bin emptied","settings.createRecycleSuccess":"Recycle bin created","settings.noRecycle":"This database has no recycle bin enabled","settings.close":"Close","gen.title":"Password generator","gen.modePassword":"Random password","gen.modePassphrase":"Passphrase","gen.length":"Length","gen.lowercase":"Lowercase letters","gen.uppercase":"Uppercase letters","gen.digits":"Digits","gen.symbols":"Symbols","gen.excludeAmbiguous":"Exclude ambiguous characters (Il1O0o)","gen.words":"Word count","gen.separator":"Separator","gen.capitalize":"Capitalize words","gen.includeNumber":"Include a random number","gen.generate":"Generate","gen.generating":"Generating…","gen.result":"Generated value","gen.entropy":"About {bits} bits of entropy","gen.lengthInfo":"{length} characters","gen.strengthWeak":"Weak","gen.strengthFair":"Fair","gen.strengthStrong":"Strong","gen.strengthVeryStrong":"Very strong","gen.use":"Use in entry","gen.error":"Generation failed: {message}","gen.needClass":"Select at least one character class","gen.regenerate":"Regenerate","gen.another":"Another","gen.copied":"Generated value copied","modal.close":"Close","modal.unsavedWarn":"Closing this dialog does not discard content already saved to the file.","common.on":"on","common.off":"off","common.copyFailed":"Copy failed; select the text manually.","common.replace":"Replace","panel.agentAccessSummary":"Agent tools: reveal protected content {reveal}, edit vault content {mutations}, raw password arguments {passwordArgs}. Revealed values and attachment contents enter tool results and session logs.","panel.agentToolsDisabled":"Agent tools are disabled in the plugin configuration.","toolbar.vaults":"Vaults & history","toolbar.unsavedBanner":"There are unsaved editor changes; auto-lock is paused until you save or discard them.","toolbar.newEntryHint":"Creates and saves a new entry immediately","toolbar.newGroupHint":"Creates and saves a new group immediately","entry.deleteNoRecycleConfirm":"This vault has no enabled recycle bin. Permanently delete “{title}”? This cannot be undone.","group.deleteNoRecycleConfirm":"This vault has no enabled recycle bin. Permanently delete group “{name}” and its contents? This cannot be undone.","entry.restoreHistoryUnsavedConfirm":"Restore the snapshot from {time}? Unsaved edits will be discarded, and the current saved state will be added to history.","entry.replaceAttachmentTitle":"Replace attachment","entry.replaceAttachmentConfirm":"An attachment named “{name}” already exists and will be replaced. Continue?","entry.createSuccess":"New entry created and saved","group.createSuccess":"Group “{name}” created and saved","group.edit":"Edit group","settings.agentAccess":"Agent access","common.change":"Change","panel.kdbxFile":"KDBX file","panel.openKdbxFile":"Open KDBX file","panel.saveLocation":"Save location","panel.chooseSaveLocation":"Choose save location","panel.keyFileChoice":"Key file (optional)","panel.chooseKeyFile":"Choose key file","panel.keyFileTarget":"Key file location","panel.chooseKeyFileTarget":"Choose key file location","file.fileName":"File name","file.fileNameRequired":"Enter a file name","file.home":"Home","file.up":"Up","file.showAll":"Show all files","file.loading":"Loading folder…","file.loadError":"Could not read folder: {message}","file.empty":"Nothing to show in this folder","file.truncated":"The listing was truncated; only the first part is shown","panel.openFileHint":"Choose a .kdbx file from the device running this browser.","panel.saveFileHint":"Save the new database to this device after creating it.","panel.openFileHintDevice":"Pick a .kdbx file from the device running this browser. It is uploaded to a temporary Host work copy; saves write back to this device or prompt for a download.","panel.saveFileHintDevice":"After creation the .kdbx file can be saved in this browser; mobile devices are prompted to download it.","panel.deviceSaveHint":"Downloads {name} to this device; after creation you can also use “Save to device”.","panel.keyFileSaveHint":"A random key file is generated and you will be prompted to save it to this device.","panel.browserSession":"Browser session","panel.securityNoteDevice":"KDBX bytes go only to a private temporary copy on this DSH Host; nothing reaches your device until it is written back or downloaded. Master passwords never enter logs.","panel.securityNoteHost":"This vault is stored on the DSH Host, and saves write directly back to the Host file. Master passwords never enter logs.","panel.securityNoteNew":"New vaults and their key files are stored directly in the persistent DSH Host directory; no write-back or download is needed. Master passwords never enter logs.","local.deviceFile":"File on this device","local.kdbxDescription":"KDBX database","local.keyFileDescription":"Key file","local.mergeDescription":"KDBX file to merge","local.pending":"Not saved to device yet","toolbar.saveToDevice":"Save to device","toolbar.savingToDevice":"Saving to device…","toolbar.deviceSavedToast":"Saved to device","toolbar.savedHostOnlyToast":"Saved to the temporary Host copy; not on your device yet","toolbar.saveTempTitle":"Saves to the temporary Host copy; use “Save to device” to update your file","toolbar.downloadCopy":"Download copy","toolbar.downloadedToast":"Downloaded copy: {name}","toolbar.unsavedToDevice":"Changes are not on your device yet; they exist only in the temporary Host copy.","toolbar.localWriteFailed":"Could not write the local file: {message}","toolbar.browserCopy":"temporary browser copy","toolbar.lockUnsavedToDeviceConfirm":"Changes have not been saved to your device. Locking deletes the temporary Host copy, so undownloaded changes are lost. Lock anyway?","toolbar.lockUnsavedToDeviceLabel":"Lock anyway","settings.localFile":"Local file","settings.localFileHandle":"Writable file on this device","settings.localFilePending":"Temporary Host copy only; not saved to device","settings.temporaryCopy":"Temporary browser copy","download.title":"Save to device","download.save":"Save to device","download.close":"Later","download.vaultHint":"The new database {name} is not on your device yet. Save it now or it will be lost when this vault locks or closes.","download.keyFileHint":"The new key file {name} must be saved to your device; without it the vault cannot be decrypted.","download.savedToast":"Download started for {name}","download.failed":"Could not save to device: {message}","errors.tooManyVaults":"Too many vaults are open at once; lock one first.","errors.vaultDirty":"The vault has unsaved changes.","errors.localWriteFailed":"Could not write the local file: {message}","errors.localWritePermission":"Permission to write that file was denied. Choose the file again or use “Download copy”.","errors.localPickerFailed":"Could not open the file picker: {message}","errors.localReadFailed":"Could not read the selected file: {message}","errors.uploadTooLarge":"The file exceeds the upload limit ({limit}).","recent.title":"Recent databases","recent.clear":"Clear","recent.clearConfirm":"Clear recent databases? This does not delete any KDBX files on your device.","recent.lastOpened":"Last opened {time}","recent.pickAgain":"Choose file again","recent.remove":"Remove from recent databases","recent.hint":"Recent entries store only the database name, file name and open time. Browsers that support it remember the file handle for direct reopening; otherwise you will choose the file again after clicking.","switcher.title":"Vaults & history","switcher.current":"Current","switcher.unlocked":"Unlocked","switcher.noRecent":"No recent databases yet","switcher.openOther":"Open another file…","switcher.loading":"Loading recent databases…","panel.saveFileHintHost":"New databases and their key files are stored on the DSH Host in {dir}; no download is needed.","panel.keyFileSaveHintHost":"The generated key file is stored in the same DSH Host directory.","recent.hostVault":"Host file","files.title":"Local Workspaces","files.refresh":"Refresh","files.discover":"Discover files","files.refreshTitle":"Reload KDBX files under {root}","files.upload":"Upload file","files.uploading":"Uploading…","files.uploaded":"Uploaded {name}","files.remove":"Remove from list","files.moreActions":"More actions","files.deleteFile":"Remove file","files.deleteTitle":"Remove file","files.deleteConfirm":"Permanently delete {name}? This cannot be undone.","files.deleted":"Removed {name}","files.removeShort":"Remove","files.removeCurrentTitle":"Remove the current file from the list (keeps the file on disk)","files.restore":"Restore removed ({count})","files.empty":"No .kdbx files found","files.allHidden":"All files are hidden from the list","files.loading":"Loading files…","files.selectPlaceholder":"Select a KDBX file","files.unlocked":"Unlocked","files.recent":"Recent","files.device":"Device file","files.plugin":"Plugin folder","files.chooseHint":"Choose a KDBX file from the dropdown above, or upload a .kdbx file on the right.","files.current":"Current"},$a=`
.dsh-kdbx-shell {
  width: 100%; height: 100%; min-width: 0; min-height: 0; display: flex; flex-direction: column;
}
.dsh-kdbx-panel {
  --dsh-kdbx-accent: var(--dsw-alias-brand-primary);--dsh-kdbx-accent-soft:var(--dsh-kdbx-accent);
  --dsh-kdbx-accent-soft: color-mix(in srgb, var(--dsh-kdbx-accent) 8%, transparent);--dsh-kdbx-accent-soft-hover:var(--dsh-kdbx-accent);
  --dsh-kdbx-accent-soft-hover: color-mix(in srgb, var(--dsh-kdbx-accent) 13%, transparent);
  --dsh-kdbx-accent-line: var(--dsw-alias-border-l2);--dsh-kdbx-surface:var(--dsw-alias-bg-module-platform);
  --dsh-kdbx-surface: color-mix(in srgb, var(--dsw-alias-bg-module-platform) 58%, var(--dsw-alias-bg-base));--dsh-kdbx-surface-strong:var(--dsw-alias-bg-module-platform);
  --dsh-kdbx-surface-strong: color-mix(in srgb, var(--dsw-alias-bg-module-platform) 86%, var(--dsw-alias-bg-base));
  --dsh-kdbx-border: var(--dsw-alias-border-l1);
  --dsh-kdbx-border-strong: var(--dsw-alias-border-l2);
  --dsh-kdbx-shadow: var(--dsw-shadow-lv2, 0 4px 12px rgba(0, 0, 0, .06));
  --dsh-kdbx-shadow-lg: var(--dsw-shadow-lv3, 0 18px 45px rgba(0, 0, 0, .18));
  display: flex; flex-direction: column; width: 100%; height: 100%; min-width: 0; min-height: 0;
  box-sizing: border-box; overflow: hidden; background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary); font-size: 13.5px; line-height: 1.5;
  -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;
}
.dsh-kdbx-panel *, .dsh-kdbx-panel *::before, .dsh-kdbx-panel *::after { box-sizing: border-box; }
.dsh-kdbx-panel button, .dsh-kdbx-panel input, .dsh-kdbx-panel select, .dsh-kdbx-panel textarea { font: inherit; }
.dsh-kdbx-panel button, .dsh-kdbx-panel a, .dsh-kdbx-panel input, .dsh-kdbx-panel select,
.dsh-kdbx-panel textarea, .dsh-kdbx-panel summary { -webkit-tap-highlight-color: transparent; }
.dsh-kdbx-panel button:focus, .dsh-kdbx-panel a:focus,
.dsh-kdbx-panel input:focus, .dsh-kdbx-panel select:focus, .dsh-kdbx-panel textarea:focus,
.dsh-kdbx-panel summary:focus {
  outline: 2px solid var(--dsw-alias-state-business-primary, var(--dsh-kdbx-accent)); outline-offset: 2px;
}

/* Controls */
.dsh-kdbx-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 7px; min-height: 34px;
  padding: 0 12px; border: 1px solid var(--dsh-kdbx-border-strong); border-radius: 10px;
  background: transparent; color: var(--dsw-alias-label-primary); cursor: pointer; white-space: nowrap;
  text-decoration: none; font-size: 12.5px; font-weight: 500; line-height: 1;
  transition: background .16s ease, border-color .16s ease, color .16s ease, box-shadow .16s ease, transform .16s ease;
}
.dsh-kdbx-btn svg { flex: none; opacity: .82; }
.dsh-kdbx-btn:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover); border-color: var(--dsh-kdbx-border-strong);
}
.dsh-kdbx-btn:active:not(:disabled) { transform: translateY(1px); }
.dsh-kdbx-btn:disabled, .dsh-kdbx-icon-btn:disabled { opacity: .42; cursor: default; }
.dsh-kdbx-btn-primary {
  border-color: var(--dsw-alias-button-primary-fill); color: var(--dsw-alias-label-primary-foreground);
  background: var(--dsw-alias-button-primary-fill);box-shadow:0 1px 2px var(--dsw-alias-label-primary);
  box-shadow: 0 1px 2px color-mix(in srgb, var(--dsw-alias-label-primary) 14%, transparent);
}
.dsh-kdbx-btn-primary:hover:not(:disabled) {
  border-color: var(--dsw-alias-button-primary-hover);
  background: var(--dsw-alias-button-primary-hover);
}
.dsh-kdbx-btn-primary svg { opacity: 1; }
.dsh-kdbx-btn-accent {
  border-color: var(--dsh-kdbx-accent-line); color: var(--dsh-kdbx-accent);
  background: var(--dsh-kdbx-accent-soft);
}
.dsh-kdbx-btn-accent:hover:not(:disabled) {
  border-color: var(--dsh-kdbx-accent); background: var(--dsh-kdbx-accent-soft-hover);
}
.dsh-kdbx-btn-accent svg { opacity: 1; }
.dsh-kdbx-btn-danger {border-color:var(--dsw-alias-state-error-primary);
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 24%, transparent);
  color: var(--dsw-alias-state-error-primary);background:var(--dsw-alias-state-error-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, transparent);
}
.dsh-kdbx-btn-danger:hover:not(:disabled) {border-color:var(--dsw-alias-state-error-primary);
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 42%, transparent);background:var(--dsw-alias-state-error-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, transparent);
}
.dsh-kdbx-btn-small { min-height: 30px; padding: 0 10px; font-size: 12px; border-radius: 9px; gap: 5px; }
.dsh-kdbx-icon-btn {
  display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; flex: none;
  border: none; border-radius: 9px; background: transparent; color: var(--dsw-alias-label-secondary);
  cursor: pointer; padding: 0; transition: background .16s ease, color .16s ease;
}
.dsh-kdbx-icon-btn:hover:not(:disabled) {
  color: var(--dsw-alias-label-primary); background: var(--dsw-alias-interactive-bg-hover);
}
.dsh-kdbx-input {
  width: 100%; min-width: 0; min-height: 36px; padding: 7px 11px;
  border: 1px solid var(--dsh-kdbx-border); border-radius: 10px;
  background: var(--dsh-kdbx-surface); color: var(--dsw-alias-label-primary);
  outline: none; font-size: 13.5px;
  transition: border-color .16s ease, background .16s ease, box-shadow .16s ease;
}
.dsh-kdbx-input::placeholder { color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); opacity: .8; }
.dsh-kdbx-input:hover:not(:disabled) { border-color: var(--dsh-kdbx-border-strong); }
.dsh-kdbx-input:focus {
  border-color: var(--dsh-kdbx-border-strong); background: var(--dsh-kdbx-surface);
  box-shadow: 0 0 0 3px var(--dsh-kdbx-accent-soft);
}
.dsh-kdbx-input:disabled { opacity: .55; }
.dsh-kdbx-textarea { resize: vertical; min-height: 92px; line-height: 1.6; }
.dsh-kdbx-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.dsh-kdbx-field-label { font-size: 12px; font-weight: 500; color: var(--dsw-alias-label-secondary); }
.dsh-kdbx-field-hint, .dsh-kdbx-muted {
  font-size: 11.5px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
}
.dsh-kdbx-check { display: inline-flex; align-items: center; gap: 7px; min-width: 0; font-size: 12.5px; cursor: pointer; }
.dsh-kdbx-check input { accent-color: var(--dsh-kdbx-accent); margin: 0; }
.dsh-kdbx-check-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.dsh-kdbx-form-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.dsh-kdbx-input-row { display: flex; align-items: center; gap: 8px; min-width: 0; }
.dsh-kdbx-input-with-actions { position: relative; flex: 1; min-width: 0; display: flex; align-items: center; }
.dsh-kdbx-input-with-actions .dsh-kdbx-input { padding-right: 66px; }
.dsh-kdbx-inline-icon {
  position: absolute; right: 5px; display: inline-flex; align-items: center; justify-content: center;
  width: 28px; height: 28px; border: none; border-radius: 7px; background: transparent;
  color: var(--dsw-alias-label-secondary); cursor: pointer; padding: 0;
  transition: background .16s ease, color .16s ease;
}
.dsh-kdbx-inline-icon + .dsh-kdbx-inline-icon { right: 34px; }
.dsh-kdbx-inline-icon:hover:not(:disabled) {
  color: var(--dsh-kdbx-accent); background: var(--dsh-kdbx-accent-soft);
}
.dsh-kdbx-switch { display: inline-flex; align-items: center; gap: 8px; cursor: pointer; font-size: 12.5px; min-width: 0; }
.dsh-kdbx-switch input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.dsh-kdbx-switch-track {
  width: 32px; height: 18px; flex: none; border-radius: 99px; border: 1px solid var(--dsh-kdbx-border-strong);
  background: var(--dsh-kdbx-surface-strong); display: inline-flex; align-items: center; padding: 2px;
  transition: background .16s ease, border-color .16s ease;
}
.dsh-kdbx-switch-track > span {
  width: 12px; height: 12px; border-radius: 50%; background: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  transition: transform .18s ease, background .18s ease;
}
.dsh-kdbx-switch input:checked + .dsh-kdbx-switch-track {
  border-color: var(--dsh-kdbx-accent); background: var(--dsh-kdbx-accent-soft-hover);
}
.dsh-kdbx-switch input:checked + .dsh-kdbx-switch-track > span {
  transform: translateX(14px); background: var(--dsh-kdbx-accent);
}
.dsh-kdbx-switch input:focus + .dsh-kdbx-switch-track {
  outline: 2px solid var(--dsh-kdbx-accent); outline-offset: 2px;
}
.dsh-kdbx-switch-label { color: var(--dsw-alias-label-primary); }
.dsh-kdbx-spinner-wrap { display: inline-flex; align-items: center; gap: 7px; font-size: 12px; color: inherit; opacity: .86; }
.dsh-kdbx-spinner {
  width: 14px; height: 14px; border-radius: 50%;border:2px solid currentColor; border: 2px solid color-mix(in srgb, currentColor 24%, transparent);
  border-top-color: currentColor; display: inline-block; animation: dsh-kdbx-spin .8s linear infinite;
}
@keyframes dsh-kdbx-spin { to { transform: rotate(360deg); } }

/* Empty, toast, modal */
.dsh-kdbx-empty {
  flex: 1; min-height: 200px; display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 10px; padding: 28px; text-align: center; color: var(--dsw-alias-label-secondary);
}
.dsh-kdbx-empty-icon {
  width: 56px; height: 56px; border-radius: 16px; display: flex; align-items: center; justify-content: center;
  color: var(--dsh-kdbx-accent); background: var(--dsh-kdbx-accent-soft);box-shadow:inset 0 0 0 1px var(--dsh-kdbx-accent);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--dsh-kdbx-accent) 12%, transparent);
}
.dsh-kdbx-empty-title { color: var(--dsw-alias-label-primary); font-size: 15px; font-weight: 600; }
.dsh-kdbx-empty-hint { font-size: 12.5px; max-width: 360px; line-height: 1.6; }
.dsh-kdbx-toast {
  position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%); z-index: 1100;
  display: inline-flex; align-items: center; gap: 8px; padding: 9px 14px; border-radius: 999px;
  border: 1px solid transparent; background: var(--dsw-alias-toast-bg, var(--dsw-alias-bg-overlay));
  color: var(--dsw-alias-toast-label, var(--dsw-alias-label-primary)); font-size: 12.5px; font-weight: 500;
  box-shadow: var(--dsh-kdbx-shadow-lg); max-width: calc(100vw - 32px);
}
.dsh-kdbx-modal-layer {
  position: fixed; top:0;right:0;bottom:0;left:0;inset: 0; z-index: 1000; display: flex; align-items: center; justify-content: center;
  padding: 24px; background: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, .32));
  -webkit-backdrop-filter: blur(3px);
  backdrop-filter: blur(3px); -webkit-backdrop-filter: blur(3px);
}
.dsh-kdbx-modal {
  width: min(540px, 100%); max-height: calc(100vh - 48px); min-height: 0; display: flex; flex-direction: column;
  border: 1px solid var(--dsh-kdbx-border); border-radius: 18px; overflow: hidden;
  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
  box-shadow: var(--dsh-kdbx-shadow-lg);
}
.dsh-kdbx-modal-wide { width: min(800px, 100%); }
.dsh-kdbx-modal-header {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 16px 20px; border-bottom: 1px solid var(--dsh-kdbx-border); flex: none;
}
.dsh-kdbx-modal-title { margin: 0; font-size: 16px; font-weight: 600; letter-spacing: -.01em; }
.dsh-kdbx-modal-body {
  padding: 20px; overflow-y: auto; display: flex; flex-direction: column; gap: 14px; min-height: 0;
}
.dsh-kdbx-modal-footer {
  display: flex; justify-content: flex-end; align-items: center; gap: 10px; flex-wrap: wrap;
  padding: 14px 20px; border-top: 1px solid var(--dsh-kdbx-border); flex: none;background:var(--dsh-kdbx-surface);
  background: color-mix(in srgb, var(--dsh-kdbx-surface) 55%, transparent);
}
.dsh-kdbx-confirm-text { margin: 0; font-size: 13.5px; line-height: 1.7; }

/* Workspace header */
.dsh-kdbx-header {
  display: flex; align-items: center; justify-content: space-between; gap: 14px; flex: none;
  min-height: 62px; padding: 12px 18px; border-bottom: 1px solid var(--dsh-kdbx-border);
  background: var(--dsw-alias-bg-layer-1);
}
.dsh-kdbx-header-left { display: flex; align-items: center; gap: 12px; min-width: 0; flex: 1; }
.dsh-kdbx-header-icon {
  width: 38px; height: 38px; border-radius: 11px; flex: none; display: flex; align-items: center; justify-content: center;
  color: var(--dsh-kdbx-accent); background: var(--dsh-kdbx-accent-soft);
  box-shadow: inset 0 0 0 1px var(--dsh-kdbx-accent-line);
}
.dsh-kdbx-header-titlewrap { min-width: 0; flex: 1; }
.dsh-kdbx-header-title {
  display: flex; align-items: center; gap: 8px; min-width: 0; font-size: 15px; font-weight: 600;
  letter-spacing: -.01em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.dsh-kdbx-header-path {
  margin-top: 2px; font-size: 11.5px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; direction: ltr; text-align: left;
}
.dsh-kdbx-header-actions { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; justify-content: flex-end; }
.dsh-kdbx-header-actions .dsh-kdbx-btn:not(.dsh-kdbx-btn-primary):not(.dsh-kdbx-btn-accent) {
  border-color: transparent; background: transparent; color: var(--dsw-alias-label-secondary);
}
.dsh-kdbx-header-actions .dsh-kdbx-btn:not(.dsh-kdbx-btn-primary):not(.dsh-kdbx-btn-accent):hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-header-actions .dsh-kdbx-btn-primary { min-height: 35px; padding: 0 14px; }
.dsh-kdbx-status-dot {
  display: inline-flex; align-items: center; gap: 5px; font-size: 11px; font-weight: 500;
  color: var(--dsw-alias-state-warn-primary); white-space: nowrap; flex: none;
}
.dsh-kdbx-status-dot::before {
  content: ''; width: 6px; height: 6px; border-radius: 50%; background: currentColor;
}
.dsh-kdbx-status-dot-accent { color: var(--dsh-kdbx-accent); }

/* Banners */
.dsh-kdbx-banner {
  display: flex; align-items: center; gap: 10px; flex-wrap: wrap; flex: none;
  margin: 12px 16px 0; padding: 10px 12px; border: 1px solid var(--dsh-kdbx-accent-line);
  border-radius: 13px; background: var(--dsh-kdbx-accent-soft);
  font-size: 12px; color: var(--dsw-alias-label-primary); line-height: 1.55;
}
.dsh-kdbx-banner > svg { flex: none; color: var(--dsh-kdbx-accent); }
.dsh-kdbx-banner > span { flex: 1; min-width: 180px; }
.dsh-kdbx-banner-error {border-color:var(--dsw-alias-state-error-primary);
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 30%, transparent);background:var(--dsw-alias-state-error-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent);
  color: var(--dsw-alias-state-error-primary);
}
.dsh-kdbx-banner-error > svg { color: var(--dsw-alias-state-error-primary); }
.dsh-kdbx-banner .dsh-kdbx-btn-small { min-height: 30px; }

/* Main layout */
.dsh-kdbx-body {
  flex: 1; min-width: 0; min-height: 0; display: grid; overflow: hidden;
  grid-template-columns: clamp(200px, 18vw, 248px) clamp(260px, 25vw, 344px) minmax(0, 1fr);
  background: var(--dsw-alias-bg-base);
}
.dsh-kdbx-tree {
  min-width: 0; min-height: 0; overflow-y: auto; padding: 12px 10px 18px;
  border-right: 1px solid var(--dsh-kdbx-border); background: var(--dsh-kdbx-surface);
}
.dsh-kdbx-tree-heading {
  display: flex; align-items: center; justify-content: space-between; gap: 6px;
  padding: 4px 8px 8px; font-size: 11px; font-weight: 600; letter-spacing: .06em;
  text-transform: uppercase; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
}
.dsh-kdbx-tree-heading .dsh-kdbx-icon-btn { width: 26px; height: 26px; border-radius: 7px; }
.dsh-kdbx-tree-row {
  display: flex; align-items: center; gap: 2px; min-height: 34px; padding: 0 8px; border-radius: 9px;
  color: var(--dsw-alias-label-primary); margin: 1px 0; min-width: 0;
  transition: background .14s ease;
}
.dsh-kdbx-tree-row:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dsh-kdbx-tree-row[data-selected="true"] { background: var(--dsh-kdbx-accent-soft); }
.dsh-kdbx-tree-row[data-selected="true"] .dsh-kdbx-tree-main { font-weight: 600; }
.dsh-kdbx-tree-row[data-selected="true"] .dsh-kdbx-tree-main svg { color: var(--dsh-kdbx-accent); opacity: 1; }
.dsh-kdbx-tree-caret {
  width: 22px; height: 30px; flex: none; display: inline-flex; align-items: center; justify-content: center;
  border: none; border-radius: 6px; background: transparent; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  cursor: pointer; padding: 0;
}
.dsh-kdbx-tree-caret:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-interactive-bg-hover); }
.dsh-kdbx-tree-caret-placeholder { width: 22px; flex: none; }
.dsh-kdbx-tree-main {
  flex: 1; min-width: 0; display: inline-flex; align-items: center; gap: 8px; padding: 0;
  border: none; background: transparent; color: inherit; cursor: pointer; text-align: left;
  text-decoration: none; font-size: 12.5px; min-height: 30px;
}
.dsh-kdbx-tree-main svg { color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); opacity: .9; }
.dsh-kdbx-tree-main > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-kdbx-tree-count {
  flex: none; min-width: 22px; padding: 1px 5px; border-radius: 999px; text-align: center;
  font-size: 10.5px; font-weight: 500; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  font-variant-numeric: tabular-nums;
}
.dsh-kdbx-tree-row[data-selected="true"] .dsh-kdbx-tree-count {background:var(--dsh-kdbx-accent);
  background: color-mix(in srgb, var(--dsh-kdbx-accent) 14%, transparent); color: var(--dsh-kdbx-accent);
}
.dsh-kdbx-tree-children { display: block; }
.dsh-kdbx-tree-status { padding: 12px 8px; font-size: 12px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); }

/* Entry list */
.dsh-kdbx-listpane {
  min-width: 0; min-height: 0; display: flex; flex-direction: column;
  border-right: 1px solid var(--dsh-kdbx-border); background: var(--dsw-alias-bg-base);
}
.dsh-kdbx-list-head { padding: 16px 14px 10px; display: flex; flex-direction: column; gap: 10px; flex: none; }
.dsh-kdbx-search-wrap { position: relative; }
.dsh-kdbx-search-icon {
  position: absolute; left: 12px; top: 50%; transform: translateY(-50%);
  color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); pointer-events: none; display: inline-flex;
}
.dsh-kdbx-search {
  padding-left: 36px; min-height: 36px; border-color: transparent; border-radius: 11px;
  background: var(--dsh-kdbx-surface);
}
.dsh-kdbx-search:hover { border-color: var(--dsh-kdbx-border); }
.dsh-kdbx-search:focus { background: var(--dsw-alias-bg-base); }
.dsh-kdbx-list-meta { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 30px; }
.dsh-kdbx-list-actions { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; justify-content: flex-end; }
.dsh-kdbx-list-actions .dsh-kdbx-btn {
  border-color: transparent; background: var(--dsh-kdbx-surface); color: var(--dsw-alias-label-secondary);
}
.dsh-kdbx-list-actions .dsh-kdbx-btn:hover:not(:disabled) {
  border-color: transparent; background: var(--dsh-kdbx-accent-soft); color: var(--dsh-kdbx-accent);
}
.dsh-kdbx-list-scroll { flex: 1; min-height: 0; overflow-y: auto; padding: 4px 10px 16px; }
.dsh-kdbx-entry-row {
  width: 100%; display: flex; align-items: flex-start; gap: 11px; padding: 10px; margin: 2px 0;
  border: 1px solid transparent; border-radius: 12px; background: transparent;
  color: var(--dsw-alias-label-primary); text-align: left; cursor: pointer;
  transition: background .14s ease, border-color .14s ease, box-shadow .14s ease;
}
.dsh-kdbx-entry-row:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dsh-kdbx-entry-row[data-selected="true"] {
  border-color: var(--dsh-kdbx-accent-line); background: var(--dsh-kdbx-accent-soft);box-shadow:0 1px 2px var(--dsh-kdbx-accent);
  box-shadow: 0 1px 2px color-mix(in srgb, var(--dsh-kdbx-accent) 8%, transparent);
}
.dsh-kdbx-entry-avatar {
  width: 36px; height: 36px; flex: none; border-radius: 11px; display: flex; align-items: center; justify-content: center;
  color: var(--dsw-alias-label-primary); font-size: 13px; font-weight: 600;
  background: var(--dsw-alias-bg-module-platform);
  box-shadow: inset 0 0 0 1px var(--dsh-kdbx-border);
}
.dsh-kdbx-entry-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.dsh-kdbx-entry-title {
  font-size: 13.5px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.dsh-kdbx-entry-sub {
  font-size: 12px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.dsh-kdbx-entry-badges { display: flex; align-items: center; flex-wrap: wrap; gap: 5px; margin-top: 4px; }
.dsh-kdbx-badge {
  display: inline-flex; align-items: center; padding: 0 7px; min-height: 20px; border-radius: 999px;
  border: 1px solid var(--dsh-kdbx-border); background: transparent; font-size: 10.5px; font-weight: 500;
  color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); white-space: nowrap;
}
.dsh-kdbx-badge-accent {
  color: var(--dsh-kdbx-accent); border-color: transparent; background: var(--dsh-kdbx-accent-soft);
}
.dsh-kdbx-badge-warn {
  color: var(--dsw-alias-state-warn-primary); border-color: transparent;background:var(--dsw-alias-state-warn-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 13%, transparent);
}
.dsh-kdbx-badge-error {
  color: var(--dsw-alias-state-error-primary); border-color: transparent;background:var(--dsw-alias-state-error-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, transparent);
}

/* Detail editor */
.dsh-kdbx-detail {
  min-width: 0; min-height: 0; display: flex; flex-direction: column; overflow: hidden;
  background: var(--dsw-alias-bg-layer-1);
}
.dsh-kdbx-detail-body { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.dsh-kdbx-detail-top {
  display: flex; flex-direction: column; gap: 8px; padding: 16px 22px 14px;
  border-bottom: 1px solid var(--dsh-kdbx-border); flex: none;background:var(--dsw-alias-bg-layer-1);
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 82%, var(--dsh-kdbx-surface));
}
.dsh-kdbx-detail-heading { min-width: 0; display: flex; flex-direction: column; gap: 3px; }
.dsh-kdbx-detail-title {
  display: flex; align-items: center; gap: 8px; min-width: 0; font-size: 17px; font-weight: 600;
  letter-spacing: -.01em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.dsh-kdbx-detail-scroll {
  flex: 1; min-height: 0; overflow-y: auto; padding: 18px 22px 26px;
  display: flex; flex-direction: column; gap: 14px;
}
.dsh-kdbx-detail-footer {
  display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; flex: none;
  padding: 12px 22px; border-top: 1px solid var(--dsh-kdbx-border);
  background: var(--dsw-alias-bg-layer-1);
}
.dsh-kdbx-detail-footer-left { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.dsh-kdbx-inline-error {
  padding: 10px 12px; border-radius: 10px; font-size: 12.5px; line-height: 1.55;
  color: var(--dsw-alias-state-error-primary);border:1px solid var(--dsw-alias-state-error-primary);
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 30%, transparent);background:var(--dsw-alias-state-error-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent);
}
.dsh-kdbx-error-text { font-size: 12.5px; color: var(--dsw-alias-state-error-primary); }
.dsh-kdbx-section {
  display: flex; flex-direction: column; gap: 10px; padding-top: 16px;
  border-top: 1px solid var(--dsh-kdbx-border);
}
.dsh-kdbx-section-title {
  display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;
  font-size: 11.5px; font-weight: 600; letter-spacing: .05em; text-transform: uppercase;
  color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
}
.dsh-kdbx-section-title > span { display: inline-flex; align-items: center; gap: 6px; min-width: 0; }
.dsh-kdbx-section-title .dsh-kdbx-btn-small { text-transform: none; letter-spacing: 0; }
.dsh-kdbx-custom-field {
  display: grid; grid-template-columns: minmax(100px, .9fr) minmax(0, 1.4fr) auto 32px;
  gap: 8px; align-items: center;
}
.dsh-kdbx-custom-protected { white-space: nowrap; }
.dsh-kdbx-expiry-row { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.dsh-kdbx-expiry-row .dsh-kdbx-input { flex: 1; min-width: 180px; }
.dsh-kdbx-advanced {
  border: 1px solid var(--dsh-kdbx-border); border-radius: 12px; padding: 12px 14px;
  display: flex; flex-direction: column; gap: 12px; background: var(--dsh-kdbx-surface);
}
.dsh-kdbx-advanced > summary {
  cursor: pointer; font-size: 12px; font-weight: 500; color: var(--dsw-alias-label-secondary);
}
.dsh-kdbx-totp {
  display: flex; flex-direction: column; gap: 10px; padding: 14px 16px; border-radius: 14px;
  border: 1px solid var(--dsh-kdbx-border); background: var(--dsh-kdbx-surface);
}
.dsh-kdbx-totp-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.dsh-kdbx-totp-code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 28px;
  font-weight: 700; letter-spacing: 3px; font-variant-numeric: tabular-nums; line-height: 1.1;
}
.dsh-kdbx-totp-error {border-color:var(--dsw-alias-state-error-primary); border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 30%, transparent); }
.dsh-kdbx-progress {
  height: 5px; border-radius: 99px; overflow: hidden;background:var(--dsh-kdbx-accent);
  background: color-mix(in srgb, var(--dsh-kdbx-accent) 14%, transparent);
}
.dsh-kdbx-progress > span {
  display: block; height: 100%; border-radius: 99px; background: var(--dsh-kdbx-accent);
  transition: width .3s linear;
}
.dsh-kdbx-attachment-list, .dsh-kdbx-history-list { display: flex; flex-direction: column; gap: 0; }
.dsh-kdbx-attachment-row, .dsh-kdbx-history-row {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 9px 2px; border-bottom: 1px solid var(--dsh-kdbx-border);
}
.dsh-kdbx-attachment-row:last-child, .dsh-kdbx-history-row:last-child { border-bottom: none; }
.dsh-kdbx-attachment-name { display: flex; align-items: center; gap: 8px; min-width: 0; font-size: 12.5px; }
.dsh-kdbx-attachment-name > span:first-of-type { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-kdbx-row-actions { display: flex; align-items: center; gap: 2px; flex: none; }
.dsh-kdbx-history-row > div:first-child { min-width: 0; font-size: 12.5px; }
.dsh-kdbx-hidden-input { display: none; }
.dsh-kdbx-mobile-back, .dsh-kdbx-mobile-groups, .dsh-kdbx-mobile-only { display: none; }

/* Tabs and unlock */
.dsh-kdbx-tabs {
  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px; padding: 4px;
  border: 1px solid var(--dsh-kdbx-border); border-radius: 12px; background: var(--dsh-kdbx-surface);
}
.dsh-kdbx-tab {
  padding: 9px 12px; border: none; border-radius: 9px; background: transparent;
  color: var(--dsw-alias-label-secondary); cursor: pointer; font-size: 13px; font-weight: 500;
  transition: background .16s ease, color .16s ease, box-shadow .16s ease;
}
.dsh-kdbx-tab:hover { color: var(--dsw-alias-label-primary); }
.dsh-kdbx-tab-active {
  color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-1);
  font-weight: 600; box-shadow: var(--dsh-kdbx-shadow);
}
.dsh-kdbx-generator-result {
  display: flex; flex-direction: column; gap: 6px; padding: 12px 14px; border-radius: 13px;
  border: 1px solid var(--dsh-kdbx-border); background: var(--dsh-kdbx-surface);
}
.dsh-kdbx-generator-value {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 18px; font-weight: 600;
  word-break: break-all; min-height: 26px; letter-spacing: .01em;
}

/* Settings */
.dsh-kdbx-settings-section {
  display: flex; flex-direction: column; gap: 12px; padding: 16px; margin: 0;
  border: 1px solid var(--dsh-kdbx-border); border-radius: 16px; background: var(--dsh-kdbx-surface);
}
.dsh-kdbx-settings-heading { margin: 0; font-size: 13.5px; font-weight: 600; letter-spacing: -.005em; }
.dsh-kdbx-kv { display: flex; flex-direction: column; gap: 0; font-size: 12.5px; }
.dsh-kdbx-kv > div {
  display: grid; grid-template-columns: 132px minmax(0, 1fr); gap: 12px; align-items: baseline;
  padding: 7px 0; border-bottom: 1px solid var(--dsh-kdbx-border);
}
.dsh-kdbx-kv > div:last-child { border-bottom: none; }
.dsh-kdbx-kv span { color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); }
.dsh-kdbx-kv strong { font-weight: 500; overflow-wrap: anywhere; }
.dsh-kdbx-kv code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 11.5px;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding: 1px 6px; border-radius: 6px;background:var(--dsw-alias-bg-base);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 68%, transparent);
}
.dsh-kdbx-button-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.dsh-kdbx-warning-block {
  display: flex; flex-direction: column; gap: 10px; padding: 12px 14px; border-radius: 13px;border:1px solid var(--dsw-alias-state-warn-primary);
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 34%, transparent);
  font-size: 12.5px; color: var(--dsw-alias-label-primary);background:var(--dsw-alias-state-warn-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 9%, transparent);
}
.dsh-kdbx-warning-block > div:first-child { display: flex; align-items: center; gap: 7px; }
.dsh-kdbx-warning-actions { display: flex; justify-content: flex-end; gap: 8px; }
.dsh-kdbx-unlock {
  flex: 1; min-height: 0; overflow-y: auto; display: flex; align-items: flex-start; justify-content: center;
  padding: 48px 24px 56px; background: var(--dsw-alias-bg-module-platform);
}
body[data-ds-dark-theme] .dsh-kdbx-unlock { background: var(--dsw-alias-bg-base); }
.dsh-kdbx-unlock-layout {
  width: 100%; max-width: 1060px; display: flex; align-items: flex-start; justify-content: center; gap: 20px;
}
.dsh-kdbx-unlock-card {
  flex: 0 1 640px; width: min(640px, 100%); max-width: 640px; min-width: 0;
  display: flex; flex-direction: column; gap: 20px;
  padding: 30px 30px 28px; border: 1px solid var(--dsh-kdbx-border); border-radius: 22px;
  background: var(--dsw-alias-bg-layer-1); box-shadow: var(--dsh-kdbx-shadow-lg);
}
.dsh-kdbx-brand { display: flex; align-items: center; gap: 14px; }
.dsh-kdbx-brand-icon {
  width: 48px; height: 48px; flex: none; border-radius: 14px; display: flex; align-items: center; justify-content: center;
  color: var(--dsh-kdbx-accent); background: var(--dsh-kdbx-accent-soft);
  box-shadow: inset 0 0 0 1px var(--dsh-kdbx-accent-line);
}
.dsh-kdbx-brand-title { font-size: 22px; font-weight: 600; line-height: 1.25; letter-spacing: -.02em; }
.dsh-kdbx-brand-subtitle { margin-top: 3px; font-size: 12.5px; line-height: 1.55; color: var(--dsw-alias-label-secondary); }
.dsh-kdbx-unlock-form { display: flex; flex-direction: column; gap: 14px; }
.dsh-kdbx-unlock-note {
  padding-top: 12px; border-top: 1px solid var(--dsh-kdbx-border);
  font-size: 11.5px; line-height: 1.6; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
}
.dsh-kdbx-unlock-form > .dsh-kdbx-btn-primary { min-height: 42px; font-size: 13.5px; border-radius: 12px; }

/* File fields */
.dsh-kdbx-recent-panel {
  flex: 0 1 320px; width: 320px; min-width: 0; display: flex; flex-direction: column; gap: 12px;
  padding: 18px; border: 1px solid var(--dsh-kdbx-border); border-radius: 18px;
  background: var(--dsw-alias-bg-layer-1); box-shadow: var(--dsh-kdbx-shadow);
}
.dsh-kdbx-recent-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.dsh-kdbx-recent-title {
  display: inline-flex; align-items: center; gap: 7px; min-width: 0;
  font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-recent-title svg { color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); }
.dsh-kdbx-recent-list {
  display: flex; flex-direction: column; gap: 4px; min-height: 0; max-height: 440px; overflow-y: auto;
}
.dsh-kdbx-recent-row {
  display: flex; align-items: center; gap: 2px; padding: 2px; border-radius: 12px;
  transition: background .14s ease;
}
.dsh-kdbx-recent-row:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dsh-kdbx-recent-main {
  display: flex; align-items: flex-start; gap: 10px; min-width: 0; flex: 1; padding: 7px 6px;
  border: none; border-radius: 10px; background: transparent; color: inherit;
  cursor: pointer; text-align: left;
}
.dsh-kdbx-recent-main:disabled { opacity: .55; cursor: default; }
.dsh-kdbx-recent-icon {
  width: 34px; height: 34px; flex: none; border-radius: 10px; display: flex; align-items: center; justify-content: center;
  color: var(--dsh-kdbx-accent); background: var(--dsh-kdbx-accent-soft);
  box-shadow: inset 0 0 0 1px var(--dsh-kdbx-accent-line);
}
.dsh-kdbx-recent-info { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.dsh-kdbx-recent-info strong {
  font-size: 12.5px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.dsh-kdbx-recent-info > span {
  font-size: 11.5px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.dsh-kdbx-recent-info > .dsh-kdbx-recent-meta {
  display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-top: 2px;
  font-size: 10.5px; white-space: normal;
}
.dsh-kdbx-recent-meta .dsh-kdbx-badge { min-height: 18px; padding: 0 6px; font-size: 10px; }
.dsh-kdbx-recent-note {
  padding-top: 10px; border-top: 1px solid var(--dsh-kdbx-border);
  font-size: 11px; line-height: 1.55; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
}
.dsh-kdbx-switcher-section { display: flex; flex-direction: column; gap: 8px; }
.dsh-kdbx-switcher-list { display: flex; flex-direction: column; gap: 6px; }
.dsh-kdbx-switcher-row {
  display: flex; align-items: center; gap: 8px; padding: 8px 10px;
  border: 1px solid var(--dsh-kdbx-border); border-radius: 12px; background: var(--dsh-kdbx-surface);
}
.dsh-kdbx-switcher-row[data-current="true"] {
  border-color: var(--dsh-kdbx-accent-line); background: var(--dsh-kdbx-accent-soft);
}
.dsh-kdbx-switcher-main { display: flex; align-items: center; gap: 10px; min-width: 0; flex: 1; }
.dsh-kdbx-switcher-info { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.dsh-kdbx-switcher-info strong {
  font-size: 12.5px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.dsh-kdbx-switcher-info span {
  font-size: 11.5px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.dsh-kdbx-switcher-recents { display: flex; flex-direction: column; gap: 6px; }
.dsh-kdbx-switcher-recents .dsh-kdbx-recent-row {
  padding: 4px; border: 1px solid var(--dsh-kdbx-border); border-radius: 12px; background: var(--dsh-kdbx-surface);
}
.dsh-kdbx-switcher-recents .dsh-kdbx-recent-row:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dsh-kdbx-open-vaults { display: flex; flex-direction: column; gap: 8px; }
.dsh-kdbx-open-vault-row {
  display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 11px 12px;
  border: 1px solid var(--dsh-kdbx-border); border-radius: 13px; background: var(--dsh-kdbx-surface);
  transition: border-color .16s ease, box-shadow .16s ease;
}
.dsh-kdbx-open-vault-row:hover {
  border-color: var(--dsh-kdbx-accent-line); box-shadow: var(--dsh-kdbx-shadow);
}
.dsh-kdbx-open-vault-main { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.dsh-kdbx-open-vault-main strong { font-size: 13px; font-weight: 600; }
.dsh-kdbx-open-vault-main span {
  font-size: 11.5px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.dsh-kdbx-footer-note { font-size: 11.5px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); }
.dsh-kdbx-file-card {
  display: flex; align-items: center; gap: 12px; min-width: 0; padding: 12px;
  border: 1px solid var(--dsh-kdbx-border); border-radius: 14px; background: var(--dsh-kdbx-surface);
  box-shadow: var(--dsh-kdbx-shadow);
}
.dsh-kdbx-file-card[data-prominent="true"] {
  border-color: var(--dsh-kdbx-accent-line);background:var(--dsh-kdbx-accent-soft);
  background: color-mix(in srgb, var(--dsh-kdbx-accent-soft) 55%, var(--dsh-kdbx-surface));
}
.dsh-kdbx-file-icon {
  width: 40px; height: 40px; flex: none; border-radius: 11px; display: flex; align-items: center; justify-content: center;
  color: var(--dsh-kdbx-accent); background: var(--dsh-kdbx-accent-soft);
}
.dsh-kdbx-file-meta { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.dsh-kdbx-file-meta strong { font-size: 13.5px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-kdbx-file-meta span {
  font-size: 11.5px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap; direction: ltr; text-align: left;
}
.dsh-kdbx-file-actions { display: flex; align-items: center; gap: 3px; flex: none; }
.dsh-kdbx-file-choose {
  display: flex; align-items: center; justify-content: center; gap: 10px; width: 100%; min-height: 48px;
  padding: 12px 14px; border: 1.5px dashed var(--dsh-kdbx-accent-line); border-radius: 14px;
  background: var(--dsh-kdbx-accent-soft); color: var(--dsw-alias-label-primary); cursor: pointer;
  font-size: 13.5px; font-weight: 500; transition: background .16s ease, border-color .16s ease;
}
.dsh-kdbx-file-choose svg { color: var(--dsh-kdbx-accent); }
.dsh-kdbx-file-choose:hover:not(:disabled) {
  border-color: var(--dsh-kdbx-accent); background: var(--dsh-kdbx-accent-soft-hover);
}
.dsh-kdbx-file-choose-prominent {
  min-height: 92px; flex-direction: column; gap: 8px; font-size: 14px; padding: 16px;
}
.dsh-kdbx-file-choose-prominent svg { width: 28px; height: 28px; }
.dsh-kdbx-file-choose:disabled { opacity: .5; cursor: default; }
.dsh-kdbx-file-toolbar { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.dsh-kdbx-file-current {
  min-width: 0; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11.5px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap; direction: ltr; text-align: left;
}
.dsh-kdbx-file-list {
  display: flex; flex-direction: column; gap: 1px; min-height: 180px; max-height: 310px; overflow-y: auto;
  padding: 5px; border: 1px solid var(--dsh-kdbx-border); border-radius: 12px; background: var(--dsh-kdbx-surface);
}
.dsh-kdbx-file-row {
  display: flex; align-items: center; gap: 8px; width: 100%; min-height: 34px; padding: 6px 9px;
  border: none; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-primary);
  cursor: pointer; text-align: left; font-size: 12.5px;
}
.dsh-kdbx-file-row:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dsh-kdbx-file-row[data-selected="true"] { background: var(--dsh-kdbx-accent-soft); color: var(--dsh-kdbx-accent); }
.dsh-kdbx-file-row-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-kdbx-file-row-meta { flex: none; font-size: 10.5px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); }
.dsh-kdbx-file-empty {
  display: flex; align-items: center; justify-content: center; min-height: 160px; padding: 18px;
  color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); font-size: 12.5px; text-align: center;
}
.dsh-kdbx-file-note { padding: 6px 8px; font-size: 11.5px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); }

@media (max-width: 1150px) {
  .dsh-kdbx-body { grid-template-columns: minmax(0, 1fr); }
  .dsh-kdbx-tree { display: none; }
  .dsh-kdbx-listpane { border-right: none; }
  .dsh-kdbx-detail { display: none; }
  .dsh-kdbx-has-detail .dsh-kdbx-listpane { display: none; }
  .dsh-kdbx-has-detail .dsh-kdbx-detail { display: flex; }
  .dsh-kdbx-show-group-detail .dsh-kdbx-listpane { display: none; }
  .dsh-kdbx-show-group-detail .dsh-kdbx-detail { display: flex; }
  .dsh-kdbx-mobile-groups { display: block; }
  .dsh-kdbx-mobile-back { display: inline-flex; align-self: flex-start; }
  .dsh-kdbx-mobile-only { display: inline-flex; }
  .dsh-kdbx-header { flex-wrap: wrap; }
  .dsh-kdbx-header-path { display: none; }
  .dsh-kdbx-header-actions { width: 100%; justify-content: flex-start; gap: 6px; }
  .dsh-kdbx-header-actions .dsh-kdbx-btn { min-height: 38px; }
  .dsh-kdbx-unlock { padding: 24px 14px 32px; }
  .dsh-kdbx-unlock-layout { flex-direction: column; align-items: stretch; max-width: 640px; margin: 0 auto; gap: 14px; }
  .dsh-kdbx-unlock-card { flex: none; width: 100%; max-width: none; padding: 22px 20px; border-radius: 18px; }
  .dsh-kdbx-recent-panel { flex: none; width: 100%; border-radius: 16px; }
  .dsh-kdbx-custom-field { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
  .dsh-kdbx-custom-protected { justify-self: start; }
}
@media (max-width: 600px) {
  .dsh-kdbx-panel { padding-bottom: env(safe-area-inset-bottom, 0px); }
  .dsh-kdbx-panel input, .dsh-kdbx-panel select, .dsh-kdbx-panel textarea { font-size: 16px; }
  .dsh-kdbx-form-grid, .dsh-kdbx-check-grid { grid-template-columns: minmax(0, 1fr); }
  .dsh-kdbx-kv > div { grid-template-columns: 108px minmax(0, 1fr); gap: 8px; }
  .dsh-kdbx-btn { min-height: 38px; padding: 0 12px; }
  .dsh-kdbx-btn-small { min-height: 34px; }
  .dsh-kdbx-icon-btn { width: 36px; height: 36px; }
  .dsh-kdbx-input { min-height: 40px; }
  .dsh-kdbx-modal-layer { padding: 8px; }
  .dsh-kdbx-modal { max-height: calc(100vh - 16px); border-radius: 16px; }
  .dsh-kdbx-modal-header { padding: 14px 16px; }
  .dsh-kdbx-modal-body { padding: 16px; }
  .dsh-kdbx-modal-footer { flex-direction: column-reverse; align-items: stretch; padding: 12px 16px; }
  .dsh-kdbx-modal-footer .dsh-kdbx-btn { width: 100%; }
  .dsh-kdbx-detail-scroll { padding: 14px 14px 22px; }
  .dsh-kdbx-detail-top { padding: 12px 14px; }
  .dsh-kdbx-detail-footer { padding: 10px 14px; }
  .dsh-kdbx-header { padding: 10px 12px; gap: 10px; }
  .dsh-kdbx-header-actions { width: 100%; flex-wrap: wrap; justify-content: flex-start; }
  .dsh-kdbx-header-actions .dsh-kdbx-btn { flex: 1 1 auto; min-height: 40px; }
  .dsh-kdbx-list-head { padding: 12px 10px 8px; }
  .dsh-kdbx-list-actions { flex-wrap: wrap; }
  .dsh-kdbx-tree-row { min-height: 36px; }
  .dsh-kdbx-entry-row { padding: 10px 8px; }
  .dsh-kdbx-banner { margin: 10px 10px 0; padding: 10px 12px; gap: 8px; }
  .dsh-kdbx-banner > span { min-width: 100%; }
  .dsh-kdbx-file-choose { min-height: 54px; }
  .dsh-kdbx-file-choose-prominent { min-height: 86px; }
  .dsh-kdbx-file-card { flex-wrap: wrap; padding: 11px; }
  .dsh-kdbx-file-actions { width: 100%; justify-content: flex-end; }
  .dsh-kdbx-unlock { padding: 16px 10px 24px; }
  .dsh-kdbx-unlock-card { padding: 20px 16px; gap: 16px; }
  .dsh-kdbx-recent-panel { padding: 15px; }
  .dsh-kdbx-settings-section { padding: 14px; border-radius: 14px; }
  .dsh-kdbx-suppress-mobile { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .dsh-kdbx-spinner { animation-duration: 2.4s; }
  .dsh-kdbx-progress > span, .dsh-kdbx-btn, .dsh-kdbx-switch-track, .dsh-kdbx-switch-track > span,
  .dsh-kdbx-tree-row, .dsh-kdbx-entry-row { transition: none; }
}

/* ===== KDBX visual system ===== */
.dsh-kdbx-panel {
  --dsh-kdbx-accent: var(--dsw-alias-brand-primary, #4d6bfe);--dsh-kdbx-accent-soft:var(--dsh-kdbx-accent);
  --dsh-kdbx-accent-soft: color-mix(in srgb, var(--dsh-kdbx-accent) 9%, transparent);--dsh-kdbx-accent-soft-hover:var(--dsh-kdbx-accent);
  --dsh-kdbx-accent-soft-hover: color-mix(in srgb, var(--dsh-kdbx-accent) 14%, transparent);
  --dsh-kdbx-accent-line: var(--dsw-alias-border-l2, #d0d0d0);
  --dsh-kdbx-border: var(--dsw-alias-border-l1, #e6e6e6);
  --dsh-kdbx-border-strong: var(--dsw-alias-border-l2, #d0d0d0);
  --dsh-kdbx-surface: var(--dsw-alias-bg-layer-1, var(--dsw-alias-bg-base));
  --dsh-kdbx-surface-strong: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-base));
  --dsh-kdbx-shadow: none;
  --dsh-kdbx-shadow-lg: 0 10px 28px rgba(0, 0, 0, .16);
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif);
  font-size: 14px; line-height: 1.5;
  -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;
}

/* Controls */
.dsh-kdbx-panel .dsh-kdbx-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  min-height: 34px; padding: 0 13px; white-space: nowrap; cursor: pointer;
  border: 1px solid var(--dsw-alias-border-l1, var(--dsh-kdbx-border));
  border-radius: 9px;
  background: var(--dsw-alias-bg-layer-1, var(--dsh-kdbx-surface));
  color: var(--dsw-alias-label-primary);
  font: inherit; font-size: 12.5px; font-weight: 500; line-height: 1;
  text-decoration: none;
  transition: background .15s ease, border-color .15s ease, color .15s ease;
}
.dsh-kdbx-panel .dsh-kdbx-btn:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
  border-color: var(--dsw-alias-border-l2, var(--dsh-kdbx-border-strong));
}
.dsh-kdbx-panel .dsh-kdbx-btn:focus {
  outline: 2px solid var(--dsw-alias-brand-primary, var(--dsh-kdbx-accent)); outline-offset: 2px;
}
.dsh-kdbx-panel .dsh-kdbx-btn:active:not(:disabled) { transform: none; }
.dsh-kdbx-panel .dsh-kdbx-btn:disabled,
.dsh-kdbx-panel .dsh-kdbx-icon-btn:disabled { opacity: .5; cursor: default; }
.dsh-kdbx-panel .dsh-kdbx-btn svg { flex: none; opacity: .82; }
.dsh-kdbx-panel .dsh-kdbx-btn-small { min-height: 30px; padding: 0 10px; gap: 5px; border-radius: 8px; font-size: 12px; }
.dsh-kdbx-panel .dsh-kdbx-btn-primary {
  border-color: var(--dsw-alias-button-primary-fill, var(--dsh-kdbx-accent));
  background: var(--dsw-alias-button-primary-fill, var(--dsh-kdbx-accent));
  color: var(--dsw-alias-label-primary-foreground, #fff); box-shadow: none;
}
.dsh-kdbx-panel .dsh-kdbx-btn-primary:hover:not(:disabled) {
  border-color: var(--dsw-alias-button-primary-hover, var(--dsh-kdbx-accent));
  background: var(--dsw-alias-button-primary-hover, var(--dsh-kdbx-accent));
  color: var(--dsw-alias-label-primary-foreground, #fff);
}
.dsh-kdbx-panel .dsh-kdbx-btn-primary svg { opacity: 1; }
.dsh-kdbx-panel .dsh-kdbx-btn-accent {
  border-color: var(--dsw-alias-border-l2, var(--dsh-kdbx-border-strong));
  background: var(--dsw-alias-bg-layer-1, var(--dsh-kdbx-surface));
  color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-panel .dsh-kdbx-btn-accent:hover:not(:disabled) {
  border-color: var(--dsw-alias-border-l3, var(--dsh-kdbx-border-strong));
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
  color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-panel .dsh-kdbx-btn-danger {border-color:var(--dsw-alias-state-error-primary);
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 45%, transparent);
  background: transparent; color: var(--dsw-alias-state-error-primary);
}
.dsh-kdbx-panel .dsh-kdbx-btn-danger:hover:not(:disabled) {
  border-color: var(--dsw-alias-state-error-primary);background:var(--dsw-alias-state-error-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent);
  color: var(--dsw-alias-state-error-primary);
}
.dsh-kdbx-panel .dsh-kdbx-icon-btn {
  width: 32px; height: 32px; flex: none; padding: 0;
  display: inline-flex; align-items: center; justify-content: center;
  border: 0; border-radius: 8px; background: transparent;
  color: var(--dsw-alias-label-secondary); cursor: pointer;
  transition: background .15s ease, color .15s ease;
}
.dsh-kdbx-panel .dsh-kdbx-icon-btn:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
  color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-panel .dsh-kdbx-input {
  width: 100%; min-width: 0; min-height: 36px; padding: 7px 11px;
  border: 1px solid var(--dsw-alias-border-l2, var(--dsh-kdbx-border-strong));
  border-radius: 9px;
  background: var(--dsw-alias-bg-layer-1, var(--dsh-kdbx-surface));
  color: var(--dsw-alias-label-primary);
  outline: none; font-size: 13.5px;
  transition: border-color .15s ease, box-shadow .15s ease, background .15s ease;
}
.dsh-kdbx-panel .dsh-kdbx-input::placeholder { color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); opacity: .8; }
.dsh-kdbx-panel .dsh-kdbx-input:hover:not(:disabled) { border-color: var(--dsw-alias-border-l3, var(--dsh-kdbx-border-strong)); }
.dsh-kdbx-panel .dsh-kdbx-input:focus {
  border-color: var(--dsw-alias-brand-primary, var(--dsh-kdbx-accent));
  background: var(--dsw-alias-bg-layer-1, var(--dsh-kdbx-surface));box-shadow:0 0 0 3px var(--dsh-kdbx-accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsh-kdbx-accent) 12%, transparent);
}
.dsh-kdbx-panel .dsh-kdbx-input:disabled { opacity: .55; }
.dsh-kdbx-panel .dsh-kdbx-field { gap: 6px; }
.dsh-kdbx-panel .dsh-kdbx-field-label { font-size: 12px; font-weight: 500; color: var(--dsw-alias-label-secondary); }
.dsh-kdbx-panel .dsh-kdbx-field-hint,
.dsh-kdbx-panel .dsh-kdbx-muted { font-size: 12px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); }
.dsh-kdbx-panel .dsh-kdbx-inline-error {
  padding: 9px 11px; border-radius: 9px; font-size: 12.5px; line-height: 1.55;border:1px solid var(--dsw-alias-state-error-primary);
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 28%, transparent);background:var(--dsw-alias-state-error-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, transparent);
  color: var(--dsw-alias-state-error-primary);
}

/* Cards, banners, empty states, modals */
.dsh-kdbx-panel .dsh-kdbx-file-card,
.dsh-kdbx-panel .dsh-kdbx-advanced,
.dsh-kdbx-panel .dsh-kdbx-totp,
.dsh-kdbx-panel .dsh-kdbx-generator-result,
.dsh-kdbx-panel .dsh-kdbx-settings-section {
  border: 1px solid transparent; border-radius: 12px;
  background: var(--dsw-alias-bg-layer-2, var(--dsh-kdbx-surface-strong));
  box-shadow: none;
}
.dsh-kdbx-panel .dsh-kdbx-warning-block { border-radius: 12px; box-shadow: none; }
.dsh-kdbx-panel .dsh-kdbx-file-card { padding: 10px 12px; }
.dsh-kdbx-panel .dsh-kdbx-file-card[data-prominent="true"] {
  border-color: transparent; background: var(--dsh-kdbx-accent-soft);
}
.dsh-kdbx-panel .dsh-kdbx-file-icon {
  width: 34px; height: 34px; border-radius: 9px;
  background: var(--dsw-alias-bg-layer-1, var(--dsh-kdbx-surface));
  box-shadow: none;
}
.dsh-kdbx-panel .dsh-kdbx-file-choose {
  min-height: 44px; padding: 10px 12px; border-radius: 10px;
  border: 1px dashed var(--dsw-alias-border-l2, var(--dsh-kdbx-border-strong));
  background: transparent;
}
.dsh-kdbx-panel .dsh-kdbx-file-choose:hover:not(:disabled) {
  border-color: var(--dsw-alias-brand-primary, var(--dsh-kdbx-accent));
  background: var(--dsh-kdbx-accent-soft);
}
.dsh-kdbx-panel .dsh-kdbx-file-choose-prominent { min-height: 60px; flex-direction: row; gap: 9px; font-size: 13px; }
.dsh-kdbx-panel .dsh-kdbx-file-choose-prominent svg { width: 19px; height: 19px; }
.dsh-kdbx-panel .dsh-kdbx-banner {
  margin: 10px 20px 0; padding: 8px 12px; border-radius: 10px;
  border: 1px solid var(--dsw-alias-border-l1, var(--dsh-kdbx-border));
  background: var(--dsw-alias-bg-layer-1, var(--dsh-kdbx-surface));
}
.dsh-kdbx-panel .dsh-kdbx-banner-error {border-color:var(--dsw-alias-state-error-primary);
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 25%, transparent);background:var(--dsw-alias-state-error-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, transparent);
}
.dsh-kdbx-panel .dsh-kdbx-empty { gap: 10px; padding: 32px 24px; }
.dsh-kdbx-panel .dsh-kdbx-empty-icon {
  width: 46px; height: 46px; border-radius: 12px;
  background: var(--dsw-alias-bg-layer-2, var(--dsh-kdbx-surface-strong));
  color: var(--dsw-alias-label-secondary);
  box-shadow: none; border: 0;
}
.dsh-kdbx-panel .dsh-kdbx-empty-title { font-size: 15px; font-weight: 600; }
.dsh-kdbx-panel .dsh-kdbx-empty-hint { font-size: 12.5px; max-width: 320px; line-height: 1.6; }
.dsh-kdbx-panel .dsh-kdbx-toast { border-radius: 10px; font-size: 12.5px; }
.dsh-kdbx-panel .dsh-kdbx-modal {
  border-radius: 14px; border: 1px solid var(--dsw-alias-border-l1, var(--dsh-kdbx-border));
  background: var(--dsw-alias-bg-layer-1, var(--dsh-kdbx-surface));
  box-shadow: 0 12px 32px rgba(0, 0, 0, .18);
}
.dsh-kdbx-panel .dsh-kdbx-modal-layer {
  background: rgba(0, 0, 0, .32);
  -webkit-backdrop-filter: blur(2px);
  backdrop-filter: blur(2px); -webkit-backdrop-filter: blur(2px);
}
.dsh-kdbx-panel .dsh-kdbx-modal-header { padding: 16px 20px; border-bottom: 1px solid var(--dsw-alias-border-l1, var(--dsh-kdbx-border)); }
.dsh-kdbx-panel .dsh-kdbx-modal-title { font-size: 16px; font-weight: 650; }
.dsh-kdbx-panel .dsh-kdbx-modal-body { padding: 18px 20px; gap: 14px; }
.dsh-kdbx-panel .dsh-kdbx-modal-footer { padding: 12px 20px; background: transparent; }

/* Two-column shell */
.dsh-kdbx-panel .dsh-kdbx-app {
  flex: 1; min-width: 0; min-height: 0; display: grid;
  grid-template-columns: 220px 300px minmax(0, 1fr); overflow: hidden;
  background: var(--dsw-alias-bg-base);
}
.dsh-kdbx-panel .dsh-kdbx-sidebar {
  display: flex; flex-direction: column; min-width: 0; min-height: 0; overflow: hidden;
  background: var(--dsw-alias-bg-base);
  border-right: 1px solid var(--dsw-alias-border-l3, var(--dsw-alias-border-l2, var(--dsh-kdbx-border)));
}
.dsh-kdbx-panel .dsh-kdbx-main {
  display: flex; flex-direction: column; min-width: 0; min-height: 0; overflow: hidden;
  background: var(--dsw-alias-bg-base);
}

/* Left sidebar: file switcher */
.dsh-kdbx-panel .dsh-kdbx-filebar {
  flex: none; display: flex; flex-direction: column; gap: 8px;
  padding: 12px 10px 10px;
  border-bottom: .5px solid var(--dsw-alias-border-l3, var(--dsw-alias-border-l1, var(--dsh-kdbx-border)));
}
.dsh-kdbx-panel .dsh-kdbx-filebar-top { display: flex; align-items: center; gap: 8px; min-width: 0; }
.dsh-kdbx-panel .dsh-kdbx-filebar-titlewrap {
  min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 1px;
}
.dsh-kdbx-panel .dsh-kdbx-filebar-title {
  font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.dsh-kdbx-panel .dsh-kdbx-filebar-logo {
  width: 28px; height: 28px; flex: none; display: inline-flex; align-items: center; justify-content: center;
  border-radius: 7px; color: var(--dsw-alias-brand-primary, var(--dsh-kdbx-accent));
  background: var(--dsw-alias-bg-layer-2, var(--dsh-kdbx-surface-strong));
}
.dsh-kdbx-panel .dsh-kdbx-filebar .dsh-kdbx-vault-select {
  width: 100%; min-width: 0; height: 36px; padding: 0 10px;
  border: 1px solid var(--dsw-alias-border-l2, var(--dsh-kdbx-border-strong));
  border-radius: 9px; background: var(--dsw-alias-bg-layer-1, var(--dsh-kdbx-surface));
  color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; font-weight: 600;
  line-height: 1.3; cursor: pointer; text-overflow: ellipsis;
  transition: background .15s ease, border-color .15s ease, box-shadow .15s ease;
}
.dsh-kdbx-panel .dsh-kdbx-filebar .dsh-kdbx-vault-select:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
}
.dsh-kdbx-panel .dsh-kdbx-filebar .dsh-kdbx-vault-select:focus {
  outline: none; border-color: var(--dsw-alias-brand-primary, var(--dsh-kdbx-accent));box-shadow:0 0 0 3px var(--dsh-kdbx-accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsh-kdbx-accent) 12%, transparent);
}
.dsh-kdbx-panel .dsh-kdbx-filebar-sub {
  font-size: 11.5px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  direction: ltr; text-align: left;
}
.dsh-kdbx-panel .dsh-kdbx-filebar-actions { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; }
.dsh-kdbx-panel .dsh-kdbx-filebar-actions .dsh-kdbx-btn-small {
  min-height: 26px; padding: 0 6px; border-color: transparent; border-radius: 6px;
  background: transparent; color: var(--dsw-alias-label-secondary); font-size: 11.5px;
}
.dsh-kdbx-panel .dsh-kdbx-filebar-actions .dsh-kdbx-btn-small:hover:not(:disabled) {
  border-color: transparent;
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
  color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-panel .dsh-kdbx-filebar-actions .dsh-kdbx-filebar-discover {
  border: 1px solid var(--dsw-alias-border-l2, var(--dsh-kdbx-border-strong));
  background: var(--dsw-alias-bg-layer-1, var(--dsh-kdbx-surface));
  color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-panel .dsh-kdbx-filebar-actions .dsh-kdbx-filebar-discover:hover:not(:disabled) {
  border-color: var(--dsw-alias-border-l3, var(--dsh-kdbx-border-strong));
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
  color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-panel .dsh-kdbx-filebar .dsh-kdbx-workspace-empty,
.dsh-kdbx-panel .dsh-kdbx-filebar .dsh-kdbx-workspace-restore { align-self: flex-start; }
.dsh-kdbx-panel .dsh-kdbx-workspace-empty { font-size: 12px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); }
.dsh-kdbx-panel .dsh-kdbx-workspace-restore {
  padding: 0; border: 0; background: transparent; color: var(--dsw-alias-brand-primary, var(--dsh-kdbx-accent));
  font: inherit; font-size: 12px; cursor: pointer;
}
.dsh-kdbx-panel .dsh-kdbx-workspace-restore:hover { text-decoration: underline; }

/* Sidebar: locked file list */
.dsh-kdbx-panel .dsh-kdbx-filelist {
  flex: 1; min-height: 0; overflow: auto; padding: 8px 6px 12px;
  display: flex; flex-direction: column; gap: 1px;
}

.dsh-kdbx-panel .dsh-kdbx-filelist-head {
  display: flex; align-items: center; gap: 6px; padding: 4px 8px 8px;
  font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-secondary);
}
.dsh-kdbx-panel .dsh-kdbx-filelist-head svg { color: var(--dsw-alias-label-tertiary); }
.dsh-kdbx-panel .dsh-kdbx-filelist-empty {
  display: flex; flex-direction: column; align-items: flex-start; gap: 8px;
  padding: 8px; font-size: 12px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
}
.dsh-kdbx-panel .dsh-kdbx-file-rowwrap { display: flex; align-items: center; gap: 2px; border-radius: 6px; }
.dsh-kdbx-panel .dsh-kdbx-file-rowwrap:hover {
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
}
.dsh-kdbx-panel .dsh-kdbx-file-rowwrap[data-current="true"] { background: var(--dsh-kdbx-accent-soft); }
.dsh-kdbx-panel .dsh-kdbx-file-row {
  flex: 1; min-width: 0; height: 32px; display: flex; align-items: center; gap: 6px;
  padding: 0 6px; border: 0; background: transparent;
  color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px;
  text-align: left; cursor: pointer;
}
.dsh-kdbx-panel .dsh-kdbx-file-row svg { flex: none; color: var(--dsw-alias-label-tertiary); }
.dsh-kdbx-panel .dsh-kdbx-file-rowwrap[data-current="true"] .dsh-kdbx-file-row svg { color: var(--dsh-kdbx-accent); }
.dsh-kdbx-panel .dsh-kdbx-file-row-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-kdbx-panel .dsh-kdbx-file-row-menu {
  width: 24px; height: 30px; flex: none; display: inline-flex; align-items: center; justify-content: center;
  padding: 0; border: 0; border-radius: 5px; background: transparent;
  color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); cursor: pointer;
}
.dsh-kdbx-panel .dsh-kdbx-file-row-menu:hover,
.dsh-kdbx-panel .dsh-kdbx-file-row-menu[aria-expanded="true"] {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
}

/* Sidebar: entry list */
.dsh-kdbx-panel .dsh-kdbx-sidebar .dsh-kdbx-listpane {
  flex: 1; min-height: 0; border-right: 0; background: transparent;
}
.dsh-kdbx-panel .dsh-kdbx-sidebar .dsh-kdbx-list-head { padding: 10px 6px 8px; gap: 6px; }
.dsh-kdbx-panel .dsh-kdbx-sidebar .dsh-kdbx-list-scroll { padding: 4px 6px 12px; }
.dsh-kdbx-panel .dsh-kdbx-mobile-groups {
  display: block;
  min-height: 32px; padding: 5px 8px;
  border: .5px solid var(--dsw-alias-border-l4, var(--dsw-alias-border-l3, var(--dsh-kdbx-border-strong)));
  border-radius: 6px; background: transparent;
  font-size: 12.5px;
}
.dsh-kdbx-panel .dsh-kdbx-mobile-groups:hover { border-color: var(--dsw-alias-border-l3, var(--dsh-kdbx-border-strong)); }
.dsh-kdbx-panel .dsh-kdbx-search {
  min-height: 32px; padding: 5px 8px 5px 28px; border-radius: 6px;
  border: .5px solid var(--dsw-alias-border-l4, var(--dsw-alias-border-l3, var(--dsh-kdbx-border-strong)));
  background: transparent; font-size: 12.5px;
}
.dsh-kdbx-panel .dsh-kdbx-search:hover { border-color: var(--dsw-alias-border-l3, var(--dsh-kdbx-border-strong)); }
.dsh-kdbx-panel .dsh-kdbx-search:focus {
  border-color: var(--dsw-alias-brand-primary, var(--dsh-kdbx-accent));
  background: transparent; box-shadow: none;
}
.dsh-kdbx-panel .dsh-kdbx-list-meta { min-height: 26px; }
.dsh-kdbx-panel .dsh-kdbx-sidebar .dsh-kdbx-list-actions .dsh-kdbx-btn {
  min-height: 26px; padding: 0 6px; border-color: transparent; border-radius: 6px;
  background: transparent; color: var(--dsw-alias-label-secondary); font-size: 11.5px;
}
.dsh-kdbx-panel .dsh-kdbx-sidebar .dsh-kdbx-list-actions .dsh-kdbx-btn:hover:not(:disabled) {
  border-color: transparent;
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
  color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-panel .dsh-kdbx-entry-row {
  width: 100%; display: flex; align-items: center; gap: 8px;
  padding: 6px; margin: 0;
  border: 1px solid transparent; border-radius: 8px; background: transparent;
  color: var(--dsw-alias-label-primary); text-align: left; cursor: pointer;
  transition: background .14s ease, border-color .14s ease;
}
.dsh-kdbx-panel .dsh-kdbx-entry-row:hover {
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
}
.dsh-kdbx-panel .dsh-kdbx-entry-row[data-selected="true"] {
  border-color: transparent;
  background: var(--dsh-kdbx-accent-soft); box-shadow: none;
}
.dsh-kdbx-panel .dsh-kdbx-entry-avatar {
  width: 30px; height: 30px; flex: none; border-radius: 7px;
  display: flex; align-items: center; justify-content: center;
  background: var(--dsw-alias-bg-layer-2, var(--dsh-kdbx-surface-strong));
  border: 0;
  color: var(--dsw-alias-label-secondary); font-size: 12.5px; font-weight: 600;
}
.dsh-kdbx-panel .dsh-kdbx-entry-row[data-selected="true"] .dsh-kdbx-entry-avatar {background:var(--dsh-kdbx-accent);
  background: color-mix(in srgb, var(--dsh-kdbx-accent) 14%, transparent);
  border-color: transparent; color: var(--dsh-kdbx-accent);
}
.dsh-kdbx-panel .dsh-kdbx-entry-main { gap: 2px; }
.dsh-kdbx-panel .dsh-kdbx-entry-title { font-size: 13px; font-weight: 500; }
.dsh-kdbx-panel .dsh-kdbx-entry-sub { font-size: 11.5px; }

/* Right pane */
.dsh-kdbx-panel .dsh-kdbx-mainbar {
  flex: none; display: flex; align-items: center; justify-content: space-between; gap: 14px;
  padding: 12px 40px; border-bottom: .5px solid var(--dsw-alias-border-l3, var(--dsw-alias-border-l1, var(--dsh-kdbx-border)));
  background: var(--dsw-alias-bg-base); flex-wrap: wrap;
}
.dsh-kdbx-panel .dsh-kdbx-mainbar-info { min-width: 0; flex: 1 1 180px; display: flex; flex-direction: column; gap: 1px; }
.dsh-kdbx-panel .dsh-kdbx-mainbar-title {
  display: flex; align-items: center; gap: 7px; min-width: 0;
  font-size: 14px; font-weight: 650; letter-spacing: -.005em;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.dsh-kdbx-panel .dsh-kdbx-mainbar-title > span:first-child { overflow: hidden; text-overflow: ellipsis; }
.dsh-kdbx-panel .dsh-kdbx-mainbar-path {
  font-size: 11.5px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; direction: ltr; text-align: left;
}
.dsh-kdbx-panel .dsh-kdbx-mainbar-actions {
  display: flex; align-items: center; gap: 10px; flex-wrap: wrap; justify-content: flex-end;
}
.dsh-kdbx-panel .dsh-kdbx-mainbar-tools { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; }
.dsh-kdbx-panel .dsh-kdbx-mainbar-entry-actions {
  display: flex; align-items: center; gap: 6px; padding-left: 10px;
  border-left: 1px solid var(--dsw-alias-border-l1, var(--dsh-kdbx-border));
}
.dsh-kdbx-panel .dsh-kdbx-mainbar-actions .dsh-kdbx-btn {
  min-height: 32px; padding: 0 10px; border-radius: 8px; font-size: 12px;
}
.dsh-kdbx-panel .dsh-kdbx-mainbar-actions .dsh-kdbx-btn-small {
  min-height: 32px; padding: 0 11px; border-radius: 8px; font-size: 12px;
}
.dsh-kdbx-panel .dsh-kdbx-mainbar-tools .dsh-kdbx-btn:not(.dsh-kdbx-btn-primary):not(.dsh-kdbx-btn-accent) {
  border-color: transparent; background: transparent; color: var(--dsw-alias-label-secondary);
}
.dsh-kdbx-panel .dsh-kdbx-mainbar-tools .dsh-kdbx-btn:not(.dsh-kdbx-btn-primary):not(.dsh-kdbx-btn-accent):hover:not(:disabled) {
  border-color: transparent;
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
  color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-panel .dsh-kdbx-mainbar-actions .dsh-kdbx-mainbar-add {border-color:var(--dsh-kdbx-accent);
  border-color: color-mix(in srgb, var(--dsh-kdbx-accent) 45%, transparent);
  background: var(--dsh-kdbx-accent-soft); color: var(--dsh-kdbx-accent); font-weight: 600;
}
.dsh-kdbx-panel .dsh-kdbx-mainbar-actions .dsh-kdbx-mainbar-add:hover:not(:disabled) {
  border-color: var(--dsh-kdbx-accent);
  background: var(--dsh-kdbx-accent-soft-hover); color: var(--dsh-kdbx-accent);
}
.dsh-kdbx-panel .dsh-kdbx-mainbar-entry-actions .dsh-kdbx-btn-danger {border-color:var(--dsw-alias-state-error-primary);
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 40%, transparent);
  background: transparent; color: var(--dsw-alias-state-error-primary);
}
.dsh-kdbx-panel .dsh-kdbx-mainbar-entry-actions .dsh-kdbx-btn-danger:hover:not(:disabled) {
  border-color: var(--dsw-alias-state-error-primary);background:var(--dsw-alias-state-error-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent);
  color: var(--dsw-alias-state-error-primary);
}
.dsh-kdbx-panel .dsh-kdbx-main > .dsh-kdbx-banner { margin: 10px 40px 0; }

/* Right pane: detail & editor */
.dsh-kdbx-panel .dsh-kdbx-main .dsh-kdbx-detail { flex: 1; min-height: 0; background: transparent; }
.dsh-kdbx-panel .dsh-kdbx-detail-top {
  padding: 20px 40px 12px; border-bottom: .5px solid var(--dsw-alias-border-l1, var(--dsh-kdbx-border));
  background: transparent;
}
.dsh-kdbx-panel .dsh-kdbx-detail-title { font-size: 18px; font-weight: 650; letter-spacing: -.01em; }
.dsh-kdbx-panel .dsh-kdbx-detail-scroll { padding: 20px 40px 32px; gap: 14px; }
.dsh-kdbx-panel .dsh-kdbx-detail-footer {
  padding: 12px 40px; border-top: .5px solid var(--dsw-alias-border-l1, var(--dsh-kdbx-border));
  background: transparent;
}
.dsh-kdbx-panel .dsh-kdbx-detail-footer-left { gap: 8px; }
.dsh-kdbx-panel .dsh-kdbx-section { gap: 10px; padding-top: 16px; }
.dsh-kdbx-panel .dsh-kdbx-section-title {
  font-size: 12px; font-weight: 600; letter-spacing: 0; text-transform: none;
  color: var(--dsw-alias-label-secondary);
}
.dsh-kdbx-panel .dsh-kdbx-advanced { padding: 12px 14px; gap: 12px; }
.dsh-kdbx-panel .dsh-kdbx-totp { padding: 14px 16px; gap: 10px; }
.dsh-kdbx-panel .dsh-kdbx-settings-section { padding: 16px; gap: 12px; }
.dsh-kdbx-panel .dsh-kdbx-kv > div { padding: 8px 0; }

/* Unlock panel */
.dsh-kdbx-panel .dsh-kdbx-main .dsh-kdbx-unlock {
  flex: 1; min-height: 0; overflow-y: auto; padding: 24px 40px 40px;
  align-items: flex-start; justify-content: flex-start; background: transparent;
}
.dsh-kdbx-panel .dsh-kdbx-unlock-inner {
  width: 100%; max-width: 560px; margin: 0;
  padding: 0; display: flex; flex-direction: column; gap: 16px;
  border: 0; border-radius: 0; background: transparent;
  box-shadow: none;
}
.dsh-kdbx-panel .dsh-kdbx-unlock-head { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.dsh-kdbx-panel .dsh-kdbx-unlock-head strong {
  font-size: 20px; font-weight: 650; letter-spacing: -.01em; line-height: 1.3;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.dsh-kdbx-panel .dsh-kdbx-unlock-head span {
  font-size: 12.5px; color: var(--dsw-alias-label-secondary, var(--dsw-alias-label-tertiary));
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap; direction: ltr; text-align: left;
}
.dsh-kdbx-panel .dsh-kdbx-tabs {
  display: flex; align-self: stretch; width: 100%; gap: 2px; padding: 3px;
  border: 0; border-radius: 10px;
  background: var(--dsw-alias-bg-layer-2, var(--dsh-kdbx-surface-strong));
}
.dsh-kdbx-panel .dsh-kdbx-tab {
  flex: 1; border: 0; border-radius: 8px; padding: 7px 12px; background: transparent;
  color: var(--dsw-alias-label-secondary); font-size: 13px; font-weight: 500;
}
.dsh-kdbx-panel .dsh-kdbx-tab:hover { color: var(--dsw-alias-label-primary); }
.dsh-kdbx-panel .dsh-kdbx-tab-active {
  background: var(--dsw-alias-bg-layer-1, #fff); color: var(--dsw-alias-label-primary);
  font-weight: 600; box-shadow: 0 1px 2px rgba(0, 0, 0, .08);
}
.dsh-kdbx-panel .dsh-kdbx-unlock-form { gap: 12px; }
.dsh-kdbx-panel .dsh-kdbx-unlock-form > .dsh-kdbx-btn-primary {
  min-height: 40px; border-radius: 9px; font-size: 13.5px; font-weight: 600;
}
.dsh-kdbx-panel .dsh-kdbx-unlock-form > .dsh-kdbx-unlock-submit {
  width: 100%; min-height: 40px; margin-top: 4px; gap: 7px;
  border: 0; border-radius: 12px;
  background: var(--dsw-alias-button-primary-fill, var(--dsh-kdbx-accent));
  color: var(--dsw-alias-label-primary-foreground, #fff);
  font-size: 13.5px; font-weight: 500; letter-spacing: 0;
  box-shadow: none; transform: none;
  transition: background .15s ease, color .15s ease;
}
.dsh-kdbx-panel .dsh-kdbx-unlock-form > .dsh-kdbx-unlock-submit svg { opacity: 1; }
.dsh-kdbx-panel .dsh-kdbx-unlock-form > .dsh-kdbx-unlock-submit:hover:not(:disabled) {
  border-color: transparent;
  background: var(--dsw-alias-button-primary-hover, var(--dsh-kdbx-accent));
  color: var(--dsw-alias-label-primary-foreground, #fff);
  filter: none; transform: none; box-shadow: none;
}
.dsh-kdbx-panel .dsh-kdbx-unlock-form > .dsh-kdbx-unlock-submit:active:not(:disabled) {
  background: var(--dsw-alias-button-primary-hover, var(--dsh-kdbx-accent));
  filter: brightness(.96);
  transform: none; box-shadow: none;
}
.dsh-kdbx-panel .dsh-kdbx-unlock-form > .dsh-kdbx-unlock-submit:disabled {
  box-shadow: none; filter: none; transform: none; opacity: .55;
}
.dsh-kdbx-panel .dsh-kdbx-unlock-note { padding-top: 12px; font-size: 12px; }
.dsh-kdbx-panel .dsh-kdbx-unlock-inner .dsh-kdbx-file-card {
  background: var(--dsw-alias-bg-layer-2, var(--dsh-kdbx-surface-strong));
  border-color: transparent;
}
.dsh-kdbx-panel .dsh-kdbx-unlock-inner .dsh-kdbx-file-icon {
  background: var(--dsw-alias-bg-layer-1, #fff);
}
.dsh-kdbx-panel .dsh-kdbx-mainbar-actions .dsh-kdbx-btn:disabled { opacity: .45; }

@media (max-width: 1100px) {
  .dsh-kdbx-panel .dsh-kdbx-app { grid-template-columns: 200px 260px minmax(0, 1fr); }
}
@media (max-width: 1150px) {
  .dsh-kdbx-panel .dsh-kdbx-app { display: flex; flex-direction: column; }
  .dsh-kdbx-panel .dsh-kdbx-sidebar { border-right: 0; }
  .dsh-kdbx-panel .dsh-kdbx-app:not(.dsh-kdbx-locked) .dsh-kdbx-main { display: none; }
  .dsh-kdbx-panel .dsh-kdbx-app:not(.dsh-kdbx-locked) .dsh-kdbx-filesidebar { display: none; }
  .dsh-kdbx-panel .dsh-kdbx-app.dsh-kdbx-has-detail .dsh-kdbx-main,
  .dsh-kdbx-panel .dsh-kdbx-app.dsh-kdbx-show-group-detail .dsh-kdbx-main { display: flex; flex: 1; }
  .dsh-kdbx-panel .dsh-kdbx-app.dsh-kdbx-has-detail .dsh-kdbx-sidebar,
  .dsh-kdbx-panel .dsh-kdbx-app.dsh-kdbx-show-group-detail .dsh-kdbx-sidebar { display: none; }
  .dsh-kdbx-panel .dsh-kdbx-app.dsh-kdbx-locked .dsh-kdbx-entrysidebar { display: none; }
  .dsh-kdbx-panel .dsh-kdbx-app.dsh-kdbx-locked .dsh-kdbx-filesidebar {
    flex: none; max-height: 42%;
    border-bottom: 1px solid var(--dsw-alias-border-l1, var(--dsh-kdbx-border));
  }
  .dsh-kdbx-panel .dsh-kdbx-mainbar { padding: 10px 16px; gap: 8px; }
  .dsh-kdbx-panel .dsh-kdbx-mainbar-actions { width: 100%; justify-content: flex-start; gap: 8px; }
  .dsh-kdbx-panel .dsh-kdbx-mainbar-entry-actions { padding-left: 0; border-left: 0; }
  .dsh-kdbx-panel .dsh-kdbx-mainbar-actions .dsh-kdbx-btn { min-height: 36px; }
  .dsh-kdbx-panel .dsh-kdbx-main .dsh-kdbx-unlock { padding: 18px 16px 28px; }
  .dsh-kdbx-panel .dsh-kdbx-unlock-inner { padding: 0; }
  .dsh-kdbx-panel .dsh-kdbx-detail-top { padding: 14px 16px 10px; }
  .dsh-kdbx-panel .dsh-kdbx-detail-scroll { padding: 14px 16px 22px; }
  .dsh-kdbx-panel .dsh-kdbx-detail-footer { padding: 10px 16px; }
  .dsh-kdbx-panel .dsh-kdbx-main > .dsh-kdbx-banner { margin: 10px 16px 0; }
}
@media (max-width: 600px) {
  .dsh-kdbx-panel input, .dsh-kdbx-panel select, .dsh-kdbx-panel textarea,
  .dsh-kdbx-panel .dsh-kdbx-input, .dsh-kdbx-panel .dsh-kdbx-vault-select,
  .dsh-kdbx-panel .dsh-kdbx-search { font-size: 16px; }
  .dsh-kdbx-panel .dsh-kdbx-filebar .dsh-kdbx-vault-select { height: 38px; font-size: 16px; }
  .dsh-kdbx-panel .dsh-kdbx-btn { min-height: 36px; }
  .dsh-kdbx-panel .dsh-kdbx-btn-small { min-height: 32px; }
  .dsh-kdbx-panel .dsh-kdbx-icon-btn { width: 36px; height: 36px; }
  .dsh-kdbx-panel .dsh-kdbx-input { min-height: 40px; }
}

/* dsh-files style global header */
.dsh-kdbx-panel .dsh-kdbx-globalbar {
  flex: none; height: 52px; box-sizing: border-box;
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 0 16px;
  border-bottom: .5px solid var(--dsw-alias-border-l3, var(--dsw-alias-border-l2, var(--dsh-kdbx-border)));
  background: var(--dsw-alias-bg-base);
}
.dsh-kdbx-panel .dsh-kdbx-global-heading {
  display: flex; align-items: center; gap: 8px; min-width: 0;
}
.dsh-kdbx-panel .dsh-kdbx-global-icon {
  width: 28px; height: 28px; flex: none; display: inline-flex; align-items: center; justify-content: center;
  color: var(--dsw-alias-brand-primary, var(--dsh-kdbx-accent));
}
.dsh-kdbx-panel .dsh-kdbx-global-title {
  display: flex; align-items: center; height: 36px;
  font-size: 16px; font-weight: 500; line-height: 24px;
  color: var(--dsw-alias-label-primary); white-space: nowrap;
}
.dsh-kdbx-panel .dsh-kdbx-global-actions {
  display: flex; align-items: center; gap: 4px; flex-wrap: wrap; justify-content: flex-end;
}
.dsh-kdbx-panel .dsh-kdbx-global-actions .dsh-kdbx-btn-small {
  min-height: 28px; padding: 0 8px; border: 0; border-radius: 6px;
  background: transparent; color: var(--dsw-alias-label-secondary); font-size: 12px;
}
.dsh-kdbx-panel .dsh-kdbx-global-actions .dsh-kdbx-btn-small:hover:not(:disabled) {
  border-color: transparent;
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
  color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-panel .dsh-kdbx-global-actions .dsh-kdbx-global-newvault {
  color: var(--dsw-alias-brand-primary, var(--dsh-kdbx-accent)); font-weight: 500;
}
.dsh-kdbx-panel .dsh-kdbx-global-actions .dsh-kdbx-global-newvault:hover:not(:disabled) {
  background: var(--dsh-kdbx-accent-soft);
  color: var(--dsw-alias-brand-primary, var(--dsh-kdbx-accent));
}
.dsh-kdbx-panel .dsh-kdbx-sidebar-head {
  flex: none; display: flex; flex-direction: column; gap: 2px;
  padding: 12px 10px 8px;
}
.dsh-kdbx-panel .dsh-kdbx-sidebar-head-title {
  font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.dsh-kdbx-panel .dsh-kdbx-sidebar-head-path {
  font-size: 11.5px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; direction: ltr; text-align: left;
}
@media (max-width: 1150px) {
  .dsh-kdbx-panel .dsh-kdbx-globalbar {
    height: auto; min-height: 52px; padding: 6px 12px; flex-wrap: wrap;
  }
  .dsh-kdbx-panel .dsh-kdbx-global-actions .dsh-kdbx-btn-small { min-height: 32px; }
}

/* Mobile layout */
@media (max-width: 1150px) {
  .dsh-kdbx-panel .dsh-kdbx-globalbar {
    height: auto; min-height: 52px; padding: 8px 12px; gap: 4px 8px; flex-wrap: wrap;
  }
  .dsh-kdbx-panel .dsh-kdbx-global-actions {
    flex: 1 1 100%; justify-content: flex-start; flex-wrap: wrap;
    overflow: visible; gap: 4px 6px; padding-bottom: 0;
  }
  .dsh-kdbx-panel .dsh-kdbx-global-actions .dsh-kdbx-btn-small {
    flex: none; min-height: 34px; white-space: nowrap;
  }
  .dsh-kdbx-panel .dsh-kdbx-app { display: flex; flex-direction: column; min-height: 0; }
  .dsh-kdbx-panel .dsh-kdbx-sidebar { border-right: 0; }
  .dsh-kdbx-panel .dsh-kdbx-app:not(.dsh-kdbx-locked) .dsh-kdbx-main { display: none; }
  .dsh-kdbx-panel .dsh-kdbx-app.dsh-kdbx-has-detail .dsh-kdbx-main,
  .dsh-kdbx-panel .dsh-kdbx-app.dsh-kdbx-show-group-detail .dsh-kdbx-main { display: flex; flex: 1; min-height: 0; }
  .dsh-kdbx-panel .dsh-kdbx-app.dsh-kdbx-has-detail .dsh-kdbx-sidebar,
  .dsh-kdbx-panel .dsh-kdbx-app.dsh-kdbx-show-group-detail .dsh-kdbx-sidebar { display: none; }
  /* Files stay available as a horizontal strip; entries switch to detail. */

  .dsh-kdbx-panel .dsh-kdbx-app:not(.dsh-kdbx-locked) .dsh-kdbx-filesidebar {
    display: flex; flex: none; max-height: none;
    border-bottom: .5px solid var(--dsw-alias-border-l1, var(--dsh-kdbx-border));
  }
  .dsh-kdbx-panel .dsh-kdbx-app.dsh-kdbx-locked .dsh-kdbx-entrysidebar { display: none; }
  .dsh-kdbx-panel .dsh-kdbx-app.dsh-kdbx-locked .dsh-kdbx-filesidebar {
    display: flex; flex: none; max-height: none;
    border-bottom: .5px solid var(--dsw-alias-border-l1, var(--dsh-kdbx-border));
  }
  .dsh-kdbx-panel .dsh-kdbx-filesidebar .dsh-kdbx-sidebar-head {
    padding: 10px 12px 4px;
  }
  .dsh-kdbx-panel .dsh-kdbx-filesidebar .dsh-kdbx-sidebar-head-path { display: none; }
  .dsh-kdbx-panel .dsh-kdbx-filesidebar .dsh-kdbx-filelist {
    flex: none; flex-direction: row; flex-wrap: nowrap; gap: 6px;
    max-height: none; overflow-x: auto; overflow-y: hidden;
    padding: 6px 12px 10px; scrollbar-width: none;
  }
  .dsh-kdbx-panel .dsh-kdbx-filesidebar .dsh-kdbx-filelist::-webkit-scrollbar { display: none; }
  .dsh-kdbx-panel .dsh-kdbx-filesidebar .dsh-kdbx-file-rowwrap {
    flex: none; max-width: 200px;
    background: var(--dsw-alias-bg-layer-2, var(--dsh-kdbx-surface-strong));
  }
  .dsh-kdbx-panel .dsh-kdbx-filesidebar .dsh-kdbx-file-rowwrap[data-current="true"] {
    background: var(--dsh-kdbx-accent-soft);
  }
  .dsh-kdbx-panel .dsh-kdbx-filesidebar .dsh-kdbx-file-row { height: 36px; padding: 0 10px; font-size: 13.5px; }
  .dsh-kdbx-panel .dsh-kdbx-file-row-menu { width: 32px; height: 36px; }
  .dsh-kdbx-panel .dsh-kdbx-filesidebar .dsh-kdbx-filelist-empty {
    flex-direction: row; align-items: center; padding: 4px 0; white-space: nowrap;
  }

  /* Entries column fills the remaining height. */
  .dsh-kdbx-panel .dsh-kdbx-entrysidebar { flex: 1; min-height: 0; }
  .dsh-kdbx-panel .dsh-kdbx-sidebar .dsh-kdbx-list-head { padding: 10px 12px 8px; gap: 8px; }
  .dsh-kdbx-panel .dsh-kdbx-mobile-groups,
  .dsh-kdbx-panel .dsh-kdbx-search { min-height: 38px; }
  .dsh-kdbx-panel .dsh-kdbx-mobile-back {
    display: inline-flex; align-self: flex-start; min-height: 36px; margin-bottom: 2px;
  }
  .dsh-kdbx-panel .dsh-kdbx-entry-row {
    padding: 9px 8px; min-height: 48px;
  }
  .dsh-kdbx-panel .dsh-kdbx-entry-avatar { width: 32px; height: 32px; }
  .dsh-kdbx-panel .dsh-kdbx-entry-title { font-size: 13.5px; }
  .dsh-kdbx-panel .dsh-kdbx-entry-sub { font-size: 12px; }

  /* Main area becomes the full-screen content when an entry is open. */
  .dsh-kdbx-panel .dsh-kdbx-main { flex: 1; min-height: 0; }
  .dsh-kdbx-panel .dsh-kdbx-mainbar { padding: 10px 12px; gap: 8px; }
  .dsh-kdbx-panel .dsh-kdbx-mainbar-title { font-size: 14px; }
  .dsh-kdbx-panel .dsh-kdbx-mainbar-actions { width: 100%; justify-content: flex-start; gap: 6px; }
  .dsh-kdbx-panel .dsh-kdbx-mainbar-entry-actions { padding-left: 0; border-left: 0; }
  .dsh-kdbx-panel .dsh-kdbx-mainbar-actions .dsh-kdbx-btn { min-height: 36px; }
  .dsh-kdbx-panel .dsh-kdbx-main .dsh-kdbx-unlock { padding: 16px 12px 28px; }
  .dsh-kdbx-panel .dsh-kdbx-unlock-inner { max-width: 560px; padding: 0; }
  .dsh-kdbx-panel .dsh-kdbx-unlock-head strong { font-size: 19px; }
  .dsh-kdbx-panel .dsh-kdbx-detail-top { padding: 14px 14px 10px; }
  .dsh-kdbx-panel .dsh-kdbx-detail-scroll { padding: 14px 14px 24px; }
  .dsh-kdbx-panel .dsh-kdbx-detail-footer { padding: 10px 14px; }
  .dsh-kdbx-panel .dsh-kdbx-main > .dsh-kdbx-banner { margin: 10px 12px 0; }
  .dsh-kdbx-panel .dsh-kdbx-btn,
  .dsh-kdbx-panel .dsh-kdbx-file-row,
  .dsh-kdbx-panel .dsh-kdbx-entry-row { touch-action: manipulation; }
}

@media (max-width: 600px) {
  .dsh-kdbx-panel input, .dsh-kdbx-panel select, .dsh-kdbx-panel textarea,
  .dsh-kdbx-panel .dsh-kdbx-input, .dsh-kdbx-panel .dsh-kdbx-vault-select,
  .dsh-kdbx-panel .dsh-kdbx-search { font-size: 16px; }
  .dsh-kdbx-panel .dsh-kdbx-btn { min-height: 36px; }
  .dsh-kdbx-panel .dsh-kdbx-btn-small { min-height: 34px; }
  .dsh-kdbx-panel .dsh-kdbx-icon-btn { width: 36px; height: 36px; }
  .dsh-kdbx-panel .dsh-kdbx-input,
  .dsh-kdbx-panel .dsh-kdbx-mobile-groups,
  .dsh-kdbx-panel .dsh-kdbx-search { min-height: 40px; }
  .dsh-kdbx-panel .dsh-kdbx-global-actions .dsh-kdbx-btn-small { min-height: 36px; }
  .dsh-kdbx-panel .dsh-kdbx-mainbar-actions .dsh-kdbx-btn { min-height: 38px; }
  .dsh-kdbx-panel .dsh-kdbx-main .dsh-kdbx-unlock { padding: 14px 12px 24px; }
  .dsh-kdbx-panel .dsh-kdbx-unlock-form > .dsh-kdbx-btn-primary { min-height: 44px; }
  .dsh-kdbx-panel .dsh-kdbx-filesidebar .dsh-kdbx-file-row { height: 38px; }
  .dsh-kdbx-panel .dsh-kdbx-filesidebar .dsh-kdbx-file-row-menu { height: 38px; width: 34px; }
  .dsh-kdbx-panel .dsh-kdbx-entry-row { padding: 10px 8px; }
  .dsh-kdbx-panel .dsh-kdbx-list-actions .dsh-kdbx-btn { min-height: 34px; }
  .dsh-kdbx-panel .dsh-kdbx-detail-footer .dsh-kdbx-btn { min-height: 38px; }
}

/* File/dropdown context menu */
.dsh-kdbx-panel .dsh-kdbx-menu-layer {
  position: fixed; top:0;right:0;bottom:0;left:0;inset: 0; z-index: 1100;
}
.dsh-kdbx-panel .dsh-kdbx-menu {
  position: fixed; z-index: 1; min-width: 184px; max-width: calc(100vw - 16px);
  display: flex; flex-direction: column; gap: 2px; padding: 5px; box-sizing: border-box;
  border: 1px solid var(--dsw-alias-border-l1, var(--dsh-kdbx-border));
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1, #fff);
  box-shadow: 0 10px 28px rgba(0, 0, 0, .16), 0 2px 6px rgba(0, 0, 0, .08);
  color: var(--dsw-alias-label-primary);
  animation: dsh-kdbx-menu-in .12s ease-out;
}
@keyframes dsh-kdbx-menu-in {
  from { opacity: 0; transform: translateY(-3px); }
  to { opacity: 1; transform: translateY(0); }
}
.dsh-kdbx-panel .dsh-kdbx-menu-item {
  -webkit-appearance: none;
  appearance: none; width: 100%; display: flex; align-items: center; gap: 8px;
  padding: 8px 10px; border: 0; border-radius: 7px; background: transparent;
  color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; line-height: 18px;
  text-align: left; white-space: nowrap; cursor: pointer;
  transition: background .12s ease, color .12s ease;
}
.dsh-kdbx-panel .dsh-kdbx-menu-item svg { flex: none; opacity: .78; }
.dsh-kdbx-panel .dsh-kdbx-menu-item:hover,
.dsh-kdbx-panel .dsh-kdbx-menu-item:focus {
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
  outline: none;
}
.dsh-kdbx-panel .dsh-kdbx-menu-item[data-danger="true"] {
  color: var(--dsw-alias-state-error-primary);
}
.dsh-kdbx-panel .dsh-kdbx-menu-item[data-danger="true"]:hover,
.dsh-kdbx-panel .dsh-kdbx-menu-item[data-danger="true"]:focus {background:var(--dsw-alias-interactive-bg-hover-danger, var(--dsw-alias-state-error-primary));
  background: var(--dsw-alias-interactive-bg-hover-danger, color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent));
}

/* KDBX is a standalone mobile page: hide the DSH drawer sidebar opener and
   reclaim the reserved top band while this panel is mounted. */
body:has(.dsh-kdbx-shell) [data-sidebar-drawer="true"] [data-sidebar-opener] {
  display: none !important;
}
body:has(.dsh-kdbx-shell) [data-sidebar-drawer="true"] [data-global-panel] {
  padding-top: 0 !important;
}

/* Fluid phone/tablet refinements */
.dsh-kdbx-panel {
  padding-left: env(safe-area-inset-left, 0px);
  padding-right: env(safe-area-inset-right, 0px);
  padding-bottom: env(safe-area-inset-bottom, 0px);
}
.dsh-kdbx-panel .dsh-kdbx-shell,
.dsh-kdbx-panel .dsh-kdbx-app,
.dsh-kdbx-panel .dsh-kdbx-sidebar,
.dsh-kdbx-panel .dsh-kdbx-main,
.dsh-kdbx-panel .dsh-kdbx-detail,
.dsh-kdbx-panel .dsh-kdbx-detail-scroll,
.dsh-kdbx-panel .dsh-kdbx-modal-body { min-width: 0; }
.dsh-kdbx-panel .dsh-kdbx-shell { max-width: 100%; overflow-x: hidden; }
.dsh-kdbx-panel .dsh-kdbx-detail-scroll,
.dsh-kdbx-panel .dsh-kdbx-modal-body { overflow-wrap: anywhere; }
.dsh-kdbx-panel .dsh-kdbx-attachment-row,
.dsh-kdbx-panel .dsh-kdbx-history-row { flex-wrap: wrap; }
.dsh-kdbx-panel .dsh-kdbx-input,
.dsh-kdbx-panel .dsh-kdbx-search,
.dsh-kdbx-panel .dsh-kdbx-detail-scroll > * { min-width: 0; }

@media (max-width: 1150px) {
  .dsh-kdbx-panel .dsh-kdbx-globalbar { padding-top: calc(8px + env(safe-area-inset-top, 0px)); }
  .dsh-kdbx-panel .dsh-kdbx-filelist { -webkit-overflow-scrolling: touch; }
  .dsh-kdbx-panel .dsh-kdbx-list-scroll { -webkit-overflow-scrolling: touch; overscroll-behavior: contain; }
}
@media (max-width: 680px) {
  .dsh-kdbx-panel .dsh-kdbx-modal-layer { padding: 0; align-items: stretch; }
  .dsh-kdbx-panel .dsh-kdbx-modal,
  .dsh-kdbx-panel .dsh-kdbx-modal-wide {
    width: 100%; max-width: 100%; height: 100vh; height: 100vh; max-height: 100vh;
    border: 0; border-radius: 0;
  }
  .dsh-kdbx-panel .dsh-kdbx-modal-header {
    padding: calc(14px + env(safe-area-inset-top, 0px)) 16px 14px;
  }
  .dsh-kdbx-panel .dsh-kdbx-modal-body { flex: 1; min-height: 0; overflow-y: auto; padding: 16px; }
  .dsh-kdbx-panel .dsh-kdbx-modal-footer {
    padding: 12px 16px calc(12px + env(safe-area-inset-bottom, 0px));
  }
}
@media (max-width: 600px) {
  .dsh-kdbx-panel .dsh-kdbx-custom-field {
    display: flex; flex-wrap: wrap; align-items: center; gap: 8px;
  }
  .dsh-kdbx-panel .dsh-kdbx-custom-field > .dsh-kdbx-custom-name { flex: 1 1 100%; }
  .dsh-kdbx-panel .dsh-kdbx-custom-field > .dsh-kdbx-input:not(.dsh-kdbx-custom-name) {
    flex: 1 1 140px; min-width: 0;
  }
  .dsh-kdbx-panel .dsh-kdbx-custom-field > .dsh-kdbx-custom-protected { flex: 0 0 auto; }
  .dsh-kdbx-panel .dsh-kdbx-kv > div { grid-template-columns: minmax(0, 1fr); gap: 2px; padding: 8px 0; }
  .dsh-kdbx-panel .dsh-kdbx-detail-title { font-size: 16px; white-space: normal; overflow-wrap: anywhere; }
  .dsh-kdbx-panel .dsh-kdbx-totp-code { font-size: 24px; letter-spacing: 2px; }
  .dsh-kdbx-panel .dsh-kdbx-empty-hint { max-width: 100%; }
  .dsh-kdbx-panel .dsh-kdbx-banner > span { min-width: 0; }
}
@media (pointer: coarse) {
  .dsh-kdbx-panel .dsh-kdbx-btn { min-height: 40px; }
  .dsh-kdbx-panel .dsh-kdbx-btn-small { min-height: 38px; }
  .dsh-kdbx-panel .dsh-kdbx-icon-btn { width: 40px; height: 40px; }
  .dsh-kdbx-panel .dsh-kdbx-input,
  .dsh-kdbx-panel .dsh-kdbx-mobile-groups,
  .dsh-kdbx-panel .dsh-kdbx-search,
  .dsh-kdbx-panel select { min-height: 44px; }
  .dsh-kdbx-panel .dsh-kdbx-file-row { height: 44px; }
  .dsh-kdbx-panel .dsh-kdbx-file-row-menu { width: 40px; height: 44px; }
  .dsh-kdbx-panel .dsh-kdbx-entry-row { min-height: 54px; padding: 10px; }
  .dsh-kdbx-panel .dsh-kdbx-global-actions .dsh-kdbx-btn-small,
  .dsh-kdbx-panel .dsh-kdbx-mainbar-actions .dsh-kdbx-btn,
  .dsh-kdbx-panel .dsh-kdbx-list-actions .dsh-kdbx-btn { min-height: 40px; }
}

/* Idle auto-lock countdown bar */
.dsh-kdbx-panel .dsh-kdbx-autolockbar {
  flex: none; display: flex; align-items: center; gap: 12px;
  min-height: 38px; padding: 4px 16px;
  border-bottom: .5px solid var(--dsw-alias-border-l3, var(--dsw-alias-border-l2, var(--dsh-kdbx-border)));
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
}
.dsh-kdbx-panel .dsh-kdbx-autolock-info {
  display: flex; align-items: center; gap: 6px; flex: none;
  min-width: 0; white-space: nowrap;
}
.dsh-kdbx-panel .dsh-kdbx-autolock-info > svg { flex: none; opacity: .78; }
.dsh-kdbx-panel .dsh-kdbx-autolock-label { color: var(--dsw-alias-label-secondary); }
.dsh-kdbx-panel .dsh-kdbx-autolock-time {
  font-weight: 600; font-variant-numeric: tabular-nums; letter-spacing: .01em;
  color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-panel .dsh-kdbx-autolock-track {
  position: relative; flex: 1 1 80px; min-width: 56px; height: 4px;
  border-radius: 999px; overflow: hidden;background:var(--dsw-alias-border-l2, var(--dsh-kdbx-border));
  background: color-mix(in srgb, var(--dsw-alias-border-l2, var(--dsh-kdbx-border)) 55%, transparent);
}
.dsh-kdbx-panel .dsh-kdbx-autolock-fill {
  display: block; height: 100%; border-radius: inherit;
  background: var(--dsh-kdbx-accent);
  transition: width .95s linear, background-color .2s ease, opacity .2s ease;
}
.dsh-kdbx-panel .dsh-kdbx-autolockbar[data-urgent="true"] .dsh-kdbx-autolock-fill {
  background: var(--dsw-alias-state-warn-primary);
}
.dsh-kdbx-panel .dsh-kdbx-autolockbar[data-urgent="true"] .dsh-kdbx-autolock-time {
  color: var(--dsw-alias-state-warn-primary);
}
.dsh-kdbx-panel .dsh-kdbx-autolockbar[data-state="paused"] .dsh-kdbx-autolock-fill {
  opacity: .35;
}
.dsh-kdbx-panel .dsh-kdbx-autolockbar[data-state="off"] .dsh-kdbx-autolock-track,
.dsh-kdbx-panel .dsh-kdbx-autolockbar[data-state="off"] .dsh-kdbx-autolock-fill {
  opacity: .45;
}
.dsh-kdbx-panel .dsh-kdbx-autolockbar[data-state="locking"] .dsh-kdbx-autolock-fill {
  opacity: .3;
}
.dsh-kdbx-panel .dsh-kdbx-autolock-lock {
  flex: none; min-height: 30px; padding: 0 9px; border-radius: 8px;
  font-size: 12px; white-space: nowrap;
}
@media (max-width: 1150px) {
  .dsh-kdbx-panel .dsh-kdbx-autolockbar {
    padding: 6px 12px; gap: 10px;
  }
}
@media (max-width: 600px) {
  .dsh-kdbx-panel .dsh-kdbx-autolockbar {
    padding: 4px 12px; gap: 8px; min-height: 40px;
  }
}
@media (pointer: coarse) {
  .dsh-kdbx-panel .dsh-kdbx-autolock-lock { min-height: 40px; }
}

/* Password generator */
.dsh-kdbx-panel .dsh-kdbx-generator-result { gap: 8px; }
.dsh-kdbx-panel .dsh-kdbx-generator-result-head {
  display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 18px;
}
.dsh-kdbx-panel .dsh-kdbx-generator-result-actions {
  display: flex; align-items: center; gap: 8px; flex: none;
}
.dsh-kdbx-panel .dsh-kdbx-generator-again {
  min-height: 28px; padding: 0 8px; border-radius: 8px; font-size: 11.5px;
}
.dsh-kdbx-panel .dsh-kdbx-generator-result-head .dsh-kdbx-spinner-wrap { font-size: 11.5px; }
.dsh-kdbx-panel .dsh-kdbx-generator-value { font-size: 20px; line-height: 1.35; }
.dsh-kdbx-panel .dsh-kdbx-generator-value-busy { opacity: .5; }
.dsh-kdbx-panel .dsh-kdbx-generator-meta {
  display: flex; align-items: center; flex-wrap: wrap; gap: 4px 8px;
  font-size: 12px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
}
.dsh-kdbx-panel .dsh-kdbx-generator-strength {
  display: inline-flex; align-items: center; padding: 1px 7px; border-radius: 999px;
  font-size: 11px; font-weight: 600; line-height: 1.55;
}
.dsh-kdbx-panel .dsh-kdbx-generator-strength[data-level="weak"] {
  color: var(--dsw-alias-state-error-primary);background:var(--dsw-alias-state-error-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent);
}
.dsh-kdbx-panel .dsh-kdbx-generator-strength[data-level="fair"] {
  color: var(--dsw-alias-state-warn-primary);background:var(--dsw-alias-state-warn-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 12%, transparent);
}
.dsh-kdbx-panel .dsh-kdbx-generator-strength[data-level="strong"],
.dsh-kdbx-panel .dsh-kdbx-generator-strength[data-level="very"] {
  color: var(--dsh-kdbx-accent); background: var(--dsh-kdbx-accent-soft);
}
.dsh-kdbx-panel .dsh-kdbx-generator-meter {
  height: 4px; border-radius: 999px; overflow: hidden;background:var(--dsw-alias-border-l2, var(--dsh-kdbx-border));
  background: color-mix(in srgb, var(--dsw-alias-border-l2, var(--dsh-kdbx-border)) 55%, transparent);
}
.dsh-kdbx-panel .dsh-kdbx-generator-meter > span {
  display: block; height: 100%; border-radius: inherit;
  transition: width .2s ease, background-color .2s ease;
}
.dsh-kdbx-panel .dsh-kdbx-generator-meter > span[data-level="weak"] { background: var(--dsw-alias-state-error-primary); }
.dsh-kdbx-panel .dsh-kdbx-generator-meter > span[data-level="fair"] { background: var(--dsw-alias-state-warn-primary); }
.dsh-kdbx-panel .dsh-kdbx-generator-meter > span[data-level="strong"] {background:var(--dsh-kdbx-accent);
  background: color-mix(in srgb, var(--dsh-kdbx-accent) 72%, transparent);
}
.dsh-kdbx-panel .dsh-kdbx-generator-meter > span[data-level="very"] { background: var(--dsh-kdbx-accent); }
.dsh-kdbx-panel .dsh-kdbx-generator-slider {
  display: flex; flex-direction: column; gap: 4px; min-width: 0;
}
.dsh-kdbx-panel .dsh-kdbx-generator-slider-head {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
}
.dsh-kdbx-panel .dsh-kdbx-generator-slider-value {
  font-size: 12px; font-weight: 600; font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-panel .dsh-kdbx-range {
  width: 100%; min-width: 0; height: 24px; margin: 0;
  accent-color: var(--dsh-kdbx-accent); cursor: pointer;
}
@media (pointer: coarse) {
  .dsh-kdbx-panel .dsh-kdbx-range { height: 40px; }
  .dsh-kdbx-panel .dsh-kdbx-generator-again { min-height: 40px; }
}
`,{useCallback:Ae,useEffect:fe,useMemo:oa,useRef:Ce,useState:S}=n,Ba="dshKdbx";function Xa(e){let{unlocked:a,created:r,...l}=L(e);return l}function Fr(){let[e,a]=S(()=>typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(max-width: 900px)").matches);return fe(()=>{var s;if(typeof window>"u"||typeof window.matchMedia!="function")return;let r=window.matchMedia("(max-width: 900px)"),l=()=>a(r.matches);return(s=r.addEventListener)==null||s.call(r,"change",l),()=>{var p;return(p=r.removeEventListener)==null?void 0:p.call(r,"change",l)}},[]),e}function Dr(e){let a=Math.max(0,Math.ceil(e/1e3)),r=Math.floor(a/3600),l=Math.floor(a%3600/60),s=a%60;return r>0?`${r}:${String(l).padStart(2,"0")}:${String(s).padStart(2,"0")}`:`${l}:${String(s).padStart(2,"0")}`}function xa(e){let a=String(e||""),r=Math.max(a.lastIndexOf("/"),a.lastIndexOf("\\"));return r>=0?a.slice(r+1):a}function Cr(e,a){return!a||!Array.isArray(e)?null:e.find(r=>r&&(a.hostPath?r.path===a.hostPath:r.fileName===a.fileName&&(r.name||"")===(a.name||"")))||null}async function Br(e,a){let r=null,l=!1;if(e.handle){let s=await qt(e.handle);s?r={fileName:s.file.name||e.fileName,file:s.file,handle:s.handle,recentId:e.id}:(l=!0,await sr(e.id).catch(()=>{}))}if(!r){let s=await na({description:a("local.kdbxDescription"),extensions:[".kdbx"],writable:!0});if(!s)return{picked:null,handleCleared:l};r=s.fileName===e.fileName?{...s,recentId:e.id}:s}return{picked:r,handleCleared:l}}function Nr({tt:e,config:a,initialError:r,initialLocalFile:l,initialHostTarget:s,createMode:p=!1,onOpened:m}){let h=p?"create":"unlock",[v,c]=S(l||null),[b,k]=S(s||null),[y,w]=S(""),[F,g]=S(""),[A,j]=S(""),[E,R]=S(null),[O,q]=S(!1),[x,M]=S(!1),[z,I]=S(r||""),[me,xe]=S(!1),Se=Ce(null),ue=a&&a.vaultDir||"~/.dsh/kdbx-vaults";fe(()=>{r&&I(r)},[r]),fe(()=>{l&&(c(l),k(null),R(null),q(!1),w(""),g(""))},[l]),fe(()=>{s&&(c(null),k(s),R(null),q(!1),w(""),g(""))},[s]),fe(()=>{var W;(v||b)&&h==="unlock"&&((W=Se.current)==null||W.focus())},[v,b,h]);function Ke(W){q(W),W&&R(null)}function ye(){return`${A.trim().replace(/\.kdbx$/i,"").replace(/[\\/:*?"<>|\0]/g,"").trim()||"vault"}.kdbx`}function Z(){return`${ye().replace(/\.kdbx$/i,"")||"vault"}.key`}async function N(){if(!me){xe(!0),I("");try{let W=await na({description:e("local.keyFileDescription")});if(!W)return;if(W.file.size>1024*1024){I(e("errors.keyfile"));return}R(W)}catch(W){I(X(e,W))}finally{xe(!1)}}}async function Q(W){var Le,ve,ne,Ie;if(W.preventDefault(),I(""),h==="unlock"){if(!v&&!b){I(e("files.chooseHint"));return}if(!y&&!E&&!(b&&b.keyFile)){I(e("errors.noCredentials"));return}}else{if(y!==F){I(e("panel.mismatch"));return}if(!y&&!E&&!O){I(e("panel.strongPassword"));return}}if(E&&E.file.size>1024*1024){I(e("errors.keyfile"));return}M(!0);try{if(h==="unlock"){if(b){let J=E?await Qe(E.file):void 0,ce=await T("unlock",{path:b.path,password:y,keyFile:E?void 0:b.keyFile||void 0,keyFileBase64:J}),ke=Xa(ce);la(ke.id),await Ia({id:b.recentId,fileName:ke.fileName||b.fileName,name:ke.name||"",size:(Le=ke.fileSize)!=null?Le:null,handle:null,hostPath:ke.path||b.path,hostKeyFile:((ve=ke.keyFile)==null?void 0:ve.path)||(E?null:b.keyFile)||null}).catch(()=>{}),w(""),g(""),m(ke);return}let ze=await Qe(v.file),Je=E?await Qe(E.file):void 0,qe=await T("openUploaded",{fileName:v.fileName,dataBase64:ze,password:y,keyFileBase64:Je}),we=Xa(qe);it(we.id,{fileName:v.fileName,handle:v.handle||null}),Ve(we.id,{needsDownload:!1,lastError:null}),await Ia({id:v.recentId,fileName:v.fileName||v.file.name,name:we.name||"",size:v.file.size,handle:v.handle||null}).catch(()=>{}),w(""),g(""),m(we);return}let be=ye(),pe=!O&&E?await Qe(E.file):void 0,$e=await T("createUploaded",{fileName:be,name:A.trim()||void 0,password:y,keyFileBase64:pe,generateKeyFile:O}),te=Xa($e);la(te.id),await Ia({fileName:te.fileName||be,name:te.name||A.trim()||"",size:(ne=te.fileSize)!=null?ne:null,handle:null,hostPath:te.path,hostKeyFile:((Ie=te.keyFile)==null?void 0:Ie.path)||null}).catch(()=>{}),w(""),g(""),m(te)}catch(be){I(X(e,be))}finally{M(!1)}}let V=h==="create"?e("panel.createTitle"):b?b.fileName||xa(b.path):v?v.fileName:e("panel.unlockTitle"),Me=h==="create"?e("panel.saveFileHintHost",{dir:ue}):b?b.path:e(v?"local.deviceFile":"files.chooseHint");return n.createElement("div",{className:"dsh-kdbx-unlock"},n.createElement("div",{className:"dsh-kdbx-unlock-inner"},n.createElement("div",{className:"dsh-kdbx-unlock-head"},n.createElement("strong",{title:V},V),n.createElement("span",{title:Me},Me)),z?n.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},z):null,n.createElement("form",{className:"dsh-kdbx-unlock-form",onSubmit:W=>{Q(W)}},h==="create"?n.createElement(n.Fragment,null,n.createElement(de,{label:e("panel.createName")},n.createElement("input",{className:"dsh-kdbx-input",value:A,placeholder:e("panel.createNamePlaceholder"),onChange:W=>j(W.target.value),autoComplete:"off"})),n.createElement("div",{className:"dsh-kdbx-field"},n.createElement("span",{className:"dsh-kdbx-field-label"},e("panel.saveLocation")),n.createElement("div",{className:"dsh-kdbx-file-card","data-prominent":"true"},n.createElement("span",{className:"dsh-kdbx-file-icon"},n.createElement(D,{name:"file",size:17})),n.createElement("div",{className:"dsh-kdbx-file-meta"},n.createElement("strong",null,ye()),n.createElement("span",{title:ue},ue))),n.createElement("span",{className:"dsh-kdbx-field-hint"},e("panel.saveFileHintHost",{dir:ue})))):null,h==="create"||v||b?n.createElement(n.Fragment,null,n.createElement("div",{className:"dsh-kdbx-form-grid"},n.createElement(de,{label:e("common.password")},n.createElement("input",{className:"dsh-kdbx-input",type:"password",ref:Se,value:y,placeholder:e("panel.passwordPlaceholder"),onChange:W=>w(W.target.value),autoComplete:h==="create"?"new-password":"current-password"})),h==="create"?n.createElement(de,{label:e("panel.createConfirm")},n.createElement("input",{className:"dsh-kdbx-input",type:"password",value:F,onChange:W=>g(W.target.value),autoComplete:"new-password"})):null),h==="create"?n.createElement("div",{className:"dsh-kdbx-check-grid"},n.createElement("label",{className:"dsh-kdbx-check"},n.createElement("input",{type:"checkbox",checked:O,onChange:W=>Ke(W.target.checked)}),n.createElement("span",null,e("panel.generateKeyFile")))):null,h==="create"&&O?n.createElement("div",{className:"dsh-kdbx-field"},n.createElement("span",{className:"dsh-kdbx-field-label"},e("panel.keyFileTarget")),n.createElement("div",{className:"dsh-kdbx-file-card"},n.createElement("span",{className:"dsh-kdbx-file-icon"},n.createElement(D,{name:"key",size:17})),n.createElement("div",{className:"dsh-kdbx-file-meta"},n.createElement("strong",null,Z()),n.createElement("span",{title:ue},ue))),n.createElement("span",{className:"dsh-kdbx-field-hint"},e("panel.keyFileSaveHintHost"))):n.createElement(ha,{tt:e,label:e("panel.keyFileChoice"),value:(E==null?void 0:E.fileName)||(b!=null&&b.keyFile?xa(b.keyFile):""),detail:E?e("local.deviceFile"):(b==null?void 0:b.keyFile)||"",onChoose:()=>{N()},onClear:E||b!=null&&b.keyFile?()=>{R(null),b!=null&&b.keyFile&&k({...b,keyFile:null})}:void 0,chooseLabel:e("panel.chooseKeyFile"),hint:e(h==="create"?"panel.keyFileHintHost":"panel.keyFileHint"),disabled:me}),n.createElement("div",{className:"dsh-kdbx-field-hint"},at(e,a)),n.createElement("div",{className:"dsh-kdbx-unlock-note"},e(h==="create"?"panel.securityNoteNew":b?"panel.securityNoteHost":"panel.securityNoteDevice")),n.createElement("button",{type:"submit",className:"dsh-kdbx-btn dsh-kdbx-btn-primary dsh-kdbx-unlock-submit",disabled:x||me},x?n.createElement(He,{label:e(h==="create"?"panel.creating":"panel.unlocking")}):n.createElement(n.Fragment,null,n.createElement(D,{name:h==="create"?"plus":"unlock",size:16})," ",e(h==="create"?"panel.create":"panel.unlock")))):n.createElement("div",{className:"dsh-kdbx-field-hint"},e("files.chooseHint")))))}function Ar({tt:e,minutes:a,editorDirty:r,lastActivityRef:l,busy:s,onLockNow:p,onAutoLock:m}){let[h,v]=S(()=>Date.now()),[c,b]=S(!1),k=Ce(!1),y=Ce(m);y.current=m;let w=Number(a),F=Number.isFinite(w)&&w>0?w*6e4:0;fe(()=>{if(!(F>0)||r)return;let x=()=>{var I;let z=Date.now();if(v(z),l.current+F-z>0){k.current=!1;return}k.current||(k.current=!0,b(!0),Promise.resolve((I=y.current)==null?void 0:I.call(y)).then(me=>{me||(k.current=!1,b(!1))}).catch(()=>{k.current=!1,b(!1)}))};x();let M=setInterval(x,1e3);return()=>clearInterval(M)},[F,r,l]),fe(()=>{(!(F>0)||r)&&(k.current=!1,b(!1))},[F,r]);let g=F<=0?"off":r?"paused":c?"locking":"active",A=F>0&&g==="active"?Math.max(0,l.current+F-h):0,j=F>0&&g==="active"?Math.min(1,Math.max(0,A/F)):g==="paused"?1:0,E=g==="active"&&A<=6e4,R=Math.round(j*100),O,q="";return g==="off"?O=e("autolock.off"):g==="paused"?O=e("autolock.paused"):g==="locking"?O=e("autolock.locking"):(O=e("autolock.label"),q=Dr(A)),n.createElement("div",{className:"dsh-kdbx-autolockbar","data-state":g,"data-urgent":E?"true":void 0},n.createElement("div",{className:"dsh-kdbx-autolock-info"},n.createElement(D,{name:"clock",size:13}),n.createElement("span",{className:"dsh-kdbx-autolock-label"},O),q?n.createElement("strong",{className:"dsh-kdbx-autolock-time"},q):null),n.createElement("div",{className:"dsh-kdbx-autolock-track",role:"progressbar","aria-label":e("autolock.aria"),"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":R},n.createElement("span",{className:"dsh-kdbx-autolock-fill",style:{width:`${g==="paused"?100:R}%`}})),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-autolock-lock",disabled:s,onClick:p},n.createElement(D,{name:"lock",size:12})," ",e("autolock.lockNow")))}function Sr({tt:e,vault:a,config:r,onVaultChange:l,onLocked:s,onQueueDownload:p,notify:m,draftGuardRef:h,sidebarHeader:v}){let c=a.id,[b,k]=S(null),[y,w]=S([]),[F,g]=S([]),[A,j]=S(0),[E,R]=S("all"),[O,q]=S(""),[x,M]=S(""),[z,I]=S(null),[me,xe]=S(!1),[Se,ue]=S(!1),[Ke,ye]=S(!0),[Z,N]=S(!1),[Q,V]=S(null),[Me,W]=S(()=>new Set),[Le,ve]=S(!1),[ne,Ie]=S(""),[be,pe]=S(""),[$e,te]=S(!1),[ze,Je]=S(!1),[qe,we]=S(null),[J,ce]=S(!1),[ke,re]=S(!1),We=Fr(),Re=Ce(We),Ee=Ce(0),le=Ce(null),u=Ce(null),B=Ce(null),[_,se]=Ca(e),Te=Ce(Date.now()),he=Ce(null);if(he.current===null){let o=Date.parse(a.lastAccessAt||"");he.current=Number.isFinite(o)?Math.min(o,Date.now()):Date.now()}let ie=Ce(J);ie.current=J;let ge=Ce(J);ge.current!==J&&(J||(he.current=Date.now()),ge.current=J);let f=ot(c),K=Ae(o=>{let U=o&&typeof o=="object"?o.code:void 0;if(U==="vault-locked"){la(c),s(X(e,o));return}if(U==="group-not-found"){R("all"),q(""),M(""),re(!1),I(null),V(null);return}V({message:X(e,o),code:U||""}),T("info",{vault:c}).then(ee=>l(L(ee))).catch(()=>{})},[e,s,l,c]),oe=Ae(async()=>{try{let o=L(await T("tree",{vault:c}));k(o.tree),w(o.groups||[]),o.vault&&l(o.vault)}catch(o){K(o)}finally{ye(!1)}},[c,l,K]),ae=Ae(async(o,U)=>{let ee=++Ee.current;ue(!0);try{let aa=L(await T("list",{vault:c,groupId:o,query:U,limit:500}));if(ee!==Ee.current)return;g(aa.entries||[]),j(aa.total||0)}catch(aa){ee===Ee.current&&K(aa)}finally{ee===Ee.current&&ue(!1)}},[c,K]);fe(()=>{oe()},[oe]),fe(()=>{if(!O.trim()){M("");return}let o=setTimeout(()=>M(O.trim()),250);return()=>clearTimeout(o)},[O]),fe(()=>{ae(E,x)},[ae,E,x]),fe(()=>{let o=["pointerdown","keydown","wheel","touchstart","input"],U=()=>{Te.current=Date.now(),T("touch",{vault:c}).catch(ta=>{ta&&ta.code==="vault-locked"&&K(ta)})},ee=()=>{he.current=Date.now(),!(Date.now()-Te.current<5e3)&&U()};for(let ta of o)window.addEventListener(ta,ee,{passive:!0});J&&U();let aa=J?setInterval(()=>{U()},15e3):null;return()=>{for(let ta of o)window.removeEventListener(ta,ee);aa&&clearInterval(aa)}},[c,K,J]),fe(()=>{let o=Date.parse(a.lastAccessAt||"");Number.isFinite(o)&&o>he.current&&o<=Date.now()&&(he.current=o)},[a.lastAccessAt]),fe(()=>{if(!J)return;let o=U=>{U.preventDefault(),U.returnValue=""};return window.addEventListener("beforeunload",o),()=>window.removeEventListener("beforeunload",o)},[J]);let Fe=oa(()=>E==="all"?null:y.find(o=>o.id===E)||null,[y,E]),Xe=oa(()=>{var o;return((o=y.find(U=>U.isRoot))==null?void 0:o.id)||""},[y]),ea=oa(()=>{var o;return((o=y.find(U=>U.isRecycleBin))==null?void 0:o.id)||""},[y]),Ue=oa(()=>E==="all"?null:et(b,E),[b,E]),ua=!!(ea&&E===ea),Be=!!(a.recycleBinEnabled&&ea);fe(()=>{We&&!Re.current&&Ue&&!z&&re(!0),Re.current=We},[We,Ue,z]);async function Ye(){return J?await _({title:e("entry.unsavedSwitchTitle"),message:e("entry.unsavedSwitch"),confirmLabel:e("common.discard"),danger:!0}):!0}fe(()=>{if(h)return h.current={confirmDiscard:Ye},()=>{h.current&&(h.current=null)}});async function Na(o){o!==E&&await Ye()&&(R(o),re(!1),I(null),q(""),M(""))}function Va(o){W(U=>{let ee=new Set(U);return ee.has(o)?ee.delete(o):ee.add(o),ee})}async function i(o){if(!(z&&z.id===o)&&await Ye()){ce(!1),re(!1),xe(!0),V(null);try{let U=L(await T("get",{vault:c,entryId:o}));I(U)}catch(U){K(U)}finally{xe(!1)}}}function C(o,U){ce(!1),re(!1),I(o),V(null),U&&l(U),oe(),ae(E,x)}function P(o){ce(!1),re(!1),I(null),V(null),o&&l(o),oe(),ae(E,x)}function G(o){V(null),o&&l(o),oe(),ae(E,x)}function Y(o,U){V(null),re(!1),o&&l(o),U===E?(R("all"),q(""),M(""),I(null),ae("all","")):ae(E,x),oe()}function De(){I(null),ce(!1),re(!1),R("all"),q(""),M(""),V(null),ae("all","")}async function Ne(o=!1){N(!0),V(null);try{let U=await Pe(c,{force:o}),ee=Ze(c);l(U),oe(),ae(E,x),m(e(ee&&ee.needsDownload?"toolbar.savedHostOnlyToast":"toolbar.savedToast"))}catch(U){K(U)}finally{N(!1)}}async function je(){if(!Z){N(!0),V(null);try{if(!await Ft())return;let o=await Yt(c);o&&o.info&&l(o.info),oe(),ae(E,x),m(e("toolbar.deviceSavedToast"))}catch(o){K(o)}finally{N(!1)}}}async function ka(){if(!Z){N(!0),V(null);try{if(!await Ft())return;let o=await Zt(c);o&&o.info&&l(o.info),m(e("toolbar.downloadedToast",{name:o.fileName}))}catch(o){K(o)}finally{N(!1)}}}async function Ft(){return z&&le.current?!!await le.current():!z&&Ue&&B.current&&J?!!await B.current():!0}async function Mr(){if(!Z){if(z&&le.current){await le.current();return}if(!z&&Ue&&B.current&&J){await B.current();return}await Ne(!1)}}async function Rr(){let o=J;o&&!await Ye()||(o&&(I(null),ce(!1),re(!1),R("all"),q(""),M("")),Je(!0))}async function Kr(){await Ye()&&(I(null),re(!1))}async function Lr(){await Ye()&&re(!1)}async function Ir(){if(!await Ye())return;let o=Ze(c);if(!(o&&o.needsDownload&&!await _({title:e("toolbar.lock"),message:e("toolbar.lockUnsavedToDeviceConfirm"),confirmLabel:e("toolbar.lockUnsavedToDeviceLabel"),danger:!0}))){N(!0);try{await T("lock",{vault:c}),la(c),s()}catch(U){K(U),N(!1)}}}let Ur=Ae(async()=>{if(ie.current)return!1;try{return await T("lock",{vault:c}),la(c),m(e("toolbar.lockedToast")),s(),!0}catch(o){return o&&o.code==="vault-locked"?(la(c),s(),!0):(he.current=Date.now(),K(o),!1)}},[c,m,e,s,K]);async function jr(){if(await _({title:e("settings.reload"),message:e("settings.confirmReload"),confirmLabel:e("settings.reload"),danger:!0})){N(!0),V(null);try{let o=a.temporary||Ze(c)?await ct(c,{force:!0}):L(await T("reload",{vault:c,force:!0}));if(!o)return;I(null),l(o),oe(),ae(E,x),m(e("settings.reloadSuccess"))}catch(o){K(o)}finally{N(!1)}}}async function Or(){if(!Xe||Z||!await Ye())return;let o=Fe&&!Fe.isRecycleBin?Fe.id:Xe;N(!0),V(null);try{let U=L(await T("createEntry",{vault:c,groupId:o,fields:{Title:e("list.newTitle")}})),ee=await Pe(c);re(!1),I(U),q(""),M(""),E!==o&&R(o),l(ee),oe(),ae(E==="all"?"all":o,""),m(e("entry.createSuccess"))}catch(U){K(U)}finally{N(!1)}}async function Dt(){if(!Xe||$e)return;let o=ne.trim();if(!o){pe(e("group.nameRequired"));return}let U=Fe&&!Fe.isRecycleBin?Fe.id:Xe;te(!0),pe("");try{let ee=L(await T("createGroup",{vault:c,parentId:U,name:o})),aa=await Pe(c),ta=new Set(y.map(qa=>qa.id)),Ga=(ee.groups||[]).find(qa=>!ta.has(qa.id));k(ee.tree),w(ee.groups||[]),l(aa),ve(!1),Ie(""),pe(""),re(!1),I(null),q(""),M(""),Ga&&(R(Ga.id),ae(Ga.id,"")),oe(),m(e("group.createSuccess",{name:o}))}catch(ee){ee&&ee.code==="vault-locked"||pe(X(e,ee)),K(ee)}finally{te(!1)}}async function $r(){!Xe||Z||ua||await Ye()&&(Ie(""),pe(""),ve(!0))}let Xr=A>F.length?e("toolbar.filtered",{shown:F.length,total:A}):e("toolbar.entryCount",{count:A}),Vr=e(x?"list.emptySearch":"list.empty"),Gr=e(x?"toolbar.search":"list.emptyHint"),Ct=Fe?e("toolbar.searchInGroup",{group:Fe.isRecycleBin?e("tree.recycle"):Fe.name||e("group.title")}):e("toolbar.search"),qr=`dsh-kdbx-app${z?" dsh-kdbx-has-detail":ke&&Ue?" dsh-kdbx-show-group-detail":""}`;return n.createElement(n.Fragment,null,n.createElement(Ar,{tt:e,minutes:r==null?void 0:r.autoLockMinutes,editorDirty:J,lastActivityRef:he,busy:Z,onLockNow:()=>{Ir()},onAutoLock:Ur}),n.createElement("div",{className:qr},n.createElement("aside",{className:"dsh-kdbx-sidebar dsh-kdbx-filesidebar"},v),n.createElement("aside",{className:"dsh-kdbx-sidebar dsh-kdbx-entrysidebar"},n.createElement("section",{className:"dsh-kdbx-listpane","aria-label":e("panel.title")},n.createElement("div",{className:"dsh-kdbx-list-head"},n.createElement("select",{className:"dsh-kdbx-input dsh-kdbx-mobile-groups","aria-label":e("tree.selectGroup"),value:E,onChange:o=>{Na(o.target.value)}},n.createElement("option",{value:"all"},e("tree.all")),y.map(o=>n.createElement("option",{key:o.id,value:o.id},`${" ".repeat(Math.max(0,(o.depth||0)*2))}${o.isRecycleBin?e("tree.recycle"):o.name||e("group.title")}`))),n.createElement("div",{className:"dsh-kdbx-search-wrap"},n.createElement("span",{className:"dsh-kdbx-search-icon"},n.createElement(D,{name:"search",size:15})),n.createElement("input",{className:"dsh-kdbx-input dsh-kdbx-search",value:O,placeholder:Ct,"aria-label":Ct,onChange:o=>q(o.target.value),spellCheck:!1})),n.createElement("div",{className:"dsh-kdbx-list-meta"},n.createElement("span",{className:"dsh-kdbx-muted"},Xr),n.createElement("div",{className:"dsh-kdbx-list-actions"},n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:Z||!Xe||ua,title:e("toolbar.newGroupHint"),onClick:()=>{$r()}},n.createElement(D,{name:"folder",size:13})," ",e("toolbar.newGroup")),Fe?n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",title:e("group.edit"),onClick:()=>re(!0)},n.createElement(D,{name:"settings",size:13})," ",e("group.edit")):null))),n.createElement("div",{className:"dsh-kdbx-list-scroll","aria-busy":Se},Se&&F.length===0?n.createElement(He,{label:e("list.loading")}):F.length===0?n.createElement(ia,{icon:x?"search":"file",title:Vr,hint:Gr}):F.map(o=>{let U=ca(e,o),ee=Ut(o,U);return n.createElement("button",{type:"button",className:"dsh-kdbx-entry-row",key:o.id,"data-selected":z&&z.id===o.id?"true":void 0,onClick:()=>{i(o.id)}},n.createElement("span",{className:"dsh-kdbx-entry-avatar","aria-hidden":"true"},(U||"?").trim().charAt(0).toUpperCase()||"?"),n.createElement("span",{className:"dsh-kdbx-entry-main"},n.createElement("span",{className:"dsh-kdbx-entry-title"},U),n.createElement("span",{className:"dsh-kdbx-entry-sub"},ee),o.expired||o.hasTotp||o.attachmentCount>0?n.createElement("span",{className:"dsh-kdbx-entry-badges"},o.expired?n.createElement("span",{className:"dsh-kdbx-badge dsh-kdbx-badge-warn"},e("list.expired")):null,o.hasTotp?n.createElement("span",{className:"dsh-kdbx-badge dsh-kdbx-badge-accent"},e("list.totp")):null,o.attachmentCount>0?n.createElement("span",{className:"dsh-kdbx-badge"},e("list.attachment",{count:o.attachmentCount})):null):null))})))),n.createElement("main",{className:"dsh-kdbx-main"},n.createElement("div",{className:"dsh-kdbx-mainbar"},n.createElement("div",{className:"dsh-kdbx-mainbar-info"},n.createElement("div",{className:"dsh-kdbx-mainbar-title",title:a.name||a.fileName},n.createElement("span",null,a.name||a.fileName||e("panel.title")),a.dirty||J?n.createElement("span",{className:"dsh-kdbx-status-dot"},e("toolbar.unsaved")):null,f&&f.needsDownload?n.createElement("span",{className:"dsh-kdbx-status-dot dsh-kdbx-status-dot-accent"},e("local.pending")):null),n.createElement("div",{className:"dsh-kdbx-mainbar-path",title:a.temporary?(f==null?void 0:f.fileName)||a.fileName:a.path},a.temporary?`${(f==null?void 0:f.fileName)||a.fileName||""} · ${f!=null&&f.handle?e("local.deviceFile"):e("toolbar.browserCopy")}`:a.path)),n.createElement("div",{className:"dsh-kdbx-mainbar-actions"},n.createElement("div",{className:"dsh-kdbx-mainbar-tools"},n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:Z||!a.dirty&&!J,title:a.temporary&&f&&!f.handle?e("toolbar.saveTempTitle"):e("toolbar.save"),onClick:()=>{Mr()}},Z?n.createElement(He,{label:e("toolbar.saving")}):n.createElement(n.Fragment,null,n.createElement(D,{name:"save",size:14})," ",e("toolbar.save"))),a.temporary&&f&&!f.handle?n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-accent",title:e("toolbar.saveToDevice"),disabled:Z,onClick:()=>{je()}},n.createElement(D,{name:"download",size:14})," ",e("toolbar.saveToDevice")):null,n.createElement("button",{type:"button",className:"dsh-kdbx-btn",title:e("toolbar.generator"),"aria-label":e("toolbar.generator"),onClick:()=>we({onUse:null})},n.createElement(D,{name:"refresh",size:14}),n.createElement("span",{className:"dsh-kdbx-suppress-mobile"},e("toolbar.generator"))),n.createElement("button",{type:"button",className:"dsh-kdbx-btn",title:e("toolbar.settings"),"aria-label":e("toolbar.settings"),onClick:()=>{Rr()}},n.createElement(D,{name:"settings",size:14}),n.createElement("span",{className:"dsh-kdbx-suppress-mobile"},e("toolbar.settings")))),n.createElement("div",{className:"dsh-kdbx-mainbar-entry-actions"},n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-mainbar-add",disabled:Z||!Xe||ua,title:e("toolbar.newEntryHint"),onClick:()=>{Or()}},n.createElement(D,{name:"plus",size:13})," ",e("entry.addAction")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-btn-danger",disabled:Z||!z||me,title:e("entry.delete"),onClick:()=>{var o;(o=u.current)==null||o.call(u)}},n.createElement(D,{name:"trash",size:13})," ",e("entry.removeAction"))))),Q?n.createElement("div",{className:"dsh-kdbx-banner dsh-kdbx-banner-error",role:"alert"},n.createElement(D,{name:"warning",size:15}),n.createElement("span",null,Q.message),Q.code==="file-changed"?n.createElement(n.Fragment,null,n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:Z,onClick:()=>{Ne(!0)}},e("toolbar.forceSave")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:Z,onClick:()=>{jr()}},e("toolbar.reload"))):null,n.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("common.dismiss"),"aria-label":e("common.dismiss"),onClick:()=>V(null)},n.createElement(D,{name:"close",size:14}))):null,f&&f.lastError?n.createElement("div",{className:"dsh-kdbx-banner dsh-kdbx-banner-error",role:"alert"},n.createElement(D,{name:"warning",size:15}),n.createElement("span",null,X(e,f.lastError)),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-btn-accent",disabled:Z,onClick:()=>{ka()}},e("toolbar.downloadCopy")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:Z,onClick:()=>{je()}},e("toolbar.saveToDevice"))):f&&f.needsDownload?n.createElement("div",{className:"dsh-kdbx-banner",role:"status"},n.createElement(D,{name:"info",size:15}),n.createElement("span",null,e("toolbar.unsavedToDevice")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-btn-accent",disabled:Z,onClick:()=>{je()}},e("toolbar.saveToDevice"))):null,J?n.createElement("div",{className:"dsh-kdbx-banner",role:"status"},n.createElement(D,{name:"info",size:15}),n.createElement("span",null,e("toolbar.unsavedBanner"))):null,n.createElement("section",{className:"dsh-kdbx-detail","aria-label":z?ca(e,z):e("group.title")},me&&!z?n.createElement(ia,{icon:"key",title:e("common.loading")}):z?n.createElement(mr,{key:z.id,tt:e,vault:a,entry:z,groups:y,recycleId:ea,recycleAvailable:Be,onChanged:C,onDeleted:P,notify:m,onOpenGenerator:o=>we({onUse:o}),onError:K,onBackToList:()=>{Kr()},onDirtyChange:ce,saveRef:le,deleteRef:u}):Ue&&(!We||ke)?n.createElement(xr,{key:Ue.id,tt:e,vault:a,group:Ue,groups:y,recycleId:ea,recycleAvailable:Be,onChanged:G,onDeleted:Y,notify:m,onError:K,onBackToList:()=>{Lr()},onDirtyChange:ce,saveRef:B}):n.createElement(ia,{icon:"key",title:e("list.noSelection"),hint:e(E==="all"?"list.noSelectionHint":"list.groupHint")}))),Le?n.createElement(da,{title:e("toolbar.newGroup"),onClose:()=>ve(!1),tt:e,footer:n.createElement(n.Fragment,null,n.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:()=>ve(!1)},e("common.cancel")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:$e,onClick:()=>{Dt()}},$e?n.createElement(He,{label:e("common.saving")}):e("common.add")))},be?n.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},be):null,n.createElement(de,{label:e("common.name")},n.createElement("input",{className:"dsh-kdbx-input","data-autofocus":!0,value:ne,onChange:o=>{Ie(o.target.value),be&&pe("")},onKeyDown:o=>{o.key==="Enter"&&(o.preventDefault(),Dt())},autoComplete:"off"}))):null,qe!==null?n.createElement(gr,{tt:e,notify:m,onUse:qe.onUse||void 0,onClose:()=>we(null)}):null,ze?n.createElement(vr,{tt:e,vault:a,config:r,onQueueDownload:p,notify:m,onError:K,onChanged:G,onReloaded:De,onClose:()=>Je(!1)}):null,se))}function zr({tt:e}){let[a,r]=S(!0),[l,s]=S(""),[p,m]=S({}),[h,v]=S([]),[c,b]=S(null),[k,y]=S(""),[w,F]=S(""),[g,A]=S([]),[j,E]=S(""),[R,O]=S(!1),[q,x]=S(null),[M,z]=S(null),[I,me]=S([]),[xe,Se]=S([]),[ue,Ke]=S(""),[ye,Z]=S(!1),[N,Q]=S(""),[V,Me]=S(()=>new Set(mt())),[W,Le]=S(!1),[ve,ne]=S(!1),[Ie,be]=S(!1),[pe,$e]=S(!1),[te,ze]=S(null),[Je,qe]=Ca(e),we=Ce(null),J=Ce(null),ce=Ce(null),ke=Ce(0);ce.current=c;let re=Ae(i=>{i&&(F(i),we.current&&clearTimeout(we.current),we.current=setTimeout(()=>F(""),2600))},[]),We=Ae(i=>{!i||typeof i.dataBase64!="string"||A(C=>[...C,i])},[]),Re=Ae(i=>{!i||!i.temporary||Ze(i.id)||it(i.id,{fileName:i.fileName,handle:null,needsDownload:!!i.dirty})},[]);fe(()=>()=>{we.current&&clearTimeout(we.current)},[]);let Ee=Ae(async()=>{let i=L(await T("status")),C=i.config||{},P=Jt();if(P!==null&&C.autoLockMinutes!==P)try{let G=L(await T("updateSettings",{autoLockMinutes:P}));G&&G.config&&(C=G.config)}catch{}return m(C),v(i.vaults||[]),C.workspacesRoot&&Ke(C.workspacesRoot),{...i,config:C}},[]),le=Ae(async()=>{Z(!0);try{let i=L(await T("listWorkspaceVaults"));return Se(i.files||[]),i.root&&Ke(i.root),Q(""),i}catch(i){return Q(X(e,i)),null}finally{Z(!1)}},[e]),u=Ae(()=>{nr().then(me).catch(()=>{})},[]);fe(()=>{let i=()=>{le()};return window.addEventListener("focus",i),()=>window.removeEventListener("focus",i)},[le]),fe(()=>{if(!te)return;let i=C=>{C.key==="Escape"&&ze(null)};return window.addEventListener("keydown",i),()=>window.removeEventListener("keydown",i)},[te]),fe(()=>{let i=!0;return(async()=>{try{let[C,P]=await Promise.all([Ee(),le()]);if(!i)return;let G=C.vaults||[];if(G.length>0){let Y=G[G.length-1];Re(Y),b(Y)}else{let Y=P&&P.files||[],De=new Set(mt()),Ne=Y.find(je=>!De.has(je.path)&&je.source==="workspaces")||Y.find(je=>!De.has(je.path));Ne&&z({path:Ne.path,fileName:Ne.fileName,keyFile:null})}}catch(C){i&&s(X(e,C))}finally{i&&r(!1)}})(),u(),()=>{i=!1}},[Ee,le,u,e,Re]);let B=Ae(i=>{Re(i),b(i),be(!1),y(""),x(null),z(null),v(C=>[...C.filter(P=>P.id!==i.id),i]),u(),le()},[Re,u,le]),_=Ae(i=>{i&&i.temporary?Re(i):i&&i.id&&la(i.id),b(i),be(!1),y(""),x(null),z(null)},[Re]),se=Ae(i=>{var P;let C=ce.current;b(null),be(!1),y(typeof i=="string"?i:""),C&&!C.temporary&&C.path?(x(null),z({path:C.path,fileName:C.fileName||xa(C.path),keyFile:((P=C.keyFile)==null?void 0:P.path)||null})):(z(null),x(null)),Ee().catch(()=>{}),le()},[Ee,le]),Te=Ae(i=>{b(C=>C?{...C,...i}:i)},[]),he=Ae(async()=>{let i=J.current;return i&&typeof i.confirmDiscard=="function"?!!await i.confirmDiscard():!0},[]),ie=oa(()=>{let i=[...h];return c&&!i.some(C=>C.id===c.id)&&i.push(c),i},[h,c]),ge=oa(()=>xe.filter(i=>!V.has(i.path)),[xe,V]);async function f(i){c&&i.id===c.id||await he()&&_(i)}async function K(i,C){if(!await he())return!1;let P=++ke.current;return be(!1),y(""),x(null),z({path:i.path,fileName:i.fileName||xa(i.path),keyFile:i.keyFile||null,recentId:C}),b(null),Ee().then(G=>{if(ke.current!==P||ce.current)return;let Y=(G.vaults||[]).find(De=>De.path===i.path);Y&&(z(null),x(null),b(Y),y(""))}).catch(()=>{}),!0}async function oe(i){if(!(!i||i==="local")){if(be(!1),ke.current+=1,i.startsWith("open:")){let C=i.slice(5),P=ie.find(G=>G.id===C);P&&await f(P);return}if(i.startsWith("host:")){let C=i.slice(5),P=ie.find(Y=>Y.path===C);if(P){await f(P);return}let G=xe.find(Y=>Y.path===C)||(M&&M.path===C?M:null);await K({path:C,fileName:(G==null?void 0:G.fileName)||xa(C),keyFile:(G==null?void 0:G.keyFile)||null});return}if(i.startsWith("recent:")){let C=i.slice(7),P=I.find(Y=>Y.id===C);if(!P)return;let G=Cr(ie,P);if(G){await f(G);return}if(P.hostPath){await K({path:P.hostPath,fileName:P.fileName,keyFile:P.hostKeyFile||null},P.id);return}if(!await he())return;ne(!0),y("");try{let{picked:Y,handleCleared:De}=await Br(P,e);if(De&&me(je=>je.map(ka=>ka.id===P.id?{...ka,handle:null}:ka)),!Y)return;let Ne=Number(p&&p.maxUploadBytes)||0;if(Ne&&Y.file.size>Ne){y(e("errors.uploadTooLarge",{limit:wa(Ne)}));return}z(null),x(Y),b(null)}catch(Y){y(X(e,Y))}finally{ne(!1)}}}}async function ae(){if(!W){Le(!0);try{let i=await na({description:e("local.kdbxDescription"),extensions:[".kdbx"]});if(!i)return;let C=Number(p&&p.maxUploadBytes)||0;if(C&&i.file.size>C){re(e("errors.uploadTooLarge",{limit:wa(C)}));return}let P=await Qe(i.file),G=L(await T("uploadVault",{fileName:i.fileName,dataBase64:P})).file;if(!G||!G.path)throw new Error("Upload did not return a file path");Me(Y=>{if(!Y.has(G.path))return Y;let De=new Set(Y);return De.delete(G.path),Da([...De]),De}),await le(),re(e("files.uploaded",{name:G.fileName})),await K({path:G.path,fileName:G.fileName,keyFile:null})}catch(i){re(X(e,i))}finally{Le(!1)}}}async function Fe(){await he()&&(ke.current+=1,be(!0),y(""),x(null),z(null),b(null),Ee().catch(()=>{}))}function Xe(i,C){i.preventDefault(),i.stopPropagation();let P=i.type==="contextmenu",G=184,Y=92,De,Ne;if(P)De=i.clientX,Ne=i.clientY;else{let je=i.currentTarget.getBoundingClientRect();De=je.right-G,Ne=je.bottom+4}typeof window<"u"&&(De=Math.max(8,Math.min(De,window.innerWidth-G-8)),Ne=Math.max(8,Math.min(Ne,window.innerHeight-Y-8))),ze({file:C,x:De,y:Ne})}async function ea(i){if(await Je({title:e("files.deleteTitle"),message:e("files.deleteConfirm",{name:i.fileName}),confirmLabel:e("files.deleteFile"),danger:!0})){ze(null);try{await T("deleteVaultFile",{path:i.path}),ce.current&&ce.current.path===i.path&&(ke.current+=1,b(null),z(null),x(null),y(""),be(!1)),v(C=>C.filter(P=>P.path!==i.path)),Me(C=>{if(!C.has(i.path))return C;let P=new Set(C);return P.delete(i.path),Da([...P]),P}),await le(),await Ee().catch(()=>{}),re(e("files.deleted",{name:i.fileName}))}catch(C){re(X(e,C))}}}function Ue(i){Me(C=>{if(C.has(i))return C;let P=new Set(C);return P.add(i),Da([...P]),P})}function ua(){Me(new Set(Da([])))}let Be=g[0]||null;async function Ye(){if(!(!Be||R)){O(!0),E("");try{Ea(Be.fileName,Be.dataBase64),Be.vaultId&&Ve(Be.vaultId,{fileName:Be.fileName,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()}),typeof Be.onSaved=="function"&&Be.onSaved(),re(e("download.savedToast",{name:Be.fileName})),A(i=>i.slice(1))}catch(i){E(X(e,i))}finally{O(!1)}}}function Na(){R||(E(""),A(i=>i.slice(1)))}if(a)return n.createElement("div",{className:"dsh-kdbx-shell"},n.createElement("style",null,$a),n.createElement("div",{className:"dsh-kdbx-panel"},n.createElement(ia,{icon:"shield",title:e("common.loading")})));if(l)return n.createElement("div",{className:"dsh-kdbx-shell"},n.createElement("style",null,$a),n.createElement("div",{className:"dsh-kdbx-panel"},n.createElement(ia,{icon:"warning",title:e("common.error"),hint:l}),n.createElement("div",{className:"dsh-kdbx-detail-footer"},n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",onClick:()=>{s(""),r(!0),Promise.all([Ee(),le()]).catch(i=>s(X(e,i))).finally(()=>r(!1))}},e("common.retry")))));let Va=n.createElement(n.Fragment,null,n.createElement("div",{className:"dsh-kdbx-sidebar-head"},n.createElement("span",{className:"dsh-kdbx-sidebar-head-title"},e("files.title")),n.createElement("span",{className:"dsh-kdbx-sidebar-head-path",title:ue},ue),N?n.createElement("div",{className:"dsh-kdbx-workspace-empty",role:"alert"},N):null),n.createElement("div",{className:"dsh-kdbx-filelist","aria-label":e("files.title")},ye&&xe.length===0?n.createElement("div",{className:"dsh-kdbx-workspace-empty"},e("files.loading")):ge.length===0&&xe.length>0?n.createElement("div",{className:"dsh-kdbx-filelist-empty"},n.createElement("span",null,e("files.allHidden")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",onClick:ua},e("files.restore",{count:V.size}))):ge.length===0?n.createElement("div",{className:"dsh-kdbx-workspace-empty"},e("files.empty")):ge.map(i=>{let C=ie.find(Y=>Y.path===i.path),P=!!(c&&c.path===i.path||M&&M.path===i.path),G=i.source==="plugin"?`${i.fileName} · ${e("files.plugin")}`:i.relative||i.fileName;return n.createElement("div",{className:"dsh-kdbx-file-rowwrap","data-current":P?"true":void 0,key:i.path,onContextMenu:Y=>Xe(Y,i)},n.createElement("button",{type:"button",className:"dsh-kdbx-file-row",title:i.path,onClick:()=>{oe(C?`open:${C.id}`:`host:${i.path}`)}},n.createElement(D,{name:C?"unlock":"file",size:13}),n.createElement("span",{className:"dsh-kdbx-file-row-name"},G)),n.createElement("button",{type:"button",className:"dsh-kdbx-file-row-menu",title:e("files.moreActions"),"aria-label":`${e("files.moreActions")} ${i.fileName}`,"aria-haspopup":"menu","aria-expanded":te&&te.file.path===i.path?"true":void 0,onClick:Y=>Xe(Y,i)},n.createElement(D,{name:"more",size:14})))})));return n.createElement("div",{className:"dsh-kdbx-shell"},n.createElement("style",null,$a),n.createElement("div",{className:"dsh-kdbx-panel"},n.createElement("header",{className:"dsh-kdbx-globalbar"},n.createElement("div",{className:"dsh-kdbx-global-heading"},n.createElement("span",{className:"dsh-kdbx-global-icon","aria-hidden":"true"},n.createElement(D,{name:"shield",size:18})),n.createElement("span",{className:"dsh-kdbx-global-title"},e("panel.title"))),n.createElement("div",{className:"dsh-kdbx-global-actions"},n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",title:e("files.refreshTitle",{root:ue}),disabled:ye,onClick:()=>{le()}},n.createElement(D,{name:"refresh",size:12})," ",e("files.discover")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:W,onClick:()=>{ae()}},W?n.createElement(He,{label:e("files.uploading")}):n.createElement(n.Fragment,null,n.createElement(D,{name:"upload",size:12})," ",e("files.upload"))),V.size>0?n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",onClick:ua},e("files.restore",{count:V.size})):null,n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",title:e("settings.pluginTitle"),onClick:()=>$e(!0)},n.createElement(D,{name:"settings",size:12})," ",e("toolbar.settings")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-global-newvault",onClick:()=>{Fe()}},n.createElement(D,{name:"plus",size:12})," ",e("panel.newVaultAction")))),c?n.createElement(Sr,{key:c.id,tt:e,vault:c,config:p,onVaultChange:Te,onLocked:se,onQueueDownload:We,notify:re,draftGuardRef:J,sidebarHeader:Va}):n.createElement("div",{className:"dsh-kdbx-app dsh-kdbx-locked"},n.createElement("aside",{className:"dsh-kdbx-sidebar dsh-kdbx-filesidebar"},Va),n.createElement("aside",{className:"dsh-kdbx-sidebar dsh-kdbx-entrysidebar"},n.createElement(ia,{icon:"key",title:e("panel.unlockTitle"),hint:e("files.chooseHint")})),n.createElement("main",{className:"dsh-kdbx-main"},n.createElement(Nr,{tt:e,config:p,initialError:k,initialLocalFile:q,initialHostTarget:M,createMode:Ie,onOpened:B}))),Be?n.createElement(da,{title:e("download.title"),onClose:Na,tt:e,footer:n.createElement(n.Fragment,null,n.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:R,onClick:Na},e("download.close")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:R,onClick:()=>{Ye()}},R?n.createElement(He,{label:e("common.saving")}):e("download.save")))},j?n.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},j):null,n.createElement("p",{className:"dsh-kdbx-confirm-text"},Be.message||e("download.vaultHint",{name:Be.fileName})),n.createElement("div",{className:"dsh-kdbx-file-card"},n.createElement("span",{className:"dsh-kdbx-file-icon"},n.createElement(D,{name:"download",size:17})),n.createElement("div",{className:"dsh-kdbx-file-meta"},n.createElement("strong",null,Be.fileName),n.createElement("span",null,e("local.deviceFile"))))):null,pe?n.createElement(yr,{tt:e,config:p,onConfigChange:m,notify:re,onClose:()=>$e(!1)}):null,te?n.createElement("div",{className:"dsh-kdbx-menu-layer",onMouseDown:i=>{i.target===i.currentTarget&&ze(null)},onContextMenu:i=>{i.preventDefault(),ze(null)}},n.createElement("div",{className:"dsh-kdbx-menu",role:"menu",style:{left:te.x,top:te.y}},n.createElement("button",{type:"button",role:"menuitem",className:"dsh-kdbx-menu-item",onClick:()=>{Ue(te.file.path),ze(null)}},n.createElement(D,{name:"close",size:14}),n.createElement("span",null,e("files.remove"))),n.createElement("button",{type:"button",role:"menuitem",className:"dsh-kdbx-menu-item","data-danger":"true",onClick:()=>{ea(te.file)}},n.createElement(D,{name:"trash",size:14}),n.createElement("span",null,e("files.deleteFile"))))):null,qe,n.createElement(cr,{message:w})))}var Tr="dsh-kdbx",Pr=["slots","locale"];function Hr(e){e.effect(()=>e.locale.register(Ba,{zh:wr,en:Er}),"dsh-kdbx: dictionaries");let a=e.locale.bind(Ba),r=Kt(a);e.effect(()=>e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:"dsh-kdbx",order:22,label:()=>a("panel.title"),locale:Ba},({size:l})=>n.createElement(D,{name:"key",size:typeof l=="number"?l:16}))),"dsh-kdbx: sidebar entry"),e.effect(()=>e.slots.inject("main",()=>e.slots.register({name:"main",key:"dsh-kdbx",locale:Ba},()=>n.createElement(zr,{tt:r}))),"dsh-kdbx: main panel")}return Aa.exports}});

}).call(typeof window !== "undefined" ? window : this);