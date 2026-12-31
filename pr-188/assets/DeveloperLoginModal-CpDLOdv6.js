(function(){try{var e=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{};e.SENTRY_RELEASE={id:`0dd3c3eaf3e8b9bc12322d014a17b5d57b7c9e9f`};var t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`ed2ba88b-63d6-4f0d-896a-f3c6bb7e2394`,e._sentryDebugIdIdentifier=`sentry-dbid-ed2ba88b-63d6-4f0d-896a-f3c6bb7e2394`)}catch{}})();import{ct as e,dt as t}from"./jsx-runtime-DwGgLpTi.js";import{n,t as r}from"./FlexWrapper-D7DRx1_l.js";import{t as i}from"./Button-DnKAjgpS.js";import{t as a}from"./Modal-DZGGXwMi.js";import{a as o,s}from"./axios-DtQBY8SG.js";import{t as c}from"./useIsDevice-BvNAUfLp.js";import{n as l,r as u}from"./emotion-react-jsx-runtime.browser.esm-3Jl5HGId.js";var d=t(e(),1),f=n.input`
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
//# sourceMappingURL=DeveloperLoginModal-CpDLOdv6.js.map