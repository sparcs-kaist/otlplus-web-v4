(function(){try{var e=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{};e.SENTRY_RELEASE={id:`69862d8433116974b0dada7024e28cc8d3ce2c15`};var t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`9ca087ec-5001-4c10-8829-0660b46ad4a5`,e._sentryDebugIdIdentifier=`sentry-dbid-9ca087ec-5001-4c10-8829-0660b46ad4a5`)}catch{}})();import{et as e,p as t}from"./useAPI-Dgwnnmyx.js";import{n,t as r}from"./FlexWrapper-42oeacar.js";import{ct as i}from"./jsx-runtime-Bzz0LKvF.js";import{t as a}from"./Typography-DlYfpfLi.js";import{n as o}from"./emotion-react-jsx-runtime.browser.esm-DkP2LYNc.js";i();var s=t=>e`
    border: 1px solid ${t.colors.Line.subtle};
    background-color: ${t.colors.Background.Tab.darker};
    color: ${t.colors.Text.default};
    opacity: 50%;
`,c=t=>e`
    background-color: ${t.colors.Text.disable};
    color: ${t.colors.Background.Section.default};
    opacity: 100%;
`,l=t=>e`
    background-color: ${t.colors.Text.lighter};
    color: ${t.colors.Background.Section.default};
    opacity: 100%;
`,u=n(r)`
    width: 19px;
    height: 19px;
    cursor: pointer;
`,d=n.button`
    width: 100%;
    height: 100%;
    border-radius: 100%;
    border: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    padding-top: 2.5px;

    ${({theme:e})=>s(e)}
    &:hover {
        ${({theme:e})=>c(e)}
    }
    ${({theme:e,isSelected:t})=>t&&l(e)}
`;function f({children:e,onClick:t,isSelected:n=!1}){return o(u,{direction:`row`,justify:`center`,align:`center`,gap:0,children:o(d,{isSelected:n,onClick:t,children:o(a,{type:`Small`,children:e})})})}function p({score:e,setScore:n}){return o(r,{direction:`row`,gap:5,children:[1,2,3,4,5].map((r,i)=>o(f,{onClick:()=>{e===5-i?n(0):n(5-i)},isSelected:e===5-i,children:t[5-i]},i))})}export{p as t};
//# sourceMappingURL=GradeWrap-Bx7RhHll.js.map