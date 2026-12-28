(function(){
var Me=Object.defineProperty;var Oe=(S,m,p)=>m in S?Me(S,m,{enumerable:!0,configurable:!0,writable:!0,value:p}):S[m]=p;var d=(S,m,p)=>Oe(S,typeof m!="symbol"?m+"":m,p);window.__ModuleLoader__.load({id:"@deepseek-ai/dsh-cordis-client-runner",factory:S=>{var m={exports:{}},p=m.exports;Object.defineProperty(p,Symbol.toStringTag,{value:"Module"});var K=Object.create,P=Object.defineProperty,Y=Object.getOwnPropertyDescriptor,$=Object.getOwnPropertyNames,G=Object.getPrototypeOf,J=Object.prototype.hasOwnProperty,X=(e,o,t,s)=>{if(o&&typeof o=="object"||typeof o=="function")for(var a=$(o),n=0,i=a.length,r;n<i;n++)r=a[n],!J.call(e,r)&&r!==t&&P(e,r,{get:(c=>o[c]).bind(null,r),enumerable:!(s=Y(o,r))||s.enumerable});return e},Z=(e,o,t)=>(t=e!=null?K(G(e)):{},X(o||!e||!e.__esModule?P(t,"default",{value:e,enumerable:!0}):t,e));let f=S("@deepseek-ai/cordis"),I=S("react");I=Z(I,1);var ee=class extends f.Service{constructor(e){super(e,"std:timer"),e.mixin("std:timer",["timeout","interval","throttle","debounce","setTimeout","setInterval"])}setTimeout(e,o){return this.timeout(e,o)}setInterval(e,o){return this.interval(e,o)}timeout(...e){const o=typeof e[0]=="function"?e.shift():void 0,t=e[0];if(o){const s=this.ctx.effect(()=>{const a=setTimeout(()=>{s(),o()},t);return()=>clearTimeout(a)},"ctx.timeout()");return s}else{const{promise:s,resolve:a,reject:n}=Promise.withResolvers(),i=this.ctx.effect(()=>{const r=setTimeout(a,t);return()=>{clearTimeout(r),n(new Error("Context has been disposed"))}},"ctx.timeout()");return s.finally(i)}}interval(...e){const o=typeof e[0]=="function"?e.shift():void 0,t=e[0];if(o)return this.ctx.effect(()=>{const s=setInterval(o,t);return()=>clearInterval(s)},"ctx.interval()");{let s;const a=[],n=this.ctx.effect(()=>{const i=setInterval(()=>{var r;(r=a.shift())==null||r.resolve({done:!1,value:void 0})},t);return()=>{if(clearInterval(i),!s){s={kind:"throw",reason:new Error("Context has been disposed")};for(const r of a.splice(0))r.reject(s.reason)}}},"ctx.interval()");return{next:()=>{if(!s){const i=Promise.withResolvers();return a.push(i),i.promise}return s.kind==="return"?Promise.resolve({done:!0,value:s.value}):Promise.reject(s.reason)},return:i=>{s||(s={kind:"return",value:i});for(const r of a.splice(0))r.resolve({done:!0,value:i});return n(),Promise.resolve({done:!0,value:i})},throw:i=>{s||(s={kind:"throw",reason:i});for(const r of a.splice(0))r.reject(i);return n(),Promise.resolve({done:!0,value:void 0})},[Symbol.asyncIterator](){return this}}}}_schedule(e,o){let t,s=!1;const a=this.ctx.effect(()=>()=>{s=!0,clearTimeout(t),t=void 0},e),n=(...i)=>{s||(clearTimeout(t),t=o(i))};return n.dispose=a,n}throttle(e,o,t){let s=-1/0;const a=(...n)=>{s=Date.now(),e(...n)};return this._schedule("ctx.throttle()",n=>{const i=o-Date.now()+s;if(i<=0)a(...n);else if(!t)return setTimeout(a,i,...n)})}debounce(e,o){return this._schedule("ctx.debounce()",t=>setTimeout(e,o,...t))}};const w="browser timer globals are unavailable in dynamic packages. Declare inject: ['std:timer'] on the returned plugin, query Client Service.listService for the exact API, and close over that plugin ctx. In React, create timers from an event handler or React.useEffect and return callback-form disposers from the effect cleanup.",C={setTimeout:w,setInterval:w,clearTimeout:w,clearInterval:w,fetch:"network belongs to the HOST half: register a handler there with harness.handle(method, fn) and call it here via host.call(method, args).",require:"modules cannot be imported here. React arrives as the `React` closure symbol; everything else goes through ctx services or host.call."};function oe(){const e={};for(const[o,t]of Object.entries(C))e[o]=()=>{throw new Error(`${o} is not available in a dynamic client half — ${t}`)};return e}function te(){return new Proxy({},{get(e,o){throw new Error(`harness.${String(o)} belongs to the HOST half (\`code\`): register handlers there with harness.handle(method, fn); the browser half calls them via host.call(method, args).`)}})}var U=class{constructor(e){d(this,"pluginId");d(this,"tags",new Set);this.pluginId=e}insert(e){if(typeof e!="string")throw new Error("styles.insert(css) needs a CSS string");const o=document.createElement("style");return o.dataset.dyn=this.pluginId,o.textContent=e,document.head.append(o),this.tags.add(o),()=>{this.tags.delete(o),o.remove()}}get count(){return this.tags.size}dispose(){for(const e of this.tags)e.remove();this.tags.clear()}};function se(e){if(e instanceof Error)return e.message;if(typeof e=="string")return e;if(e===void 0)return"undefined";try{return JSON.stringify(e)}catch{return"[unserializable console argument]"}}function ne(e,o){const t=`[cordis:${e}]`,s=a=>(...n)=>{console[a](t,...n),a==="error"&&o(n.map(se).join(" ").slice(0,500))};return{...console,log:s("log"),info:s("info"),warn:s("warn"),error:s("error"),debug:s("debug")}}function A(e){return typeof e=="function"?!0:typeof e=="object"&&e!==null&&typeof e.apply=="function"}async function T(e,o,t,s){const a=oe(),n=["React","console","styles","host","harness",...Object.keys(a),"process","Buffer"];let i;try{i=new Function(...n,`return (async () => {
${o}
})()`)}catch(c){throw c instanceof SyntaxError?new Error(`client half failed to parse in this browser: ${c.message}
The browser half is plain JavaScript (no JSX, no TypeScript); build elements with React.createElement.`):c}const r=await i(I,ne(e,c=>{t.noteError(c)}),s,{call:(c,l=null)=>t.invoke(c,l)},te(),...Object.values(a),void 0,void 0);if(!A(r))throw r===void 0?new Error("client half returned `undefined` — did you forget `return`?\n  ✓ return (ctx) => { … }\n  ✓ return { name: '…', inject: ['slots'], apply(ctx) { … } }"):new Error("client half must `return` a plugin: a function, or an object with an `apply(ctx)` method");return r}const D=new Set(["effect","on","once","provide","timeout","interval","setTimeout","setInterval","throttle","debounce"]),j=new Set(["timeout","interval","setTimeout","setInterval","throttle","debounce"]),E=new Set(["std"]);function y(e,o,t){return e instanceof f.Context?g(t,`service "${o}" returned a cordis Context, which the dynamic facade does not expose. Operate through your own plugin ctx and the services you declared — never another context.`):e}function ie(e,o,t){return new Proxy(e,{get(s,a){const n=Reflect.get(s,a,s);return typeof n!="function"?y(n,o,t):(...i)=>{const r=Reflect.apply(n,s,i);return r instanceof Promise?r.then(c=>y(c,o,t)):y(r,o,t)}}})}function re(e,o){return new Proxy(e,{get(t,s){const a=Reflect.get(t,s,t);return s!=="register"&&s!=="registerFactory"?typeof a!="function"?y(a,"slots",o):(...n)=>y(Reflect.apply(a,t,n),"slots",o):(n,i)=>{if(typeof n!="object"||n===null)return g(o,"slots.register(options, component) needs an options object with a `name`");const r={...n},c=r.name;if(typeof c!="string"||c.length===0)return g(o,`slots.${s} options need a string \`name\``);if(s==="registerFactory"){const x=Reflect.apply(a,t,[r,i]);return o.ledger.push({slot:`factory:${c}`,priority:void 0}),o.claim(i),x}if(c==="tool.view.cordis"){if(r.key!=="self")return g(o,'tool.view.cordis only accepts key "self"; the runtime binds it to this Package');r.key=`${o.pkg.pluginId}.${o.pkg.packageId}`}const l=e.spec(c);let h=r.priority;(l===void 0||l.kind!=="chain")&&(h=o.allocatePriority(),r.priority=h);const u=Reflect.get(t,"register",t).call(t,r,i);return o.ledger.push({slot:c,priority:h}),o.claim(i),u}}})}function ae(e,o,t){return new Proxy(e,{get(s,a){if(a!=="overrideTokens"){const n=Reflect.get(s,a,s);return typeof n!="function"?y(n,"theme",o):(...i)=>{const r=Reflect.apply(n,s,i);return r instanceof Promise?r.then(c=>y(c,"theme",o)):y(r,"theme",o)}}return(n,i)=>{if(i===void 0&&typeof n=="object"&&n!==null)return g(o,"theme.overrideTokens(source, tokens) takes two arguments; source is replaced with your package id, so pass any string first and the token map second: overrideTokens('mine', { '--dsw-alias-…': { light: '…', dark: '…' } })");const r=Reflect.get(s,"overrideTokens",s),c=Reflect.apply(r,s,[`${o.pkg.pluginId}.${o.pkg.packageId}`,i]);return t.effect(()=>c,"cordis-client-runner: dynamic theme override layer"),c}}})}function M(e,o){const t=new Set(Object.keys(e.fiber.inject)),s=i=>e.get(i)!==void 0?g(o,`service "${i}" is not declared by your plugin. Declare it on the plugin you return: { inject: ['${i}', …], apply(ctx) { … } } — a plain \`function\` has no declaration site, so use the object form. The runtime then parks the package if the provider unloads.`):g(o,`dynamic ctx does not expose "${i}". Available: ctx.on / ctx.provide / timer helpers after injecting std:timer, and any service your returned plugin declared in inject, including std:<name> as ctx.std.<name> (slots and theme are the usual UI seats). Framework internals are withheld by design.`),a=(i,r)=>{if(r&&!t.has((0,f.normalizeServiceName)(i)))return s(i);const c=y(e.get(i),i,o);return c===null||typeof c!="object"&&typeof c!="function"?c:i==="slots"?re(c,o):i==="theme"?ae(c,o,e):ie(c,i,o)},n=new Map([...E].map(i=>[i,new Proxy(Object.freeze(Object.create(null)),{get(r,c){if(!(typeof c!="string"||c==="then"))return a(`${i}:${c}`,!0)},set(r,c){return g(o,`dynamic ctx is read-only; cannot assign "${i}.${String(c)}"`)},has:(r,c)=>typeof c=="string"&&t.has((0,f.normalizeServiceName)(`${i}:${c}`))})]));return new Proxy({},{get(i,r){if(r==="get")return l=>a(l,!1);if(typeof r!="string")return;const c=n.get(r);return c!==void 0?c:D.has(r)?(...l)=>{if(j.has(r)&&!t.has("std:timer"))return s("std:timer");const h=e[r];return Reflect.apply(h,e,l)}:a(r,!0)},set(i,r){return g(o,`dynamic ctx is read-only; cannot assign "${String(r)}"`)},has:(i,r)=>r==="get"||typeof r=="string"&&(E.has(r)||D.has(r)&&(!j.has(r)||t.has("std:timer"))||t.has((0,f.normalizeServiceName)(r)))})}function g(e,o){const t=new Error(o);throw e.reportFailure(t),t}function b(e){return`dyn/${e}`}var O=class{constructor(e){d(this,"env");d(this,"live",new Map);d(this,"queues",new Map);d(this,"changeListeners",new Set);d(this,"nextPriority",0);d(this,"owners",new WeakMap);d(this,"failures",new Map);d(this,"unwatch");d(this,"snapshotCache");d(this,"failureCache");d(this,"renderFailures",{getSnapshot:()=>{var e;return(e=this.failureCache)!=null?e:this.failureCache=new Map(this.failures)},subscribe:e=>this.subscribe(e)});this.env=e,this.unwatch=e.slots.onEntryError((o,t,s,a)=>{const n=t.component,i=q(n)?this.owners.get(n):void 0;if(i===void 0)return;const r=k(s),c={slot:o,message:ce(o,r.message),...r.stack===void 0?{}:{stack:r.stack},abdicated:a.abdicated};e.reportRenderFailure(i.agentId,i.pluginId,i.pluginRunId,c),this.failures.set(i.pluginId,c),this.notify()})}subscribe(e){return this.changeListeners.add(e),()=>{this.changeListeners.delete(e)}}getSnapshot(){var e;return(e=this.snapshotCache)!=null?e:this.snapshotCache=[...this.live.values()].map(({pkg:o,ledger:t,styles:s})=>({pluginId:o.pluginId,packageId:o.packageId,pluginRunId:o.pluginRunId,name:o.name,slots:[...new Set(t.map(a=>a.slot))],styleCount:s.count}))}isLoaded(e){return this.live.has(e)}load(e){return this.enqueue(e.pluginId,async()=>{const o=this.live.get(e.pluginId);if(o!==void 0){if(o.pkg.pluginRunId===e.pluginRunId)return W(o);await this.teardown(o.pkg.pluginId,o.entryId,o.styles)}const t=await this.mount(e);return this.notify(),t})}retract(e,o){this.enqueue(e,async()=>{const t=this.live.get(e);t===void 0||t.pkg.pluginRunId!==o||(await this.teardown(e,t.entryId,t.styles),this.notify())})}async dispose(){this.unwatch();for(const e of[...this.live.values()])await this.teardown(e.pkg.pluginId,e.entryId,e.styles);this.notify()}notify(){this.snapshotCache=void 0,this.failureCache=void 0;for(const e of[...this.changeListeners])e()}enqueue(e,o){var s;const t=((s=this.queues.get(e))!=null?s:Promise.resolve()).then(o);return this.queues.set(e,t.then(()=>{},()=>{})),t}async mount(e){const o=new U(e.pluginId),t=[];let s;try{s=await T(e.pluginId,e.code,{invoke:(u,x)=>this.env.invoke(e.pluginId,e.pluginRunId,u,x),noteError:u=>{console.error(`[cordis-client-runner] ${e.pluginId} logged an error:`,u)}},o)}catch(u){return o.dispose(),{ok:!1,cause:"evaluate",...k(u),error:u}}const a={pluginId:e.pluginId,packageId:e.packageId,pluginRunId:e.pluginRunId,name:e.name},n=this.guardedSurface(a,e.agentId,s,t),i=b(e.pluginId);this.env.modules.invalidate(i);const r=globalThis.__ModuleLoader__;if(r===void 0)throw new Error("cordis-client-runner: window.__ModuleLoader__ is missing (booted outside the web shell?)");r.load({id:i,factory:()=>n});const c=await this.env.loader.create({name:i}),l=this.env.loader.resolve(c).fiber;if(l===void 0)return await this.teardown(e.pluginId,c,o),{ok:!1,cause:"module-import",message:"module import failed (see the browser console)"};try{await l.await()}catch(u){return await this.teardown(e.pluginId,c,o),{ok:!1,cause:"activate",...k(u),error:u}}const h={pkg:a,entryId:c,styles:o,ledger:t,waitingFor:Object.keys(l.inject).filter(u=>this.env.ctx.get(u)===void 0)};return this.live.set(e.pluginId,h),this.failures.delete(e.pluginId),W(h)}guardedSurface(e,o,t,s){const a=i=>{q(i)&&this.owners.set(i,{pluginId:e.pluginId,pluginRunId:e.pluginRunId,agentId:o})},n=i=>M(i,{pkg:e,ledger:s,claim:a,allocatePriority:()=>--this.nextPriority,reportFailure:r=>{this.env.reportGuardFailure(o,e.pluginId,e.pluginRunId,k(r))}});return typeof t=="function"?{name:b(e.pluginId),apply:i=>t(n(i))}:{...t,name:b(e.pluginId),apply:(i,r)=>t.apply(n(i),r)}}async teardown(e,o,t){var a;this.live.delete(e),this.failures.delete(e);const s=(a=this.env.loader.resolve(o).fiber)==null?void 0:a.dispose();this.env.loader.remove(o),await s,this.env.modules.invalidate(b(e)),t.dispose()}};function W(e){return{ok:!0,pluginRunId:e.pkg.pluginRunId,...e.waitingFor.length>0?{waitingFor:e.waitingFor}:{}}}function q(e){return typeof e=="object"&&e!==null||typeof e=="function"}function k(e){if(typeof e!="object"||e===null)return{message:String(e)};const o="message"in e&&typeof e.message=="string"?e.message:Object.prototype.toString.call(e),t="stack"in e&&typeof e.stack=="string"?e.stack:void 0;return{message:o,...t===void 0?{}:{stack:t}}}function ce(e,o){var s;const t=(s=Object.entries(C).find(([a,n])=>o.includes(a)&&!o.includes(n)))==null?void 0:s[1];return`${e.startsWith("factory:")?`your component in Factory "${e.slice(8)}"`:`your entry in slot "${e}"`} crashed while React rendered it: ${o}`+(t===void 0?"":`
${t}`)}var H=class{constructor(e){d(this,"env");d(this,"requests",new Map);d(this,"activity",new Map);d(this,"failures",new Map);d(this,"inFlight",new Map);d(this,"listeners",new Set);d(this,"activityCache");d(this,"failureCache");d(this,"activeRuns",{getSnapshot:()=>{var e;return(e=this.activityCache)!=null?e:this.activityCache=new Map(this.activity)},subscribe:e=>this.observe(e)});d(this,"lastRunError",{getSnapshot:()=>{var e;return(e=this.failureCache)!=null?e:this.failureCache=new Map(this.failures)},subscribe:e=>this.observe(e)});this.env=e}open(e){var o;if(this.requests.set(e.requestId,e),!e.requiresApproval){this.orchestrate({agentId:e.agentId,pluginId:e.pluginId,packageId:e.packageId,mode:e.mode,requestId:e.requestId,hasClientHalf:!0}).catch(t=>{console.error(`[cordis-client-runner] automatic activation ${e.requestId} failed:`,t)});return}((o=this.activity.get(e.pluginId))==null?void 0:o.phase)!=="orchestrating"&&this.activity.set(e.pluginId,{phase:"awaiting-approval",requestId:e.requestId,agentId:e.agentId,packageId:e.packageId,mode:e.mode,name:e.name,purpose:e.purpose}),this.commit()}reconcileApprovals(e){var s;const o=new Map;for(const a of e){const n=a.latestRun;if((n==null?void 0:n.approvalRequestId)===void 0||n.status!=="awaiting-approval"&&n.status!=="starting-host"&&n.status!=="client-pending")continue;const i=a.packages.find(r=>r.packageId===n.packageId);i!==void 0&&o.set(n.approvalRequestId,{requestId:n.approvalRequestId,agentId:a.agentId,pluginId:a.pluginId,packageId:n.packageId,mode:n.mode,name:i.name,purpose:i.purpose,requiresApproval:(s=n.requiresApproval)!=null?s:n.status==="awaiting-approval"})}let t=!1;for(const[a,n]of[...this.requests]){if(o.has(a))continue;this.requests.delete(a);const i=this.activity.get(n.pluginId);(i==null?void 0:i.phase)==="awaiting-approval"&&i.requestId===a&&this.activity.delete(n.pluginId),t=!0}for(const[a,n]of o){const i=this.requests.get(a),r=this.activity.get(n.pluginId);if(!(!n.requiresApproval&&(r==null?void 0:r.phase)==="orchestrating")&&!(n.requiresApproval&&le(i,n)&&(r==null?void 0:r.phase)==="awaiting-approval"&&r.requestId===a)){if(!n.requiresApproval){this.open(n),t=!0;continue}this.requests.set(a,n),(r==null?void 0:r.phase)!=="orchestrating"&&this.activity.set(n.pluginId,{phase:"awaiting-approval",requestId:a,agentId:n.agentId,packageId:n.packageId,mode:n.mode,name:n.name,purpose:n.purpose}),t=!0}}t&&this.commit()}close(e){const o=this.requests.get(e);if(o===void 0)return;this.requests.delete(e);const t=this.activity.get(o.pluginId);(t==null?void 0:t.phase)==="awaiting-approval"&&t.requestId===e&&this.activity.delete(o.pluginId),this.commit()}approve(e,o){const t=this.requests.get(e);return t===void 0||!t.requiresApproval?Promise.resolve():this.orchestrate({agentId:t.agentId,pluginId:t.pluginId,packageId:t.packageId,mode:t.mode,requestId:e,approveFutureVersions:o,hasClientHalf:!0})}async decline(e){const o=this.requests.get(e);if(o===void 0||!o.requiresApproval)return;const t=this.activity.get(o.pluginId);(t==null?void 0:t.phase)!=="awaiting-approval"||t.requestId!==e||(this.requests.delete(e),this.activity.delete(o.pluginId),this.commit(),await this.answer(e,{ok:!1,reason:"rejected"}))}startUserRun(e){return this.orchestrate(e)}observe(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}commit(){this.activityCache=void 0,this.failureCache=void 0;for(const e of[...this.listeners])e()}orchestrate(e){const o=this.inFlight.get(e.pluginId);if(o!==void 0)return o;this.activity.set(e.pluginId,{phase:"orchestrating",agentId:e.agentId,packageId:e.packageId,mode:e.mode}),this.failures.delete(e.pluginId),e.requestId!==void 0&&this.requests.delete(e.requestId),this.commit();const t=this.drive(e).finally(()=>{this.inFlight.delete(e.pluginId),this.activity.delete(e.pluginId),this.commit()});return this.inFlight.set(e.pluginId,t),t}async drive(e){const o=await this.startHost(e);if(!o.ok){this.fail(e,"host-half-failed",o),e.requestId!==void 0&&await this.answer(e.requestId,{...o,reason:"host-half-failed"});return}if(!e.hasClientHalf)return;let t;try{t=await this.env.host.getClientCode(e.agentId,e.pluginId,o.pluginRunId)}catch(n){await this.finishClientFailure(e,o.pluginRunId,o.startedHere,k(n),n);return}const s=await this.env.runner.load({pluginId:t.pluginId,packageId:t.packageId,pluginRunId:t.pluginRunId,agentId:e.agentId,name:t.name,code:t.code}).catch(n=>({ok:!1,cause:"evaluate",...k(n),error:n}));if(!s.ok){await this.finishClientFailure(e,o.pluginRunId,o.startedHere,{message:`${s.cause}: ${s.message}`,...s.stack===void 0?{}:{stack:s.stack}},s.error);return}const a={ok:!0,pluginRunId:s.pluginRunId,...s.waitingFor===void 0?{}:{waitingFor:s.waitingFor}};if(e.requestId!==void 0){await this.answer(e.requestId,a);return}await this.settleDirect(e,a)}async startHost(e){var o,t;try{return await this.env.host.runHostHalf(e.agentId,e.pluginId,e.packageId,e.mode,(o=e.requestId)!=null?o:null,(t=e.approveFutureVersions)!=null?t:!1)}catch(s){return{ok:!1,...k(s)}}}async finishClientFailure(e,o,t,s,a){console.error(`[cordis-client-runner] Client activation ${e.pluginId}/${e.packageId} (${o}) failed:`,a!=null?a:s),this.fail(e,"client-half-failed",s);const n={ok:!1,reason:"client-half-failed",pluginRunId:o,startedHere:t,...s};e.requestId!==void 0?await this.answer(e.requestId,n):await this.settleDirect(e,n)}async settleDirect(e,o){try{const t=await this.env.host.settleUserRun(e.agentId,e.pluginId,o);t.ok||this.fail(e,"client-half-failed",t)}catch(t){this.fail(e,"client-half-failed",k(t))}}async answer(e,o){try{await this.env.host.resolveRequestRun(e,o)}catch(t){console.error(`[cordis-client-runner] answering run request ${e} failed:`,t)}}fail(e,o,t){this.failures.set(e.pluginId,{packageId:e.packageId,reason:o,...t}),this.commit()}};function le(e,o){return(e==null?void 0:e.requestId)===o.requestId&&e.agentId===o.agentId&&e.pluginId===o.pluginId&&e.packageId===o.packageId&&e.mode===o.mode&&e.name===o.name&&e.purpose===o.purpose&&e.requiresApproval===o.requiresApproval}var F=class{constructor(e){d(this,"host");d(this,"providers",new Map);d(this,"active",new Map);d(this,"publishQueued",!1);d(this,"syncChain",Promise.resolve());this.host=e}register(e){const{manifest:o}=e;if(o.id.trim()==="")throw new Error("Client Cordis inspect provider id must not be empty");if(this.providers.has(o.id))throw new Error(`Client Cordis inspect provider "${o.id}" is already registered`);const t=new Set;for(const a of o.methods){if(t.has(a.name))throw new Error(`Client Cordis inspect provider "${o.id}" repeats method "${a.name}"`);t.add(a.name)}this.providers.set(o.id,e),this.publish();let s=!1;return()=>{s||(s=!0,this.providers.get(o.id)===e&&(this.providers.delete(o.id),this.publish()))}}publish(){this.publishQueued||(this.publishQueued=!0,queueMicrotask(()=>{this.publishQueued=!1;const e=[...this.providers.values()].map(o=>o.manifest);this.syncChain=this.syncChain.then(async()=>{await this.host.sync(e)}).catch(o=>{console.error("[cordis-client-runner] syncing inspect providers failed:",o)})}))}async query(e){if(this.active.has(e.requestId))return;const o=new AbortController;this.active.set(e.requestId,o);let t;try{const s=this.providers.get(e.provider);if(s===void 0)t={ok:!1,reason:"provider-missing",message:`Client inspect provider "${e.provider}" is unavailable`};else if(!s.manifest.methods.some(a=>a.name===e.method))t={ok:!1,reason:"method-missing",message:`Client inspect provider "${e.provider}" has no method "${e.method}"`};else{const a=await s.query(e.method,e.input,{signal:o.signal,sessionId:e.agentId});t=o.signal.aborted?{ok:!1,reason:"cancelled",message:"Client inspect query was cancelled"}:{ok:!0,data:a}}}catch(s){t=o.signal.aborted?{ok:!1,reason:"cancelled",message:"Client inspect query was cancelled"}:{ok:!1,reason:"provider-error",message:s instanceof Error?s.message:String(s)}}finally{this.active.delete(e.requestId)}o.signal.aborted||await this.host.resolve(e.agentId,e.requestId,t)}close(e){var o;(o=this.active.get(e))==null||o.abort(),this.active.delete(e)}};function de(e,o){e.provide("cordisInspect",o)}const ue=[{key:"layout",summary:"Panel navigation and geometry actions exposed through ctx.layout.",description:"Panel navigation and geometry actions exposed through ctx.layout.",methods:[{signature:"selectPanel(panelId: MainPanelId | null): void",description:"Select a global central panel without changing the current Session.",parameters:[{name:"panelId",description:"registered main key, or null to show the Conversation."}],throws:["if the selected main key is not registered; preserves the current selection."]},{signature:"beginNavigation(): AbortSignal",description:"Start an asynchronous navigation, superseding any earlier pending navigation.",parameters:[],returns:"a signal aborted by the next navigation or layout disposal; check it before committing UI state."},{signature:"toggleSidebar(): void",description:"Toggle the sidebar panel (closed ⟷ contract default width).",parameters:[]},{signature:"openRightbar(track: boolean, fullscreen: boolean, instant?: boolean): void",description:"Report the right panel's presentation without changing its expanded state.",parameters:[{name:"track",description:"whether the normal panel width reserves a grid track, including beneath a fullscreen overlay."},{name:"fullscreen",description:"whether the panel covers the frame and hides its outer resize handle; independent of the underlying grid track."},{name:"instant",description:"true drops the frame's track transition, including one in progress, for a report that replaces the layout without the panel opening; omitted or false leaves the choice to the frame, which still installs a fullscreen exit at once."}]},{signature:"closeRightbar(instant?: boolean): void",description:"Report the right panel as hidden: no track, no handle.",parameters:[{name:"instant",description:"true drops the frame's track transition, including one in progress, for a report that replaces the layout without the panel closing; omitted or false leaves the choice to the frame, which still installs a fullscreen exit at once."}]}]},{key:"locale",summary:"Dictionary registry plus locale preference.",description:"Dictionary registry plus locale preference. Lookup walks the active language's declared fallback chain in the entry namespace, then repeats it in the shared common namespace before showing the key itself. Reads go through getLocale; preferences change only through setLocale, while language packs extend the catalog through addLanguage. Continuous sync uses the `locale/change` event or the LocaleFace getSnapshot/subscribe pair installed through `ctx.slots.installLocale`.",methods:[{signature:"getLocale(): LocaleSnapshot",description:"Read the current immutable locale snapshot.",parameters:[],returns:"the current snapshot (stable reference until the next change)."},{signature:"getSnapshot(): LocaleSnapshot",description:"LocaleFace getSnapshot: the current snapshot (carries `revision`; stable reference between changes, uSES-safe).",parameters:[],returns:"the current snapshot."},{signature:"subscribe(fn: () => void): () => void",description:"LocaleFace subscribe: notified on every snapshot change (locale switch or dictionary registration — registrations bump the revision so already rendered outlets pick up late-arriving dictionaries and locale definitions).",parameters:[{name:"fn",description:"change callback."}],returns:"unsubscribe."},{signature:"setLocale(id: string): void",description:`Switch the active locale — the only user preference write entry.

The durable write happens even when the id already matches the active locale, because the active value may be a provisional browser-derived or fallback resolution that nothing has stored yet. Picking the language already on screen is still an explicit choice, and it must survive a different browser sharing the same DSH home. Only the render notification is conditional: republishing an unchanged locale would churn every subscriber for nothing.`,parameters:[{name:"id",description:"a registered locale id; unknown ids throw."}]},{signature:"addLanguage(input: LanguageRegistration): () => void",description:"Add one selectable language to the shared catalog. Its fallback must already be registered, and following fallback definitions must terminate at English. Dictionaries may register before or after this definition. Registration rechecks an unresolved Host preference and the browser's ordered language list. The caller owns the returned disposer; removing an active language falls back without clearing the stored id.",parameters:[{name:"input",description:"stable id, self-described label, and fallback language id."}],returns:"idempotent disposer removing this exact definition.",throws:["when fields are malformed, the id is occupied, or the fallback target is unknown or creates a cycle."]},{signature:"register<N extends Extract<keyof LocaleNamespaceMap, string>>( ns: N, dicts: Record<BuiltInLocaleId, LocaleDictOf<N>> & Record<LocaleId, LocaleDictOf<N>>, ): () => void",description:"Register a declared namespace's dictionaries, all locales in one call — the typed form: each dictionary is checked against the namespace's LocaleNamespaceMap key union (a missing or extra key is a compile error), and both baseline locales are required (bilingual balance enforced at registration). Duplicate (ns, locale) throws (single occupant; a namespace's texts have one owner). Registration bumps the revision so mounted outlets pick up late-arriving dictionaries.",parameters:[{name:"ns",description:"a namespace merged into LocaleNamespaceMap."},{name:"dicts",description:"complete baseline dictionaries and optional dictionaries for additional locale ids."}],returns:"disposer removing every locale registered by this call (idempotent)."},{signature:"register(ns: string, locale: string, dict: LocaleDict): () => void",description:"Single-locale untyped form for language-pack contributions and namespaces outside the merge table.",parameters:[{name:"ns",description:"namespace."},{name:"locale",description:"locale tag."},{name:"dict",description:"dictionary."}],returns:"disposer (idempotent).",throws:["when locale is not a BCP 47-style tag."]},{signature:"bind<N extends Extract<keyof LocaleNamespaceMap, string>>(ns: N): TranslateNS<N>",description:"Bind a declared namespace to a translate function typed to its dictionary key union (plus the shared common vocabulary) — the same key domain the framework-injected `t` seat carries. The returned reference is stable per namespace (repeat binds return the same function), so it can ride inject surfaces without breaking memoization.",parameters:[{name:"ns",description:"a namespace merged into LocaleNamespaceMap."}],returns:"the typed translate function (reads the active locale at call time)."},{signature:"bind(ns: string): Translate",description:"Untyped form for namespaces outside the merge table (dynamic composition, tests).",parameters:[{name:"ns",description:"namespace."}],returns:"the translate function."}]},{key:"sessions",summary:"The sessions-service face injected as `ctx.sessions`.",description:"The sessions-service face injected as `ctx.sessions`.",methods:[{signature:"retain(target: SessionTarget, options: SessionRetainOptions): SessionReference",description:"Retain an exact Client generation and start its shared initial history opening.",parameters:[{name:"target",description:"known identity or durable direct-parent address."},{name:"options",description:"required consumer source and optional independent waiter cancellation."}],returns:"an owned reference immediately; await `reference.ready` when the initial open attempt must settle first."},{signature:"using<T>(target: SessionTarget, options: SessionRetainOptions, operation: (reference: SessionReference) => T | Promise<T>): Promise<T>",description:"Hold one reference through callback settlement, including synchronous and asynchronous failures.",parameters:[{name:"target",description:"Session to acquire."},{name:"options",description:"source and acquisition cancellation."},{name:"operation",description:"callback using the reference only until its returned value or Promise settles."}],returns:"the callback result after release; acquisition and callback failures propagate unchanged."},{signature:"retainInfo(id: SessionId): ObservableSnapshot<SessionRetainInfo>",description:"Observe local reference counts without retaining, creating a scope, or opening history. The returned source keeps stable identity across same-id generations and remains allocated until the Client root is disposed, even after its final subscriber leaves.",parameters:[{name:"id",description:"explicit Session identity; Host existence is not implied."}],returns:"a stable read-only source across same-id generations, with zero counts when none is live."},{signature:"refreshProjections(sessionId: SessionId): Promise<void>",description:"Read projections without starting migration; retry failed or migration-deferred reads.",parameters:[{name:"sessionId",description:"Session to inspect without opening its conversation."}],returns:"completion of the current or newly started refresh."},{signature:"searchStream(request: SessionSearchStreamRequest, signal: AbortSignal): AsyncIterable<SessionSearchFrame>",description:"Stream ranked content search hits from the Host's index. Results stay request-local; the list snapshot remains the metadata authority.",parameters:[{name:"request",description:"search text, archived-Session choice, and follow-up `expanded`, `seen`, and `continuation` options."},{name:"signal",description:"cancellation for a superseded search; it closes the Remote stream."}],returns:"`matches` batches followed by one `done` frame; a transport or Host failure rejects iteration."},{signature:"fork(opts: { sessionId: SessionId atSeq?: number increaseTitle?: boolean onCreated?: (childId: SessionId) => void /** False refuses source migration; omission preserves the Host default. */ allowMigration?: boolean }): Promise<SessionId>",description:"Fork a session from an exact inclusive prefix of the source; on resolution the child is catalogued and can be explicitly retained.",parameters:[{name:"opts",description:"source session id, the optional exact inclusive boundary seq (a real event seq the caller already knows; a cut inside an open turn is balanced Host-side with synthetic closers, and omission selects the latest completed-turn prefix), and whether to increment an inherited durable title, skipping numbers Host-listed titles already use, before resolving. `onCreated` observes the catalogued child before that optional rename, including a child published before Workspace attachment failed."}],returns:"the child session id.",throws:["when the fork fails, or when a requested child-title rename fails after creation."]},{signature:"scope(id: SessionId): AgentContext | undefined",description:"Borrow an already-retained Agent-scoped Context without extending its lifetime.",parameters:[{name:"id",description:"session id."}],returns:"the live scoped Context, or undefined without a retained generation."},{signature:"binding(id: SessionId): SessionBinding | undefined",description:"Borrow an already-retained Session binding without extending its lifetime.",parameters:[{name:"id",description:"session id."}],returns:"the live binding, or undefined without a retained generation."}]},{key:"slots",summary:"cordis Service layer of the slot system; see the module doc for the split with SlotCore.",description:"cordis Service layer of the slot system; see the module doc for the split with SlotCore.",methods:[{signature:"declare readonly register: SlotCore['register']",description:"The ordinary Slot registration API. The typed face IS the core's register (both overloads reused verbatim — one authority, no structural copy; see SlotCore.register for children declaration, store seat, inject face, load-time validation, and the unload cascade). This layer adds: disposal through the caller's ctx.effect (fiber unload = cascade), exclusive-factory minting (`store: createXxxStore` becomes a per-entry handle), the registrant diagnostics stamp, and store-instance lifecycle on the entry axis.\n\nDeclared here, implemented by prototype assignment below the class: it MUST stay a prototype method (never an instance arrow) — the cordis service proxy binds `this.ctx` to the CALLER's context at call time, which is what routes the effect (and the unload cascade) into the caller's fiber. An arrow property would freeze `this` to the service's own root ctx and silently break per-plugin disposal.",parameters:[]},{signature:"declare readonly registerFactory: RegisterFactory",description:"Register one reusable Component Factory under the caller's effect lifetime. A Store factory mints one handle per rendered occurrence rather than per definition. Like SlotRegistry.register, this remains a prototype method so the Cordis proxy binds `this.ctx` to the caller's Context.",parameters:[{name:"options",description:"runtime definition checked against `SlotFactoryMap`."},{name:"component",description:"reusable Factory Component."}],returns:"the idempotent definition disposer."},{signature:"inject(key: keyof SlotMap & string, callback: () => SlotInjectionEffect): () => void",description:"Install an effect for each declaration lifetime of a slot. The callback runs synchronously when the declaration already exists; otherwise it runs inside the declaring `register()` call after the declaration is committed. Collapse disposes the effect and a later declaration runs it again. Callback effects are synchronous disposers; iterable effects install transactionally and dispose in reverse order. The controller belongs to the caller's fiber, so plugin unload cancels a pending wait and removes any active contribution.",parameters:[{name:"key",description:"declared SlotMap key to depend on."},{name:"callback",description:"creates one disposer or an iterable of disposers."}],returns:"idempotent disposer for the wait and active effect.",throws:["callback setup failures synchronously when the slot is already declared."]}]},{key:"std:timer",summary:"Disposable timer helpers mixed into Cordis contexts.",description:"Disposable timer helpers mixed into Cordis contexts.",methods:[{signature:"timeout(callback: () => void, delay: number): () => void",description:"Run a callback once and return its disposer.",parameters:[]},{signature:"timeout(delay: number): Promise<void>",description:"Resolve after a delay; disposal rejects the pending promise.",parameters:[]},{signature:"interval(callback: () => void, delay: number): () => void",description:"Run a callback repeatedly and return its disposer.",parameters:[]},{signature:"interval<R = any>(delay: number): AsyncIterableIterator<void, R, void>",description:"Return an async iterator of timer ticks.",parameters:[]},{signature:"throttle<F extends (...args: any[]) => any>(callback: F, delay: number, noTrailing?: boolean): ((...args: Parameters<F>) => void) & { dispose: () => void }",description:"Return a throttled function whose timer is disposed with the current fiber.",parameters:[]},{signature:"debounce<F extends (...args: any[]) => any>(callback: F, delay: number): ((...args: Parameters<F>) => void) & { dispose: () => void }",description:"Return a debounced function whose timer is disposed with the current fiber.",parameters:[]}]},{key:"theme",summary:"Theme registry and preference owner.",description:"Theme registry and preference owner. `light`/`dark` are built in (the base stylesheets carry both palettes); third-party themes register alias-layer overrides. Reads go through getTheme; preference writes only through setTheme; continuous sync only through the `theme/change` event. overrideTokens stacks partial token layers over the active theme without touching the registry. The service holds the `prefers-color-scheme` media query (environment sensing, not presentation) and re-emits when the OS scheme flips while the preference is `system`.",methods:[{signature:"getTheme(): ThemeSnapshot",description:"Read the current immutable theme snapshot.",parameters:[],returns:"the current snapshot (stable reference until the next change)."},{signature:"setTheme(id: string): void",description:"Switch the theme preference — the only user preference write entry. Built-in preferences are written through the settings scope and every accepted value emits `theme/change`.",parameters:[{name:"id",description:"a registered theme id or `system`; unknown ids throw."}]},{signature:"setFontSize(role: FontRole, px: number): void",description:"Change one role's font size. Accepted values are written through the settings scope and emit `theme/change`.",parameters:[{name:"role",description:"font role."},{name:"px",description:"integer px within the role's `FONT_SIZE_SPECS` range; out-of-range or fractional values throw."}]},{signature:"register(definition: ThemeDefinition): () => void",description:"Register a theme. Duplicate id throws (single occupant per id; the built-in pair counts; `system` is a preference, not a registrable id).",parameters:[{name:"definition",description:"theme id, colorScheme, alias-token overrides, and optional icon replacements; the runtime keeps a frozen copy of `icons`. Invalid icon replacements throw a `TypeError` naming the theme and icon."}],returns:"disposer. Disposing the theme backing the active preference resets the preference to the default so the UI never keeps tokens of an unregistered theme."},{signature:"overrideTokens(source: string, tokens: ThemeTokenOverrides): () => void",description:"Stack a token override layer on top of the active theme — the token-level analogue of slot shading: the base theme stays untouched, layers compose in seq order with later layers winning per-token, and removing a layer restores whatever it covered. Calling again with the same source replaces that source's whole layer and restacks it on top (effect re-registration semantics). Emits `theme/change` with the recomposed snapshot.",parameters:[{name:"source",description:"layer identity; one layer per source (dynamic packages pass their package id — the façade pins it, so it also names the layer's origin for inspection)."},{name:"tokens",description:"token-name → `{ light, dark }` value pairs. Validated at runtime (model-authored callers reach this boundary with untyped JS); a bare string value throws a teaching error."}],returns:"disposer removing exactly the layer this call created; a no-op once the source has re-overridden (the newer layer is not torn down)."}]},{key:"uiWorkspace",summary:"Workspace archive and directory operations consumed by Client UI domains.",description:"Workspace archive and directory operations consumed by Client UI domains.",methods:[{signature:"openSession(target: SessionTarget): void",description:"Select a Session and show its Conversation as one UI navigation action.",parameters:[{name:"target",description:"known Session identity or durable direct-parent subagent address to display."}]},{signature:"openWorkspace( workspaceId: WorkspaceId, beforeOpen?: (sessionId: SessionId) => void, options?: Pick<StartSessionOptions, 'agentPreset'>, ): Promise<void>",description:"Connect a Workspace and open its Session unless a later navigation supersedes it.",parameters:[{name:"workspaceId",description:"target Workspace."},{name:"beforeOpen",description:"optional synchronous preparation for the selected Session, skipped after supersession; a throw aborts the open and releases the retained reference."},{name:"options",description:"choices for the Session the connection creates or reuses."}],returns:"completion; a superseded request may create a Session but does not open it.",throws:["on failure; a refused creation is also shown through the Workspace notice unless a later navigation or disposal superseded the request."]},{signature:"forkSession( sessionId: SessionId, onCreated?: (childId: SessionId) => void, options?: Pick<Parameters<ISessions['fork']>[0], 'allowMigration' | 'atSeq'>, ): Promise<SessionId>",description:"Fork a Session without changing the current selection.",parameters:[{name:"sessionId",description:"source Session."},{name:"onCreated",description:"observer before the optional child-title update."},{name:"options",description:"optional migration permission (omission keeps the Host default) and inclusive event cut."}],returns:"the child SessionId after creation and inherited-title increment."},{signature:"connectWorkspace(workspaceId: WorkspaceId, options?: Pick<StartSessionOptions, 'agentPreset'>): Promise<SessionId>",description:"Resolve the Session for a new conversation in a Workspace: navigation names the first reusable blank member — listed in the Workspace, not archived, and listing no preset or the requested one — and the Host reuses it under the requested preset or its default, creating another Session when it reuses none. Concurrent calls for the same Workspace and preset share one attempt.",parameters:[{name:"workspaceId",description:"target Workspace."},{name:"options",description:"choices for the created or reused Session."}],returns:"a Session already addressable through the Session Controller."},{signature:"startSession(workspaceId?: WorkspaceId, options?: StartSessionOptions): void",description:"Open the Workspace blank `connectWorkspace` resolves, so New Session returns to that blank's unsent draft. A creation the Host refuses is shown through the Workspace notice and leaves the selection as it was.",parameters:[{name:"workspaceId",description:"explicit target; absent inherits the current or most recent Workspace."},{name:"options",description:"initial content, the blank's preset, and `whenDraftExists`, which decides whether existing text or attachments are kept, replaced, or followed by the prompt."}]},{signature:"archiveSession(sessionId: SessionId, options?: { readonly stopActivity?: boolean }): Promise<void>",description:"Archive a Session and clear it when it is the current selection.",parameters:[{name:"sessionId",description:"Session to archive."},{name:"options",description:"`stopActivity` asks the Host to stop the Session's running work instead of refusing."}]},{signature:"unarchiveSession(sessionId: SessionId): Promise<void>",description:"Unarchive a Session, restoring it to its recorded Workspace position.",parameters:[{name:"sessionId",description:"Session to unarchive."}]},{signature:"pickDirectory(): Promise<string | null>",description:"Open the Host-native directory picker.",parameters:[],returns:"the selected directory, or null when cancelled."},{signature:"listDirectory(path?: string, signal?: AbortSignal): Promise<DirectoryListing>",description:"List one Host directory level.",parameters:[{name:"path",description:"directory path; absent selects the Host home."},{name:"signal",description:"cancellation for a superseded scan."}],returns:"directory entries and breadcrumb ancestry."},{signature:"createDirectory(path: string, name: string): Promise<string>",description:"Create a child directory.",parameters:[{name:"path",description:"existing parent directory."},{name:"name",description:"child directory name."}],returns:"created absolute path."}]},{key:"workspaces",summary:"Workspace Controller's Client service face.",description:"Workspace Controller's Client service face.",methods:[{signature:"create(input: { path: string }): Promise<WorkspaceView>",description:"Register an existing path as a Workspace.",parameters:[{name:"input",description:"Host create payload."}],returns:"the created or idempotently resolved Workspace."},{signature:"rename(workspaceId: WorkspaceId, title: string): Promise<WorkspaceView>",description:"Rename a Workspace.",parameters:[{name:"workspaceId",description:"target Workspace."},{name:"title",description:"new display title."}],returns:"the renamed Workspace."},{signature:"delete(workspaceId: WorkspaceId): Promise<void>",description:"Delete a Workspace registration without deleting Sessions or files.",parameters:[{name:"workspaceId",description:"target Workspace."}]},{signature:"archiveSession(sessionId: SessionId, options?: { readonly stopActivity?: boolean }): Promise<void>",description:"Archive a Session from Workspace grouping surfaces.",parameters:[{name:"sessionId",description:"Session to archive."},{name:"options",description:"`stopActivity` asks the Host to stop the Session's running work instead of refusing."}],throws:["{WorkspaceArchiveError} when the Host refuses; without `stopActivity` a Session with running work fails as `workspace/session-active`, its details naming what runs."]},{signature:"unarchiveSession(sessionId: SessionId): Promise<void>",description:"Unarchive a Session from the archived Session list.",parameters:[{name:"sessionId",description:"Session to unarchive."}]},{signature:"insertSessionBefore( workspaceId: WorkspaceId, sessionId: SessionId, beforeSessionId?: SessionId, ): Promise<WorkspaceView>",description:"Move a Session within one Workspace account.",parameters:[{name:"workspaceId",description:"owning Workspace."},{name:"sessionId",description:"Session to move."},{name:"beforeSessionId",description:"anchor Session; omitted appends."}],returns:"the changed Workspace."}]}],pe=[{name:"connection/reset",mode:"emit",signature:"'connection/reset'(): void",summary:"A connection generation was established.",description:"A connection generation was established. Wire-derived caches must repull; long-lived streams own their own resume and baseline lifecycle.",parameters:[]},{name:"locale/change",mode:"emit",signature:"'locale/change'(snapshot: LocaleSnapshot): void",summary:"The active locale switched.",description:"The active locale switched. Dictionary registrations do NOT emit this event (listeners may re-register slots in response, and boot registers one namespace per package); continuous render refresh rides the LocaleFace revision instead.",parameters:[{name:"snapshot",description:"Current immutable locale snapshot."}]},{name:"slots/changed",mode:"emit",signature:"'slots/changed'(key: string): void",summary:"An ordinary Slot declaration or entry registration set changed.",description:"An ordinary Slot declaration or entry registration set changed. Factory definitions publish through `subscribeFactory()` instead.",parameters:[{name:"key",description:"mutated SlotMap key."}]},{name:"theme/change",mode:"emit",signature:"'theme/change'(snapshot: ThemeSnapshot): void",summary:"Theme state changed (preference switched, registry updated, or the OS color scheme changed while the preference is `system`).",description:"Theme state changed (preference switched, registry updated, or the OS color scheme changed while the preference is `system`).",parameters:[{name:"snapshot",description:"Current immutable theme snapshot."}]}],V=[{name:"ActionsDecl",declaration:"export type ActionsDecl<T> = Record<string, (draft: T, ...params: any[]) => void>;"},{name:"AgentContext",declaration:`export type AgentContext = Omit<Context, 'remote'> & {
    readonly remote: ClientRemote & TypertRemoteScopeApi<'agent'>;
};`},{name:"AssistantLiveChunkEvent",declaration:`export interface AssistantLiveChunkEvent {
    readonly type: 'assistant/live-chunk';
    readonly seq: number;
    readonly time: number;
    readonly data: {
        readonly attemptId: LlmAttemptId;
        readonly turn: number;
        readonly step: number;
        readonly chunk: StreamChunk;
    };
}`},{name:"BakedActions",declaration:`export type BakedActions<T, A extends ActionsDecl<T>> = {
    [K in keyof A]: A[K] extends (draft: T, ...params: infer P) => void ? (...params: P) => void : never;
};`},{name:"BeginSubmissionInput",declaration:`export interface BeginSubmissionInput {
    readonly mode: 'queue' | 'steer';
    readonly text: string;
    readonly attachments: readonly PendingSubmissionAttachment[];
    readonly onAccept?: () => void;
    readonly onRetire?: (retirement: PendingSubmissionRetirement) => void;
}`},{name:"BoundActions",declaration:"export type BoundActions<H> = H extends StoreHandle<infer T, infer A> ? BakedActions<T, A> : never;"},{name:"BuiltInLocaleId",declaration:"export type BuiltInLocaleId = typeof LOCALE_IDS[number];"},{name:"ChainKeysOf",declaration:"export type ChainKeysOf<S extends keyof SlotMap & string> = S extends unknown ? (SlotMap[S]['kind'] extends 'chain' ? S : never) : never;"},{name:"ChainRenderOpts",declaration:`export interface ChainRenderOpts {
    fallback?: ReactNode;
    fallbackOnly?: boolean;
    overlay?: boolean;
}`},{name:"ChildrenDecl",declaration:`export type ChildrenDecl = {
    [P in keyof SlotMap & string]?: SlotSpec<SlotMap[P]>;
};`},{name:"ClientConnectionRpc",declaration:`export interface ClientConnectionRpc {
    call(channel: string, endpoint: string, payload: unknown, signal?: AbortSignal): Promise<ConnectionRpcResult<unknown>>;
    readonly open?: (channel: string, endpoint: string, payload: unknown, signal: AbortSignal, uplink?: AsyncIterable<unknown>) => AsyncIterable<unknown>;
}`},{name:"ClientRemote",declaration:`export interface ClientRemote extends TypertClientRemote {
    $stream<Item>(options: RemoteStreamOptions<Item>): RemoteStream<Item>;
    readonly $host: RemoteHostFacts;
}`},{name:"CommonKeyOf",declaration:`export type CommonKeyOf = LocaleNamespaceMap extends {
    common: infer C;
} ? C & string : never;`},{name:"ComposedProps",declaration:"export type ComposedProps<K extends keyof SlotMap & string, EntryKey extends EntryKeyOf<K>, S extends keyof SlotMap & string, H, I extends object, M = never, N = undefined> = PropsRuntime<K, EntryKey> & PropsRenderSlots<S> & PropsRenderFactories & PropsStore<H> & InjectFace<I> & MatchedShare<SlotMap[K], M> & HocShare<SlotMap[K]> & PropsLocale<N>;"},{name:"ConnectionGeneration",declaration:`export interface ConnectionGeneration {
    readonly id: number;
    readonly host: ConnectionHostInfo;
}`},{name:"ConnectionGenerationSource",declaration:"export type ConnectionGenerationSource = (signal: AbortSignal, ready: (host: ConnectionHostInfo) => void) => Promise<void>;"},{name:"ConnectionGenerationState",declaration:`export interface ConnectionGenerationState {
    getSnapshot(): ConnectionGeneration | undefined;
    subscribe(listener: () => void): () => void;
}`},{name:"ConnectionHandle",declaration:`export interface ConnectionHandle {
    readonly interactions: ConnectionInteractions;
    readonly isLoopback: boolean;
    readonly generation: ConnectionGenerationState;
    readonly state: ConnectionStateSource;
    readonly rpc: ClientConnectionRpc;
    openWebSocket(path: string): ConnectionWebSocket;
    reconnect(): void;
    registerGenerationSource(source: ConnectionGenerationSource): () => void;
    start(sinks: ConnectionSinks, config?: ConnectionRecoveryConfig): ConnectionLoop;
}`},{name:"ConnectionHostInfo",declaration:`export interface ConnectionHostInfo {
    readonly home: string;
}`},{name:"ConnectionInteractions",declaration:"export type ConnectionInteractions = 'answer' | 'none';"},{name:"ConnectionLoop",declaration:`export interface ConnectionLoop {
    stop(): void;
}`},{name:"ConnectionRecoveryConfig",declaration:`export interface ConnectionRecoveryConfig {
    backoffBaseMs?: number;
    backoffFactor?: number;
    backoffMaxMs?: number;
    generationReadyWarnMs?: number;
    generationReadyTimeoutMs?: number;
    followBrowserNetwork?: boolean;
}`},{name:"ConnectionRpcFailure",declaration:`export interface ConnectionRpcFailure {
    readonly code: string;
    readonly message: string;
    readonly details: object;
}`},{name:"ConnectionRpcResult",declaration:`export type ConnectionRpcResult<T> = {
    readonly ok: true;
    readonly value: T;
} | {
    readonly ok: false;
    readonly error: ConnectionRpcFailure;
};`},{name:"ConnectionSinks",declaration:`export interface ConnectionSinks {
    onConnected?: (host: ConnectionHostInfo) => void;
    onStateChange?: (state: ConnectionState) => void;
    onReconnectRequested?: () => void;
}`},{name:"ConnectionState",declaration:"export type ConnectionState = 'connected' | 'disconnected' | 'connecting';"},{name:"ConnectionStateSource",declaration:`export interface ConnectionStateSource {
    getSnapshot(): ConnectionState | undefined;
    subscribe(listener: () => void): () => void;
}`},{name:"ConnectionWebSocket",declaration:`export interface ConnectionWebSocket {
    readonly readyState: number;
    send(data: Parameters<WebSocket['send']>[0]): void;
    close(code?: number, reason?: string): void;
    addEventListener<Event extends keyof ConnectionWebSocketEventMap>(event: Event, listener: (event: ConnectionWebSocketEventMap[Event]) => void, options?: {
        readonly once?: boolean;
    }): void;
    removeEventListener<Event extends keyof ConnectionWebSocketEventMap>(event: Event, listener: (event: ConnectionWebSocketEventMap[Event]) => void): void;
}`},{name:"ConnectionWebSocketEventMap",declaration:`export interface ConnectionWebSocketEventMap {
    readonly open: object;
    readonly error: object;
    readonly close: object;
    readonly message: {
        readonly data: unknown;
    };
}`},{name:"DraftInitializationOptions",declaration:`export interface DraftInitializationOptions {
    readonly prompt?: string;
    readonly clearPreviousDraft?: boolean;
    readonly whenDraftExists?: 'replace' | 'append' | 'keep';
}`},{name:"EntryKeyOf",declaration:`export type EntryKeyOf<K extends keyof SlotMap & string> = SlotMap[K] extends {
    kind: 'keyed';
    keyProps: infer P extends object;
} ? keyof P & string : string;`},{name:"FactoryComponentPropsOf",declaration:`export type FactoryComponentPropsOf<F extends keyof SlotFactoryMap & string> = FactoryInputPropsOf<F> & FactoryRegistrationPropsOf<F> & ScopeStandardProps<FactoryDefOf<F>['scope']> & {
    useFactorySlot: UseFactorySlot<F>;
};`},{name:"FactoryInjectParams",declaration:`export type FactoryInjectParams<F extends keyof SlotFactoryMap & string> = FactoryDefOf<F>['scope'] extends 'session' ? ([
    FactoryStoreOf<F>
] extends [
    StoreDecl
] ? [
    sessionId: SessionIdOf,
    actions: BoundActions<FactoryStoreOf<F>>
] : [
    sessionId: SessionIdOf
]) : FactoryDefOf<F>['scope'] extends 'session-maybe' ? ([
    FactoryStoreOf<F>
] extends [
    StoreDecl
] ? [
    sessionId: SessionIdOf | undefined,
    actions: BoundActions<FactoryStoreOf<F>> | undefined
] : [
    sessionId: SessionIdOf | undefined
]) : ([
    FactoryStoreOf<F>
] extends [
    StoreDecl
] ? [
    actions: BoundActions<FactoryStoreOf<F>>
] : [
]);`},{name:"FactoryLocalComponent",declaration:"export type FactoryLocalComponent<F extends keyof SlotFactoryMap & string, N extends FactoryLocalNameOf<F>> = SlotComponent<FactoryLocalComponentPropsOf<F, N>>;"},{name:"FactoryLocalComponentPropsOf",declaration:"export type FactoryLocalComponentPropsOf<F extends keyof SlotFactoryMap & string, N extends FactoryLocalNameOf<F>> = FactoryLocalInputPropsOf<F, N> & FactoryRegistrationPropsOf<F> & ScopeStandardProps<FactoryLocalDefOf<F, N>['scope']>;"},{name:"FactoryRegistrationPropsOf",declaration:"export type FactoryRegistrationPropsOf<F extends keyof SlotFactoryMap & string> = FactoryRenderPropsOf<F> & PropsStore<FactoryStoreOf<F>> & InjectFace<FactoryInjectOf<F>> & PropsLocale<FactoryLocaleOf<F>> & PropsRenderFactories;"},{name:"FontFamilies",declaration:"export type FontFamilies = Readonly<Record<FontRole, string>>;"},{name:"FontRole",declaration:"export type FontRole = typeof FONT_ROLES[number];"},{name:"FontSizes",declaration:"export type FontSizes = Readonly<Record<FontRole, number>>;"},{name:"GlobalStandardProps",declaration:`export interface GlobalStandardProps {
}`},{name:"HandleOf",declaration:"export type HandleOf<H> = H extends () => infer R ? R : H;"},{name:"HocShare",declaration:`export type HocShare<E extends SlotEntryDef> = E['kind'] extends 'hoc' ? {
    children: ReactNode;
} : object;`},{name:"HooksSources",declaration:"export type HooksSources = Record<string, HostObservable<unknown>>;"},{name:"HostObservable",declaration:"export type HostObservable<T> = ObservableSnapshot<T>;"},{name:"IconGlyph",declaration:"export type IconGlyph = keyof typeof ICON_ARTWORK;"},{name:"IconReplacements",declaration:"export type IconReplacements = Readonly<Partial<Record<IconSymbolId, string>>>;"},{name:"IconSymbolId",declaration:"export type IconSymbolId = `dsw-icon-${IconGlyph}-${IconWeight}`;"},{name:"IconWeight",declaration:"export type IconWeight = 'regular' | 'medium';"},{name:"InjectFace",declaration:`export type InjectFace<I extends object> = I extends {
    hooks: infer HS extends HooksSources;
} ? I extends {
    keyedHooks: infer KS extends KeyedHooksSources;
} ? Omit<I, 'hooks' | 'keyedHooks'> & PropsHooks<HS> & PropsKeyedHooks<KS> : Omit<I, 'hooks'> & PropsHooks<HS> : I extends {
    keyedHooks: infer KS extends KeyedHooksSources;
} ? Omit<I, 'keyedHooks'> & PropsKeyedHooks<KS> : I;`},{name:"InjectParams",declaration:`export type InjectParams<K extends keyof SlotMap & string, H> = ScopeOf<K> extends 'session' ? ([
    H
] extends [
    StoreDecl
] ? [
    sessionId: SessionIdOf,
    actions: BoundActions<HandleOf<H>>
] : [
    sessionId: SessionIdOf
]) : ScopeOf<K> extends 'session-maybe' ? ([
    H
] extends [
    StoreDecl
] ? [
    sessionId: SessionIdOf | undefined,
    actions: BoundActions<HandleOf<H>> | undefined
] : [
    sessionId: SessionIdOf | undefined
]) : ([
    H
] extends [
    StoreDecl
] ? [
    actions: BoundActions<HandleOf<H>>
] : [
]);`},{name:"ISession",declaration:`export interface ISession {
    readonly sessionId: SessionId;
    readonly projections: ProjectionsFace;
    workingDirectory(): string | undefined;
    executionWorkingDirectory(): string | undefined;
    beginSubmission(input: BeginSubmissionInput): SubmissionHandle;
    prompt(content: PromptContentPart[], mode: 'queue' | 'steer', signal?: AbortSignal, requestId?: SessionRequestId): Promise<RemoteResult<{
        accepted: true;
    }>>;
    readAttachment(attachment: ImageAttachmentRef): Promise<RemoteResult<{
        attachment: ImageAttachmentRef;
        data: Uint8Array<ArrayBuffer>;
    }>>;
    updateQueue(itemId: MessageId, action: QueueAction): Promise<RemoteResult<{
        accepted: true;
    }>>;
    resumeQueue(): Promise<RemoteResult<{
        accepted: true;
    }>>;
    cancel(): Promise<RemoteResult<{
        accepted: true;
    }>>;
    rename(title: string): Promise<RemoteResult<{
        title: string;
        seq: SessionSeq;
    }>>;
    loadOlder(options?: {
        deferConsumption?: boolean;
    }): Promise<void>;
    consumeOlder(): boolean;
    loadThrough(seq: SessionSeq): Promise<void>;
    command(line: string): Promise<RemoteResult<{
        matched: boolean;
    }>>;
}`},{name:"ISessions",declaration:`export interface ISessions {
    readonly list: ObservableSnapshot<SessionListState>;
    retain(target: SessionTarget, options: SessionRetainOptions): SessionReference;
    using<T>(target: SessionTarget, options: SessionRetainOptions, operation: (reference: SessionReference) => T | Promise<T>): Promise<T>;
    retainInfo(id: SessionId): ObservableSnapshot<SessionRetainInfo>;
    readonly searchResultLimit: number;
    create(opts?: {
        workspaceId?: WorkspaceId;
        cwd?: string;
        sessionId?: SessionId;
        agentPreset?: string;
    }): Promise<SessionId>;
    subagentAddress(id: SessionId): SubagentAddress | undefined;
    refreshProjections(sessionId: SessionId): Promise<void>;
    refresh(): Promise<void>;
    searchStream(request: SessionSearchStreamRequest, signal: AbortSignal): AsyncIterable<SessionSearchFrame>;
    fork(opts: {
        sessionId: SessionId;
        atSeq?: number;
        increaseTitle?: boolean;
        onCreated?: (childId: SessionId) => void;
        allowMigration?: boolean;
    }): Promise<SessionId>;
    scope(id: SessionId): AgentContext | undefined;
    scopeOf(ctx: Context): SessionId | undefined;
    sessionOf(ctx: Context): SessionFace | undefined;
    binding(id: SessionId): SessionBinding | undefined;
}`},{name:"KeyedHooksSources",declaration:"export type KeyedHooksSources = Record<string, KeyedStandardSource>;"},{name:"KeyedSnapshotSelectorHook",declaration:`export type KeyedSnapshotSelectorHook<Snapshot> = {
    (key: string): Snapshot | undefined;
    <Selected>(key: string, selector: (value: Snapshot | undefined) => Selected, equal?: (left: Selected, right: Selected) => boolean): Selected;
};`},{name:"KeyedStandardSource",declaration:"export type KeyedStandardSource = (key: string, member?: string) => HostObservable<unknown> | undefined;"},{name:"KeyPropsOf",declaration:`export type KeyPropsOf<K extends keyof SlotMap & string, EntryKey extends EntryKeyOf<K>> = SlotMap[K] extends {
    kind: 'keyed';
    keyProps: infer P extends object;
} ? EntryKey extends keyof P ? P[EntryKey] extends object ? P[EntryKey] : never : never : object;`},{name:"LanguageRegistration",declaration:`export interface LanguageRegistration {
    id: LocaleId;
    label: string;
    fallback: LocaleId;
}`},{name:"LiveCompositionNode",declaration:"export type LiveCompositionNode = LiveSlotNode | LiveFactoryNode;"},{name:"LiveFactoryNode",declaration:`export interface LiveFactoryNode {
    type: 'factory';
    name: string;
    scope: SlotScope;
    registrant?: string;
    children: LiveSlotNode[];
}`},{name:"LiveSlotNode",declaration:`export interface LiveSlotNode {
    type: 'slot';
    name: string;
    kind: SlotKind;
    scope: SlotScope;
    declaredBy?: string;
    occupants: LiveSlotOccupant[];
    children: LiveSlotNode[];
}`},{name:"LiveSlotOccupant",declaration:`export interface LiveSlotOccupant {
    registrant?: string;
    key?: string;
    id?: string;
    order?: number;
    priority: number;
    active: boolean;
}`},{name:"LocaleDefinition",declaration:`export interface LocaleDefinition {
    readonly id: LocaleId;
    readonly label: string;
    readonly fallback?: LocaleId;
}`},{name:"LocaleDict",declaration:"export type LocaleDict = Record<string, string>;"},{name:"LocaleDictOf",declaration:"export type LocaleDictOf<N extends keyof LocaleNamespaceMap & string> = Record<LocaleNamespaceMap[N] & string, string>;"},{name:"LocaleId",declaration:"export type LocaleId = string;"},{name:"LocaleKeysOf",declaration:"export type LocaleKeysOf<N extends keyof LocaleNamespaceMap & string> = (LocaleNamespaceMap[N] & string) | CommonKeyOf;"},{name:"LocaleNamespaceMap",declaration:`export interface LocaleNamespaceMap {
}`},{name:"LocaleSnapshot",declaration:`export interface LocaleSnapshot {
    active: LocaleId;
    locales: readonly LocaleDefinition[];
    revision: number;
}`},{name:"MainPanelId",declaration:"export type MainPanelId = Branded<'MainPanelId'>;"},{name:"MatchedShare",declaration:`export type MatchedShare<E extends SlotEntryDef, M> = E['kind'] extends 'chain' ? {
    matched: M;
} : object;`},{name:"ObservableSnapshot",declaration:`export interface ObservableSnapshot<T> {
    getSnapshot(): T;
    subscribe(fn: () => void): () => void;
}`},{name:"OpenState",declaration:"export type OpenState = 'cold' | 'loading' | 'open' | 'error';"},{name:"OwnerOf",declaration:`export type OwnerOf<K extends keyof SlotMap & string> = SlotMap[K] extends {
    owner: infer O extends object;
} ? O : object;`},{name:"PendingSubmission",declaration:`export interface PendingSubmission {
    readonly requestId: SessionRequestId;
    readonly placement: PendingSubmissionPlacement;
    readonly time: number;
    readonly text: string;
    readonly attachments: readonly PendingSubmissionAttachment[];
}`},{name:"PendingSubmissionAttachment",declaration:"export type PendingSubmissionAttachment = PendingSubmissionImageAttachment | PendingSubmissionFileAttachment;"},{name:"PendingSubmissionFileAttachment",declaration:`export interface PendingSubmissionFileAttachment {
    readonly type: 'file';
    readonly value: FileAttachmentRef;
}`},{name:"PendingSubmissionImage",declaration:`export interface PendingSubmissionImage {
    readonly previewUrl: string;
    readonly name?: string;
    readonly width?: number;
    readonly height?: number;
}`},{name:"PendingSubmissionImageAttachment",declaration:`export interface PendingSubmissionImageAttachment {
    readonly type: 'image';
    readonly value: PendingSubmissionImage;
}`},{name:"PendingSubmissionPlacement",declaration:"export type PendingSubmissionPlacement = 'transcript' | 'queued' | 'steering';"},{name:"PendingSubmissionRetirement",declaration:`export type PendingSubmissionRetirement = {
    readonly reason: 'observed';
    readonly attachments: readonly (ImageAttachmentRef | FileAttachmentRef)[];
} | {
    readonly reason: 'failed';
};`},{name:"ProjectionsFace",declaration:`export interface ProjectionsFace {
    faceOf(key: string): ObservableSnapshot<unknown>;
}`},{name:"PromptContentPart",declaration:`export type PromptContentPart = {
    readonly type: 'text';
    readonly text: string;
} | {
    readonly type: 'image';
    readonly mediaType: ImageMediaType;
    readonly data: string;
    readonly name?: string;
} | {
    readonly type: 'file';
    readonly receiptId: Branded<'file-upload-receipt-id'>;
};`},{name:"PromptError",declaration:`export interface PromptError {
    readonly op: 'send' | 'stop';
    readonly error: RemoteFailure;
}`},{name:"PropsHooks",declaration:"export type PropsHooks<HS extends HooksSources> = {\n    [N in keyof HS & string as `use${Capitalize<N>}`]: SnapshotSelectorHook<HS[N] extends HostObservable<infer T> ? T : never>;\n};"},{name:"PropsKeyedHooks",declaration:"export type PropsKeyedHooks<HS extends KeyedHooksSources> = {\n    [N in keyof HS & string as `use${Capitalize<N>}`]: KeyedSnapshotSelectorHook<HS[N] extends (key: string) => HostObservable<infer T> | undefined ? T : never>;\n};"},{name:"PropsLocale",declaration:`export type PropsLocale<N> = N extends keyof LocaleNamespaceMap & string ? {
    t: TranslateNS<N>;
} : object;`},{name:"PropsRenderFactories",declaration:`export interface PropsRenderFactories {
    renderFactorySlot: RenderFactorySlot;
}`},{name:"PropsRenderSlots",declaration:`export type PropsRenderSlots<S extends keyof SlotMap & string> = {
    renderSlot: RenderSlotFn<Exclude<S, ChainKeysOf<S>>>;
    readonly __renders?: ((key: S) => void) | undefined;
} & ([
    ChainKeysOf<S>
] extends [
    never
] ? object : {
    renderSlotChain: <K extends ChainKeysOf<S>>(key: K, owner: OwnerOf<K>, opts?: ChainRenderOpts) => ReactNode;
}) & ([
    Extract<ScopeOf<S>, 'session' | 'session-maybe'>
] extends [
    never
] ? object : {
    SessionProvider: SessionProviderComponent;
});`},{name:"PropsRuntime",declaration:"export type PropsRuntime<K extends keyof SlotMap & string, EntryKey extends EntryKeyOf<K> = EntryKeyOf<K>> = OwnerOf<K> & KeyPropsOf<K, EntryKey> & SlotInjectFace<SlotInjectOf<K>> & ScopeStandardProps<ScopeOf<K>>;"},{name:"PropsSlotHooks",declaration:"export type PropsSlotHooks<HS extends object> = {\n    [N in keyof HS & string as `use${Capitalize<N>}`]: BoundHookOf<HS[N]>;\n};"},{name:"PropsStore",declaration:`export type PropsStore<H> = H extends StoreHandle<infer T, infer A> ? {
    useStore: SnapshotSelectorHook<T>;
    actions: BakedActions<T, A>;
} : object;`},{name:"QueueAction",declaration:`export type QueueAction = {
    readonly kind: 'edit';
    readonly content: readonly TextBlock[];
} | {
    readonly kind: 'remove';
} | {
    readonly kind: 'steer';
};`},{name:"RegisterFactory",declaration:`export interface RegisterFactory {
    <F extends keyof SlotFactoryMap & string>(options: RegisterFactoryOptions<F>, component: SlotComponent<FactoryComponentPropsOf<F>>): () => void;
}`},{name:"RegisterFactoryOptions",declaration:`export type RegisterFactoryOptions<F extends keyof SlotFactoryMap & string> = {
    name: F;
} & FactoryOutletSpec<FactoryDefOf<F>['scope']> & FactoryField<F, 'children', FactoryChildrenOf<F>> & FactoryField<F, 'store', FactoryStoreOf<F> | (() => FactoryStoreOf<F>)> & FactoryField<F, 'inject', (...args: FactoryInjectParams<F>) => FactoryInjectOf<F>> & FactoryField<F, 'locale', FactoryLocaleOf<F>> & FactoryField<F, 'slots', RuntimeFactorySlots<F>> & FactoryCollisionCheck<F> & FactoryChildrenCheck<F>;`},{name:"RemoteHostFacts",declaration:`export interface RemoteHostFacts {
    readonly home: string | undefined;
    readonly isLoopback: boolean;
}`},{name:"RemoteStream",declaration:`export class RemoteStream<Item> implements AsyncIterable<RemoteStreamItem<Item>> {
    constructor(private readonly connection: Pick<ConnectionHandle, 'generation'>, private readonly options: RemoteStreamOptions<Item>);
    get signal(): AbortSignal;
    restart(): void;
    dispose(): Promise<void>;
    [Symbol.asyncIterator](): AsyncIterator<RemoteStreamItem<Item>>;
}`},{name:"RemoteStreamCarrierFailure",declaration:`export interface RemoteStreamCarrierFailure extends Error {
    readonly code: 'gateway/carrier-lost';
}`},{name:"RemoteStreamItem",declaration:`export interface RemoteStreamItem<Item> {
    readonly generation: number;
    readonly value: Item;
    readonly signal: AbortSignal;
    accept(): void;
}`},{name:"RemoteStreamOptions",declaration:`export interface RemoteStreamOptions<Item> {
    readonly name: string;
    readonly open: (signal: AbortSignal) => AsyncIterable<Item>;
    readonly ended: (accepted: boolean) => Error;
    readonly carrierFailed?: (error: RemoteStreamCarrierFailure) => void;
}`},{name:"RenderFactorySlot",declaration:`export type RenderFactorySlot = <F extends keyof SlotFactoryMap & string>(name: F, props: FactoryInputPropsOf<F>, options?: {
    slots?: Partial<{
        [N in FactoryLocalNameOf<F>]: FactoryLocalComponent<F, N>;
    }>;
    fallback?: ReactNode;
}) => ReactNode;`},{name:"ScopeOf",declaration:"export type ScopeOf<K extends keyof SlotMap & string> = SlotMap[K]['scope'];"},{name:"ScopeStandardProps",declaration:"export type ScopeStandardProps<S extends SlotScope> = (S extends 'session' ? SessionStandardProps : S extends 'session-maybe' ? SessionMaybeStandardProps : object) & GlobalStandardProps;"},{name:"SessionAreaProps",declaration:`export interface SessionAreaProps {
    readonly session?: SlotScopeTargetMap[keyof SlotScopeTargetMap & 'session'] | undefined;
    empty?: (() => ReactNode) | undefined;
    children: ReactNode;
}`},{name:"SessionAssistantSettlementEntry",declaration:`export interface SessionAssistantSettlementEntry {
    readonly type: 'event';
    readonly event: SessionEvent<'assistant/message'> | SessionEvent<'assistant/attempt'>;
}`},{name:"SessionBinding",declaration:`export interface SessionBinding {
    readonly sessionId: SessionId;
    readonly session: SessionFace;
    readonly eventSource: SessionEventSource;
    readonly ctx: AgentContext;
}`},{name:"SessionEventChange",declaration:`export type SessionEventChange = {
    readonly kind: 'replace';
    readonly entries: readonly SessionEventLikeEntry[];
} | {
    readonly kind: 'prepend';
    readonly entries: readonly SessionEventLikeEntry[];
} | {
    readonly kind: 'append';
    readonly entries: readonly SessionEventLikeEntry[];
} | {
    readonly kind: 'settle-assistant';
    readonly attemptId: LlmAttemptId;
    readonly entry?: SessionAssistantSettlementEntry;
};`},{name:"SessionEventLikeEntry",declaration:`export type SessionEventLikeEntry = {
    readonly type: 'event';
    readonly event: SessionEvent;
} | {
    readonly type: 'transient';
    readonly event: AssistantLiveChunkEvent;
};`},{name:"SessionEventSource",declaration:"export type SessionEventSource = ObservableSnapshot<SessionEventWindow>;"},{name:"SessionEventWindow",declaration:`export interface SessionEventWindow {
    readonly entries: readonly SessionEventLikeEntry[];
    readonly hasMore: boolean;
    readonly revision: number;
    readonly change: SessionEventChange;
}`},{name:"SessionFace",declaration:"export type SessionFace = ISession & ObservableSnapshot<SessionSnapshot>;"},{name:"SessionIdOf",declaration:`export type SessionIdOf = SessionStandardProps extends {
    sessionId: infer S;
} ? S : string;`},{name:"SessionListPhase",declaration:"export type SessionListPhase = 'pending' | 'ready';"},{name:"SessionListState",declaration:`export interface SessionListState {
    ids: SessionId[];
    byId: Record<SessionId, SessionSummary>;
    phase: SessionListPhase;
    projectionsBySession: Readonly<Record<SessionId, SessionProjectionSnapshot>>;
}`},{name:"SessionMaybeStandardProps",declaration:`export interface SessionMaybeStandardProps {
}`},{name:"SessionProjectionSnapshot",declaration:`export interface SessionProjectionSnapshot {
    readonly values: Readonly<Partial<SessionProjectionViewValues>>;
    readonly state: 'idle' | 'loading' | 'ready' | 'migration-required' | 'error';
    readonly error: RemoteFailure | null;
}`},{name:"SessionProviderComponent",declaration:"export type SessionProviderComponent = (props: SessionAreaProps) => ReactNode;"},{name:"SessionReference",declaration:`export interface SessionReference extends Disposable {
    readonly sessionId: SessionId;
    readonly binding: SessionBinding;
    readonly ready: Promise<SessionBinding>;
    release(): void;
}`},{name:"SessionReferenceSource",declaration:"export type SessionReferenceSource = Extract<keyof SessionReferenceSourceMap, string>;"},{name:"SessionReferenceSourceMap",declaration:`export interface SessionReferenceSourceMap {
    controllerOperation: unknown;
    gateway: unknown;
}`},{name:"SessionRequestId",declaration:"export type SessionRequestId = Branded<'session-request-id'>;"},{name:"SessionRetainFacet",declaration:"export type SessionRetainFacet = Extract<keyof SessionRetainFacetMap, string>;"},{name:"SessionRetainFacetMap",declaration:`export interface SessionRetainFacetMap {
}`},{name:"SessionRetainInfo",declaration:`export interface SessionRetainInfo {
    readonly referenceCount: number;
    readonly retainedBy: Readonly<Partial<Record<SessionReferenceSource, number>>>;
    readonly retainedFacets?: Readonly<Partial<Record<SessionRetainFacet, number>>>;
    readonly connectionCount?: number;
}`},{name:"SessionRetainOptions",declaration:`export interface SessionRetainOptions {
    readonly source: SessionReferenceSource;
    readonly connection?: boolean | undefined;
    readonly facets?: Readonly<Partial<Record<SessionRetainFacet, true>>> | undefined;
    readonly signal?: AbortSignal | undefined;
}`},{name:"SessionSearchArchived",declaration:"export type SessionSearchArchived = 'exclude' | 'include' | 'only';"},{name:"SessionSearchFrame",declaration:`export type SessionSearchFrame = {
    readonly type: 'matches';
    readonly items: readonly SessionSearchItem[];
} | {
    readonly type: 'done';
    readonly hasMore: boolean;
    readonly available: boolean;
    readonly complete: boolean;
    readonly progress?: Pick<NonNullable<Extract<SessionSearchStreamFrame, {
        type: 'done';
    }>['progress']>, 'state'>;
};`},{name:"SessionSearchItem",declaration:`export interface SessionSearchItem {
    readonly sessionId: SessionId;
    readonly title?: string;
    readonly field: SessionSearchField;
    readonly snippet: string;
    readonly highlights: readonly SessionSearchHighlightSpan[];
}`},{name:"SessionSearchStreamRequest",declaration:`export interface SessionSearchStreamRequest {
    readonly query: string;
    readonly archived?: SessionSearchArchived;
    readonly expanded?: boolean;
    readonly seen?: readonly SessionId[];
    readonly continuation?: boolean;
}`},{name:"SessionSnapshot",declaration:`export interface SessionSnapshot {
    readonly cwd?: string;
    readonly sessionId: SessionId;
    readonly pendingSubmissions: readonly PendingSubmission[];
    readonly running: boolean;
    readonly subagent: {
        readonly address: SubagentAddress;
    } | null;
    readonly removed: boolean;
    readonly openState: OpenState;
    readonly openError: RemoteFailure | null;
    readonly hasMore: boolean;
    readonly historyWasPartial: boolean;
    readonly loadingOlder: boolean;
    readonly historyLoadStatus: 'idle' | 'loading' | 'pendingConsumption' | 'error';
    readonly promptError: PromptError | null;
    readonly blank: boolean;
    readonly lastAgentError: string | null;
    readonly promptAttempted: boolean;
    readonly awaitingFirstTurn: boolean;
}`},{name:"SessionStandardProps",declaration:`export interface SessionStandardProps {
}`},{name:"SessionTarget",declaration:"export type SessionTarget = SessionId | SubagentAddress;"},{name:"SlotComponent",declaration:"export type SlotComponent<P> = (props: P) => ReturnType<FunctionComponent>;"},{name:"SlotCore",declaration:`export class SlotCore {
    constructor();
    readonly registerFactory: RegisterFactory;
    factory(name: string): StoredFactory | undefined;
    factoryVersion(name: string): number;
    subscribeFactory(name: string, listener: () => void): () => void;
    isFactoryLive(definition: StoredFactory): boolean;
    register<K extends keyof SlotMap & string, const EntryKey extends EntryKeyOf<K> = EntryKeyOf<K>, const D extends ChildrenDecl = Record<never, never>, H extends StoreDecl | undefined = undefined, M = never, N extends (keyof LocaleNamespaceMap & string) | undefined = undefined, C extends SlotComponent<never> = SlotComponent<never>>(options: BaseOptions<K, EntryKey, D, H, M, N> & {
        inject?: undefined;
    }, component: C & SlotComponent<ComposedProps<K, NoInfer<EntryKey>, keyof NoInfer<D> & keyof SlotMap & string, HandleOf<NoInfer<H>>, object, NoInfer<M>, NoInfer<N>>> & RendersCheck<C, D>): () => void;
    register<K extends keyof SlotMap & string, I extends object, const EntryKey extends EntryKeyOf<K> = EntryKeyOf<K>, const D extends ChildrenDecl = Record<never, never>, H extends StoreDecl | undefined = undefined, M = never, N extends (keyof LocaleNamespaceMap & string) | undefined = undefined, C extends SlotComponent<never> = SlotComponent<never>>(options: BaseOptions<K, EntryKey, D, H, M, N> & {
        inject: (...args: InjectParams<K, H>) => I;
    }, component: C & SlotComponent<ComposedProps<K, NoInfer<EntryKey>, keyof NoInfer<D> & keyof SlotMap & string, HandleOf<NoInfer<H>>, I, NoInfer<M>, NoInfer<N>>> & RendersCheck<C, D>): () => void;
    isLive(entry: StoredEntry): boolean;
    entries(key: string): readonly StoredEntry[];
    entriesOfSlot(key: string): readonly StoredEntry[];
    spec<K extends keyof SlotMap & string>(key: K): SlotSpec<SlotMap[K]> | undefined;
    specDynamic(key: string): SlotSpec<SlotEntryDef> | undefined;
    snapshot(root?: string): LiveCompositionNode[];
    declarationEpoch(key: string): number;
    subscribe(key: string, fn: () => void): () => void;
    subscribeDeclaration(key: string, fn: () => void): () => void;
    getVersion(key: string): number;
    onMutate(fn: (key: string) => void): () => void;
    reportEntryError(key: string, entry: StoredEntry, error: unknown, info: {
        abdicate: boolean;
    }): void;
    reportFactoryError(name: string, registration: StoredEntry | StoredFactory, error: unknown): void;
    onEntryError(fn: (key: string, registration: StoredEntry | StoredFactory, error: unknown, info: {
        abdicated: boolean;
    }) => void): () => void;
}`},{name:"SlotEntryDef",declaration:`export interface SlotEntryDef {
    kind: SlotKind;
    scope: SlotScope;
    inline?: true;
    owner?: object;
    keyProps?: Record<string, object>;
    hookContext?: unknown;
    inject?: object;
}`},{name:"SlotFactoryMap",declaration:`export interface SlotFactoryMap {
}`},{name:"SlotInjectFace",declaration:`export type SlotInjectFace<I extends object> = I extends {
    hooks: infer HS extends object;
} ? Omit<I, 'hooks'> & PropsSlotHooks<HS> : I;`},{name:"SlotInjectOf",declaration:`export type SlotInjectOf<K extends keyof SlotMap & string> = SlotMap[K] extends {
    inject: infer Injected extends object;
} ? Injected : object;`},{name:"SlotKind",declaration:"export type SlotKind = 'single' | 'list' | 'keyed' | 'chain' | 'hoc';"},{name:"SlotLabel",declaration:"export type SlotLabel = string | (() => string);"},{name:"SlotMap",declaration:`export interface SlotMap {
}`},{name:"SlotScope",declaration:"export type SlotScope = 'root' | 'session-maybe' | 'session';"},{name:"SlotScopeTargetMap",declaration:`export interface SlotScopeTargetMap {
}`},{name:"SlotSpec",declaration:`export type SlotSpec<E extends SlotEntryDef> = {
    kind: E['kind'];
    scope: E['scope'];
    inline?: true;
} & ('inject' extends keyof E ? E extends {
    inject: infer Injected extends object;
} ? {
    inject: Injected;
} : {
    inject?: object;
} : {
    inject?: never;
});`},{name:"SnapshotSelectorHook",declaration:"export type SnapshotSelectorHook<T> = <S>(sel: (s: T) => S, eq?: (a: S, b: S) => boolean) => S;"},{name:"StartSessionOptions",declaration:`export interface StartSessionOptions extends DraftInitializationOptions {
    readonly agentPreset?: string;
}`},{name:"StoreDecl",declaration:"export type StoreDecl = StoreHandle<any, any> | StoreFactory;"},{name:"StoredEntry",declaration:`export interface StoredEntry {
    component: unknown;
    options: {
        key?: string;
        id?: string;
        order?: number;
        label?: SlotLabel;
        priority?: number;
    };
    select?: ((owner: never) => unknown) | undefined;
    inject?: ((...args: never[]) => Record<string, unknown>) | undefined;
    children?: Readonly<Record<string, SlotSpec<SlotEntryDef>>> | undefined;
    store?: StoreDecl | undefined;
    locale?: string | undefined;
    registrant?: string | undefined;
    module?: string | undefined;
}`},{name:"StoredFactory",declaration:`export interface StoredFactory {
    readonly name: string;
    readonly component: unknown;
    readonly scope: SlotScope;
    readonly inline?: true;
    readonly children?: Readonly<Record<string, SlotSpec<SlotEntryDef>>> | undefined;
    readonly store?: StoreDecl | undefined;
    readonly inject?: ((...args: never[]) => Record<string, unknown>) | undefined;
    readonly locale?: string | undefined;
    readonly slots?: Readonly<Record<string, FactoryOutletSpec>> | undefined;
    readonly registrant?: string | undefined;
    readonly module?: string | undefined;
}`},{name:"StoreFactory",declaration:"export type StoreFactory = () => StoreHandle<any, any>;"},{name:"StoreHandle",declaration:`export interface StoreHandle<T, A extends ActionsDecl<T>> {
    readonly spec: StoreSpec<T, A>;
    create(scopeKey?: string): StoreInstance<T, A>;
}`},{name:"StoreInstance",declaration:`export interface StoreInstance<T, A extends ActionsDecl<T>> {
    readonly actions: BakedActions<T, A>;
    getSnapshot(): T;
    subscribe(fn: () => void): () => void;
    clearPersisted(): void;
}`},{name:"StoreSpec",declaration:`export interface StoreSpec<T, A extends ActionsDecl<T>> {
    init: () => T;
    persist?: string;
    actions: A;
}`},{name:"SubmissionHandle",declaration:`export interface SubmissionHandle {
    readonly requestId: SessionRequestId;
    abandon(): void;
}`},{name:"ThemeDefinition",declaration:`export interface ThemeDefinition {
    id: string;
    colorScheme: 'light' | 'dark';
    tokens: ThemeTokens;
    icons?: IconReplacements | undefined;
}`},{name:"ThemePreference",declaration:"export type ThemePreference = typeof THEME_PREFERENCES[number];"},{name:"ThemeSnapshot",declaration:`export interface ThemeSnapshot {
    preference: ThemePreference;
    fontSizes: FontSizes;
    fontFamilies: FontFamilies;
    active: ThemeDefinition;
    themes: readonly ThemeDefinition[];
    revision: number;
}`},{name:"ThemeTokenModes",declaration:`export interface ThemeTokenModes {
    light: string;
    dark: string;
}`},{name:"ThemeTokenOverrides",declaration:"export type ThemeTokenOverrides = Record<string, ThemeTokenModes>;"},{name:"ThemeTokens",declaration:"export type ThemeTokens = Record<string, string>;"},{name:"Translate",declaration:"export type Translate<K extends string = string> = (key: K, params?: Record<string, unknown>) => string;"},{name:"TranslateNS",declaration:"export type TranslateNS<N extends keyof LocaleNamespaceMap & string> = Translate<LocaleKeysOf<N>>;"},{name:"UseFactorySlot",declaration:"export type UseFactorySlot<F extends keyof SlotFactoryMap & string> = <N extends FactoryLocalNameOf<F>>(name: N, fallback: FactoryLocalComponent<F, N>) => SlotComponent<FactoryLocalInputPropsOf<F, N>>;"},{name:"WorkspaceView",declaration:`export interface WorkspaceView {
    readonly workspaceId: WorkspaceId;
    readonly defaultEnvironmentId: EnvironmentId;
    readonly path: string;
    readonly title: string;
    readonly sessionIds: readonly SessionId[];
    readonly createdAt: string;
    readonly updatedAt: string;
}`}];function B(e){const o=new Set;let t=[...e];for(;t.length>0;){const s=[];for(const a of V){if(o.has(a.name))continue;const n=new RegExp(`\\b${a.name}\\b`);t.some(i=>n.test(i))&&(o.add(a.name),s.push(a.declaration))}t=s}return V.filter(s=>o.has(s.name))}function he(e){return/^[A-Za-z_$][\w$]*$/.test(e)?`ctx.${e}`:`ctx[${JSON.stringify(e)}]`}function me(e,o=ue){if(e===void 0)return{mode:"catalog",services:o.map(s=>({key:s.key,description:s.summary,methods:s.methods.map(a=>({signature:a.signature}))}))};const t=o.find(s=>s.key===e);if(t===void 0)throw new Error(`no catalogued Service named "${e}"`);return{mode:"service",service:{key:t.key,description:t.description,access:{optional:{expression:`ctx.get(${JSON.stringify(t.key)})`,requiresUndefinedCheck:!0},hardDependency:{inject:[t.key],expression:he(t.key)}},methods:t.methods},referencedTypes:B(t.methods.map(s=>s.signature))}}function ye(e,o=pe){if(e===void 0)return{mode:"catalog",events:o.map(s=>({name:s.name,description:s.summary,mode:s.mode,signature:s.signature}))};const t=o.find(s=>s.name===e);if(t===void 0)throw new Error(`no catalogued Event named "${e}"`);return{mode:"event",event:{name:t.name,description:t.description,mode:t.mode,signature:t.signature,parameters:t.parameters},referencedTypes:B([t.signature])}}const ge=[{key:"app-cast.overlay",kind:"keyed",scope:"root",summary:"A provider renders its latest snapshot in the preview, above video and below panel controls.",doc:"A provider renders its latest snapshot in the preview, above video and below panel controls.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[`/** Latest overlay data, target size in native window units and configured frames per second. */
export interface OverlayOwner {
  readonly data: AppCastOverlayData['data']
  readonly width: number
  readonly height: number
  readonly frameRate: number
}`],ownerPropsReferences:["AppCastOverlayData"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"open: any string the owner dispatches (no compile-time key set), already taken: cua-pointer",hookContext:"",slotInject:"",declaredBy:"an entry in 'shell.overlay' (app-cast), so it exists while that entry is mounted",occupants:["cua-animations Pointer key 'cua-pointer'"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('app-cast.overlay', () => ctx.slots.register(
      { name: 'app-cast.overlay', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/computer-use/app-cast/src/client/mount.ts:32"},{key:"connectors.custom",kind:"single",scope:"root",summary:"Detail renderer for custom MCP servers inside the Connectors section detail pane; this plugin registers the custom MCP server editor there once the manager's Remote exists.",doc:`Detail renderer for custom MCP servers inside the Connectors section detail pane; this plugin registers the
custom MCP server editor there once the manager's Remote exists.`,registerOptions:[],ownerProps:[`/** What \`ConnectorDetail\` passes: the active server view and selection clearing callback. */
export interface CustomServersOwnerProps {
  readonly view: CustomServersView
  readonly clearSelection: () => void
}`],ownerPropsReferences:["CustomServersView"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'plugins.section.detail' (client-ui-connectors), so it exists while that entry is mounted",occupants:["client-ui-connectors CustomServersSection"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('connectors.custom', () => ctx.slots.register(
      { name: 'connectors.custom' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/experimental/client-ui-connectors/src/client/index.ts:24"},{key:"contextMenu.content",kind:"keyed",scope:"root",summary:"Optional React rows for existing extension positions; data contributions need no renderer.",doc:"Optional React rows for existing extension positions; data contributions need no renderer.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[`/** Captured target; changing selection never changes an open menu's target. */
export type ContextMenuTarget = {
  [K in keyof ContextMenuTargetMap]: { readonly kind: K; readonly value: ContextMenuTargetMap[K] }
}[keyof ContextMenuTargetMap]`],ownerPropsReferences:["ContextMenuTargetMap"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"open: any string the owner dispatches (no compile-time key set), already taken: session, tab",hookContext:"",slotInject:"",declaredBy:"an entry in 'shell.overlay' (client-ui-context-menu), so it exists while that entry is mounted",occupants:["client-ui-sidebar-right TabMenuContent key 'tab'","client-ui-workspace SessionMenu key 'session'"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('contextMenu.content', () => ctx.slots.register(
      { name: 'contextMenu.content', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-context-menu/src/client/index.ts:43"},{key:"contextMenu.icon",kind:"keyed",scope:"root",summary:"Business-owned glyph or image selected by the action's icon key.",doc:"Business-owned glyph or image selected by the action's icon key.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[`/** Keyed icon renderer and optional image URL captured with the action. */
export interface ContextMenuIcon {
  readonly key: string
  readonly src?: string
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"open: any string the owner dispatches (no compile-time key set), already taken: open-in-app.application, reference.addToChat, sidebar.close",hookContext:"",slotInject:"",declaredBy:"an entry in 'shell.overlay' (client-ui-context-menu), so it exists while that entry is mounted",occupants:["client-ui-file-actions Icon","client-ui-open-in-app Icon","client-ui-open-in-app ContextMenuApplicationIcon key 'open-in-app.application'","client-ui-reference IconPlusOutlineRegular key 'reference.addToChat'","client-ui-sidebar-right IconCloseOutlineRegular key 'sidebar.close'","client-ui-workspace Icon","session-log-export Icon"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('contextMenu.icon', () => ctx.slots.register(
      { name: 'contextMenu.icon', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-context-menu/src/client/index.ts:41"},{key:"conversation.approval.detail",kind:"single",scope:"session",summary:"Optional detail for the Tool call correlated with an approval request.",doc:"Optional detail for the Tool call correlated with an approval request.",registerOptions:[],ownerProps:[`/** Stable identity handed to an optional approval-detail renderer. */
export interface ApprovalDetailOwnerProps {
  /** Tool call correlated with the request. */
  callId: ToolCallId
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"factory 'conversation.approval.card' (client-ui-approval), so it exists while that definition is registered",occupants:["client-ui-chat ApprovalCommand"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.approval.detail', () => ctx.slots.register(
      { name: 'conversation.approval.detail' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-approval/src/client/contract/slots.ts:47"},{key:"conversation.chat.aside",kind:"single",scope:"session",summary:"One Session-level occupant beside the transcript, such as a summary panel.",doc:`One Session-level occupant beside the transcript, such as a summary
panel. Every Chat View occurrence renders it in a zero-height layer at
the top of the Chat frame, which stays in place while the transcript
scrolls and inherits the shared scrollport's composer and viewport
heights. The layer passes pointer events through; the occupant
positions itself in it, enables its own pointer events, and keeps
within the end gutter to stay clear of the transcript column. The
layer publishes that gutter, the inline space between the transcript
column and the frame's end edge, as the \`--dsh-chat-aside-gutter\`
custom property; its percentage resolves in the inline sizes of an
element whose containing block is the layer.`,registerOptions:[],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.view' (client-ui-chat), so it exists while that entry is mounted",occupants:["client-ui-session-panel SessionPanel"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.chat.aside', () => ctx.slots.register(
      { name: 'conversation.chat.aside' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-chat/src/client/contract/slots.ts:456"},{key:"conversation.chat.assistant-actions",kind:"list",scope:"session",summary:"Ordered actions for one finalized assistant message.",doc:"Ordered actions for one finalized assistant message. Each entry receives\nthe durable message id; a fresh `id` adds an action and reusing one replaces\nthat entry. With no entries, the standard action row remains unchanged.\nA control carrying `data-action-ongoing` keeps a row that is otherwise\nshown only on hover or focus visible while its action runs.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Owner currency of finalized-assistant actions. */
export interface AssistantActionOwnerProps {
  messageId: MessageId
}`],ownerPropsReferences:["MessageId"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.chat.node' (client-ui-chat), so it exists while that entry is mounted",occupants:["client-ui-message-feedback MessageFeedbackActions id 'feedback'","client-ui-read-aloud ReadAloudAction id 'read-aloud'","client-ui-sidechat SidechatInsertAction id 'sidechat.insert'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.chat.assistant-actions', () => ctx.slots.register(
      { name: 'conversation.chat.assistant-actions', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-chat/src/client/contract/slots.ts:523"},{key:"conversation.chat.commandview",kind:"keyed",scope:"session",summary:"Command row keyed by the command name.",doc:`Command row keyed by the command name. The component receives the folded
command lifecycle and linked compaction when present. Reusing a key
replaces that command renderer; an unoccupied key uses the generic card.`,registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[`/** Command-row owner share. */
export interface CommandRowOwnerProps {
  node: CommandNode
  compaction?: CompactionSummaryNode
}`],ownerPropsReferences:["CommandNode","CompactionSummaryNode"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"open: any string the owner dispatches (no compile-time key set), already taken: team",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.chat.node' (client-ui-chat), so it exists while that entry is mounted",occupants:["client-ui-agent-team TeamCommandRow key 'team'"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.chat.commandview', () => ctx.slots.register(
      { name: 'conversation.chat.commandview', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-chat/src/client/contract/slots.ts:503"},{key:"conversation.chat.flow",kind:"single",scope:"session",summary:"Ordered Chat rows and local echoes with viewport-bound visibility hooks.",doc:"Ordered Chat rows and local echoes with viewport-bound visibility hooks.",registerOptions:[],ownerProps:[`/** Ordered rows and reconciled local echoes rendered inside one Chat viewport. */
export interface ChatFlowOwnerProps extends Pick<ChatNodeOwnerProps,
  'cwd' | 'openFile' | 'inspectCall' | 'inspectRequest' | 'forkAt' | 'loadImage'> {
  readonly entries: readonly RenderEntry[]
  readonly pendingInputs: readonly (PendingSubmission | InboxState['next-step'][number])[]
  readonly lastInputTurn: number | undefined
  readonly deferCollapse: boolean
}`],ownerPropsReferences:["ChatNodeOwnerProps","PendingSubmission","RenderEntry"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"ChatFlowHookContext",slotInject:"ChatFlowInjected",declaredBy:"an entry in 'conversation.view' (client-ui-chat), so it exists while that entry is mounted",occupants:["client-ui-chat ChatFlow"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.chat.flow', () => ctx.slots.register(
      { name: 'conversation.chat.flow' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-chat/src/client/contract/slots.ts:459"},{key:"conversation.chat.markdown.fence",kind:"hoc",scope:"session",summary:"Language-keyed layers around one Markdown fence in the Chat flow; the content is the plain code block.",doc:"Language-keyed layers around one Markdown fence in the Chat flow; the content is the plain code block.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your layer key. A fresh id adds a layer; reusing a shipped id replaces that layer. Your component may omit `children`, which replaces everything inside the layer."},{name:"key",requirement:"optional",type:"string",doc:"Dispatch key this layer serves; omitted, it serves every dispatch. Within one id, an exact-key layer replaces the wildcard layer for that key."},{name:"order",requirement:"optional",type:"number",doc:"Nesting position, ascending (default 0); the lowest order is the outermost layer. Render the `children` prop at most once."}],ownerProps:[`/** One Markdown code fence whose language is final, as {@link MarkdownDelegate.renderCode} receives it. */
export interface MarkdownDelegateFenceInfo {
  /**
   * The info string's language word, cut at its first character outside
   * letters, digits, \`_\`, and \`-\`, then lowercased (\`c++\` yields \`c\`).
   */
  readonly lang: string
  /** The fence body without its closing newline. */
  readonly code: string
  /** The surrounding document is still streaming, so \`code\` may still change. */
  readonly streaming: boolean
  /** The info string after the language word, as the author wrote it; absent when the fence names only a language. */
  readonly meta?: string | undefined
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"open: any entryKey the owner dispatches; a layer without key serves every dispatch, already taken: diff, math, patch",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.view' (client-ui-chat), so it exists while that entry is mounted",occupants:["client-ui-action-cards HiddenCardBlock id '@deepseek-ai/dsh-client-ui-action-cards/block'","client-ui-chat MathFenceLayer id '@deepseek-ai/dsh-client-ui-chat/fence/math' key 'math'","client-ui-chat DiffFenceLayer id '@deepseek-ai/dsh-client-ui-chat/fence/diff' key 'diff'","client-ui-chat DiffFenceLayer id '@deepseek-ai/dsh-client-ui-chat/fence/diff' key 'patch'"],replaceRisk:"wraps-owner-content",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.chat.markdown.fence', () => ctx.slots.register(
      { name: 'conversation.chat.markdown.fence', id: 'my-layer', order: 100 },
      ({ children }) => React.createElement('div', null, children),
    ))
  },
}`,source:"packages/client/ui-chat/src/client/contract/slots.ts:442"},{key:"conversation.chat.message.images",kind:"single",scope:"session",summary:"Renderer for one consecutive group of durable message images.",doc:`Renderer for one consecutive group of durable message images. The owner
supplies image references, an authorized loader, and alignment. A
registration replaces the shipped gallery; without one, images are omitted.`,registerOptions:[],ownerProps:[`/** Message image group handed to the optional attachment presentation plugin. */
export interface MessageImagesOwnerProps {
  /** Durable references or submission-echo previews in source order. */
  images: readonly MessageImageSource[]
  /** Gateway-authorized image URL loader for the durable arm. */
  loadImage: MessageImageLoader
  /** Horizontal placement inside the owning record. */
  align: 'start' | 'end'
  /** Force every image into the compact message-attachment tile size. */
  compact?: boolean
  /** Fixed, uncropped thumbnail for an attachment list row. */
  thumbnail?: boolean
}`],ownerPropsReferences:["MessageImageLoader","MessageImageSource"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.chat.node' (client-ui-chat), so it exists while that entry is mounted",occupants:["client-ui-attachment MessageImages"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.chat.message.images', () => ctx.slots.register(
      { name: 'conversation.chat.message.images' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-chat/src/client/contract/slots.ts:495"},{key:"conversation.chat.node",kind:"keyed",scope:"session",summary:"Final Chat node renderer, keyed by `ChatNodeKind`.",doc:"Final Chat node renderer, keyed by `ChatNodeKind`. The component receives\nthe typed node, shared Chat actions, and Turn-data hook. Reusing a key\nreplaces that node renderer; a kind with no occupant renders no row.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[`/** Stable owner currency delivered to a keyed Chat renderer. */
export interface ChatNodeOwnerProps {
  /** Renderer-owned Node portion selected by the grouping Definition. */
  groupPart?: string
  cwd?: string | undefined
  openFile: (path: string, options?: OpenFileOptions) => void
  inspectCall: ((callId: ToolCallId) => void) | undefined
  /** Open one model request's inspector record; absent without an inspection target. */
  inspectRequest: ((turn: number, step: number) => void) | undefined
  forkAt: (seq: number) => void
  /** Session-authorized image loader supplied by the Chat view. */
  loadImage: MessageImageLoader
  /** Turn-process state when this Node belongs to a projected Turn. */
  turnProcess?: TurnProcessOwnerProps | undefined
  /**
   * Whether this Node's Turn shows its step runs behind group headers.
   * Process-level rows beside them match the header type size when true and the step-row size otherwise.
   * The Chat Node seat supplies it; other owners of this type omit it.
   */
  stepRunsGrouped?: boolean | undefined
}`],ownerPropsReferences:["MessageImageLoader","OpenFileOptions","TurnProcessOwnerProps"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"fixed by the owner's key table { [Kind in ChatNodeKind]: { node: ChatNode<Kind> } }, already taken: assistant-step, command, command-input, compaction, context, inherited-history, manual-compaction, model-retry, question-reply, steering, system-prompt, tool-call, turn-error, turn-max-tokens, turn-process, turn-tail, turn-trigger, unknown, user",hookContext:"ChatNodeHookContext",slotInject:"ChatNodeInjected",declaredBy:"an entry in 'conversation.chat.flow' (client-ui-chat), so it exists while that entry is mounted",occupants:["client-ui-chat UserMessageNodeView key 'user'","client-ui-chat UserMessageNodeView key 'steering'","client-ui-chat ContextMessageNodeView key 'context'","client-ui-chat TurnTriggerNodeView key 'turn-trigger'","client-ui-chat SystemPromptNodeView key 'system-prompt'","client-ui-chat AssistantNodeView key 'assistant-step'","client-ui-chat CommandNodeView key 'command'","client-ui-chat ManualCompactionNodeView key 'manual-compaction'","client-ui-chat CompactionNodeView key 'compaction'","client-ui-chat InheritedHistoryNodeView key 'inherited-history'","client-ui-chat RetryNodeView key 'model-retry'","client-ui-chat TurnErrorNodeView key 'turn-error'","client-ui-chat TurnMaxTokensNodeView key 'turn-max-tokens'","client-ui-chat TurnProcessNodeView key 'turn-process'","client-ui-chat TurnTailNodeView key 'turn-tail'","client-ui-chat UnknownNodeView key 'unknown'","client-ui-goal GoalCommandInputView key 'command-input'","client-ui-tool ToolCallTree key 'tool-call'","client-ui-user-questions QuestionReplyView key 'question-reply'"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.chat.node', () => ctx.slots.register(
      { name: 'conversation.chat.node', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-chat/src/client/contract/slots.ts:471"},{key:"conversation.chat.reasoning.body",kind:"single",scope:"session",summary:"Expanded reasoning body with raw and display-ready text.",doc:`Expanded reasoning body with raw and display-ready text. The official entry
has priority 100 and calls the reasoning Content Factory; smaller priority
values replace it. Contributions must preserve access to untranslated display text.`,registerOptions:[],ownerProps:[`/** Original and display-ready reasoning offered to the expanded Body Slot. */
export interface ReasoningBodyOwnerProps {
  /** Complete or streaming model output. */
  readonly rawText: string
  /** Reasoning text prepared for display. */
  readonly text: string
  /** Whether the reasoning tail is still streaming. */
  readonly running: boolean
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.chat.node' (client-ui-chat), so it exists while that entry is mounted",occupants:["client-ui-chat DefaultReasoningBody","experimental-client-ui-cot-translation TranslationBody"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.chat.reasoning.body', () => ctx.slots.register(
      { name: 'conversation.chat.reasoning.body' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-chat/src/client/contract/slots.ts:509"},{key:"conversation.chat.selection-actions",kind:"list",scope:"session",summary:"Secondary actions rendered after Quote text inside the floating selection pill.",doc:"Secondary actions rendered after Quote text inside the floating selection pill.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Area-local text-selection callbacks passed to \`conversation.chat.selection-actions\` entries. */
export interface SelectionActionOwnerProps {
  /** Extract the current valid selection text, or null when the DOM selection moved or cleared. */
  readonly readText: () => string | null
  /** Clear the active browser selection after an action consumes it. */
  readonly clearSelection: () => void
  /** Dismiss the floating text-interaction surface. */
  readonly dismiss: () => void
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.chat.text-interaction' (message-quotes), so it exists while that entry is mounted",occupants:["client-ui-sidechat SidechatSelectionAction id 'sidechat.selection'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.chat.selection-actions', () => ctx.slots.register(
      { name: 'conversation.chat.selection-actions', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/session/message-quotes/src/client/QuoteSelection.tsx:19"},{key:"conversation.chat.text-interaction",kind:"keyed",scope:"session",summary:"Area-local text gestures and surfaces; each consumer registers its own synchronous admission.",doc:"Area-local text gestures and surfaces; each consumer registers its own synchronous admission.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[`/** Area-local actions provided to the currently selected plugin component. */
export interface TextInteractionSurface {
  readonly trigger: TextInteractionTrigger
  readonly dismiss: () => void
  readonly readText: () => string | null
  readonly clearSelection: () => void
}`],ownerPropsReferences:["TextInteractionTrigger"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"open: any string the owner dispatches (no compile-time key set), already taken: quote",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.view' (client-ui-chat), so it exists while that entry is mounted",occupants:["message-quotes QuoteSelectionAction key 'quote'"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.chat.text-interaction', () => ctx.slots.register(
      { name: 'conversation.chat.text-interaction', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-chat/src/client/contract/slots.ts:440"},{key:"conversation.chat.turnTail",kind:"list",scope:"session",summary:"Ordered feature contributions before a completed Turn's action row.",doc:"Ordered feature contributions before a completed Turn's action row. Each\nentry receives the Turn, closing sequence, and file opener. A fresh `id`\nadds an entry; entries without content return null.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Owner currency of the completed-Turn extension chain. */
export interface TurnTailOwnerProps {
  turn: TurnLocation
  seq: number
  openFile: (path: string) => void
}`],ownerPropsReferences:["TurnLocation"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.chat.node' (client-ui-chat), so it exists while that entry is mounted",occupants:["client-ui-action-cards ActionCardTail id '@deepseek-ai/dsh-client-ui-action-cards'","client-ui-deliverables DeliverablesTail id '@deepseek-ai/dsh-client-ui-deliverables'","client-ui-plan PlanCards","client-ui-schedule ScheduleTurnCard id 'schedule-created'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.chat.turnTail', () => ctx.slots.register(
      { name: 'conversation.chat.turnTail', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-chat/src/client/contract/slots.ts:515"},{key:"conversation.chat.user-actions",kind:"list",scope:"session",summary:"Ordered actions for one durable user message.",doc:"Ordered actions for one durable user message. Each entry receives the\nmessage id; a fresh `id` adds an action and reusing one replaces that\nentry. With no entries, the standard action row remains unchanged.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Owner currency of durable user-message actions. */
export interface UserActionOwnerProps {
  /** Durable identity of the message; a synthetic projection without one offers no actions. */
  messageId: MessageId
}`],ownerPropsReferences:["MessageId"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.chat.node' (client-ui-chat), so it exists while that entry is mounted",occupants:[],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.chat.user-actions', () => ctx.slots.register(
      { name: 'conversation.chat.user-actions', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-chat/src/client/contract/slots.ts:529"},{key:"conversation.chat.user.before",kind:"chain",scope:"session",summary:"Message-source decoration owned and rendered by the user Node entry.",doc:`Message-source decoration owned and rendered by the user Node entry.
Selectors elect one component from the durable source and row kind.
No match renders no visible content; steering and pending rows do not
render this slot.`,registerOptions:[{name:"select",requirement:"required",type:"(owner) => unknown | null",doc:"Pure routing selector. Entries are tried in ascending order; the first non-null result wins and arrives as the component's `matched` prop. All-null falls through to the owner's fallback."}],ownerProps:[`/**
 * Owner currency of the message-source decoration above one user message bubble.
 *
 * Entry selectors receive the durable message \`source\` and row kind. A
 * non-null selection elects the component and reaches it as \`matched\`.
 * Entries own their markup and copy; Chat does not interpret the source.
 */
export interface UserBeforeOwnerProps {
  /** Durable message source; Chat does not interpret it. */
  readonly source: unknown
  /** Chat row kind that owns the decoration site. */
  readonly kind: 'user' | 'steering'
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.chat.node' (client-ui-chat), so it exists while that entry is mounted",occupants:["experimental-liveshare SharedSessionOrigin"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.chat.user.before', () => ctx.slots.register(
      { name: 'conversation.chat.user.before', select: owner => null },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-chat/src/client/contract/slots.ts:485"},{key:"conversation.chat.user.images",kind:"single",scope:"session",summary:"User-message images, including pending and local-echo previews, independently replaceable from output images.",doc:"User-message images, including pending and local-echo previews, independently replaceable from output images.",registerOptions:[],ownerProps:[`/** Message image group handed to the optional attachment presentation plugin. */
export interface MessageImagesOwnerProps {
  /** Durable references or submission-echo previews in source order. */
  images: readonly MessageImageSource[]
  /** Gateway-authorized image URL loader for the durable arm. */
  loadImage: MessageImageLoader
  /** Horizontal placement inside the owning record. */
  align: 'start' | 'end'
  /** Force every image into the compact message-attachment tile size. */
  compact?: boolean
  /** Fixed, uncropped thumbnail for an attachment list row. */
  thumbnail?: boolean
}`],ownerPropsReferences:["MessageImageLoader","MessageImageSource"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"factory 'conversation.chat.user.content' (client-ui-chat), so it exists while that definition is registered",occupants:["client-ui-attachment MessageImages"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.chat.user.images', () => ctx.slots.register(
      { name: 'conversation.chat.user.images' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-chat/src/client/contract/slots.ts:497"},{key:"conversation.composer",kind:"chain",scope:"session",summary:"Selector-routed replacements for the current Session's resident composer; fixed overlays must portal to the document body because the docked composer contains them.",doc:`Selector-routed replacements for the current Session's resident composer; fixed overlays must
portal to the document body because the docked composer contains them.`,registerOptions:[{name:"select",requirement:"required",type:"(owner) => unknown | null",doc:"Pure routing selector. Entries are tried in ascending order; the first non-null result wins and arrives as the component's `matched` prop. All-null falls through to the owner's fallback."}],ownerProps:[`/** Owner values used to elect a composer takeover. */
export interface ComposerChainProps {
  /** Current Session identity used by temporary business-owned entries. */
  sessionId: SessionId | undefined
  /** Current Session lifecycle state, absent without a selected Session. */
  session: SessionSnapshot | undefined
  /** Effective business-owned interaction awaiting the user in this Session. */
  pendingInteraction: SessionPendingInteraction | undefined
}`],ownerPropsReferences:["SessionId","SessionPendingInteraction","SessionSnapshot"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"factory 'conversation.content' (client-ui-conversation), so it exists while that definition is registered",occupants:["client-ui-approval ApprovalPanel","client-ui-subagent SubagentReadOnlyComposer","client-ui-user-questions QuestionComposer","cua ApplicationApproval","cua FirstUseNotice"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.composer', () => ctx.slots.register(
      { name: 'conversation.composer', select: owner => null },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:294"},{key:"conversation.composer.bar",kind:"single",scope:"session-maybe",summary:"Resident composer body, including the no-Session inert state; fixed overlays must portal to the document body because the docked composer contains them.",doc:`Resident composer body, including the no-Session inert state; fixed overlays must portal to
the document body because the docked composer contains them.`,registerOptions:[],ownerProps:[`/** Owner share of the resident composer bar. */
export interface ComposerBarOwnerProps {
  /** Hero uses centered placement; composer uses the active bottom placement. */
  variant: 'hero' | 'composer'
  /** Conversation content occurrence rendering this composer; an unaddressed document paste reaches the main one. */
  occurrence: ConversationContentInputProps['variant']
  /** A feature-owned reason that makes message input inert while leaving model selection live. */
  blocked?: { readonly reason: string }
  /** Lock all message actions while preserving the resident composer surface. */
  disabled?: boolean
  /** Whether the shared Workspace picker is expanded. */
  workspacePickerOpen?: boolean
  /** Open the Workspace picker from the inert composer surface. */
  onRequestWorkspace?: () => void
  placeholder?: string
  /** Optional content rendered above the composer surface. */
  accessory?: ReactNode
}`],ownerPropsReferences:["ConversationContentInputProps"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useConversation: MaybeSnapshotSelectorHook<ConversationSnapshot>","useInput: MaybeSnapshotSelectorHook<InputState>","inputActions: InputActions | undefined","useSession: MaybeSnapshotSelectorHook<SessionSnapshot>","sessionId: SessionId | undefined","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean | undefined"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"factory 'conversation.content' (client-ui-conversation), so it exists while that definition is registered",occupants:["client-ui-conversation InputBar"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.composer.bar', () => ctx.slots.register(
      { name: 'conversation.composer.bar' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:385"},{key:"conversation.composer.dock",kind:"list",scope:"session",summary:"Ambient entries below the composer card; fixed overlays must portal to the document body because the docked composer contains them.",doc:`Ambient entries below the composer card; fixed overlays must portal to the document body
because the docked composer contains them.`,registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.composer.bar' (client-ui-conversation), so it exists while that entry is mounted",occupants:["client-ui-chat ActivityPill id 'activity'","client-ui-chat UsagePill id 'usage'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register(
      { name: 'conversation.composer.dock', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:364"},{key:"conversation.header",kind:"single",scope:"session-maybe",summary:"Resident navigation container, including when no Session is selected.",doc:"Resident navigation container, including when no Session is selected.",registerOptions:[],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useConversation: MaybeSnapshotSelectorHook<ConversationSnapshot>","useInput: MaybeSnapshotSelectorHook<InputState>","inputActions: InputActions | undefined","useSession: MaybeSnapshotSelectorHook<SessionSnapshot>","sessionId: SessionId | undefined","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean | undefined"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'main.conversation' (client-ui-conversation), so it exists while that entry is mounted",occupants:["client-ui-conversation ConversationHeader"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.header', () => ctx.slots.register(
      { name: 'conversation.header' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:237"},{key:"conversation.header.leading",kind:"single",scope:"root",summary:"Global navigation before the Session title, available without a Session.",doc:"Global navigation before the Session title, available without a Session.",registerOptions:[],ownerProps:[`/** The leading seat exposes global navigation independently of a Session. */
export interface ConversationHeaderLeadingOwnerProps {
  /** Marker field: the occupant receives no owner-specific values. */
  children?: never
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.header' (client-ui-conversation), so it exists while that entry is mounted",occupants:[],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.header.leading', () => ctx.slots.register(
      { name: 'conversation.header.leading' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:266"},{key:"conversation.hero.agentPreset",kind:"single",scope:"session-maybe",summary:"Agent-preset control staged for a New Session.",doc:"Agent-preset control staged for a New Session.",registerOptions:[],ownerProps:[`/** Owner share of the Hero agent-preset control. */
export interface HeroAgentPresetOwnerProps {
  /** Marker field: the occupant owns its roster and staged selection. */
  children?: never
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useConversation: MaybeSnapshotSelectorHook<ConversationSnapshot>","useInput: MaybeSnapshotSelectorHook<InputState>","inputActions: InputActions | undefined","useSession: MaybeSnapshotSelectorHook<SessionSnapshot>","sessionId: SessionId | undefined","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean | undefined"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"factory 'conversation.content' (client-ui-conversation), so it exists while that definition is registered",occupants:["client-ui-agent-preset AgentPresetSeat"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.hero.agentPreset', () => ctx.slots.register(
      { name: 'conversation.hero.agentPreset' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:308"},{key:"conversation.hero.brand.mark",kind:"single",scope:"root",summary:"Brand mark shown before the blank-session headline.",doc:"Brand mark shown before the blank-session headline.",registerOptions:[],ownerProps:[`/** Brand-mark presentation selected by the blank home. */
export interface HeroBrandMarkOwnerProps {
  /** Requested square edge in pixels. */
  size: number
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"factory 'conversation.content' (client-ui-conversation), so it exists while that definition is registered",occupants:[],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.hero.brand.mark', () => ctx.slots.register(
      { name: 'conversation.hero.brand.mark' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:300"},{key:"conversation.hero.frame",kind:"hoc",scope:"root",summary:"Layers wrapping the Conversation scroll body; `hero` reports a blank, standalone home.",doc:"Layers wrapping the Conversation scroll body; `hero` reports a blank, standalone home.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your layer key. A fresh id adds a layer; reusing a shipped id replaces that layer. Your component may omit `children`, which replaces everything inside the layer."},{name:"key",requirement:"optional",type:"string",doc:"Dispatch key this layer serves; omitted, it serves every dispatch. Within one id, an exact-key layer replaces the wildcard layer for that key."},{name:"order",requirement:"optional",type:"number",doc:"Nesting position, ascending (default 0); the lowest order is the outermost layer. Render the `children` prop at most once."}],ownerProps:[`/** Conversation state exposed to scroll-body frame layers. */
export interface HeroFrameOwnerProps {
  /** Whether the body shows the blank home of a standalone, non-embedded Conversation. */
  hero: boolean
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"factory 'conversation.content' (client-ui-conversation), so it exists while that definition is registered",occupants:["client-ui-brand-official PixelWhale id 'pixel-whale'"],replaceRisk:"wraps-owner-content",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.hero.frame', () => ctx.slots.register(
      { name: 'conversation.hero.frame', id: 'my-layer', order: 100 },
      ({ children }) => React.createElement('div', null, children),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:298"},{key:"conversation.hero.headline",kind:"hoc",scope:"root",summary:"Layers wrapping the default headline text of the standalone blank home; a layer that omits `children` replaces that text, and the preview badge still follows it.",doc:"Layers wrapping the default headline text of the standalone blank home; a layer that omits `children`\nreplaces that text, and the preview badge still follows it. An owner `headline` and embedded occurrences\nrender outside this slot.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your layer key. A fresh id adds a layer; reusing a shipped id replaces that layer. Your component may omit `children`, which replaces everything inside the layer."},{name:"key",requirement:"optional",type:"string",doc:"Dispatch key this layer serves; omitted, it serves every dispatch. Within one id, an exact-key layer replaces the wildcard layer for that key."},{name:"order",requirement:"optional",type:"number",doc:"Nesting position, ascending (default 0); the lowest order is the outermost layer. Render the `children` prop at most once."}],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"factory 'conversation.content' (client-ui-conversation), so it exists while that definition is registered",occupants:["client-ui-settings-account HeroGreeting id 'account-greeting'"],replaceRisk:"wraps-owner-content",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.hero.headline', () => ctx.slots.register(
      { name: 'conversation.hero.headline', id: 'my-layer', order: 100 },
      ({ children }) => React.createElement('div', null, children),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:306"},{key:"conversation.hero.options",kind:"list",scope:"session",summary:"Compact options right-aligned in the New Session row after the workspace and preset controls; rendered only with a Session.",doc:"Compact options right-aligned in the New Session row after the workspace and preset controls; rendered only with a Session.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"factory 'conversation.content' (client-ui-conversation), so it exists while that definition is registered",occupants:["client-ui-worktree WorktreeToggle id 'worktree-ui.option'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.hero.options', () => ctx.slots.register(
      { name: 'conversation.hero.options', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:337"},{key:"conversation.hero.workspace",kind:"single",scope:"root",summary:"Workspace picker shown by the blank-session Hero.",doc:"Workspace picker shown by the blank-session Hero.",registerOptions:[],ownerProps:[`/** Owner share common to blank-session Workspace pickers. */
export interface EmptyWorkspaceOwnerProps {
  open: boolean
  anchorRef?: RefObject<HTMLElement | null>
  /** Currently selected Workspace, when available. */
  selectedId?: WorkspaceId | undefined
  onPick: (workspaceId: WorkspaceId) => void
  onClose: () => void
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"factory 'conversation.content' (client-ui-conversation), so it exists while that definition is registered",occupants:["client-ui-workspace WorkspacePicker"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.hero.workspace', () => ctx.slots.register(
      { name: 'conversation.hero.workspace' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:296"},{key:"conversation.hero.workspace.directoryFlow",kind:"single",scope:"root",summary:"Directory-flow hole under the conversation empty-state picker (declared by the WorkspacePicker entry).",doc:"Directory-flow hole under the conversation empty-state picker (declared by the WorkspacePicker entry).",registerOptions:[],ownerProps:[`/**
 * Owner share of the directory-flow holes: the complete conversation between
 * the trigger surface and the picking interaction. The occupant reads \`open\`
 * to run/render its interaction and reports exactly one outcome per open.
 */
export interface DirectoryFlowOwnerProps {
  /** True while a picking interaction is requested; flipping back to false withdraws the request. */
  open: boolean
  /** True while the owner adopts a picked path (\`createWorkspace\` in flight); occupants disable their commit affordances. */
  busy: boolean
  /** The operator picked a directory (absolute host path); the owner adopts it. */
  onPicked: (path: string) => void
  /** The operator dismissed the interaction; the owner just closes the flow. */
  onCancel: () => void
  /** The interaction itself failed (chooser missing, listing denied); the owner shows its error surface. */
  onError: (message: string) => void
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.hero.workspace' (client-ui-workspace), so it exists while that entry is mounted",occupants:["host-directory-picker-auto DirectoryFlowOutlet"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.hero.workspace.directoryFlow', () => ctx.slots.register(
      { name: 'conversation.hero.workspace.directoryFlow' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-workspace/src/client/contract/slots.ts:135"},{key:"conversation.hero.workspace.mark",kind:"list",scope:"session",summary:"Marks inside the New Session workspace control, before its folder icon: what a plugin adds to the workspace's name for this Session, such as the machine its tool calls run on.",doc:`Marks inside the New Session workspace control, before its folder icon: what a plugin adds to the workspace's
name for this Session, such as the machine its tool calls run on. Rendered only for a Session whose workspace
the control names, and only while a mark is registered. The root element of a mark is a flex item of the
control: it gives way before the workspace title (a large \`flex-shrink\` and its own \`min-width\`), and it holds
phrasing content without a control of its own, because the control is one button. The text of the marks comes
first in the control's accessible name. A control that shows a mark gives way before the row's other controls
and may exceed the 360px a control without one is limited to; a control that shows none is laid out as it is
without this list. A mark is not a second control: it holds no focusable or clickable element, and a pointer
over it, a press on it, and the keyboard's focus belong to the control.`,registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"factory 'conversation.content' (client-ui-conversation), so it exists while that definition is registered",occupants:["client-ui-exec-host ExecHostMark"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    const label = 'Build machine' // Localize in the contributing package.
    ctx.slots.inject('conversation.hero.workspace.mark', () => ctx.slots.register(
      { name: 'conversation.hero.workspace.mark', id: 'runs-on', order: 100 },
      () => React.createElement(
        'span',
        { style: { flex: '0 1000 auto', minWidth: 0, marginRight: 6, overflow: 'hidden', textOverflow: 'ellipsis' } },
        label,
      ),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:335"},{key:"conversation.input.activity",kind:"single",scope:"session",summary:"Compact action after the model selector; it can expand across the toolbar while retaining the editor and submit action, and fixed overlays must portal to the document body because the docked composer contains them.",doc:`Compact action after the model selector; it can expand across the toolbar while retaining the
editor and submit action, and fixed overlays must portal to the document body because the
docked composer contains them.`,registerOptions:[],ownerProps:[`/** A toolbar activity hides ordinary accessory controls while expanded; its occupant must release expansion on unmount. */
export interface InputActivityOwnerProps extends InputControlOwnerProps {
  /** @param active - whether the occupant needs the toolbar width before the submit action. */
  onActiveChange: (active: boolean) => void
}`],ownerPropsReferences:["InputControlOwnerProps"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.composer.bar' (client-ui-conversation), so it exists while that entry is mounted",occupants:["experimental-client-ui-voice-input VoiceInput"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.input.activity', () => ctx.slots.register(
      { name: 'conversation.input.activity' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:380"},{key:"conversation.input.attachments",kind:"single",scope:"session-maybe",summary:"Optional draft-attachment rail and drop target; fixed overlays must portal to the document body because the docked composer contains them.",doc:`Optional draft-attachment rail and drop target; fixed overlays must portal to the document
body because the docked composer contains them.`,registerOptions:[],ownerProps:[`/** Input state handed to the optional attachment presentation plugin. */
export interface ComposerAttachmentsOwnerProps {
  /** Browser-owned draft attachments in input order. */
  attachments: readonly ComposerAttachment[]
  /** Whether a document-level file drop may add attachments now. */
  canAcceptDrop: boolean
  /**
   * Add one dropped batch through the composer's validation path.
   * @param files - dropped, pasted, or picked browser files in source order.
   * @param directories - members of \`files\` the drop source identified as directories.
   */
  onAddFiles: (files: readonly File[], directories?: ReadonlySet<File>) => void
  /** Remove one draft attachment through the Conversation service. */
  onRemoveAttachment: (id: DraftAttachmentId) => void
  /** Current per-draft upload states for file-kind attachments. */
  uploads: DraftFileUploads
  /** Restart one failed file upload. */
  onRetryFile: (id: DraftAttachmentId) => void
  /**
   * Explain one upload the Host refused; such a draft cannot be retried and
   * stays until it is removed.
   * @param reason - the refusal \`reason\` the failed upload carries.
   * @returns localized text naming the limit or the way out.
  /* …truncated — full shape in source */`],ownerPropsReferences:["ComposerAttachment","DraftAttachmentId","DraftFileUploads"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useConversation: MaybeSnapshotSelectorHook<ConversationSnapshot>","useInput: MaybeSnapshotSelectorHook<InputState>","inputActions: InputActions | undefined","useSession: MaybeSnapshotSelectorHook<SessionSnapshot>","sessionId: SessionId | undefined","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean | undefined"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.composer.bar' (client-ui-conversation), so it exists while that entry is mounted",occupants:["client-ui-attachment ComposerAttachments"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.input.attachments', () => ctx.slots.register(
      { name: 'conversation.input.attachments' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:400"},{key:"conversation.input.dock",kind:"list",scope:"session",summary:"Full-width entries above the composer card; fixed overlays must portal to the document body because the docked composer contains them.",doc:`Full-width entries above the composer card; fixed overlays must portal to the document body
because the docked composer contains them.`,registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Point-in-time owner values for composer extension entries. */
export interface InputZone {
  readonly session: SessionSnapshot
  readonly input: InputState
}`],ownerPropsReferences:["InputState","SessionSnapshot"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"factory 'conversation.content' (client-ui-conversation), so it exists while that definition is registered",occupants:["client-ui-conversation QueueDock id 'queue'","client-ui-conversation TodoDock id 'todo'","client-ui-goal GoalDock id 'goal'","experimental-client-ui-claude-code-mods Band id 'claude-code-mods'","client-ui-worktree WorktreeProgress id 'worktree-ui.progress'","timeline TaskDock id 'timeline'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.input.dock', () => ctx.slots.register(
      { name: 'conversation.input.dock', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:342"},{key:"conversation.input.left",kind:"list",scope:"session",summary:"Compact controls at the left of the composer tool row; fixed overlays must portal to the document body because the docked composer contains them.",doc:`Compact controls at the left of the composer tool row; fixed overlays must portal to the
document body because the docked composer contains them.`,registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.composer.bar' (client-ui-conversation), so it exists while that entry is mounted",occupants:["client-ui-agent-preset AgentPresetComposerSeat id 'agent-preset'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.input.left', () => ctx.slots.register(
      { name: 'conversation.input.left', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:369"},{key:"conversation.input.model",kind:"single",scope:"session",summary:"Model selector inside the composer tool row.",doc:`Model selector inside the composer tool row. When expanded controls cannot
share a line, the row sets --dsh-composer-model-text-display to none and
--dsh-composer-model-icon-display to block for an occupant's compact display.
Fixed overlays must portal to the document body because the docked composer contains them.`,registerOptions:[],ownerProps:[`/** Owner share of the named plan, permission, and model controls. */
export interface InputControlOwnerProps {
  /** Whether the composer currently refuses interaction. */
  locked: boolean
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.composer.bar' (client-ui-conversation), so it exists while that entry is mounted",occupants:["client-ui-model-selection ModelSelect","experimental-liveshare ViewerModelSeat"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.input.model', () => ctx.slots.register(
      { name: 'conversation.input.model' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:421"},{key:"conversation.input.model.label",kind:"single",scope:"session",summary:"Non-interactive inline model label; selection controls remain owner-managed.",doc:`Non-interactive inline model label; selection controls remain owner-managed.
Without a contribution, the badge precedes the catalog name in the trigger
and follows it in menus.`,registerOptions:[],ownerProps:[`/** Catalog data for a model name inside the composer's existing controls. */
export interface ModelLabelOwner {
  /** Provider identity and localized display name; contains no connection configuration. */
  provider: Pick<ModelProviderGroup, 'id' | 'name'>
  /** The exact provider's model catalog entry. */
  model: ModelCatalogModel
  /** Trigger caption, root-menu current value, or selectable model row. */
  placement: 'trigger' | 'menu' | 'option'
  /** Whether this provider/model pair is the current selection. */
  selected: boolean
}`],ownerPropsReferences:["ModelCatalogModel","ModelProviderGroup"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.input.model' (client-ui-model-selection), so it exists while that entry is mounted",occupants:[],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.input.model.label', () => ctx.slots.register(
      { name: 'conversation.input.model.label' },
      ({ provider, model }) => React.createElement('span', { title: provider.name }, model.name),
    ))
  },
}`,source:"packages/client/ui-model-selection/src/client/slots.ts:90"},{key:"conversation.input.model.options",kind:"list",scope:"session",summary:"Session options appended after model and reasoning controls in the root menu.",doc:"Session options appended after model and reasoning controls in the root menu.\nRender each interactive entry as a `button` with role `menuitem`, `menuitemradio`, or `switch`:\nArrow keys and Tab reach only those rows.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Selection state and feedback shared by menu option entries and detail panes. */
export interface ModelMenuControls {
  /** Whether the composer refuses changes, including while a model selection is saving. */
  locked: boolean
  /** Close the menu and focus its trigger synchronously before opening another overlay. */
  dismiss: () => void
  /** Report a failed selection through the menu owner's persistent toast. */
  reportFailure: (message: string) => void
}`,`/** Root-menu controls for opening plugin-owned settings panes. */
export type ModelMenuOptions = ModelMenuControls & {
  /**
   * Open pane.key in conversation.input.model.pane with pane.title as its localized accessible name.
   * The root button's data-model-menu-pane must match pane.key for focus return.
   */
  openPane: (pane: ModelMenuPaneRef) => void
}`],ownerPropsReferences:["ModelMenuPaneRef"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.input.model' (client-ui-model-selection), so it exists while that entry is mounted",occupants:["client-ui-agent-team TeamModeToggle id 'agent-team'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.input.model.options', () => ctx.slots.register(
      { name: 'conversation.input.model.options', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-model-selection/src/client/slots.ts:60"},{key:"conversation.input.model.pane",kind:"keyed",scope:"session",summary:"Plugin-owned content displayed as a model-menu detail pane.",doc:"Plugin-owned content displayed as a model-menu detail pane.\nThe pane places its own initial focus, for example with `autoFocus`; without one,\nfocus stays on the menu surface, where Escape and Shift+Tab still return to the root menu.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[`/** Selection state and feedback shared by menu option entries and detail panes. */
export interface ModelMenuControls {
  /** Whether the composer refuses changes, including while a model selection is saving. */
  locked: boolean
  /** Close the menu and focus its trigger synchronously before opening another overlay. */
  dismiss: () => void
  /** Report a failed selection through the menu owner's persistent toast. */
  reportFailure: (message: string) => void
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"open: any string the owner dispatches (no compile-time key set), already taken: agent-team",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.input.model' (client-ui-model-selection), so it exists while that entry is mounted",occupants:["client-ui-agent-team TeamModePane key 'agent-team'"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.input.model.pane', () => ctx.slots.register(
      { name: 'conversation.input.model.pane', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-model-selection/src/client/slots.ts:70"},{key:"conversation.input.model.teamIcon",kind:"single",scope:"session",summary:"Inline Team indicator shown before the trigger's effort caption, and as the compact trigger icon when the composer collapses the text.",doc:`Inline Team indicator shown before the trigger's effort caption, and as
the compact trigger icon when the composer collapses the text. The
model seat decides visibility and color; contributions render only the
icon. Without a contribution the expanded trigger omits the icon and
the compact trigger shows the Models icon.`,registerOptions:[],ownerProps:[`/** Square size the model seat reserves for the Team icon. */
export interface ModelTeamIconOwner {
  /** Icon edge length in CSS pixels. */
  size: number
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.input.model' (client-ui-model-selection), so it exists while that entry is mounted",occupants:["client-ui-agent-team TeamModelIcon"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.input.model.teamIcon', () => ctx.slots.register(
      { name: 'conversation.input.model.teamIcon' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-model-selection/src/client/slots.ts:103"},{key:"conversation.input.overlay",kind:"list",scope:"session",summary:"Floating entries rendered inside the resident composer card; fixed overlays must portal to the document body because the docked composer contains them.",doc:`Floating entries rendered inside the resident composer card; fixed overlays must portal to
the document body because the docked composer contains them.`,registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.composer.bar' (client-ui-conversation), so it exists while that entry is mounted",occupants:["client-ui-commands PopupSelectView id 'command-popup'","client-ui-input-trigger MenuView id 'slash-menu'","client-ui-message-feedback FeedbackDialog id 'feedback-dialog'","client-ui-reference ComposerDrop id 'reference.session-drop'","client-ui-read-aloud ReadAloudNotice id 'read-aloud-notice'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.input.overlay', () => ctx.slots.register(
      { name: 'conversation.input.overlay', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:347"},{key:"conversation.input.permission",kind:"single",scope:"session",summary:"Current-session permission control inside the composer tool row; fixed overlays must portal to the document body because the docked composer contains them.",doc:`Current-session permission control inside the composer tool row; fixed overlays must portal
to the document body because the docked composer contains them.`,registerOptions:[],ownerProps:[`/** Owner share of the named plan, permission, and model controls. */
export interface InputControlOwnerProps {
  /** Whether the composer currently refuses interaction. */
  locked: boolean
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.composer.bar' (client-ui-conversation), so it exists while that entry is mounted",occupants:["client-ui-permission-presets PermissionSelect","experimental-liveshare ViewerPermissionSeat"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.input.permission', () => ctx.slots.register(
      { name: 'conversation.input.permission' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:414"},{key:"conversation.input.placeholder",kind:"chain",scope:"session",summary:"Select by Session id to show noninteractive inline guidance in the built-in empty editor.",doc:`Select by Session id to show noninteractive inline guidance in the built-in empty editor.
Its text names the textbox. When every selector declines, the editor shows its built-in prompt.`,registerOptions:[{name:"select",requirement:"required",type:"(owner) => unknown | null",doc:"Pure routing selector. Entries are tried in ascending order; the first non-null result wins and arrives as the component's `matched` prop. All-null falls through to the owner's fallback."}],ownerProps:[`/** Owner data for the built-in editor's placeholder selectors. */
export interface InputPlaceholderOwnerProps {
  /** Session displayed by this editor. */
  readonly sessionId: SessionId
}`],ownerPropsReferences:["SessionId"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.composer.bar' (client-ui-conversation), so it exists while that entry is mounted",occupants:[],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.input.placeholder', () => ctx.slots.register(
      { name: 'conversation.input.placeholder', select: owner => null },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:390"},{key:"conversation.input.plan",kind:"single",scope:"session",summary:"Plan control inside the composer tool row; fixed overlays must portal to the document body because the docked composer contains them.",doc:`Plan control inside the composer tool row; fixed overlays must portal to the document body
because the docked composer contains them.`,registerOptions:[],ownerProps:[`/** Owner share of the named plan, permission, and model controls. */
export interface InputControlOwnerProps {
  /** Whether the composer currently refuses interaction. */
  locked: boolean
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.composer.bar' (client-ui-conversation), so it exists while that entry is mounted",occupants:["client-ui-plan PlanChip"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.input.plan', () => ctx.slots.register(
      { name: 'conversation.input.plan' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:409"},{key:"conversation.input.reference.icon",kind:"keyed",scope:"session",summary:"Decorative draft reference icon keyed by source name.",doc:"Decorative draft reference icon keyed by source name. The entry receives the source's\n`reference` ID, the icon `size` in CSS pixels and the placement `className`.\nInvalid references skip the slot. For invalid references or unmatched sources, the chip\nshows the standard icon for its appearance or `@` when it has no appearance.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[`/** Inputs from the draft reference chip to its source's icon renderer. */
export interface ConversationInputReferenceIconOwnerProps {
  /** Reference ID scoped to the source. */
  readonly reference: string
  /** Icon width and height in CSS pixels. */
  readonly size: number
  /** Class for positioning the icon within the chip. */
  readonly className: string | undefined
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"open: any string the owner dispatches (no compile-time key set), none are taken yet",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.composer.bar' (client-ui-conversation), so it exists while that entry is mounted",occupants:[],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.input.reference.icon', () => ctx.slots.register(
      { name: 'conversation.input.reference.icon', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:354"},{key:"conversation.input.right",kind:"list",scope:"session",summary:"Compact controls before the composer submit action; fixed overlays must portal to the document body because the docked composer contains them.",doc:`Compact controls before the composer submit action; fixed overlays must portal to the
document body because the docked composer contains them.`,registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.composer.bar' (client-ui-conversation), so it exists while that entry is mounted",occupants:[],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.input.right', () => ctx.slots.register(
      { name: 'conversation.input.right', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:374"},{key:"conversation.plan-review.actions",kind:"list",scope:"session",summary:"Actions for the exact plan under review; approval remains with the question composer.",doc:"Actions for the exact plan under review; approval remains with the question composer.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/**
 * A request narrowed to the \`plan-review\` presentation intent: everything the
 * decision card renders and answers with, so the panel never re-reads the
 * request fields. \`approve\` and \`decline\` are the asker's own options — an
 * answer must carry one of those labels verbatim — and \`plan\` is the markdown
 * body under review.
 */
export interface PlanReview {
  /** The reviewed question's id, echoed in the answer. */
  id: string
  /** The question text, kept as the card's accessible name. */
  question: string
  /** The plan markdown under review. */
  plan: string
  /** Logged tool invocation used to reopen this plan. */
  callId?: ToolCallId
  /** The option that approves the plan. */
  approve: QuestionOption
  /** The option that declines it; absent when the asker offered no other option. */
  decline?: QuestionOption
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.composer' (client-ui-user-questions), so it exists while that entry is mounted",occupants:["client-ui-plan PlanReviewOpen"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.plan-review.actions', () => ctx.slots.register(
      { name: 'conversation.plan-review.actions', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-user-questions/src/client/contract/slots.ts:21"},{key:"conversation.session",kind:"single",scope:"session",summary:"Strict per-Session Conversation body.",doc:"Strict per-Session Conversation body.",registerOptions:[],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"factory 'conversation.content' (client-ui-conversation), so it exists while that definition is registered",occupants:["client-ui-conversation ConversationSession"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.session', () => ctx.slots.register(
      { name: 'conversation.session' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:231"},{key:"conversation.session.header",kind:"single",scope:"session",summary:"Strict per-Session title, actions, and View navigation.",doc:"Strict per-Session title, actions, and View navigation.",registerOptions:[],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.header' (client-ui-conversation), so it exists while that entry is mounted",occupants:["client-ui-conversation ConversationSessionHeader"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.session.header', () => ctx.slots.register(
      { name: 'conversation.session.header' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:239"},{key:"conversation.session.header.actions",kind:"list",scope:"session",summary:"Title-adjacent Session actions in ascending order; overflow is clipped and faded before the utilities, so overlays must portal.",doc:"Title-adjacent Session actions in ascending order; overflow is clipped and faded before the utilities, so overlays must portal.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Header actions derive their state from standard Session props. */
export interface ConversationHeaderActionOwnerProps {
  /** Marker field: entries receive no owner-specific values. */
  children?: never
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.session.header' (client-ui-conversation), so it exists while that entry is mounted",occupants:["client-ui-agent-preset AgentPresetLabel id 'agent-preset'","client-ui-sidebar-terminal AgentTerminalOpener id 'agent-terminals'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.session.header.actions', () => ctx.slots.register(
      { name: 'conversation.session.header.actions', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:254"},{key:"conversation.session.header.corner",kind:"single",scope:"session",summary:"The header's far-right corner, past the utilities' edge and into the header's own padding, for one control.",doc:`The header's far-right corner, past the utilities' edge and into the
header's own padding, for one control. The corner is laid out only while
its occupant renders something; an occupant with nothing to show renders
nothing, and the utilities take the header's edge.`,registerOptions:[],ownerProps:[`/** The header corner's occupant derives its state from standard Session props. */
export interface ConversationHeaderCornerOwnerProps {
  /** Marker field: the occupant receives no owner-specific values. */
  children?: never
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.session.header' (client-ui-conversation), so it exists while that entry is mounted",occupants:["client-ui-sidebar-right ExpandButton"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.session.header.corner', () => ctx.slots.register(
      { name: 'conversation.session.header.corner' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:277"},{key:"conversation.session.header.lineage",kind:"single",scope:"session",summary:"Optional replacement for one Session breadcrumb title; overlays must portal because the title area clips overflow.",doc:"Optional replacement for one Session breadcrumb title; overlays must portal because the title area clips overflow.",registerOptions:[],ownerProps:[`/** Plain breadcrumb data handed to the optional lineage renderer. */
export interface ConversationHeaderLineageOwnerProps {
  /** Session represented by this breadcrumb title. */
  lineageSessionId: SessionId
  /** Display title available to a combined title/control renderer. */
  displayTitle: string
  /** Navigate to an ancestor title when present. */
  openTitle?: () => void
}`],ownerPropsReferences:["SessionId"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.session.header' (client-ui-conversation), so it exists while that entry is mounted",occupants:["client-ui-subagent SubagentHeaderLineage"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.session.header.lineage', () => ctx.slots.register(
      { name: 'conversation.session.header.lineage' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:248"},{key:"conversation.session.header.utilities",kind:"list",scope:"session",summary:"Right-aligned Session utilities in ascending order.",doc:"Right-aligned Session utilities in ascending order.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Header actions derive their state from standard Session props. */
export interface ConversationHeaderActionOwnerProps {
  /** Marker field: entries receive no owner-specific values. */
  children?: never
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.session.header' (client-ui-conversation), so it exists while that entry is mounted",occupants:["client-ui-schedule ScheduleCatalogAction id 'schedule-catalog'","client-ui-session-panel SessionPanelToggle id 'session-panel'","experimental-liveshare LiveshareShareAction id 'liveshare-share'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.session.header.utilities', () => ctx.slots.register(
      { name: 'conversation.session.header.utilities', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:260"},{key:"conversation.session.header.views.actions",kind:"list",scope:"root",summary:"Rows of the View tab row's More menu; the header shows More only while this list has registrations.",doc:"Rows of the View tab row's More menu; the header shows More only while this list has registrations.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Owner share of the View tab row's More menu rows. */
export interface ConversationViewActionsOwnerProps {
  /** Views outside the header in registration order. */
  readonly entries: readonly ConversationViewActionEntry[]
  /**
   * Select a View in this Session without changing its pin state.
   * @param id - Listed View id.
   */
  readonly onOpen: (id: string) => void
  /**
   * Pin or unpin a View in every Session.
   * @param id - Listed View id.
   * @param pinned - Whether the View is manually pinned; the width budget can still fold it into More.
   */
  readonly onPinnedChange: (id: string, pinned: boolean) => void
  /** Close the More menu. */
  readonly onDismiss: () => void
}`],ownerPropsReferences:["ConversationViewActionEntry"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.session.header' (client-ui-conversation), so it exists while that entry is mounted",occupants:["client-ui-entry-customization EntryMenuContent id 'entry-customization'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.session.header.views.actions', () => ctx.slots.register(
      { name: 'conversation.session.header.views.actions', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:283"},{key:"conversation.session.panel.activity.icon",kind:"keyed",scope:"session",summary:"Decorative 16px Session island glyph for one `SessionPanelActivity`, keyed by its `id`.",doc:"Decorative 16px Session island glyph for one `SessionPanelActivity`,\nkeyed by its `id`.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"open: any string the owner dispatches (no compile-time key set), already taken: background-jobs, sidechat, subagents",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.session.header.utilities' (client-ui-session-panel), so it exists while that entry is mounted",occupants:["client-ui-jobs JobsActivityIcon key 'background-jobs'","client-ui-subagent SubagentActivityIcon key 'subagents'","cua CuaActivityIcon","client-ui-sidechat SidechatActivityIcon key 'sidechat'"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.session.panel.activity.icon', () => ctx.slots.register(
      { name: 'conversation.session.panel.activity.icon', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-session-panel/src/client/slots.ts:25"},{key:"conversation.session.panel.activity.item.actions",kind:"keyed",scope:"session",summary:"Optional controls at the end of one activity's item rows, keyed by the activity's `id`, for operations besides the row's own `action`, such as opening the item in another place.",doc:"Optional controls at the end of one activity's item rows, keyed by the\nactivity's `id`, for operations besides the row's own `action`, such as\nopening the item in another place. While the key is occupied, the entry\nrenders in that column of every row of the activity instead of the\n`goto` arrow, since pressing the row already navigates; an `expand`\nchevron stays after it. An entry that renders nothing for an item\nleaves that row's column empty.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[`/** Owner props passed to \`conversation.session.panel.activity.item.actions\` entries. */
export interface SessionPanelActivityItemActionsOwnerProps {
  /** Activity item id within its activity. */
  readonly itemId: string
  /** Current lifecycle status of the activity item. */
  readonly status: SessionPanelActivityItemStatus
  /** Close the overlay, for example after a control opened another surface; no effect while docked. */
  readonly dismissOverlay: () => void
}`],ownerPropsReferences:["SessionPanelActivityItemStatus"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"open: any string the owner dispatches (no compile-time key set), already taken: subagents",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.chat.aside' (client-ui-session-panel), so it exists while that entry is mounted",occupants:["client-ui-subagent SubagentRowActions key 'subagents'"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.session.panel.activity.item.actions', () => ctx.slots.register(
      { name: 'conversation.session.panel.activity.item.actions', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-session-panel/src/client/slots.ts:67"},{key:"conversation.session.panel.activity.item.content",kind:"keyed",scope:"session",summary:"Optional expanded body for an `expand`-action activity item, keyed by the activity's `id`.",doc:"Optional expanded body for an `expand`-action activity item, keyed by\nthe activity's `id`. Mounted only while the item is expanded.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[`/** Owner props passed to \`conversation.session.panel.activity.item.content\` entries. */
export interface SessionPanelActivityItemContentOwnerProps {
  /** Activity item id within its activity. */
  readonly itemId: string
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"open: any string the owner dispatches (no compile-time key set), already taken: background-jobs, shared-tasks",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.chat.aside' (client-ui-session-panel), so it exists while that entry is mounted",occupants:["client-ui-agent-team TeamTaskContent key 'shared-tasks'","client-ui-jobs JobOutputPanel key 'background-jobs'"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.session.panel.activity.item.content', () => ctx.slots.register(
      { name: 'conversation.session.panel.activity.item.content', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-session-panel/src/client/slots.ts:53"},{key:"conversation.session.panel.activity.item.details",kind:"keyed",scope:"session",summary:"Optional custom hover-card body for one activity's items, keyed by the activity's `id`.",doc:"Optional custom hover-card body for one activity's items, keyed by the\nactivity's `id`. Rendered inside the row's `HoverCard` below the status\nline (for example, a monospace command preview for background jobs).",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[`/** Owner props passed to \`conversation.session.panel.activity.item.details\` entries. */
export interface SessionPanelActivityItemDetailsOwnerProps {
  /** Activity item id within its activity. */
  readonly itemId: string
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"open: any string the owner dispatches (no compile-time key set), already taken: background-jobs",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.chat.aside' (client-ui-session-panel), so it exists while that entry is mounted",occupants:["client-ui-jobs JobHoverCommand key 'background-jobs'"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.session.panel.activity.item.details', () => ctx.slots.register(
      { name: 'conversation.session.panel.activity.item.details', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-session-panel/src/client/slots.ts:44"},{key:"conversation.session.panel.activity.item.status",kind:"keyed",scope:"session",summary:"Optional per-item status override or custom glyph for one activity section's items, keyed by the activity's `id` (for plugins that need custom per-item icons such as app icons or custom sub-state glyphs).",doc:"Optional per-item status override or custom glyph for one activity\nsection's items, keyed by the activity's `id` (for plugins that need\ncustom per-item icons such as app icons or custom sub-state glyphs).\nWhen unoccupied for an activity, the panel draws the default\nActivityStatusIcon for `status`.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[`/** Owner props passed to \`conversation.session.panel.activity.item.status\` entries. */
export interface SessionPanelActivityItemStatusOwnerProps {
  /** Activity item id within its activity. */
  readonly itemId: string
  /** Current lifecycle status of the activity item. */
  readonly status: SessionPanelActivityItemStatus
}`],ownerPropsReferences:["SessionPanelActivityItemStatus"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"open: any string the owner dispatches (no compile-time key set), none are taken yet",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.chat.aside' (client-ui-session-panel), so it exists while that entry is mounted",occupants:[],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.session.panel.activity.item.status', () => ctx.slots.register(
      { name: 'conversation.session.panel.activity.item.status', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-session-panel/src/client/slots.ts:33"},{key:"conversation.session.panel.environment.row",kind:"list",scope:"session",summary:"Rows of the built-in Environment section in ascending `order`; they receive the section's owner values.",doc:"Rows of the built-in Environment section in ascending `order`; they receive the section's owner values.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Values every custom section receives from the panel. */
export interface SessionPanelSectionOwnerProps {
  /** Current presentation; sections may lower their density in the overlay. */
  readonly presentation: SessionPanelPresentation
  /** Close the overlay, for example after a row opened another surface; no effect while docked. */
  readonly dismissOverlay: () => void
}`],ownerPropsReferences:["SessionPanelPresentation"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.session.panel.section' (client-ui-session-panel), so it exists while that entry is mounted",occupants:["client-ui-session-panel ProjectRow id 'project'","client-ui-session-panel ProjectEnvironmentRow id 'environment'","client-ui-exec-host ExecHostRow","experimental-client-ui-forge CheckoutRow id 'forge.checkout'","experimental-client-ui-forge LocalChangesRow id 'forge.local'","experimental-client-ui-forge ConnectionRow id 'forge.connection'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.session.panel.environment.row', () => ctx.slots.register(
      { name: 'conversation.session.panel.environment.row', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-session-panel/src/client/slots.ts:94"},{key:"conversation.session.panel.section",kind:"list",scope:"session",summary:"Custom sections of the Session panel for static environment or workspace context (such as Environment and Change requests).",doc:"Custom sections of the Session panel for static environment or workspace\ncontext (such as Environment and Change requests). `id` addresses the\nsection, `order` sorts ascending until the reader drags sections into\nanother order, and the required `label` is the section title. The\nbuilt-in Environment section always shows first. A section with nothing\nto show renders nothing, and the panel hides its title with it.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Values every custom section receives from the panel. */
export interface SessionPanelSectionOwnerProps {
  /** Current presentation; sections may lower their density in the overlay. */
  readonly presentation: SessionPanelPresentation
  /** Close the overlay, for example after a row opened another surface; no effect while docked. */
  readonly dismissOverlay: () => void
}`],ownerPropsReferences:["SessionPanelPresentation"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.chat.aside' (client-ui-session-panel), so it exists while that entry is mounted",occupants:["client-ui-session-panel EnvironmentSection","experimental-client-ui-forge ChangeRequestsSection id 'change-requests'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.session.panel.section', () => ctx.slots.register(
      { name: 'conversation.session.panel.section', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-session-panel/src/client/slots.ts:81"},{key:"conversation.session.panel.section.actions",kind:"keyed",scope:"session",summary:"Trailing content of one section title, such as a count, keyed by the section's `id`.",doc:`Trailing content of one section title, such as a count, keyed by the
section's \`id\`. In every section but Environment the drag handle shows
in its place while the title row is hovered, so it holds content to
read, not a control to press.`,registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"open: any string the owner dispatches (no compile-time key set), already taken: change-requests",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.chat.aside' (client-ui-session-panel), so it exists while that entry is mounted",occupants:["experimental-client-ui-forge ChangeRequestsActions key 'change-requests'"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.session.panel.section.actions', () => ctx.slots.register(
      { name: 'conversation.session.panel.section.actions', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-session-panel/src/client/slots.ts:92"},{key:"conversation.trajectory.images",kind:"single",scope:"session",summary:"Renderer for one group of durable record images in the Trajectory ledger.",doc:`Renderer for one group of durable record images in the Trajectory
ledger. The owner supplies image references, an authorized loader, and
alignment. A registration replaces the shipped gallery; without one,
images are omitted.`,registerOptions:[],ownerProps:[`/** Message image group handed to the optional attachment presentation plugin. */
export interface MessageImagesOwnerProps {
  /** Durable references or submission-echo previews in source order. */
  images: readonly MessageImageSource[]
  /** Gateway-authorized image URL loader for the durable arm. */
  loadImage: MessageImageLoader
  /** Horizontal placement inside the owning record. */
  align: 'start' | 'end'
  /** Force every image into the compact message-attachment tile size. */
  compact?: boolean
  /** Fixed, uncropped thumbnail for an attachment list row. */
  thumbnail?: boolean
}`],ownerPropsReferences:["MessageImageLoader","MessageImageSource"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.view' (client-ui-trajectory), so it exists while that entry is mounted",occupants:["client-ui-attachment MessageImages"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.trajectory.images', () => ctx.slots.register(
      { name: 'conversation.trajectory.images' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-trajectory/src/client/trajectory-contract.ts:103"},{key:"conversation.user.text.node",kind:"keyed",scope:"session",summary:"One business-owned inline renderer for a pure JSON text node.",doc:"One business-owned inline renderer for a pure JSON text node.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[`/** JSON-only owner data common to every business text node. */
export interface UserTextNodeOwnerProps {
  readonly raw: string
  readonly interactive: boolean
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"fixed by the owner's key table { [Id in UserTextId]: { node: UserTextNode<Id> } }, already taken: command, file, folder, plugin, quote, secret, session, skill, text",hookContext:"",slotInject:"",declaredBy:"factory 'conversation.user.text' (client-ui-conversation), so it exists while that definition is registered",occupants:["client-ui-conversation PlainUserText key 'text'","client-ui-conversation SessionReference key 'session'","client-ui-goal GoalCommandReference key 'command'","client-ui-plugin-manager PluginReference key 'plugin'","client-ui-reference FileReference key 'file'","client-ui-reference FolderReference key 'folder'","client-ui-secret-mask SecretText key 'secret'","client-ui-skill SkillReference key 'skill'","message-quotes QuotedUserText key 'quote'"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.user.text.node', () => ctx.slots.register(
      { name: 'conversation.user.text.node', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:221"},{key:"conversation.view",kind:"list",scope:"session",summary:"Registered Conversation target Views, rendered one at a time.",doc:"Registered Conversation target Views, rendered one at a time. The active tab bar extends 1px into the\nView's top edge at z-index 1; a View with positioned z-indexed content at that edge, such as a sticky\nheader, sets `isolation: isolate` on its root so the bar stays visible.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Conversation View entries obtain their data from registered standard hooks. */
export interface ConvViewOwnerProps {
  /** Open a tool call's inspector when an inspection target is available. */
  inspectCall: ((callId: string) => void) | undefined
  /** Open one model request's inspector record when an inspection target is available. */
  inspectRequest: ((turn: number, step: number) => void) | undefined
  /** Focus request addressed to the selected View. */
  viewRequest: ConversationViewRequest | null
  /** Select a View and address one Session entity focus to it; ignored unless that View accepts the focus kind. */
  openView: (view: string, focus: ConversationFocus) => void
  /** Acknowledge the current one-shot focus request. */
  completeViewRequest: () => void
}`],ownerPropsReferences:["ConversationFocus","ConversationViewRequest"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.session' (client-ui-conversation), so it exists while that entry is mounted",occupants:["client-ui-chat ChatView id 'chat'","client-ui-trajectory TrajectoryView id 'trajectory'","experimental-client-ui-stats StatsView id 'stats'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('conversation.view', () => ctx.slots.register(
      { name: 'conversation.view', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:289"},{key:"deliverables.file.actions",kind:"list",scope:"session",summary:"Open one file through its authorized Session event coordinates.",doc:"Open one file through its authorized Session event coordinates.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Native file action selected by an explicit user gesture. */
export type PresentedAction = 'open' | 'reveal'`,`/**
 * Settled result of one native file gesture, for the contributed control to
 * announce: the Host acknowledged an application open or a file-manager
 * reveal, the gesture failed, or the request was deliberately dropped because
 * the same file was already opening or this controller was disposed. Only an
 * acknowledged operation may be announced as a success.
 */
export type PresentedOpenOutcome =
  | { readonly kind: 'opened' }
  | { readonly kind: 'revealed' }
  | { readonly kind: 'failed'; readonly failure: PresentedOpenFailure }
  | { readonly kind: 'skipped' }`],ownerPropsReferences:["PresentedOpenFailure"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.chat.turnTail' (client-ui-deliverables), so it exists while that entry is mounted",occupants:["client-ui-open-in-app FileRouteAction id 'open-in-app'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('deliverables.file.actions', () => ctx.slots.register(
      { name: 'deliverables.file.actions', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-deliverables/src/client/file-actions.ts:8"},{key:"deliverables.review.file.actions",kind:"list",scope:"session",summary:"The same file actions owned by a changed-file review tab.",doc:"The same file actions owned by a changed-file review tab.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Slot contract table. Owners extend via declaration merging; entries are {@link SlotEntryDef}. */
export interface SlotMap {}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar.right.pane.tab' (client-ui-deliverables), so it exists while that entry is mounted",occupants:["client-ui-open-in-app FileRouteAction id 'open-in-app'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('deliverables.review.file.actions', () => ctx.slots.register(
      { name: 'deliverables.review.file.actions', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-deliverables/src/client/file-actions.ts:21"},{key:"devtools.bottom.tab",kind:"list",scope:"root",summary:"Contributed bodies of the Developer tools bottom-panel tabs, ordered by the slot ledger.",doc:"Contributed bodies of the Developer tools bottom-panel tabs, ordered by the slot ledger.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'shell.bottom' (experimental-inspector), so it exists while that entry is mounted",occupants:["client-ui-slot-inspector SlotInspectorView id 'slots'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('devtools.bottom.tab', () => ctx.slots.register(
      { name: 'devtools.bottom.tab', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/experimental/inspector/src/client/contract.ts:24"},{key:"forge.change-request.card.actions",kind:"list",scope:"session",summary:"Icon buttons a plugin adds to a change request card's head, before the card's actions menu.",doc:"Icon buttons a plugin adds to a change request card's head, before the card's actions menu.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Owner props of \`forge.change-request.card.actions\`. */
export interface ForgeChangeRequestCardActionsProps {
  /** Binding URL of the change request. */
  readonly url: string
  /** Parsed reference, or null when no provider serves the URL. */
  readonly ref: ChangeRequestRef | null
  /** Head commit of the latest status, or null before one. */
  readonly headSha: string | null
  /** Lifecycle state of the latest status, or null before one. */
  readonly state: ChangeRequestState | null
}`],ownerPropsReferences:["ChangeRequestRef","ChangeRequestState"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.session.panel.section' (experimental-client-ui-forge), so it exists while that entry is mounted",occupants:[],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('forge.change-request.card.actions', () => ctx.slots.register(
      { name: 'forge.change-request.card.actions', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/experimental/client-ui-forge/src/client/slots.ts:92"},{key:"forge.changes.file.menu",kind:"list",scope:"session",summary:"Rows a plugin adds to a file's menu, below the built-in rows.",doc:"Rows a plugin adds to a file's menu, below the built-in rows.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Owner props of \`forge.changes.file.menu\`. */
export interface ForgeChangesFileMenuProps {
  /** The view the file belongs to. */
  readonly target: ChangesTarget
  /** The file whose menu opened. */
  readonly file: ForgeLensFile
  /** Close the menu after a row acted. */
  readonly dismiss: () => void
}`],ownerPropsReferences:["ChangesTarget","ForgeLensFile"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar.right.pane.tab' (experimental-client-ui-forge), so it exists while that entry is mounted",occupants:[],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('forge.changes.file.menu', () => ctx.slots.register(
      { name: 'forge.changes.file.menu', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/experimental/client-ui-forge/src/client/slots.ts:86"},{key:"forge.changes.toolbar",kind:"list",scope:"session",summary:"Tools a plugin adds to the changes toolbar, after its flexible space and before the thread list toggle.",doc:"Tools a plugin adds to the changes toolbar, after its flexible space and before the thread list toggle.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:["/** Owner props of `forge.changes.toolbar`. */\nexport interface ForgeChangesToolbarProps {\n  /** The view the toolbar belongs to. */\n  readonly target: ChangesTarget\n  /** `bar`: a 28px tool in the toolbar row; `menu`: `MenuItemButton` rows of the More menu a narrow toolbar folds entries into. */\n  readonly form: 'bar' | 'menu'\n  /** Close the More menu after a row acted; a no-op in the toolbar row. */\n  readonly close: () => void\n}"],ownerPropsReferences:["ChangesTarget"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar.right.pane.tab' (experimental-client-ui-forge), so it exists while that entry is mounted",occupants:[],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('forge.changes.toolbar', () => ctx.slots.register(
      { name: 'forge.changes.toolbar', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/experimental/client-ui-forge/src/client/slots.ts:84"},{key:"forge.diff.comment.actions",kind:"list",scope:"session",summary:"Buttons a plugin adds to the line comment form, between Add to input and the code host actions.",doc:"Buttons a plugin adds to the line comment form, between Add to input and the code host actions.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Owner props of \`forge.diff.comment.actions\`. */
export interface ForgeCommentActionsProps {
  /** The view the comment form belongs to. */
  readonly target: ChangesTarget
  /** The lines the comment is on. */
  readonly selection: { readonly path: string; readonly side: 'L' | 'R'; readonly startLine: number; readonly endLine: number }
  /** Whether the comment has no text, so actions stay disabled. */
  readonly empty: boolean
  /** Whether a send runs, so actions stay disabled. */
  readonly busy: boolean
  /**
   * Hand the comment's text to \`deliver\`. The form shows itself busy until \`deliver\` settles, closes when it resolves
   * to undefined, and keeps the text with the message it resolves to otherwise.
   * @param deliver - receives the text.
   */
  readonly send: (deliver: (body: string) => Promise<string | undefined>) => void
}`],ownerPropsReferences:["ChangesTarget"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar.right.pane.tab' (experimental-client-ui-forge), so it exists while that entry is mounted",occupants:[],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('forge.diff.comment.actions', () => ctx.slots.register(
      { name: 'forge.diff.comment.actions', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/experimental/client-ui-forge/src/client/slots.ts:90"},{key:"forge.diff.line.annotation",kind:"keyed",scope:"session",summary:"The content of one line annotation, keyed by its source; the changes view draws the frame around it.",doc:"The content of one line annotation, keyed by its source; the changes view draws the frame around it.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[`/** Owner props of \`forge.diff.line.annotation\`. */
export interface ForgeLineAnnotationProps {
  /** The view the annotation shows in. */
  readonly target: ChangesTarget
  /** Repository-relative path of the annotated file. */
  readonly path: string
  /** The annotation its source reported. */
  readonly annotation: ForgeLineAnnotation
}`],ownerPropsReferences:["ChangesTarget","ForgeLineAnnotation"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"open: any string the owner dispatches (no compile-time key set), none are taken yet",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar.right.pane.tab' (experimental-client-ui-forge), so it exists while that entry is mounted",occupants:[],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('forge.diff.line.annotation', () => ctx.slots.register(
      { name: 'forge.diff.line.annotation', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/experimental/client-ui-forge/src/client/slots.ts:88"},{key:"forge.review.conversation",kind:"single",scope:"session",summary:"The review detail's conversation about one change request, in the Session its chat tab shows.",doc:"The review detail's conversation about one change request, in the Session its chat tab shows.",registerOptions:[],ownerProps:[`/** Owner props of \`forge.review.conversation\`. */
export interface ForgeReviewConversationProps {
  /** Headline of the blank conversation, naming the change request. */
  readonly headline: string
  /** Shows the blank Session of a Workspace the reader picked in the conversation as the page's conversation. */
  readonly onWorkspaceSelected: WorkspaceSelectedHandler
}`],ownerPropsReferences:["WorkspaceSelectedHandler"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"factory 'forge.review.detail' (experimental-client-ui-forge), so it exists while that definition is registered",occupants:["experimental-client-ui-forge ReviewConversation"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('forge.review.conversation', () => ctx.slots.register(
      { name: 'forge.review.conversation' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/experimental/client-ui-forge/src/client/slots.ts:82"},{key:"main",kind:"keyed",scope:"root",summary:"Central panel selected by sidebar entry id.",doc:"Central panel selected by sidebar entry id. The reserved `conversation`\nkey hosts the Conversation; other keys receive no Session binding.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"open: any string the owner dispatches (no compile-time key set), already taken: conversation",hookContext:"",slotInject:"",declaredBy:"an entry in 'root' (client-ui-layout), so it exists while that entry is mounted",occupants:["client-ui-conversation ConversationPanel key 'conversation'","client-ui-plugin-manager PluginManagerPage","client-ui-schedule TaskManagerPage","experimental-client-ui-forge ReviewPage","client-ui-im-connector BotsPage"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('main', () => ctx.slots.register(
      { name: 'main', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-layout/src/client/index.ts:72"},{key:"main.conversation",kind:"single",scope:"session-maybe",summary:"Conversation shell beneath its root-scoped main-panel entry.",doc:"Conversation shell beneath its root-scoped main-panel entry.",registerOptions:[],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useConversation: MaybeSnapshotSelectorHook<ConversationSnapshot>","useInput: MaybeSnapshotSelectorHook<InputState>","inputActions: InputActions | undefined","useSession: MaybeSnapshotSelectorHook<SessionSnapshot>","sessionId: SessionId | undefined","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean | undefined"],keyDomain:"",hookContext:"",slotInject:"ConversationShellInjected",declaredBy:"an entry in 'main' (client-ui-conversation), so it exists while that entry is mounted",occupants:["client-ui-conversation ConversationRoot"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('main.conversation', () => ctx.slots.register(
      { name: 'main.conversation' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-conversation/src/client/contract/slots.ts:229"},{key:"plugins.add.actions",kind:"list",scope:"root",summary:"Additional MenuItemButton rows after installation: 72px high, with a title and a description capped at two lines.",doc:"Additional MenuItemButton rows after installation: 72px high, with a title and a description capped at two lines.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Add-plugin menu actions, independent of any selected bundle or Session. */
export interface PluginAddActionsProps {
  /** Close the add-plugin menu before starting the contributed action. */
  readonly onDismiss: () => void
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'main' (client-ui-plugin-manager), so it exists while that entry is mounted",occupants:["client-ui-agent-preset CreatePluginMenuItem id 'create-plugin'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('plugins.add.actions', () => ctx.slots.register(
      { name: 'plugins.add.actions', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-plugin-manager/src/client/slot-contract.ts:298"},{key:"plugins.bundle.activation",kind:"keyed",scope:"root",summary:"Optional guidance after the user enables a bundle from the list, keyed by npm package name.",doc:"Optional guidance after the user enables a bundle from the list, keyed by npm package name.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[`/** One user-requested bundle activation and navigation to its configuration page. */
export interface PluginActivationOwnerProps {
  readonly packageName: string
  /** Dismiss guidance for this activation. */
  readonly onDismiss: () => void
  /** Dismiss guidance and open this bundle's detail page. */
  readonly onOpenDetails: () => void
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"open: any string the owner dispatches (no compile-time key set), already taken: @deepseek-ai/dsh-experimental-voice-input-bundle",hookContext:"",slotInject:"",declaredBy:"an entry in 'main' (client-ui-plugin-manager), so it exists while that entry is mounted",occupants:["client-ui-connector-account ConnectorAccountActivationEntry","experimental-client-ui-voice-input VoiceSetupPrompt key '@deepseek-ai/dsh-experimental-voice-input-bundle'"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('plugins.bundle.activation', () => ctx.slots.register(
      { name: 'plugins.bundle.activation', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-plugin-manager/src/client/slot-contract.ts:313"},{key:"plugins.bundle.config",kind:"keyed",scope:"root",summary:"A bundle's own configuration, keyed by the bundle's package name and rendered on the bundle's page between its description and its rows (`view: 'page'` only).",doc:"A bundle's own configuration, keyed by the bundle's package name and\nrendered on the bundle's page between its description and its rows\n(`view: 'page'` only).",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[`/** The view the page asks a configuration entry for. */
export interface PluginConfigViewProps {
  /** \`summary\` renders the one-liner alone, as text or inline nodes; \`page\` renders the form with its save control. */
  readonly view: 'summary' | 'page'
  /** Host-owned configuration values and write actions for this page's entry. */
  readonly form?: ConfigPageForm | undefined
}`],ownerPropsReferences:["ConfigPageForm"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"open: any string the owner dispatches (no compile-time key set), already taken: @deepseek-ai/dsh-experimental-cot-translation-bundle, @deepseek-ai/dsh-experimental-voice-input-bundle",hookContext:"",slotInject:"",declaredBy:"an entry in 'main' (client-ui-plugin-manager), so it exists while that entry is mounted",occupants:["client-ui-connector-account ConnectorAccountSectionEntry","experimental-client-ui-cot-translation TranslationSettings key '@deepseek-ai/dsh-experimental-cot-translation-bundle'","client-ui-im-connector BundleSummary","client-ui-read-aloud ReadAloudSettings","experimental-client-ui-voice-input VoicePreparation key '@deepseek-ai/dsh-experimental-voice-input-bundle'","timeline Settings"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register(
      { name: 'plugins.bundle.config', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-plugin-manager/src/client/slot-contract.ts:333"},{key:"plugins.bundle.settings",kind:"list",scope:"root",summary:"Additional settings for a bundle, after its own configuration and before its component rows.",doc:`Additional settings for a bundle, after its own configuration and before
its component rows. Entries receive the bundle subject and render null
when they have no settings for it.`,registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** The owner props every detail contribution is rendered with. */
export interface PluginDetailProps {
  /** The subject of the open page; an entry renders null for a subject it has nothing for. */
  readonly subject: PluginsSubject
}`],ownerPropsReferences:["PluginsSubject"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'main' (client-ui-plugin-manager), so it exists while that entry is mounted",occupants:["client-ui-settings-models PluginModels id 'auxiliary-model'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('plugins.bundle.settings', () => ctx.slots.register(
      { name: 'plugins.bundle.settings', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-plugin-manager/src/client/slot-contract.ts:339"},{key:"plugins.detail.actions",kind:"list",scope:"root",summary:"Controls at the head of a detail page, before the page's own switch and uninstall, rendered with the page's subject.",doc:`Controls at the head of a detail page, before the page's own switch and
uninstall, rendered with the page's subject. An entry renders null for a
subject it has no control for.`,registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** The owner props every detail contribution is rendered with. */
export interface PluginDetailProps {
  /** The subject of the open page; an entry renders null for a subject it has nothing for. */
  readonly subject: PluginsSubject
}`],ownerPropsReferences:["PluginsSubject"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'main' (client-ui-plugin-manager), so it exists while that entry is mounted",occupants:[],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('plugins.detail.actions', () => ctx.slots.register(
      { name: 'plugins.detail.actions', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-plugin-manager/src/client/slot-contract.ts:353"},{key:"plugins.detail.badge",kind:"list",scope:"root",summary:"Tags beside a detail page's title, after the version, beta, and problem tags the page draws itself, rendered with the page's subject.",doc:`Tags beside a detail page's title, after the version, beta, and problem
tags the page draws itself, rendered with the page's subject.`,registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** The owner props every detail contribution is rendered with. */
export interface PluginDetailProps {
  /** The subject of the open page; an entry renders null for a subject it has nothing for. */
  readonly subject: PluginsSubject
}`],ownerPropsReferences:["PluginsSubject"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'main' (client-ui-plugin-manager), so it exists while that entry is mounted",occupants:["client-ui-connector-account ConnectorAccountBadgeEntry id 'connector-account.badge'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('plugins.detail.badge', () => ctx.slots.register(
      { name: 'plugins.detail.badge', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-plugin-manager/src/client/slot-contract.ts:358"},{key:"plugins.detail.section",kind:"list",scope:"root",summary:"Sections under a detail page's own content: after the source on a bundle's page, after the configuration on a row's or an official plugin's page.",doc:`Sections under a detail page's own content: after the source on a bundle's
page, after the configuration on a row's or an official plugin's page.
An entry draws its own section chrome and renders null for a subject it
has nothing for.`,registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** The owner props every detail contribution is rendered with. */
export interface PluginDetailProps {
  /** The subject of the open page; an entry renders null for a subject it has nothing for. */
  readonly subject: PluginsSubject
}`],ownerPropsReferences:["PluginsSubject"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'main' (client-ui-plugin-manager), so it exists while that entry is mounted",occupants:[],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('plugins.detail.section', () => ctx.slots.register(
      { name: 'plugins.detail.section', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-plugin-manager/src/client/slot-contract.ts:365"},{key:"plugins.item",kind:"list",scope:"root",summary:"One official plugin the Plugins page lists in its Official group after the official bundles: `label` is the card's title and `order` its place.",doc:"One official plugin the Plugins page lists in its Official group after\nthe official bundles: `label` is the card's title and `order` its place.\nThe page renders the entry as the card's one-liner (`view: 'summary'`)\nand, once the card is opened, as the body of the plugin's own page\n(`view: 'page'`). OCCUPIED by the official settings pages, one companion\npackage per host-plane namespace; a bundle's configuration belongs in\n`plugins.bundle.config` or `plugins.row.config` instead.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** The view the page asks a configuration entry for. */
export interface PluginConfigViewProps {
  /** \`summary\` renders the one-liner alone, as text or inline nodes; \`page\` renders the form with its save control. */
  readonly view: 'summary' | 'page'
  /** Host-owned configuration values and write actions for this page's entry. */
  readonly form?: ConfigPageForm | undefined
}`],ownerPropsReferences:["ConfigPageForm"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'main' (client-ui-plugin-manager), so it exists while that entry is mounted",occupants:["client-ui-settings-agent-loop AgentLoopCard id 'agent-loop'","client-ui-settings-models PluginModels","client-ui-settings-shell ShellCard id 'shell'","client-ui-settings-subagent SubagentCard id 'subagent'","client-ui-settings-web-search WebSearchCard id 'web-search'","cua ComputerUseSettings id 'ui-cua'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('plugins.item', () => ctx.slots.register(
      { name: 'plugins.item', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-plugin-manager/src/client/slot-contract.ts:323"},{key:"plugins.item.control",kind:"keyed",scope:"root",summary:"Optional control shared by a built-in item's card and detail header, keyed by its registration id.",doc:"Optional control shared by a built-in item's card and detail header, keyed by its registration id.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"open: any string the owner dispatches (no compile-time key set), already taken: ui-cua",hookContext:"",slotInject:"",declaredBy:"an entry in 'main' (client-ui-plugin-manager), so it exists while that entry is mounted",occupants:["cua ComputerUseControl key 'ui-cua'"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('plugins.item.control', () => ctx.slots.register(
      { name: 'plugins.item.control', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-plugin-manager/src/client/slot-contract.ts:327"},{key:"plugins.item.preview",kind:"keyed",scope:"root",summary:"Optional feature preview beside the built-in item's identity, keyed by registration id.",doc:"Optional feature preview beside the built-in item's identity, keyed by registration id.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"open: any string the owner dispatches (no compile-time key set), already taken: ui-cua",hookContext:"",slotInject:"",declaredBy:"an entry in 'main' (client-ui-plugin-manager), so it exists while that entry is mounted",occupants:["cua ComputerUsePreview key 'ui-cua'"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('plugins.item.preview', () => ctx.slots.register(
      { name: 'plugins.item.preview', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-plugin-manager/src/client/slot-contract.ts:325"},{key:"plugins.row.config",kind:"keyed",scope:"root",summary:"The configuration of one row a bundle declares, keyed by `<package name>#<row id>` with the row id as the bundle's patch declares it: the row on the bundle's page gains a configure control that opens the entry's page, headed by the plugin's display title and description.",doc:"The configuration of one row a bundle declares, keyed by\n`<package name>#<row id>` with the row id as the bundle's patch declares\nit: the row on the bundle's page gains a configure control that opens\nthe entry's page, headed by the plugin's display title and description.\nAn absent description falls back to the entry's `view: 'summary'`.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[`/** The view the page asks a configuration entry for. */
export interface PluginConfigViewProps {
  /** \`summary\` renders the one-liner alone, as text or inline nodes; \`page\` renders the form with its save control. */
  readonly view: 'summary' | 'page'
  /** Host-owned configuration values and write actions for this page's entry. */
  readonly form?: ConfigPageForm | undefined
}`],ownerPropsReferences:["ConfigPageForm"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"open: any string the owner dispatches (no compile-time key set), already taken: @deepseek-ai/dsh-experimental-inspector-profile#experimental-inspector",hookContext:"",slotInject:"",declaredBy:"an entry in 'main' (client-ui-plugin-manager), so it exists while that entry is mounted",occupants:["experimental-client-ui-forge HostSettings","client-ui-worktree WorktreeSettings","experimental-inspector InspectorSettingsPage key '@deepseek-ai/dsh-experimental-inspector-profile#experimental-inspector'"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('plugins.row.config', () => ctx.slots.register(
      { name: 'plugins.row.config', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-plugin-manager/src/client/slot-contract.ts:347"},{key:"plugins.section.detail",kind:"keyed",scope:"root",summary:"Detail view for an entry of a workspace section registered via `ctx.pluginSections`, keyed by the section id.",doc:"Detail view for an entry of a workspace section registered via `ctx.pluginSections`, keyed by the section id.\nRendered in the Installed workspace's detail pane when an entry without an installed bundle (or the section's\nheader action) is active.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[`/** Owner props of a contributed workspace section's detail renderer (\`plugins.section.detail\`). */
export interface PluginSectionDetailProps {
  /** Active entry id within this section (an entry's \`id\` or the header action's \`entryId\`). */
  readonly entryId: string
  /** Install an exact version through the Plugins page's install dialog. */
  readonly install: (target: PluginTabInstall) => void
  /** Open an installed bundle's detail page. */
  readonly openPackage: (packageName: string) => void
  /** Select another entry within this section. */
  readonly selectEntry: (entryId: string) => void
  /** Clear the current detail selection to the workspace empty state. */
  readonly clearSelection: () => void
}`],ownerPropsReferences:["PluginTabInstall"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"open: any string the owner dispatches (no compile-time key set), none are taken yet",hookContext:"",slotInject:"",declaredBy:"an entry in 'main' (client-ui-plugin-manager), so it exists while that entry is mounted",occupants:["client-ui-connectors ConnectorDetail"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('plugins.section.detail', () => ctx.slots.register(
      { name: 'plugins.section.detail', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-plugin-manager/src/client/slot-contract.ts:304"},{key:"plugins.tab",kind:"list",scope:"root",summary:"Tabs after the page's own Installed tab, such as Discover: `label` names the tab and `order` places it.",doc:"Tabs after the page's own Installed tab, such as Discover: `label` names the tab and `order` places it. The\npage renders the selected entry under its header and tabs; the entry draws its own content and installs and\nupdates through the owner's `install` and `update`. While the entry has a page of its own open through the\nowner's `openPage`, the page renders the entry under a crumb named by `label` instead.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Owner props of a page tab another plugin contributes, such as Discover. */
export interface PluginTabProps {
  /**
   * Install an exact version the person already confirmed: the page's install dialog opens at its check and progress
   * screens, without the spec form, and names the plugin and version above the spec.
   * @param target - the spec, optional registry, and display text.
   */
  readonly install: (target: PluginTabInstall) => void
  /**
   * Open the page's update dialog at its confirmation for a bundle the Host lists with \`update: 'git'\`, from the
   * version the page lists; nothing opens before the page has listed the bundle or while another update runs. The
   * update removes the installed version, installs the target, and installs the removed version again when that fails.
   * @param target - the package, the target version, and its Git spec.
   */
  readonly update: (target: PluginTabUpdate) => void
  /**
   * Switch to the Installed tab and open a bundle's page, whose back button returns to the calling tab.
   * @param packageName - npm package name of the bundle.
   */
  readonly openPackage: (packageName: string) => void
  /** The key of the tab's own pa /* …truncated — full shape in source */`],ownerPropsReferences:["PluginTabInstall","PluginTabUpdate"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'main' (client-ui-plugin-manager), so it exists while that entry is mounted",occupants:["client-ui-plugin-market DiscoverSection id 'discover'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('plugins.tab', () => ctx.slots.register(
      { name: 'plugins.tab', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-plugin-manager/src/client/slot-contract.ts:311"},{key:"rightbar",kind:"single",scope:"root",summary:"The right column: a track the centre makes room for, or nothing.",doc:`The right column: a track the centre makes room for, or nothing. OCCUPIED
by the right Sidebar, which uses the resolved column width in normal
mode and covers the viewport in fullscreen, retaining the wide-screen
column reservation underneath.

Whether the panel is shown, and whether it takes a track, is the
occupant's own recorded business — it reports the composition of its
expanded and presentation state through \`ctx.layout\`, and the frame sizes
the track and places the resize handle from that. The expand control is
not this column's: it is a button in the conversation header. The root
occupant decides when to render its Session-bound content.`,registerOptions:[],ownerProps:[`/** Right column owner share: resolved normal geometry and opening eligibility. */
export interface RightbarOwnerProps {
  /** Resolved normal panel width in px, not the saved preference; zero if it cannot fit. */
  width: number
  /** Current frame width in px. */
  viewportWidth: number
  /**
   * Whether a normal right panel can retain 300px beside a 400px center.
   * Before a narrow opening, includes the space from collapsing the left sidebar.
   */
  canShow: boolean
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'root' (client-ui-layout), so it exists while that entry is mounted",occupants:["client-ui-sidebar-right RightbarRoot"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('rightbar', () => ctx.slots.register(
      { name: 'rightbar' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-layout/src/client/index.ts:86"},{key:"rightbar.session",kind:"single",scope:"session",summary:"Session content selected by the root-scoped right Sidebar controller.",doc:"Session content selected by the root-scoped right Sidebar controller.",registerOptions:[],ownerProps:[`/** Right column owner share: resolved normal geometry and opening eligibility. */
export interface RightbarOwnerProps {
  /** Resolved normal panel width in px, not the saved preference; zero if it cannot fit. */
  width: number
  /** Current frame width in px. */
  viewportWidth: number
  /**
   * Whether a normal right panel can retain 300px beside a 400px center.
   * Before a narrow opening, includes the space from collapsing the left sidebar.
   */
  canShow: boolean
}`,"/** Identity of one open tab; distinct copies of one content share `contentId`, never `TabId`. */\nexport type TabId = Branded<'TabId'>"],ownerPropsReferences:["Branded"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'rightbar' (client-ui-sidebar-right), so it exists while that entry is mounted",occupants:["client-ui-sidebar-right RightbarSeat"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('rightbar.session', () => ctx.slots.register(
      { name: 'rightbar.session' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-sidebar-right/src/client/contract/slots.ts:27"},{key:"root",kind:"single",scope:"root",summary:"The built-in render-tree root hole (seeded by SlotCore): the one slot the shell itself renders, and the ancestor of every other seat.",doc:`The built-in render-tree root hole (seeded by SlotCore): the one slot the
shell itself renders, and the ancestor of every other seat. OCCUPIED by
ui-layout's AppFrame, which declares the sidebar, conversation, details,
and shell.overlay seats inside it.

DO NOT register here. This is a single slot, so a second entry does not
sit beside the frame — it shadows it, and a dynamically registered entry
is assigned a lower priority than the shipped one, which makes it the
winner: the page would render your component alone, with every seat the
frame declares gone. For a surface of your own that floats over the whole
app, register into \`shell.overlay\` instead (a list slot: additive, and
click-through until your entry opts into pointer events).`,registerOptions:[],ownerProps:[`/** Root owner share: the shell supplies nothing — the frame is inject-assembled. */
export interface RootOwnerProps { children?: never }`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"the runtime itself (built in; always present)",occupants:["client-ui-layout AppFrame"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('root', () => ctx.slots.register(
      { name: 'root' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-renderer/src/client/registry.ts:38"},{key:"settings.action",kind:"list",scope:"root",summary:"Optional actions rendered in the content-column header before Close.",doc:`Optional actions rendered in the content-column header before Close.
Registrants own visibility, behavior, copy, and failure presentation;
the shell supplies only the ordered render site.`,registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Owner share of the header title seat (the shell supplies nothing). */
export interface SettingsHeaderOwnerProps {
  /** Marker field: header owner props are intentionally empty. */
  children?: never
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar.settings' (client-ui-settings-general), so it exists while that entry is mounted",occupants:["client-ui-settings-general SettingsDocumentAction id 'open-document'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('settings.action', () => ctx.slots.register(
      { name: 'settings.action', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-settings/src/client/contract/slots.ts:55"},{key:"settings.close",kind:"single",scope:"root",summary:"The close button's visually-hidden label text (the button itself — icon, geometry, focus — is shell chrome).",doc:`The close button's visually-hidden label text (the button itself —
icon, geometry, focus — is shell chrome). Absent contribution leaves
the button without an accessible name (broken-composition state).`,registerOptions:[],ownerProps:[`/** Owner share of the header title seat (the shell supplies nothing). */
export interface SettingsHeaderOwnerProps {
  /** Marker field: header owner props are intentionally empty. */
  children?: never
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar.settings' (client-ui-settings-general), so it exists while that entry is mounted",occupants:["client-ui-settings-general CloseLabel"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('settings.close', () => ctx.slots.register(
      { name: 'settings.close' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-settings/src/client/contract/slots.ts:61"},{key:"settings.general.group",kind:"list",scope:"root",summary:"One titled group in General Settings.",doc:`One titled group in General Settings. Options carry its unique id,
localized label, and order. The page owns the enclosing card; the
registrant owns content and any child item-slot declarations.`,registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** A group receives no owner data; labels and ordering live on its registration. */
export interface SettingsGeneralGroupOwnerProps {
  /** Marker field: group owner props are intentionally empty. */
  children?: never
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'settings.section' (client-ui-settings-general), so it exists while that entry is mounted",occupants:["client-ui-settings-general GeneralGroup id 'general'","client-ui-settings-general DisplayGroup id 'display'","client-ui-settings-general InteractionGroup id 'interaction'","client-ui-settings-general NotificationsGroup id 'notifications'","client-ui-settings-general DataGroup id 'data'","client-ui-settings-general UpdatesGroup id 'updates'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('settings.general.group', () => ctx.slots.register(
      { name: 'settings.general.group', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-settings/src/client/contract/slots.ts:100"},{key:"settings.general.group.data.item",kind:"list",scope:"root",summary:"Data and Session-log preferences.",doc:"Data and Session-log preferences.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Owner share of a General preference row (the section supplies nothing). */
export interface SettingsGeneralItemOwnerProps {
  /** Marker field: item owner props are intentionally empty. */
  children?: never
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'settings.general.group' (client-ui-settings-general), so it exists while that entry is mounted",occupants:["deepseek-chat-import ImportSessionsRow id 'deepseek-chat-import'","client-ui-settings-session-log UploadRow"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('settings.general.group.data.item', () => ctx.slots.register(
      { name: 'settings.general.group.data.item', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-settings/src/client/contract/slots.ts:108"},{key:"settings.general.group.display.item",kind:"list",scope:"root",summary:"Session and work-step display preferences.",doc:"Session and work-step display preferences.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Owner share of a General preference row (the section supplies nothing). */
export interface SettingsGeneralItemOwnerProps {
  /** Marker field: item owner props are intentionally empty. */
  children?: never
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'settings.general.group' (client-ui-settings-general), so it exists while that entry is mounted",occupants:["client-ui-action-cards SettingsRow id 'action-cards'","client-ui-chat PerformanceUsageRow id 'performance-usage'","client-ui-chat TranscriptViewRow id 'transcript-view'","client-ui-permission-presets PermissionRow id 'permission'","client-ui-settings-general DeveloperToolsRow id 'developer-tools'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('settings.general.group.display.item', () => ctx.slots.register(
      { name: 'settings.general.group.display.item', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-settings/src/client/contract/slots.ts:102"},{key:"settings.general.group.interaction.item",kind:"list",scope:"root",summary:"Sending behavior, shortcuts, and link preferences.",doc:"Sending behavior, shortcuts, and link preferences.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Owner share of a General preference row (the section supplies nothing). */
export interface SettingsGeneralItemOwnerProps {
  /** Marker field: item owner props are intentionally empty. */
  children?: never
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'settings.general.group' (client-ui-settings-general), so it exists while that entry is mounted",occupants:["client-ui-chat LinkOpeningRow id 'link-opening'","client-ui-conversation EnterBehaviorRow id 'composer-enter'","client-ui-shortcuts ShortcutsRow id 'shortcuts'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('settings.general.group.interaction.item', () => ctx.slots.register(
      { name: 'settings.general.group.interaction.item', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-settings/src/client/contract/slots.ts:104"},{key:"settings.general.group.notifications.item",kind:"list",scope:"root",summary:"Notification preferences contributed by available providers.",doc:"Notification preferences contributed by available providers.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Owner share of a General preference row (the section supplies nothing). */
export interface SettingsGeneralItemOwnerProps {
  /** Marker field: item owner props are intentionally empty. */
  children?: never
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'settings.general.group' (client-ui-settings-general), so it exists while that entry is mounted",occupants:[],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('settings.general.group.notifications.item', () => ctx.slots.register(
      { name: 'settings.general.group.notifications.item', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-settings/src/client/contract/slots.ts:106"},{key:"settings.general.group.updates.item",kind:"list",scope:"root",summary:"Release and update information.",doc:"Release and update information.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Owner share of a General preference row (the section supplies nothing). */
export interface SettingsGeneralItemOwnerProps {
  /** Marker field: item owner props are intentionally empty. */
  children?: never
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'settings.general.group' (client-ui-settings-general), so it exists while that entry is mounted",occupants:["client-ui-settings-general CurrentVersionRow id 'current-version'","client-ui-settings-general DesktopChannelRow id 'desktop-update-channel'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('settings.general.group.updates.item', () => ctx.slots.register(
      { name: 'settings.general.group.updates.item', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-settings/src/client/contract/slots.ts:110"},{key:"settings.general.item",kind:"list",scope:"root",summary:"Legacy additive preferences in the default Preferences group.",doc:`Legacy additive preferences in the default Preferences group. Options carry
the unique row id and order; registrants own copy, state, and mutations.
Register here when no explicit group is needed. The default group owns
this declaration, preserving existing plugin registrations.`,registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Owner share of a General preference row (the section supplies nothing). */
export interface SettingsGeneralItemOwnerProps {
  /** Marker field: item owner props are intentionally empty. */
  children?: never
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'settings.general.group' (client-ui-settings-general), so it exists while that entry is mounted",occupants:["client-locale LanguageRow id 'language'","client-ui-theme AppearanceRow id 'appearance'","client-ui-theme FontSettingsGroup id 'font-size'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('settings.general.item', () => ctx.slots.register(
      { name: 'settings.general.item', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-settings/src/client/contract/slots.ts:117"},{key:"settings.header",kind:"single",scope:"root",summary:"The panel title text seat.",doc:`The panel title text seat. Content renders inside the nav heading row;
the dialog's accessible name points at that node via aria-labelledby.
Absent contribution leaves the heading empty.`,registerOptions:[],ownerProps:[`/** Owner share of the header title seat (the shell supplies nothing). */
export interface SettingsHeaderOwnerProps {
  /** Marker field: header owner props are intentionally empty. */
  children?: never
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar.settings' (client-ui-settings-general), so it exists while that entry is mounted",occupants:["client-ui-settings-general HeaderContent"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('settings.header', () => ctx.slots.register(
      { name: 'settings.header' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-settings/src/client/contract/slots.ts:49"},{key:"settings.launcher",kind:"single",scope:"root",summary:"Optional sidebar account launcher; opens the shell-owned settings panel.",doc:"Optional sidebar account launcher; opens the shell-owned settings panel.",registerOptions:[],ownerProps:[`/** Sidebar launcher geometry and settings navigation. */
export interface SettingsLauncherOwnerProps {
  /** Whether the sidebar shows labels. */
  wide: boolean
  /** Whether the settings dialog covers the sidebar; a launcher may treat a false-to-true edge as one Settings entry. */
  settingsOpen: boolean
  /** Effective Settings key labels and accessible combination; omitted when unbound. */
  settingsShortcut?: { readonly keys: readonly string[]; readonly aria?: string | undefined }
  /** @param sectionId - section to open; absent uses the shell's default section. */
  openSettings: (sectionId?: string) => void
  /** @param id - registered onboarding editor to open explicitly. */
  openOnboarding: (id: string) => void
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar.settings' (client-ui-settings-general), so it exists while that entry is mounted",occupants:["client-ui-settings-account AccountMenu"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('settings.launcher', () => ctx.slots.register(
      { name: 'settings.launcher' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-settings/src/client/contract/slots.ts:27"},{key:"settings.launcher.notifications",kind:"single",scope:"root",summary:"Notifications in the row above the account launcher; the contribution owns its markup and lifecycle.",doc:"Notifications in the row above the account launcher; the contribution owns its markup and lifecycle.",registerOptions:[],ownerProps:[`/** Account presentation facts supplied to its notification extension. */
export interface AccountNotificationsOwnerProps {
  /** Whether a signed-in account can display notifications outside onboarding. */
  active: boolean
  /** Open the account section in the existing settings shell. */
  openAccount: () => void
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'settings.notice' (client-ui-settings-account), so it exists while that entry is mounted",occupants:["client-ui-account-notifications AccountNotifications"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('settings.launcher.notifications', () => ctx.slots.register(
      { name: 'settings.launcher.notifications' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-settings-account/src/client/account-ui.ts:47"},{key:"settings.models.footer",kind:"list",scope:"root",summary:"Ordered extension area after the provider rows and the add controls.",doc:`Ordered extension area after the provider rows and the add controls.
Without a registrant the area renders nothing.`,registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Owner share of the footer area (the section supplies nothing). */
export interface ModelsFooterOwnerProps {
  /** Marker field: footer owner props are intentionally empty. */
  children?: never
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'settings.section' (client-ui-settings-models), so it exists while that entry is mounted",occupants:[],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('settings.models.footer', () => ctx.slots.register(
      { name: 'settings.models.footer', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-settings-models/src/client/slot-contract.ts:27"},{key:"settings.models.provider-card",kind:"keyed",scope:"root",summary:"One provider card's adapter extension area, dispatched with the serving adapter's namespace as `entryKey` on every card that renders a directory row: a saved row's card (its first-run setup posture included) and the add-provider draft card.",doc:`One provider card's adapter extension area, dispatched with the serving
adapter's namespace as \`entryKey\` on every card that renders a directory row: a
saved row's card (its first-run setup posture included) and the
add-provider draft card. The hand-declared draft card has no directory
row yet, so it dispatches nothing until saved. Without a registrant the
area renders nothing.`,registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[`/** Owner share of one provider-card extension occurrence. */
export interface ProviderCardExtrasOwnerProps {
  /** The card's directory row (route id, display name, settings address, live state). */
  provider: ProviderDirectoryEntry
  /** Whether any layer configures this provider (its profile resolves); \`false\` while the add-provider draft edits a dormant row. */
  configured: boolean
  /** Whether the row's referenced api-key credential is confirmed configured (the page's credential join). */
  keyConfigured: boolean
}`],ownerPropsReferences:["ProviderDirectoryEntry"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"open: any string the owner dispatches (no compile-time key set), none are taken yet",hookContext:"",slotInject:"",declaredBy:"an entry in 'settings.section' (client-ui-settings-models), so it exists while that entry is mounted",occupants:[],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('settings.models.provider-card', () => ctx.slots.register(
      { name: 'settings.models.provider-card', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-settings-models/src/client/slot-contract.ts:20"},{key:"settings.models.sign-in",kind:"single",scope:"root",summary:"Optional account login choice before the credential editor.",doc:"Optional account login choice before the credential editor.",registerOptions:[],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'settings.onboarding' (client-ui-settings-models), so it exists while that entry is mounted",occupants:["client-ui-settings-account AccountOnboarding"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('settings.models.sign-in', () => ctx.slots.register(
      { name: 'settings.models.sign-in' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-settings-models/src/client/slot-contract.ts:22"},{key:"settings.notice",kind:"single",scope:"root",summary:"Optional content anchored above the launcher row at the launcher row's full width.",doc:`Optional content anchored above the launcher row at the launcher row's
full width. The row takes no height, so the content floats over the
sidebar list; the shell hides it in the rail without unmounting it.`,registerOptions:[],ownerProps:[`/** Settings navigation for the row above the launcher row. */
export interface SettingsNoticeOwnerProps {
  /** @param sectionId - section to open; absent uses the shell's default section. */
  openSettings: (sectionId?: string) => void
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar.settings' (client-ui-settings-general), so it exists while that entry is mounted",occupants:["client-ui-settings-account AccountNotices"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('settings.notice', () => ctx.slots.register(
      { name: 'settings.notice' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-settings/src/client/contract/slots.ts:33"},{key:"settings.onboarding",kind:"list",scope:"root",summary:"Root-scoped onboarding steps contributed by settings features.",doc:`Root-scoped onboarding steps contributed by settings features. The
shell mounts one ordered step at a time; the active registrant either
completes itself or keeps ownership until the user completes its sole
path. Registrants own readiness, copy, dialog behavior, AND visible
chrome: a step wraps its visible content in its modal surface (including
\`#root\` inert ownership) and renders null while private facts are still
loading. The shell paints no chrome of its own, so a mounted-but-deciding
step shows and blocks nothing.`,registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Owner share of the currently active settings-backed onboarding step. */
export interface SettingsOnboardingOwnerProps {
  /** Stable id of the step currently selected by the coordinator. */
  stepId: string
  /** User explicitly reopened this step outside first-run onboarding. */
  explicit?: boolean
  /** Complete or skip this step and transfer ownership to the next entry. */
  complete: () => void
  /** Open the settings panel directly on one registered section. */
  openSection: (id: string) => void
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar.settings' (client-ui-settings-general), so it exists while that entry is mounted",occupants:["client-ui-settings-models WelcomeNotice id 'welcome-notice'","client-ui-settings-models DeepSeekOnboardingDialog id 'deepseek-official'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('settings.onboarding', () => ctx.slots.register(
      { name: 'settings.onboarding', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-settings/src/client/contract/slots.ts:94"},{key:"settings.remoteConnection.content",kind:"single",scope:"root",summary:"Complete Remote connection panel with QR, login-link, and pairing approval state.",doc:`Complete Remote connection panel with QR, login-link, and pairing approval state.
Receives invitation and login-link selectors, their actions, and close().
useApproval(selector) exposes owner-access availability and decision outcomes; decide() and dismiss() manage them.
Replacing this panel hides all default sections; unloading restores their current state.`,registerOptions:[],ownerProps:[`/**
 * Owner share of a settings section entry. The shell owns modal visibility
 * and navigation; a section's data arrives through its own inject faces and
 * stores. \`close\` is the one shell affordance a section receives, for flows
 * that leave settings altogether (starting a session from a section) — the
 * onboarding coordinator's \`openSection\`/\`complete\` precedent, inverted.
 */
export interface SettingsSectionOwnerProps {
  /** Leave the page: close the settings panel, or on the Plugins page return to the view the page was opened from. */
  close: () => void
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"RemoteConnectionFace & LoginLinkFace & PairingInjected",declaredBy:"an entry in 'settings.section' (client-remote-connection), so it exists while that entry is mounted",occupants:["client-remote-connection RemoteConnectionSection"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('settings.remoteConnection.content', () => ctx.slots.register(
      { name: 'settings.remoteConnection.content' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/remote-connection/src/client/slots.ts:16"},{key:"settings.remoteConnection.extensions",kind:"list",scope:"root",summary:"Additional options rendered after the active Remote connection panel.",doc:`Additional options rendered after the active Remote connection panel.
Entries share its invitation, login-link, and owner-gated pairing state, actions, and close().
Replacing the panel does not replace these independently ordered entries.`,registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/**
 * Owner share of a settings section entry. The shell owns modal visibility
 * and navigation; a section's data arrives through its own inject faces and
 * stores. \`close\` is the one shell affordance a section receives, for flows
 * that leave settings altogether (starting a session from a section) — the
 * onboarding coordinator's \`openSection\`/\`complete\` precedent, inverted.
 */
export interface SettingsSectionOwnerProps {
  /** Leave the page: close the settings panel, or on the Plugins page return to the view the page was opened from. */
  close: () => void
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"RemoteConnectionFace & LoginLinkFace & PairingInjected",declaredBy:"an entry in 'settings.section' (client-remote-connection), so it exists while that entry is mounted",occupants:["client-remote-connection DeviceSection id 'devices'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('settings.remoteConnection.extensions', () => ctx.slots.register(
      { name: 'settings.remoteConnection.extensions', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/remote-connection/src/client/slots.ts:27"},{key:"settings.section",kind:"list",scope:"root",summary:"One settings page per list entry, rendered through the `settings.section.view` Factory.",doc:"One settings page per list entry, rendered through the\n`settings.section.view` Factory. Settings lists every entry in its\nnavigation; the Plugins page also shows an entry on the listed bundle row\n(or bundle) whose module is the registering package, when that row (or\nbundle) registers no configuration of its own. Registrant options carry the nav\nidentity: `id` (section key, drives `only` filtering), `order` (nav\nposition), `label` (registrant-localized display text, usually a thunk\nthat each projection re-reads on locale change). An entry renders\nwherever a caller renders `settings.section.view` with its id.\nGeneral Settings hosts the `settings.general.group` list; each group\nowns its content and any child preference slots.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/**
 * Owner share of a settings section entry. The shell owns modal visibility
 * and navigation; a section's data arrives through its own inject faces and
 * stores. \`close\` is the one shell affordance a section receives, for flows
 * that leave settings altogether (starting a session from a section) — the
 * onboarding coordinator's \`openSection\`/\`complete\` precedent, inverted.
 */
export interface SettingsSectionOwnerProps {
  /** Leave the page: close the settings panel, or on the Plugins page return to the view the page was opened from. */
  close: () => void
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"factory 'settings.section.view' (client-ui-settings-general), so it exists while that definition is registered",occupants:["client-remote-connection RemoteConnectionSettings id 'remote-connection'","client-ui-agent-preset AgentPresetSection id 'agent-presets'","client-ui-settings-account AccountSection id 'account'","client-ui-settings-general GeneralSection id 'general'","client-ui-settings-models ModelsSection id 'models'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('settings.section', () => ctx.slots.register(
      { name: 'settings.section', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-settings/src/client/contract/slots.ts:75"},{key:"settings.section.icon",kind:"list",scope:"root",summary:"Optional navigation icons addressed by the matching settings.section id.",doc:`Optional navigation icons addressed by the matching settings.section id.
The registration id must equal the target section's id; unmatched ids
never render. The icon's label option is not displayed.
The shell owns the button and label and keeps its default glyph when
no icon is registered for that id.`,registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Icon presentation supplied by the settings navigation row. */
export interface SettingsSectionIconOwnerProps {
  /** Requested square edge in pixels. */
  size: number
  /** Whether this section is selected. */
  active: boolean
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar.settings' (client-ui-settings-general), so it exists while that entry is mounted",occupants:[],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('settings.section.icon', () => ctx.slots.register(
      { name: 'settings.section.icon', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-settings/src/client/contract/slots.ts:83"},{key:"settings.trigger",kind:"single",scope:"root",summary:"The sidebar-foot trigger row content: icon + label, supplied as slot content (the accessible name comes from the content — rail state renders the label visually hidden).",doc:`The sidebar-foot trigger row content: icon + label, supplied as slot
content (the accessible name comes from the content — rail state
renders the label visually hidden). The shell renders the button
chrome and owns open state. Absent contribution degrades to an
icon-only button without an accessible name (broken-composition state;
the shipped composition always registers the seat).`,registerOptions:[],ownerProps:[`/** Owner share of the trigger content seat: the sidebar column state. */
export interface SettingsTriggerOwnerProps {
  /** Whether the sidebar renders wide content (false = 56px rail, icon only). */
  wide: boolean
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar.settings' (client-ui-settings-general), so it exists while that entry is mounted",occupants:["client-ui-settings-general TriggerContent"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('settings.trigger', () => ctx.slots.register(
      { name: 'settings.trigger' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-settings/src/client/contract/slots.ts:43"},{key:"shell.bottom",kind:"single",scope:"root",summary:"Full-width bottom content below all three columns.",doc:`Full-width bottom content below all three columns. Its rendered height
reduces the columns' available height; empty content reserves no space.
The occupant owns its height, visibility, and controls. It receives no
Session binding and remains mounted across main-panel navigation.`,registerOptions:[],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'root' (client-ui-layout), so it exists while that entry is mounted",occupants:["experimental-inspector InspectorPage"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('shell.bottom', () => ctx.slots.register(
      { name: 'shell.bottom' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-layout/src/client/index.ts:93"},{key:"shell.leading",kind:"single",scope:"root",summary:"Window-chrome seat at the frame's top-left, over every main panel.",doc:`Window-chrome seat at the frame's top-left, over every main panel.
Mounted for narrow drawers and collapsed macOS desktop sidebars. macOS
traffic lights sit before it outside native fullscreen; browser controls
start at the frame edge.
OCCUPIED by ui-sidebar's reopen/New Session controls.

While the seat is mounted the frame publishes
\`--dsh-frame-leading-clearance\` (the inline inset the seat's band
occupies, measured from the frame's left edge); a main panel whose
content reaches the top-left corner pads by it so nothing lands under
the lights or the controls.`,registerOptions:[],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'root' (client-ui-layout), so it exists while that entry is mounted",occupants:["client-ui-sidebar HeaderLeadingControls"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('shell.leading', () => ctx.slots.register(
      { name: 'shell.leading' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-layout/src/client/index.ts:118"},{key:"shell.overlay",kind:"list",scope:"root",summary:"Frame-wide floating layer, above every column and outside their scroll containers.",doc:`Frame-wide floating layer, above every column and outside their scroll
containers. Deliberately generic and unowned by any feature: a badge, a
toast stack or a status pill all belong here, and entries order among
themselves. The layer itself is click-through — entries opt back into
pointer events — so an occupant never blocks the app underneath.

This is the additive seat for a frame-wide surface of your own: a fresh
\`id\` is added beside the shipped entries instead of replacing them.`,registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'root' (client-ui-layout), so it exists while that entry is mounted",occupants:["deepseek-chat-import ImportToast id 'deepseek-chat-import.failure'","client-remote-connection DeviceLogoutToast id 'remote-connection-device-logout'","client-remote-connection LoginLinkToast id 'remote-connection-copy'","client-remote-connection PairingToast id 'remote-connection-pairing-notice'","client-ui-agent-team TeamDisableConfirmation id 'agent-team.disable'","client-ui-chat QuotaNoticeHost id 'chat.quota-notice'","client-ui-connector-account ConnectorAccountToastEntry id 'connector-account.notice'","client-ui-context-menu MenuOverlay id 'context-menu'","client-ui-file-drag FileDragFeedback id 'file-drag.feedback'","client-ui-open-in-app OpenInAppToast id 'open-in-app.toast'","client-ui-plugin-manager PluginRefreshToast id 'plugin-manager.refresh-toast'","client-ui-plugin-recommendations FailureToast id 'plugin-recommendations.failure'","client-ui-reference SessionDropZone id 'reference.session-drop'","client-ui-schedule ScheduleDeleteToast id 'schedule.delete-toast'","client-ui-settings-account DesktopOnboardingEntry id 'desktop-onboarding'","client-ui-settings-account AccountPlatformHost id 'account.platform-page'","client-ui-settings-general DesktopChannelToast id 'desktop-channel-toast'","client-ui-settings-general HostReleasePrompt id 'host-release-change'","client-ui-settings-session-log UploadToast id 'session-log-upload-toast'","client-ui-shortcuts ShortcutReference id 'shortcuts'","client-ui-subagent SessionDropZone id 'subagent.session-drop'","client-ui-workspace SessionRenameDialog id 'workspace.session-rename'","client-ui-workspace SessionArchiveConfirmDialog id 'workspace.session-archive'","client-ui-workspace RowActionToast id 'workspace.row-toast'","client-ui-workspace EditProjectDialog id 'workspace.edit-project'","app-cast FloatLayer id 'app-cast'","cua PermissionToast id 'cua-permission-outcome'","client-ui-connectors AddServerDialog id 'connectors.add-server'","client-ui-connectors ImportServersOverlay id 'connectors.import-servers'","client-ui-connectors StdioEnableConfirmation id 'connectors.stdio-confirm'","client-ui-connectors CustomServersFailureToast id 'connectors.failure'","experimental-client-ui-forge ActionToast id 'forge-panel.toast'","client-ui-im-connector BotsToast id 'im-connector.toast'","client-ui-office-frame-forwarding RetainedViews id 'office.retained-views'","client-ui-sidechat SidechatToast id 'sidechat.notice'","client-ui-worktree WorktreeToast id 'worktree-ui.toast'","experimental-inspector InspectorLauncher","session-auto-resume RecoveryCard id 'session-auto-resume.card'","session-log-export SessionMarkdownCopyToast id 'session-log-download.copy-toast'","session-log-export SessionLogDownloadDialog id 'session-log-download'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('shell.overlay', () => ctx.slots.register(
      { name: 'shell.overlay', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-layout/src/client/index.ts:104"},{key:"shell.quota-notice",kind:"chain",scope:"root",summary:"Frame-wide quota notice chain.",doc:`Frame-wide quota notice chain. The Chat-owned host in \`shell.overlay\`
offers the one live notice; the first entry whose selector claims its
code takes over the surface, and the all-decline case renders the host's
generic warning Toast. The host lives outside the Chat panel, so a notice
survives switching or closing the panel that reported it.`,registerOptions:[{name:"select",requirement:"required",type:"(owner) => unknown | null",doc:"Pure routing selector. Entries are tried in ascending order; the first non-null result wins and arrives as the component's `matched` prop. All-null falls through to the owner's fallback."}],ownerProps:[`/** Owner currency of one quota notice offered to the frame-wide chain. */
export interface QuotaNoticeOwnerProps {
  /** Stable failure code retained in the Session log. */
  code: QuotaNoticeCode
  /** Provider-neutral notice copy in the active locale. */
  message: string
  /** Take the notice down. */
  dismiss: () => void
  /**
   * Prevent later quota failures from replacing this notice. Dismissal clears
   * all holds; releasing the last hold resumes future notices without replay.
   * Callers must release on unmount.
   * @returns idempotent release that cannot clear another hold.
   */
  keepOpen: () => () => void
}`],ownerPropsReferences:["QuotaNoticeCode"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'shell.overlay' (client-ui-chat), so it exists while that entry is mounted",occupants:["client-ui-settings-account AccountQuotaNotice"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('shell.quota-notice', () => ctx.slots.register(
      { name: 'shell.quota-notice', select: owner => null },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-chat/src/client/contract/slots.ts:537"},{key:"sidebar",kind:"single",scope:"root",summary:"The whole left column.",doc:`The whole left column. OCCUPIED by ui-sidebar's SidebarRoot, which
declares the workspace and settings seats inside it — registering here
replaces the navigation column outright rather than adding to it, and
the seats it declares disappear with it. To add something to the
sidebar, register into one of those inner seats instead.

The occupant receives the frame's collapsed state, width and drawer mode.
Drawer content stays mounted while hidden; other browser columns retain
a compact control rail while collapsed.`,registerOptions:[],ownerProps:[`/** Sidebar owner share: live column state from the frame's concession solve. */
export interface SidebarOwnerProps {
  /** True when closed; a drawer is hidden, while other browser columns retain a rail. */
  collapsed: boolean
  /** Rendered sidebar width in px; a hidden drawer retains its expanded width. */
  width: number
  /** Present the retained sidebar content as an overlay drawer. */
  drawer: boolean
  /**
   * True while the frame eases its column tracks after a collapse, expand, or fold change, and false during a
   * resize drag or a viewport change; a sidebar that sets its own width eases it on the same curve meanwhile.
   */
  animating: boolean
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'root' (client-ui-layout), so it exists while that entry is mounted",occupants:["client-ui-sidebar SidebarRoot"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar', () => ctx.slots.register(
      { name: 'sidebar' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-layout/src/client/index.ts:67"},{key:"sidebar.brand.mark",kind:"single",scope:"root",summary:"Brand mark rendered in the expanded brand row and collapsed rail.",doc:"Brand mark rendered in the expanded brand row and collapsed rail.\nDeclared by this package's `sidebar` entry; deployments may replace\nthe shell's fish fallback without replacing the surrounding controls.",registerOptions:[],ownerProps:[`/** Geometry supplied to the sidebar brand-mark occupant. */
export interface SidebarBrandMarkOwnerProps {
  /** Requested square edge in pixels. */
  size: number
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar' (client-ui-sidebar), so it exists while that entry is mounted",occupants:["client-ui-brand-official OfficialBrandMark","experimental-liveshare ViewerBrandMark"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.brand.mark', () => ctx.slots.register(
      { name: 'sidebar.brand.mark' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-sidebar/src/client/contract/slots.ts:43"},{key:"sidebar.brand.name",kind:"single",scope:"root",summary:"Brand name rendered beside the expanded mark.",doc:"Brand name rendered beside the expanded mark. Declared by this\npackage's `sidebar` entry; the shell supplies a generic text fallback.",registerOptions:[],ownerProps:[`/** Empty owner share for the sidebar brand-name occupant. */
export interface SidebarBrandNameOwnerProps {
  /** Marker field: the occupant owns its own content and width. */
  children?: never
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar' (client-ui-sidebar), so it exists while that entry is mounted",occupants:["client-ui-brand-official OfficialBrandName","experimental-liveshare ViewerBrandName"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.brand.name', () => ctx.slots.register(
      { name: 'sidebar.brand.name' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-sidebar/src/client/contract/slots.ts:48"},{key:"sidebar.chat.conversation",kind:"single",scope:"session",summary:"Session-scoped Conversation occurrence hosted by one Sidebar chat tab.",doc:"Session-scoped Conversation occurrence hosted by one Sidebar chat tab.",registerOptions:[],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"SidebarChatInjected",declaredBy:"an entry in 'sidebar.right.pane.tab' (client-ui-subagent), so it exists while that entry is mounted",occupants:["client-ui-subagent ConversationSlotPanel"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.chat.conversation', () => ctx.slots.register(
      { name: 'sidebar.chat.conversation' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-subagent/src/client/sidebar-chat/index.tsx:45"},{key:"sidebar.footer.action",kind:"list",scope:"root",summary:"Optional actions beside Settings at the sidebar foot.",doc:`Optional actions beside Settings at the sidebar foot. Declared by this
package's 'sidebar' entry; each action receives only the column state.`,registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Owner share of an action rendered beside Settings at the sidebar foot. */
export interface SidebarFooterActionOwnerProps {
  /** Whether the sidebar renders wide content (false = 56px rail). */
  wide: boolean
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar' (client-ui-sidebar), so it exists while that entry is mounted",occupants:["client-ui-cordis CordisPanel id 'cordis-panel'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register(
      { name: 'sidebar.footer.action', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-sidebar/src/client/contract/slots.ts:89"},{key:"sidebar.panellist",kind:"list",scope:"root",summary:"Global panel icons.",doc:`Global panel icons. Each list id addresses the matching main panel;
the sidebar owns the button and resolves its label from list metadata.`,registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Icon presentation supplied by the global panel row. */
export interface SidebarPanelIconOwnerProps {
  /** Requested square edge in pixels. */
  size: number
  /** Whether this panel is selected in the main column. */
  active: boolean
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"factory 'sidebar.panel.icon' (client-ui-sidebar), so it exists while that definition is registered",occupants:["client-ui-plugin-manager PluginsPanelIcon","client-ui-schedule TaskManagerIcon","experimental-client-ui-forge ReviewNavIcon","client-ui-im-connector BotsIcon"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.panellist', () => ctx.slots.register(
      { name: 'sidebar.panellist', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-sidebar/src/client/contract/slots.ts:53"},{key:"sidebar.panellist.actions",kind:"list",scope:"root",summary:"Rows of the panel list's More menu; the sidebar shows More only while this list has registrations.",doc:"Rows of the panel list's More menu; the sidebar shows More only while this list has registrations.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Owner share of the panel list's More menu rows. */
export interface SidebarPanelActionsOwnerProps {
  /** Customizable panels in registration order; Plugins is never listed. */
  readonly entries: readonly SidebarPanelActionEntry[]
  /**
   * Open a panel without changing its pin state.
   * @param id - Listed panel id.
   */
  readonly onOpen: (id: string) => void
  /**
   * Show (true) or unpin (false) a panel launcher.
   * @param id - Listed panel id.
   * @param pinned - Whether the launcher shows in the sidebar.
   */
  readonly onPinnedChange: (id: string, pinned: boolean) => void
  /** Close the More menu. */
  readonly onDismiss: () => void
}`],ownerPropsReferences:["SidebarPanelActionEntry"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar' (client-ui-sidebar), so it exists while that entry is mounted",occupants:["client-ui-entry-customization EntryMenuContent id 'entry-customization'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.panellist.actions', () => ctx.slots.register(
      { name: 'sidebar.panellist.actions', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-sidebar/src/client/contract/slots.ts:63"},{key:"sidebar.panellist.trailing",kind:"list",scope:"root",summary:"Non-interactive inline content at the end of a panel's navigation row, registered with the panel's id, such as a count.",doc:`Non-interactive inline content at the end of a panel's navigation row, registered with the panel's id, such as a
count. The expanded row lays it out after its title, before the space its unpin action takes, so a row without
content keeps its full title width; the collapsed rail shows it over the icon's top trailing corner. It renders
inside the row's button: its text describes that button for assistive technology, so decorative parts are
\`aria-hidden\`, and it holds no interactive elements.`,registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Row state supplied to a panel's trailing content. */
export interface SidebarPanelTrailingOwnerProps {
  /** Whether the sidebar is expanded; the collapsed rail leaves room for a mark of a few pixels only. */
  wide: boolean
  /** Whether this panel is selected in the main column. */
  active: boolean
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"factory 'sidebar.panel.trailing' (client-ui-sidebar), so it exists while that definition is registered",occupants:["experimental-client-ui-forge ReviewNavCount"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.panellist.trailing', () => ctx.slots.register(
      { name: 'sidebar.panellist.trailing', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-sidebar/src/client/contract/slots.ts:61"},{key:"sidebar.right.pane.tab",kind:"keyed",scope:"session",summary:"One tab's body, dispatched with the `id` of the type in force for `tab.kind`.",doc:"One tab's body, dispatched with the `id` of the type in force for\n`tab.kind`. A tab type registers here under its definition's `id` and\nreceives every tab of that kind, in every pane, docked or floating. A kind\nwith no type in force renders the owner's \"nothing can view this\" notice\nrather than an empty pane.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"open: any string the owner dispatches (no compile-time key set), none are taken yet",hookContext:"TabHookContext",slotInject:"SidebarRightTabInjected",declaredBy:"an entry in 'rightbar.session' (client-ui-sidebar-right), so it exists while that entry is mounted",occupants:["client-ui-deliverables ReviewTab","client-ui-plan PlanPreview","client-ui-schedule ScheduleTaskTab","client-ui-sidebar-browser BrowserBody","client-ui-sidebar-documentpreview TextPreview","client-ui-sidebar-documentpreview SummaryPreview","client-ui-sidebar-files FilesBody","client-ui-sidebar-right GuideBody","client-ui-sidebar-terminal LazyTerminalBody","client-ui-subagent SidebarChatTab","experimental-client-ui-forge ChangesTab","experimental-client-ui-forge ReviewTabBody","client-ui-sidechat SidechatTab","experimental-session-inspector SessionInspectorView","timeline Panel"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register(
      { name: 'sidebar.right.pane.tab', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-sidebar-right/src/client/contract/slots.ts:43"},{key:"sidebar.right.pane.tab.title",kind:"keyed",scope:"session",summary:"A tab's title as its chip (and a floating panel's header) shows it, dispatched with the same key and information hook as the body.",doc:`A tab's title as its chip (and a floating panel's header) shows it,
dispatched with the same key and information hook as the body. A type with a
live title — a terminal named after its shell, a chat after its first
line — registers here and reads its own store; one without registers
nothing and the chip shows the registry's \`title(address)\` text captured
at open time.`,registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"open: any string the owner dispatches (no compile-time key set), none are taken yet",hookContext:"TabHookContext",slotInject:"SidebarRightTabInjected",declaredBy:"an entry in 'rightbar.session' (client-ui-sidebar-right), so it exists while that entry is mounted",occupants:["client-ui-plan PlanTitle","client-ui-schedule ScheduleTaskTabTitle","client-ui-sidebar-browser BrowserTitle","client-ui-sidebar-documentpreview TextTitle","client-ui-sidebar-documentpreview SummaryTitle","client-ui-sidebar-files FilesTitle","client-ui-sidebar-right GuideTitle","client-ui-sidebar-terminal TerminalTitle","experimental-client-ui-forge ChangesTabTitle","experimental-client-ui-forge ReviewTabTitle","client-ui-sidechat SidechatTitle"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.right.pane.tab.title', () => ctx.slots.register(
      { name: 'sidebar.right.pane.tab.title', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-sidebar-right/src/client/contract/slots.ts:57"},{key:"sidebar.right.tab.document",kind:"keyed",scope:"session",summary:"Document body selected by a registered implementation id.",doc:"Document body selected by a registered implementation id.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[`/** Content and viewing inputs shared by document bodies and nested PDF presentation. */
export interface DocumentBodyOwner {
  /** Observe a file read by this renderer. @param address - complete file resource address. */
  readonly addResource: (address: string) => void
  /** Replace this renderer's dependencies. @param addresses - complete file resource addresses. */
  readonly setResources: (addresses: readonly string[]) => void
  /** Original file address, also readable through the standard useResource hook. */
  readonly resourceAddress: string
  /** Ordinary file content or a renderer-owned loading request; text accumulates until eof. */
  readonly content: DocumentContent
  /** The document toolbar's current wrapping preference. */
  readonly wrap: boolean
  /**
   * Report a renderer-owned scrollport; passing \`null\` restores the shared body.
   * @param scrollport - scrolling element, or null on unmount.
   * @param navigation - optional renderer-owned line reveal and scroll restoration; absent uses DOM rows and writes scrollTop directly.
   */
  readonly scrollportRef: (scrollport: HTMLElement | null, navigation?: DocumentScrollNavigation) => void
}`],ownerPropsReferences:["DocumentContent","DocumentScrollNavigation"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"open: any string the owner dispatches (no compile-time key set), none are taken yet",hookContext:"UseSidebarRightTabInfo",slotInject:"{ hooks: { tabInfo: SlotHookFactory<'sidebar.right.tab.document', UseSidebarRightTabInfo> } }",declaredBy:"an entry in 'sidebar.right.pane.tab' (client-ui-sidebar-documentpreview), so it exists while that entry is mounted",occupants:["client-ui-sidebar-documentpreview CodeBody","client-ui-sidebar-documentpreview LazyExcelBody","client-ui-sidebar-documentpreview HtmlBody","client-ui-sidebar-documentpreview ImageBody","client-ui-sidebar-documentpreview MarkdownBody","client-ui-sidebar-documentpreview OfficeBody","client-ui-sidebar-documentpreview LazyPdfBody","client-ui-sidebar-documentpreview TextBody"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.right.tab.document', () => ctx.slots.register(
      { name: 'sidebar.right.tab.document', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-sidebar-documentpreview/src/client/document/contract.ts:62"},{key:"sidebar.right.tab.document.action",kind:"keyed",scope:"session",summary:"Renderer-specific controls before the document toolbar's reload button.",doc:"Renderer-specific controls before the document toolbar's reload button.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[`/**
 * Ordinary file contents, or a request for the selected renderer to load its content.
 * Byte arrays are transient UI input, never persisted layout or Session data.
 */
export type DocumentContent =
  | { readonly kind: 'text'; readonly text: string; readonly pages: readonly DocumentTextPage[]; readonly eof: boolean }
  | { readonly kind: 'bytes'; readonly data: Uint8Array<ArrayBuffer> }
  | {
    readonly kind: 'renderer'
    /** Changes on reload or implementation replacement; retained contents belong to one revision. */
    readonly revision: number
    /** Report the displayed source version; stale revisions cannot update the owner. @param version - loaded source version. */
    readonly loaded: (version: string) => void
    /** End a failed load; a later file change can start another revision. */
    readonly failed: () => void
    /** Cancel the current load and start a new revision. */
    readonly reload: () => void
  }`],ownerPropsReferences:["DocumentTextPage"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"open: any string the owner dispatches (no compile-time key set), none are taken yet",hookContext:"UseSidebarRightTabInfo",slotInject:"{ hooks: { tabInfo: SlotHookFactory<'sidebar.right.tab.document', UseSidebarRightTabInfo> } }",declaredBy:"an entry in 'sidebar.right.pane.tab' (client-ui-sidebar-documentpreview), so it exists while that entry is mounted",occupants:["client-ui-sidebar-documentpreview OfficeFontAction","client-ui-sidebar-documentpreview PdfPageNoticeAction"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.right.tab.document.action', () => ctx.slots.register(
      { name: 'sidebar.right.tab.document.action', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-sidebar-documentpreview/src/client/document/contract.ts:102"},{key:"sidebar.right.tab.document.actions",kind:"list",scope:"session",summary:"Header toolbar contributions acting on the previewed file, rendered after the preview's own controls once the file's Host path is known.",doc:`Header toolbar contributions acting on the previewed file, rendered
after the preview's own controls once the file's Host path is known.`,registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar.right.pane.tab' (client-ui-sidebar-documentpreview), so it exists while that entry is mounted",occupants:["client-ui-open-in-app OpenPathAction id 'open-in-app'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.right.tab.document.actions', () => ctx.slots.register(
      { name: 'sidebar.right.tab.document.actions', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-sidebar-documentpreview/src/client/document/contract.ts:77"},{key:"sidebar.right.tab.document.office.native",kind:"single",scope:"session",summary:"Optional Desktop renderer for DOCX, XLSX, and PPTX sources.",doc:`Optional Desktop renderer for DOCX, XLSX, and PPTX sources. The owner renders the format-specific fallback itself:
without a registration, for other formats, and after the renderer reports that native rendering cannot open
or stopped rendering after opening.`,registerOptions:[],ownerProps:[`/** Inputs of the optional native Office renderer; the document preview keeps the format-specific fallback. */
export interface OfficeNativeOwner extends Pick<DocumentBodyOwner, 'resourceAddress' | 'content'> {
  /**
   * Report that native rendering of this owner's content revision cannot open or stopped rendering after opening; call
   * it from an event or failure callback, never during render. The owner replaces this slot with the format-specific
   * fallback until the content revision changes, including through reload. Calls for a superseded revision or a closed
   * tab are ignored. The reference stays stable for one tab occurrence and revision.
   */
  readonly onNativeUnavailable: () => void
}`],ownerPropsReferences:["DocumentBodyOwner"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"UseSidebarRightTabInfo",slotInject:"{ hooks: { tabInfo: SlotHookFactory<'sidebar.right.tab.document', UseSidebarRightTabInfo> } }",declaredBy:"an entry in 'sidebar.right.tab.document' (client-ui-sidebar-documentpreview), so it exists while that entry is mounted",occupants:["client-ui-office-frame-forwarding Preview"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.right.tab.document.office.native', () => ctx.slots.register(
      { name: 'sidebar.right.tab.document.office.native' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-sidebar-documentpreview/src/client/office/OfficeBody.tsx:51"},{key:"sidebar.right.tab.document.office.native.action",kind:"single",scope:"session",summary:"Native controls alongside the shared document reload action.",doc:"Native controls alongside the shared document reload action.",registerOptions:[],ownerProps:[`/**
 * Ordinary file contents, or a request for the selected renderer to load its content.
 * Byte arrays are transient UI input, never persisted layout or Session data.
 */
export type DocumentContent =
  | { readonly kind: 'text'; readonly text: string; readonly pages: readonly DocumentTextPage[]; readonly eof: boolean }
  | { readonly kind: 'bytes'; readonly data: Uint8Array<ArrayBuffer> }
  | {
    readonly kind: 'renderer'
    /** Changes on reload or implementation replacement; retained contents belong to one revision. */
    readonly revision: number
    /** Report the displayed source version; stale revisions cannot update the owner. @param version - loaded source version. */
    readonly loaded: (version: string) => void
    /** End a failed load; a later file change can start another revision. */
    readonly failed: () => void
    /** Cancel the current load and start a new revision. */
    readonly reload: () => void
  }`],ownerPropsReferences:["DocumentTextPage"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"UseSidebarRightTabInfo",slotInject:"{ hooks: { tabInfo: SlotHookFactory<'sidebar.right.tab.document', UseSidebarRightTabInfo> } }",declaredBy:"an entry in 'sidebar.right.tab.document.action' (client-ui-sidebar-documentpreview), so it exists while that entry is mounted",occupants:["client-ui-office-frame-forwarding PresentationAction"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.right.tab.document.office.native.action', () => ctx.slots.register(
      { name: 'sidebar.right.tab.document.office.native.action' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-sidebar-documentpreview/src/client/office/OfficeBody.tsx:31"},{key:"sidebar.right.tab.document.office.pdf",kind:"keyed",scope:"session",summary:"PDF presentation supplied with Office-owned converted bytes.",doc:"PDF presentation supplied with Office-owned converted bytes.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[`/** Content and viewing inputs shared by document bodies and nested PDF presentation. */
export interface DocumentBodyOwner {
  /** Observe a file read by this renderer. @param address - complete file resource address. */
  readonly addResource: (address: string) => void
  /** Replace this renderer's dependencies. @param addresses - complete file resource addresses. */
  readonly setResources: (addresses: readonly string[]) => void
  /** Original file address, also readable through the standard useResource hook. */
  readonly resourceAddress: string
  /** Ordinary file content or a renderer-owned loading request; text accumulates until eof. */
  readonly content: DocumentContent
  /** The document toolbar's current wrapping preference. */
  readonly wrap: boolean
  /**
   * Report a renderer-owned scrollport; passing \`null\` restores the shared body.
   * @param scrollport - scrolling element, or null on unmount.
   * @param navigation - optional renderer-owned line reveal and scroll restoration; absent uses DOM rows and writes scrollTop directly.
   */
  readonly scrollportRef: (scrollport: HTMLElement | null, navigation?: DocumentScrollNavigation) => void
}`],ownerPropsReferences:["DocumentContent","DocumentScrollNavigation"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"open: any string the owner dispatches (no compile-time key set), none are taken yet",hookContext:"UseSidebarRightTabInfo",slotInject:"{ hooks: { tabInfo: SlotHookFactory<'sidebar.right.tab.document', UseSidebarRightTabInfo> } }",declaredBy:"an entry in 'sidebar.right.tab.document' (client-ui-sidebar-documentpreview), so it exists while that entry is mounted",occupants:["client-ui-sidebar-documentpreview LazyPdfBody"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.right.tab.document.office.pdf', () => ctx.slots.register(
      { name: 'sidebar.right.tab.document.office.pdf', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-sidebar-documentpreview/src/client/office/OfficeBody.tsx:67"},{key:"sidebar.right.tab.document.office.pdf.action",kind:"keyed",scope:"session",summary:"PDF preview warnings forwarded into the Office toolbar beside missing-font notices.",doc:"PDF preview warnings forwarded into the Office toolbar beside missing-font notices.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[`/**
 * Ordinary file contents, or a request for the selected renderer to load its content.
 * Byte arrays are transient UI input, never persisted layout or Session data.
 */
export type DocumentContent =
  | { readonly kind: 'text'; readonly text: string; readonly pages: readonly DocumentTextPage[]; readonly eof: boolean }
  | { readonly kind: 'bytes'; readonly data: Uint8Array<ArrayBuffer> }
  | {
    readonly kind: 'renderer'
    /** Changes on reload or implementation replacement; retained contents belong to one revision. */
    readonly revision: number
    /** Report the displayed source version; stale revisions cannot update the owner. @param version - loaded source version. */
    readonly loaded: (version: string) => void
    /** End a failed load; a later file change can start another revision. */
    readonly failed: () => void
    /** Cancel the current load and start a new revision. */
    readonly reload: () => void
  }`],ownerPropsReferences:["DocumentTextPage"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"open: any string the owner dispatches (no compile-time key set), none are taken yet",hookContext:"UseSidebarRightTabInfo",slotInject:"{ hooks: { tabInfo: SlotHookFactory<'sidebar.right.tab.document', UseSidebarRightTabInfo> } }",declaredBy:"an entry in 'sidebar.right.tab.document.action' (client-ui-sidebar-documentpreview), so it exists while that entry is mounted",occupants:["client-ui-sidebar-documentpreview PdfPageNoticeAction"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.right.tab.document.office.pdf.action', () => ctx.slots.register(
      { name: 'sidebar.right.tab.document.office.pdf.action', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-sidebar-documentpreview/src/client/office/OfficeBody.tsx:39"},{key:"sidebar.right.tab.document.office.spreadsheet",kind:"keyed",scope:"session",summary:"Browser workbook presentation used after native rendering fails.",doc:"Browser workbook presentation used after native rendering fails.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[`/** Content and viewing inputs shared by document bodies and nested PDF presentation. */
export interface DocumentBodyOwner {
  /** Observe a file read by this renderer. @param address - complete file resource address. */
  readonly addResource: (address: string) => void
  /** Replace this renderer's dependencies. @param addresses - complete file resource addresses. */
  readonly setResources: (addresses: readonly string[]) => void
  /** Original file address, also readable through the standard useResource hook. */
  readonly resourceAddress: string
  /** Ordinary file content or a renderer-owned loading request; text accumulates until eof. */
  readonly content: DocumentContent
  /** The document toolbar's current wrapping preference. */
  readonly wrap: boolean
  /**
   * Report a renderer-owned scrollport; passing \`null\` restores the shared body.
   * @param scrollport - scrolling element, or null on unmount.
   * @param navigation - optional renderer-owned line reveal and scroll restoration; absent uses DOM rows and writes scrollTop directly.
   */
  readonly scrollportRef: (scrollport: HTMLElement | null, navigation?: DocumentScrollNavigation) => void
}`],ownerPropsReferences:["DocumentContent","DocumentScrollNavigation"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"open: any string the owner dispatches (no compile-time key set), already taken: @deepseek-ai/dsh-client-ui-sidebar-documentpreview/office",hookContext:"UseSidebarRightTabInfo",slotInject:"{ hooks: { tabInfo: SlotHookFactory<'sidebar.right.tab.document', UseSidebarRightTabInfo> } }",declaredBy:"an entry in 'sidebar.right.tab.document' (client-ui-sidebar-documentpreview), so it exists while that entry is mounted",occupants:["client-ui-sidebar-documentpreview LazyExcelBody key '@deepseek-ai/dsh-client-ui-sidebar-documentpreview/office'"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.right.tab.document.office.spreadsheet', () => ctx.slots.register(
      { name: 'sidebar.right.tab.document.office.spreadsheet', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-sidebar-documentpreview/src/client/office/OfficeBody.tsx:59"},{key:"sidebar.right.tab.document.unpreviewable",kind:"list",scope:"session",summary:"Empty-state contributions for a file this preview cannot render, offered where Retry would stand once the file's Host path is known.",doc:`Empty-state contributions for a file this preview cannot render,
offered where Retry would stand once the file's Host path is known.`,registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar.right.pane.tab' (client-ui-sidebar-documentpreview), so it exists while that entry is mounted",occupants:["client-ui-open-in-app OpenPathEmptyAction id 'open-in-app'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.right.tab.document.unpreviewable', () => ctx.slots.register(
      { name: 'sidebar.right.tab.document.unpreviewable', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-sidebar-documentpreview/src/client/document/contract.ts:91"},{key:"sidebar.right.tab.files.actions",kind:"list",scope:"session",summary:"Workspace directory actions after the `files` page's reload control.",doc:"Workspace directory actions after the `files` page's reload control.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar.right.pane.tab' (client-ui-sidebar-files), so it exists while that entry is mounted",occupants:["client-ui-open-in-app OpenInAppAction id 'open-in-app'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.right.tab.files.actions', () => ctx.slots.register(
      { name: 'sidebar.right.tab.files.actions', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-sidebar-files/src/client/index.ts:46"},{key:"sidebar.right.tab.guide",kind:"chain",scope:"session",summary:"The guide tab's body.",doc:`The guide tab's body. Selectors run in chain order and the first
non-declining entry replaces the shipped guide entirely; with no entry, or
with every entry declining, the shipped guide renders.`,registerOptions:[{name:"select",requirement:"required",type:"(owner) => unknown | null",doc:"Pure routing selector. Entries are tried in ascending order; the first non-null result wins and arrives as the component's `matched` prop. All-null falls through to the owner's fallback."}],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"UseSidebarRightTabInfo",slotInject:"{ hooks: { tabInfo: SlotHookFactory<'sidebar.right.tab.guide', UseSidebarRightTabInfo> } }",declaredBy:"an entry in 'sidebar.right.pane.tab' (client-ui-sidebar-right), so it exists while that entry is mounted",occupants:[],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.right.tab.guide', () => ctx.slots.register(
      { name: 'sidebar.right.tab.guide', select: owner => null },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-sidebar-right/src/client/contract/slots.ts:68"},{key:"sidebar.right.tab.guide.actions",kind:"list",scope:"root",summary:"Rows of the guide's More menu; the guide shows More only while this list has registrations.",doc:"Rows of the guide's More menu; the guide shows More only while this list has registrations.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Owner share of the guide's More menu rows. */
export interface SidebarRightGuideActionsOwnerProps {
  /** Guide cards in registry order; cards of kind \`files\` are never listed. */
  readonly entries: readonly SidebarRightGuideActionEntry[]
  /**
   * Open a card's tab type in the guide's place without changing its pin state.
   * @param id - Listed card id.
   */
  readonly onOpen: (id: string) => void
  /**
   * Show (true) or unpin (false) a guide card.
   * @param id - Listed card id.
   * @param pinned - Whether the card shows on the guide.
   */
  readonly onPinnedChange: (id: string, pinned: boolean) => void
  /** Close the More menu. */
  readonly onDismiss: () => void
}`],ownerPropsReferences:["SidebarRightGuideActionEntry"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar.right.pane.tab' (client-ui-sidebar-right), so it exists while that entry is mounted",occupants:["client-ui-entry-customization EntryMenuContent id 'entry-customization'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.right.tab.guide.actions', () => ctx.slots.register(
      { name: 'sidebar.right.tab.guide.actions', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-sidebar-right/src/client/contract/slots.ts:75"},{key:"sidebar.right.tab.guide.entry",kind:"keyed",scope:"session",summary:"One provider's guide card, with the standard card as the owner's fallback.",doc:"One provider's guide card, with the standard card as the owner's fallback.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[`/** Resolved guide copy and entry identity supplied to a provider's card renderer. */
export interface SidebarRightGuideEntryOwnerProps {
  readonly entryId: string
  readonly kind: string
  readonly title: string
  readonly description?: string
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"open: any string the owner dispatches (no compile-time key set), none are taken yet",hookContext:"UseSidebarRightTabInfo",slotInject:"{ hooks: { tabInfo: SlotHookFactory<'sidebar.right.tab.guide.entry', UseSidebarRightTabInfo> } }",declaredBy:"an entry in 'sidebar.right.pane.tab' (client-ui-sidebar-right), so it exists while that entry is mounted",occupants:["client-ui-sidebar-terminal TerminalGuide","client-ui-sidechat SidechatGuideEntry"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.right.tab.guide.entry', () => ctx.slots.register(
      { name: 'sidebar.right.tab.guide.entry', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-sidebar-right/src/client/contract/slots.ts:77"},{key:"sidebar.right.tab.menu.item",kind:"list",scope:"session",summary:"Extra items at the end of one tab's actions menu, in registration order.",doc:`Extra items at the end of one tab's actions menu, in registration order.
Entries decide their own visibility from the tab they are given. Without a
registrant the menu shows only the kit's own layout actions.`,registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Owner share of one tab-menu item occurrence. */
export interface SidebarRightTabMenuOwnerProps {
  /** The tab whose menu is open. */
  tab: TabRecord
  /**
   * Dismiss the menu.
   *
   * An item that acts MUST call this: the menu is the kit's, and it closes on
   * its own actions only. An item that leaves it open leaves a menu floating
   * over content the action may have just replaced.
   */
  dismiss: () => void
}`],ownerPropsReferences:["TabRecord"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'contextMenu.content' (client-ui-sidebar-right), so it exists while that entry is mounted",occupants:[],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.right.tab.menu.item', () => ctx.slots.register(
      { name: 'sidebar.right.tab.menu.item', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-sidebar-right/src/client/contract/slots.ts:89"},{key:"sidebar.session.action",kind:"hoc",scope:"root",summary:"HOC layer around the inner content of the New-session row — the Tooltip and button the shell passes as `children`, rendered only while the Peer may create Sessions.",doc:"HOC layer around the inner content of the New-session row — the Tooltip\nand button the shell passes as `children`, rendered only while the Peer\nmay create Sessions. Each occupant can render `children` with its own\ncontrols. Forwarded content sits in `[data-slot-children=\"sidebar.session.action\"]`.\nAn occupant that adds nothing must return `children`; with no occupant\nthe content renders directly in the slot anchor.\nDeclared by this package's 'sidebar' entry.",registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your layer key. A fresh id adds a layer; reusing a shipped id replaces that layer. Your component may omit `children`, which replaces everything inside the layer."},{name:"key",requirement:"optional",type:"string",doc:"Dispatch key this layer serves; omitted, it serves every dispatch. Within one id, an exact-key layer replaces the wildcard layer for that key."},{name:"order",requirement:"optional",type:"number",doc:"Nesting position, ascending (default 0); the lowest order is the outermost layer. Render the `children` prop at most once."}],ownerProps:[`/** Owner share of the New-session row's HOC layer. */
export interface SidebarSessionActionOwnerProps {
  /** Whether the sidebar renders wide content (false = 56px rail). */
  wide: boolean
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar' (client-ui-sidebar), so it exists while that entry is mounted",occupants:[],replaceRisk:"wraps-owner-content",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.session.action', () => ctx.slots.register(
      { name: 'sidebar.session.action', id: 'my-layer', order: 100 },
      ({ children }) => React.createElement('div', null, children),
    ))
  },
}`,source:"packages/client/ui-sidebar/src/client/contract/slots.ts:99"},{key:"sidebar.session.row.hover",kind:"list",scope:"root",summary:"Section of the Session row's hover card between its relative time and its trailing status line.",doc:`Section of the Session row's hover card between its relative time and
its trailing status line. Mounted only while that card is open.`,registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/**
 * Owner share of the two Session-row schedule seats. Both receive only the
 * row's Session identity: the occupant reads that Session's own scheduled
 * tasks, and reading them activates nothing.
 */
export interface SessionRowScheduleOwnerProps {
  /** Session this row shows; the occupant addresses its own data by this id. */
  readonly sessionId: SessionId
}`],ownerPropsReferences:["SessionId"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar.workspaces' (client-ui-workspace), so it exists while that entry is mounted",occupants:["client-ui-schedule SessionScheduleHover id 'schedule-tasks'","experimental-client-ui-forge SessionHoverForge id 'forge-panel.row'","client-ui-worktree SessionHoverWorktree id 'worktree-ui.row'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.session.row.hover', () => ctx.slots.register(
      { name: 'sidebar.session.row.hover', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-workspace/src/client/contract/slots.ts:220"},{key:"sidebar.session.row.leading",kind:"list",scope:"root",summary:"Leading decoration of one Session row, in the 16px cell before the title that the row's own state dot otherwise occupies.",doc:`Leading decoration of one Session row, in the 16px cell before the title
that the row's own state dot otherwise occupies. A higher-priority state
(a pending interaction, a new message, live activity) replaces the seat
with that dot for the same row, so an occupant here never renders beside
a status dot and is mounted only by a row whose primary state is idle.
An archived row keeps that cell blank — neither its status dot nor this
seat renders there, and its live status appears on the hover card only.`,registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/**
 * Owner share of the two Session-row schedule seats. Both receive only the
 * row's Session identity: the occupant reads that Session's own scheduled
 * tasks, and reading them activates nothing.
 */
export interface SessionRowScheduleOwnerProps {
  /** Session this row shows; the occupant addresses its own data by this id. */
  readonly sessionId: SessionId
}`],ownerPropsReferences:["SessionId"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar.workspaces' (client-ui-workspace), so it exists while that entry is mounted",occupants:["client-ui-schedule SessionScheduleMark id 'schedule-mark'","experimental-liveshare ViewerForkMarker id 'liveshare.fork'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.session.row.leading', () => ctx.slots.register(
      { name: 'sidebar.session.row.leading', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-workspace/src/client/contract/slots.ts:206"},{key:"sidebar.session.row.trailing",kind:"list",scope:"root",summary:"Non-interactive icons after the row's time label, before its pin marker, in ascending `order`.",doc:`Non-interactive icons after the row's time label, before its pin marker,
in ascending \`order\`. On hover-capable devices, hidden while the row is
hovered, has keyboard focus on itself or its actions, or has an open menu.
Hoverless devices keep the icons beside the menu trigger. Blank Sessions
omit the slot. Occupants address their own data by Session id; they must not
bind or retain the Session.`,registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Owner share of the trailing icon list; rendering does not bind the Session. */
export interface SessionRowTrailingOwnerProps {
  /** Session this row shows. */
  readonly sessionId: SessionId
}`],ownerPropsReferences:["SessionId"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar.workspaces' (client-ui-workspace), so it exists while that entry is mounted",occupants:["experimental-client-ui-forge SessionRowForge id 'forge-panel.row'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.session.row.trailing', () => ctx.slots.register(
      { name: 'sidebar.session.row.trailing', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-workspace/src/client/contract/slots.ts:215"},{key:"sidebar.settings",kind:"single",scope:"root",summary:"The settings seat at the sidebar foot.",doc:`The settings seat at the sidebar foot. Declared by this package's
'sidebar' entry; ui-settings registers its trigger row + modal panel.
The sidebar passes only its column state — it holds no settings state.`,registerOptions:[],ownerProps:[`/**
 * Owner share of the sidebar settings seat: the column display state the
 * occupant's trigger row must render against (wide row vs rail icon).
 */
export interface SidebarSettingsOwnerProps {
  /** Whether the sidebar renders wide content (false = 56px rail). */
  wide: boolean
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar' (client-ui-sidebar), so it exists while that entry is mounted",occupants:["client-ui-settings-general SettingsRoot"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.settings', () => ctx.slots.register(
      { name: 'sidebar.settings' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-sidebar/src/client/contract/slots.ts:84"},{key:"sidebar.toggle.badge",kind:"single",scope:"root",summary:"Non-interactive notification inside the collapsed sidebar expand button.",doc:"Non-interactive notification inside the collapsed sidebar expand button.",registerOptions:[],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar' (client-ui-sidebar), so it exists while that entry is mounted",occupants:["client-ui-settings-general DesktopUpdateBadge"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.toggle.badge', () => ctx.slots.register(
      { name: 'sidebar.toggle.badge' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-sidebar/src/client/contract/slots.ts:37"},{key:"sidebar.workspaces",kind:"single",scope:"root",summary:"The workspace/session browsing region: section header, search, the grouped/flat session list, and every workspace dialog.",doc:`The workspace/session browsing region: section header, search, the
grouped/flat session list, and every workspace dialog. Declared by this
package's 'sidebar' entry (declaring is claiming); ui-workspace
registers the browser. The section renders inside the sidebar viewport,
which is a size container one viewport tall and a scroll-state container,
and binds its own vertical scroller through \`useSectionScroller\`.`,registerOptions:[],ownerProps:[`/**
 * Owner share of the browser hole — the only facts crossing the shell/region
 * boundary. Business data and actions arrive through the region's own inject.
 */
export interface SidebarSectionOwnerProps {
  /** Whether the sidebar is closed, including a drawer that retains its wide layout. */
  collapsed: boolean
  /** Shell fold-state output: wide renders the full browser, rail the icon column. */
  wide: boolean
  /** Ensure the sidebar is visible; safe to call while already expanded. */
  expandSidebar: () => void
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"SidebarSectionHookContext",slotInject:"SidebarSectionInjected",declaredBy:"an entry in 'sidebar' (client-ui-sidebar), so it exists while that entry is mounted",occupants:["client-ui-workspace WorkspaceBrowser"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.workspaces', () => ctx.slots.register(
      { name: 'sidebar.workspaces' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-sidebar/src/client/contract/slots.ts:72"},{key:"sidebar.workspaces.directoryFlow",kind:"single",scope:"root",summary:"Directory-flow hole under the sidebar browsing region (declared by the WorkspaceBrowser entry).",doc:"Directory-flow hole under the sidebar browsing region (declared by the WorkspaceBrowser entry).",registerOptions:[],ownerProps:[`/**
 * Owner share of the directory-flow holes: the complete conversation between
 * the trigger surface and the picking interaction. The occupant reads \`open\`
 * to run/render its interaction and reports exactly one outcome per open.
 */
export interface DirectoryFlowOwnerProps {
  /** True while a picking interaction is requested; flipping back to false withdraws the request. */
  open: boolean
  /** True while the owner adopts a picked path (\`createWorkspace\` in flight); occupants disable their commit affordances. */
  busy: boolean
  /** The operator picked a directory (absolute host path); the owner adopts it. */
  onPicked: (path: string) => void
  /** The operator dismissed the interaction; the owner just closes the flow. */
  onCancel: () => void
  /** The interaction itself failed (chooser missing, listing denied); the owner shows its error surface. */
  onError: (message: string) => void
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar.workspaces' (client-ui-workspace), so it exists while that entry is mounted",occupants:["host-directory-picker-auto DirectoryFlowOutlet"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.workspaces.directoryFlow', () => ctx.slots.register(
      { name: 'sidebar.workspaces.directoryFlow' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-workspace/src/client/contract/slots.ts:137"},{key:"sidebar.workspaces.header.action",kind:"list",scope:"root",summary:`Actions in the header of the sidebar's browsing region, immediately after its "Add workspace" button: one more way to add a workspace, such as a folder that is not picked on this machine.`,doc:`Actions in the header of the sidebar's browsing region, immediately after its "Add workspace" button: one
more way to add a workspace, such as a folder that is not picked on this machine. An entry owns its control
and every dialog it opens, and adds a workspace through \`addWorkspace\` of its owner props. It renders one
button and nothing else in the header: the shared \`Button\` holding a 16px icon, with an \`aria-label\`, inside
the shared \`Tooltip\` (\`side="bottom"\`, \`delayMs={500}\`, \`portal\`), disabled while \`busy\`. The header gives
the button the size, color, hover fill, and focus ring of its own buttons. An entry's dialogs leave the
header through a portal. An entry does not create a Workspace or open a Session by another route, which
would skip the region's busy state and error dialog.

The header has room for one action: beside it the section's label keeps the 45% of the header it is limited
to. Each further action takes 32px from the label, which shortens to an ellipsis. At the narrowest sidebar,
264px, two actions leave the label 76px, three 44px, and four 12px; a fifth does not fit the header.

The wide sidebar renders the list, and hides it with the header's own buttons while the search is expanded;
the collapsed rail does not render it. While no entry is registered the header's markup is the one it has
without this list, and while no entry renders content the header is laid out as it is without the list.`,registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Owner share of one action in the header of the sidebar's browsing region. */
export interface WorkspaceHeaderActionOwnerProps {
  /**
   * True while the region's directory flow is open or a directory is being adopted. The action disables its control
   * meanwhile, so one interaction that adds a workspace runs at a time.
   */
  busy: boolean
  /**
   * Add a workspace for an existing directory of this machine the action obtained by its own means (absolute host
   * path), as the region does for a directory its own picker returns: the Workspace is created, or found when the
   * directory already is one, and a new Session opens in it. \`busy\` is true until the Host answers. One interaction
   * adds a workspace at a time, so a call is refused while the region's directory flow is open or a directory is
   * being adopted, whether or not \`busy\` has reached the action yet.
   * @returns true once the Workspace was added and its Session requested. False in two cases: the Host refused the
   *   directory, which the region's folder-error dialog shows without a retry; or the call was refused and changed
   *   nothing, because another interaction is in progress or the region is not r /* …truncated — full shape in source */`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar.workspaces' (client-ui-workspace), so it exists while that entry is mounted",occupants:["client-ui-exec-host AddRemoteWorkspace"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    // import { Button, IconFolderOpenOutlineRegular, Tooltip } from '@deepseek-ai/dsh-client-ui-primitives/client'
    const label = 'Add a shared folder' // Localize in the contributing package.
    ctx.slots.inject('sidebar.workspaces.header.action', () => ctx.slots.register(
      { name: 'sidebar.workspaces.header.action', id: 'add-shared-folder', order: 100 },
      ({ busy, addWorkspace }) => React.createElement(
        Tooltip,
        { label, side: 'bottom', delayMs: 500, portal: true },
        React.createElement(
          Button,
          {
            'aria-label': label,
            'disabled': busy,
            'onClick': () => { void addWorkspace('/srv/shared') },
          },
          React.createElement(IconFolderOpenOutlineRegular, { size: 16 }),
        ),
      ),
    ))
  },
}`,source:"packages/client/ui-workspace/src/client/contract/slots.ts:180"},{key:"sidebar.workspaces.session.menu.item",kind:"list",scope:"root",summary:"Legacy external Session menu rows, in ascending `order`, rendered together before the built-in Archive action.",doc:'Legacy external Session menu rows, in ascending `order`, rendered\ntogether before the built-in Archive action. Built-in actions use\nctx.contextMenus; Slot priority cannot replace them. Each entry renders a\n`role="menuitem"` button, owns its visibility and localized label,\nand dismisses through `useMenuOpenState`. The shared menu supplies\nkeyboard navigation and focus return.',registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Owner share of one Session row action occurrence: the row the action belongs to. */
export interface SessionRowOwnerProps {
  /** Session the row shows. */
  sessionId: SessionId
  /** Row display title: persisted title, or empty when the Session has none. */
  displayTitle: string
}`],ownerPropsReferences:["SessionId"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"MenuOpenState",slotInject:"{ hooks: { menuOpenState: SlotHookFactory<'sidebar.workspaces.session.menu.item', UseMenuOpenState> shortcuts: HostObservable<readonly ShortcutCatalogEntry[]> } }",declaredBy:"an entry in 'contextMenu.content' (client-ui-workspace), so it exists while that entry is mounted",occupants:[],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    const copyLabel = 'Copy session title' // Localize in the contributing package.
    ctx.slots.inject('sidebar.workspaces.session.menu.item', () => ctx.slots.register(
      { name: 'sidebar.workspaces.session.menu.item', id: 'copy-session-title', order: 500 },
      ({ displayTitle, useMenuOpenState }) => {
        const [, setMenuOpen] = useMenuOpenState()
        return React.createElement(
          'button',
          {
            type: 'button', role: 'menuitem',
            onClick: () => { setMenuOpen(false); void navigator.clipboard.writeText(displayTitle) },
          },
          copyLabel,
        )
      },
    ))
  },
}`,source:"packages/client/ui-workspace/src/client/contract/slots.ts:250"},{key:"sidebar.workspaces.session.row.action",kind:"list",scope:"root",summary:'The hover buttons at the end of one Session row, in ascending `order`, after the "..." menu trigger.',doc:'The hover buttons at the end of one Session row, in ascending `order`,\nafter the "..." menu trigger. ui-workspace registers `archive` (100) and\n`pin` (200) here. An entry renders one icon button (or nothing, when its\naction does not apply to the row) and owns the action it performs. Clicks\ninside the strip stay in the strip, so the button needs no propagation\nhandling to keep the row from opening. Hoverless devices hide this slot;\ncontribute the action to the menu list as well for touch access.',registerOptions:[{name:"id",requirement:"required",type:"string",doc:"Your cell key. Use an id of your own: a fresh id is added beside the shipped entries, while reusing a shipped id puts you in THAT cell and replaces it. Owners that filter by id address you by it."},{name:"order",requirement:"optional",type:"number",doc:"Position among the entries, ascending (default 0)."},{name:"label",requirement:"optional",type:"string | (() => string)",doc:"Display text where the owner projects one (nav rows, tabs). A thunk is re-read on every projection, so localized text follows the active locale without re-registering."}],ownerProps:[`/** Owner share of one Session row action occurrence: the row the action belongs to. */
export interface SessionRowOwnerProps {
  /** Session the row shows. */
  sessionId: SessionId
  /** Row display title: persisted title, or empty when the Session has none. */
  displayTitle: string
}`],ownerPropsReferences:["SessionId"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar.workspaces' (client-ui-workspace), so it exists while that entry is mounted",occupants:["client-ui-workspace ArchiveSessionRowButton id 'archive'","client-ui-workspace PinSessionRowButton id 'pin'"],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidebar.workspaces.session.row.action', () => ctx.slots.register(
      { name: 'sidebar.workspaces.session.row.action', id: 'my-entry', order: 100, label: 'My entry' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-workspace/src/client/contract/slots.ts:269"},{key:"sidechat.conversation",kind:"single",scope:"session",summary:"Replace the embedded child Conversation; receives its Session scope and no owner data.",doc:"Replace the embedded child Conversation; receives its Session scope and no owner data. Absence leaves the tab body empty.",registerOptions:[],ownerProps:[],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'sidebar.right.pane.tab' (client-ui-sidechat), so it exists while that entry is mounted",occupants:["client-ui-sidechat SidechatConversation"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('sidechat.conversation', () => ctx.slots.register(
      { name: 'sidechat.conversation' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/experimental/client-ui-sidechat/src/client/views.tsx:30"},{key:"tool.call.images",kind:"single",scope:"session",summary:"Durable images of a settled image-bearing Tool call, rendered through the attachment presentation plugin.",doc:`Durable images of a settled image-bearing Tool call, rendered through
the attachment presentation plugin. The Tool layer never imports an
attachment implementation: a toolview declares this slot as a child and
renders it with the image card's references plus the Gateway-authorized
loader it received in its owner, and the attachment plugin fills the
gallery. Composing no attachment presentation plugin renders nothing,
which is why the image card keeps its own envelope text beside the
gallery. A child slot is declared by exactly one entry: registering a
second toolview that declares the same child throws at load, so a
future image-bearing tool must reuse this entry or own a distinct
slot.`,registerOptions:[],ownerProps:[`/** Owner currency of the Tool image gallery slot: references plus the loader. */
export interface ToolImagesOwnerProps {
  /** Durable references or submission-echo previews in result order. */
  images: readonly MessageImageSource[]
  /** Gateway-authorized image URL loader for the durable arm. */
  loadImage: MessageImageLoader
  /** Horizontal placement inside the owning record. */
  align: 'start' | 'end'
}`],ownerPropsReferences:["MessageImageLoader","MessageImageSource"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'tool.call.toolview' (client-ui-tool), so it exists while that entry is mounted",occupants:["client-ui-attachment MessageImages"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('tool.call.images', () => ctx.slots.register(
      { name: 'tool.call.images' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-tool/src/client/contract/slots.ts:39"},{key:"tool.call.toolview",kind:"keyed",scope:"session",summary:"Key by wire name, including custom tools; a typo never renders.",doc:"Key by wire name, including custom tools; a typo never renders. Unclaimed keys use the generic row.\nUse `key: '<tool name>'` to replace the view; phase data has `name` and lazy, possibly partial `args`.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[`/** Standard owner currency supplied to every atomic Tool view. */
export interface ToolCallCommonProps {
  /** Stable Hook; each invocation owns its open state and subscribes to enclosing-Turn resets. */
  useDisclosure: UseDisclosure
  /** Call identity, stable across all stages. */
  callId: string
  /** Wire Tool name and keyed dispatch value. */
  toolName: string
  /** Session workspace root for relative summaries. */
  cwd?: string | undefined
  /** Host account home; POSIX home-rooted summaries display as \`~\`. */
  home?: string | undefined
  /** Open an argument path at its optional requested line. */
  openFile: (path: string, options?: OpenFileOptions) => void
  /** Chat-supplied, Gateway-authorized loader for durable images; Tool views do not manage attachment URLs. */
  loadImage: MessageImageLoader
  /** Inspect this call in the trajectory view when available. */
  inspect?: (() => void) | undefined
}`,`/** Common owner callbacks and the data admitted at the current tool stage. */
export type ToolCallOwnerProps = ToolCallCommonProps & ToolCallPhaseProps`,`/** Stage-specific tool data; only start/result expose the dispatched call material. */
export type ToolCallPhaseProps =
  | { readonly phase: 'preparing'; readonly block: PreparingToolCall }
  | { readonly phase: 'start'; readonly block: StartedToolCall }
  | { readonly phase: 'result'; readonly block: ToolResultNode }`],ownerPropsReferences:["MessageImageLoader","OpenFileOptions","PreparingToolCall","StartedToolCall","ToolResultNode","UseDisclosure"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"open: any string the owner dispatches (no compile-time key set), already taken: apply_patch, ask_user_question, bash, cordis_define, cordis_inspect, cordis_inspect_list, cordis_inspect_query, cordis_inspect_self, cordis_run, cordis_stop, cordis_undefine, create_goal, cua, cua_run_code, document_convert, document_recalculate, document_render, edit, get_goal, glob, grep, interrupt_agent, job_kill, job_list, job_output, list_agents, list_subagent_models, lsp, office_convert, office_recalculate, office_render, present, read, read_image, run_code, schedule_create, schedule_delete, schedule_edit, schedule_list, schedule_update, schedule_view, send_message, session_event_read, session_event_search, session_event_trace, session_search, session_send_message, session_trace, skill, spawn_teammate, subagent, subagent_fork, team_task_create, team_task_get, team_task_list, team_task_update, terminal_close, terminal_list, terminal_open, terminal_read, terminal_signal, timeline_tasks, todo_write, update_goal, wait_agent, web_fetch, web_search, write",hookContext:"",slotInject:"",declaredBy:"an entry in 'conversation.chat.node' (client-ui-tool), so it exists while that entry is mounted",occupants:["client-ui-deliverables PresentRow key 'present'","client-ui-skill SkillRow key 'skill'","client-ui-tool AskQuestionRow key 'ask_user_question'","client-ui-tool BashRow key 'bash'","client-ui-tool DetailsRow key 'create_goal'","client-ui-tool DetailsRow key 'get_goal'","client-ui-tool DetailsRow key 'update_goal'","client-ui-tool DetailsRow key 'schedule_create'","client-ui-tool DetailsRow key 'schedule_list'","client-ui-tool DetailsRow key 'schedule_view'","client-ui-tool DetailsRow key 'schedule_edit'","client-ui-tool DetailsRow key 'schedule_delete'","client-ui-tool DetailsRow key 'schedule_update'","client-ui-tool DetailsRow key 'cordis_inspect'","client-ui-tool DetailsRow key 'cordis_inspect_list'","client-ui-tool DetailsRow key 'cordis_inspect_query'","client-ui-tool DetailsRow key 'cordis_inspect_self'","client-ui-tool DetailsRow key 'session_event_read'","client-ui-tool DetailsRow key 'session_event_search'","client-ui-tool DetailsRow key 'session_event_trace'","client-ui-tool DetailsRow key 'session_search'","client-ui-tool DetailsRow key 'session_trace'","client-ui-tool DetailsRow key 'list_subagent_models'","client-ui-tool DetailsRow key 'subagent'","client-ui-tool DetailsRow key 'subagent_fork'","client-ui-tool DetailsRow key 'list_agents'","client-ui-tool DetailsRow key 'send_message'","client-ui-tool DetailsRow key 'session_send_message'","client-ui-tool DetailsRow key 'interrupt_agent'","client-ui-tool DetailsRow key 'job_list'","client-ui-tool DetailsRow key 'job_output'","client-ui-tool DetailsRow key 'job_kill'","client-ui-tool DetailsRow key 'terminal_open'","client-ui-tool DetailsRow key 'terminal_read'","client-ui-tool DetailsRow key 'terminal_list'","client-ui-tool DetailsRow key 'terminal_signal'","client-ui-tool DetailsRow key 'terminal_close'","client-ui-tool DetailsRow key 'lsp'","client-ui-tool DetailsRow key 'spawn_teammate'","client-ui-tool DetailsRow key 'team_task_create'","client-ui-tool DetailsRow key 'team_task_get'","client-ui-tool DetailsRow key 'team_task_update'","client-ui-tool DetailsRow key 'team_task_list'","client-ui-tool DetailsRow key 'wait_agent'","client-ui-tool FileMutationRow key 'apply_patch'","client-ui-tool FileMutationRow key 'edit'","client-ui-tool FileMutationRow key 'write'","client-ui-tool OfficeRow key 'document_render'","client-ui-tool OfficeRow key 'document_convert'","client-ui-tool OfficeRow key 'document_recalculate'","client-ui-tool OfficeRow key 'office_render'","client-ui-tool OfficeRow key 'office_convert'","client-ui-tool OfficeRow key 'office_recalculate'","client-ui-tool ReadImageRow key 'read_image'","client-ui-tool ReadRow key 'read'","client-ui-tool SearchRow key 'grep'","client-ui-tool SearchRow key 'glob'","client-ui-tool SourceCodeRow key 'run_code'","client-ui-tool SourceCodeRow key 'cua_run_code'","client-ui-tool TodoRow key 'todo_write'","client-ui-tool WebRow key 'web_search'","client-ui-tool WebRow key 'web_fetch'","cua CuaActionRow key 'cua'","timeline TaskCard key 'timeline_tasks'","client-ui-cordis CordisDefineRow key 'cordis_define'","client-ui-cordis CordisRunRow key 'cordis_run'","client-ui-cordis CordisActionRow key 'cordis_stop'","client-ui-cordis CordisActionRow key 'cordis_undefine'"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('tool.call.toolview', () => ctx.slots.register(
      { name: 'tool.call.toolview', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-tool/src/client/contract/slots.ts:21"},{key:"tool.view.cordis",kind:"keyed",scope:"session",summary:"Interactive Package-owned region rendered inside the latest eligible `cordis_run` card in the conversation flow.",doc:"Interactive Package-owned region rendered inside the latest eligible\n`cordis_run` card in the conversation flow. Use it for controls and other\nUI the user can interact with. Dynamic Client code registers with\n`key: 'self'`; the Guard binds that key to the current Plugin and Package.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[`/** Owner currency delivered to a dynamic Package's business view. */
export interface CordisToolViewOwnerProps {
  readonly pluginId: CordisDynamicPluginId
  readonly packageId: CordisDynamicPackageId
  readonly pluginRunId: CordisDynamicPluginRunId
}`],ownerPropsReferences:["CordisDynamicPackageId","CordisDynamicPluginId","CordisDynamicPluginRunId"],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean","useChat: UseChat","useConversation: UseConversation","useInput: SnapshotSelectorHook<InputState>","inputActions: InputActions","useSession: SessionSnapshotSelector","sessionId: SessionId","useProjection: UseProjection","useAccess: (action: RemoteEndpoint) => boolean","useTrajectory: UseTrajectory"],keyDomain:"open: any string the owner dispatches (no compile-time key set), none are taken yet",hookContext:"",slotInject:"",declaredBy:"an entry in 'tool.call.toolview' (client-ui-cordis), so it exists while that entry is mounted",occupants:[],replaceRisk:"none",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('tool.view.cordis', () => ctx.slots.register(
      { name: 'tool.view.cordis', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/extensions/ui-cordis/src/client/slots.ts:31"},{key:"workspace.dialogs.directoryFlow",kind:"single",scope:"root",summary:'Directory-flow hole under the Edit workspace dialog (declared by that `shell.overlay` entry): the dialog\'s "Add folder" opens it.',doc:`Directory-flow hole under the Edit workspace dialog (declared by that
\`shell.overlay\` entry): the dialog's "Add folder" opens it. A
directory-picker package registers the same occupant here as in the
other directory-flow holes; while this hole is empty, the dialog offers
no way to add a folder.`,registerOptions:[],ownerProps:[`/**
 * Owner share of the directory-flow holes: the complete conversation between
 * the trigger surface and the picking interaction. The occupant reads \`open\`
 * to run/render its interaction and reports exactly one outcome per open.
 */
export interface DirectoryFlowOwnerProps {
  /** True while a picking interaction is requested; flipping back to false withdraws the request. */
  open: boolean
  /** True while the owner adopts a picked path (\`createWorkspace\` in flight); occupants disable their commit affordances. */
  busy: boolean
  /** The operator picked a directory (absolute host path); the owner adopts it. */
  onPicked: (path: string) => void
  /** The operator dismissed the interaction; the owner just closes the flow. */
  onCancel: () => void
  /** The interaction itself failed (chooser missing, listing denied); the owner shows its error surface. */
  onError: (message: string) => void
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"an entry in 'shell.overlay' (client-ui-workspace), so it exists while that entry is mounted",occupants:["host-directory-picker-auto DirectoryFlowOutlet"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('workspace.dialogs.directoryFlow', () => ctx.slots.register(
      { name: 'workspace.dialogs.directoryFlow' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-workspace/src/client/contract/slots.ts:196"},{key:"workspace.picker.directoryFlow",kind:"single",scope:"root",summary:"Directory-flow hole under every `workspace.picker` Factory occurrence (declared by the Factory definition).",doc:`Directory-flow hole under every \`workspace.picker\` Factory occurrence
(declared by the Factory definition). A directory-picker package
registers the same occupant here as in the other two directory-flow
holes; while this hole is empty, Factory occurrences offer no
"Add workspace…" entry.`,registerOptions:[],ownerProps:[`/**
 * Owner share of the directory-flow holes: the complete conversation between
 * the trigger surface and the picking interaction. The occupant reads \`open\`
 * to run/render its interaction and reports exactly one outcome per open.
 */
export interface DirectoryFlowOwnerProps {
  /** True while a picking interaction is requested; flipping back to false withdraws the request. */
  open: boolean
  /** True while the owner adopts a picked path (\`createWorkspace\` in flight); occupants disable their commit affordances. */
  busy: boolean
  /** The operator picked a directory (absolute host path); the owner adopts it. */
  onPicked: (path: string) => void
  /** The operator dismissed the interaction; the owner just closes the flow. */
  onCancel: () => void
  /** The interaction itself failed (chooser missing, listing denied); the owner shows its error surface. */
  onError: (message: string) => void
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"",hookContext:"",slotInject:"",declaredBy:"factory 'workspace.picker' (client-ui-workspace), so it exists while that definition is registered",occupants:["host-directory-picker-auto DirectoryFlowOutlet"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('workspace.picker.directoryFlow', () => ctx.slots.register(
      { name: 'workspace.picker.directoryFlow' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-workspace/src/client/contract/slots.ts:188"},{key:"workspace.toast",kind:"keyed",scope:"root",summary:"Workspace notices selected by their existing business discriminator.",doc:"Workspace notices selected by their existing business discriminator.",registerOptions:[{name:"key",requirement:"required",type:"string",doc:"Your cell key: the entry renders where the owner dispatches this exact key. Registering an already-occupied key replaces that occupant."}],ownerProps:[`/** Owner operations available to every keyed Workspace notice. */
export interface WorkspaceToastOwnerProps {
  /** Dismiss the displayed notice. */
  dismissToast: () => void
}`],ownerPropsReferences:[],standardProps:["useRemoteAccess: (action: RemoteEndpoint) => boolean","useResource: UseResource","useContextMenu: UseContextMenu","useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>","usePanelInfo: UsePanelInfo","useDocumentPortal: () => FC<DocumentPortalProps>","useDocumentViewport: () => DocumentViewport","useMediaQuery: (query: string) => boolean","useMobile: () => boolean","useSessionStatus: UseSessionStatus","useSessions: UseSessions","useSessionRetainInfo: UseSessionRetainInfo","useSessionAccess: (sessionId: SessionId, action: RemoteEndpoint) => boolean","useTheme: SnapshotSelectorHook<ThemeSnapshot>","useWorkspaceAccess: (workspaceId: WorkspaceId, action: RemoteEndpoint) => boolean"],keyDomain:"fixed by the owner's key table { [K in ToastKind]: ToastNotice<K> }, already taken: archivedNotOpenable, createFailed, defaultWorkspaceFailed, forkRequiresOpen, pinFailed, readingFailed, sessionIdCopied, sessionIdCopyFailed, shortcutForkFailed, unpinFailed, workspaceSessionsActive, workspaceSessionsArchiveFailed",hookContext:"",slotInject:"",declaredBy:"an entry in 'shell.overlay' (client-ui-workspace), so it exists while that entry is mounted",occupants:["client-ui-workspace ToastEntry<PropsRuntime<'workspace.toast', 'readingFailed'>> key 'readingFailed'","client-ui-workspace ToastEntry<PropsRuntime<'workspace.toast', 'sessionIdCopi… key 'sessionIdCopied'","client-ui-workspace ToastEntry<PropsRuntime<'workspace.toast', 'sessionIdCopy… key 'sessionIdCopyFailed'","client-ui-workspace ToastEntry<PropsRuntime<'workspace.toast', 'pinFailed'>> key 'pinFailed'","client-ui-workspace ToastEntry<PropsRuntime<'workspace.toast', 'unpinFailed'>> key 'unpinFailed'","client-ui-workspace ToastEntry<PropsRuntime<'workspace.toast', 'archivedNotOp… key 'archivedNotOpenable'","client-ui-workspace ToastEntry<PropsRuntime<'workspace.toast', 'defaultWorksp… key 'defaultWorkspaceFailed'","client-ui-workspace ToastEntry<PropsRuntime<'workspace.toast', 'shortcutForkF… key 'shortcutForkFailed'","client-ui-workspace ToastEntry<PropsRuntime<'workspace.toast', 'createFailed'>> key 'createFailed'","client-ui-workspace ToastEntry<PropsRuntime<'workspace.toast', 'forkRequiresO… key 'forkRequiresOpen'","client-ui-workspace ArchiveToastEntry","client-ui-workspace ToastEntry<PropsRuntime<'workspace.toast', 'workspaceSess… key 'workspaceSessionsActive'","client-ui-workspace ToastEntry<PropsRuntime<'workspace.toast', 'workspaceSess… key 'workspaceSessionsArchiveFailed'"],replaceRisk:"shadows-shipped-ui",example:`return {
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('workspace.toast', () => ctx.slots.register(
      { name: 'workspace.toast', key: '<one key the owner dispatches>' },
      () => React.createElement('div', null, 'hello'),
    ))
  },
}`,source:"packages/client/ui-workspace/src/client/contract/toast.ts:57"}],Se={type:"object",properties:{},additionalProperties:!1},ke={description:"JSON data owned by this inspect provider."},fe=N("service","Exact Service key. Omit it for the compact Service and method-signature directory."),we=N("event","Exact Event name. Omit it for the compact Event and listener-signature directory."),be={description:"Compact Service directory, or one exact Service contract with only its referenced type declarations."},ve={description:"Compact Event directory, or one exact Event contract with only its referenced type declarations."},Ie={description:"Compact topology trees. An exact Slot includes its catalog and occupants; an exact Factory includes identity, scope, and registrant."},Re={type:"object",properties:{root:{type:"string",description:"Exact live Slot key or factory:<name>. When supplied, selected contains that declaration."}},additionalProperties:!1},xe=[{name:"ctx",description:"Restricted Cordis Context. Prefer ctx.get(name) with an undefined check; use inject only for hard dependencies.",signatures:["ctx.get(name: string): unknown | undefined","ctx.on(name: string, listener: Function): () => void","ctx.provide(name: string, value: unknown): () => void","ctx.effect(callback: Function, label?: string): () => void"]},{name:"React",description:"React runtime exposed without JSX transformation.",signatures:["React.createElement(type, props, ...children): ReactElement","React.useState(initial)","React.useEffect(effect, deps)"]},{name:"host",description:"Package-private JSON RPC from Client to this Package's Host half.",signatures:["host.call(method: string, args?: JsonValue): Promise<JsonValue>"]},{name:"styles",description:"Package-owned stylesheet insertion cleaned up with the Client run.",signatures:["styles.insert(css: string): () => void"]},{name:"console",description:"Package-tagged browser logging.",signatures:["console.log(...values): void","console.error(...values): void"]}];function Pe(e){return[v("Service","Progressive Client Service discovery: compact capability/signature directory, then one exact coding contract.","listService",o=>me(L(o,"service")),fe,be),v("Event","Progressive Client Event discovery: compact listener directory, then one exact event contract.","listEvents",o=>ye(L(o,"event")),we,ve),v("Builtin","Plain-JavaScript symbols available to a dynamic Client half.","listBuiltins",()=>({builtins:[...xe],referencedTypes:[]})),{manifest:{id:"Slots",description:"Progressive live Slot inspection with explicit Slot and Factory topology nodes.",methods:[{name:"listSubTree",description:"Return compact live Slot and Factory trees, plus available detail for one exact root.",inputSchema:Re,outputSchema:Ie}]},query(o,t){if(o!=="listSubTree")throw new Error(`unknown Slots inspect method "${o}"`);const s=e.get("slots");if(s===void 0)throw new Error("Client Slots service is not running");const a=typeof t=="object"&&t!==null&&!Array.isArray(t)&&typeof t.root=="string"?t.root:void 0,n=s.snapshot(a),i=n[0];return Promise.resolve({...a===void 0?{}:{requestedRoot:{name:a,available:n.length>0}},trees:n.map(R),...a===void 0||i===void 0?{}:{selected:Ce(i)},referencedTypes:[]})}},v("Theme","Current theme token names and light/dark override requirements.","listTokens",()=>{const o=e.get("theme");if(o===void 0)throw new Error("Client Theme service is not running");return{tokens:o.exportInspectTokens(),referencedTypes:[]}})]}function v(e,o,t,s,a=Se,n=ke){return{manifest:{id:e,description:o,methods:[{name:t,description:o,inputSchema:a,outputSchema:n}]},async query(i,r){if(i!==t)throw new Error(`unknown ${e} inspect method "${i}"`);return await s(r)}}}function N(e,o){return{type:"object",properties:{[e]:{type:"string",description:o}},additionalProperties:!1}}function L(e,o){if(e==null||Array.isArray(e)||typeof e!="object")return;const t=e[o];return typeof t=="string"?t:void 0}const _=new Map(ge.map(e=>[e.key,e])),Q=new Map([["tool.view.cordis",{description:"fixed by the dynamic Client Guard",values:[{value:"self",description:"The only accepted key. The Guard binds it to this Package's pluginId and packageId."}]}]]);function R(e){var s;if(e.type==="factory")return{type:e.type,name:e.name,scope:e.scope,children:e.children.map(R)};const o=_.get(e.name),t=o===void 0?void 0:Q.get(o.key);return{type:e.type,name:e.name,kind:e.kind,scope:e.scope,...o===void 0?{}:{purpose:o.summary,replaceRisk:o.replaceRisk,...o.registerOptions.length===0?{}:{registration:o.registerOptions.map(a=>({name:a.name,type:a.type,required:a.requirement==="required"}))},...o.keyDomain===""?{}:{keyDomain:(s=t==null?void 0:t.description)!=null?s:o.keyDomain,...t===void 0?{}:{allowedKeys:t.values.map(a=>({...a}))}}},children:e.children.map(R)}}function Ce(e){if(e.type==="factory")return{type:e.type,name:e.name,scope:e.scope,...e.registrant===void 0?{}:{registrant:e.registrant}};const o=_.get(e.name);return{type:e.type,name:e.name,kind:e.kind,scope:e.scope,...e.declaredBy===void 0?{}:{declaredBy:e.declaredBy},occupants:e.occupants.map(t=>({...t})),...o===void 0?{}:{catalog:Ue(o)}}}function Ue(e){var t;const o=Q.get(e.key);return{description:e.doc,registration:e.registerOptions.map(s=>({name:s.name,type:s.type,required:s.requirement==="required",description:s.doc})),ownerProps:[...e.ownerProps],ownerPropsReferences:[...e.ownerPropsReferences],standardProps:[...e.standardProps],keyDomain:(t=o==null?void 0:o.description)!=null?t:e.keyDomain,...o===void 0?{}:{allowedKeys:o.values.map(s=>({...s}))},hookContext:e.hookContext,slotInject:e.slotInject,replaceRisk:e.replaceRisk}}function Ae(e,o,t){const s=`host.call("${o}") on ${e}`;return t.code==="plugin-not-running"?`${s} found no active Host half — the Plugin is stopped or was removed.`:t.code==="stale-run"?`${s} belongs to an activation that has already been replaced.`:t.code==="method-not-found"?`${s} is not registered: the host half must declare it with harness.handle("${o}", fn).`:`${s} failed inside the host handler: ${t.message}`}function Te(e,o,t){var a;const s=new Error(Ae(e,o,t));return t.stack!==void 0&&(s.stack=`${(a=s.stack)!=null?a:s.message}
Host stack:
${t.stack}`),s}function z(e,o,t){return`host.call("${o}") on ${e} did not complete: ${t instanceof Error?t.message:String(t)}
Both directions carry JSON only: pass plain JSON data as the argument — or omit it, and the handler receives null — and answer from harness.handle("${o}", fn) with JSON (\`return null\` when there is nothing to report).`}const De="cordis-client-runner",je=["loader","modules","slots","remote","remote:dynamicCordisRunner"];function Ee(e){new ee(e);const o=new F({sync:async n=>{const i=await e.remote.dynamicCordisRunner.syncInspectManifest(n);if(!i.ok)throw new Error(`${i.error.code}: ${i.error.message}`)},resolve:async(n,i,r)=>{const c=await e.remote.dynamicCordisRunner.resolveInspectQuery(n,i,r);if(!c.ok)throw new Error(`${c.error.code}: ${c.error.message}`)}});de(e,o);for(const n of Pe(e))e.effect(()=>o.register(n),`cordis-client-runner: inspect ${n.manifest.id}`);e.on("connection/reset",()=>{o.publish()});const t=new O({ctx:e,loader:e.loader,modules:e.get("modules"),slots:e.get("slots"),invoke:async(n,i,r,c)=>{const l=await e.remote.dynamicCordisRunner.invoke(n,i,r,c).catch(u=>{throw new Error(z(n,r,u))});if(!l.ok)throw new Error(z(n,r,`${l.error.code}: ${l.error.message}`));const h=l.value;if(h.ok)return h.value;throw Te(n,r,h)},reportRenderFailure:(n,i,r,c)=>{e.remote.dynamicCordisRunner.reportRenderFailure(n,i,r,c).then(l=>{l.ok||console.error(`[cordis-client-runner] reporting a render failure of ${i} failed:`,l.error)},l=>{console.error(`[cordis-client-runner] reporting a render failure of ${i} failed:`,l)})},reportGuardFailure:(n,i,r,c)=>{e.remote.dynamicCordisRunner.reportClientGuardFailure(n,i,r,c).then(l=>{l.ok||console.error(`[cordis-client-runner] reporting a guard failure of ${i} failed:`,l.error)},l=>{console.error(`[cordis-client-runner] reporting a guard failure of ${i} failed:`,l)})}}),s=new H({runner:t,host:{runHostHalf:async(n,i,r,c,l,h)=>{const u=await e.remote.dynamicCordisRunner.runHostHalf(n,i,r,c,l,h);return u.ok?u.value:{ok:!1,message:`${u.error.code}: ${u.error.message}`}},getClientCode:async(n,i,r)=>{const c=await e.remote.dynamicCordisRunner.getClientCode(n,i,r);if(!c.ok)throw new Error(`${c.error.code}: ${c.error.message}`);return c.value},resolveRequestRun:async(n,i)=>{const r=await e.remote.dynamicCordisRunner.resolveRequestRun(n,i);if(!r.ok)throw new Error(`${r.error.code}: ${r.error.message}`);return r.value},settleUserRun:async(n,i,r)=>{const c=await e.remote.dynamicCordisRunner.settleUserRun(n,i,r);if(!c.ok)throw new Error(`${c.error.code}: ${c.error.message}`);return c.value}}}),a={activeRuns:s.activeRuns,lastRunError:s.lastRunError,renderFailures:t.renderFailures,reconcileApprovals:n=>{s.reconcileApprovals(n)},approve:(n,i)=>s.approve(n,i),decline:n=>s.decline(n),startUserRun:n=>s.startUserRun(n),subscribe:n=>t.subscribe(n),getSnapshot:()=>t.getSnapshot(),isLoaded:n=>t.isLoaded(n)};e.provide("dynamicCordisRunner",a),e.effect(()=>()=>{t.dispose()},"cordis-client-runner: dynamic package runner"),e.remote.$on("cordis/request-run",n=>{s.open(n)}),e.remote.$on("cordis/request-run-resolved",n=>{s.close(n.requestId)}),e.remote.$on("cordis/dynamic-retract",n=>{t.retract(n.pluginId,n.pluginRunId)}),e.remote.$on("cordis/inspect-query",n=>{o.query(n).catch(i=>{console.error(`[cordis-client-runner] inspect query ${n.provider}.${n.method} failed:`,i)})}),e.remote.$on("cordis/inspect-query-resolved",n=>{o.close(n.requestId)})}return p.ClientCordisInspectRegistry=F,p.CordisRunOrchestrator=H,p.DynamicCordisPackageRunner=O,p.DynamicCordisStyles=U,p.apply=Ee,p.dynamicCordisContext=M,p.evaluateClientHalf=T,p.inject=je,p.isDynamicCordisPlugin=A,p.name=De,m.exports}});

}).call(typeof window !== "undefined" ? window : this);