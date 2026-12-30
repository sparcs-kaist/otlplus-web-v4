(function(){try{var e=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{},t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`c81951d2-9591-4bae-b490-895e9b9af1d2`,e._sentryDebugIdIdentifier=`sentry-dbid-c81951d2-9591-4bae-b490-895e9b9af1d2`)}catch{}})();import{n as e,t}from"./FlexWrapper-DWaJv3s_.js";import{n}from"./useTranslation-BVbBrUr5.js";import{t as r}from"./Line-TP4TOS_k.js";import{t as i}from"./Typography-ByWYgTmU.js";import{t as a}from"./Widget-Cv3cNyyO.js";import{n as o,r as s}from"./emotion-react-jsx-runtime.browser.esm-CCWyTOwi.js";var c=[],l=5,u=e(i)`
    flex: 1 1 0;
    contain: inline-size;
    overflow: hidden;
    text-align: right;
    text-overflow: ellipsis;
    white-space: nowrap;

    &:hover {
        overflow: visible;
        white-space: normal;
    }
`,d=(e,t)=>e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate();function f(e,t,n){let r=e.getFullYear()!==n||t.getFullYear()!==n,i=e=>{let t=String(e.getMonth()+1).padStart(2,`0`),n=String(e.getDate()).padStart(2,`0`);return r?`${e.getFullYear()}.${t}.${n}`:`${t}/${n}`};return d(e,t)?i(e):`${i(e)} - ${i(t)}`}var p=e(i)`
    min-height: 100px;
    flex-grow: 1;
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
`;function m(){let{t:e}=n(),d=new Date;d.setHours(0,0,0,0);let m=c.filter(e=>e.to.getTime()>=d.getTime()).slice(0,l);return s(a,{direction:`column`,gap:20,align:`stretch`,padding:`30px`,flex:`1 1 0`,children:[o(t,{direction:`row`,gap:0,children:o(i,{type:`BiggerBold`,color:`Text.default`,children:e(`main.scheduleFeed.title`)})}),s(t,{direction:`column`,align:`stretch`,gap:15,flex:`1 1 0`,children:[m.length===0?o(p,{type:`BiggerBold`,color:`Text.default`,children:e(`main.scheduleFeed.noSchedules`)}):null,m.map((e,n)=>s(t,{direction:`column`,align:`stretch`,gap:15,children:[s(t,{direction:`row`,justify:`space-between`,gap:12,children:[o(i,{type:`BigBold`,color:`Highlight.default`,children:f(e.from,e.to,d.getFullYear())}),o(u,{type:`BigBold`,color:`Text.default`,children:e.name})]}),n<m.length-1?o(r,{height:1,color:`Line.default`}):null]},`${e.from.getTime()}-${e.to.getTime()}-${e.name}`))]})]})}export{m as default};
//# sourceMappingURL=ScheduleFeedSection-CCR8ggWm.js.map