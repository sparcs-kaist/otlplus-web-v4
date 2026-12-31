(function(){try{var e=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{};e.SENTRY_RELEASE={id:`6a3300e9d4b65352049b7f1d94c021dcf4a724e2`};var t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`6ad41faf-f1b0-4156-8ab4-6b4218ad1009`,e._sentryDebugIdIdentifier=`sentry-dbid-6ad41faf-f1b0-4156-8ab4-6b4218ad1009`)}catch{}})();import{ct as e,dt as t}from"./jsx-runtime-DKyuv8ae.js";import{n,t as r}from"./FlexWrapper-DXW0J5D1.js";import{t as i}from"./Button-CWVMkLtU.js";import{t as a}from"./Modal-BphCQN1f.js";import{a as o,s}from"./axios-CqLRLuWT.js";import{t as c}from"./useIsDevice-D6Ck5oFE.js";import{n as l,r as u}from"./emotion-react-jsx-runtime.browser.esm-Df5cc43v.js";var d=t(e(),1),f=n.input`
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
//# sourceMappingURL=DeveloperLoginModal-CCdV_-aT.js.map