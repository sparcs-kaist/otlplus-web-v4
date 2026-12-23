(function(){try{var e=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{},t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`e9379eab-21da-4a22-804a-b5d78ec51afa`,e._sentryDebugIdIdentifier=`sentry-dbid-e9379eab-21da-4a22-804a-b5d78ec51afa`)}catch{}})();import{I as e,ct as t,dt as n}from"./jsx-runtime-CYHWdeWg.js";import{n as r,r as i,t as a,u as o}from"./emotion-react-jsx-runtime.browser.esm-BY-DIkBk.js";import{n as s,t as c}from"./FlexWrapper-YrLhU0YP.js";import{t as l}from"./Lock-BZIpe1i-.js";import{t as u}from"./Trans-BSR9RS1R.js";import{t as d}from"./LoadingCircle-KreAOjzK.js";import{t as f}from"./CustomTimeTableGrid-BiwcRVzq.js";import{A as p,i as m,k as h}from"./axios-DiO1wVnl.js";import{T as g,t as _}from"./useAPI-JpuBMeah.js";import{t as v}from"./Typography-D4C663IM.js";import{t as y}from"./media-5EhJ8hyV.js";import{t as b}from"./handleLoginLogout-DrR5ZEl-.js";import{t as x}from"./Widget-DOLwNlSv.js";var S=n(t(),1),C=s(x)`
    width: 856px;
    height: 1000px;

    ${y.laptop} {
        width: 100%;
    }
`,w=s(c)`
    flex-grow: 1;
    width: 100%;
`,T=s(c)`
    filter: ${e=>e.blur?`blur(4px)`:`none`};
    width: 100%;
    height: 100%;
    pointer-events: ${({blur:e})=>e?`none`:`auto`};
`,E=s(c)`
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 10;
`,D=s.div`
    width: 50px;
    height: 50px;
    border-radius: 100%;
    border: 2px solid ${({theme:e})=>e.colors.Highlight.default};
    padding: 8px;
`,O=s.div`
    padding: 8px 20px;
    border-radius: 20px;
    background-color: ${({theme:e})=>e.colors.Background.Button.highlight};
    cursor: pointer;
    user-select: none;

    &:hover {
        background-color: ${({theme:e})=>e.colors.Background.Button.highlightDark};
    }
`,k=s.div`
    position: relative;
    flex: 1 1 auto;
    display: flex;
    flex-direction: column;
    align-items: stretch;
`,A=()=>{let t=e(),n=o(),{user:s,status:y}=m(),[x,A]=S.useState(null),{query:j,setParams:M}=_(`GET`,`/timetables/home`,{enabled:y===`success`}),{query:N}=_(`GET`,`/semesters/current`);S.useEffect(()=>{if(x){let e=new URLSearchParams;if(x.courseId&&e.append(`courseId`,x.courseId.toString()),x.professors){let t=x.professors[0];t&&e.append(`professorId`,t.id.toString())}t(`/dictionary?${e.toString()}`)}},[x]),S.useEffect(()=>{N.data&&M({year:N.data.year,semester:N.data.semester})},[N.data,M]);let P=S.useMemo(()=>h(j.data),[j.data]);return r(C,{direction:`column`,gap:0,padding:`30px 23px`,flex:`1 1 auto`,children:y===`loading`?r(d,{}):i(w,{direction:`column`,align:`stretch`,gap:16,style:{overflow:`hidden`},children:[y===`idle`?i(E,{direction:`column`,gap:12,align:`center`,children:[r(D,{children:r(g,{size:30,color:n.colors.Highlight.default,children:r(l,{})})}),r(O,{onClick:b,children:r(v,{type:`BigBold`,color:`Highlight.default`,children:`로그인하러가기`})})]}):r(c,{direction:`row`,gap:0,children:r(u,{i18nKey:`main.hisTimeTable`,values:{name:s?.name},components:{name:r(v,{type:`BiggerBold`,color:`Highlight.default`,children:void 0}),normal:r(v,{type:`BiggerBold`,color:`Text.dark`,children:void 0}),space:r(a,{children:`\xA0`})}})}),r(T,{blur:y===`idle`,direction:`column`,gap:0,align:`stretch`,style:{overflow:`hidden`},children:r(k,{style:{overflow:`hidden`},children:r(f,{timetableItems:P,needItemDeletable:!1,needTimeFilter:!1,onItemSelect:e=>{e.kind===p.LECTURE&&A(e.data)},needCurrentTimeBar:!0})})})]})})};export{A as default};
//# sourceMappingURL=TimeTableSection-BpgG2_mc.js.map