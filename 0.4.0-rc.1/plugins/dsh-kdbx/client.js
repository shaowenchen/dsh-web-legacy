(function(){
window.__ModuleLoader__.load({id:"dsh-kdbx",factory(xa){var Aa={exports:{}},Un=Aa.exports,Ct=Object.create,ka=Object.defineProperty,Dt=Object.getOwnPropertyDescriptor,Bt=Object.getOwnPropertyNames,Nt=Object.getPrototypeOf,At=Object.prototype.hasOwnProperty,St=(e,a)=>{for(var n in a)ka(e,n,{get:a[n],enumerable:!0})},qa=(e,a,n,l)=>{if(a&&typeof a=="object"||typeof a=="function")for(let s of Bt(a))!At.call(e,s)&&s!==n&&ka(e,s,{get:()=>a[s],enumerable:!(l=Dt(a,s))||l.enumerable});return e},ga=(e,a,n)=>(n=e!=null?Ct(Nt(e)):{},qa(a||!e||!e.__esModule?ka(n,"default",{value:e,enumerable:!0}):n,e)),zt=e=>qa(ka({},"__esModule",{value:!0}),e),Wa={};St(Wa,{apply:()=>Sn,inject:()=>An,name:()=>Nn}),Aa.exports=zt(Wa);var r=ga(xa("react"),1),Tt="api/dsh.kdbx",fa=["Title","UserName","Password","URL","Notes"],Ht={"invalid-credentials":"errors.invalidCredentials","vault-locked":"errors.locked","file-exists":"errors.fileExists","file-changed":"errors.fileChanged","file-not-found":"errors.fileNotFound","not-kdbx":"errors.notKdbx","unsupported-format":"errors.unsupported","unsupported-feature":"errors.unsupported","file-corrupt":"errors.corrupt","invalid-keyfile":"errors.keyfile","too-large":"errors.tooLarge","path-not-allowed":"errors.pathNotAllowed","raw-password-disabled":"errors.rawPasswordDisabled","reveal-disabled":"errors.revealDisabled","mutations-disabled":"errors.mutationsDisabled","entry-not-found":"errors.notFound","group-not-found":"errors.notFound","attachment-not-found":"errors.notFound","custom-icon-not-found":"errors.notFound","too-many-vaults":"errors.tooManyVaults","vault-dirty":"errors.vaultDirty","local-write-failed":"errors.localWriteFailed","local-permission":"errors.localWritePermission","local-picker-failed":"errors.localPickerFailed","local-read-failed":"errors.localReadFailed"};function Pt(e,a){let n=typeof e=="string"?e:"";if(!a||typeof a!="object")return n;for(let[l,s]of Object.entries(a))n=n.split(`{${l}}`).join(s==null?"":String(s));return n}function Rt(e){return(a,n)=>{let l;try{l=typeof e=="function"?e(a):void 0}catch{l=void 0}return(l==null||l==="")&&(l=a),Pt(l,n)}}function O(e,a){let n=a&&typeof a=="object"?a.code:void 0,l=a instanceof Error?a.message:String(a!=null?a:"");if(n==="attachment-exists")return e("entry.attachmentExisting");let s=n?Ht[n]:void 0;return s?e(s,{message:l}):/key file|keyfile/i.test(l)?e("errors.keyfile"):/not a KDBX|BadSignature/i.test(l)?e("errors.notKdbx"):/password|InvalidKey|credential/i.test(l)&&/incorrect|invalid/i.test(l)?e("errors.invalidCredentials"):e("errors.generic",{message:l})}async function T(e,a={}){let n;try{n=await fetch(Tt,{method:"POST",credentials:"same-origin",headers:{"content-type":"application/json",accept:"application/json"},body:JSON.stringify({op:e,...a})})}catch(s){throw Object.assign(new Error(s instanceof Error?s.message:"Network request failed"),{code:"network"})}let l;try{l=await n.json()}catch{l=void 0}if(!n.ok||!l||l.ok===!1){let s=new Error(l&&typeof l.error=="string"?l.error:`Request failed (${n.status})`);throw s.code=l&&typeof l.code=="string"?l.code:"http-failed",s.details=l&&l.details,s.status=n.status,s}return l}function R(e){if(!e||typeof e!="object"||Array.isArray(e))return e;let{ok:a,...n}=e;return n}function Ja(e){return[...new Set(String(e||"").split(/[,;]/).map(a=>a.trim()).filter(Boolean))]}function Kt(e){if(!e)return"";let a=new Date(e);if(Number.isNaN(a.getTime()))return"";let n=l=>String(l).padStart(2,"0");return`${a.getFullYear()}-${n(a.getMonth()+1)}-${n(a.getDate())}T${n(a.getHours())}:${n(a.getMinutes())}`}function Mt(e){if(!e)return null;let a=new Date(e);return Number.isNaN(a.getTime())?null:a.toISOString()}function Sa(e){if(!e)return"";let a=new Date(e);if(Number.isNaN(a.getTime()))return"";try{return a.toLocaleString()}catch{return a.toISOString()}}function ya(e){let a=Number(e);return!Number.isFinite(a)||a<0?"":a<1024?`${a} B`:a<1024*1024?`${Math.round(a/1024*10)/10} KiB`:`${Math.round(a/1024/1024*10)/10} MiB`}function da(e,a){return(typeof(a==null?void 0:a.title)=="string"?a.title:"").trim()?a.title:(typeof(a==null?void 0:a.username)=="string"?a.username:"").trim()?a.username:(typeof(a==null?void 0:a.url)=="string"?a.url:"").trim()?a.url:e("entry.untitled")}function Lt(e,a){for(let n of[e==null?void 0:e.username,e==null?void 0:e.url])if(typeof n=="string"&&!(!n.trim()||n===a))return n;return"—"}async function _a(e){if(typeof navigator<"u"&&navigator.clipboard&&navigator.clipboard.writeText)try{return await navigator.clipboard.writeText(e),!0}catch{}try{let a=document.createElement("textarea");a.value=e,a.setAttribute("readonly",""),a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select();let n=document.execCommand("copy");return document.body.removeChild(a),n}catch{return!1}}function Ya(e){return new Promise((a,n)=>{let l=new FileReader;l.onerror=()=>n(l.error||new Error("Could not read the file")),l.onload=()=>{let s=typeof l.result=="string"?l.result:"",b=s.indexOf(",");a(b>=0?s.slice(b+1):s)},l.readAsDataURL(e)})}function Za(e){let a=atob(String(e||"")),n=new Uint8Array(a.length);for(let l=0;l<a.length;l+=1)n[l]=a.charCodeAt(l);return n}function wa(e,a){let n=Za(a),l=new Blob([n]),s=URL.createObjectURL(l),b=document.createElement("a");b.href=s,b.download=e,b.rel="noopener",document.body.appendChild(b),b.click(),b.remove(),setTimeout(()=>URL.revokeObjectURL(s),1e4)}function Qa(e,a){if(!e||!a)return null;if(e.id===a)return e;for(let n of e.groups||[]){let l=Qa(n,a);if(l)return l}return null}function It(e,a){var n,l,s,b;return a?a.algorithm==="AES-KDF"?e("settings.kdfSummaryAes",{rounds:(n=a.rounds)!=null?n:0}):e("settings.kdfSummaryArgon",{algorithm:a.algorithm||"unknown",memory:(l=a.memoryMiB)!=null?l:"?",iterations:(s=a.iterations)!=null?s:"?",parallelism:(b=a.parallelism)!=null?b:"?"}):""}function et(e,a){if(!a||a.agentTools===!1)return e("panel.agentToolsDisabled");let n=l=>e(l?"common.on":"common.off");return e("panel.agentAccessSummary",{reveal:n(a.allowAgentReveal),mutations:n(a.allowAgentMutations),passwordArgs:n(a.allowPasswordInTools)})}var Ut=ga(xa("react"),1),{useCallback:at,useSyncExternalStore:Ot}=Ut,ia=new Map,za=new Set;function tt(){for(let e of[...za])try{e()}catch{}}function Ue(e,a){let n=new Error(a||e);return n.code=e,n}function nt(e){return e?{code:typeof e.code=="string"&&e.code?e.code:"local-write-failed",message:e instanceof Error?e.message:String(e)}:null}function Ta(){if(typeof window>"u")return!1;let e=typeof navigator<"u"?String(navigator.userAgent||""):"";if(/Android|iPhone|iPad|iPod|Mobile|HarmonyOS/i.test(e)||typeof navigator<"u"&&navigator.userAgentData&&navigator.userAgentData.mobile)return!0;try{if(typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches)return!0}catch{}return!1}function jt(){return typeof window<"u"&&typeof window.showOpenFilePicker=="function"&&!Ta()}function rt(){return typeof window<"u"&&typeof window.showSaveFilePicker=="function"&&!Ta()}function Xt({accept:e,multiple:a=!1}={}){return new Promise((n,l)=>{if(typeof document>"u"||!document.body){l(Ue("local-picker-failed","The browser file picker is unavailable"));return}let s=document.createElement("input");s.type="file",s.style.position="fixed",s.style.left="-10000px",s.style.top="0",s.style.width="1px",s.style.height="1px",s.style.opacity="0",e&&(s.accept=e),s.multiple=!!a;let b=!1,h=null,k=()=>{let x=s.files&&s.files[0];return x?{fileName:x.name,file:x,handle:null}:null},f=()=>{h&&clearTimeout(h),h=setTimeout(()=>{let x=k();m(x||null)},500)},p=()=>{h&&clearTimeout(h),typeof window<"u"&&window.removeEventListener("focus",f),s.remove()},m=x=>{b||(b=!0,p(),n(x))};s.addEventListener("change",()=>{m(k())}),s.addEventListener("cancel",()=>m(null)),document.body.appendChild(s),typeof window<"u"&&window.addEventListener("focus",f);try{s.click()}catch(x){m(null),l(Ue("local-picker-failed",x instanceof Error?x.message:String(x)))}})}function lt(e,a){if(!(!Array.isArray(a)||a.length===0))return[{description:e||"Files",accept:{"application/octet-stream":a}}]}async function st(e){if(!e||typeof e.queryPermission!="function")return;let a=await e.queryPermission({mode:"readwrite"});if(a!=="granted"&&typeof e.requestPermission=="function"&&(a=await e.requestPermission({mode:"readwrite"})),a!=="granted")throw Ue("local-permission","Write permission for the local file was denied")}async function aa({description:e,extensions:a,writable:n=!1,multiple:l=!1}={}){if(jt())try{let b={multiple:!!l,excludeAcceptAllOption:!1};n&&(b.mode="readwrite");let h=lt(e,a);h&&(b.types=h);let k=await window.showOpenFilePicker(b),f=l?k:[k[0]],p=[];for(let m of f){if(!m)continue;let x;try{x=await m.getFile()}catch(g){throw Ue("local-read-failed",g instanceof Error?g.message:String(g))}let w=m;if(n)try{await st(m)}catch{w=null}p.push({fileName:m.name||x.name,file:x,handle:w})}return l?p:p[0]||null}catch(b){if(b&&b.name==="AbortError")return null;if(b&&b.code)throw b;if(!(b&&["TypeError","SecurityError","NotSupportedError","NotAllowedError"].includes(b.name)))throw Ue("local-picker-failed",b instanceof Error?b.message:String(b))}let s=!Ta()&&Array.isArray(a)&&a.length>0?a.join(","):void 0;try{return await Xt({accept:s,multiple:l})}catch(b){throw b&&b.code?b:Ue("local-picker-failed",b instanceof Error?b.message:String(b))}}async function $t({suggestedName:e,description:a,extensions:n}={}){if(!rt())return null;try{let l={suggestedName:e||"vault.kdbx"},s=lt(a,n);s&&(l.types=s);let b=await window.showSaveFilePicker(l);return{fileName:b.name,handle:b}}catch(l){if(l&&l.name==="AbortError"||l&&["TypeError","SecurityError","NotSupportedError"].includes(l.name))return null;throw Ue("local-picker-failed",l instanceof Error?l.message:String(l))}}async function Ye(e){try{return await Ya(e)}catch(a){throw Ue("local-read-failed",a instanceof Error?a.message:String(a))}}async function Vt(e){if(!e||typeof e.getFile!="function")return null;let a=!0;try{if(typeof e.requestPermission=="function"){let n=await e.requestPermission({mode:"readwrite"});if(a=n==="granted",!a&&(n=await e.requestPermission({mode:"read"}),n!=="granted"))return null}else if(typeof e.queryPermission=="function"){let n=await e.queryPermission({mode:"readwrite"});if(a=n==="granted",!a&&(n=await e.queryPermission({mode:"read"}),n!=="granted"))return null}return{file:await e.getFile(),handle:a?e:null}}catch{return null}}async function Ha(e,a){var n;if(!e||typeof e.createWritable!="function")throw Ue("local-write-failed","The local file is not writable");try{await st(e);let l=Za(a),s=await e.createWritable();try{await s.write(new Blob([l])),await s.close()}catch(b){try{await((n=s.abort)==null?void 0:n.call(s))}catch{}throw b}}catch(l){if(l&&l.code)throw l;let s=l&&l.name;throw s==="NotAllowedError"||s==="SecurityError"?Ue("local-permission","Write permission for the local file was denied"):Ue("local-write-failed",l instanceof Error?l.message:String(l))}}function We(e){return ia.get(e)||null}function Gt(e){return za.add(e),()=>za.delete(e)}function je(e,a={}){if(!e)return null;let n={...ia.get(e)||{id:e,fileName:"vault.kdbx",handle:null,needsDownload:!1,lastError:null,lastSyncedAt:null},...a,id:e};return ia.set(e,n),tt(),n}function dt(e,{fileName:a,handle:n,needsDownload:l}={}){var b;if(!e)return null;let s=ia.get(e);return je(e,{fileName:a||(s==null?void 0:s.fileName)||"vault.kdbx",handle:n!==void 0?n:(b=s==null?void 0:s.handle)!=null?b:null,...l!==void 0?{needsDownload:!!l}:{}})}function oa(e){e&&ia.delete(e)&&tt()}function it(e){let a=at(l=>Gt(l),[]),n=at(()=>We(e),[e]);return Ot(a,n,()=>null)}async function ot(e,a,n){let l=We(e);if(l){if(!l.handle){je(e,{fileName:a&&a.fileName||l.fileName,needsDownload:!0});return}try{let s=n&&typeof n=="object"?n:null;(!s||typeof s.dataBase64!="string")&&(s=R(await T("exportBytes",{vault:e}))),await Ha(l.handle,s.dataBase64),je(e,{fileName:s.fileName||l.fileName,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()})}catch(s){je(e,{needsDownload:!0,lastError:nt(s)})}}}async function Se(e,{force:a=!1}={}){let n=We(e),l=R(await T("save",{vault:e,force:!!a,...n&&n.handle?{includeData:!0}:{}})),{exported:s,...b}=l;return await ot(e,b,s),b}async function Pa(e){await ot(e,null,null)}async function qt(e,{force:a=!1}={}){let n=We(e),l=R(await T("save",{vault:e,force:!!a})),s=R(await T("exportBytes",{vault:e,force:!!a})),b=s.fileName||(n==null?void 0:n.fileName)||l.fileName||"vault.kdbx";if(n&&n.handle)try{await Ha(n.handle,s.dataBase64),je(e,{fileName:b,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()})}catch(h){throw je(e,{needsDownload:!0,lastError:nt(h)}),h}else wa(b,s.dataBase64),n&&je(e,{fileName:b,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()});return{info:l,fileName:b}}async function Wt(e,{force:a=!1}={}){let n=We(e),l=R(await T("save",{vault:e,force:!!a})),s=R(await T("exportBytes",{vault:e,force:!!a})),b=s.fileName||(n==null?void 0:n.fileName)||l.fileName||"vault.kdbx";return wa(b,s.dataBase64),n&&je(e,{fileName:b,...n.handle?{}:{needsDownload:!1,lastError:null}}),{info:l,fileName:b}}async function ut(e,{force:a=!0}={}){let n=We(e),l,s=null;if(n&&n.handle)try{l=await n.handle.getFile()}catch(k){throw Ue("local-read-failed",k instanceof Error?k.message:String(k))}else{let k=await aa({description:"KDBX",extensions:[".kdbx"],writable:!0});if(!k)return null;l=k.file,s=k.handle||null}let b=await Ye(l),h=R(await T("reloadUploaded",{vault:e,dataBase64:b,force:!!a}));return je(e,{fileName:l.name||(n==null?void 0:n.fileName)||h.fileName,handle:s||(n==null?void 0:n.handle)||null,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()}),h}var ct="dsh-kdbx.recents.v2",pt="dsh-kdbx.hidden-files.v1",bt="dsh-kdbx.auto-lock-minutes.v1",Jt="dsh-kdbx",va="file-handles",Xe,Ra;function ht(){try{if(typeof window>"u"||!window.localStorage)return[];let e=JSON.parse(window.localStorage.getItem(pt)||"[]");return Array.isArray(e)?[...new Set(e.filter(a=>typeof a=="string"&&a.trim()!==""))]:[]}catch{return[]}}function Ea(e){let a=[...new Set((Array.isArray(e)?e:[]).filter(n=>typeof n=="string"&&n.trim()!==""))];try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(pt,JSON.stringify(a))}catch{}return a}function _t(){try{if(typeof window>"u"||!window.localStorage)return null;let e=window.localStorage.getItem(bt);if(e===null||e==="")return null;let a=Number(e);return!Number.isInteger(a)||a<0||a>1440?null:a}catch{return null}}function Yt(e){let a=Number(e);if(!Number.isInteger(a)||a<0||a>1440)return!1;try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(bt,String(a))}catch{}return!0}function Zt(){try{if(typeof crypto<"u"&&typeof crypto.randomUUID=="function")return crypto.randomUUID()}catch{}return`r-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function Qt(e){if(!e||typeof e!="object"||typeof e.id!="string"||!e.id.trim()||typeof e.fileName!="string"||!e.fileName.trim())return null;let a=typeof e.lastOpenedAt=="string"?e.lastOpenedAt:null,n=Number(e.size),l=typeof e.hostPath=="string"&&e.hostPath.trim()?e.hostPath.trim():null,s=typeof e.hostKeyFile=="string"&&e.hostKeyFile.trim()?e.hostKeyFile.trim():null;return{id:e.id,fileName:e.fileName,name:typeof e.name=="string"?e.name:"",size:Number.isFinite(n)&&n>=0?n:null,lastOpenedAt:a,hostPath:l,hostKeyFile:s}}function Ka(){if(Xe)return Xe;try{if(typeof window>"u"||!window.localStorage)return Xe=[],Xe;let e=window.localStorage.getItem(ct);if(!e)return Xe=[],Xe;let a=JSON.parse(e),n=Array.isArray(a)?a.map(Qt).filter(Boolean):[];n.sort((l,s)=>String(s.lastOpenedAt||"").localeCompare(String(l.lastOpenedAt||""))),Xe=n.slice(0,10)}catch{Xe=[]}return Xe}function mt(e){Xe=e.slice(0,10);try{if(typeof window>"u"||!window.localStorage)return;window.localStorage.setItem(ct,JSON.stringify(Xe))}catch{}}function en(){return typeof indexedDB>"u"?Promise.resolve(null):(Ra||(Ra=new Promise(e=>{try{let a=indexedDB.open(Jt,1);a.onupgradeneeded=()=>{let n=a.result;n.objectStoreNames.contains(va)||n.createObjectStore(va)},a.onsuccess=()=>{let n=a.result;n.onversionchange=()=>{try{n.close()}catch{}},e(n)},a.onerror=()=>e(null),a.onblocked=()=>e(null)}catch{e(null)}})),Ra)}async function Ma(e,a){let n=await en();return n?new Promise(l=>{try{let s=n.transaction(va,e),b=s.objectStore(va),h=a(b),k=null;h&&(h.onsuccess=()=>{var f;k=(f=h.result)!=null?f:null}),s.oncomplete=()=>l(e==="readonly"?k:!0),s.onerror=()=>l(null),s.onabort=()=>l(null)}catch{l(null)}}):null}function La(e){return Ma("readonly",a=>a.get(e))}async function an(e,a){await Ma("readwrite",n=>n.put(a,e))}async function xt(e){await Ma("readwrite",a=>a.delete(e))}async function tn(){let e=Ka(),a=[];for(let n of e){let l=n.hostPath?null:await La(n.id);a.push({...n,handle:l||null})}return a}async function Ia({id:e,fileName:a,name:n,size:l,handle:s,hostPath:b,hostKeyFile:h}={}){let k=typeof a=="string"&&a.trim()?a.trim():"vault.kdbx",f=typeof b=="string"&&b.trim()?b.trim():null,p=h!==void 0,m=typeof h=="string"&&h.trim()?h.trim():null,x=[...Ka()],w=-1;if(typeof e=="string"&&e&&(w=x.findIndex(v=>v.id===e)),w<0&&f&&(w=x.findIndex(v=>v.hostPath===f)),w<0)if(s){for(let v=0;v<x.length;v+=1){if(x[v].hostPath)continue;let U=await La(x[v].id);if(U)try{if(U===s||typeof U.isSameEntry=="function"&&await U.isSameEntry(s)){w=v;break}}catch{}}if(w<0){let v=x.findIndex(U=>!U.hostPath&&U.fileName===k);v>=0&&(await La(x[v].id)||(w=v))}}else w=x.findIndex(v=>!v.hostPath&&v.fileName===k);let g;w>=0?(g=x[w].id,x.splice(w,1)):typeof e=="string"&&e?g=e:g=Zt();let B=Number(l),c={id:g,fileName:k,name:typeof n=="string"?n:"",size:Number.isFinite(B)&&B>=0?B:null,lastOpenedAt:new Date().toISOString(),...f?{hostPath:f}:{},...f&&p?{hostKeyFile:m}:{}};x.unshift(c);let N=x.slice(0,10),te=x.slice(10);mt(N);for(let v of te)await xt(v.id);return s&&await an(g,s),{...c,handle:s||null}}function nn(e,a){let n=typeof e=="string"&&e.trim()?e.trim():"";if(!n)return!1;let l=typeof a=="string"&&a.trim()?a.trim():null,s=!1,b=Ka().map(h=>h.hostPath!==n||(h.hostKeyFile||null)===l?h:(s=!0,{...h,hostKeyFile:l}));return s&&mt(b),s}async function rn(e){e&&await xt(e)}var t=ga(xa("react"),1),d=ga(xa("react"),1),{useCallback:kt,useEffect:ln,useId:sn,useRef:Ua,useState:dn}=d,ua=[],H={fill:"none",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"},gt={key:d.createElement(d.Fragment,null,d.createElement("circle",{cx:"8",cy:"15",r:"4",...H}),d.createElement("path",{d:"M11 12 20 3M16 7l2 2M18 5l2 2",...H})),shield:d.createElement(d.Fragment,null,d.createElement("path",{d:"M12 3 19 6v6c0 4-3 7-7 9-4-2-7-5-7-9V6Z",...H}),d.createElement("path",{d:"m9 12 2 2 4-4",...H})),folder:d.createElement(d.Fragment,null,d.createElement("path",{d:"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",...H})),folderOpen:d.createElement(d.Fragment,null,d.createElement("path",{d:"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v2H3Z",...H}),d.createElement("path",{d:"M3 11h18l-2 8H5Z",...H})),trash:d.createElement(d.Fragment,null,d.createElement("path",{d:"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6",...H})),lock:d.createElement(d.Fragment,null,d.createElement("rect",{x:"4",y:"10",width:"16",height:"11",rx:"2",...H}),d.createElement("path",{d:"M8 10V7a4 4 0 0 1 8 0v3",...H})),unlock:d.createElement(d.Fragment,null,d.createElement("rect",{x:"4",y:"10",width:"16",height:"11",rx:"2",...H}),d.createElement("path",{d:"M8 10V7a4 4 0 0 1 7-2.6",...H})),save:d.createElement(d.Fragment,null,d.createElement("path",{d:"M5 3h11l3 3v15H5Z",...H}),d.createElement("path",{d:"M8 3v6h8V3M8 21v-7h8v7",...H})),plus:d.createElement("path",{d:"M12 5v14M5 12h14",...H}),minus:d.createElement("path",{d:"M5 12h14",...H}),search:d.createElement(d.Fragment,null,d.createElement("circle",{cx:"11",cy:"11",r:"7",...H}),d.createElement("path",{d:"m20 20-4-4",...H})),copy:d.createElement(d.Fragment,null,d.createElement("rect",{x:"8",y:"8",width:"12",height:"12",rx:"2",...H}),d.createElement("path",{d:"M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2",...H})),eye:d.createElement(d.Fragment,null,d.createElement("path",{d:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z",...H}),d.createElement("circle",{cx:"12",cy:"12",r:"3",...H})),eyeOff:d.createElement(d.Fragment,null,d.createElement("path",{d:"M3 3l18 18M10.6 5.2A10.7 10.7 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3 3.8M6.2 6.4A17 17 0 0 0 2 12s4 7 10 7c1.3 0 2.5-.3 3.6-.8",...H}),d.createElement("path",{d:"M9.9 9.9a3 3 0 0 0 4.2 4.2",...H})),download:d.createElement(d.Fragment,null,d.createElement("path",{d:"M12 3v12M7 10l5 5 5-5M4 21h16",...H})),upload:d.createElement(d.Fragment,null,d.createElement("path",{d:"M12 21V9M7 14l5-5 5 5M4 3h16",...H})),close:d.createElement("path",{d:"M6 6l12 12M18 6 6 18",...H}),more:d.createElement(d.Fragment,null,d.createElement("circle",{cx:"5",cy:"12",r:"1.5",fill:"currentColor"}),d.createElement("circle",{cx:"12",cy:"12",r:"1.5",fill:"currentColor"}),d.createElement("circle",{cx:"19",cy:"12",r:"1.5",fill:"currentColor"})),settings:d.createElement(d.Fragment,null,d.createElement("circle",{cx:"12",cy:"12",r:"3",...H}),d.createElement("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1",...H})),back:d.createElement("path",{d:"M15 5l-7 7 7 7",...H}),chevronRight:d.createElement("path",{d:"M9 6l6 6-6 6",...H}),chevronDown:d.createElement("path",{d:"M6 9l6 6 6-6",...H}),file:d.createElement(d.Fragment,null,d.createElement("path",{d:"M6 3h8l4 4v14H6Z",...H}),d.createElement("path",{d:"M14 3v4h4",...H}),d.createElement("path",{d:"M9 12h6M9 16h6",...H})),clock:d.createElement(d.Fragment,null,d.createElement("circle",{cx:"12",cy:"12",r:"9",...H}),d.createElement("path",{d:"M12 7v5l3 2",...H})),info:d.createElement(d.Fragment,null,d.createElement("circle",{cx:"12",cy:"12",r:"9",...H}),d.createElement("path",{d:"M12 11v6",...H}),d.createElement("circle",{cx:"12",cy:"8",r:"1",fill:"currentColor"})),refresh:d.createElement(d.Fragment,null,d.createElement("path",{d:"M20 12a8 8 0 1 1-2.3-5.7M20 3v5h-5",...H})),warning:d.createElement(d.Fragment,null,d.createElement("path",{d:"M12 3 2 21h20Z",...H}),d.createElement("path",{d:"M12 9v5",...H}),d.createElement("circle",{cx:"12",cy:"17.5",r:"1",fill:"currentColor"})),eyeKey:d.createElement(d.Fragment,null,d.createElement("circle",{cx:"7",cy:"16",r:"4",...H}),d.createElement("path",{d:"M10 13 21 2M16 7l2 2M18 5l2 2",...H})),home:d.createElement(d.Fragment,null,d.createElement("path",{d:"M3 11 12 3l9 8M5 10v10h5v-6h4v6h5V10",...H})),arrowUp:d.createElement("path",{d:"M12 19V5M6 11l6-6 6 6",...H})};function C({name:e,size:a=16,className:n}){return d.createElement("svg",{className:n,width:a,height:a,viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},gt[e]||gt.key)}function ft(e){return e?[...e.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter(a=>!a.hasAttribute("disabled")&&a.getAttribute("aria-hidden")!=="true"):[]}function na({title:e,children:a,footer:n,onClose:l,wide:s=!1,tt:b}){let h=Ua(null),k=Ua(l);k.current=l;let f=sn();return ln(()=>{let p=typeof document<"u"?document.activeElement:null,m=h.current;if(!m)return;ua.push(f);let x=m.querySelector("[data-autofocus]")||ft(m)[0];x&&typeof x.focus=="function"&&x.focus();let w=g=>{var te;if(ua[ua.length-1]!==f)return;if(g.key==="Escape"){g.preventDefault(),g.stopPropagation(),(te=k.current)==null||te.call(k);return}if(g.key!=="Tab")return;let B=ft(m);if(B.length===0){g.preventDefault();return}let c=B[0],N=B[B.length-1];g.shiftKey&&document.activeElement===c?(g.preventDefault(),N.focus()):!g.shiftKey&&document.activeElement===N&&(g.preventDefault(),c.focus())};return document.addEventListener("keydown",w,!0),()=>{document.removeEventListener("keydown",w,!0);let g=ua.lastIndexOf(f);g>=0&&ua.splice(g,1),p&&typeof p.focus=="function"&&document.contains(p)&&p.focus()}},[]),d.createElement("div",{className:"dsh-kdbx-modal-layer",role:"presentation",onMouseDown:p=>{var m;p.target===p.currentTarget&&((m=k.current)==null||m.call(k))}},d.createElement("div",{ref:h,className:`dsh-kdbx-modal${s?" dsh-kdbx-modal-wide":""}`,role:"dialog","aria-modal":"true","aria-labelledby":f},d.createElement("header",{className:"dsh-kdbx-modal-header"},d.createElement("h2",{id:f,className:"dsh-kdbx-modal-title"},e),d.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn","aria-label":b?b("modal.close"):"Close",title:b?b("modal.close"):"Close",onClick:()=>{var p;return(p=k.current)==null?void 0:p.call(k)}},d.createElement(C,{name:"close",size:16}))),d.createElement("div",{className:"dsh-kdbx-modal-body"},a),n?d.createElement("footer",{className:"dsh-kdbx-modal-footer"},n):null))}function on({tt:e,title:a,message:n,confirmLabel:l,danger:s=!1,onConfirm:b,onCancel:h}){return d.createElement(na,{title:a||e("common.confirmTitle"),onClose:h,tt:e,footer:d.createElement(d.Fragment,null,d.createElement("button",{type:"button",className:"dsh-kdbx-btn","data-autofocus":!0,onClick:h},e("common.cancel")),d.createElement("button",{type:"button",className:`dsh-kdbx-btn ${s?"dsh-kdbx-btn-danger":"dsh-kdbx-btn-primary"}`,onClick:b},l||e("common.confirm")))},d.createElement("p",{className:"dsh-kdbx-confirm-text"},n))}function Fa(e){let[a,n]=dn(null),l=Ua(null),s=kt(k=>new Promise(f=>{l.current=f,n(k)}),[]),b=kt(k=>{let f=l.current;l.current=null,n(null),f&&f(k)},[]),h=a?d.createElement(on,{tt:e,...a,onConfirm:()=>b(!0),onCancel:()=>b(!1)}):null;return[s,h]}function un({message:e}){return e?d.createElement("div",{className:"dsh-kdbx-toast",role:"status","aria-live":"polite"},d.createElement(C,{name:"shield",size:15}),d.createElement("span",null,e)):null}function ze({label:e}){return d.createElement("span",{className:"dsh-kdbx-spinner-wrap",role:"status"},d.createElement("span",{className:"dsh-kdbx-spinner","aria-hidden":"true"}),e?d.createElement("span",null,e):null)}function ra({icon:e="key",title:a,hint:n}){return d.createElement("div",{className:"dsh-kdbx-empty"},d.createElement("div",{className:"dsh-kdbx-empty-icon"},d.createElement(C,{name:e,size:24})),d.createElement("div",{className:"dsh-kdbx-empty-title"},a),n?d.createElement("div",{className:"dsh-kdbx-empty-hint"},n):null)}function ae({label:e,hint:a,children:n}){return d.createElement("label",{className:"dsh-kdbx-field"},d.createElement("span",{className:"dsh-kdbx-field-label"},e),n,a?d.createElement("span",{className:"dsh-kdbx-field-hint"},a):null)}function ca({tt:e,label:a,value:n,detail:l,onChoose:s,onClear:b,chooseLabel:h,hint:k,prominent:f=!1,disabled:p=!1,readOnly:m=!1}){let x=n?String(n).split(/[\\/]/).pop():"";return d.createElement("div",{className:"dsh-kdbx-field"},d.createElement("span",{className:"dsh-kdbx-field-label"},a),n?d.createElement("div",{className:"dsh-kdbx-file-card","data-prominent":f?"true":void 0},d.createElement("span",{className:"dsh-kdbx-file-icon"},d.createElement(C,{name:"file",size:17})),d.createElement("div",{className:"dsh-kdbx-file-meta"},d.createElement("strong",{title:x},x),d.createElement("span",{title:l||n},l||n)),m?null:d.createElement("div",{className:"dsh-kdbx-file-actions"},d.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:p,onClick:s},e("common.change")),b?d.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("common.remove"),"aria-label":e("common.remove"),disabled:p,onClick:b},d.createElement(C,{name:"close",size:14})):null)):d.createElement("button",{type:"button",className:`dsh-kdbx-file-choose${f?" dsh-kdbx-file-choose-prominent":""}`,disabled:p,onClick:s},d.createElement(C,{name:"folder",size:17}),d.createElement("span",null,h)),k?d.createElement("span",{className:"dsh-kdbx-field-hint"},k):null)}function ta({checked:e,onChange:a,label:n,title:l}){return d.createElement("label",{className:"dsh-kdbx-switch",title:l},d.createElement("input",{type:"checkbox",role:"switch",checked:e,onChange:s=>a(s.target.checked)}),d.createElement("span",{className:"dsh-kdbx-switch-track","aria-hidden":"true"},d.createElement("span",null)),d.createElement("span",{className:"dsh-kdbx-switch-label"},n))}var{useCallback:cn,useEffect:Je,useRef:pa,useState:I}=t,pn=/^#[0-9a-fA-F]{6}$/;function ba(e){var n,l,s,b,h,k,f,p,m;let a=(Array.isArray(e.fields)?e.fields:[]).filter(x=>!fa.includes(x.name)).map((x,w)=>{var g;return{key:`${x.name||"field"}-${w}`,name:x.name,value:(g=x.value)!=null?g:"",protected:!!x.protected}});return{title:(n=e.title)!=null?n:"",username:(l=e.username)!=null?l:"",password:(s=e.password)!=null?s:"",url:(b=e.url)!=null?b:"",notes:(h=e.notes)!=null?h:"",tags:(e.tags||[]).join(", "),customFields:a,groupId:e.groupId||"",expires:!!e.expires,expiryTime:Kt(e.expiryTime),overrideUrl:(k=e.overrideUrl)!=null?k:"",icon:(f=e.icon)!=null?f:0,fgColor:(p=e.fgColor)!=null?p:"",bgColor:(m=e.bgColor)!=null?m:""}}async function yt(e,a,n,l){await _a(e)?n(a("common.copied")):l(a("common.copyFailed"))}function bn({tt:e,vault:a,entryId:n,notify:l}){let[s,b]=I(null),[h,k]=I(0),[f,p]=I(Date.now()),[m,x]=I(""),w=pa(!1),g=cn(async()=>{if(!w.current){w.current=!0;try{let N=R(await T("totp",{vault:a.id,entryId:n}));b(N),k(Date.now()+Math.max(0,Number(N.remaining)||0)*1e3),p(Date.now()),x("")}catch(N){x(O(e,N))}finally{w.current=!1}}},[a.id,n,e]);if(Je(()=>{g();let N=setInterval(()=>p(Date.now()),500);return()=>clearInterval(N)},[g]),Je(()=>{s&&f>=h&&g()},[f,h,s,g]),m)return t.createElement("section",{className:"dsh-kdbx-totp dsh-kdbx-totp-error","aria-label":e("totp.title")},t.createElement("div",{className:"dsh-kdbx-section-title"},t.createElement(C,{name:"clock",size:14})," ",e("totp.title")),t.createElement("div",{className:"dsh-kdbx-error-text"},e("totp.error",{message:m})));if(!s)return t.createElement("section",{className:"dsh-kdbx-totp","aria-label":e("totp.title")},t.createElement("div",{className:"dsh-kdbx-section-title"},t.createElement(C,{name:"clock",size:14})," ",e("totp.title")),t.createElement(ze,{label:e("common.loading")}));let B=Math.max(0,Math.ceil((h-f)/1e3)),c=Math.max(0,Math.min(100,B/Math.max(1,s.period)*100));return t.createElement("section",{className:"dsh-kdbx-totp","aria-label":e("totp.title")},t.createElement("div",{className:"dsh-kdbx-section-title"},t.createElement(C,{name:"clock",size:14}),t.createElement("span",null,e("totp.title")),s.issuer?t.createElement("span",{className:"dsh-kdbx-muted"},"· ",s.issuer):null),t.createElement("div",{className:"dsh-kdbx-totp-row"},t.createElement("span",{className:"dsh-kdbx-totp-code"},s.code),t.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("totp.copy"),"aria-label":e("totp.copy"),onClick:()=>{yt(s.code,e,l,l)}},t.createElement(C,{name:"copy",size:15})),t.createElement("span",{className:"dsh-kdbx-muted"},e("totp.remaining",{seconds:B}))),t.createElement("div",{className:"dsh-kdbx-progress",role:"progressbar","aria-valuemin":"0","aria-valuemax":"100","aria-valuenow":Math.round(c)},t.createElement("span",{style:{width:`${c}%`}})))}function hn({tt:e,vault:a,entry:n,groups:l,recycleId:s,recycleAvailable:b=!0,onChanged:h,onDeleted:k,notify:f,onOpenGenerator:p,onError:m,onBackToList:x,onDirtyChange:w,saveRef:g,deleteRef:B}){var de;let[c,N]=I(()=>ba(n)),[te,v]=I(!1),[U,ne]=I(!1),[Z,S]=I(""),[j,P]=I(!1),[M,ye]=I(null),[he,Be]=I(!1),[ue,Me]=I(""),[ge,W]=I(!1),D=pa(null),Y=pa(0),[X,He]=Fa(e),V=!!(s&&n.groupId===s),Le=V||!b,fe=JSON.stringify(c)!==JSON.stringify(ba(n));Je(()=>{typeof w=="function"&&w(fe)},[fe,w]),Je(()=>()=>{typeof w=="function"&&w(!1)},[w]);let se=o=>N(F=>({...F,...o})),Ie=()=>{Y.current+=1,N(o=>({...o,customFields:[...o.customFields,{key:`new-field-${Y.current}`,name:"",value:"",protected:!1}]}))},be=o=>{N(F=>({...F,customFields:F.customFields.filter((J,ie)=>ie!==o)}))},pe=(o,F)=>{N(J=>({...J,customFields:J.customFields.map((ie,Ae)=>Ae===o?{...ie,...F}:ie)}))};function Oe(){let o=[],F=new Set(fa);for(let L of c.customFields){let Q=L.name.trim();if(!Q){if(L.value!=="")return{error:e("entry.fieldNameRequired")};continue}if(fa.includes(Q))return{error:e("entry.standardField",{name:Q})};if(F.has(Q))return{error:e("entry.duplicateField",{name:Q})};F.add(Q),o.push({name:Q,value:L.value,protected:!!L.protected})}if(c.expires&&!c.expiryTime)return{error:e("entry.expiryRequired")};let J=Number(c.icon);if(!Number.isInteger(J)||J<0||J>68)return{error:e("entry.iconInvalid")};for(let L of[c.fgColor,c.bgColor]){let Q=L.trim();if(Q&&!pn.test(Q))return{error:e("settings.invalidColor")}}let ie=new Set(o.map(L=>L.name)),Ae=(n.fields||[]).map(L=>L.name).filter(L=>!fa.includes(L)).filter(L=>!ie.has(L)),_={fields:[{name:"Title",value:c.title},{name:"UserName",value:c.username},{name:"Password",value:c.password},{name:"URL",value:c.url},{name:"Notes",value:c.notes},...o],removeFields:Ae,tags:Ja(c.tags),expires:!!c.expires,expiryTime:c.expiryTime?Mt(c.expiryTime):null,overrideUrl:c.overrideUrl.trim()||null,icon:J,fgColor:c.fgColor.trim()||null,bgColor:c.bgColor.trim()||null};return c.groupId&&c.groupId!==n.groupId&&(_.groupId=c.groupId),{patch:_}}async function re(){if(U)return!1;S("");let o=Oe();if(o.error)return S(o.error),!1;ne(!0);try{let F=R(await T("updateEntry",{vault:a.id,entryId:n.id,patch:o.patch})),J=R(await Se(a.id));return N(ba(F)),ye(null),h(F,J),f(e("entry.saveSuccess")),!0}catch(F){return S(O(e,F)),m(F),!1}finally{ne(!1)}}async function Ne(){S(""),ne(!0);try{let o=R(await T("restoreEntry",{vault:a.id,entryId:n.id})),F=R(await Se(a.id));N(ba(o)),h(o,F),f(e("entry.restoreSuccess"))}catch(o){S(O(e,o)),m(o)}finally{ne(!1)}}async function _e(){let o=da(e,n);if(await X({title:e("entry.delete"),message:V?e("entry.deletePermanentConfirm",{title:o}):b?e("entry.deleteConfirm",{title:o}):e("entry.deleteNoRecycleConfirm",{title:o}),confirmLabel:e(Le?"entry.deletePermanently":"common.delete"),danger:!0})){S(""),ne(!0);try{await T("deleteEntry",{vault:a.id,entryId:n.id,permanent:Le});let F=R(await Se(a.id));f(e("entry.deleteSuccess")),k(F)}catch(F){S(O(e,F)),m(F)}finally{ne(!1)}}}async function Ve(){Be(!0),Me("");try{let o=R(await T("history",{vault:a.id,entryId:n.id,reveal:!1}));ye(o.history||[])}catch(o){Me(e("entry.historyLoadError",{message:O(e,o)}))}finally{Be(!1)}}function we(){let o=!j;P(o),o&&M===null&&Ve()}async function oe(o){var J;let F=Sa(((J=o.times)==null?void 0:J.lastModTime)||o.lastModTime)||"—";if(await X({title:e("entry.history"),message:fe?e("entry.restoreHistoryUnsavedConfirm",{time:F}):e("entry.restoreHistoryConfirm",{time:F}),confirmLabel:e("entry.restoreHistory")})){S(""),ne(!0);try{let ie=R(await T("restoreHistory",{vault:a.id,entryId:n.id,index:o.index})),Ae=R(await Se(a.id));N(ba(ie)),h(ie,Ae),f(e("entry.restoreHistorySuccess")),await Ve()}catch(ie){S(O(e,ie)),m(ie)}finally{ne(!1)}}}async function ce(o){let F=o.target.files&&o.target.files[0];if(o.target.value="",!F)return;let J=(n.attachments||[]).some(ie=>ie.name===F.name);if(!(J&&!await X({title:e("entry.replaceAttachmentTitle"),message:e("entry.replaceAttachmentConfirm",{name:F.name}),confirmLabel:e("common.replace"),danger:!0}))){S(""),W(!0);try{let ie=await Ya(F),Ae=R(await T("addAttachment",{vault:a.id,entryId:n.id,name:F.name,dataBase64:ie,overwrite:J})),_=R(await Se(a.id));h(Ae.entry,_),f(e("entry.attachmentAdded"))}catch(ie){S(O(e,ie)),m(ie)}finally{W(!1)}}}async function me(o){S("");try{let F=R(await T("getAttachment",{vault:a.id,entryId:n.id,name:o}));wa(o,F.dataBase64)}catch(F){S(O(e,F)),m(F)}}async function le(o){if(await X({title:e("entry.deleteAttachment"),message:e("entry.deleteAttachmentConfirm",{name:o}),confirmLabel:e("common.delete"),danger:!0})){S(""),W(!0);try{let F=R(await T("deleteAttachment",{vault:a.id,entryId:n.id,name:o})),J=R(await Se(a.id));h(F.entry,J),f(e("entry.attachmentRemoved"))}catch(F){S(O(e,F)),m(F)}finally{W(!1)}}}function Ge(){if(typeof p=="function"){p(o=>{N(F=>({...F,password:o})),v(!0)});return}T("generatePassword",{length:20}).then(o=>{N(F=>({...F,password:o.value})),v(!0)}).catch(o=>S(O(e,o)))}let Pe=n.attachments||[],ve=c.overrideUrl.trim()||c.url.trim();return g&&(g.current=re),B&&(B.current=_e),t.createElement("div",{className:"dsh-kdbx-detail-body"},t.createElement("div",{className:"dsh-kdbx-detail-top"},x?t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-mobile-back",onClick:x},t.createElement(C,{name:"back",size:15})," ",e("entry.mobileBack")):null,t.createElement("div",{className:"dsh-kdbx-detail-heading"},t.createElement("div",{className:"dsh-kdbx-detail-title"},da(e,n)),t.createElement("div",{className:"dsh-kdbx-muted"},(de=n.times)!=null&&de.lastModTime?e("entry.modified",{time:Sa(n.times.lastModTime)}):""))),t.createElement("div",{className:"dsh-kdbx-detail-scroll"},Z?t.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},Z):null,t.createElement(ae,{label:e("entry.title")},t.createElement("input",{className:"dsh-kdbx-input",value:c.title,onChange:o=>se({title:o.target.value}),autoComplete:"off"})),t.createElement(ae,{label:e("entry.username")},t.createElement("input",{className:"dsh-kdbx-input",value:c.username,onChange:o=>se({username:o.target.value}),autoComplete:"off",spellCheck:!1})),t.createElement("div",{className:"dsh-kdbx-field"},t.createElement("span",{className:"dsh-kdbx-field-label"},e("entry.password")),t.createElement("div",{className:"dsh-kdbx-input-row"},t.createElement("div",{className:"dsh-kdbx-input-with-actions"},t.createElement("input",{className:"dsh-kdbx-input",type:te?"text":"password","aria-label":e("entry.password"),value:c.password,onChange:o=>se({password:o.target.value}),autoComplete:"new-password",spellCheck:!1}),t.createElement("button",{type:"button",className:"dsh-kdbx-inline-icon",title:e(te?"entry.hidePassword":"entry.showPassword"),"aria-label":e(te?"entry.hidePassword":"entry.showPassword"),onClick:()=>v(o=>!o)},t.createElement(C,{name:te?"eyeOff":"eye",size:15})),t.createElement("button",{type:"button",className:"dsh-kdbx-inline-icon",title:e("entry.copyPassword"),"aria-label":e("entry.copyPassword"),onClick:()=>{yt(c.password,e,f,S)},disabled:!c.password},t.createElement(C,{name:"copy",size:15}))),t.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:Ge},t.createElement(C,{name:"refresh",size:14})," ",e("entry.generate"))),t.createElement("span",{className:"dsh-kdbx-field-hint"},e("entry.markedProtected"))),t.createElement(ae,{label:e("entry.url")},t.createElement("div",{className:"dsh-kdbx-input-row"},t.createElement("input",{className:"dsh-kdbx-input",value:c.url,onChange:o=>se({url:o.target.value}),autoComplete:"off",spellCheck:!1}),/^https?:\/\//i.test(ve)?t.createElement("a",{className:"dsh-kdbx-btn",href:ve,target:"_blank",rel:"noreferrer",title:e("entry.openUrl")},t.createElement(C,{name:"file",size:14})," ",e("common.open")):null)),t.createElement(ae,{label:e("entry.notes")},t.createElement("textarea",{className:"dsh-kdbx-input dsh-kdbx-textarea",rows:4,value:c.notes,onChange:o=>se({notes:o.target.value})})),t.createElement("div",{className:"dsh-kdbx-section"},t.createElement("div",{className:"dsh-kdbx-section-title"},t.createElement("span",null,e("entry.customFields")),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",onClick:Ie},t.createElement(C,{name:"plus",size:13})," ",e("entry.addField"))),c.customFields.length===0?t.createElement("div",{className:"dsh-kdbx-muted"},e("entry.addField")):c.customFields.map((o,F)=>t.createElement("div",{className:"dsh-kdbx-custom-field",key:o.key},t.createElement("input",{className:"dsh-kdbx-input dsh-kdbx-custom-name",placeholder:e("entry.fieldName"),"aria-label":e("entry.fieldName"),value:o.name,onChange:J=>pe(F,{name:J.target.value}),autoComplete:"off",spellCheck:!1}),t.createElement("input",{className:"dsh-kdbx-input",placeholder:e("entry.fieldValue"),"aria-label":e("entry.fieldValue"),type:o.protected?"password":"text",value:o.value,onChange:J=>pe(F,{value:J.target.value}),autoComplete:"off",spellCheck:!1}),t.createElement("label",{className:"dsh-kdbx-check dsh-kdbx-custom-protected"},t.createElement("input",{type:"checkbox",checked:o.protected,onChange:J=>pe(F,{protected:J.target.checked})}),t.createElement("span",null,e("entry.fieldProtected"))),t.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("common.remove"),"aria-label":e("common.remove"),onClick:()=>be(F)},t.createElement(C,{name:"close",size:14}))))),t.createElement(ae,{label:e("entry.tags"),hint:e("entry.tagsPlaceholder")},t.createElement("input",{className:"dsh-kdbx-input",value:c.tags,onChange:o=>se({tags:o.target.value}),autoComplete:"off"})),t.createElement(ae,{label:e("entry.group")},t.createElement("select",{className:"dsh-kdbx-input",value:c.groupId,onChange:o=>se({groupId:o.target.value})},(l||[]).map(o=>t.createElement("option",{key:o.id,value:o.id,disabled:o.isRecycleBin&&o.id!==n.groupId},`${" ".repeat(Math.max(0,(o.depth||0)*2))}${o.name||"—"}${o.isRecycleBin?` (${e("tree.recycle")})`:""}`)))),t.createElement("div",{className:"dsh-kdbx-expiry-row"},t.createElement("label",{className:"dsh-kdbx-check"},t.createElement("input",{type:"checkbox",checked:c.expires,onChange:o=>se({expires:o.target.checked})}),t.createElement("span",null,e("entry.expires"))),t.createElement("input",{className:"dsh-kdbx-input",type:"datetime-local","aria-label":e("entry.expiryTime"),value:c.expiryTime,disabled:!c.expires,onChange:o=>se({expiryTime:o.target.value})})),t.createElement("details",{className:"dsh-kdbx-advanced"},t.createElement("summary",null,e("entry.advanced")),t.createElement(ae,{label:e("entry.overrideUrl")},t.createElement("input",{className:"dsh-kdbx-input",value:c.overrideUrl,onChange:o=>se({overrideUrl:o.target.value}),autoComplete:"off",spellCheck:!1})),t.createElement("div",{className:"dsh-kdbx-form-grid"},t.createElement(ae,{label:e("entry.icon")},t.createElement("input",{className:"dsh-kdbx-input",type:"number",min:"0",max:"68",value:c.icon,onChange:o=>se({icon:o.target.value})})),t.createElement(ae,{label:e("entry.fgColor")},t.createElement("input",{className:"dsh-kdbx-input",placeholder:e("entry.colorPlaceholder"),value:c.fgColor,onChange:o=>se({fgColor:o.target.value}),autoComplete:"off",spellCheck:!1})),t.createElement(ae,{label:e("entry.bgColor")},t.createElement("input",{className:"dsh-kdbx-input",placeholder:e("entry.colorPlaceholder"),value:c.bgColor,onChange:o=>se({bgColor:o.target.value}),autoComplete:"off",spellCheck:!1})))),n.hasTotp?t.createElement(bn,{tt:e,vault:a,entryId:n.id,notify:f}):null,t.createElement("section",{className:"dsh-kdbx-section"},t.createElement("div",{className:"dsh-kdbx-section-title"},t.createElement("span",null,t.createElement(C,{name:"file",size:14})," ",e("entry.attachments")),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:ge,onClick:()=>{var o;return(o=D.current)==null?void 0:o.click()}},ge?t.createElement(ze,{label:e("entry.uploading")}):t.createElement(t.Fragment,null,t.createElement(C,{name:"upload",size:13})," ",e("entry.addAttachment"))),t.createElement("input",{ref:D,type:"file",className:"dsh-kdbx-hidden-input",onChange:o=>{ce(o)}})),Pe.length===0?t.createElement("div",{className:"dsh-kdbx-muted"},e("entry.noAttachments")):t.createElement("div",{className:"dsh-kdbx-attachment-list"},Pe.map(o=>t.createElement("div",{className:"dsh-kdbx-attachment-row",key:o.name},t.createElement("div",{className:"dsh-kdbx-attachment-name"},t.createElement(C,{name:"file",size:14}),t.createElement("span",{title:o.name},o.name),t.createElement("span",{className:"dsh-kdbx-muted"},ya(o.size))),t.createElement("div",{className:"dsh-kdbx-row-actions"},t.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("entry.download"),"aria-label":`${e("entry.download")} ${o.name}`,onClick:()=>{me(o.name)}},t.createElement(C,{name:"download",size:14})),t.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("entry.deleteAttachment"),"aria-label":`${e("entry.deleteAttachment")} ${o.name}`,disabled:ge,onClick:()=>{le(o.name)}},t.createElement(C,{name:"trash",size:14}))))))),t.createElement("section",{className:"dsh-kdbx-section"},t.createElement("div",{className:"dsh-kdbx-section-title"},t.createElement("span",null,t.createElement(C,{name:"clock",size:14})," ",e("entry.history")),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",onClick:we},e(j?"common.close":"entry.historyLoad"))),j?he?t.createElement(ze,{label:e("common.loading")}):ue?t.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},ue):!M||M.length===0?t.createElement("div",{className:"dsh-kdbx-muted"},e("entry.historyEmpty")):t.createElement("div",{className:"dsh-kdbx-history-list"},M.map(o=>{var F;return t.createElement("div",{className:"dsh-kdbx-history-row",key:o.index},t.createElement("div",null,t.createElement("div",null,Sa(((F=o.times)==null?void 0:F.lastModTime)||o.lastModTime)||`#${o.index+1}`),t.createElement("div",{className:"dsh-kdbx-muted"},da(e,o))),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:U,onClick:()=>{oe(o)}},e("entry.restoreHistory")))})):null)),t.createElement("div",{className:"dsh-kdbx-detail-footer"},t.createElement("div",{className:"dsh-kdbx-detail-footer-left"},V?t.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:U,onClick:()=>{Ne()}},t.createElement(C,{name:"unlock",size:14})," ",e("entry.restore")):null),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:U,onClick:()=>{re()}},U?t.createElement(ze,{label:e("entry.saving")}):t.createElement(t.Fragment,null,t.createElement(C,{name:"save",size:14})," ",e("entry.save")))),He)}function wt(e){return{name:e.name||"",notes:e.notes||"",tags:(e.tags||[]).join(", "),parentId:e.parentId||""}}function mn({tt:e,vault:a,group:n,groups:l,recycleId:s,recycleAvailable:b=!0,onChanged:h,onDeleted:k,notify:f,onError:p,onBackToList:m,onDirtyChange:x,saveRef:w}){var ge,W;let[g,B]=I(()=>wt(n)),[c,N]=I(!1),[te,v]=I(""),[U,ne]=Fa(e),Z=!!(s&&n.parentId===s),S=Z||!b,j=!!n.isRoot,P=!!n.isRecycleBin,M=(l||[]).filter(D=>D.id!==n.id),ye=JSON.stringify(g)!==JSON.stringify(wt(n));Je(()=>{typeof x=="function"&&x(ye)},[ye,x]),Je(()=>()=>{typeof x=="function"&&x(!1)},[x]);async function he(){if(c)return!1;if(v(""),!g.name.trim())return v(e("group.nameRequired")),!1;N(!0);try{let D={name:g.name.trim(),notes:g.notes,tags:Ja(g.tags)};!j&&!P&&g.parentId&&g.parentId!==n.parentId&&(D.parentId=g.parentId),await T("updateGroup",{vault:a.id,groupId:n.id,patch:D});let Y=R(await Se(a.id));return h(Y),f(e("group.saveSuccess")),!0}catch(D){return v(O(e,D)),p(D),!1}finally{N(!1)}}async function Be(){let D=n.name||e("group.title");if(await U({title:e("group.delete"),message:Z?e("group.deletePermanentConfirm",{name:D}):b?e("group.deleteConfirm",{name:D}):e("group.deleteNoRecycleConfirm",{name:D}),confirmLabel:e(S?"group.deletePermanently":"common.delete"),danger:!0})){v(""),N(!0);try{await T("deleteGroup",{vault:a.id,groupId:n.id,permanent:S});let Y=R(await Se(a.id));f(e("group.deleteSuccess")),k(Y,n.id)}catch(Y){v(O(e,Y)),p(Y)}finally{N(!1)}}}async function ue(){v(""),N(!0);try{await T("restoreGroup",{vault:a.id,groupId:n.id});let D=R(await Se(a.id));h(D),f(e("group.restoreSuccess"))}catch(D){v(O(e,D)),p(D)}finally{N(!1)}}async function Me(){if(await U({title:e("group.emptyRecycle"),message:e("group.emptyRecycleConfirm"),confirmLabel:e("group.emptyRecycle"),danger:!0})){v(""),N(!0);try{let D=R(await T("emptyRecycleBin",{vault:a.id})),Y=R(await Se(a.id));h(Y),f(e("group.emptySuccess",{entries:D.removedEntries||0,groups:D.removedGroups||0}))}catch(D){v(O(e,D)),p(D)}finally{N(!1)}}}return w&&(w.current=he),t.createElement("div",{className:"dsh-kdbx-detail-body"},t.createElement("div",{className:"dsh-kdbx-detail-top"},m?t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-mobile-back",onClick:m},t.createElement(C,{name:"back",size:15})," ",e("entry.mobileBack")):null,t.createElement("div",{className:"dsh-kdbx-detail-heading"},t.createElement("div",{className:"dsh-kdbx-detail-title"},t.createElement(C,{name:P?"trash":"folder",size:18}),P?e("group.recycle"):n.name||e("group.title")),t.createElement("div",{className:"dsh-kdbx-muted"},e("group.directEntries",{count:(ge=n.directEntryCount)!=null?ge:0})," · ",e("group.totalEntries",{count:(W=n.totalEntryCount)!=null?W:0})))),t.createElement("div",{className:"dsh-kdbx-detail-scroll"},te?t.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},te):null,t.createElement(ae,{label:e("group.title")},t.createElement("input",{className:"dsh-kdbx-input",value:g.name,onChange:D=>B(Y=>({...Y,name:D.target.value})),autoComplete:"off"})),t.createElement(ae,{label:e("group.notes")},t.createElement("textarea",{className:"dsh-kdbx-input dsh-kdbx-textarea",rows:4,value:g.notes,onChange:D=>B(Y=>({...Y,notes:D.target.value}))})),t.createElement(ae,{label:e("group.tags"),hint:e("entry.tagsPlaceholder")},t.createElement("input",{className:"dsh-kdbx-input",value:g.tags,onChange:D=>B(Y=>({...Y,tags:D.target.value})),autoComplete:"off"})),!j&&!P?t.createElement(ae,{label:e("group.parent")},t.createElement("select",{className:"dsh-kdbx-input",value:g.parentId,onChange:D=>B(Y=>({...Y,parentId:D.target.value}))},M.map(D=>t.createElement("option",{key:D.id,value:D.id,disabled:D.isRecycleBin},`${" ".repeat(Math.max(0,(D.depth||0)*2))}${D.name||"—"}`)))):null),t.createElement("div",{className:"dsh-kdbx-detail-footer"},t.createElement("div",{className:"dsh-kdbx-detail-footer-left"},Z?t.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:c,onClick:()=>{ue()}},t.createElement(C,{name:"unlock",size:14})," ",e("group.restore")):null,P?t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:c,onClick:()=>{Me()}},t.createElement(C,{name:"trash",size:14})," ",e("group.emptyRecycle")):null,!j&&!P?t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:c,onClick:()=>{Be()}},t.createElement(C,{name:"trash",size:14})," ",e(S?"group.deletePermanently":"group.delete")):null),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:c,onClick:()=>{he()}},c?t.createElement(ze,{label:e("common.saving")}):t.createElement(t.Fragment,null,t.createElement(C,{name:"save",size:14})," ",e("group.save")))),ne)}var vt={mode:"password",length:20,lowercase:!0,uppercase:!0,digits:!0,symbols:!0,excludeAmbiguous:!1,words:5,separator:"-",capitalize:!1,includeNumber:!1};function xn({tt:e,onClose:a,onUse:n,notify:l}){let[s,b]=I(vt),[h,k]=I(null),[f,p]=I(!1),[m,x]=I("");async function w(c){if(c.mode!=="passphrase"&&!c.lowercase&&!c.uppercase&&!c.digits&&!c.symbols){x(e("gen.needClass"));return}p(!0),x("");try{let N=R(await T("generatePassword",{mode:c.mode,length:c.length,lowercase:c.lowercase,uppercase:c.uppercase,digits:c.digits,symbols:c.symbols,excludeAmbiguous:c.excludeAmbiguous,words:c.words,separator:c.separator,capitalize:c.capitalize,includeNumber:c.includeNumber}));k(N)}catch(N){x(e("gen.error",{message:O(e,N)}))}finally{p(!1)}}Je(()=>{w(vt)},[]);function g(c,N){b(te=>({...te,[c]:N})),k(null),x("")}async function B(){!h||!h.value||(typeof n=="function"&&n(h.value),a())}return t.createElement(na,{title:e("gen.title"),onClose:a,tt:e,footer:t.createElement(t.Fragment,null,t.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:a},e("common.close")),t.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:!h||!h.value,onClick:()=>{_a(h.value).then(c=>l(e(c?"gen.copied":"common.copyFailed")))}},t.createElement(C,{name:"copy",size:14})," ",e("common.copy")),typeof n=="function"?t.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:!h||!h.value,onClick:()=>{B()}},e("gen.use")):null,t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:f,onClick:()=>{w(s)}},e("gen.regenerate")))},t.createElement("div",{className:"dsh-kdbx-tabs",role:"tablist"},t.createElement("button",{type:"button",role:"tab","aria-selected":s.mode==="password",className:`dsh-kdbx-tab${s.mode==="password"?" dsh-kdbx-tab-active":""}`,onClick:()=>g("mode","password")},e("gen.modePassword")),t.createElement("button",{type:"button",role:"tab","aria-selected":s.mode==="passphrase",className:`dsh-kdbx-tab${s.mode==="passphrase"?" dsh-kdbx-tab-active":""}`,onClick:()=>g("mode","passphrase")},e("gen.modePassphrase"))),m?t.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},m):null,t.createElement("div",{className:"dsh-kdbx-generator-result","aria-live":"polite"},t.createElement("div",{className:"dsh-kdbx-field-label"},e("gen.result")),t.createElement("div",{className:"dsh-kdbx-generator-value"},f?t.createElement(ze,{label:e("common.loading")}):(h==null?void 0:h.value)||"—"),h!=null&&h.entropyBits?t.createElement("div",{className:"dsh-kdbx-muted"},e("gen.entropy",{bits:h.entropyBits})):null),s.mode==="password"?t.createElement(t.Fragment,null,t.createElement(ae,{label:e("gen.length")},t.createElement("input",{className:"dsh-kdbx-input",type:"number",min:"4",max:"256",value:s.length,onChange:c=>g("length",Number(c.target.value))})),t.createElement("div",{className:"dsh-kdbx-check-grid"},t.createElement(ta,{label:e("gen.lowercase"),checked:s.lowercase,onChange:c=>g("lowercase",c)}),t.createElement(ta,{label:e("gen.uppercase"),checked:s.uppercase,onChange:c=>g("uppercase",c)}),t.createElement(ta,{label:e("gen.digits"),checked:s.digits,onChange:c=>g("digits",c)}),t.createElement(ta,{label:e("gen.symbols"),checked:s.symbols,onChange:c=>g("symbols",c)}),t.createElement(ta,{label:e("gen.excludeAmbiguous"),checked:s.excludeAmbiguous,onChange:c=>g("excludeAmbiguous",c)})),t.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:()=>{w(s)}},e("gen.generate"))):t.createElement(t.Fragment,null,t.createElement("div",{className:"dsh-kdbx-form-grid"},t.createElement(ae,{label:e("gen.words")},t.createElement("input",{className:"dsh-kdbx-input",type:"number",min:"2",max:"20",value:s.words,onChange:c=>g("words",Number(c.target.value))})),t.createElement(ae,{label:e("gen.separator")},t.createElement("input",{className:"dsh-kdbx-input",maxLength:8,value:s.separator,onChange:c=>g("separator",c.target.value)}))),t.createElement("div",{className:"dsh-kdbx-check-grid"},t.createElement(ta,{label:e("gen.capitalize"),checked:s.capitalize,onChange:c=>g("capitalize",c)}),t.createElement(ta,{label:e("gen.includeNumber"),checked:s.includeNumber,onChange:c=>g("includeNumber",c)})),t.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:()=>{w(s)}},e("gen.generate"))))}function Oa(e){let a=String(e||"").toLowerCase();return a.includes("argon2id")?"argon2id":a.includes("argon2d")?"argon2d":"aes"}var kn=new Set(["cleanup","setVersion","setKdf","merge","mergeUploaded"]);function gn({tt:e,config:a,onConfigChange:n,notify:l,onClose:s}){var w;let[b,h]=I(String((w=a==null?void 0:a.autoLockMinutes)!=null?w:15)),[k,f]=I(!1),[p,m]=I("");Je(()=>{var g;h(String((g=a==null?void 0:a.autoLockMinutes)!=null?g:15))},[a==null?void 0:a.autoLockMinutes]);async function x(){let g=Number(b);if(!Number.isInteger(g)||g<0||g>1440){m(e("settings.autoLockInvalid"));return}f(!0),m("");try{let B=R(await T("updateSettings",{autoLockMinutes:g}));B&&B.config&&(n==null||n(B.config)),Yt(g),l==null||l(e("settings.autoLockSaved")),s==null||s()}catch(B){m(O(e,B))}finally{f(!1)}}return t.createElement(na,{title:e("settings.pluginTitle"),onClose:s,tt:e,footer:t.createElement(t.Fragment,null,t.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:k,onClick:s},e("common.close")),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:k,onClick:()=>{x()}},k?t.createElement(ze,{label:e("common.saving")}):e("common.save")))},p?t.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},p):null,t.createElement("section",{className:"dsh-kdbx-settings-section"},t.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.general")),t.createElement(ae,{label:e("settings.autoLock")},t.createElement("input",{className:"dsh-kdbx-input",type:"number",min:"0",max:"1440",step:"1",value:b,onChange:g=>{h(g.target.value),p&&m("")},style:{maxWidth:160}})),t.createElement("div",{className:"dsh-kdbx-field-hint"},e("settings.autoLockHint"))))}function fn({tt:e,vault:a,config:n,onQueueDownload:l,onClose:s,onChanged:b,onReloaded:h,notify:k,onError:f}){var F,J,ie,Ae,_,L,Q;let[p,m]=I(a),[x,w]=I(!1),[g,B]=I(""),[c,N]=I(null),[te,v]=I(""),[U,ne]=I(""),[Z,S]=I(null),[j,P]=I(null),[M,ye]=I(!1),[he,Be]=I(!1),[ue,Me]=I(!1),[ge,W]=I(((F=p.version)==null?void 0:F.major)||4),[D,Y]=I(Oa((J=p.kdf)==null?void 0:J.algorithm)),[X,He]=I(null),[V,Le]=I(""),[fe,se]=I(null),Ie=pa(null),be=pa(null),pe=it(a.id),Oe=rt(),re=!!p.managed;Je(()=>{var y,q;W(((y=p.version)==null?void 0:y.major)||4),Y(Oa((q=p.kdf)==null?void 0:q.algorithm))},[(ie=p.version)==null?void 0:ie.major,(Ae=p.kdf)==null?void 0:Ae.algorithm]),Je(()=>{var y,q,xe,ke;c&&((q=(y=Ie.current)==null?void 0:y.scrollIntoView)==null||q.call(y,{block:"nearest"}),(ke=(xe=be.current)==null?void 0:xe.focus)==null||ke.call(xe))},[c]);async function Ne(){try{if(M){if(re)return;let y=String((pe==null?void 0:pe.fileName)||p.fileName||"vault.kdbx").replace(/\.kdbx$/i,"")||"vault",q=await $t({suggestedName:`${y}.key`,description:e("local.keyFileDescription")});q&&P(q)}else{let y=await aa({description:e("local.keyFileDescription")});if(!y)return;if(y.file.size>1024*1024){B(e("errors.keyfile"));return}S(y)}}catch(y){B(O(e,y))}}async function _e(){try{let y=await aa({description:e("local.mergeDescription"),extensions:[".kdbx"]});y&&He(y)}catch(y){B(O(e,y))}}async function Ve(){try{let y=await aa({description:e("local.keyFileDescription")});if(!y)return;if(y.file.size>1024*1024){B(e("errors.keyfile"));return}se(y)}catch(y){B(O(e,y))}}function we(y){ye(y),S(null),y||P(null)}async function oe(){let y=R(await T("info",{vault:a.id}));return m(y),b(y),y}async function ce(y,q,{save:xe=!1,successKey:ke,messageParams:Ce={},refresh:ea=!0,reloadView:sa=!1}={}){w(!0),B(""),N(null);try{return await T(y,{vault:a.id,...q}),xe?await Se(a.id):kn.has(y)&&await Pa(a.id),ea&&await oe(),k(e(ke,Ce)),sa&&(h==null||h()),!0}catch(Re){return B(O(e,Re)),f(Re),!1}finally{w(!1)}}async function me(){var y;if(ue&&te){B(e("settings.passwordConflict"));return}if(te!==U){B(e("settings.passwordMismatch"));return}if(!te&&!ue&&!Z&&!he&&!M){B(e("settings.needChange"));return}w(!0),B("");try{let q=!M&&Z?await Ye(Z.file):void 0,xe=await T("changeCredentials",{vault:a.id,newPassword:ue?"":te||void 0,keyFileBase64:q,generateKeyFile:M,removeKeyFile:he}),ke=R(xe);if(await Pa(a.id),re)nn(ke.path||a.path,((y=ke.keyFile)==null?void 0:y.path)||null);else if(ke.generatedKeyFile){let Ce=!1;if(j!=null&&j.handle)try{await Ha(j.handle,ke.generatedKeyFile.dataBase64),Ce=!0}catch{Ce=!1}Ce||(l==null||l({fileName:ke.generatedKeyFile.fileName,dataBase64:ke.generatedKeyFile.dataBase64,message:e("download.keyFileHint",{name:ke.generatedKeyFile.fileName})}))}await oe(),v(""),ne(""),S(null),P(null),ye(!1),Be(!1),Me(!1),k(e("settings.credentialsSuccess"))}catch(q){B(O(e,q)),f(q)}finally{w(!1)}}async function le(){w(!0),B(""),N(null);try{await T("forgetCredential",{vault:a.id}),await oe(),k(e("settings.forgetSuccess"))}catch(y){B(O(e,y)),f(y)}finally{w(!1)}}async function Ge(){w(!0),B(""),N(null);try{if(!(p.temporary||pe?await ut(a.id,{force:!0}):R(await T("reload",{vault:a.id,force:!0}))))return;await oe(),h==null||h(),k(e("settings.reloadSuccess"))}catch(y){B(O(e,y)),f(y)}finally{w(!1)}}async function Pe(){if(!X){B(e("settings.mergePathRequired"));return}let y=Number(n&&n.maxUploadBytes)||0;if(y&&X.file.size>y){B(e("errors.uploadTooLarge",{limit:ya(y)}));return}w(!0),B(""),N(null);try{let q=await Ye(X.file),xe=fe?await Ye(fe.file):void 0;await T("mergeUploaded",{vault:a.id,fileName:X.fileName,dataBase64:q,password:V||void 0,keyFileBase64:xe}),await Pa(a.id),await oe(),k(e("settings.mergeSuccess")),Le(""),se(null),He(null),h==null||h()}catch(q){B(O(e,q)),f(q)}finally{w(!1)}}let ve=It(e,p.kdf),de=((_=p.version)==null?void 0:_.major)===3,o=!!(p.recycleBinEnabled&&p.recycleBinId);return t.createElement(na,{title:e("settings.title"),onClose:s,tt:e,wide:!0,footer:t.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:s},e("settings.close"))},g?t.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},g):null,c?t.createElement("div",{ref:Ie,className:"dsh-kdbx-warning-block",role:"alertdialog","aria-label":e("common.confirmTitle")},t.createElement("div",null,t.createElement(C,{name:"warning",size:16})," ",c.message),t.createElement("div",{className:"dsh-kdbx-warning-actions"},t.createElement("button",{ref:be,type:"button",className:"dsh-kdbx-btn",disabled:x,onClick:()=>N(null)},e("common.cancel")),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:x,onClick:()=>{c.run()}},c.confirmLabel))):null,t.createElement("section",{className:"dsh-kdbx-settings-section"},t.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.overview")),t.createElement("div",{className:"dsh-kdbx-kv"},t.createElement("div",null,t.createElement("span",null,e("settings.name")),t.createElement("strong",null,p.name||e("entry.untitled"))),t.createElement("div",null,t.createElement("span",null,e("settings.path")),t.createElement("code",{title:p.temporary?p.fileName:p.path},p.temporary?e("settings.temporaryCopy"):p.path)),p.keyFile?t.createElement("div",null,t.createElement("span",null,e("settings.keyFile")),t.createElement("code",{title:p.keyFile.path},p.keyFile.path)):null,pe?t.createElement("div",null,t.createElement("span",null,e("settings.localFile")),t.createElement("strong",null,`${pe.fileName} · ${pe.handle?e("settings.localFileHandle"):e("settings.localFilePending")}`)):null,t.createElement("div",null,t.createElement("span",null,e("settings.format")),t.createElement("strong",null,p.format)),t.createElement("div",null,t.createElement("span",null,e("settings.kdf")),t.createElement("strong",null,ve)),t.createElement("div",null,t.createElement("span",null,e("settings.cipher")),t.createElement("strong",null,p.cipher)),t.createElement("div",null,t.createElement("span",null,e("settings.entries")),t.createElement("strong",null,p.entryCount)),t.createElement("div",null,t.createElement("span",null,e("settings.groups")),t.createElement("strong",null,p.groupCount)),t.createElement("div",null,t.createElement("span",null,e("settings.savedCredential")),t.createElement("strong",null,p.savedCredential?e("settings.savedYes"):e("settings.savedNo")))),t.createElement("div",{className:"dsh-kdbx-field-hint"},et(e,n))),t.createElement("section",{className:"dsh-kdbx-settings-section"},t.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.credentials")),t.createElement("div",{className:"dsh-kdbx-form-grid"},t.createElement(ae,{label:e("settings.newPassword")},t.createElement("input",{className:"dsh-kdbx-input",type:"password",value:te,autoComplete:"new-password",onChange:y=>v(y.target.value)})),t.createElement(ae,{label:e("settings.confirmPassword")},t.createElement("input",{className:"dsh-kdbx-input",type:"password",value:U,autoComplete:"new-password",onChange:y=>ne(y.target.value)}))),t.createElement("div",{className:"dsh-kdbx-check-grid"},t.createElement("label",{className:"dsh-kdbx-check"},t.createElement("input",{type:"checkbox",checked:ue,onChange:y=>Me(y.target.checked)}),t.createElement("span",null,e("settings.removePassword"))),t.createElement("label",{className:"dsh-kdbx-check"},t.createElement("input",{type:"checkbox",checked:he,onChange:y=>Be(y.target.checked)}),t.createElement("span",null,e("settings.removeKeyFile")))),M?re?t.createElement("div",{className:"dsh-kdbx-field"},t.createElement("span",{className:"dsh-kdbx-field-label"},e("panel.keyFileTarget")),t.createElement("span",{className:"dsh-kdbx-field-hint"},e("panel.keyFileSaveHintHost"))):Oe?t.createElement(ca,{tt:e,label:e("panel.keyFileTarget"),value:(j==null?void 0:j.fileName)||"",detail:e("local.deviceFile"),onChoose:()=>{Ne()},onClear:j?()=>P(null):void 0,chooseLabel:e("panel.chooseKeyFileTarget"),hint:j?void 0:e("panel.keyFileSaveHint"),disabled:x}):t.createElement("div",{className:"dsh-kdbx-field"},t.createElement("span",{className:"dsh-kdbx-field-label"},e("panel.keyFileTarget")),t.createElement("span",{className:"dsh-kdbx-field-hint"},e("panel.keyFileSaveHint"))):t.createElement(ca,{tt:e,label:e("settings.newKeyFile"),value:(Z==null?void 0:Z.fileName)||"",detail:e("local.deviceFile"),onChoose:()=>{Ne()},onClear:Z?()=>S(null):void 0,chooseLabel:e("panel.chooseKeyFile"),disabled:x}),t.createElement("div",{className:"dsh-kdbx-check-grid"},t.createElement("label",{className:"dsh-kdbx-check"},t.createElement("input",{type:"checkbox",checked:M,onChange:y=>we(y.target.checked)}),t.createElement("span",null,e("settings.generateKeyFile")))),t.createElement("div",{className:"dsh-kdbx-field-hint"},e("settings.credentialsHint")),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:x,onClick:()=>{me()}},x?t.createElement(ze,{label:e("common.saving")}):e("settings.applyCredentials"))),t.createElement("section",{className:"dsh-kdbx-settings-section"},t.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.formatKdf")),t.createElement("div",{className:"dsh-kdbx-form-grid"},t.createElement(ae,{label:e("settings.version")},t.createElement("select",{className:"dsh-kdbx-input",value:ge,onChange:y=>W(Number(y.target.value))},t.createElement("option",{value:4},"KDBX 4"),t.createElement("option",{value:3},"KDBX 3"))),t.createElement(ae,{label:e("settings.kdfSelect"),hint:de?e("settings.kdfUnavailable3"):void 0},t.createElement("select",{className:"dsh-kdbx-input",value:de?"aes":D,disabled:de,onChange:y=>Y(y.target.value)},t.createElement("option",{value:"argon2id"},"Argon2id"),t.createElement("option",{value:"argon2d"},"Argon2d"),t.createElement("option",{value:"aes"},"AES-KDF")))),t.createElement("div",{className:"dsh-kdbx-field-hint"},e("settings.formatHint")),t.createElement("div",{className:"dsh-kdbx-button-row"},t.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:x||ge===(((L=p.version)==null?void 0:L.major)||4),onClick:()=>{ce("setVersion",{version:ge},{successKey:"settings.versionSuccess"})}},e("settings.applyVersion")),t.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:x||de||D===Oa((Q=p.kdf)==null?void 0:Q.algorithm),onClick:()=>{ce("setKdf",{kdf:D},{successKey:"settings.kdfSuccess"})}},e("settings.applyKdf")))),t.createElement("section",{className:"dsh-kdbx-settings-section"},t.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.maintenance")),t.createElement("div",{className:"dsh-kdbx-muted"},e("settings.cleanupHint")),t.createElement("div",{className:"dsh-kdbx-button-row"},t.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:x,onClick:()=>N({message:e("settings.confirmCleanup"),confirmLabel:e("settings.confirm"),run:()=>ce("cleanup",{},{successKey:"settings.cleanupSuccess"})})},e("settings.cleanup")),o?t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:x,onClick:()=>N({message:e("settings.confirmEmpty"),confirmLabel:e("settings.confirm"),run:()=>ce("emptyRecycleBin",{},{save:!0,successKey:"settings.emptySuccess",reloadView:!0})})},e("settings.emptyRecycle")):t.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:x,onClick:()=>{ce("createRecycleBin",{},{save:!0,successKey:"settings.createRecycleSuccess"})}},e("settings.createRecycle"))),t.createElement("div",{className:"dsh-kdbx-muted"},e("settings.reloadHint")),t.createElement("div",{className:"dsh-kdbx-button-row"},t.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:x,onClick:()=>N({message:e("settings.confirmReload"),confirmLabel:e("settings.confirm"),run:()=>Ge()})},t.createElement(C,{name:"refresh",size:14})," ",e("settings.reload"))),t.createElement("div",{className:"dsh-kdbx-muted"},e("settings.forgetCredentialHint")),t.createElement("div",{className:"dsh-kdbx-button-row"},t.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:x||!p.savedCredential,onClick:()=>N({message:e("settings.confirmForget"),confirmLabel:e("settings.confirm"),run:()=>le()})},e("settings.forgetCredential")))),t.createElement("section",{className:"dsh-kdbx-settings-section"},t.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.merge")),t.createElement("div",{className:"dsh-kdbx-muted"},e("settings.mergeHint")),t.createElement(ca,{tt:e,label:e("settings.mergePath"),value:(X==null?void 0:X.fileName)||"",detail:e("local.deviceFile"),onChoose:()=>{_e()},onClear:X?()=>He(null):void 0,chooseLabel:e("settings.mergePath"),disabled:x}),t.createElement("div",{className:"dsh-kdbx-form-grid"},t.createElement(ae,{label:e("settings.mergePassword")},t.createElement("input",{className:"dsh-kdbx-input",type:"password",value:V,onChange:y=>Le(y.target.value),autoComplete:"off"})),t.createElement(ca,{tt:e,label:e("settings.mergeKeyFile"),value:(fe==null?void 0:fe.fileName)||"",detail:e("local.deviceFile"),onChoose:()=>{Ve()},onClear:fe?()=>se(null):void 0,chooseLabel:e("panel.chooseKeyFile"),disabled:x})),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:x,onClick:()=>{Pe()}},e("settings.mergeButton"))))}var yn={"panel.title":"密码库","panel.subtitle":"本地 KeePass KDBX 数据库","panel.unlockTitle":"解锁密码库","panel.unlockSubtitle":"从当前浏览器所在的设备打开 KDBX 文件；主密码只发送到当前 DSH Host，默认仅保存在内存中。","panel.recent":"最近使用","panel.noRecent":"还没有最近使用的密码库","panel.openVaults":"已解锁的密码库","panel.useVault":"切换","panel.tabUnlock":"解锁","panel.tabCreate":"新建密码库","panel.newVaultAction":"新建密码库","panel.pathPlaceholder":"/path/to/vault.kdbx","panel.pathRequired":"请先选择 KDBX 文件","panel.passwordPlaceholder":"输入主密码","panel.keyFilePlaceholder":"密钥文件路径（可选）","panel.remember":"记住主密码（供代理工具解锁）","panel.rememberHint":"主密码和密钥文件字节会写入本机 DSH 凭据库，以便代理工具免密解锁此文件；不勾选则只保存在内存中。","panel.keyFileHint":"可选；可同时使用主密码和密钥文件。","panel.keyFileHintHost":"可选；所选密钥文件会一并保存到 DSH Host，可与主密码同时使用。","panel.unlock":"解锁","panel.unlocking":"正在解锁…","panel.creating":"正在创建…","panel.createTitle":"新建 KDBX 密码库","panel.createName":"数据库名称","panel.createNamePlaceholder":"我的密码库","panel.createPassword":"主密码","panel.createConfirm":"确认主密码","panel.mismatch":"两次输入的密码不一致","panel.generateKeyFile":"生成新的密钥文件","panel.generateKeyFileHint":"勾选后会自动生成随机密钥文件；稍后会提示将其保存到当前设备。","panel.keyFileRequired":"勾选生成密钥文件时必须选择保存位置","panel.overwrite":"允许覆盖已有文件","panel.overwriteKeyFile":"允许覆盖已有密钥文件","panel.create":"创建并解锁","panel.strongPassword":"至少填写主密码，或配置一个密钥文件","panel.securityNote":"保存采用原子写入，文件权限为 600；主密码不会写入日志。","panel.noVault":"还未解锁任何密码库","panel.back":"返回","panel.refreshStatus":"刷新状态","panel.credentialsUnavailable":"当前 profile 没有可用的 DSH 凭据库，因此无法记住主密码。","panel.openExisting":"打开","common.cancel":"取消","common.confirm":"确认","common.save":"保存","common.saving":"保存中…","common.saved":"已保存","common.delete":"删除","common.close":"关闭","common.copy":"复制","common.copied":"已复制","common.use":"使用","common.generate":"生成","common.regenerate":"重新生成","common.loading":"加载中…","common.retry":"重试","common.back":"返回","common.open":"打开","common.optional":"可选","common.name":"名称","common.path":"路径","common.password":"主密码","common.error":"出错了","common.dismiss":"知道了","common.remove":"移除","common.add":"添加","common.confirmTitle":"请确认","common.discard":"放弃修改","errors.invalidCredentials":"主密码或密钥文件不正确。","errors.locked":"密码库已锁定，请重新解锁。","errors.fileExists":"目标文件已存在。","errors.fileChanged":"文件在解锁后被外部修改。请重新载入，或强制保存覆盖它。","errors.fileNotFound":"找不到文件。","errors.notKdbx":"选中的文件不是 KDBX 数据库。","errors.unsupported":"该 KDBX 版本或功能不受支持。","errors.corrupt":"文件已损坏，或无法解密。","errors.keyfile":"密钥文件无效。","errors.tooLarge":"文件超过了大小限制。","errors.pathNotAllowed":"路径不在插件允许的目录范围内。","errors.noCredentials":"需要主密码或密钥文件。","errors.rawPasswordDisabled":"工具不能直接接收主密码。请先在密码库面板解锁，或设置 passwordEnv。","errors.revealDisabled":"代理读取受保护内容的权限已关闭。","errors.mutationsDisabled":"代理修改权限已关闭。","errors.notFound":"找不到对应条目或分组。","errors.totp":"无法生成 TOTP：{message}","errors.generic":"操作失败：{message}","toolbar.save":"保存","toolbar.saving":"保存中…","toolbar.lock":"锁定","toolbar.settings":"数据库设置","toolbar.generator":"生成密码","toolbar.newEntry":"新建条目","toolbar.newGroup":"新建分组","toolbar.search":"搜索标题、用户名、URL、备注、标签…","toolbar.allEntries":"所有条目","toolbar.unsaved":"有未保存的修改","toolbar.saved":"已保存","toolbar.entryCount":"{count} 个条目","toolbar.filtered":"显示 {shown} / {total} 个条目","toolbar.searchInGroup":"在“{group}”中搜索…","toolbar.forceSave":"强制保存","toolbar.reload":"从设备文件重新载入","toolbar.refresh":"刷新","toolbar.back":"返回","toolbar.savedToast":"数据库已保存","toolbar.lockedToast":"已锁定","tree.all":"所有条目","tree.recycle":"回收站","tree.expand":"展开","tree.collapse":"收起","tree.groups":"分组","tree.loading":"正在读取分组…","tree.selectGroup":"选择分组","tree.root":"根分组","list.empty":"没有条目","list.emptySearch":"没有匹配的条目","list.emptyHint":"点击“新建条目”开始","list.expired":"已过期","list.totp":"TOTP","list.attachment":"{count} 个附件","list.newTitle":"新条目","list.loading":"正在读取条目…","list.noSelection":"选择一个条目","list.noSelectionHint":"从左侧列表选择条目，或新建一个。","list.groupHint":"选择一个分组查看或编辑它。","entry.untitled":"未命名","entry.title":"标题","entry.username":"用户名","entry.password":"密码","entry.url":"网址","entry.notes":"备注","entry.tags":"标签","entry.tagsPlaceholder":"用逗号分隔","entry.group":"分组","entry.customFields":"自定义字段","entry.addField":"添加字段","entry.fieldName":"字段名","entry.fieldValue":"字段值","entry.fieldProtected":"受保护","entry.fieldNameRequired":"自定义字段需要名称","entry.duplicateField":"字段名重复：{name}","entry.standardField":"不能使用标准字段名：{name}","entry.expires":"到期","entry.expiryTime":"到期时间","entry.expiryRequired":"勾选到期后需要设置时间","entry.advanced":"高级","entry.overrideUrl":"URL 覆盖","entry.icon":"标准图标编号","entry.iconInvalid":"图标编号必须是 0 到 68 的整数","entry.fgColor":"前景色","entry.bgColor":"背景色","entry.colorPlaceholder":"#rrggbb","entry.attachments":"附件","entry.addAttachment":"添加附件","entry.uploading":"正在添加…","entry.attachmentExisting":"已有同名附件，上传会覆盖它。","entry.noAttachments":"没有附件","entry.download":"下载","entry.deleteAttachment":"删除附件","entry.deleteAttachmentConfirm":"要从该条目移除附件“{name}”吗？","entry.history":"历史版本","entry.historyEmpty":"没有历史版本","entry.historyLoad":"查看历史","entry.restoreHistory":"恢复","entry.restoreHistoryConfirm":"恢复 {time} 的历史版本？当前内容会存入历史版本。","entry.historyTime":"时间","entry.save":"保存条目","entry.saving":"保存中…","entry.delete":"删除条目","entry.addAction":"新增","entry.removeAction":"移除","entry.deletePermanently":"永久删除","entry.deleteConfirm":"将“{title}”移入回收站？","entry.deletePermanentConfirm":"永久删除“{title}”？此操作不可撤销。","entry.restore":"从回收站恢复","entry.saveSuccess":"条目已保存","entry.deleteSuccess":"条目已删除","entry.restoreSuccess":"条目已恢复","entry.copyPassword":"复制密码","entry.showPassword":"显示密码","entry.hidePassword":"隐藏密码","entry.generate":"生成","entry.openUrl":"打开网址","entry.mobileBack":"返回列表","entry.modified":"修改时间：{time}","entry.markedProtected":"受保护字段默认以密码形式显示。","entry.restoreHistorySuccess":"已恢复历史版本","entry.attachmentAdded":"附件已添加","entry.attachmentRemoved":"附件已移除","entry.historyLoadError":"历史加载失败：{message}","entry.unsavedSwitchTitle":"未保存的修改","entry.unsavedSwitch":"当前编辑器有未保存的修改，继续将丢弃这些修改。继续吗？","totp.title":"一次性密码","totp.remaining":"{seconds} 秒后刷新","totp.copy":"复制验证码","totp.error":"无法生成验证码：{message}","group.title":"分组","group.root":"根分组","group.recycle":"回收站","group.notes":"备注","group.tags":"标签","group.parent":"上级分组","group.entries":"条目","group.groups":"子分组","group.save":"保存分组","group.delete":"删除分组","group.deleteConfirm":"将分组“{name}”移入回收站？其中的条目也会一起移动。","group.deletePermanentConfirm":"永久删除分组“{name}”及其内容？","group.deletePermanently":"永久删除分组","group.emptyRecycle":"清空回收站","group.emptyRecycleConfirm":"永久删除回收站中的所有内容？","group.restore":"恢复分组","group.restoreSuccess":"分组已恢复","group.saveSuccess":"分组已保存","group.deleteSuccess":"分组已删除","group.emptySuccess":"已清空 {entries} 个条目、{groups} 个分组","group.rootCannotDelete":"根分组不能删除","group.recycleCannotDelete":"回收站不能删除，只能清空","group.directEntries":"直接条目：{count}","group.totalEntries":"全部条目：{count}","group.nameRequired":"分组名称不能为空","settings.title":"数据库设置","settings.pluginTitle":"插件设置","settings.general":"通用","settings.autoLock":"空闲自动锁定（分钟）","settings.autoLockHint":"设为 0 关闭自动锁定；空闲超时后会锁定密码库，有未保存修改时先尝试保存。","settings.autoLockInvalid":"请输入 0 到 1440 之间的整数分钟","settings.autoLockSaved":"自动锁定时间已更新","settings.overview":"概览","settings.name":"名称","settings.path":"路径","settings.keyFile":"密钥文件","settings.format":"格式","settings.kdf":"密钥派生","settings.cipher":"加密算法","settings.entries":"条目","settings.groups":"分组","settings.savedCredential":"代理凭据","settings.savedYes":"已保存","settings.savedNo":"未保存","settings.credentials":"修改主密码 / 密钥文件","settings.newPassword":"新主密码","settings.confirmPassword":"确认新主密码","settings.passwordMismatch":"两次输入的密码不一致","settings.newKeyFile":"新密钥文件","settings.generateKeyFile":"生成新的密钥文件","settings.removeKeyFile":"不再使用密钥文件","settings.removePassword":"移除主密码（仅使用密钥文件）","settings.passwordConflict":"不能同时设置新主密码和移除主密码","settings.invalidColor":"颜色必须是 #RRGGBB 格式","settings.applyCredentials":"更新并保存","settings.credentialsHint":"留空“新主密码”则保持当前密码；更改会立即写回文件。已记住的代理凭据会同步更新；若缺少新因子则会被移除，需重新解锁并勾选记住。","settings.needChange":"填写新密码、新密钥文件，或勾选移除密钥文件","settings.credentialsSuccess":"主密码 / 密钥文件已更新","settings.formatKdf":"文件格式和 KDF","settings.version":"版本","settings.kdfSelect":"密钥派生","settings.applyVersion":"设置版本","settings.applyKdf":"设置 KDF","settings.formatHint":"更改格式 / KDF 会立即保存并重新加密文件。KDBX 3 只支持 AES-KDF。","settings.versionSuccess":"版本已更新","settings.kdfSuccess":"KDF 已更新","settings.maintenance":"维护","settings.cleanup":"清理未使用的数据","settings.cleanupHint":"按历史规则修剪历史版本，并移除未使用的附件和自定义图标。","settings.emptyRecycle":"清空回收站","settings.createRecycle":"创建回收站","settings.forgetCredential":"删除已保存的代理凭据","settings.forgetCredentialHint":"删除后，代理工具需要主密码、passwordEnv，或先在面板解锁。","settings.reload":"从设备文件重新载入","settings.reloadHint":"放弃未保存的内存修改，重新读取当前设备上的 KDBX 文件。","settings.merge":"合并另一个密码库","settings.mergePath":"另一个 KDBX 文件","settings.mergePassword":"另一个文件的主密码","settings.mergeKeyFile":"另一个文件的密钥文件","settings.mergeButton":"合并并保存","settings.mergeHint":"从当前设备选择另一个 KDBX 文件；两个数据库必须来自同一根 UUID，合并会按 KeePass 规则处理新增、修改和删除。","settings.mergeSuccess":"已合并并保存","settings.cleanupSuccess":"已清理并保存","settings.forgetSuccess":"已删除保存的代理凭据","settings.reloadSuccess":"已从设备文件重新载入","settings.confirmCleanup":"确认清理历史、未使用附件和图标？","settings.confirmEmpty":"永久删除回收站中的所有内容？","settings.confirmForget":"从 DSH 凭据库删除这个密码库的主密码？","settings.confirmReload":"放弃内存中未保存的修改并从磁盘重新载入？","settings.confirm":"确认","settings.warning":"此操作不可撤销。","settings.kdfUnavailable3":"KDBX 3 使用 AES-KDF","settings.mergePathRequired":"请先选择要合并的 KDBX 文件","settings.kdfSummaryArgon":"{algorithm} · {memory} MiB · {iterations} 轮 · 并行 {parallelism}","settings.kdfSummaryAes":"AES-KDF · {rounds} 轮","settings.emptySuccess":"回收站已清空","settings.createRecycleSuccess":"已创建回收站","settings.noRecycle":"这个数据库没有启用回收站","settings.close":"关闭","gen.title":"密码生成器","gen.modePassword":"随机密码","gen.modePassphrase":"口令短语","gen.length":"长度","gen.lowercase":"小写字母","gen.uppercase":"大写字母","gen.digits":"数字","gen.symbols":"符号","gen.excludeAmbiguous":"排除易混淆字符（Il1O0o）","gen.words":"单词数量","gen.separator":"分隔符","gen.capitalize":"首字母大写","gen.includeNumber":"随机加入一个数字","gen.generate":"生成","gen.result":"生成结果","gen.entropy":"约 {bits} 位熵","gen.use":"用于当前条目","gen.error":"生成失败：{message}","gen.needClass":"至少选择一种字符类型","gen.regenerate":"重新生成","gen.copied":"已复制生成结果","modal.close":"关闭","modal.unsavedWarn":"关闭此对话框不会丢失已经保存到文件的内容。","common.on":"开启","common.off":"关闭","common.copyFailed":"复制失败，请手动选择文本。","common.replace":"替换","panel.agentAccessSummary":"代理工具：读取受保护内容 {reveal}，修改密码库 {mutations}，直接传入主密码 {passwordArgs}。被读取的值和附件内容会进入工具结果和会话日志。","panel.agentToolsDisabled":"代理工具已在插件配置中关闭。","toolbar.vaults":"数据库与历史","toolbar.unsavedBanner":"有未保存的编辑内容；保存或放弃前不会自动锁定。","toolbar.newEntryHint":"立即创建并保存一个新条目","toolbar.newGroupHint":"立即创建并保存一个新分组","entry.deleteNoRecycleConfirm":"当前密码库没有启用回收站，将永久删除“{title}”。此操作不可撤销。","group.deleteNoRecycleConfirm":"当前密码库没有启用回收站，将永久删除分组“{name}”及其内容。此操作不可撤销。","entry.restoreHistoryUnsavedConfirm":"恢复 {time} 的历史版本？未保存的当前编辑会被丢弃，已保存的当前内容会存入历史版本。","entry.replaceAttachmentTitle":"替换附件","entry.replaceAttachmentConfirm":"已有同名附件“{name}”，上传会替换它。继续吗？","entry.createSuccess":"已创建并保存新条目","group.createSuccess":"已创建并保存分组“{name}”","group.edit":"编辑分组","settings.agentAccess":"代理访问","common.change":"更换","panel.kdbxFile":"KDBX 文件","panel.openKdbxFile":"打开 KDBX 文件","panel.saveLocation":"保存位置","panel.chooseSaveLocation":"选择保存位置","panel.keyFileChoice":"密钥文件（可选）","panel.chooseKeyFile":"选择密钥文件","panel.keyFileTarget":"密钥文件保存位置","panel.chooseKeyFileTarget":"选择密钥文件保存位置","file.fileName":"文件名","file.fileNameRequired":"请输入文件名","file.home":"主目录","file.up":"上一级","file.showAll":"显示所有文件","file.loading":"正在读取文件夹…","file.loadError":"无法读取文件夹：{message}","file.empty":"此文件夹中没有可显示的项","file.truncated":"列表已截断，仅显示前一部分","panel.openFileHint":"从当前浏览器所在的设备选择 .kdbx 文件。","panel.saveFileHint":"创建后可将新数据库保存到当前设备。","panel.openFileHintDevice":"从当前浏览器所在的设备选择 .kdbx 文件；文件会上传到 DSH Host 的临时工作副本，保存时写回此设备或提示下载。","panel.saveFileHintDevice":"创建后可在当前浏览器保存 .kdbx 文件；移动端会在创建后提示下载到设备。","panel.deviceSaveHint":"将下载 {name} 到当前设备；创建后也可以点击“保存到设备”。","panel.keyFileSaveHint":"勾选后会自动生成随机密钥文件；稍后会提示将其保存到当前设备。","panel.browserSession":"浏览器临时会话","panel.securityNoteDevice":"KDBX 字节只发送到当前 DSH Host 的私有临时副本；写回浏览器本地文件或下载后才算保存到设备。主密码不会写入日志。","panel.securityNoteHost":"该密码库保存在 DSH Host，保存会直接写回 Host 文件；主密码不会写入日志。","panel.securityNoteNew":"新密码库及其密钥文件直接保存在 DSH Host 的持久化目录，无需写回或下载；主密码不会写入日志。","local.deviceFile":"此设备上的文件","local.kdbxDescription":"KDBX 数据库","local.keyFileDescription":"密钥文件","local.mergeDescription":"要合并的 KDBX 文件","local.pending":"尚未保存到设备","toolbar.saveToDevice":"保存到设备","toolbar.savingToDevice":"正在保存到设备…","toolbar.deviceSavedToast":"已保存到设备","toolbar.savedHostOnlyToast":"已保存到服务器临时副本，尚未保存到设备","toolbar.saveTempTitle":"保存到服务器临时副本；写回设备请使用“保存到设备”","toolbar.downloadCopy":"下载副本","toolbar.downloadedToast":"已下载副本：{name}","toolbar.unsavedToDevice":"更改尚未保存到设备；当前只保存在服务器临时副本中。","toolbar.localWriteFailed":"无法写入本地文件：{message}","toolbar.browserCopy":"浏览器临时副本","toolbar.lockUnsavedToDeviceConfirm":"更改尚未保存到设备。锁定后服务器临时副本会被删除，未下载的修改将丢失。仍要锁定吗？","toolbar.lockUnsavedToDeviceLabel":"仍然锁定","settings.localFile":"本机文件","settings.localFileHandle":"可写回此设备上的文件","settings.localFilePending":"仅服务器临时副本，尚未保存到设备","settings.temporaryCopy":"浏览器临时副本","download.title":"保存到设备","download.save":"保存到设备","download.close":"稍后","download.vaultHint":"新数据库 {name} 尚未保存到当前设备。请保存，否则锁定或离开后会丢失。","download.keyFileHint":"新生成的密钥文件 {name} 需要保存到当前设备；丢失后将无法解密密码库。","download.savedToast":"已开始下载 {name}","download.failed":"无法保存到设备：{message}","errors.tooManyVaults":"同时打开的密码库过多，请先锁定一个。","errors.vaultDirty":"密码库有未保存的更改。","errors.localWriteFailed":"无法写入本地文件：{message}","errors.localWritePermission":"没有写入该文件的权限。请重新选择文件，或使用“下载副本”。","errors.localPickerFailed":"无法打开文件选择器：{message}","errors.localReadFailed":"无法读取所选文件：{message}","errors.uploadTooLarge":"文件超过上传大小限制（{limit}）。","recent.title":"最近使用的数据库","recent.clear":"清除","recent.clearConfirm":"清空最近使用记录？这不会删除设备上的 KDBX 文件。","recent.lastOpened":"上次打开 {time}","recent.pickAgain":"需重新选择文件","recent.remove":"从最近列表移除","recent.hint":"最近记录只保存数据库名称、文件名和打开时间；浏览器支持时会记住文件句柄以便直接打开，否则点击后会要求重新选择文件。","switcher.title":"数据库与历史","switcher.current":"当前","switcher.unlocked":"已解锁","switcher.noRecent":"还没有最近打开过的数据库","switcher.openOther":"打开其他文件…","switcher.loading":"正在读取最近记录…","panel.saveFileHintHost":"新数据库及其密钥文件保存在 DSH Host 的 {dir} 目录，无需下载。","panel.keyFileSaveHintHost":"生成的密钥文件保存在 DSH Host 的同一目录。","recent.hostVault":"Host 文件","files.title":"本地 Workspaces","files.refresh":"刷新","files.discover":"发现文件","files.refreshTitle":"重新读取 {root} 下的 KDBX 文件","files.upload":"上传文件","files.uploading":"上传中…","files.uploaded":"已上传 {name}","files.remove":"从列表移除","files.moreActions":"更多操作","files.deleteFile":"移除文件","files.deleteTitle":"移除文件","files.deleteConfirm":"将永久删除文件 {name}，此操作不可撤销。","files.deleted":"已移除文件 {name}","files.removeShort":"移除","files.removeCurrentTitle":"从列表移除当前文件（不删除磁盘文件）","files.restore":"恢复已移除（{count}）","files.empty":"没有找到 .kdbx 文件","files.allHidden":"所有文件都已从列表移除","files.loading":"正在读取文件…","files.selectPlaceholder":"选择 KDBX 文件","files.unlocked":"已解锁","files.recent":"最近","files.device":"设备文件","files.plugin":"插件目录","files.chooseHint":"请从上方下拉选择 KDBX 文件，或在右侧上传 .kdbx 文件。","files.current":"当前"},wn={"panel.title":"KDBX","panel.subtitle":"Local KeePass KDBX databases","panel.unlockTitle":"Unlock a vault","panel.unlockSubtitle":"Open a KDBX file from the device running this browser; the master password goes only to this Host and stays in memory by default.","panel.recent":"Recent","panel.noRecent":"No recent vaults yet","panel.openVaults":"Unlocked vaults","panel.useVault":"Switch","panel.tabUnlock":"Unlock","panel.tabCreate":"New vault","panel.newVaultAction":"Create a new KDBX vault","panel.pathPlaceholder":"/path/to/vault.kdbx","panel.pathRequired":"Choose a KDBX file first","panel.passwordPlaceholder":"Enter master password","panel.keyFilePlaceholder":"Key file path (optional)","panel.remember":"Remember password for agent tools","panel.rememberHint":"Stores the master password and key-file bytes in the local DSH credential store so agent tools can unlock this file; otherwise they stay only in memory.","panel.keyFileHint":"Optional; password and key file can be used together.","panel.keyFileHintHost":"Optional; the selected key file is also stored on the DSH Host and can be used with a password.","panel.unlock":"Unlock","panel.unlocking":"Unlocking…","panel.creating":"Creating…","panel.createTitle":"Create a new KDBX vault","panel.createName":"Database name","panel.createNamePlaceholder":"My vault","panel.createPassword":"Master password","panel.createConfirm":"Confirm master password","panel.mismatch":"The passwords do not match","panel.generateKeyFile":"Generate a new key file","panel.generateKeyFileHint":"Generates a random key file and later prompts you to save it to this device.","panel.keyFileRequired":"Choose a key file location when generating one","panel.overwrite":"Overwrite existing file","panel.overwriteKeyFile":"Overwrite existing key file","panel.create":"Create and unlock","panel.strongPassword":"Enter a master password or configure a key file","panel.securityNote":"Saves are atomic, the file mode is 600, and master passwords never enter logs.","panel.noVault":"No vault is unlocked","panel.back":"Back","panel.refreshStatus":"Refresh status","panel.credentialsUnavailable":"No DSH credential store is available in this profile, so the password cannot be remembered.","panel.openExisting":"Open","common.cancel":"Cancel","common.confirm":"Confirm","common.save":"Save","common.saving":"Saving…","common.saved":"Saved","common.delete":"Delete","common.close":"Close","common.copy":"Copy","common.copied":"Copied","common.use":"Use","common.generate":"Generate","common.regenerate":"Regenerate","common.loading":"Loading…","common.retry":"Retry","common.back":"Back","common.open":"Open","common.optional":"Optional","common.name":"Name","common.path":"Path","common.password":"Master password","common.error":"Something went wrong","common.dismiss":"Dismiss","common.remove":"Remove","common.add":"Add","common.confirmTitle":"Please confirm","common.discard":"Discard changes","errors.invalidCredentials":"The master password or key file is incorrect.","errors.locked":"The vault is locked. Unlock it again.","errors.fileExists":"The target file already exists.","errors.fileChanged":"The file changed on disk after unlocking. Reload it or force-save to overwrite it.","errors.fileNotFound":"The file was not found.","errors.notKdbx":"The selected file is not a KDBX database.","errors.unsupported":"This KDBX version or feature is not supported.","errors.corrupt":"The file is corrupt or cannot be decrypted.","errors.keyfile":"The key file is invalid.","errors.tooLarge":"The file exceeds the size limit.","errors.pathNotAllowed":"The path is outside the plugin allow-list.","errors.noCredentials":"A master password or key file is required.","errors.rawPasswordDisabled":"Tools cannot take a raw master password. Unlock in the vault panel or set passwordEnv.","errors.revealDisabled":"Agent reveal is disabled.","errors.mutationsDisabled":"Agent mutations are disabled.","errors.notFound":"The entry or group was not found.","errors.totp":"Could not generate TOTP: {message}","errors.generic":"Operation failed: {message}","toolbar.save":"Save","toolbar.saving":"Saving…","toolbar.lock":"Lock","toolbar.settings":"Database settings","toolbar.generator":"Password generator","toolbar.newEntry":"New entry","toolbar.newGroup":"New group","toolbar.search":"Search titles, usernames, URLs, notes, tags…","toolbar.allEntries":"All entries","toolbar.unsaved":"Unsaved changes","toolbar.saved":"Saved","toolbar.entryCount":"{count} entries","toolbar.filtered":"Showing {shown} of {total} entries","toolbar.searchInGroup":"Search in {group}…","toolbar.forceSave":"Force save","toolbar.reload":"Reload from device file","toolbar.refresh":"Refresh","toolbar.back":"Back","toolbar.savedToast":"Database saved","toolbar.lockedToast":"Locked","tree.all":"All entries","tree.recycle":"Recycle bin","tree.expand":"Expand","tree.collapse":"Collapse","tree.groups":"Groups","tree.loading":"Loading groups…","tree.selectGroup":"Select group","tree.root":"Root group","list.empty":"No entries","list.emptySearch":"No matching entries","list.emptyHint":"Use “New entry” to add one","list.expired":"Expired","list.totp":"TOTP","list.attachment":"{count} attachments","list.newTitle":"New entry","list.loading":"Loading entries…","list.noSelection":"Select an entry","list.noSelectionHint":"Select an entry from the list or create a new one.","list.groupHint":"Select a group to view or edit it.","entry.untitled":"Untitled","entry.title":"Title","entry.username":"Username","entry.password":"Password","entry.url":"URL","entry.notes":"Notes","entry.tags":"Tags","entry.tagsPlaceholder":"Separate with commas","entry.group":"Group","entry.customFields":"Custom fields","entry.addField":"Add field","entry.fieldName":"Field name","entry.fieldValue":"Field value","entry.fieldProtected":"Protected","entry.fieldNameRequired":"Custom fields need a name","entry.duplicateField":"Duplicate field name: {name}","entry.standardField":"Cannot use a standard field name: {name}","entry.expires":"Expires","entry.expiryTime":"Expiry time","entry.expiryRequired":"Set an expiry time when expiry is enabled","entry.advanced":"Advanced","entry.overrideUrl":"URL override","entry.icon":"Standard icon number","entry.iconInvalid":"The icon number must be an integer between 0 and 68","entry.fgColor":"Foreground color","entry.bgColor":"Background color","entry.colorPlaceholder":"#rrggbb","entry.attachments":"Attachments","entry.addAttachment":"Add attachment","entry.uploading":"Adding…","entry.attachmentExisting":"An attachment with this name exists and will be replaced.","entry.noAttachments":"No attachments","entry.download":"Download","entry.deleteAttachment":"Delete attachment","entry.deleteAttachmentConfirm":"Remove attachment “{name}” from this entry?","entry.history":"History","entry.historyEmpty":"No history yet","entry.historyLoad":"View history","entry.restoreHistory":"Restore","entry.restoreHistoryConfirm":"Restore the snapshot from {time}? The current state will be added to history.","entry.historyTime":"Time","entry.save":"Save entry","entry.saving":"Saving…","entry.delete":"Delete entry","entry.addAction":"Add","entry.removeAction":"Remove","entry.deletePermanently":"Delete permanently","entry.deleteConfirm":"Move “{title}” to the recycle bin?","entry.deletePermanentConfirm":"Permanently delete “{title}”? This cannot be undone.","entry.restore":"Restore from recycle bin","entry.saveSuccess":"Entry saved","entry.deleteSuccess":"Entry deleted","entry.restoreSuccess":"Entry restored","entry.copyPassword":"Copy password","entry.showPassword":"Show password","entry.hidePassword":"Hide password","entry.generate":"Generate","entry.openUrl":"Open URL","entry.mobileBack":"Back to list","entry.modified":"Modified: {time}","entry.markedProtected":"Protected fields are shown as password inputs by default.","entry.restoreHistorySuccess":"History restored","entry.attachmentAdded":"Attachment added","entry.attachmentRemoved":"Attachment removed","entry.historyLoadError":"Could not load history: {message}","entry.unsavedSwitchTitle":"Unsaved changes","entry.unsavedSwitch":"The current editor has unsaved changes. Continuing will discard them. Continue?","totp.title":"One-time password","totp.remaining":"Refreshes in {seconds}s","totp.copy":"Copy code","totp.error":"Could not generate code: {message}","group.title":"Group","group.root":"Root group","group.recycle":"Recycle bin","group.notes":"Notes","group.tags":"Tags","group.parent":"Parent group","group.entries":"Entries","group.groups":"Subgroups","group.save":"Save group","group.delete":"Delete group","group.deleteConfirm":"Move group “{name}” to the recycle bin? Its entries move with it.","group.deletePermanentConfirm":"Permanently delete group “{name}” and its contents?","group.deletePermanently":"Delete group permanently","group.emptyRecycle":"Empty recycle bin","group.emptyRecycleConfirm":"Permanently delete everything in the recycle bin?","group.restore":"Restore group","group.restoreSuccess":"Group restored","group.saveSuccess":"Group saved","group.deleteSuccess":"Group deleted","group.emptySuccess":"Removed {entries} entries and {groups} groups","group.rootCannotDelete":"The root group cannot be deleted","group.recycleCannotDelete":"The recycle bin cannot be deleted; empty it instead","group.directEntries":"Direct entries: {count}","group.totalEntries":"All entries: {count}","group.nameRequired":"The group name is required","settings.title":"Database settings","settings.pluginTitle":"Plugin settings","settings.general":"General","settings.autoLock":"Auto-lock after idle (minutes)","settings.autoLockHint":"Set 0 to disable. Idle vaults lock automatically after this time; dirty vaults are saved first when possible.","settings.autoLockInvalid":"Enter a whole number of minutes from 0 to 1440","settings.autoLockSaved":"Auto-lock time updated","settings.overview":"Overview","settings.name":"Name","settings.path":"Path","settings.keyFile":"Key file","settings.format":"Format","settings.kdf":"Key derivation","settings.cipher":"Cipher","settings.entries":"Entries","settings.groups":"Groups","settings.savedCredential":"Agent credential","settings.savedYes":"Saved","settings.savedNo":"Not saved","settings.credentials":"Change master password / key file","settings.newPassword":"New master password","settings.confirmPassword":"Confirm new password","settings.passwordMismatch":"The passwords do not match","settings.newKeyFile":"New key file","settings.generateKeyFile":"Generate a new key file","settings.removeKeyFile":"Stop using the key file","settings.removePassword":"Remove master password (use key file only)","settings.passwordConflict":"Cannot set a new password and remove the password at the same time","settings.invalidColor":"Colors must be in #RRGGBB format","settings.applyCredentials":"Update and save","settings.credentialsHint":"Leave the new password blank to keep the current one. Changes are written immediately. A remembered agent credential is updated when the new factors are available, or removed otherwise; unlock with Remember to store it again.","settings.needChange":"Enter a new password, a key file, or remove the key file","settings.credentialsSuccess":"Credentials updated","settings.formatKdf":"File format and KDF","settings.version":"Version","settings.kdfSelect":"Key derivation","settings.applyVersion":"Set version","settings.applyKdf":"Set KDF","settings.formatHint":"Changing format or KDF saves and re-encrypts the file immediately. KDBX 3 supports AES-KDF only.","settings.versionSuccess":"Version updated","settings.kdfSuccess":"KDF updated","settings.maintenance":"Maintenance","settings.cleanup":"Clean unused data","settings.cleanupHint":"Trim history to the database rules and remove unused attachments and custom icons.","settings.emptyRecycle":"Empty recycle bin","settings.createRecycle":"Create recycle bin","settings.forgetCredential":"Forget saved agent credential","settings.forgetCredentialHint":"After removal, agent tools need a password, passwordEnv, or an unlock in the panel.","settings.reload":"Reload from device file","settings.reloadHint":"Discard unsaved in-memory changes and reread the KDBX file on this device.","settings.merge":"Merge another vault","settings.mergePath":"Other KDBX file","settings.mergePassword":"Other vault master password","settings.mergeKeyFile":"Other vault key file","settings.mergeButton":"Merge and save","settings.mergeHint":"Choose another KDBX file from this device. Both databases must share the same root UUID; merge handles additions, edits and deletions with KeePass rules.","settings.mergeSuccess":"Merged and saved","settings.cleanupSuccess":"Cleaned and saved","settings.forgetSuccess":"Saved agent credential removed","settings.reloadSuccess":"Reloaded from the device file","settings.confirmCleanup":"Clean history, unused attachments and icons?","settings.confirmEmpty":"Permanently delete everything in the recycle bin?","settings.confirmForget":"Delete this vault’s master password from the DSH credential store?","settings.confirmReload":"Discard unsaved in-memory changes and reload from disk?","settings.confirm":"Confirm","settings.warning":"This cannot be undone.","settings.kdfUnavailable3":"KDBX 3 uses AES-KDF","settings.mergePathRequired":"Choose the KDBX file to merge first","settings.kdfSummaryArgon":"{algorithm} · {memory} MiB · {iterations} passes · parallelism {parallelism}","settings.kdfSummaryAes":"AES-KDF · {rounds} rounds","settings.emptySuccess":"Recycle bin emptied","settings.createRecycleSuccess":"Recycle bin created","settings.noRecycle":"This database has no recycle bin enabled","settings.close":"Close","gen.title":"Password generator","gen.modePassword":"Random password","gen.modePassphrase":"Passphrase","gen.length":"Length","gen.lowercase":"Lowercase letters","gen.uppercase":"Uppercase letters","gen.digits":"Digits","gen.symbols":"Symbols","gen.excludeAmbiguous":"Exclude ambiguous characters (Il1O0o)","gen.words":"Word count","gen.separator":"Separator","gen.capitalize":"Capitalize words","gen.includeNumber":"Include a random number","gen.generate":"Generate","gen.result":"Generated value","gen.entropy":"About {bits} bits of entropy","gen.use":"Use in entry","gen.error":"Generation failed: {message}","gen.needClass":"Select at least one character class","gen.regenerate":"Regenerate","gen.copied":"Generated value copied","modal.close":"Close","modal.unsavedWarn":"Closing this dialog does not discard content already saved to the file.","common.on":"on","common.off":"off","common.copyFailed":"Copy failed; select the text manually.","common.replace":"Replace","panel.agentAccessSummary":"Agent tools: reveal protected content {reveal}, edit vault content {mutations}, raw password arguments {passwordArgs}. Revealed values and attachment contents enter tool results and session logs.","panel.agentToolsDisabled":"Agent tools are disabled in the plugin configuration.","toolbar.vaults":"Vaults & history","toolbar.unsavedBanner":"There are unsaved editor changes; auto-lock is paused until you save or discard them.","toolbar.newEntryHint":"Creates and saves a new entry immediately","toolbar.newGroupHint":"Creates and saves a new group immediately","entry.deleteNoRecycleConfirm":"This vault has no enabled recycle bin. Permanently delete “{title}”? This cannot be undone.","group.deleteNoRecycleConfirm":"This vault has no enabled recycle bin. Permanently delete group “{name}” and its contents? This cannot be undone.","entry.restoreHistoryUnsavedConfirm":"Restore the snapshot from {time}? Unsaved edits will be discarded, and the current saved state will be added to history.","entry.replaceAttachmentTitle":"Replace attachment","entry.replaceAttachmentConfirm":"An attachment named “{name}” already exists and will be replaced. Continue?","entry.createSuccess":"New entry created and saved","group.createSuccess":"Group “{name}” created and saved","group.edit":"Edit group","settings.agentAccess":"Agent access","common.change":"Change","panel.kdbxFile":"KDBX file","panel.openKdbxFile":"Open KDBX file","panel.saveLocation":"Save location","panel.chooseSaveLocation":"Choose save location","panel.keyFileChoice":"Key file (optional)","panel.chooseKeyFile":"Choose key file","panel.keyFileTarget":"Key file location","panel.chooseKeyFileTarget":"Choose key file location","file.fileName":"File name","file.fileNameRequired":"Enter a file name","file.home":"Home","file.up":"Up","file.showAll":"Show all files","file.loading":"Loading folder…","file.loadError":"Could not read folder: {message}","file.empty":"Nothing to show in this folder","file.truncated":"The listing was truncated; only the first part is shown","panel.openFileHint":"Choose a .kdbx file from the device running this browser.","panel.saveFileHint":"Save the new database to this device after creating it.","panel.openFileHintDevice":"Pick a .kdbx file from the device running this browser. It is uploaded to a temporary Host work copy; saves write back to this device or prompt for a download.","panel.saveFileHintDevice":"After creation the .kdbx file can be saved in this browser; mobile devices are prompted to download it.","panel.deviceSaveHint":"Downloads {name} to this device; after creation you can also use “Save to device”.","panel.keyFileSaveHint":"A random key file is generated and you will be prompted to save it to this device.","panel.browserSession":"Browser session","panel.securityNoteDevice":"KDBX bytes go only to a private temporary copy on this DSH Host; nothing reaches your device until it is written back or downloaded. Master passwords never enter logs.","panel.securityNoteHost":"This vault is stored on the DSH Host, and saves write directly back to the Host file. Master passwords never enter logs.","panel.securityNoteNew":"New vaults and their key files are stored directly in the persistent DSH Host directory; no write-back or download is needed. Master passwords never enter logs.","local.deviceFile":"File on this device","local.kdbxDescription":"KDBX database","local.keyFileDescription":"Key file","local.mergeDescription":"KDBX file to merge","local.pending":"Not saved to device yet","toolbar.saveToDevice":"Save to device","toolbar.savingToDevice":"Saving to device…","toolbar.deviceSavedToast":"Saved to device","toolbar.savedHostOnlyToast":"Saved to the temporary Host copy; not on your device yet","toolbar.saveTempTitle":"Saves to the temporary Host copy; use “Save to device” to update your file","toolbar.downloadCopy":"Download copy","toolbar.downloadedToast":"Downloaded copy: {name}","toolbar.unsavedToDevice":"Changes are not on your device yet; they exist only in the temporary Host copy.","toolbar.localWriteFailed":"Could not write the local file: {message}","toolbar.browserCopy":"temporary browser copy","toolbar.lockUnsavedToDeviceConfirm":"Changes have not been saved to your device. Locking deletes the temporary Host copy, so undownloaded changes are lost. Lock anyway?","toolbar.lockUnsavedToDeviceLabel":"Lock anyway","settings.localFile":"Local file","settings.localFileHandle":"Writable file on this device","settings.localFilePending":"Temporary Host copy only; not saved to device","settings.temporaryCopy":"Temporary browser copy","download.title":"Save to device","download.save":"Save to device","download.close":"Later","download.vaultHint":"The new database {name} is not on your device yet. Save it now or it will be lost when this vault locks or closes.","download.keyFileHint":"The new key file {name} must be saved to your device; without it the vault cannot be decrypted.","download.savedToast":"Download started for {name}","download.failed":"Could not save to device: {message}","errors.tooManyVaults":"Too many vaults are open at once; lock one first.","errors.vaultDirty":"The vault has unsaved changes.","errors.localWriteFailed":"Could not write the local file: {message}","errors.localWritePermission":"Permission to write that file was denied. Choose the file again or use “Download copy”.","errors.localPickerFailed":"Could not open the file picker: {message}","errors.localReadFailed":"Could not read the selected file: {message}","errors.uploadTooLarge":"The file exceeds the upload limit ({limit}).","recent.title":"Recent databases","recent.clear":"Clear","recent.clearConfirm":"Clear recent databases? This does not delete any KDBX files on your device.","recent.lastOpened":"Last opened {time}","recent.pickAgain":"Choose file again","recent.remove":"Remove from recent databases","recent.hint":"Recent entries store only the database name, file name and open time. Browsers that support it remember the file handle for direct reopening; otherwise you will choose the file again after clicking.","switcher.title":"Vaults & history","switcher.current":"Current","switcher.unlocked":"Unlocked","switcher.noRecent":"No recent databases yet","switcher.openOther":"Open another file…","switcher.loading":"Loading recent databases…","panel.saveFileHintHost":"New databases and their key files are stored on the DSH Host in {dir}; no download is needed.","panel.keyFileSaveHintHost":"The generated key file is stored in the same DSH Host directory.","recent.hostVault":"Host file","files.title":"Local Workspaces","files.refresh":"Refresh","files.discover":"Discover files","files.refreshTitle":"Reload KDBX files under {root}","files.upload":"Upload file","files.uploading":"Uploading…","files.uploaded":"Uploaded {name}","files.remove":"Remove from list","files.moreActions":"More actions","files.deleteFile":"Remove file","files.deleteTitle":"Remove file","files.deleteConfirm":"Permanently delete {name}? This cannot be undone.","files.deleted":"Removed {name}","files.removeShort":"Remove","files.removeCurrentTitle":"Remove the current file from the list (keeps the file on disk)","files.restore":"Restore removed ({count})","files.empty":"No .kdbx files found","files.allHidden":"All files are hidden from the list","files.loading":"Loading files…","files.selectPlaceholder":"Select a KDBX file","files.unlocked":"Unlocked","files.recent":"Recent","files.device":"Device file","files.plugin":"Plugin folder","files.chooseHint":"Choose a KDBX file from the dropdown above, or upload a .kdbx file on the right.","files.current":"Current"},ja=`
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
`,{useCallback:Te,useEffect:Fe,useMemo:la,useRef:$e,useState:A}=r,Ca="dshKdbx";function Xa(e){let{unlocked:a,created:n,...l}=R(e);return l}function vn(){let[e,a]=A(()=>typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(max-width: 900px)").matches);return Fe(()=>{var s;if(typeof window>"u"||typeof window.matchMedia!="function")return;let n=window.matchMedia("(max-width: 900px)"),l=()=>a(n.matches);return(s=n.addEventListener)==null||s.call(n,"change",l),()=>{var b;return(b=n.removeEventListener)==null?void 0:b.call(n,"change",l)}},[]),e}function ha(e){let a=String(e||""),n=Math.max(a.lastIndexOf("/"),a.lastIndexOf("\\"));return n>=0?a.slice(n+1):a}function En(e,a){return!a||!Array.isArray(e)?null:e.find(n=>n&&(a.hostPath?n.path===a.hostPath:n.fileName===a.fileName&&(n.name||"")===(a.name||"")))||null}async function Fn(e,a){let n=null,l=!1;if(e.handle){let s=await Vt(e.handle);s?n={fileName:s.file.name||e.fileName,file:s.file,handle:s.handle,recentId:e.id}:(l=!0,await rn(e.id).catch(()=>{}))}if(!n){let s=await aa({description:a("local.kdbxDescription"),extensions:[".kdbx"],writable:!0});if(!s)return{picked:null,handleCleared:l};n=s.fileName===e.fileName?{...s,recentId:e.id}:s}return{picked:n,handleCleared:l}}function Cn({tt:e,config:a,initialError:n,initialLocalFile:l,initialHostTarget:s,createMode:b=!1,onOpened:h}){let k=b?"create":"unlock",[f,p]=A(l||null),[m,x]=A(s||null),[w,g]=A(""),[B,c]=A(""),[N,te]=A(""),[v,U]=A(null),[ne,Z]=A(!1),[S,j]=A(!1),[P,M]=A(n||""),[ye,he]=A(!1),Be=$e(null),ue=a&&a.vaultDir||"~/.dsh/kdbx-vaults";Fe(()=>{n&&M(n)},[n]),Fe(()=>{l&&(p(l),x(null),U(null),Z(!1),g(""),c(""))},[l]),Fe(()=>{s&&(p(null),x(s),U(null),Z(!1),g(""),c(""))},[s]),Fe(()=>{var V;(f||m)&&k==="unlock"&&((V=Be.current)==null||V.focus())},[f,m,k]);function Me(V){Z(V),V&&U(null)}function ge(){return`${N.trim().replace(/\.kdbx$/i,"").replace(/[\\/:*?"<>|\0]/g,"").trim()||"vault"}.kdbx`}function W(){return`${ge().replace(/\.kdbx$/i,"")||"vault"}.key`}async function D(){if(!ye){he(!0),M("");try{let V=await aa({description:e("local.keyFileDescription")});if(!V)return;if(V.file.size>1024*1024){M(e("errors.keyfile"));return}U(V)}catch(V){M(O(e,V))}finally{he(!1)}}}async function Y(V){var Le,fe,se,Ie;if(V.preventDefault(),M(""),k==="unlock"){if(!f&&!m){M(e("files.chooseHint"));return}if(!w&&!v&&!(m&&m.keyFile)){M(e("errors.noCredentials"));return}}else{if(w!==B){M(e("panel.mismatch"));return}if(!w&&!v&&!ne){M(e("panel.strongPassword"));return}}if(v&&v.file.size>1024*1024){M(e("errors.keyfile"));return}j(!0);try{if(k==="unlock"){if(m){let oe=v?await Ye(v.file):void 0,ce=await T("unlock",{path:m.path,password:w,keyFile:v?void 0:m.keyFile||void 0,keyFileBase64:oe}),me=Xa(ce);oa(me.id),await Ia({id:m.recentId,fileName:me.fileName||m.fileName,name:me.name||"",size:(Le=me.fileSize)!=null?Le:null,handle:null,hostPath:me.path||m.path,hostKeyFile:((fe=me.keyFile)==null?void 0:fe.path)||(v?null:m.keyFile)||null}).catch(()=>{}),g(""),c(""),h(me);return}let Ne=await Ye(f.file),_e=v?await Ye(v.file):void 0,Ve=await T("openUploaded",{fileName:f.fileName,dataBase64:Ne,password:w,keyFileBase64:_e}),we=Xa(Ve);dt(we.id,{fileName:f.fileName,handle:f.handle||null}),je(we.id,{needsDownload:!1,lastError:null}),await Ia({id:f.recentId,fileName:f.fileName||f.file.name,name:we.name||"",size:f.file.size,handle:f.handle||null}).catch(()=>{}),g(""),c(""),h(we);return}let be=ge(),pe=!ne&&v?await Ye(v.file):void 0,Oe=await T("createUploaded",{fileName:be,name:N.trim()||void 0,password:w,keyFileBase64:pe,generateKeyFile:ne}),re=Xa(Oe);oa(re.id),await Ia({fileName:re.fileName||be,name:re.name||N.trim()||"",size:(se=re.fileSize)!=null?se:null,handle:null,hostPath:re.path,hostKeyFile:((Ie=re.keyFile)==null?void 0:Ie.path)||null}).catch(()=>{}),g(""),c(""),h(re)}catch(be){M(O(e,be))}finally{j(!1)}}let X=k==="create"?e("panel.createTitle"):m?m.fileName||ha(m.path):f?f.fileName:e("panel.unlockTitle"),He=k==="create"?e("panel.saveFileHintHost",{dir:ue}):m?m.path:e(f?"local.deviceFile":"files.chooseHint");return r.createElement("div",{className:"dsh-kdbx-unlock"},r.createElement("div",{className:"dsh-kdbx-unlock-inner"},r.createElement("div",{className:"dsh-kdbx-unlock-head"},r.createElement("strong",{title:X},X),r.createElement("span",{title:He},He)),P?r.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},P):null,r.createElement("form",{className:"dsh-kdbx-unlock-form",onSubmit:V=>{Y(V)}},k==="create"?r.createElement(r.Fragment,null,r.createElement(ae,{label:e("panel.createName")},r.createElement("input",{className:"dsh-kdbx-input",value:N,placeholder:e("panel.createNamePlaceholder"),onChange:V=>te(V.target.value),autoComplete:"off"})),r.createElement("div",{className:"dsh-kdbx-field"},r.createElement("span",{className:"dsh-kdbx-field-label"},e("panel.saveLocation")),r.createElement("div",{className:"dsh-kdbx-file-card","data-prominent":"true"},r.createElement("span",{className:"dsh-kdbx-file-icon"},r.createElement(C,{name:"file",size:17})),r.createElement("div",{className:"dsh-kdbx-file-meta"},r.createElement("strong",null,ge()),r.createElement("span",{title:ue},ue))),r.createElement("span",{className:"dsh-kdbx-field-hint"},e("panel.saveFileHintHost",{dir:ue})))):null,k==="create"||f||m?r.createElement(r.Fragment,null,r.createElement("div",{className:"dsh-kdbx-form-grid"},r.createElement(ae,{label:e("common.password")},r.createElement("input",{className:"dsh-kdbx-input",type:"password",ref:Be,value:w,placeholder:e("panel.passwordPlaceholder"),onChange:V=>g(V.target.value),autoComplete:k==="create"?"new-password":"current-password"})),k==="create"?r.createElement(ae,{label:e("panel.createConfirm")},r.createElement("input",{className:"dsh-kdbx-input",type:"password",value:B,onChange:V=>c(V.target.value),autoComplete:"new-password"})):null),k==="create"?r.createElement("div",{className:"dsh-kdbx-check-grid"},r.createElement("label",{className:"dsh-kdbx-check"},r.createElement("input",{type:"checkbox",checked:ne,onChange:V=>Me(V.target.checked)}),r.createElement("span",null,e("panel.generateKeyFile")))):null,k==="create"&&ne?r.createElement("div",{className:"dsh-kdbx-field"},r.createElement("span",{className:"dsh-kdbx-field-label"},e("panel.keyFileTarget")),r.createElement("div",{className:"dsh-kdbx-file-card"},r.createElement("span",{className:"dsh-kdbx-file-icon"},r.createElement(C,{name:"key",size:17})),r.createElement("div",{className:"dsh-kdbx-file-meta"},r.createElement("strong",null,W()),r.createElement("span",{title:ue},ue))),r.createElement("span",{className:"dsh-kdbx-field-hint"},e("panel.keyFileSaveHintHost"))):r.createElement(ca,{tt:e,label:e("panel.keyFileChoice"),value:(v==null?void 0:v.fileName)||(m!=null&&m.keyFile?ha(m.keyFile):""),detail:v?e("local.deviceFile"):(m==null?void 0:m.keyFile)||"",onChoose:()=>{D()},onClear:v||m!=null&&m.keyFile?()=>{U(null),m!=null&&m.keyFile&&x({...m,keyFile:null})}:void 0,chooseLabel:e("panel.chooseKeyFile"),hint:e(k==="create"?"panel.keyFileHintHost":"panel.keyFileHint"),disabled:ye}),r.createElement("div",{className:"dsh-kdbx-field-hint"},et(e,a)),r.createElement("div",{className:"dsh-kdbx-unlock-note"},e(k==="create"?"panel.securityNoteNew":m?"panel.securityNoteHost":"panel.securityNoteDevice")),r.createElement("button",{type:"submit",className:"dsh-kdbx-btn dsh-kdbx-btn-primary dsh-kdbx-unlock-submit",disabled:S||ye},S?r.createElement(ze,{label:e(k==="create"?"panel.creating":"panel.unlocking")}):r.createElement(r.Fragment,null,r.createElement(C,{name:k==="create"?"plus":"unlock",size:16})," ",e(k==="create"?"panel.create":"panel.unlock")))):r.createElement("div",{className:"dsh-kdbx-field-hint"},e("files.chooseHint")))))}function Dn({tt:e,vault:a,config:n,onVaultChange:l,onLocked:s,onQueueDownload:b,notify:h,draftGuardRef:k,sidebarHeader:f}){let p=a.id,[m,x]=A(null),[w,g]=A([]),[B,c]=A([]),[N,te]=A(0),[v,U]=A("all"),[ne,Z]=A(""),[S,j]=A(""),[P,M]=A(null),[ye,he]=A(!1),[Be,ue]=A(!1),[Me,ge]=A(!0),[W,D]=A(!1),[Y,X]=A(null),[He,V]=A(()=>new Set),[Le,fe]=A(!1),[se,Ie]=A(""),[be,pe]=A(""),[Oe,re]=A(!1),[Ne,_e]=A(!1),[Ve,we]=A(null),[oe,ce]=A(!1),[me,le]=A(!1),Ge=vn(),Pe=$e(Ge),ve=$e(0),de=$e(null),o=$e(null),F=$e(null),[J,ie]=Fa(e),Ae=$e(Date.now()),_=it(p),L=Te(u=>{let K=u&&typeof u=="object"?u.code:void 0;if(K==="vault-locked"){oa(p),s(O(e,u));return}if(K==="group-not-found"){U("all"),Z(""),j(""),le(!1),M(null),X(null);return}X({message:O(e,u),code:K||""}),T("info",{vault:p}).then(ee=>l(R(ee))).catch(()=>{})},[e,s,l,p]),Q=Te(async()=>{try{let u=R(await T("tree",{vault:p}));x(u.tree),g(u.groups||[]),u.vault&&l(u.vault)}catch(u){L(u)}finally{ge(!1)}},[p,l,L]),y=Te(async(u,K)=>{let ee=++ve.current;ue(!0);try{let Ze=R(await T("list",{vault:p,groupId:u,query:K,limit:500}));if(ee!==ve.current)return;c(Ze.entries||[]),te(Ze.total||0)}catch(Ze){ee===ve.current&&L(Ze)}finally{ee===ve.current&&ue(!1)}},[p,L]);Fe(()=>{Q()},[Q]),Fe(()=>{if(!ne.trim()){j("");return}let u=setTimeout(()=>j(ne.trim()),250);return()=>clearTimeout(u)},[ne]),Fe(()=>{y(v,S)},[y,v,S]),Fe(()=>{let u=["pointerdown","keydown","wheel","touchstart","input"],K=()=>{Ae.current=Date.now(),T("touch",{vault:p}).catch(Qe=>{Qe&&Qe.code==="vault-locked"&&L(Qe)})},ee=()=>{Date.now()-Ae.current<15e3||K()};for(let Qe of u)window.addEventListener(Qe,ee,{passive:!0});oe&&K();let Ze=oe?setInterval(()=>{K()},15e3):null;return()=>{for(let Qe of u)window.removeEventListener(Qe,ee);Ze&&clearInterval(Ze)}},[p,L,oe]),Fe(()=>{if(!oe)return;let u=K=>{K.preventDefault(),K.returnValue=""};return window.addEventListener("beforeunload",u),()=>window.removeEventListener("beforeunload",u)},[oe]);let q=la(()=>v==="all"?null:w.find(u=>u.id===v)||null,[w,v]),xe=la(()=>{var u;return((u=w.find(K=>K.isRoot))==null?void 0:u.id)||""},[w]),ke=la(()=>{var u;return((u=w.find(K=>K.isRecycleBin))==null?void 0:u.id)||""},[w]),Ce=la(()=>v==="all"?null:Qa(m,v),[m,v]),ea=!!(ke&&v===ke),sa=!!(a.recycleBinEnabled&&ke);Fe(()=>{Ge&&!Pe.current&&Ce&&!P&&le(!0),Pe.current=Ge},[Ge,Ce,P]);async function Re(){return oe?await J({title:e("entry.unsavedSwitchTitle"),message:e("entry.unsavedSwitch"),confirmLabel:e("common.discard"),danger:!0}):!0}Fe(()=>{if(k)return k.current={confirmDiscard:Re},()=>{k.current&&(k.current=null)}});async function Da(u){u!==v&&await Re()&&(U(u),le(!1),M(null),Z(""),j(""))}function Ke(u){V(K=>{let ee=new Set(K);return ee.has(u)?ee.delete(u):ee.add(u),ee})}async function $a(u){if(!(P&&P.id===u)&&await Re()){ce(!1),le(!1),he(!0),X(null);try{let K=R(await T("get",{vault:p,entryId:u}));M(K)}catch(K){L(K)}finally{he(!1)}}}function Ba(u,K){ce(!1),le(!1),M(u),X(null),K&&l(K),Q(),y(v,S)}function Na(u){ce(!1),le(!1),M(null),X(null),u&&l(u),Q(),y(v,S)}function i(u){X(null),u&&l(u),Q(),y(v,S)}function E(u,K){X(null),le(!1),u&&l(u),K===v?(U("all"),Z(""),j(""),M(null),y("all","")):y(v,S),Q()}function z(){M(null),ce(!1),le(!1),U("all"),Z(""),j(""),X(null),y("all","")}async function $(u=!1){D(!0),X(null);try{let K=await Se(p,{force:u}),ee=We(p);l(K),Q(),y(v,S),h(e(ee&&ee.needsDownload?"toolbar.savedHostOnlyToast":"toolbar.savedToast"))}catch(K){L(K)}finally{D(!1)}}async function G(){if(!W){D(!0),X(null);try{if(!await De())return;let u=await qt(p);u&&u.info&&l(u.info),Q(),y(v,S),h(e("toolbar.deviceSavedToast"))}catch(u){L(u)}finally{D(!1)}}}async function Ee(){if(!W){D(!0),X(null);try{if(!await De())return;let u=await Wt(p);u&&u.info&&l(u.info),h(e("toolbar.downloadedToast",{name:u.fileName}))}catch(u){L(u)}finally{D(!1)}}}async function De(){return P&&de.current?!!await de.current():!P&&Ce&&F.current&&oe?!!await F.current():!0}async function qe(){if(!W){if(P&&de.current){await de.current();return}if(!P&&Ce&&F.current&&oe){await F.current();return}await $(!1)}}async function ma(){let u=oe;u&&!await Re()||(u&&(M(null),ce(!1),le(!1),U("all"),Z(""),j("")),_e(!0))}async function zn(){await Re()&&(M(null),le(!1))}async function Tn(){await Re()&&le(!1)}async function Hn(){if(!await Re())return;let u=We(p);if(!(u&&u.needsDownload&&!await J({title:e("toolbar.lock"),message:e("toolbar.lockUnsavedToDeviceConfirm"),confirmLabel:e("toolbar.lockUnsavedToDeviceLabel"),danger:!0}))){D(!0);try{await T("lock",{vault:p}),oa(p),s()}catch(K){L(K),D(!1)}}}async function Pn(){if(await J({title:e("settings.reload"),message:e("settings.confirmReload"),confirmLabel:e("settings.reload"),danger:!0})){D(!0),X(null);try{let u=a.temporary||We(p)?await ut(p,{force:!0}):R(await T("reload",{vault:p,force:!0}));if(!u)return;M(null),l(u),Q(),y(v,S),h(e("settings.reloadSuccess"))}catch(u){L(u)}finally{D(!1)}}}async function Rn(){if(!xe||W||!await Re())return;let u=q&&!q.isRecycleBin?q.id:xe;D(!0),X(null);try{let K=R(await T("createEntry",{vault:p,groupId:u,fields:{Title:e("list.newTitle")}})),ee=await Se(p);le(!1),M(K),Z(""),j(""),v!==u&&U(u),l(ee),Q(),y(v==="all"?"all":u,""),h(e("entry.createSuccess"))}catch(K){L(K)}finally{D(!1)}}async function Et(){if(!xe||Oe)return;let u=se.trim();if(!u){pe(e("group.nameRequired"));return}let K=q&&!q.isRecycleBin?q.id:xe;re(!0),pe("");try{let ee=R(await T("createGroup",{vault:p,parentId:K,name:u})),Ze=await Se(p),Qe=new Set(w.map(Ga=>Ga.id)),Va=(ee.groups||[]).find(Ga=>!Qe.has(Ga.id));x(ee.tree),g(ee.groups||[]),l(Ze),fe(!1),Ie(""),pe(""),le(!1),M(null),Z(""),j(""),Va&&(U(Va.id),y(Va.id,"")),Q(),h(e("group.createSuccess",{name:u}))}catch(ee){ee&&ee.code==="vault-locked"||pe(O(e,ee)),L(ee)}finally{re(!1)}}async function Kn(){!xe||W||ea||await Re()&&(Ie(""),pe(""),fe(!0))}let Mn=N>B.length?e("toolbar.filtered",{shown:B.length,total:N}):e("toolbar.entryCount",{count:N}),Ln=e(S?"list.emptySearch":"list.empty"),In=e(S?"toolbar.search":"list.emptyHint"),Ft=q?e("toolbar.searchInGroup",{group:q.isRecycleBin?e("tree.recycle"):q.name||e("group.title")}):e("toolbar.search");return r.createElement("div",{className:`dsh-kdbx-app${P?" dsh-kdbx-has-detail":me&&Ce?" dsh-kdbx-show-group-detail":""}`},r.createElement("aside",{className:"dsh-kdbx-sidebar dsh-kdbx-filesidebar"},f),r.createElement("aside",{className:"dsh-kdbx-sidebar dsh-kdbx-entrysidebar"},r.createElement("section",{className:"dsh-kdbx-listpane","aria-label":e("panel.title")},r.createElement("div",{className:"dsh-kdbx-list-head"},r.createElement("select",{className:"dsh-kdbx-input dsh-kdbx-mobile-groups","aria-label":e("tree.selectGroup"),value:v,onChange:u=>{Da(u.target.value)}},r.createElement("option",{value:"all"},e("tree.all")),w.map(u=>r.createElement("option",{key:u.id,value:u.id},`${" ".repeat(Math.max(0,(u.depth||0)*2))}${u.isRecycleBin?e("tree.recycle"):u.name||e("group.title")}`))),r.createElement("div",{className:"dsh-kdbx-search-wrap"},r.createElement("span",{className:"dsh-kdbx-search-icon"},r.createElement(C,{name:"search",size:15})),r.createElement("input",{className:"dsh-kdbx-input dsh-kdbx-search",value:ne,placeholder:Ft,"aria-label":Ft,onChange:u=>Z(u.target.value),spellCheck:!1})),r.createElement("div",{className:"dsh-kdbx-list-meta"},r.createElement("span",{className:"dsh-kdbx-muted"},Mn),r.createElement("div",{className:"dsh-kdbx-list-actions"},r.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:W||!xe||ea,title:e("toolbar.newGroupHint"),onClick:()=>{Kn()}},r.createElement(C,{name:"folder",size:13})," ",e("toolbar.newGroup")),q?r.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",title:e("group.edit"),onClick:()=>le(!0)},r.createElement(C,{name:"settings",size:13})," ",e("group.edit")):null))),r.createElement("div",{className:"dsh-kdbx-list-scroll","aria-busy":Be},Be&&B.length===0?r.createElement(ze,{label:e("list.loading")}):B.length===0?r.createElement(ra,{icon:S?"search":"file",title:Ln,hint:In}):B.map(u=>{let K=da(e,u),ee=Lt(u,K);return r.createElement("button",{type:"button",className:"dsh-kdbx-entry-row",key:u.id,"data-selected":P&&P.id===u.id?"true":void 0,onClick:()=>{$a(u.id)}},r.createElement("span",{className:"dsh-kdbx-entry-avatar","aria-hidden":"true"},(K||"?").trim().charAt(0).toUpperCase()||"?"),r.createElement("span",{className:"dsh-kdbx-entry-main"},r.createElement("span",{className:"dsh-kdbx-entry-title"},K),r.createElement("span",{className:"dsh-kdbx-entry-sub"},ee),u.expired||u.hasTotp||u.attachmentCount>0?r.createElement("span",{className:"dsh-kdbx-entry-badges"},u.expired?r.createElement("span",{className:"dsh-kdbx-badge dsh-kdbx-badge-warn"},e("list.expired")):null,u.hasTotp?r.createElement("span",{className:"dsh-kdbx-badge dsh-kdbx-badge-accent"},e("list.totp")):null,u.attachmentCount>0?r.createElement("span",{className:"dsh-kdbx-badge"},e("list.attachment",{count:u.attachmentCount})):null):null))})))),r.createElement("main",{className:"dsh-kdbx-main"},r.createElement("div",{className:"dsh-kdbx-mainbar"},r.createElement("div",{className:"dsh-kdbx-mainbar-info"},r.createElement("div",{className:"dsh-kdbx-mainbar-title",title:a.name||a.fileName},r.createElement("span",null,a.name||a.fileName||e("panel.title")),a.dirty||oe?r.createElement("span",{className:"dsh-kdbx-status-dot"},e("toolbar.unsaved")):null,_&&_.needsDownload?r.createElement("span",{className:"dsh-kdbx-status-dot dsh-kdbx-status-dot-accent"},e("local.pending")):null),r.createElement("div",{className:"dsh-kdbx-mainbar-path",title:a.temporary?(_==null?void 0:_.fileName)||a.fileName:a.path},a.temporary?`${(_==null?void 0:_.fileName)||a.fileName||""} · ${_!=null&&_.handle?e("local.deviceFile"):e("toolbar.browserCopy")}`:a.path)),r.createElement("div",{className:"dsh-kdbx-mainbar-actions"},r.createElement("div",{className:"dsh-kdbx-mainbar-tools"},r.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:W||!a.dirty&&!oe,title:a.temporary&&_&&!_.handle?e("toolbar.saveTempTitle"):e("toolbar.save"),onClick:()=>{qe()}},W?r.createElement(ze,{label:e("toolbar.saving")}):r.createElement(r.Fragment,null,r.createElement(C,{name:"save",size:14})," ",e("toolbar.save"))),a.temporary&&_&&!_.handle?r.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-accent",title:e("toolbar.saveToDevice"),disabled:W,onClick:()=>{G()}},r.createElement(C,{name:"download",size:14})," ",e("toolbar.saveToDevice")):null,r.createElement("button",{type:"button",className:"dsh-kdbx-btn",title:e("toolbar.generator"),"aria-label":e("toolbar.generator"),onClick:()=>we({onUse:null})},r.createElement(C,{name:"refresh",size:14}),r.createElement("span",{className:"dsh-kdbx-suppress-mobile"},e("toolbar.generator"))),r.createElement("button",{type:"button",className:"dsh-kdbx-btn",title:e("toolbar.settings"),"aria-label":e("toolbar.settings"),onClick:()=>{ma()}},r.createElement(C,{name:"settings",size:14}),r.createElement("span",{className:"dsh-kdbx-suppress-mobile"},e("toolbar.settings"))),r.createElement("button",{type:"button",className:"dsh-kdbx-btn",title:e("toolbar.lock"),disabled:W,onClick:()=>{Hn()}},r.createElement(C,{name:"lock",size:14})," ",e("toolbar.lock"))),r.createElement("div",{className:"dsh-kdbx-mainbar-entry-actions"},r.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-mainbar-add",disabled:W||!xe||ea,title:e("toolbar.newEntryHint"),onClick:()=>{Rn()}},r.createElement(C,{name:"plus",size:13})," ",e("entry.addAction")),r.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-btn-danger",disabled:W||!P||ye,title:e("entry.delete"),onClick:()=>{var u;(u=o.current)==null||u.call(o)}},r.createElement(C,{name:"trash",size:13})," ",e("entry.removeAction"))))),Y?r.createElement("div",{className:"dsh-kdbx-banner dsh-kdbx-banner-error",role:"alert"},r.createElement(C,{name:"warning",size:15}),r.createElement("span",null,Y.message),Y.code==="file-changed"?r.createElement(r.Fragment,null,r.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:W,onClick:()=>{$(!0)}},e("toolbar.forceSave")),r.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:W,onClick:()=>{Pn()}},e("toolbar.reload"))):null,r.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("common.dismiss"),"aria-label":e("common.dismiss"),onClick:()=>X(null)},r.createElement(C,{name:"close",size:14}))):null,_&&_.lastError?r.createElement("div",{className:"dsh-kdbx-banner dsh-kdbx-banner-error",role:"alert"},r.createElement(C,{name:"warning",size:15}),r.createElement("span",null,O(e,_.lastError)),r.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-btn-accent",disabled:W,onClick:()=>{Ee()}},e("toolbar.downloadCopy")),r.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:W,onClick:()=>{G()}},e("toolbar.saveToDevice"))):_&&_.needsDownload?r.createElement("div",{className:"dsh-kdbx-banner",role:"status"},r.createElement(C,{name:"info",size:15}),r.createElement("span",null,e("toolbar.unsavedToDevice")),r.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-btn-accent",disabled:W,onClick:()=>{G()}},e("toolbar.saveToDevice"))):null,oe?r.createElement("div",{className:"dsh-kdbx-banner",role:"status"},r.createElement(C,{name:"info",size:15}),r.createElement("span",null,e("toolbar.unsavedBanner"))):null,r.createElement("section",{className:"dsh-kdbx-detail","aria-label":P?da(e,P):e("group.title")},ye&&!P?r.createElement(ra,{icon:"key",title:e("common.loading")}):P?r.createElement(hn,{key:P.id,tt:e,vault:a,entry:P,groups:w,recycleId:ke,recycleAvailable:sa,onChanged:Ba,onDeleted:Na,notify:h,onOpenGenerator:u=>we({onUse:u}),onError:L,onBackToList:()=>{zn()},onDirtyChange:ce,saveRef:de,deleteRef:o}):Ce&&(!Ge||me)?r.createElement(mn,{key:Ce.id,tt:e,vault:a,group:Ce,groups:w,recycleId:ke,recycleAvailable:sa,onChanged:i,onDeleted:E,notify:h,onError:L,onBackToList:()=>{Tn()},onDirtyChange:ce,saveRef:F}):r.createElement(ra,{icon:"key",title:e("list.noSelection"),hint:e(v==="all"?"list.noSelectionHint":"list.groupHint")}))),Le?r.createElement(na,{title:e("toolbar.newGroup"),onClose:()=>fe(!1),tt:e,footer:r.createElement(r.Fragment,null,r.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:()=>fe(!1)},e("common.cancel")),r.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:Oe,onClick:()=>{Et()}},Oe?r.createElement(ze,{label:e("common.saving")}):e("common.add")))},be?r.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},be):null,r.createElement(ae,{label:e("common.name")},r.createElement("input",{className:"dsh-kdbx-input","data-autofocus":!0,value:se,onChange:u=>{Ie(u.target.value),be&&pe("")},onKeyDown:u=>{u.key==="Enter"&&(u.preventDefault(),Et())},autoComplete:"off"}))):null,Ve!==null?r.createElement(xn,{tt:e,notify:h,onUse:Ve.onUse||void 0,onClose:()=>we(null)}):null,Ne?r.createElement(fn,{tt:e,vault:a,config:n,onQueueDownload:b,notify:h,onError:L,onChanged:i,onReloaded:z,onClose:()=>_e(!1)}):null,ie)}function Bn({tt:e}){let[a,n]=A(!0),[l,s]=A(""),[b,h]=A({}),[k,f]=A([]),[p,m]=A(null),[x,w]=A(""),[g,B]=A(""),[c,N]=A([]),[te,v]=A(""),[U,ne]=A(!1),[Z,S]=A(null),[j,P]=A(null),[M,ye]=A([]),[he,Be]=A([]),[ue,Me]=A(""),[ge,W]=A(!1),[D,Y]=A(""),[X,He]=A(()=>new Set(ht())),[V,Le]=A(!1),[fe,se]=A(!1),[Ie,be]=A(!1),[pe,Oe]=A(!1),[re,Ne]=A(null),[_e,Ve]=Fa(e),we=$e(null),oe=$e(null),ce=$e(null),me=$e(0);ce.current=p;let le=Te(i=>{i&&(B(i),we.current&&clearTimeout(we.current),we.current=setTimeout(()=>B(""),2600))},[]),Ge=Te(i=>{!i||typeof i.dataBase64!="string"||N(E=>[...E,i])},[]),Pe=Te(i=>{!i||!i.temporary||We(i.id)||dt(i.id,{fileName:i.fileName,handle:null,needsDownload:!!i.dirty})},[]);Fe(()=>()=>{we.current&&clearTimeout(we.current)},[]);let ve=Te(async()=>{let i=R(await T("status")),E=i.config||{},z=_t();if(z!==null&&E.autoLockMinutes!==z)try{let $=R(await T("updateSettings",{autoLockMinutes:z}));$&&$.config&&(E=$.config)}catch{}return h(E),f(i.vaults||[]),E.workspacesRoot&&Me(E.workspacesRoot),{...i,config:E}},[]),de=Te(async()=>{W(!0);try{let i=R(await T("listWorkspaceVaults"));return Be(i.files||[]),i.root&&Me(i.root),Y(""),i}catch(i){return Y(O(e,i)),null}finally{W(!1)}},[e]),o=Te(()=>{tn().then(ye).catch(()=>{})},[]);Fe(()=>{let i=()=>{de()};return window.addEventListener("focus",i),()=>window.removeEventListener("focus",i)},[de]),Fe(()=>{if(!re)return;let i=E=>{E.key==="Escape"&&Ne(null)};return window.addEventListener("keydown",i),()=>window.removeEventListener("keydown",i)},[re]),Fe(()=>{let i=!0;return(async()=>{try{let[E,z]=await Promise.all([ve(),de()]);if(!i)return;let $=E.vaults||[];if($.length>0){let G=$[$.length-1];Pe(G),m(G)}else{let G=z&&z.files||[],Ee=new Set(ht()),De=G.find(qe=>!Ee.has(qe.path)&&qe.source==="workspaces")||G.find(qe=>!Ee.has(qe.path));De&&P({path:De.path,fileName:De.fileName,keyFile:null})}}catch(E){i&&s(O(e,E))}finally{i&&n(!1)}})(),o(),()=>{i=!1}},[ve,de,o,e,Pe]);let F=Te(i=>{Pe(i),m(i),be(!1),w(""),S(null),P(null),f(E=>[...E.filter(z=>z.id!==i.id),i]),o(),de()},[Pe,o,de]),J=Te(i=>{i&&i.temporary?Pe(i):i&&i.id&&oa(i.id),m(i),be(!1),w(""),S(null),P(null)},[Pe]),ie=Te(i=>{var z;let E=ce.current;m(null),be(!1),w(typeof i=="string"?i:""),E&&!E.temporary&&E.path?(S(null),P({path:E.path,fileName:E.fileName||ha(E.path),keyFile:((z=E.keyFile)==null?void 0:z.path)||null})):(P(null),S(null)),ve().catch(()=>{}),de()},[ve,de]),Ae=Te(i=>{m(E=>E?{...E,...i}:i)},[]),_=Te(async()=>{let i=oe.current;return i&&typeof i.confirmDiscard=="function"?!!await i.confirmDiscard():!0},[]),L=la(()=>{let i=[...k];return p&&!i.some(E=>E.id===p.id)&&i.push(p),i},[k,p]),Q=la(()=>he.filter(i=>!X.has(i.path)),[he,X]);async function y(i){p&&i.id===p.id||await _()&&J(i)}async function q(i,E){if(!await _())return!1;let z=++me.current;return be(!1),w(""),S(null),P({path:i.path,fileName:i.fileName||ha(i.path),keyFile:i.keyFile||null,recentId:E}),m(null),ve().then($=>{if(me.current!==z||ce.current)return;let G=($.vaults||[]).find(Ee=>Ee.path===i.path);G&&(P(null),S(null),m(G),w(""))}).catch(()=>{}),!0}async function xe(i){if(!(!i||i==="local")){if(be(!1),me.current+=1,i.startsWith("open:")){let E=i.slice(5),z=L.find($=>$.id===E);z&&await y(z);return}if(i.startsWith("host:")){let E=i.slice(5),z=L.find(G=>G.path===E);if(z){await y(z);return}let $=he.find(G=>G.path===E)||(j&&j.path===E?j:null);await q({path:E,fileName:($==null?void 0:$.fileName)||ha(E),keyFile:($==null?void 0:$.keyFile)||null});return}if(i.startsWith("recent:")){let E=i.slice(7),z=M.find(G=>G.id===E);if(!z)return;let $=En(L,z);if($){await y($);return}if(z.hostPath){await q({path:z.hostPath,fileName:z.fileName,keyFile:z.hostKeyFile||null},z.id);return}if(!await _())return;se(!0),w("");try{let{picked:G,handleCleared:Ee}=await Fn(z,e);if(Ee&&ye(qe=>qe.map(ma=>ma.id===z.id?{...ma,handle:null}:ma)),!G)return;let De=Number(b&&b.maxUploadBytes)||0;if(De&&G.file.size>De){w(e("errors.uploadTooLarge",{limit:ya(De)}));return}P(null),S(G),m(null)}catch(G){w(O(e,G))}finally{se(!1)}}}}async function ke(){if(!V){Le(!0);try{let i=await aa({description:e("local.kdbxDescription"),extensions:[".kdbx"]});if(!i)return;let E=Number(b&&b.maxUploadBytes)||0;if(E&&i.file.size>E){le(e("errors.uploadTooLarge",{limit:ya(E)}));return}let z=await Ye(i.file),$=R(await T("uploadVault",{fileName:i.fileName,dataBase64:z})).file;if(!$||!$.path)throw new Error("Upload did not return a file path");He(G=>{if(!G.has($.path))return G;let Ee=new Set(G);return Ee.delete($.path),Ea([...Ee]),Ee}),await de(),le(e("files.uploaded",{name:$.fileName})),await q({path:$.path,fileName:$.fileName,keyFile:null})}catch(i){le(O(e,i))}finally{Le(!1)}}}async function Ce(){await _()&&(me.current+=1,be(!0),w(""),S(null),P(null),m(null),ve().catch(()=>{}))}function ea(i,E){i.preventDefault(),i.stopPropagation();let z=i.type==="contextmenu",$=184,G=92,Ee,De;if(z)Ee=i.clientX,De=i.clientY;else{let qe=i.currentTarget.getBoundingClientRect();Ee=qe.right-$,De=qe.bottom+4}typeof window<"u"&&(Ee=Math.max(8,Math.min(Ee,window.innerWidth-$-8)),De=Math.max(8,Math.min(De,window.innerHeight-G-8))),Ne({file:E,x:Ee,y:De})}async function sa(i){if(await _e({title:e("files.deleteTitle"),message:e("files.deleteConfirm",{name:i.fileName}),confirmLabel:e("files.deleteFile"),danger:!0})){Ne(null);try{await T("deleteVaultFile",{path:i.path}),ce.current&&ce.current.path===i.path&&(me.current+=1,m(null),P(null),S(null),w(""),be(!1)),f(E=>E.filter(z=>z.path!==i.path)),He(E=>{if(!E.has(i.path))return E;let z=new Set(E);return z.delete(i.path),Ea([...z]),z}),await de(),await ve().catch(()=>{}),le(e("files.deleted",{name:i.fileName}))}catch(E){le(O(e,E))}}}function Re(i){He(E=>{if(E.has(i))return E;let z=new Set(E);return z.add(i),Ea([...z]),z})}function Da(){He(new Set(Ea([])))}let Ke=c[0]||null;async function $a(){if(!(!Ke||U)){ne(!0),v("");try{wa(Ke.fileName,Ke.dataBase64),Ke.vaultId&&je(Ke.vaultId,{fileName:Ke.fileName,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()}),typeof Ke.onSaved=="function"&&Ke.onSaved(),le(e("download.savedToast",{name:Ke.fileName})),N(i=>i.slice(1))}catch(i){v(O(e,i))}finally{ne(!1)}}}function Ba(){U||(v(""),N(i=>i.slice(1)))}if(a)return r.createElement("div",{className:"dsh-kdbx-shell"},r.createElement("style",null,ja),r.createElement("div",{className:"dsh-kdbx-panel"},r.createElement(ra,{icon:"shield",title:e("common.loading")})));if(l)return r.createElement("div",{className:"dsh-kdbx-shell"},r.createElement("style",null,ja),r.createElement("div",{className:"dsh-kdbx-panel"},r.createElement(ra,{icon:"warning",title:e("common.error"),hint:l}),r.createElement("div",{className:"dsh-kdbx-detail-footer"},r.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",onClick:()=>{s(""),n(!0),Promise.all([ve(),de()]).catch(i=>s(O(e,i))).finally(()=>n(!1))}},e("common.retry")))));let Na=r.createElement(r.Fragment,null,r.createElement("div",{className:"dsh-kdbx-sidebar-head"},r.createElement("span",{className:"dsh-kdbx-sidebar-head-title"},e("files.title")),r.createElement("span",{className:"dsh-kdbx-sidebar-head-path",title:ue},ue),D?r.createElement("div",{className:"dsh-kdbx-workspace-empty",role:"alert"},D):null),r.createElement("div",{className:"dsh-kdbx-filelist","aria-label":e("files.title")},ge&&he.length===0?r.createElement("div",{className:"dsh-kdbx-workspace-empty"},e("files.loading")):Q.length===0&&he.length>0?r.createElement("div",{className:"dsh-kdbx-filelist-empty"},r.createElement("span",null,e("files.allHidden")),r.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",onClick:Da},e("files.restore",{count:X.size}))):Q.length===0?r.createElement("div",{className:"dsh-kdbx-workspace-empty"},e("files.empty")):Q.map(i=>{let E=L.find(G=>G.path===i.path),z=!!(p&&p.path===i.path||j&&j.path===i.path),$=i.source==="plugin"?`${i.fileName} · ${e("files.plugin")}`:i.relative||i.fileName;return r.createElement("div",{className:"dsh-kdbx-file-rowwrap","data-current":z?"true":void 0,key:i.path,onContextMenu:G=>ea(G,i)},r.createElement("button",{type:"button",className:"dsh-kdbx-file-row",title:i.path,onClick:()=>{xe(E?`open:${E.id}`:`host:${i.path}`)}},r.createElement(C,{name:E?"unlock":"file",size:13}),r.createElement("span",{className:"dsh-kdbx-file-row-name"},$)),r.createElement("button",{type:"button",className:"dsh-kdbx-file-row-menu",title:e("files.moreActions"),"aria-label":`${e("files.moreActions")} ${i.fileName}`,"aria-haspopup":"menu","aria-expanded":re&&re.file.path===i.path?"true":void 0,onClick:G=>ea(G,i)},r.createElement(C,{name:"more",size:14})))})));return r.createElement("div",{className:"dsh-kdbx-shell"},r.createElement("style",null,ja),r.createElement("div",{className:"dsh-kdbx-panel"},r.createElement("header",{className:"dsh-kdbx-globalbar"},r.createElement("div",{className:"dsh-kdbx-global-heading"},r.createElement("span",{className:"dsh-kdbx-global-icon","aria-hidden":"true"},r.createElement(C,{name:"shield",size:18})),r.createElement("span",{className:"dsh-kdbx-global-title"},e("panel.title"))),r.createElement("div",{className:"dsh-kdbx-global-actions"},r.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",title:e("files.refreshTitle",{root:ue}),disabled:ge,onClick:()=>{de()}},r.createElement(C,{name:"refresh",size:12})," ",e("files.discover")),r.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:V,onClick:()=>{ke()}},V?r.createElement(ze,{label:e("files.uploading")}):r.createElement(r.Fragment,null,r.createElement(C,{name:"upload",size:12})," ",e("files.upload"))),X.size>0?r.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",onClick:Da},e("files.restore",{count:X.size})):null,r.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",title:e("settings.pluginTitle"),onClick:()=>Oe(!0)},r.createElement(C,{name:"settings",size:12})," ",e("toolbar.settings")),r.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-global-newvault",onClick:()=>{Ce()}},r.createElement(C,{name:"plus",size:12})," ",e("panel.newVaultAction")))),p?r.createElement(Dn,{key:p.id,tt:e,vault:p,config:b,onVaultChange:Ae,onLocked:ie,onQueueDownload:Ge,notify:le,draftGuardRef:oe,sidebarHeader:Na}):r.createElement("div",{className:"dsh-kdbx-app dsh-kdbx-locked"},r.createElement("aside",{className:"dsh-kdbx-sidebar dsh-kdbx-filesidebar"},Na),r.createElement("aside",{className:"dsh-kdbx-sidebar dsh-kdbx-entrysidebar"},r.createElement(ra,{icon:"key",title:e("panel.unlockTitle"),hint:e("files.chooseHint")})),r.createElement("main",{className:"dsh-kdbx-main"},r.createElement(Cn,{tt:e,config:b,initialError:x,initialLocalFile:Z,initialHostTarget:j,createMode:Ie,onOpened:F}))),Ke?r.createElement(na,{title:e("download.title"),onClose:Ba,tt:e,footer:r.createElement(r.Fragment,null,r.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:U,onClick:Ba},e("download.close")),r.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:U,onClick:()=>{$a()}},U?r.createElement(ze,{label:e("common.saving")}):e("download.save")))},te?r.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},te):null,r.createElement("p",{className:"dsh-kdbx-confirm-text"},Ke.message||e("download.vaultHint",{name:Ke.fileName})),r.createElement("div",{className:"dsh-kdbx-file-card"},r.createElement("span",{className:"dsh-kdbx-file-icon"},r.createElement(C,{name:"download",size:17})),r.createElement("div",{className:"dsh-kdbx-file-meta"},r.createElement("strong",null,Ke.fileName),r.createElement("span",null,e("local.deviceFile"))))):null,pe?r.createElement(gn,{tt:e,config:b,onConfigChange:h,notify:le,onClose:()=>Oe(!1)}):null,re?r.createElement("div",{className:"dsh-kdbx-menu-layer",onMouseDown:i=>{i.target===i.currentTarget&&Ne(null)},onContextMenu:i=>{i.preventDefault(),Ne(null)}},r.createElement("div",{className:"dsh-kdbx-menu",role:"menu",style:{left:re.x,top:re.y}},r.createElement("button",{type:"button",role:"menuitem",className:"dsh-kdbx-menu-item",onClick:()=>{Re(re.file.path),Ne(null)}},r.createElement(C,{name:"close",size:14}),r.createElement("span",null,e("files.remove"))),r.createElement("button",{type:"button",role:"menuitem",className:"dsh-kdbx-menu-item","data-danger":"true",onClick:()=>{sa(re.file)}},r.createElement(C,{name:"trash",size:14}),r.createElement("span",null,e("files.deleteFile"))))):null,Ve,r.createElement(un,{message:g})))}var Nn="dsh-kdbx",An=["slots","locale"];function Sn(e){e.effect(()=>e.locale.register(Ca,{zh:yn,en:wn}),"dsh-kdbx: dictionaries");let a=e.locale.bind(Ca),n=Rt(a);e.effect(()=>e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:"dsh-kdbx",order:22,label:()=>a("panel.title"),locale:Ca},({size:l})=>r.createElement(C,{name:"key",size:typeof l=="number"?l:16}))),"dsh-kdbx: sidebar entry"),e.effect(()=>e.slots.inject("main",()=>e.slots.register({name:"main",key:"dsh-kdbx",locale:Ca},()=>r.createElement(Bn,{tt:n}))),"dsh-kdbx: main panel")}return Aa.exports}});

}).call(typeof window !== "undefined" ? window : this);