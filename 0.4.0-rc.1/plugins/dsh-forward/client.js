(function(){
window.__ModuleLoader__.load({id:"dsh-forward",factory(C){const x=C("react"),i=x.createElement,{useCallback:v,useEffect:E,useId:R,useState:w,useSyncExternalStore:F}=x,t="dshForward",y="dsh-forward",D="dsh-forward#dsh-forward",m="dsh-forward-server",_={"config.title":"Relay domain","config.description":"Public domain or URL of the dsh-forward relay, for example relay.example.com or https://relay.example.com. A bare domain uses https://. Leave it empty to turn the tunnel off.","config.placeholder":"relay.example.com","config.summary":"Relay domain","config.summaryValue":"Relay domain: {value}","config.save":"Save","config.saving":"Saving…","config.saved":"Saved","config.failed":"Failed to save the relay domain","config.loading":"Loading relay configuration…","config.readOnly":"This profile is read-only; the relay domain cannot be changed here.","config.unavailable":"Relay configuration is unavailable in this profile."},L={"config.title":"中继域名","config.description":"dsh-forward 中继的公开域名或地址，例如 relay.example.com 或 https://relay.example.com；只填域名时默认使用 https://，留空则关闭隧道。","config.placeholder":"relay.example.com","config.summary":"中继域名","config.summaryValue":"中继域名：{value}","config.save":"保存","config.saving":"保存中…","config.saved":"已保存","config.failed":"保存中继域名失败","config.loading":"正在读取中继配置…","config.readOnly":"当前 profile 为只读，无法在这里修改中继域名。","config.unavailable":"当前 profile 不支持中继配置。"},j=`
.dsfwd-config-root {
  display: flex;
  flex-direction: column;
  gap: clamp(12px, 2vw, 16px);
  width: 100%;
  max-width: 560px;
  min-width: 0;
  padding: 4px 0 16px;
  box-sizing: border-box;
}
.dsfwd-config-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}
.dsfwd-config-label {
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
  color: var(--dsw-alias-label-primary, inherit);
  overflow-wrap: anywhere;
}
.dsfwd-config-description {
  margin: 0;
  font-size: 12px;
  line-height: 1.6;
  color: var(--dsw-alias-label-secondary, inherit);
  overflow-wrap: anywhere;
  word-break: break-word;
}
.dsfwd-config-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  min-width: 0;
}
.dsfwd-config-input {
  box-sizing: border-box;
  flex: 1 1 240px;
  min-width: 0;
  width: 100%;
  height: 34px;
  padding: 0 10px;
  font-size: 13px;
  line-height: 1.4;
  color: var(--dsw-alias-label-primary, inherit);
  background: var(--dsw-alias-bg-layer-3, transparent);
  border: .5px solid var(--dsw-alias-border-l4, currentColor);
  border-radius: var(--dsw-radius-md, 6px);
}
.dsfwd-config-button {
  height: 34px;
  min-width: 0;
  padding: 0 14px;
  font-size: 13px;
  line-height: 1.2;
  color: var(--dsw-alias-label-primary-foreground, #fff);
  background: var(--dsw-alias-brand-primary, #4d6bfe);
  border: 0;
  border-radius: var(--dsw-radius-md, 6px);
  white-space: nowrap;
  cursor: pointer;
}
.dsfwd-config-button:disabled {
  opacity: .5;
  cursor: default;
}
.dsfwd-config-button:focus,
.dsfwd-config-input:focus {
  outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary, currentColor));
  outline-offset: 2px;
}
.dsfwd-config-note,
.dsfwd-config-error {
  margin: 0;
  font-size: 12px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.dsfwd-config-note {
  color: var(--dsw-alias-label-secondary, inherit);
}
.dsfwd-config-error {
  color: var(--dsw-alias-state-error-primary, inherit);
}
@media (max-width: 1024px) {
  .dsfwd-config-root {
    padding-left: max(clamp(12px, 2vw, 16px), env(safe-area-inset-left, 0px));
    padding-right: max(clamp(12px, 2vw, 16px), env(safe-area-inset-right, 0px));
    padding-bottom: calc(16px + env(safe-area-inset-bottom, 0px));
  }
  .dsfwd-config-label {
    font-size: 14px;
  }
  .dsfwd-config-description,
  .dsfwd-config-note,
  .dsfwd-config-error {
    font-size: 13px;
  }
  .dsfwd-config-input {
    height: 44px;
    padding: 0 12px;
    font-size: 16px;
  }
  .dsfwd-config-button {
    height: 44px;
    padding: 0 18px;
    font-size: 14px;
  }
}
@media (max-width: 520px) {
  .dsfwd-config-root {
    gap: 12px;
  }
  .dsfwd-config-row {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
  }
  .dsfwd-config-input,
  .dsfwd-config-button {
    flex: 1 1 auto;
    width: 100%;
  }
  .dsfwd-config-button {
    padding: 0 16px;
  }
}
`;function O({form:o,tt:e,view:s}){const a=o&&o.state,l=a&&a.value&&typeof a.value=="object"?a.value:{},n=typeof l[m]=="string"?l[m]:"",[f,c]=w(n),[r,g]=w(!1),[h,p]=w(null),u=R();if(E(()=>{c(n)},[n]),s==="summary")return n?e("config.summaryValue",{value:n}):e("config.summary");if(!o)return i("p",{className:"dsfwd-config-note"},e("config.unavailable"));const z=!!(a&&a.writable),B=!!(a&&a.status==="loading"),S=f.trim()===n,b=!z||r,k=()=>{b||S||(g(!0),p(null),Promise.resolve().then(()=>o.mutate([{op:"set",path:[m],value:f.trim()}],a&&a.revision)).then(d=>p(d?"saved":"error")).catch(()=>p("error")).finally(()=>g(!1)))};return i("div",{className:"dsfwd-config-root"},i("style",null,j),i("div",{className:"dsfwd-config-field"},i("label",{htmlFor:u,className:"dsfwd-config-label"},e("config.title")),i("p",{id:`${u}-description`,className:"dsfwd-config-description"},e("config.description")),i("div",{className:"dsfwd-config-row"},i("input",{id:u,type:"text",className:"dsfwd-config-input",value:f,placeholder:e("config.placeholder"),disabled:b,spellCheck:!1,autoComplete:"off","aria-describedby":`${u}-description`,onChange:d=>{c(d.target.value),p(null)},onKeyDown:d=>{d.key==="Enter"&&(d.preventDefault(),k())}}),i("button",{type:"button",className:"dsfwd-config-button",disabled:b||S,onClick:k},e(r?"config.saving":"config.save"))),B?i("p",{className:"dsfwd-config-note"},e("config.loading")):z?null:i("p",{className:"dsfwd-config-note"},e("config.readOnly")),h?i("p",{role:"status",className:h==="error"?"dsfwd-config-error":"dsfwd-config-note"},e(h==="error"?"config.failed":"config.saved")):null))}function N(o){const{controller:e,tt:s,view:a}=o,l=v(r=>e.subscribe(r),[e]),n=v(()=>e.getSnapshot(),[e]),c={state:F(l,n,n),mutate:(r,g)=>e.mutate(r,g)};return i(O,{form:c,tt:s,view:a})}return{name:"dsh-forward",inject:["slots","locale","configForms"],apply(o){o.effect(()=>o.locale.register(t,{en:_,zh:L}),"dsh-forward: labels");const e=o.locale.bind(t),s=o.configForms.get(y);o.effect(()=>o.slots.inject("plugins.bundle.config",()=>o.slots.register({name:"plugins.bundle.config",key:y,locale:t},a=>i(N,{...a,tt:e,controller:s}))),"dsh-forward: bundle settings"),o.effect(()=>o.slots.inject("plugins.row.config",()=>o.slots.register({name:"plugins.row.config",key:D,locale:t},a=>i(N,{...a,tt:e,controller:s}))),"dsh-forward: row settings")}}}});

}).call(typeof window !== "undefined" ? window : this);