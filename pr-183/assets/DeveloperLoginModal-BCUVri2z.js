(function(){try{var e=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{};e.SENTRY_RELEASE={id:`6abe8bcb35ca0bbc4fa9d940a7a162c4502c308c`};var t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`3c6a29b1-89be-4e81-ac88-9b35e22a5dff`,e._sentryDebugIdIdentifier=`sentry-dbid-3c6a29b1-89be-4e81-ac88-9b35e22a5dff`)}catch{}})();import{ct as e,dt as t}from"./jsx-runtime-Bx1-Jmht.js";import{n,t as r}from"./FlexWrapper-R9gvazl_.js";import{t as i}from"./Button-CWZjUlqj.js";import{t as a}from"./Modal-C1jm1cgN.js";import{a as o,s}from"./axios-DjoAt_7R.js";import{t as c}from"./useIsDevice-BV3Dfy-I.js";import{n as l,r as u}from"./emotion-react-jsx-runtime.browser.esm-CTpzNsbg.js";var d=t(e(),1),f=n.input`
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
//# sourceMappingURL=DeveloperLoginModal-BCUVri2z.js.map