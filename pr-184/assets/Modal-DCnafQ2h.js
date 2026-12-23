(function(){try{var e=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{};e.SENTRY_RELEASE={id:`aad87d7f3dcdaf72a4daaad307cd634827a4e079`};var t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`ddcbbde9-3369-4382-8f57-8647e2fd4532`,e._sentryDebugIdIdentifier=`sentry-dbid-ddcbbde9-3369-4382-8f57-8647e2fd4532`)}catch{}})();import{ct as e,dt as t}from"./jsx-runtime-CYHWdeWg.js";import{n}from"./FlexWrapper-YrLhU0YP.js";import{t as r}from"./Close-D9MhpIVc.js";import{t as i}from"./react-dom-DerjX8yJ.js";import{n as a}from"./useTranslation-CRb0W8vw.js";import{T as o}from"./useAPI-JpuBMeah.js";import{t as s}from"./Typography-D4C663IM.js";import{n as c,r as l}from"./emotion-react-jsx-runtime.browser.esm-BY-DIkBk.js";var u=t(i(),1),d=t(e(),1),f=`a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])`,p=[];function m({dialogRef:e,initialFocusRef:t,onClose:n,open:r}){let i=d.useRef(n);d.useEffect(()=>{i.current=n},[n]),d.useEffect(()=>{if(!r)return;let n=Symbol(`dialog`);p.push(n);let a=document.activeElement instanceof HTMLElement?document.activeElement:null,o=document.body.style.overflow,s=e.current,c=Array.from(document.body.children).filter(e=>s!==null&&!e.contains(s)).filter(e=>e instanceof HTMLElement).map(e=>({element:e,inert:e.inert,ariaHidden:e.getAttribute(`aria-hidden`)}));document.body.style.overflow=`hidden`,c.forEach(({element:e})=>{e.inert=!0,e.setAttribute(`aria-hidden`,`true`)});let l=requestAnimationFrame(()=>t.current?.focus()),u=r=>{if(p[p.length-1]!==n)return;if(r.key===`Escape`){r.preventDefault(),i.current();return}if(r.key!==`Tab`||e.current===null)return;let a=Array.from(e.current.querySelectorAll(f)).filter(e=>e.offsetParent!==null),o=a[0],s=a[a.length-1];if(o===void 0||s===void 0){r.preventDefault(),t.current?.focus();return}let c=document.activeElement;r.shiftKey&&(c===o||c===e.current)?(r.preventDefault(),s.focus()):!r.shiftKey&&c===s&&(r.preventDefault(),o.focus())};return document.addEventListener(`keydown`,u),()=>{let e=p.lastIndexOf(n);e!==-1&&p.splice(e,1),cancelAnimationFrame(l),document.removeEventListener(`keydown`,u),document.body.style.overflow=o,c.forEach(({element:e,inert:t,ariaHidden:n})=>{e.inert=t,n===null?e.removeAttribute(`aria-hidden`):e.setAttribute(`aria-hidden`,n)}),a?.focus()}},[e,t,r])}var h=n.div`
    position: fixed;
    top: 0;
    left: 0;
    width: 100dvw;
    height: 100dvh;
    background-color: ${({theme:e})=>e.colors.Background.Overlay.default};
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
    pointer-events: auto;
`,g=n.div`
    background: ${({theme:e})=>e.colors.Background.Section.default};
    border-radius: ${e=>e.fullScreen?`0px`:`12px`};
    min-width: ${e=>e.fullScreen?`100dvw`:`630px`};
    width: ${e=>e.fullScreen?`100dvw`:`auto`};
    height: ${e=>e.fullScreen?`100dvh`:`auto`};
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 20px;
    pointer-events: auto;
    overflow: auto;

    &:focus {
        outline: none;
    }
`,_=n.div`
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
`,v=n.button`
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 4px;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: ${({theme:e})=>e.colors.Text.placeholder};
    cursor: pointer;

    &:hover {
        background-color: ${({theme:e})=>e.colors.Background.Button.default};
    }

    &:focus-visible {
        outline: 2px solid ${({theme:e})=>e.colors.Highlight.default};
        outline-offset: 2px;
    }
`,y=d.memo(({ariaLabel:e,isOpen:t,onClose:n,children:i,title:f=``,header:p=!0,fullScreen:y=!1})=>{let{t:b}=a(),x=d.useId(),S=d.useRef(null),C=d.useRef(null),w=d.useRef(null),T=p&&f.length>0;return m({dialogRef:C,initialFocusRef:p?w:C,onClose:n,open:t}),t?u.createPortal(c(h,{onMouseDown:e=>{S.current=e.target},onMouseUp:e=>{S.current===e.currentTarget&&e.target===e.currentTarget&&n()},children:l(g,{ref:C,"aria-label":T?void 0:e,"aria-labelledby":T?x:void 0,"aria-modal":`true`,fullScreen:y,role:`dialog`,tabIndex:-1,onClick:e=>e.stopPropagation(),children:[p&&l(_,{children:[c(s,{id:x,type:`BigBold`,color:`Text.default`,children:f}),c(v,{ref:w,type:`button`,"aria-label":b(`common.search.close`),title:b(`common.search.close`),onClick:n,children:c(o,{size:24,children:c(r,{})})})]}),i]})}),document.body):null});export{m as n,y as t};
//# sourceMappingURL=Modal-DCnafQ2h.js.map