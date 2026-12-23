(function(){try{var e=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{};e.SENTRY_RELEASE={id:`aad87d7f3dcdaf72a4daaad307cd634827a4e079`};var t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`eb7238eb-dfe8-46e2-889e-73f6cc36938a`,e._sentryDebugIdIdentifier=`sentry-dbid-eb7238eb-dfe8-46e2-889e-73f6cc36938a`)}catch{}})();import{ct as e,dt as t,t as n}from"./jsx-runtime-CYHWdeWg.js";import{E as r,F as i,G as a,I as o,J as s,P as c,W as l,X as u,Y as d,et as f,j as p,nt as m,z as h}from"./useAPI-JpuBMeah.js";import{a as g,c as _,d as v,i as y,l as b,n as x,o as S,r as C,s as w}from"./useTimeout-CbZsfdUh.js";import{n as T,r as E}from"./LoadingCircle-KreAOjzK.js";import{n as D}from"./emotion-react-jsx-runtime.browser.esm-BY-DIkBk.js";var O=t(e(),1),k=t(n(),1);function A(e){return a(`MuiButtonBase`,e)}var j=l(`MuiButtonBase`,[`root`,`disabled`,`focusVisible`]);function M(e){let{focusableWhenDisabled:t,disabled:n,composite:r=!1,tabIndex:i=0,isNativeButton:a}=e,o=r&&t!==!1,s=r&&t===!1;return O.useMemo(()=>{let e={onKeyDown(e){n&&t&&e.key!==`Tab`&&e.preventDefault()}};return r||(e.tabIndex=i,!a&&n&&(e.tabIndex=t?i:-1)),(a&&(t||o)||!a&&n)&&(e[`aria-disabled`]=n),a&&(!t||s)&&(e.disabled=n),e},[r,n,t,o,s,a,i])}var N={};function ee(e){let{nativeButton:t,nativeButtonProp:n,internalNativeButton:r=t,allowInferredHostMismatch:i=!1,disabled:a,type:o,hasFormAction:s=!1,tabIndex:c=0,focusableWhenDisabled:l,stopEventPropagation:u=!1,onBeforeKeyDown:d,onBeforeKeyUp:f}=e,p=O.useRef(null),m=l===!0,h=M({focusableWhenDisabled:m,disabled:a,isNativeButton:t,tabIndex:c}),g=O.useCallback(()=>{let e=p.current;return e==null?t:e.tagName===`BUTTON`||!!(e.tagName===`A`&&e.href)},[t]),_=O.useMemo(()=>{let e=m?{}:{tabIndex:a?-1:c};return t?(e.type=o===void 0&&!s?`button`:o,m||(e.disabled=a)):(e.role=`button`,!m&&a&&(e[`aria-disabled`]=a)),m?{...e,...h}:e},[a,m,h,s,t,c,o]);return{getButtonProps:O.useCallback((e=N)=>{let{onClick:t,onKeyDown:n,onKeyUp:r,...i}=e,o=e=>{u&&e.stopPropagation(),a?e.preventDefault():t?.(e)},s=e=>{m&&h.onKeyDown(e),a||(d?.(e),n?.(e),e.defaultMuiPrevented||e.target!==e.currentTarget||g()||(e.key===` `?e.preventDefault():e.key===`Enter`&&(e.preventDefault(),e.currentTarget.click())))},c=e=>{a||(f?.(e),r?.(e),e.defaultMuiPrevented||e.target!==e.currentTarget||g()||e.key!==` `||e.defaultPrevented||e.currentTarget.click())};return{..._,...i,onClick:o,onKeyDown:s,onKeyUp:c}},[_,a,m,h,g,d,f,u]),rootRef:p}}var te=class e{ref={current:null};shouldMount=!1;mounted=null;didMount=!1;setShouldMount=null;static create(){return new e}static use(){let t=S(e.create).current,[n,r]=O.useState(!1);return t.shouldMount=n,t.setShouldMount=r,O.useEffect(t.mountEffect,[n]),t}mount(){return this.mounted||(this.mounted=P(),this.shouldMount=!0,this.setShouldMount(this.shouldMount)),this.mounted}mountEffect=()=>{this.shouldMount&&!this.didMount&&(this.ref.current!==null&&(this.didMount=!0),this.mounted.resolve())};start(...e){this.mount().then(()=>this.ref.current?.start(...e))}stop(...e){this.mount().then(()=>this.ref.current?.stop(...e))}pulsate(...e){this.mount().then(()=>this.ref.current?.pulsate(...e))}};function P(){let e,t,n=new Promise((n,r)=>{e=n,t=r});return n.resolve=e,n.reject=t,n}var F=l(`MuiTouchRipple`,[`root`,`ripple`,`rippleVisible`,`ripplePulsate`,`child`,`childLeaving`,`childPulsate`]),I=550,L={},R=[],ne=()=>{};function z(e,t){let n=new Set(t),r=new Map,i=[];for(let t of e)n.has(t)?i.length>0&&(r.set(t,i),i=[]):i.push(t);let a=[];for(let e of t){let t=r.get(e);t&&a.push(...t),a.push(e)}return a.push(...i),a}function re({event:e,element:t,center:n}){let r=t?t.getBoundingClientRect():{width:0,height:0,left:0,top:0},i,a,o;if(n||e===void 0||e.clientX===0&&e.clientY===0||!e.clientX&&!e.touches)i=Math.round(r.width/2),a=Math.round(r.height/2);else{let{clientX:t,clientY:n}=e.touches&&e.touches.length>0?e.touches[0]:e;i=Math.round(t-r.left),a=Math.round(n-r.top)}if(n)(o=Math.sqrt((2*r.width**2+r.height**2)/3))%2==0&&(o+=1);else{let e=Math.max(Math.abs((t?t.clientWidth:0)-i),i)*2+2,n=Math.max(Math.abs((t?t.clientHeight:0)-a),a)*2+2;o=Math.sqrt(e**2+n**2)}return{rippleX:i,rippleY:a,rippleSize:o}}var B=m`
  0% {
    transform: scale(0);
    opacity: 0.1;
  }

  100% {
    transform: scale(1);
    opacity: 0.3;
  }
`,V=m`
  0% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
`,H=m`
  0% {
    transform: scale(1);
  }

  50% {
    transform: scale(0.92);
  }

  100% {
    transform: scale(1);
  }
`;function U(e){if(e.motion.reducedMotion===`always`)return null;let t=f`
    &.${F.rippleVisible} {
      animation-name: ${B};
      animation-duration: ${I}ms;
      animation-timing-function: ${e.transitions.easing.easeInOut};
    }

    &.${F.ripplePulsate} {
      animation-duration: ${e.transitions.duration.shorter}ms;
    }

    & .${F.childLeaving} {
      animation-name: ${V};
      animation-duration: ${I}ms;
      animation-timing-function: ${e.transitions.easing.easeInOut};
    }

    & .${F.childPulsate} {
      animation-name: ${H};
      animation-duration: 2500ms;
      animation-timing-function: ${e.transitions.easing.easeInOut};
      animation-iteration-count: infinite;
      animation-delay: 200ms;
    }
  `;return e.motion.reducedMotion===`system`?f`
      @media (prefers-reduced-motion: no-preference) {
        ${t}
      }
    `:t}var W=o(`span`,{name:`MuiTouchRipple`,slot:`Root`})({overflow:`hidden`,pointerEvents:`none`,position:`absolute`,zIndex:0,top:0,right:0,bottom:0,left:0,borderRadius:`inherit`}),G=o(function(e){let{className:t,classes:n,pulsate:r=!1,rippleX:i,rippleY:a,rippleSize:o,in:s,onExited:c,timeout:l}=e,[d,f]=O.useState(!1),p=x(),m=O.useRef(!1),h=O.useRef(c);h.current=c;let g=c!=null,_=u(t,n.ripple,n.rippleVisible,r&&n.ripplePulsate),v={width:o,height:o,top:-(o/2)+a,left:-(o/2)+i},y=u(n.child,d&&n.childLeaving,r&&n.childPulsate);return!s&&!d&&f(!0),O.useEffect(()=>{!s&&g?m.current||(m.current=!0,p.start(l,()=>{m.current=!1,h.current?.()})):(m.current=!1,p.clear())},[p,g,s,l]),k.jsx(`span`,{className:_,style:v,children:k.jsx(`span`,{className:y})})},{name:`MuiTouchRipple`,slot:`Ripple`})`
  opacity: 0;
  position: absolute;

  &.${F.rippleVisible} {
    opacity: 0.3;
    transform: scale(1);
  }

  /*
   * Order matters: 'child', 'childLeaving' and 'childPulsate' apply to the same
   * element with equal specificity, so the later rule wins. 'child' must come
   * before 'childLeaving' so the leaving 'opacity: 0' takes precedence. A focus
   * (pulsate) ripple keeps 'pulsateKeyframe' (no opacity animation) on exit, so
   * it relies on this static 'opacity: 0' to disappear on blur instead of
   * lingering until removal.
   */
  & .${F.child} {
    opacity: 1;
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background-color: currentColor;
  }

  & .${F.childLeaving} {
    opacity: 0;
  }

  & .${F.childPulsate} {
    position: absolute;
    /* @noflip */
    left: 0px;
    top: 0;
  }

  ${({theme:e})=>U(e)}
`,ie=O.forwardRef(function(e,t){let n=c({props:e,name:`MuiTouchRipple`}),r=v(),i=g(r.motion.reducedMotion,!1),{center:a=!1,classes:o=L,className:s,...l}=n,[d,f]=O.useState({items:R,order:R}),p=d.items,m=O.useRef(0),h=O.useRef(null),_=O.useRef(!1);C(()=>(_.current=!0,()=>{_.current=!1})),O.useEffect(()=>{h.current&&=(h.current(),null)},[p]);let y=O.useRef(!1),b=x(),S=O.useRef(null),T=O.useRef(null),E=w(e=>{_.current&&f(t=>{let n=t.items.filter(t=>t.key!==e);return{items:n,order:z(t.order.filter(t=>t!==e),n.filter(e=>!e.exiting).map(e=>e.key))}})}),D=w(e=>{let{pulsate:t,rippleX:n,rippleY:r,rippleSize:i,cb:a}=e,o=m.current;m.current+=1,f(e=>{let a=[...e.items,{key:o,pulsate:t,rippleX:n,rippleY:r,rippleSize:i,exiting:!1}];return{items:a,order:z(e.order,a.filter(e=>!e.exiting).map(e=>e.key))}}),h.current=a}),A=w((e=L,t=L,n=ne)=>{let{pulsate:r=!1,center:i=a||t.pulsate,fakeElement:o=!1}=t;if(e?.type===`mousedown`&&y.current){y.current=!1;return}e?.type===`touchstart`&&(y.current=!0);let{rippleX:s,rippleY:c,rippleSize:l}=re({event:e,element:o?null:T.current,center:i});e?.touches?S.current===null&&(S.current=()=>{D({pulsate:r,rippleX:s,rippleY:c,rippleSize:l,cb:n})},b.start(80,()=>{S.current&&=(S.current(),null)})):D({pulsate:r,rippleX:s,rippleY:c,rippleSize:l,cb:n})}),j=w(()=>{A(L,{pulsate:!0})}),M=w((e,t)=>{b.clear(),e?.type===`touchend`&&S.current?(S.current(),S.current=null,b.start(0,()=>{M(e,t)})):(S.current=null,f(e=>{let t=e.items.findIndex(e=>!e.exiting);if(t===-1)return e;let n=e.items.slice();return n[t]={...n[t],exiting:!0},{items:n,order:z(e.order,n.filter(e=>!e.exiting).map(e=>e.key))}}),h.current=t)});O.useImperativeHandle(t,()=>({pulsate:j,start:A,stop:M}),[j,A,M]);let N=new Map(p.map(e=>[e.key,e])),ee=d.order.map(e=>N.get(e)).filter(Boolean);return k.jsx(W,{className:u(F.root,o.root,s),ref:T,...l,children:ee.map(e=>k.jsx(G,{classes:{ripple:u(o.ripple,F.ripple),rippleVisible:u(o.rippleVisible,F.rippleVisible),ripplePulsate:u(o.ripplePulsate,F.ripplePulsate),child:u(o.child,F.child),childLeaving:u(o.childLeaving,F.childLeaving),childPulsate:u(o.childPulsate,F.childPulsate)},timeout:i.shouldReduceMotion?0:I,pulsate:e.pulsate,rippleX:e.rippleX,rippleY:e.rippleY,rippleSize:e.rippleSize,in:!e.exiting,onExited:()=>E(e.key)},e.key))})}),ae=e=>{let{disabled:t,focusVisible:n,focusVisibleClassName:r,suppressFocusVisible:i,classes:a}=e,o=d({root:[`root`,t&&`disabled`,n&&!i&&`focusVisible`]},A,a);return n&&!i&&r&&(o.root+=` ${r}`),o},oe=o(`button`,{name:`MuiButtonBase`,slot:`Root`})(i(({theme:e})=>({display:`inline-flex`,alignItems:`center`,justifyContent:`center`,position:`relative`,boxSizing:`border-box`,WebkitTapHighlightColor:`transparent`,backgroundColor:`transparent`,outline:0,border:0,margin:0,borderRadius:0,padding:0,cursor:`pointer`,userSelect:`none`,verticalAlign:`middle`,MozAppearance:`none`,WebkitAppearance:`none`,textDecoration:`none`,color:`inherit`,"&::-moz-focus-inner":{borderStyle:`none`},[`&.${j.disabled}`]:{pointerEvents:`none`,cursor:`default`},"@media print":{colorAdjust:`exact`},variants:[{props:{internalDisabledThemeFocusVisible:!1},style:e.focusVisible&&{[`&.${j.focusVisible}`]:e.focusVisible}}]}))),K=O.forwardRef(function(e,t){let n=c({props:e,name:`MuiButtonBase`}),{action:r,centerRipple:i=!1,children:a,className:o,component:s=`button`,disabled:l=!1,disableRipple:d=!1,disableTouchRipple:f=!1,focusRipple:p=!1,focusVisibleClassName:m,focusableWhenDisabled:h,suppressFocusVisible:g=!1,internalNativeButton:_,internalDisabledThemeFocusVisible:v=!1,LinkComponent:x=`a`,nativeButton:S,onBlur:C,onClick:T,onContextMenu:E,onDragLeave:D,onFocus:A,onFocusVisible:j,onKeyDown:M,onKeyUp:N,onMouseDown:P,onMouseLeave:F,onMouseUp:I,onTouchEnd:L,onTouchMove:R,onTouchStart:ne,tabIndex:z=0,TouchRippleProps:re,touchRippleRef:B,type:V,...H}=n,U=!!(H.href||H.to),W=!!H.formAction,G=s;G===`button`&&U&&(G=x);let K=typeof G==`string`?G===`button`:_??!1,J=S??K,Y=te.use(),se=b(Y.ref,B),[X,Z]=O.useState(!1);(l||g)&&X&&Z(!1);let ce=w(e=>{p&&!e.repeat&&X&&e.key===` `&&Y.stop(e,()=>{Y.start(e)})}),le=w(e=>{p&&e.key===` `&&X&&!e.defaultPrevented&&Y.stop(e,()=>{Y.pulsate(e)})}),{getButtonProps:ue,rootRef:Q}=ee({nativeButton:J,nativeButtonProp:S,internalNativeButton:K,allowInferredHostMismatch:U||typeof G==`string`,disabled:l,type:V,hasFormAction:W,tabIndex:z,onBeforeKeyDown:ce,onBeforeKeyUp:le}),{onClick:de,onKeyDown:et,onKeyUp:tt,...nt}=ue({onClick:T,onKeyDown:M,onKeyUp:N});O.useImperativeHandle(r,()=>({focusVisible:()=>{Z(!0),Q.current.focus()}}),[Q]);let rt=Y.shouldMount&&!d&&!l;O.useEffect(()=>{X&&p&&!d&&Y.pulsate()},[d,p,X,Y]);let it=q(Y,`start`,P,f),at=q(Y,`stop`,E,f),ot=q(Y,`stop`,D,f),st=q(Y,`stop`,I,f),ct=q(Y,`stop`,e=>{X&&e.preventDefault(),F&&F(e)},f),lt=q(Y,`start`,ne,f),ut=q(Y,`stop`,L,f),dt=q(Y,`stop`,R,f),en=q(Y,`stop`,e=>{y(e.target)||Z(!1),C&&C(e)},!1),tn=w(e=>{Q.current||=e.currentTarget,!g&&y(e.target)&&(Z(!0),j&&j(e)),A&&A(e)}),$={};U&&($.tabIndex=l?-1:z,l&&($[`aria-disabled`]=l),$.type=V);let nn=b(t,Q),rn={...n,centerRipple:i,component:s,disabled:l,disableRipple:d,disableTouchRipple:f,focusRipple:p,suppressFocusVisible:g,tabIndex:z,focusVisible:X,internalDisabledThemeFocusVisible:v},an=ae(rn);return k.jsxs(oe,{as:G,className:u(an.root,o),ownerState:rn,onBlur:en,onClick:de,onContextMenu:at,onFocus:tn,onKeyDown:et,onKeyUp:tt,onMouseDown:it,onMouseLeave:ct,onMouseUp:st,onDragLeave:ot,onTouchEnd:ut,onTouchMove:dt,onTouchStart:lt,ref:nn,...U?$:nt,...H,children:[a,rt?k.jsx(ie,{ref:se,center:i,...re}):null]})});function q(e,t,n,r=!1){return w(i=>(n&&n(i),r||e[t](i),!0))}function J(e){return a(`MuiIconButton`,e)}var Y=l(`MuiIconButton`,[`root`,`disabled`,`colorInherit`,`colorPrimary`,`colorSecondary`,`colorError`,`colorInfo`,`colorSuccess`,`colorWarning`,`edgeStart`,`edgeEnd`,`sizeSmall`,`sizeMedium`,`sizeLarge`,`loading`,`loadingIndicator`,`loadingWrapper`]),se=e=>{let{classes:t,disabled:n,color:r,edge:i,size:a,loading:o}=e,c={root:[`root`,o&&`loading`,n&&`disabled`,r!=="default"&&`color${s(r)}`,i&&`edge${s(i)}`,`size${s(a)}`],loadingIndicator:[`loadingIndicator`],loadingWrapper:[`loadingWrapper`]};return d(c,J,t)},X=o(K,{name:`MuiIconButton`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,n.loading&&t.loading,n.color!=="default"&&t[`color${s(n.color)}`],n.edge&&t[`edge${s(n.edge)}`],t[`size${s(n.size)}`]]}})(i(({theme:e})=>({textAlign:`center`,flex:`0 0 auto`,fontSize:e.typography.pxToRem(24),padding:8,borderRadius:`50%`,color:(e.vars||e).palette.action.active,...p(e,`background-color`,{duration:e.transitions.duration.shortest}),variants:[{props:e=>!e.disableRipple,style:{"--IconButton-hoverBg":e.alpha((e.vars||e).palette.action.active,(e.vars||e).palette.action.hoverOpacity),"&:hover":{backgroundColor:`var(--IconButton-hoverBg)`,"@media (hover: none)":{backgroundColor:`transparent`}}}},{props:{edge:`start`},style:{marginLeft:-12}},{props:{edge:`start`,size:`small`},style:{marginLeft:-3}},{props:{edge:`end`},style:{marginRight:-12}},{props:{edge:`end`,size:`small`},style:{marginRight:-3}}]})),i(({theme:e})=>({variants:[{props:{color:`inherit`},style:{color:`inherit`}},...Object.entries(e.palette).filter(E()).map(([t])=>({props:{color:t},style:{color:(e.vars||e).palette[t].main,"--IconButton-hoverBg":e.alpha((e.vars||e).palette[t].main,(e.vars||e).palette.action.hoverOpacity)}})),{props:{size:`small`},style:{padding:5,fontSize:e.typography.pxToRem(18)}},{props:{size:`large`},style:{padding:12,fontSize:e.typography.pxToRem(28)}}],[`&.${Y.disabled}`]:{backgroundColor:`transparent`,color:(e.vars||e).palette.action.disabled},[`&.${Y.loading}`]:{color:`transparent`}}))),Z=o(`span`,{name:`MuiIconButton`,slot:`LoadingIndicator`})(({theme:e})=>({display:`none`,position:`absolute`,visibility:`visible`,top:`50%`,left:`50%`,transform:`translate(-50%, -50%)`,color:(e.vars||e).palette.action.disabled,variants:[{props:{loading:!0},style:{display:`flex`}}]})),ce=O.forwardRef(function(e,t){let n=c({props:e,name:`MuiIconButton`}),{edge:r=!1,children:i,className:a,color:o=`default`,disabled:s=!1,disableFocusRipple:l=!1,size:d=`medium`,id:f,loading:p=null,loadingIndicator:m,...h}=n,g=_(f),v=m??k.jsx(T,{"aria-labelledby":g,color:`inherit`,size:16}),y={...n,edge:r,color:o,disabled:s,disableFocusRipple:l,loading:p,loadingIndicator:v,size:d},b=se(y);return k.jsxs(X,{id:p?g:f,className:u(b.root,a),centerRipple:!0,internalNativeButton:!0,focusRipple:!l,disabled:s||p,ref:t,...h,ownerState:y,children:[typeof p==`boolean`&&k.jsx(`span`,{className:b.loadingWrapper,style:{display:`contents`},children:k.jsx(Z,{className:b.loadingIndicator,ownerState:y,children:p&&v})}),i]})}),le=h(),ue=e=>D(r,{theme:le,children:D(ce,{"aria-label":e[`aria-label`],"aria-pressed":e[`aria-pressed`],disabled:e.disabled,onClick:e.onClick,style:e.styles??void 0,children:e.children})});export{ue as t};
//# sourceMappingURL=IconButton-DICUcSWy.js.map