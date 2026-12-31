(function(){try{var e=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{};e.SENTRY_RELEASE={id:`69862d8433116974b0dada7024e28cc8d3ce2c15`};var t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`1b0410be-40bd-44fd-bff7-6083bf43f238`,e._sentryDebugIdIdentifier=`sentry-dbid-1b0410be-40bd-44fd-bff7-6083bf43f238`)}catch{}})();import{ct as e,dt as t}from"./jsx-runtime-Bzz0LKvF.js";import{n}from"./FlexWrapper-42oeacar.js";import{n as r}from"./emotion-react-jsx-runtime.browser.esm-DkP2LYNc.js";var i=t(e(),1),a=n.div`
    display: inline-flex;
    padding: ${e=>`${e.$paddingTop}px ${e.$paddingLeft}px`};
    justify-content: center;
    width: ${e=>e.$isFlexRow?`100%`:`fit-content`};
    height: ${e=>e.$isFlexColumn?`100%`:`fit-content`};
    align-items: center;
    border-radius: 6px;
    font-size: ${({theme:e})=>e.fonts.Normal.fontSize}px;
    font-weight: ${({theme:e})=>e.fonts.Normal.fontWeight};
    line-height: 17.5px;
    font-weight: 400;
    white-space: nowrap;
`,o=n(a)`
    color: ${({theme:e})=>e.colors.Text.placeholder};
    background: ${({theme:e})=>e.colors.Background.Button.default};
    cursor: pointer;
    &:hover {
        background: ${({theme:e})=>e.colors.Background.Button.dark};
    }
`,s=n(a)`
    color: ${({theme:e})=>e.colors.Highlight.default};
    background: ${({theme:e})=>e.colors.Background.Button.highlight};
    cursor: pointer;
    &:hover {
        background: ${({theme:e})=>e.colors.Background.Button.highlightDark};
    }
`,c={default:o,disabled:n(a)`
    color: ${({theme:e})=>e.colors.Text.disable};
    background: ${({theme:e})=>e.colors.Background.Block.default};
    cursor: not-allowed;
`,selected:s,dark:n(a)`
    color: ${({theme:e})=>e.colors.Text.placeholder};
    background: ${({theme:e})=>e.colors.Background.Button.dark};
    cursor: pointer;
    &:hover {
        background: ${({theme:e})=>e.colors.Background.Block.darker};
    }
`,highlighted:n(a)`
    color: ${({theme:e})=>e.colors.Highlight.default};
    background: ${({theme:e})=>e.colors.Background.Button.highlight};
    cursor: pointer;
    &:hover {
        background: ${({theme:e})=>e.colors.Background.Button.highlightDark};
    }
`,state5:n(a)`
    color: ${({theme:e})=>e.colors.Text.light};
    background: ${({theme:e})=>e.colors.Background.Block.darker};
    cursor: pointer;
    &:hover {
        filter: brightness(0.9);
    }
`},l=n.div`
    width: 100%;
    height: 100%;
    justify-content: center;
    align-items: center;
    gap: 4px;
    display: inline-flex;
`,u=e=>r(l,{children:e}),d=i.memo(({type:e=`default`,$isFlexRow:t=!1,$isFlexColumn:n=!1,children:i=void 0,$paddingLeft:a=24,$paddingTop:o=9,...s})=>{let l=c[e],d=()=>u(i);return r(l,{...s,onClick:e===`disabled`?void 0:s.onClick,$isFlexRow:t??!1,$isFlexColumn:n??!1,$paddingTop:o??9,$paddingLeft:a??24,children:r(d,{})})});export{d as t};
//# sourceMappingURL=Button-c2QI5cMw.js.map