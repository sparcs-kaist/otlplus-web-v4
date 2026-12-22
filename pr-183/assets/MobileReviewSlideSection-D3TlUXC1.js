(function(){try{var e=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{},t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`0784d1b8-dbdb-49f3-84bf-2aae3ab766a6`,e._sentryDebugIdIdentifier=`sentry-dbid-0784d1b8-dbdb-49f3-84bf-2aae3ab766a6`)}catch{}})();import{ct as e,dt as t,t as n}from"./jsx-runtime-Bx1-Jmht.js";import{n as r,r as i,u as a}from"./emotion-react-jsx-runtime.browser.esm-CTpzNsbg.js";import{n as o,t as s}from"./FlexWrapper-R9gvazl_.js";import{D as c,T as l,h as u}from"./useAPI-C3oCyJ92.js";import{t as d}from"./IconButton-ySm-KFWr.js";import f from"./ReviewFeedSection-ByDtCMIt.js";import{t as p}from"./useIsDevice-BV3Dfy-I.js";var m=t(e(),1),h=t(n(),1),g=c(h.jsx(`path`,{d:`M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z`}),`ChevronLeft`),_=c(h.jsx(`path`,{d:`M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z`}),`ChevronRight`),v=o(s)`
    position: relative;
    overflow: hidden;
    width: 100%;
    touch-action: pan-y; /* Allow vertical scrolling, but handle horizontal swipes manually */
    border-radius: 16px;
`,y=o(s)`
    width: 500%;
    height: 100%;
    transition: ${({transition:e})=>e};
    transform: translateX(
        calc(${({index:e})=>`-${e*20}%`} + ${({offset:e})=>`${e}px`})
    );
`,b=o(s)`
    width: 20%;
`,x=o.div`
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    ${({position:e})=>e===`left`?`left: 8px;`:`right: 8px;`}
    border-radius: 50%;
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 10;
`;function S(){let e=a(),t=p(`mobile`),[n,o]=m.useState(1),[s,c]=m.useState(`transform 0.3s ease-in-out`),[h,S]=m.useState(!1),[C,w]=m.useState(null),[T,E]=m.useState(null),[D,O]=m.useState(0),k=m.useRef(null),A=()=>{h||(S(!0),c(`transform 0.3s ease-in-out`),o(e=>e-1))},j=()=>{h||(S(!0),c(`transform 0.3s ease-in-out`),o(e=>e+1))};return m.useEffect(()=>{if(!h)return;let e=setTimeout(()=>{n===0?(c(`none`),o(3)):n===4&&(c(`none`),o(1)),S(!1)},300);return()=>clearTimeout(e)},[n,h]),i(v,{direction:`column`,gap:0,align:`stretch`,justify:`stretch`,ref:k,onTouchStart:e=>{if(h)return;let t=e.touches[0];t&&(w(t.clientX),E(t.clientX),c(`none`))},onTouchMove:e=>{if(C===null)return;let t=e.touches[0];if(!t)return;E(t.clientX);let n=t.clientX-C;O(n)},onTouchEnd:()=>{if(C===null||T===null)return;let e=T-C;Math.abs(e)>50?e>0?A():j():c(`transform 0.3s ease-in-out`),w(null),E(null),O(0),Math.abs(e)<=50&&c(`transform 0.3s ease-in-out`)},flex:t?`1 1 auto`:`1 1 0`,children:[r(y,{direction:`row`,gap:0,align:`stretch`,justify:`stretch`,index:n,transition:s,offset:D,children:[r(f,{mode:u.HALL_OF_FAME},`clone-last`),r(f,{mode:u.RECENT},`recent`),r(f,{mode:u.POPULAR_FEED},`liked`),r(f,{mode:u.HALL_OF_FAME},`hall`),r(f,{mode:u.RECENT},`clone-first`)].map((e,t)=>r(b,{direction:`row`,align:`stretch`,gap:0,children:e},t))}),r(x,{position:`left`,children:r(d,{onClick:A,children:r(l,{size:20,color:e.colors.Text.default,onClick:()=>{},children:r(g,{})})})}),r(x,{position:`right`,children:r(d,{onClick:j,children:r(l,{size:20,color:e.colors.Text.default,onClick:()=>{},children:r(_,{})})})})]})}export{S as default};
//# sourceMappingURL=MobileReviewSlideSection-D3TlUXC1.js.map