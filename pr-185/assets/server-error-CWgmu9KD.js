(function(){try{var e=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{};e.SENTRY_RELEASE={id:`cd082f6b61a74e7ee65067e4904252a431b72381`};var t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`154d9a4f-91b3-41cc-9324-95f149197c14`,e._sentryDebugIdIdentifier=`sentry-dbid-154d9a4f-91b3-41cc-9324-95f149197c14`)}catch{}})();import{I as e,s as t}from"./jsx-runtime-CXMRNO0N.js";import{n,t as r}from"./FlexWrapper-DWaJv3s_.js";import{n as i}from"./useTranslation-BVbBrUr5.js";import{t as a}from"./Button-2WDZ15vP.js";import{t as o}from"./Typography-ByWYgTmU.js";import{t as s}from"./media-BmEwvwKg.js";import{n as c,r as l}from"./emotion-react-jsx-runtime.browser.esm-CCWyTOwi.js";var u=n.div`
    width: 100%;
    min-height: calc(100vh - 60px);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 40px 20px;
    box-sizing: border-box;
    background-color: ${({theme:e})=>e.colors.Background.Page.default};
`,d=n(r)`
    max-width: 400px;
    width: 100%;
`,f=n.img`
    width: 120px;
    height: auto;
    margin-bottom: 16px;

    ${s.mobile} {
        width: 100px;
    }
`,p=n(o)`
    text-align: center;
`,m=n(o)`
    text-align: center;
    max-width: 320px;
    line-height: 1.5;
`,h=n(r)`
    width: 100%;
    max-width: 280px;
`,g=t(function(){let{t}=i(),n=e();return c(u,{children:l(d,{direction:`column`,align:`center`,justify:`center`,gap:32,children:[l(r,{direction:`column`,align:`center`,gap:16,children:[c(f,{src:`/otlplus-web-v4/pr-185/headerIcon.png`,alt:`OTL Logo`}),l(r,{direction:`column`,align:`center`,gap:8,children:[c(o,{type:`BiggerBold`,color:`Highlight.default`,children:t(`common.serverError.title`)}),c(p,{type:`Big`,color:`Text.dark`,children:t(`common.serverError.apology`)})]}),c(m,{type:`Normal`,color:`Text.light`,children:t(`common.serverError.description`)})]}),l(h,{direction:`column`,align:`center`,gap:12,children:[c(a,{type:`highlighted`,onClick:()=>{window.location.reload()},$isFlexRow:!0,children:c(o,{type:`Normal`,color:`Text.bright`,children:t(`common.serverError.retry`)})}),c(a,{type:`default`,onClick:()=>{n(`/`)},$isFlexRow:!0,children:c(o,{type:`Normal`,children:t(`common.serverError.goHome`)})})]})]})})});export{g as default};
//# sourceMappingURL=server-error-CWgmu9KD.js.map