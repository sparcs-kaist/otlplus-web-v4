(function(){try{var e=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{};e.SENTRY_RELEASE={id:`e535981642bad6aca14a07976dfa8c280a47e0b5`};var t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`0dda4237-2532-41cb-9906-8159e2bba49f`,e._sentryDebugIdIdentifier=`sentry-dbid-0dda4237-2532-41cb-9906-8159e2bba49f`)}catch{}})();import{ct as e,dt as t}from"./jsx-runtime-LpGc6JHR.js";import{et as n}from"./useAPI-Dol8tEMq.js";import{n as r,t as i}from"./FlexWrapper-aL0dNqu6.js";import"./themes-DnS4rKmG.js";import{n as a}from"./emotion-react-jsx-runtime.browser.esm-fjQTa8z_.js";var o=t(e(),1),s=n`
    border-color: red;
`,c=e=>n`
    background-color: ${e.colors.Background.Input.disabled};
`,l=e=>n`
    height: 30px;
    resize: none;
    overflow: auto;
    background: transparent;
    border: 1px solid ${e.colors.Line.block};
    padding: 8px;
    border-radius: 6px;

    &::placeholder {
        color: ${e.colors.Text.placeholder};
    }

    scrollbar-width: none;
`,u=r.input`
    display: block;
    width: 100%;
    padding: 12px 16px;
    outline: none;
    border-radius: 4px;
    gap: 8px;
    font-size: 14px;
    line-height: 17.5px;
    color: ${({theme:e})=>e.colors.Text.default};
    background-color: ${({theme:e})=>e.colors.Background.Section.default};
    flex: 1;
    ${({disabled:e,theme:t})=>e&&c(t)}
    ${({hasError:e})=>e&&s}
    ${({theme:e,area:t})=>t&&l(e)}
`,d=({placeholder:e,errorMessage:t=``,area:n=!1,disabled:r=!1,value:s=``,handleChange:c=()=>{},setErrorStatus:l=()=>{},...d})=>(o.useEffect(()=>{l&&l(!!t)},[t,l]),a(i,{direction:`column`,gap:0,align:`stretch`,justify:`stretch`,flex:`1`,children:a(u,{as:n?`textarea`:`input`,placeholder:e,hasError:!!t,area:n,disabled:r,value:s,onChange:e=>{c(e.target.value)},...d})}));export{d as t};
//# sourceMappingURL=TextInputArea-D5Cnw8hp.js.map