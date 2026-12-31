(function(){try{var e=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{};e.SENTRY_RELEASE={id:`6a3300e9d4b65352049b7f1d94c021dcf4a724e2`};var t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`04a0a006-af35-4377-a4ef-5ff3ab9ad864`,e._sentryDebugIdIdentifier=`sentry-dbid-04a0a006-af35-4377-a4ef-5ff3ab9ad864`)}catch{}})();import{I as e,s as t}from"./jsx-runtime-DKyuv8ae.js";import{n,t as r}from"./FlexWrapper-DXW0J5D1.js";import{n as i}from"./useTranslation-DKJbrnGe.js";import{t as a}from"./Button-CWVMkLtU.js";import{t as o}from"./Typography-B10BT4dV.js";import{t as s}from"./media-Bbxalwdm.js";import{n as c,r as l}from"./emotion-react-jsx-runtime.browser.esm-Df5cc43v.js";var u=n.div`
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
`,g=t(function(){let{t}=i(),n=e();return c(u,{children:l(d,{direction:`column`,align:`center`,justify:`center`,gap:32,children:[l(r,{direction:`column`,align:`center`,gap:16,children:[c(f,{src:`/otlplus-web-v4/pr-188/headerIcon.png`,alt:`OTL Logo`}),l(r,{direction:`column`,align:`center`,gap:8,children:[c(o,{type:`BiggerBold`,color:`Highlight.default`,children:t(`common.serverError.title`)}),c(p,{type:`Big`,color:`Text.dark`,children:t(`common.serverError.apology`)})]}),c(m,{type:`Normal`,color:`Text.light`,children:t(`common.serverError.description`)})]}),l(h,{direction:`column`,align:`center`,gap:12,children:[c(a,{type:`highlighted`,onClick:()=>{window.location.reload()},$isFlexRow:!0,children:c(o,{type:`Normal`,color:`Text.bright`,children:t(`common.serverError.retry`)})}),c(a,{type:`default`,onClick:()=>{n(`/`)},$isFlexRow:!0,children:c(o,{type:`Normal`,children:t(`common.serverError.goHome`)})})]})]})})});export{g as default};
//# sourceMappingURL=server-error-DAUxZMUU.js.map