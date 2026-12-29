(function(){
window.__ModuleLoader__.load({id:"@local/dsh-lock-screen",factory(ge){const ve=ge("react"),s=ve.createElement,{useCallback:j,useEffect:G,useId:q,useRef:X,useState:L,useSyncExternalStore:Fe}=ve,ne="dshLockScreen",Ce="dsh-lock-screen.password.v1",Ne="/api/dsh.lock-screen",re="dsh-lock-screen.locked.v1",Ge="dsh-lock-screen",Q="assets",fe="background",te=4,U=256,Ue=1e4,$e=5e3,Se=20*1024*1024,Le=String(Se/(1024*1024)),Ke=new Set(["image/png","image/jpeg","image/jpg","image/webp","image/gif","image/apng"]),Ye=/\.(png|jpe?g|webp|gif|apng)$/i,Ve="image/png,image/jpeg,image/webp,image/gif,image/apng,.png,.jpg,.jpeg,.webp,.gif,.apng",qe=30,Xe="M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.4061 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.5611 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.88321 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14.4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6.24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746L11.1749 14.4736ZM12.141 8.25988C12.141 8.09488 12.273 7.96338 12.439 7.96338C12.4765 7.96338 12.5105 7.97088 12.541 7.98188C12.5825 7.99688 12.6205 8.01938 12.6505 8.05338C12.7035 8.10588 12.7335 8.18088 12.7335 8.25988C12.7335 8.42489 12.6015 8.55639 12.4355 8.55639C12.2695 8.55639 12.141 8.42489 12.141 8.25988ZM15.1415 9.79893C14.949 9.87793 14.7565 9.94544 14.5715 9.95294C14.2845 9.96794 13.9715 9.85143 13.8015 9.70893C13.5375 9.48742 13.3485 9.36342 13.2695 8.97691C13.2355 8.8119 13.2545 8.55639 13.2845 8.40989C13.3525 8.09438 13.277 7.89187 13.0545 7.70787C12.8735 7.55786 12.643 7.51636 12.39 7.51636C12.2955 7.51636 12.209 7.47486 12.1445 7.44136C12.039 7.38886 11.9519 7.25735 12.035 7.09585C12.0615 7.04335 12.19 6.91584 12.22 6.89334C12.5635 6.69784 12.9595 6.76184 13.326 6.90834C13.6655 7.04735 13.9225 7.30236 14.292 7.66287C14.6695 8.09838 14.7375 8.21838 14.9525 8.54539C15.1225 8.8009 15.277 9.06341 15.3831 9.36392C15.4471 9.55142 15.3641 9.70493 15.1415 9.79893Z",Pe=(()=>{try{return typeof ge.asset=="function"?ge.asset("plugins/@local/dsh-lock-screen/assets/whale-1ff7b2f2f0d7.webp"):null}catch{return null}})(),Je={"action.lock":"Lock screen","action.lockNow":"Lock now","action.lockShort":"Lock","action.unlock":"Unlock","action.show":"Show","action.hide":"Hide","action.saving":"Saving...","action.cancel":"Cancel","action.remove":"Remove","action.setPassword":"Set password","action.updatePassword":"Update password","action.removePassword":"Remove password","action.uploadImage":"Upload image or animation","action.replaceImage":"Replace image","action.removeImage":"Remove background","settings.title":"Lock screen","settings.intro":"Lock the entire DeepSeek Harness page behind a password. The password is managed by the Host and shared by every page; the wallpaper stays in this browser.","settings.password.title":"Unlock password","settings.password.set":"Host password set","settings.password.unset":"No host password","settings.password.checking":"Checking Host password...","settings.password.unavailable":"Host unavailable","settings.password.emptyHint":"Set a Host password to start locking pages.","settings.password.current":"Current password","settings.password.new":"New password","settings.password.confirm":"Confirm password","settings.password.hint":"At least {min} characters (max {max}). Stored in the Host configuration and shared by all pages.","settings.password.saved":"Host password saved.","settings.password.updated":"Host password updated.","settings.password.removed":"Host password removed.","settings.password.removeHint":"Enter the current password above, then remove the Host password? Every page will stop locking.","settings.password.hostReadOnly":"This deployment can only change the password in the Host configuration.","settings.background.title":"Lock screen wallpaper","settings.background.description":"Upload a still image or an animated GIF/WebP/APNG. Leave empty for the built-in swimming DSH whale.","settings.background.builtin":"Built-in whale","settings.background.uploaded":"Wallpaper saved.","settings.background.removed":"Wallpaper removed.","settings.background.previewAlt":"Lock screen wallpaper preview","settings.background.requirements":"PNG, JPG, WebP, GIF, APNG · up to {max} MB","settings.lockUnsaved":"Save or clear the password fields before locking.","settings.note":"The lock overlay is a browser-side privacy screen: clearing site data or using devtools can remove it. The password is managed by the Host and shared by all pages.","lock.title":"Screen locked","lock.password":"Password","lock.passwordPlaceholder":"Enter password","lock.incorrect":"Incorrect password. Try again.","lock.verifyFailed":"Could not verify the password with the Host. Try again.","lock.verifying":"Checking...","lock.expand":"Show password input","setup.title":"Set a lock password","setup.description":"Set a password for this Host. Every page will use it. You can add a wallpaper later in Settings → Lock screen.","setup.submit":"Save and lock","setup.alreadySet":"A password is already set on the Host. Close this dialog and try locking again.","validation.tooShort":"Use at least {min} characters.","validation.tooLong":"Use at most {max} characters.","validation.mismatch":"The passwords do not match.","validation.wrongCurrent":"Current password is incorrect.","error.hostUnavailable":"Could not reach the Host lock service. Try again.","error.hostNotWriteable":"This deployment cannot change the password from the page. Edit the Host configuration instead.","error.hostSave":"The Host could not save the password.","error.invalidPassword":"The password must be {min}–{max} characters.","error.imageType":"Choose a PNG, JPG, WebP, GIF, or APNG image.","error.imageDecode":"That file could not be decoded as an image.","error.imageSize":"The image is too large. Choose a file no larger than {max} MB.","error.background":"Could not save the wallpaper in this browser."},Ze={"action.lock":"锁屏","action.lockNow":"立即锁屏","action.lockShort":"锁屏","action.unlock":"解锁","action.show":"显示","action.hide":"隐藏","action.saving":"正在保存...","action.cancel":"取消","action.remove":"移除","action.setPassword":"设置密码","action.updatePassword":"更新密码","action.removePassword":"移除密码","action.uploadImage":"上传图片或动图","action.replaceImage":"更换图片","action.removeImage":"移除背景","settings.title":"锁屏","settings.intro":"用密码锁住整个 DeepSeek Harness 页面。解锁密码由主机管理，所有页面共用；锁屏背景只保存在当前浏览器中。","settings.password.title":"解锁密码","settings.password.set":"主机已设置密码","settings.password.unset":"主机未设置密码","settings.password.checking":"正在检查主机密码...","settings.password.unavailable":"主机不可用","settings.password.emptyHint":"在主机上设置密码后即可开始锁屏。","settings.password.current":"当前密码","settings.password.new":"新密码","settings.password.confirm":"确认密码","settings.password.hint":"至少 {min} 个字符（最多 {max} 个）。密码保存在主机配置中，所有页面共用。","settings.password.saved":"主机密码已保存。","settings.password.updated":"主机密码已更新。","settings.password.removed":"主机密码已移除。","settings.password.removeHint":"请先在上方输入当前密码，再移除主机锁屏密码？移除后所有页面将停止锁屏。","settings.password.hostReadOnly":"当前部署只能在主机配置中修改密码。","settings.background.title":"锁屏背景","settings.background.description":"上传静态图片或动态 GIF/WebP/APNG，图片会铺满整个锁屏页面；不选择时使用内置 DSH 游动鲸鱼背景。","settings.background.builtin":"内置鲸鱼","settings.background.uploaded":"背景已保存。","settings.background.removed":"背景已移除。","settings.background.previewAlt":"锁屏背景预览","settings.background.requirements":"支持 PNG、JPG、WebP、GIF、APNG · 最大 {max} MB","settings.lockUnsaved":"请先保存或清空密码输入框，再锁屏。","settings.note":"锁屏遮罩是浏览器端的隐私保护：清除站点数据或使用开发者工具可以移除遮罩。密码由主机管理，所有页面共用。","lock.title":"屏幕已锁定","lock.password":"密码","lock.passwordPlaceholder":"请输入密码","lock.incorrect":"密码不正确，请重试。","lock.verifyFailed":"无法通过主机验证密码，请重试。","lock.verifying":"正在验证...","lock.expand":"展开密码输入","setup.title":"设置锁屏密码","setup.description":"为当前主机设置锁屏密码，所有页面共用这个密码。稍后可在“设置 → 锁屏”中上传背景。","setup.submit":"保存并锁屏","setup.alreadySet":"主机上已经设置了密码，请关闭后重新锁屏。","validation.tooShort":"密码至少需要 {min} 个字符。","validation.tooLong":"密码不能超过 {max} 个字符。","validation.mismatch":"两次输入的密码不一致。","validation.wrongCurrent":"当前密码不正确。","error.hostUnavailable":"无法连接主机锁屏服务，请重试。","error.hostNotWriteable":"当前部署无法在页面上修改密码，请在主机配置中修改。","error.hostSave":"主机无法保存密码。","error.invalidPassword":"密码长度需为 {min}–{max} 个字符。","error.imageType":"请选择 PNG、JPG、WebP、GIF 或 APNG 图片。","error.imageDecode":"无法将该文件解析为图片。","error.imageSize":"图片过大，请选择不超过 {max} MB 的文件。","error.background":"无法在当前浏览器中保存背景。"},Qe=`
      .dsh-lock-layer {
        position: fixed;
        top:0;right:0;bottom:0;left:0;inset: 0;
        height: 100vh;
        min-height: 100vh;
        z-index: 2147483000;
        pointer-events: auto;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px;
        box-sizing: border-box;
        overflow: hidden;
        background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary);
        font-family: inherit;
        outline: none;
        overscroll-behavior: contain;
        touch-action: manipulation;
      }
      .dsh-lock-layerCollapsed {
        cursor: pointer;
      }
      .dsh-lock-bg {
        position: absolute;
        top:0;right:0;bottom:0;left:0;inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .dsh-lock-bgDefault {
        background:
          radial-gradient(110% 85% at 50% 102%, rgba(12, 116, 178, 0.55), transparent 64%),
          radial-gradient(75% 65% at 16% 10%, rgba(32, 86, 178, 0.34), transparent 66%),
          linear-gradient(180deg, #020711 0%, #031725 56%, #04263a 100%);
        overflow: hidden;
      }
      .dsh-lock-whale {
        --dsh-lock-whale-opacity: 0.88;
        position: absolute;
        left: 50%;
        top: 68%;
        width: clamp(150px, 20vw, 400px);
        height: auto;
        aspect-ratio: 400 / 294;
        pointer-events: none;
        opacity: var(--dsh-lock-whale-opacity);
        display: block;
        backface-visibility: visible;
        transform-origin: 50% 50%;
        transform: translate(-50%, -50%);
      }
      .dsh-lock-whaleAnimated {
        opacity: 0;
        animation: dshLockWhaleFadeIn 700ms ease-out forwards;
      }
      @keyframes dshLockWhaleFadeIn {
        from {
          opacity: 0;
        }
        to {
          opacity: var(--dsh-lock-whale-opacity);
        }
      }
      .dsh-lock-scrim {
        position: absolute;
        top:0;right:0;bottom:0;left:0;inset: 0;
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.52), rgba(0, 0, 0, 0.72));
        pointer-events: none;
      }
      .dsh-lock-scrimDefault {
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.58));
      }
      .dsh-lock-content {
        position: relative;
        z-index: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: clamp(16px, 3vw, 24px);
        width: 100%;
        min-width: 0;
        min-height: 0;
        max-height: 100%;
        overflow: auto;
        overflow-x: hidden;
        padding: 8px 0;
        box-sizing: border-box;
      }
      .dsh-lock-clock {
        text-align: center;
        color: #fff;
        text-shadow: 0 2px 18px rgba(0, 0, 0, 0.38);
        -webkit-user-select: none;
        user-select: none;
      }
      .dsh-lock-clockTime {
        font-size: clamp(46px, 8vw, 82px);
        line-height: 1;
        font-weight: 300;
        letter-spacing: -0.02em;
        font-variant-numeric: tabular-nums;
      }
      .dsh-lock-clockDate {
        margin-top: 10px;
        font-size: 14px;
        line-height: 20px;
        opacity: 0.92;
      }
      .dsh-lock-card {
        display: flex;
        flex-direction: column;
        gap: 14px;
        width: min(360px, 100%);
        min-width: 0;
        box-sizing: border-box;
        padding: 28px;
        border: 0.5px solid var(--dsw-alias-border-l2);
        border-radius: 20px;
        background: var(--dsw-alias-bg-overlay);
        color: var(--dsw-alias-label-primary);
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.26);
        overflow-wrap: anywhere;
      }
      .dsh-lock-unlock {
        position: relative;
        width: min(320px, 100%);
        box-sizing: border-box;
      }
      .dsh-lock-unlock .dsh-lock-card {
        width: 100%;
        padding: 18px;
        gap: 10px;
        border-radius: 16px;
        box-shadow: 0 16px 44px rgba(0, 0, 0, 0.22);
      }
      .dsh-lock-unlock .dsh-lock-cardTitle {
        font-size: 15px;
        line-height: 20px;
        text-align: center;
      }
      /* Keep the hidden form in flow so the clock does not jump when the unlock box folds. */
      .dsh-lock-cardHidden {
        visibility: hidden;
        pointer-events: none;
      }
      .dsh-lock-expand {
        position: absolute;
        left: 50%;
        top: 50%;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 52px;
        height: 52px;
        box-sizing: border-box;
        padding: 0;
        border: 0.5px solid var(--dsw-alias-border-l2);
        border-radius: 50%;
        background: var(--dsw-alias-bg-overlay);
        color: var(--dsw-alias-brand-primary);
        box-shadow: 0 16px 44px rgba(0, 0, 0, 0.22);
        cursor: pointer;
        font: inherit;
        outline: none;
        touch-action: manipulation;
        transform: translate(-50%, -50%);
      }
      .dsh-lock-expand:hover {
        background: var(--dsw-alias-bg-layer-2);
      }
      .dsh-lock-expand:focus {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 3px;
      }
      .dsh-lock-cardIcon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        border-radius: 10px;
        border: 0.5px solid var(--dsw-alias-border-l2);
        background: var(--dsw-alias-bg-layer-2);
        color: var(--dsw-alias-brand-primary);
      }
      .dsh-lock-cardTitle {
        margin: 0;
        font-size: 20px;
        line-height: 28px;
        font-weight: 600;
      }
      .dsh-lock-cardSubtitle {
        margin: -6px 0 2px;
        font-size: 13px;
        line-height: 20px;
        color: var(--dsw-alias-label-secondary);
      }
      .dsh-lock-field {
        display: flex;
        flex-direction: column;
        gap: 6px;
        min-width: 0;
      }
      .dsh-lock-label {
        font-size: 13px;
        line-height: 18px;
        color: var(--dsw-alias-label-secondary);
      }
      .dsh-lock-input {
        width: 100%;
        height: 38px;
        box-sizing: border-box;
        padding: 0 12px;
        border: 0.5px solid var(--dsw-alias-border-l2);
        border-radius: 10px;
        background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-label-primary);
        font: inherit;
        font-size: 14px;
        line-height: 22px;
        outline: none;
      }
      .dsh-lock-input:focus {
        border-color: var(--dsw-alias-brand-primary);box-shadow:0 0 0 2px var(--dsw-alias-brand-primary);
        box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, transparent);
      }
      .dsh-lock-input::placeholder {
        color: var(--dsw-alias-label-secondary);
        opacity: 0.72;
      }
      .dsh-lock-input:disabled {
        opacity: 0.6;
      }
      .dsh-lock-input:read-only {
        opacity: 0.72;
      }
      .dsh-lock-secret {
        position: relative;
        display: flex;
        align-items: center;
      }
      .dsh-lock-secret .dsh-lock-input {
        padding-inline-end: 58px;
      }
      .dsh-lock-reveal {
        position: absolute;
        inset-inline-end: 4px;
        height: 28px;
        padding: 0 8px;
        border: none;
        border-radius: 7px;
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        font: inherit;
        font-size: 12px;
        cursor: pointer;
      }
      @media (hover: hover) {
        .dsh-lock-reveal:hover {
          color: var(--dsw-alias-label-primary);background:var(--dsw-alias-brand-primary);
          background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);
        }
      }
      .dsh-lock-primary,
      .dsh-lock-secondary,
      .dsh-lock-link {
        font: inherit;
        cursor: pointer;
      }
      .dsh-lock-primary {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        height: 38px;
        padding: 0 16px;
        border: 0.5px solid var(--dsw-alias-brand-primary);
        border-radius: 10px;background:var(--dsw-alias-brand-primary);
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, transparent);
        color: var(--dsw-alias-label-primary);
        font-size: 14px;
        font-weight: 500;
        white-space: nowrap;
      }
      @media (hover: hover) {
        .dsh-lock-primary:hover:not(:disabled) {background:var(--dsw-alias-brand-primary);
          background: color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, transparent);
        }
      }
      .dsh-lock-primary:disabled {
        opacity: 0.48;
        cursor: default;
      }
      .dsh-lock-secondary {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        height: 34px;
        padding: 0 12px;
        border: 0.5px solid var(--dsw-alias-border-l2);
        border-radius: 9px;
        background: transparent;
        color: var(--dsw-alias-label-primary);
        font-size: 13px;
        white-space: nowrap;
      }
      @media (hover: hover) {
        .dsh-lock-secondary:hover:not(:disabled) {
          border-color: var(--dsw-alias-brand-primary);background:var(--dsw-alias-brand-primary);
          background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);
        }
      }
      .dsh-lock-secondary:disabled {
        opacity: 0.5;
        cursor: default;
      }
      .dsh-lock-link {
        align-self: flex-start;
        padding: 0;
        border: none;
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        font-size: 13px;
        text-decoration: underline;
      }
      @media (hover: hover) {
        .dsh-lock-link:hover {
          color: var(--dsw-alias-label-primary);
        }
      }
      .dsh-lock-link:disabled {
        opacity: 0.5;
        cursor: default;
      }
      .dsh-lock-error,
      .dsh-lock-note {
        margin: 0;
        font-size: 13px;
        line-height: 20px;
        overflow-wrap: anywhere;
      }
      .dsh-lock-error {
        box-sizing: border-box;
        padding: 8px 10px;
        border-inline-start: 2px solid var(--dsw-alias-state-error-primary);
        border-radius: 8px;background:var(--dsw-alias-state-error-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent);
        color: var(--dsw-alias-label-primary);
      }
      .dsh-lock-success {
        box-sizing: border-box;
        margin: 0;
        padding: 8px 10px;
        border-inline-start: 2px solid var(--dsw-alias-state-success-primary);
        border-radius: 8px;background:var(--dsw-alias-state-success-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 10%, transparent);
        color: var(--dsw-alias-label-primary);
        font-size: 13px;
        line-height: 20px;
        overflow-wrap: anywhere;
      }
      .dsh-lock-composerShortcut {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        gap: 4px;
        height: 28px;
        padding: 0 8px;
        box-sizing: border-box;
        border: none;
        border-radius: var(--dsw-radius-sm, 8px);
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        font: inherit;
        font-size: 13px;
        line-height: 20px;
        font-weight: 500;
        white-space: nowrap;
        cursor: pointer;
      }
      @media (hover: hover) {
        .dsh-lock-composerShortcut:hover {
          background: var(--dsw-alias-interactive-bg-hover);
        }
      }
      .dsh-lock-composerShortcut:focus {
        outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
        outline-offset: 2px;
      }
      .dsh-lock-composerShortcutLabel {
        min-width: 0;
        line-height: 20px;
      }
      @container (width <= 560px) {
        .dsh-lock-composerShortcut {
          width: 28px;
          padding: 0;
        }
        .dsh-lock-composerShortcutLabel {
          display: none;
        }
      }
      @media (max-width: 640px) {
        .dsh-lock-composerShortcut {
          width: 28px;
          padding: 0;
        }
        .dsh-lock-composerShortcutLabel {
          display: none;
        }
      }
      .dsh-lock-note {
        font-size: 12px;
        line-height: 18px;
        color: var(--dsw-alias-label-secondary);
      }
      .dsh-lock-settings {
        display: flex;
        flex-direction: column;
        gap: clamp(20px, 3vw, 28px);
        width: 100%;
        max-width: 720px;
        min-width: 0;
        padding: 8px env(safe-area-inset-right, 0px) max(8px, env(safe-area-inset-bottom, 0px)) env(safe-area-inset-left, 0px);
        box-sizing: border-box;
        color: var(--dsw-alias-label-primary);
        container-type: inline-size;
        overflow-wrap: anywhere;
      }
      .dsh-lock-settingsHeader {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 16px;
        row-gap: 12px;
        min-width: 0;
      }
      .dsh-lock-settingsHeader > div {
        flex: 1 1 260px;
        min-width: 0;
      }
      .dsh-lock-settingsHeader > .dsh-lock-primary {
        flex: none;
      }
      @container (width <= 540px) {
        .dsh-lock-settingsHeader {
          flex-direction: column;
          align-items: stretch;
        }
        .dsh-lock-settingsHeader > div {
          flex: none;
        }
        .dsh-lock-settingsHeader > .dsh-lock-primary {
          width: 100%;
        }
      }
      .dsh-lock-settingsTitle {
        margin: 0;
        font-size: 18px;
        line-height: 28px;
        font-weight: 500;
      }
      .dsh-lock-settingsIntro {
        margin: 6px 0 0;
        font-size: 14px;
        line-height: 22px;
        color: var(--dsw-alias-label-secondary);
        overflow-wrap: anywhere;
      }
      .dsh-lock-section {
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-width: 0;
      }
      .dsh-lock-sectionTitle {
        margin: 0;
        font-size: 13px;
        line-height: 22px;
        font-weight: 500;
      }
      .dsh-lock-panel {
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-width: 0;
        box-sizing: border-box;
        padding: 16px;
        border: 0.5px solid var(--dsw-alias-border-l1);
        border-radius: 14px;
        background: var(--dsw-alias-bg-layer-1);
      }
      .dsh-lock-form {
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-width: 0;
      }
      .dsh-lock-statusRow {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 10px;
      }
      .dsh-lock-status {
        display: inline-flex;
        align-items: center;
        min-height: 22px;
        max-width: 100%;
        padding: 0 8px;
        box-sizing: border-box;
        border: 0.5px solid var(--dsw-alias-border-l2);
        border-radius: 999px;
        background: var(--dsw-alias-bg-layer-2);
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 18px;
        overflow-wrap: anywhere;
      }
      .dsh-lock-status[data-set='true'] {border-color:var(--dsw-alias-state-success-primary);
        border-color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 45%, transparent);background:var(--dsw-alias-state-success-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 10%, var(--dsw-alias-bg-layer-2));
        color: var(--dsw-alias-label-primary);
      }
      .dsh-lock-hint {
        margin: 0;
        font-size: 13px;
        line-height: 20px;
        color: var(--dsw-alias-label-secondary);
        overflow-wrap: anywhere;
      }
      .dsh-lock-actions {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
        min-width: 0;
      }
      .dsh-lock-confirm {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 12px;
        box-sizing: border-box;border:0.5px solid var(--dsw-alias-state-warn-primary);
        border: 0.5px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 40%, transparent);
        border-radius: 10px;background:var(--dsw-alias-state-warn-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 8%, transparent);
      }
      .dsh-lock-preview {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        aspect-ratio: 16 / 9;
        overflow: hidden;
        box-sizing: border-box;
        border: 0.5px solid var(--dsw-alias-border-l2);
        border-radius: 12px;
        background:
          radial-gradient(110% 85% at 50% 102%, rgba(12, 116, 178, 0.55), transparent 64%),
          radial-gradient(75% 65% at 16% 10%, rgba(32, 86, 178, 0.34), transparent 66%),
          linear-gradient(180deg, #020711 0%, #031725 56%, #04263a 100%);
        color: var(--dsw-alias-label-secondary);
        font-size: 13px;
        text-align: center;
      }
      .dsh-lock-preview img:not(.dsh-lock-whale) {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .dsh-lock-preview .dsh-lock-whale {
        width: 26%;
        top: 56%;
        --dsh-lock-whale-opacity: 0.9;
      }
      .dsh-lock-previewNote {
        position: absolute;
        inset-inline-start: 8px;
        bottom: 8px;
        padding: 2px 8px;
        border-radius: 999px;background:var(--dsw-alias-bg-base);
        background: color-mix(in srgb, var(--dsw-alias-bg-base) 76%, transparent);
        color: var(--dsw-alias-label-primary);
        font-size: 12px;
        line-height: 18px;
        pointer-events: none;
      }
      .dsh-lock-modalRoot {
        position: fixed;
        top:0;right:0;bottom:0;left:0;inset: 0;
        height: 100vh;
        min-height: 100vh;
        z-index: 2147483000;
        pointer-events: auto;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px;
        box-sizing: border-box;
        overflow: auto;
        outline: none;
        overscroll-behavior: contain;
        touch-action: manipulation;
      }
      .dsh-lock-modalMask {
        position: absolute;
        top:0;right:0;bottom:0;left:0;inset: 0;
        background: rgba(0, 0, 0, 0.42);
        -webkit-backdrop-filter: blur(2px);
        backdrop-filter: blur(2px);
      }
      .dsh-lock-modalCard {
        position: relative;
        width: min(420px, 100%);
        max-height: 100%;
        overflow: auto;
      }
      @media (max-width: 560px) {
        .dsh-lock-card {
          padding: 16px;
        }
        .dsh-lock-unlock {
          width: 100%;
        }
        .dsh-lock-unlock .dsh-lock-card {
          padding: 16px;
        }
      }
      @media (max-width: 1024px), (pointer: coarse) {
        .dsh-lock-layer,
        .dsh-lock-modalRoot {
          padding: max(16px, env(safe-area-inset-top)) max(16px, env(safe-area-inset-right)) max(16px, env(safe-area-inset-bottom)) max(16px, env(safe-area-inset-left));
        }
        .dsh-lock-input {
          height: 44px;
          font-size: 16px;
        }
        .dsh-lock-primary {
          height: 44px;
        }
        .dsh-lock-secondary {
          height: 44px;
        }
        .dsh-lock-reveal {
          height: 40px;
        }
        .dsh-lock-link {
          display: inline-flex;
          align-items: center;
          min-height: 44px;
          padding: 0 2px;
        }
        .dsh-lock-composerShortcut {
          min-width: 40px;
          height: 40px;
        }
      }
      @media (max-width: 640px) {
        .dsh-lock-headerLock {
          width: 44px;
          padding: 0;
        }
        .dsh-lock-headerLockLabel {
          display: none;
        }
        .dsh-lock-composerShortcut {
          width: 40px;
          padding: 0;
        }
      }
      /* The DSH desktop settings header is 54px high; center the larger
         tablet-sized action inside it without pushing into the options row. */
      @media (min-width: 768px) and (max-width: 1024px), (pointer: coarse) and (min-width: 768px) {
        .dsh-lock-headerLock {
          height: 40px;
          transform: translateY(-6px);
        }
      }
      @media (max-width: 767px) {
        .dsh-lock-headerLock {
          height: 44px;
        }
      }
      @media (max-width: 640px) and (pointer: coarse) {
        .dsh-lock-composerShortcut {
          width: 40px;
          padding: 0;
        }
      }
      @media (max-width: 640px), (max-width: 932px) and (max-height: 520px) {
        .dsh-lock-modalRoot {
          align-items: flex-end;
          justify-content: center;
          padding: 0;
          overflow: hidden;
        }
        .dsh-lock-card.dsh-lock-modalCard {
          width: 100%;
          max-width: 100%;
          max-height: 100vh;
          border-radius: 18px 18px 0 0;
          padding: max(16px, env(safe-area-inset-top)) max(16px, env(safe-area-inset-right)) calc(16px + env(safe-area-inset-bottom)) max(16px, env(safe-area-inset-left));
          overflow: auto;
        }
      }
      @media (max-height: 560px) {
        .dsh-lock-layer {
          align-items: flex-start;
          padding-top: max(12px, env(safe-area-inset-top));
          padding-bottom: max(12px, env(safe-area-inset-bottom));
        }
        .dsh-lock-clock {
          display: none;
        }
        .dsh-lock-content {
          gap: 0;
        }
      }
      @media (max-width: 640px) {
        .dsh-lock-whale {
          width: clamp(110px, 28vw, 160px);
          --dsh-lock-whale-opacity: 0.82;
        }
      }
      @media (max-width: 640px) and (min-height: 561px) {
        .dsh-lock-whale {
          top: 78%;
        }
      }
      @media (prefers-reduced-motion: no-preference) {
        .dsh-lock-card,
        .dsh-lock-modalCard {
          animation: dshLockRise 160ms ease-out;
        }
        @keyframes dshLockRise {
          from {
            opacity: 0;
            transform: translateY(6px) scale(0.99);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      }
    `;function et(e){let o=e;const t=new Set;return{get(){return o},set(n){const r=typeof n=="function"?n(o):{...o,...n};if(r!==o){o=r;for(const g of Array.from(t))g()}},subscribe(n){return t.add(n),()=>{t.delete(n)}}}}const x=et({hostPhase:"loading",configured:!1,writeable:!1,locked:!1,background:null,setupOpen:!1,settingsDirty:!1,settingsBusy:!1});function de(){return Fe(x.subscribe,x.get,x.get)}function tt(e){try{return window.localStorage.getItem(e)}catch{return null}}function ot(){return tt(re)==="1"}function ie(e){try{e?window.localStorage.setItem(re,"1"):window.localStorage.removeItem(re)}catch{}}async function me(e){const o=await fetch(Ne,{method:"POST",credentials:"same-origin",headers:{"content-type":"application/json",accept:"application/json"},body:JSON.stringify(e)});let t=null;try{t=await o.json()}catch{t=null}if(!o.ok||t===null||t.ok===!1){const n=t&&typeof t.error=="string"?t.error:"request-failed",r=new Error(n);throw r.code=n,r.status=o.status,r}return t}async function st(e){let o;try{o=await me({op:"verify",password:e})}catch{return"error"}const t=o.configured!==!1;return x.set({hostPhase:"ready",configured:t,writeable:o.writeable===!0}),t?o.match===!0?"ok":"mismatch":"unconfigured"}async function Ee(e,o){const t={op:"set",password:e};o!==void 0&&(t.currentPassword=o);const n=await me(t);return x.set({hostPhase:"ready",configured:n.configured===!0,writeable:n.writeable===!0}),Me(),n}async function nt(e){const o=await me({op:"clear",currentPassword:e});return x.set({hostPhase:"ready",configured:o.configured===!0,writeable:o.writeable===!0}),Me(),o}function be(e,o){const t=o&&typeof o=="object"?o.code:void 0;return t==="wrong-current"?e("validation.wrongCurrent"):t==="invalid-password"?e("error.invalidPassword",{min:te,max:U}):e(t==="not-writeable"?"error.hostNotWriteable":t==="config-save-failed"?"error.hostSave":"error.hostUnavailable")}let le=null,J=null;function Me(){if(J!==null)try{J.postMessage("changed")}catch{}}async function oe(){return le!==null||(le=(async()=>{try{const e=await fetch(Ne,{credentials:"same-origin",headers:{accept:"application/json"}});if(!e.ok)throw new Error(`HTTP ${e.status}`);const o=await e.json(),t=o&&o.configured===!0,n=o&&o.writeable===!0,r=x.get(),g={hostPhase:"ready",configured:t,writeable:n};return!t&&r.locked?(ie(!1),x.set({...g,locked:!1,setupOpen:!1}),xe()):x.set(g),x.get()}catch(e){throw x.set({hostPhase:"error"}),e}finally{le=null}})()),le}function we(){return new Promise((e,o)=>{if(!("indexedDB"in globalThis)||globalThis.indexedDB===null){o(new Error("no-indexeddb"));return}const t=globalThis.indexedDB.open(Ge,1);t.onupgradeneeded=()=>{const n=t.result;n.objectStoreNames.contains(Q)||n.createObjectStore(Q)},t.onsuccess=()=>e(t.result),t.onerror=()=>o(t.error||new Error("indexeddb-open")),t.onblocked=()=>o(new Error("indexeddb-blocked"))})}async function at(e){const o=await we();try{await new Promise((t,n)=>{const r=o.transaction(Q,"readwrite");r.objectStore(Q).put({blob:e,name:e.name||"background",type:e.type||"",size:e.size||0},fe),r.oncomplete=()=>t(),r.onerror=()=>n(r.error||new Error("indexeddb-put")),r.onabort=()=>n(r.error||new Error("indexeddb-abort"))})}finally{o.close()}}async function rt(){const e=await we();try{return await new Promise((o,t)=>{const r=e.transaction(Q,"readonly").objectStore(Q).get(fe);r.onsuccess=()=>o(r.result||null),r.onerror=()=>t(r.error||new Error("indexeddb-get"))})}finally{e.close()}}async function it(){const e=await we();try{await new Promise((o,t)=>{const n=e.transaction(Q,"readwrite");n.objectStore(Q).delete(fe),n.oncomplete=()=>o(),n.onerror=()=>t(n.error||new Error("indexeddb-delete")),n.onabort=()=>t(n.error||new Error("indexeddb-abort"))})}finally{e.close()}}function lt(e){const o=typeof e.type=="string"?e.type.toLowerCase():"";return Ke.has(o)?!0:o===""&&Ye.test(e.name||"")}function Ie(e){return new Promise(o=>{const t=URL.createObjectURL(e),n=new Image;n.onload=()=>{URL.revokeObjectURL(t),o(!0)},n.onerror=()=>{URL.revokeObjectURL(t),o(!1)},n.src=t})}function ct(e){return typeof globalThis.createImageBitmap=="function"?globalThis.createImageBitmap(e).then(o=>(o&&typeof o.close=="function"&&o.close(),!0),()=>Ie(e)):Ie(e)}function ue(e){const o=x.get().background;if(o&&o.url)try{URL.revokeObjectURL(o.url)}catch{}if(!e||!(e.blob instanceof Blob)){x.set({background:null});return}const t=e.blob;x.set({background:{url:URL.createObjectURL(t),name:e.name||"background",type:e.type||t.type||"",size:t.size||e.size||0}})}let pe=0,Z=null;function ke(){if(pe+=1,Z!==null)try{Z.postMessage("changed")}catch{}}function Te(){x.set({locked:ot()})}let ye=null;function ze(){const e=document.activeElement;ye=e instanceof HTMLElement&&e!==document.body?e:null}function xe(){const e=ye;ye=null,!(!(e instanceof HTMLElement)||!e.isConnected)&&window.requestAnimationFrame(()=>{e.isConnected&&e.focus({preventScroll:!0})})}async function he(){let e=x.get();if(!(e.locked||e.setupOpen)){if(e.hostPhase!=="ready"||!e.configured){try{await oe()}catch{return}if(e=x.get(),e.locked||e.setupOpen)return}if(!e.configured){ze(),x.set({setupOpen:!0});return}ze(),ie(!0),x.set({locked:!0,setupOpen:!1})}}function De(){ie(!1),x.set({locked:!1}),xe()}function He(e){return e===null?[]:Array.from(e.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')).filter(o=>o.getClientRects().length>0&&window.getComputedStyle(o).visibility!=="hidden")}function Ae(e,o){if(e.key!=="Tab"||o===null)return;const t=He(o);if(t.length===0){e.preventDefault();return}const n=t[0],r=t[t.length-1],g=document.activeElement,p=t.indexOf(g);if(e.shiftKey){p<=0&&(e.preventDefault(),r.focus());return}(p===-1||p===t.length-1)&&(e.preventDefault(),n.focus())}function S(e){e.stopPropagation()}function ae({size:e=16}){return s("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":!0},s("rect",{x:5,y:10,width:14,height:11,rx:2.5,stroke:"currentColor",strokeWidth:1.8}),s("path",{d:"M8 10V7.5a4 4 0 0 1 8 0V10",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round"}),s("circle",{cx:12,cy:15.5,r:1.5,fill:"currentColor"}))}function ce(e,o){return e+Math.random()*(o-e)}function dt(e){if(typeof e.animate!="function")return()=>{};const o=e.parentElement;if(o===null)return()=>{};const t=o.clientWidth,n=o.clientHeight,r=e.getBoundingClientRect(),g=o.getBoundingClientRect(),p=r.width,h=r.height;if(t<=0||n<=0||p<=0||h<=0)return()=>{};const f=r.left+p*.5-(g.left+o.clientLeft),v=r.top+h*.5-(g.top+o.clientTop),a=Math.min(t,n)*.72,N=.38,z=Math.min(n*.6,t*.5),M=Math.min(110,Math.max(55,Math.max(t,n)*.06)),y=Math.max(3,Math.min(16,M*.06)),I=20,P=i=>{const d=Math.abs(Math.cos(i)),u=Math.abs(Math.sin(i));return{x:d*p*.5+u*h*.5,y:u*p*.5+d*h*.5}},O=(i,d,u)=>i==="left"?{x:-u.x-y,y:d}:i==="right"?{x:t+u.x+y,y:d}:i==="top"?{x:d,y:-u.y-y}:{x:d,y:n+u.y+y},E=(i,d)=>{const u=d.x-i.x,l=d.y-i.y,m=u<0?1:u>0?-1:1;return{dx:u,dy:l,mirror:m,angle:m===1?Math.atan2(-l,-u):Math.atan2(l,u)}},B=(i,d,u)=>{const l=Math.hypot(i,d);return l>0?u==="left"||u==="right"?Math.abs(i)/l:Math.abs(d)/l:0},K=(i,d)=>{const u=d.x-i.x,l=d.y-i.y;let m=0,b=1;const T=[[-u,i.x],[u,t-i.x],[-l,i.y],[l,n-i.y]];for(const[w,c]of T){if(w===0){if(c<0)return 0;continue}const k=c/w;if(w<0){if(k>b)return 0;k>m&&(m=k)}else{if(k<m)return 0;k<b&&(b=k)}}return Math.hypot(u,l)*Math.max(0,b-m)},W=(i,d,u,l)=>{let m=0,b={x:0,y:0},T={x:0,y:0},w={dx:0,dy:0,mirror:1,angle:0};for(let c=0;c<5;c+=1){const k=P(m);if(b=O(i,u,k),T=O(d,l,k),w=E(b,T),Math.abs(w.angle-m)<1e-5)break;m=w.angle}return{start:b,end:T,heading:w}},C=(i,d)=>{const u=i.heading.dx,l=i.heading.dy,m=Math.hypot(u,l),b=-l/m,T=u/m,w=[],c=[0];let k=null;for(let R=0;R<=I;R+=1){const _=R/I,Y=d.a*Math.sin(Math.PI*_)+d.b*Math.sin(Math.PI*2*_),V={x:i.start.x+u*_+b*Y,y:i.start.y+l*_+T*Y};k!==null&&c.push(c[c.length-1]+Math.hypot(V.x-k.x,V.y-k.y)),w.push(V),k=V}return{points:w,cumulative:c,length:c[c.length-1]}},H=(i,d)=>{let u=0,l=!1;for(let m=0;m<i.points.length-1;m+=1){const b=i.points[m],T=i.points[m+1],w=T.x-b.x;let c=0,k=1;if(w===0){if(b.x<-d.x||b.x>t+d.x){u===1&&(u=2);continue}}else{const Y=(-d.x-b.x)/w,V=(t+d.x-b.x)/w;if(c=Math.max(0,Math.min(Y,V)),k=Math.min(1,Math.max(Y,V)),!(k>=c)){u===1&&(u=2);continue}}const R=b.y+(T.y-b.y)*c,_=b.y+(T.y-b.y)*k;if(R<-d.y||R>n+d.y||_<-d.y||_>n+d.y||u===2)return!1;u=1,l=!0}return l};let D=Math.random()<.5?"left":"right";const A=()=>{const i=D,d=i==="left"?"right":"left";let u=null;for(let m=0;m<64;m+=1){const b=ce(n*.05,n*.95),T=ce(n*.05,n*.95);if(Math.abs(T-b)>z)continue;const w=W(i,d,b,T);if(!(K(w.start,w.end)>=a))continue;const c=Math.hypot(w.heading.dx,w.heading.dy);if(!(c>0)||B(w.heading.dx,w.heading.dy,i)<N||B(w.heading.dx,w.heading.dy,d)<N)continue;const k=P(w.heading.angle),R=Math.min(Math.min(t,n)*.18,c*.08);if(!(R>0))continue;const _=R*ce(.35,1)*(Math.random()<.5?-1:1),Y=_*ce(-.2,.2),V=-w.heading.dy/c,Be=w.heading.dx/c,Re=Math.PI*(_+2*Y),je=Math.PI*(-_+2*Y);if(B(w.heading.dx+V*Re,w.heading.dy+Be*Re,i)<N||B(w.heading.dx+V*je,w.heading.dy+Be*je,d)<N)continue;const We=C(w,{a:_,b:Y});if(!H(We,k))continue;const _e={...w,entryEdge:i,exitEdge:d,route:We,bulge:{a:_,b:Y}};return u=u||_e,_e}if(u!==null)return u;const l=W(i,d,n*.5,n*.5);return{...l,entryEdge:i,exitEdge:d,route:C(l,{a:0,b:0}),bulge:{a:0,b:0}}},$=(i,d)=>{const u=d.angle*180/Math.PI,l=i.x-p*.5-f,m=i.y-h*.5-v;return`translate3d(${l.toFixed(2)}px, ${m.toFixed(2)}px, 0) rotate(${u.toFixed(2)}deg) scaleX(${d.mirror})`};let F=null,ee=!1;const se=()=>{if(ee)return;const i=A();if(i===null)return;D=i.exitEdge;const d=i.route.length,u=Math.max(4200,Math.min(4e4,d/M*1e3*ce(.9,1.12))),l=Math.max(1,Math.round(u/1e3*qe)),m=i.route.points.map((w,c)=>({transform:$(w,i.heading),offset:c===0?0:c===i.route.points.length-1?1:i.route.cumulative[c]/d})),b=e.animate(m,{duration:u,iterations:1,easing:`steps(${l}, end)`,fill:"forwards"}),T=F;F=b,T!==null&&(T.onfinish=null,T.oncancel=null,T.cancel()),b.onfinish=()=>{ee||F!==b||se()}};return se(),()=>{ee=!0,F!==null&&(F.onfinish=null,F.oncancel=null,F.cancel(),F=null)}}function ut(){const e=`dshLockWhale-${q().replace(/[^a-zA-Z0-9_-]/g,"")}`;return s("svg",{className:"dsh-lock-whale",viewBox:"-0.5 -0.5 24.5 18",preserveAspectRatio:"xMidYMid meet","aria-hidden":!0,focusable:!1},s("defs",null,s("linearGradient",{id:e,x1:"0",y1:"0",x2:"1",y2:"1"},s("stop",{offset:"0",stopColor:"#7aaaff"}),s("stop",{offset:"0.55",stopColor:"#5686fe"}),s("stop",{offset:"1",stopColor:"#4176e6"}))),s("path",{d:Xe,fill:`url(#${e})`}))}function Oe({paused:e=!1}){const o=ht(),t=gt(),[n,r]=L(!1),g=X(null),h=!(e||!t||o)&&!n&&Pe!==null;return G(()=>{if(!h)return;const f=g.current;if(f===null)return;let v=()=>{},a=0,N="";const z=()=>{const P=f.parentElement;return P===null?"":[P.clientWidth,P.clientHeight,f.offsetWidth,f.offsetHeight,f.offsetLeft,f.offsetTop].join(":")},M=()=>{const P=z();P!==N&&(v(),v=dt(f),N=P)},y=()=>{a!==0&&window.clearTimeout(a),a=window.setTimeout(()=>{a=0,M()},140)};M(),window.addEventListener("resize",y);let I=null;return typeof ResizeObserver=="function"&&f.parentElement!==null&&(I=new ResizeObserver(y),I.observe(f.parentElement),I.observe(f)),()=>{a!==0&&window.clearTimeout(a),window.removeEventListener("resize",y),I!==null&&I.disconnect(),v()}},[h]),h?s("img",{ref:g,className:"dsh-lock-whale dsh-lock-whaleAnimated",src:Pe,alt:"",draggable:!1,decoding:"async",width:400,height:294,"aria-hidden":!0,onError:()=>r(!0)}):s(ut)}function pt(){const[e,o]=L(()=>new Date);return G(()=>{const t=window.setInterval(()=>o(new Date),15e3);return()=>window.clearInterval(t)},[]),e}function ht(){const[e,o]=L(()=>typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);return G(()=>{if(typeof window.matchMedia!="function")return;const t=window.matchMedia("(prefers-reduced-motion: reduce)"),n=()=>o(t.matches);return n(),typeof t.addEventListener=="function"?(t.addEventListener("change",n),()=>t.removeEventListener("change",n)):(t.addListener(n),()=>t.removeListener(n))},[]),e}function gt(){const[e,o]=L(()=>document.visibilityState!=="hidden");return G(()=>{const t=()=>o(document.visibilityState!=="hidden");return t(),document.addEventListener("visibilitychange",t),()=>document.removeEventListener("visibilitychange",t)},[]),e}function ft(e,o){G(()=>{if(e===null)return;const t=o.current;if(t===null)return;const n=a=>a instanceof Node&&t.contains(a),r=["keydown","keyup","keypress","beforeinput","input","paste","copy","cut","contextmenu","dragstart","dragenter","dragover","dragleave","drop","wheel","touchstart","touchmove","mousedown","mouseup","dblclick"],g=a=>{if(!n(a.target)){if(a.type==="keydown"&&a.key==="Tab"){const N=He(t);if(N.length>0){a.stopImmediatePropagation(),a.preventDefault(),N[a.shiftKey?N.length-1:0].focus();return}}a.stopImmediatePropagation(),a.preventDefault()}};for(const a of r)window.addEventListener(a,g,!0);const p=t.closest("[data-document-portal]")||t,h=[],f=a=>{a instanceof HTMLElement&&(a===p||a.contains(t)||"inert"in a&&(a.inert||h.includes(a)||(h.push(a),a.inert=!0)))};for(const a of Array.from(document.body.children))f(a);const v=new MutationObserver(a=>{for(const N of a)for(const z of N.addedNodes)z.parentNode===document.body&&f(z)});return v.observe(document.body,{childList:!0}),()=>{v.disconnect();for(const a of r)window.removeEventListener(a,g,!0);for(const a of h)try{a.inert=!1}catch{}}},[e,o])}function mt({t:e}){const o=de(),t=o.settingsDirty||o.settingsBusy,n=o.settingsDirty?e("settings.lockUnsaved"):o.configured?void 0:e("setup.title");return s("button",{type:"button",className:"dsh-lock-secondary dsh-lock-headerLock",disabled:t,title:n,"aria-label":e("action.lockNow"),onClick:()=>{he()}},s(ae,{size:14}),s("span",{className:"dsh-lock-headerLockLabel"},e("action.lockNow")))}function bt({t:e}){const o=e("action.lock");return s("button",{type:"button",className:"dsh-lock-composerShortcut","aria-label":o,onClick:()=>{he()}},s(ae,{size:15}),s("span",{className:"dsh-lock-composerShortcutLabel"},e("action.lockShort")))}function wt({t:e,locale:o,rootRef:t,background:n}){const[r,g]=L(""),[p,h]=L(""),[f,v]=L(!1),[a,N]=L(!1),[z,M]=L(!1),[y,I]=L(!0),P=X(null),O=X(null),E=X(0),B=X(a),K=X(!1),W=q(),C=q(),H=pt();B.current=a;const D=j(()=>{E.current!==0&&window.clearTimeout(E.current),E.current=window.setTimeout(()=>{if(E.current=0,B.current){D();return}f&&(g(""),h(""),v(!1),M(!1)),I(!0)},f?$e:Ue)},[f]);G(()=>{if(!y)return D(),()=>{E.current!==0&&(window.clearTimeout(E.current),E.current=0)}},[y,p,f,D]),G(()=>{if(y){K.current=!0,O.current!==null&&O.current.focus();return}if(K.current){K.current=!1;const l=P.current;l!==null&&(l.focus(),l.select())}},[y]);const A=j(()=>{I(!1)},[]),$=j(async l=>{if(l.preventDefault(),a||r.length===0)return;N(!0),B.current=!0,h(""),v(!1);let m="error";try{m=await st(r)}catch{m="error"}if(N(!1),B.current=!1,m==="ok"){g(""),De();return}if(m==="unconfigured"){g(""),De();return}m==="mismatch"?(h(e("lock.incorrect")),v(!0)):h(e("lock.verifyFailed"));const b=P.current;b!==null&&(b.focus(),b.select())},[a,e,r]),F=j(l=>{if(y){l.preventDefault(),l.stopPropagation(),A();return}D(),Ae(l,t.current),l.key==="Escape"&&l.preventDefault(),l.stopPropagation()},[y,A,D,t]),ee=j(l=>{if(l.stopPropagation(),y||(D(),l.pointerType!=="mouse"))return;const m=t.current,b=l.target;if(m!==null){if(b===m){l.preventDefault(),P.current!==null&&P.current.focus();return}b instanceof Element&&b.closest("button, input, select, textarea, a[href], [tabindex]")!==null||(l.preventDefault(),P.current!==null&&P.current.focus())}},[y,D,t]),se=j(l=>{l.stopPropagation(),y&&A()},[y,A]),i=o==="zh"?"zh-CN":o,d=H.toLocaleDateString(i,{year:"numeric",month:"long",day:"numeric",weekday:"long"}),u=H.toLocaleTimeString(i,{hour:"2-digit",minute:"2-digit"});return s("div",{ref:t,className:y?"dsh-lock-layer dsh-lock-layerCollapsed":"dsh-lock-layer",role:"dialog","aria-modal":"true","aria-labelledby":y?void 0:W,"aria-label":y?e("lock.title"):void 0,tabIndex:-1,onKeyDown:F,onKeyUp:S,onKeyPress:S,onPointerDown:ee,onMouseDown:S,onWheel:S,onContextMenu:S,onCopy:S,onCut:S,onPaste:S,onDragStart:S,onDragOver:S,onDrop:S,onTouchStart:S,onTouchMove:S,onClick:se},n!==null?s("img",{className:"dsh-lock-bg",src:n.url,alt:"",draggable:!1,"aria-hidden":!0}):s("div",{className:"dsh-lock-bg dsh-lock-bgDefault","aria-hidden":!0},s(Oe)),s("div",{className:n!==null?"dsh-lock-scrim":"dsh-lock-scrim dsh-lock-scrimDefault","aria-hidden":!0}),s("div",{className:"dsh-lock-content"},s("div",{className:"dsh-lock-clock","aria-hidden":!0},s("div",{className:"dsh-lock-clockTime"},u),s("div",{className:"dsh-lock-clockDate"},d)),s("div",{className:"dsh-lock-unlock"},s("form",{className:y?"dsh-lock-card dsh-lock-cardHidden":"dsh-lock-card","aria-hidden":y?"true":void 0,onSubmit:$,noValidate:!0},s("h1",{id:W,className:"dsh-lock-cardTitle"},e("lock.title")),s("div",{className:"dsh-lock-secret"},s("input",{id:C,ref:P,className:"dsh-lock-input",type:z?"text":"password",value:r,readOnly:a,placeholder:e("lock.passwordPlaceholder"),autoComplete:"current-password","aria-label":e("lock.password"),"aria-invalid":p!==""?"true":void 0,"aria-describedby":p!==""?`${C}-error`:void 0,onChange:l=>{g(l.target.value),y||D()}}),s("button",{type:"button",className:"dsh-lock-reveal","aria-label":e(z?"action.hide":"action.show"),onClick:()=>M(l=>!l)},e(z?"action.hide":"action.show"))),p!==""?s("p",{id:`${C}-error`,className:"dsh-lock-error",role:"alert"},p):null,s("button",{type:"submit",className:"dsh-lock-primary",disabled:a||r.length===0},e(a?"lock.verifying":"action.unlock"))),y?s("button",{ref:O,type:"button",className:"dsh-lock-expand","aria-label":e("lock.expand"),title:e("lock.expand"),onClick:l=>{l.stopPropagation(),A()}},s(ae,{size:22})):null)))}function kt({t:e,rootRef:o}){const t=de(),[n,r]=L(""),[g,p]=L(""),[h,f]=L(""),[v,a]=L(!1),N=X(null),z=q(),M=q(),y=q(),I=q(),P=q(),O=t.hostPhase==="ready"&&!t.writeable;G(()=>{const C=N.current;C!==null&&C.focus()},[]);const E=j(()=>{v||(x.set({setupOpen:!1}),xe())},[v]),B=j(async C=>{if(C.preventDefault(),!v){if(f(""),n.length<te){f(e("validation.tooShort",{min:te}));return}if(n.length>U){f(e("validation.tooLong",{max:U}));return}if(n!==g){f(e("validation.mismatch"));return}a(!0);try{await Ee(n),ie(!0),x.set({locked:!0,setupOpen:!1})}catch(H){H&&typeof H=="object"&&H.code==="wrong-current"?(oe().catch(()=>{}),f(e("setup.alreadySet"))):f(be(e,H))}finally{a(!1)}}},[v,g,n,e]),K=j(C=>{Ae(C,o.current),C.key==="Escape"&&(C.preventDefault(),E()),C.stopPropagation()},[E,o]),W=j(C=>{if(C.stopPropagation(),C.pointerType!=="mouse")return;const H=o.current,D=C.target;if(H!==null&&!(D instanceof Element&&D.closest("[data-dsh-lock-mask]")!==null)){if(D===H){C.preventDefault(),N.current!==null&&N.current.focus();return}D instanceof Element&&D.closest("button, input, select, textarea, a[href], [tabindex]")!==null||(C.preventDefault(),N.current!==null&&N.current.focus())}},[o]);return s("div",{ref:o,className:"dsh-lock-modalRoot",role:"dialog","aria-modal":"true","aria-labelledby":z,tabIndex:-1,onKeyDown:K,onKeyUp:S,onKeyPress:S,onPointerDown:W,onMouseDown:S,onWheel:S,onContextMenu:S,onCopy:S,onCut:S,onPaste:S,onDragStart:S,onDragOver:S,onDrop:S,onTouchStart:S,onTouchMove:S,onClick:S},s("div",{className:"dsh-lock-modalMask","aria-hidden":!0,"data-dsh-lock-mask":"",onClick:E}),s("form",{className:"dsh-lock-card dsh-lock-modalCard",onSubmit:B,noValidate:!0},s("div",{className:"dsh-lock-cardIcon"},s(ae,{size:19})),s("h2",{id:z,className:"dsh-lock-cardTitle"},e("setup.title")),s("p",{className:"dsh-lock-cardSubtitle"},e("setup.description")),s("div",{className:"dsh-lock-field"},s("label",{htmlFor:M,className:"dsh-lock-label"},e("settings.password.new")),s("input",{id:M,ref:N,className:"dsh-lock-input",type:"password",value:n,readOnly:v||O,maxLength:U,autoComplete:"new-password","aria-invalid":h!==""?"true":void 0,"aria-describedby":h!==""?`${I} ${P}`:I,onChange:C=>r(C.target.value)})),s("div",{className:"dsh-lock-field"},s("label",{htmlFor:y,className:"dsh-lock-label"},e("settings.password.confirm")),s("input",{id:y,className:"dsh-lock-input",type:"password",value:g,readOnly:v||O,maxLength:U,autoComplete:"new-password","aria-invalid":h!==""?"true":void 0,"aria-describedby":h!==""?`${I} ${P}`:I,onChange:C=>p(C.target.value)})),s("p",{id:I,className:"dsh-lock-hint"},e("settings.password.hint",{min:te,max:U})),O?s("p",{className:"dsh-lock-error",role:"status"},e("settings.password.hostReadOnly")):null,h!==""?s("p",{id:P,className:"dsh-lock-error",role:"alert"},h):null,s("div",{className:"dsh-lock-actions"},s("button",{type:"submit",className:"dsh-lock-primary",disabled:v||n.length===0||O},e(v?"action.saving":"setup.submit")),s("button",{type:"button",className:"dsh-lock-secondary",disabled:v,onClick:E},e("action.cancel")))))}function yt({t:e,useDocumentPortal:o,useLocale:t}){const n=de(),r=t(v=>v.active),g=o(),p=X(null),h=n.locked,f=!h&&n.setupOpen;return ft(h?"locked":f?"setup":null,p),!h&&!f?null:s(g,null,h?s(wt,{t:e,locale:r,rootRef:p,background:n.background}):s(kt,{t:e,rootRef:p}))}function xt({t:e}){const o=de(),t=o.configured,n=o.hostPhase==="ready"&&!o.writeable,[r,g]=L(""),[p,h]=L(""),[f,v]=L(""),[a,N]=L(!1),[z,M]=L(""),[y,I]=L(""),[P,O]=L(!1),[E,B]=L(!1),[K,W]=L(""),[C,H]=L(""),D=X(null),A=q(),$=p!==""||f!=="",F=`${A}-hint`,ee=`${A}-error`,se=`${A}-notice`,i=[F,z!==""?ee:null,y!==""?se:null].filter(Boolean).join(" "),d=o.hostPhase==="loading"?e("settings.password.checking"):o.hostPhase==="error"?e("settings.password.unavailable"):e(t?"settings.password.set":"settings.password.unset");G(()=>{x.set({settingsDirty:$})},[$]),G(()=>{x.set({settingsBusy:a||E})},[a,E]),G(()=>()=>{x.set({settingsDirty:!1,settingsBusy:!1})},[]);const u=j(async c=>{if(c.preventDefault(),a)return;M(""),I("");const k=x.get().configured;if(p.length<te){M(e("validation.tooShort",{min:te}));return}if(p.length>U){M(e("validation.tooLong",{max:U}));return}if(p!==f){M(e("validation.mismatch"));return}N(!0);try{await Ee(p,k?r:void 0),g(""),h(""),v(""),O(!1),I(e(k?"settings.password.updated":"settings.password.saved"))}catch(R){R&&typeof R=="object"&&R.code==="wrong-current"?(oe().catch(()=>{}),M(e(k?"validation.wrongCurrent":"setup.alreadySet"))):M(be(e,R))}finally{N(!1)}},[f,r,p,a,e]),l=j(async()=>{if(!a){if(M(""),I(""),t&&r===""){M(e("validation.wrongCurrent"));return}N(!0);try{await nt(r),ie(!1),x.set({locked:!1,setupOpen:!1}),g(""),h(""),v(""),O(!1),I(e("settings.password.removed")),oe().catch(()=>{})}catch(c){c&&typeof c=="object"&&c.code==="wrong-current"?M(e("validation.wrongCurrent")):M(be(e,c))}finally{N(!1)}}},[r,t,a,e]),m=j(async c=>{const k=c.target.files&&c.target.files[0];if(c.target.value="",!k)return;W(""),H("");const R=typeof k.type=="string"?k.type:"";if(!lt(k)){W(e("error.imageType"));return}if(k.size>Se){W(e("error.imageSize",{max:Le}));return}B(!0);try{if(!await ct(k)){W(e("error.imageDecode"));return}await at(k),ue({blob:k,name:k.name||"background",type:R,size:k.size}),ke(),H(e("settings.background.uploaded"))}catch{W(e("error.background"))}finally{B(!1)}},[e]),b=j(async()=>{W(""),H(""),B(!0);try{await it(),ue(null),ke(),H(e("settings.background.removed"))}catch(c){c instanceof Error&&c.message==="no-indexeddb"?(ue(null),ke(),H(e("settings.background.removed"))):W(e("error.background"))}finally{B(!1)}},[e]),T=j(()=>{$||a||E||he()},[E,a,$]),w=t?[s("div",{key:"current",className:"dsh-lock-field"},s("label",{htmlFor:`${A}-current`,className:"dsh-lock-label"},e("settings.password.current")),s("input",{id:`${A}-current`,className:"dsh-lock-input",type:"password",value:r,readOnly:a||n,autoComplete:"current-password","aria-invalid":z!==""?"true":void 0,"aria-describedby":i,onChange:c=>g(c.target.value)}))]:[];return s("div",{className:"dsh-lock-settings"},s("div",{className:"dsh-lock-settingsHeader"},s("div",null,s("h2",{className:"dsh-lock-settingsTitle"},e("settings.title")),s("p",{className:"dsh-lock-settingsIntro"},e("settings.intro"))),s("button",{type:"button",className:"dsh-lock-primary",disabled:$||a||E,title:$?e("settings.lockUnsaved"):void 0,onClick:T},s(ae,{size:15}),e("action.lockNow"))),s("section",{className:"dsh-lock-section"},s("h3",{className:"dsh-lock-sectionTitle"},e("settings.password.title")),s("div",{className:"dsh-lock-panel"},s("div",{className:"dsh-lock-statusRow"},s("span",{className:"dsh-lock-status","data-set":o.hostPhase==="ready"&&t?"true":"false"},d),!t&&o.hostPhase==="ready"?s("span",{className:"dsh-lock-hint"},e("settings.password.emptyHint")):null),o.hostPhase==="error"?s("p",{className:"dsh-lock-error",role:"alert"},e("error.hostUnavailable")):null,n?s("p",{className:"dsh-lock-hint"},e("settings.password.hostReadOnly")):null,s("form",{className:"dsh-lock-form",onSubmit:u,noValidate:!0},w,s("div",{className:"dsh-lock-field"},s("label",{htmlFor:`${A}-new`,className:"dsh-lock-label"},e(t?"settings.password.new":"action.setPassword")),s("input",{id:`${A}-new`,className:"dsh-lock-input",type:"password",value:p,readOnly:a||n,maxLength:U,autoComplete:"new-password","aria-invalid":z!==""?"true":void 0,"aria-describedby":i,onChange:c=>h(c.target.value)})),s("div",{className:"dsh-lock-field"},s("label",{htmlFor:`${A}-confirm`,className:"dsh-lock-label"},e("settings.password.confirm")),s("input",{id:`${A}-confirm`,className:"dsh-lock-input",type:"password",value:f,readOnly:a||n,maxLength:U,autoComplete:"new-password","aria-invalid":z!==""?"true":void 0,"aria-describedby":i,onChange:c=>v(c.target.value)})),s("p",{id:F,className:"dsh-lock-hint"},e("settings.password.hint",{min:te,max:U})),z!==""?s("p",{id:ee,className:"dsh-lock-error",role:"alert"},z):null,y!==""?s("p",{id:se,className:"dsh-lock-success",role:"status"},y):null,s("div",{className:"dsh-lock-actions"},s("button",{type:"submit",className:"dsh-lock-primary",disabled:a||n||p.length===0},e(a?"action.saving":t?"action.updatePassword":"action.setPassword")),$?s("span",{className:"dsh-lock-hint"},e("settings.lockUnsaved")):null)),t?P?s("div",{className:"dsh-lock-confirm"},s("p",{className:"dsh-lock-hint"},e("settings.password.removeHint")),s("div",{className:"dsh-lock-actions"},s("button",{type:"button",className:"dsh-lock-secondary",disabled:a||n,onClick:l},e("action.remove")),s("button",{type:"button",className:"dsh-lock-secondary",onClick:()=>O(!1)},e("action.cancel")))):s("button",{type:"button",className:"dsh-lock-link",disabled:a||n,onClick:()=>O(!0)},e("action.removePassword")):null)),s("section",{className:"dsh-lock-section"},s("h3",{className:"dsh-lock-sectionTitle"},e("settings.background.title")),s("div",{className:"dsh-lock-panel"},s("p",{className:"dsh-lock-hint"},e("settings.background.description")),s("div",{className:"dsh-lock-preview"},o.background!==null?s("img",{src:o.background.url,alt:e("settings.background.previewAlt"),draggable:!1}):s(Oe,{paused:o.locked}),o.background===null?s("span",{className:"dsh-lock-previewNote"},e("settings.background.builtin")):null),s("p",{className:"dsh-lock-hint"},e("settings.background.requirements",{max:Le})),s("input",{ref:D,type:"file",accept:Ve,style:{display:"none"},onChange:m}),K!==""?s("p",{className:"dsh-lock-error",role:"alert"},K):null,C!==""?s("p",{className:"dsh-lock-success",role:"status"},C):null,s("div",{className:"dsh-lock-actions"},s("button",{type:"button",className:"dsh-lock-secondary",disabled:E,onClick:()=>{const c=D.current;c!==null&&c.click()}},E?e("action.saving"):o.background!==null?e("action.replaceImage"):e("action.uploadImage")),o.background!==null?s("button",{type:"button",className:"dsh-lock-secondary",disabled:E,onClick:b},e("action.removeImage")):null))),s("p",{className:"dsh-lock-note"},e("settings.note")))}function vt({size:e=16}){return s(ae,{size:e})}return{inject:["slots","locale"],apply(e){const o=e.locale.bind(ne);e.effect(()=>e.locale.register(ne,{zh:Ze,en:Je})),e.effect(()=>{const t=document.createElement("style");return t.setAttribute("data-dsh-lock-screen",""),t.textContent=Qe,document.head.appendChild(t),()=>{t.remove()}}),e.effect(()=>{try{window.localStorage.getItem(Ce)!==null&&(window.localStorage.removeItem(Ce),window.localStorage.removeItem(re))}catch{}const t=p=>{(p.key===null||p.key===re)&&Te()};let n=!1;const r=()=>{const p=++pe;rt().then(h=>{n||p!==pe||ue(h)}).catch(h=>{(!(h instanceof Error)||h.message!=="no-indexeddb")&&console.warn("[dsh-lock-screen] could not load wallpaper",h)})},g=()=>{r()};if(window.addEventListener("storage",t),typeof BroadcastChannel=="function")try{Z=new BroadcastChannel("dsh-lock-screen.background"),Z.addEventListener("message",g)}catch{Z=null}return Te(),r(),oe().catch(()=>{}),()=>{if(n=!0,pe+=1,window.removeEventListener("storage",t),Z!==null){try{Z.removeEventListener("message",g),Z.close()}catch{}Z=null}const p=x.get().background;if(p!==null&&p.url)try{URL.revokeObjectURL(p.url)}catch{}x.set({background:null,locked:!1,setupOpen:!1,settingsDirty:!1,settingsBusy:!1,hostPhase:"loading",configured:!1,writeable:!1})}}),e.effect(()=>{let t=!1;const n=()=>{t||oe().catch(()=>{})};if(typeof BroadcastChannel=="function")try{J=new BroadcastChannel("dsh-lock-screen.status"),J.addEventListener("message",n)}catch{J=null}const r=()=>{t||oe().catch(()=>{})},g=()=>{document.visibilityState==="visible"&&r()};return window.addEventListener("focus",r),document.addEventListener("visibilitychange",g),()=>{if(t=!0,window.removeEventListener("focus",r),document.removeEventListener("visibilitychange",g),J!==null){try{J.removeEventListener("message",n),J.close()}catch{}J=null}}}),e.slots.inject("shell.overlay",()=>e.slots.register({name:"shell.overlay",id:"dsh-lock-screen.layer",order:100,locale:ne,inject:()=>({hooks:{locale:e.locale}})},yt)),e.slots.inject("settings.action",()=>e.slots.register({name:"settings.action",id:"dsh-lock-screen.lock",order:10,locale:ne},mt)),e.slots.inject("conversation.input.right",()=>e.slots.register({name:"conversation.input.right",id:"dsh-lock-screen.composer",order:0,locale:ne},bt)),e.slots.inject("settings.section",()=>e.slots.register({name:"settings.section",id:"dsh-lock-screen",order:40,label:()=>o("settings.title"),locale:ne},xt)),e.slots.inject("settings.section.icon",()=>e.slots.register({name:"settings.section.icon",id:"dsh-lock-screen"},vt)),e.inject(["shortcuts"],t=>{const n={code:"KeyL",modifiers:["primary","shift"]},r=t.shortcuts.describeBinding(n);if(r.binding===null||r.issue!==null||r.conflicts.length>0)return;const g=r.binding;t.effect(()=>t.shortcuts.registerFixed({id:"lock-screen.lock",label:()=>o("action.lockNow"),keys:r.keys,bindings:[n],group:"application"}),"lock-screen: fixed lock shortcut"),t.effect(()=>t.shortcuts.observeFixedInput(p=>{if(p.type==="reset")return;const{gesture:h,context:f}=p;h.composing||h.defaultPrevented||h.repeat||f.region==="terminal"||!(h.code===g.code&&["control","alt","shift","meta"].every(a=>h[a]===g.modifiers.includes(a)))||(p.consume(),he())}),"lock-screen: fixed lock input")})}}}});

}).call(typeof window !== "undefined" ? window : this);