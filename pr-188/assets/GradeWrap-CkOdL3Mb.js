(function(){try{var e=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{};e.SENTRY_RELEASE={id:`6a3300e9d4b65352049b7f1d94c021dcf4a724e2`};var t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`7f54d096-33d1-4e9f-9276-7776ef7017f4`,e._sentryDebugIdIdentifier=`sentry-dbid-7f54d096-33d1-4e9f-9276-7776ef7017f4`)}catch{}})();import{et as e,p as t}from"./useAPI-B0sXHHU8.js";import{n,t as r}from"./FlexWrapper-DXW0J5D1.js";import{ct as i}from"./jsx-runtime-DKyuv8ae.js";import{t as a}from"./Typography-B10BT4dV.js";import{n as o}from"./emotion-react-jsx-runtime.browser.esm-Df5cc43v.js";i();var s=t=>e`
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
//# sourceMappingURL=GradeWrap-CkOdL3Mb.js.map