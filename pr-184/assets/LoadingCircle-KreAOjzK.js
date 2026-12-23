(function(){try{var e=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{};e.SENTRY_RELEASE={id:`aad87d7f3dcdaf72a4daaad307cd634827a4e079`};var t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`19d99d72-b05a-4327-b58e-7acf676110e4`,e._sentryDebugIdIdentifier=`sentry-dbid-19d99d72-b05a-4327-b58e-7acf676110e4`)}catch{}})();import{ct as e,dt as t,t as n}from"./jsx-runtime-CYHWdeWg.js";import{n as r}from"./FlexWrapper-YrLhU0YP.js";import{E as i,F as a,G as o,I as s,J as c,O as l,P as u,W as d,X as f,Y as p,et as m,j as h,nt as g,z as _}from"./useAPI-JpuBMeah.js";import{n as v}from"./emotion-react-jsx-runtime.browser.esm-BY-DIkBk.js";var y=t(e(),1);function b(e,t=[]){if(!function(e){return typeof e.main==`string`}(e))return!1;for(let n of t)if(!e.hasOwnProperty(n)||typeof e[n]!=`string`)return!1;return!0}function x(e=[]){return([,t])=>t&&b(t,e)}function S(e){return o(`MuiCircularProgress`,e)}d(`MuiCircularProgress`,[`root`,`determinate`,`indeterminate`,`colorPrimary`,`colorSecondary`,`svg`,`track`,`circle`,`circleDisableShrink`]);var C=t(n(),1),w=44,T=g`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`,E=g`
  0% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: 0;
  }

  50% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -15px;
  }

  100% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: -126px;
  }
`,D=typeof T==`string`?null:m`
        animation: ${T} 1.4s linear infinite;
      `,O=typeof E==`string`?null:m`
        animation: ${E} 1.4s ease-in-out infinite;
      `,k=e=>{let{classes:t,variant:n,color:r,disableShrink:i}=e,a={root:[`root`,n,`color${c(r)}`],svg:[`svg`],track:[`track`],circle:[`circle`,i&&`circleDisableShrink`]};return p(a,S,t)},A=s(`span`,{name:`MuiCircularProgress`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,t[n.variant],t[`color${c(n.color)}`]]}})(a(({theme:e})=>{let t=l(e,{animation:`none`});return{display:`inline-block`,variants:[{props:{variant:`determinate`},style:{...h(e,`transform`)}},{props:{variant:`indeterminate`},style:D||{animation:`${T} 1.4s linear infinite`}},...t?[{props:{variant:`indeterminate`},style:t}]:[],...Object.entries(e.palette).filter(x()).map(([t])=>({props:{color:t},style:{color:(e.vars||e).palette[t].main}}))]}})),j=s(`svg`,{name:`MuiCircularProgress`,slot:`Svg`})({display:`block`}),M=s(`circle`,{name:`MuiCircularProgress`,slot:`Circle`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.circle,n.disableShrink&&t.circleDisableShrink]}})(a(({theme:e})=>{let t=l(e,{animation:`none`});return{stroke:`currentColor`,variants:[{props:{variant:`determinate`},style:{...h(e,`stroke-dashoffset`)}},{props:{variant:`indeterminate`},style:{strokeDasharray:`80px, 200px`,strokeDashoffset:0}},{props:({ownerState:e})=>e.variant===`indeterminate`&&!e.disableShrink,style:O||{animation:`${E} 1.4s ease-in-out infinite`}},...t?[{props:({ownerState:e})=>e.variant===`indeterminate`&&!e.disableShrink,style:t}]:[]]}})),N=s(`circle`,{name:`MuiCircularProgress`,slot:`Track`})(a(({theme:e})=>({stroke:`currentColor`,opacity:(e.vars||e).palette.action.activatedOpacity}))),P=y.forwardRef(function(e,t){let n=u({props:e,name:`MuiCircularProgress`}),{className:r,color:i=`primary`,disableShrink:a=!1,enableTrackSlot:o=!1,min:s,max:c,size:l=40,style:d,thickness:p=3.6,value:m=n.min??0,variant:h=`indeterminate`,...g}=n,_=s??0,v=c??100,y={...n,color:i,disableShrink:a,size:l,thickness:p,value:m,variant:h,enableTrackSlot:o},b=k(y),x={},S={},T={};if(h===`determinate`){let e=2*Math.PI*((w-p)/2),t=v-_;x.strokeDasharray=e.toFixed(3),x.strokeDashoffset=t>0?`${((v-m)/t*e).toFixed(3)}px`:`${e.toFixed(3)}px`,S.transform=`rotate(-90deg)`,T[`aria-valuenow`]=m,T[`aria-valuemin`]=_,T[`aria-valuemax`]=v}return C.jsx(A,{className:f(b.root,r),style:{width:l,height:l,...S,...d},ownerState:y,ref:t,role:`progressbar`,...T,...g,children:C.jsxs(j,{className:b.svg,ownerState:y,viewBox:`${w/2} ${w/2} ${w} ${w}`,children:[o?C.jsx(N,{className:b.track,ownerState:y,cx:w,cy:w,r:(w-p)/2,fill:`none`,strokeWidth:p,"aria-hidden":`true`}):null,C.jsx(M,{className:b.circle,style:x,ownerState:y,cx:w,cy:w,r:(w-p)/2,fill:`none`,strokeWidth:p})]})})}),F=r.div`
    color: ${({theme:e})=>e.colors.Highlight.default};
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 100%;
    flex-grow: 1;
`,I=y.forwardRef(function(e,t){let n=_({});return v(F,{ref:t,children:v(i,{theme:n,children:v(P,{color:`inherit`})})})});export{P as n,x as r,I as t};
//# sourceMappingURL=LoadingCircle-KreAOjzK.js.map