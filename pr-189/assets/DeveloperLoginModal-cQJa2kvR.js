(function(){try{var e=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{};e.SENTRY_RELEASE={id:`c7ea42a0809456dd17773e8cdf20a64e9e7cf3d1`};var t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`0b45e490-0958-4890-ac4e-aed645cebaa0`,e._sentryDebugIdIdentifier=`sentry-dbid-0b45e490-0958-4890-ac4e-aed645cebaa0`)}catch{}})();import{ct as e,dt as t}from"./jsx-runtime-r_HPtmTi.js";import{n,t as r}from"./FlexWrapper-DQSCGRe2.js";import{t as i}from"./Button-osLzd4wf.js";import{t as a}from"./Modal-O4NS-4mD.js";import{a as o,s}from"./axios-CPHUBqwe.js";import{t as c}from"./useIsDevice-C9ZVECsc.js";import{n as l,r as u}from"./emotion-react-jsx-runtime.browser.esm-B2Kl7YgE.js";var d=t(e(),1),f=n.input`
    width: 100%;
    padding: 10px;
    font-size: 16px;
    border-radius: 6px;
    border: 1px solid ${({theme:e})=>e.colors.Line.default};
    background-color: ${({theme:e})=>e.colors.Background.Section.default};
    color: ${({theme:e})=>e.colors.Text.default};
    margin: 10px 0;

    &:focus {
        outline: none;
    }
`,p=({developerLoginModalOpen:e,setDeveloperLoginModalOpen:t})=>{let n=c(`tablet`),[p,m]=d.useState(``),h=()=>{p?p.match(/[^0-9]/)?alert(`학번은 숫자만 입력 가능합니다.`):(s(o.devStudentId,p),location.reload()):alert(`학번을 입력해주세요.`)};return u(a,{isOpen:e,onClose:()=>t(!1),title:`DEV 로그인`,fullScreen:n,children:[l(f,{type:`text`,placeholder:`학번을 입력해주세요.`,value:p,onChange:e=>m(e.target.value),onKeyDown:e=>{e.key===`Enter`&&h()}}),l(r,{direction:`row`,gap:0,justify:`flex-end`,align:`center`,children:l(i,{type:`selected`,onClick:h,children:`로그인`})})]})};export{p as t};
//# sourceMappingURL=DeveloperLoginModal-cQJa2kvR.js.map