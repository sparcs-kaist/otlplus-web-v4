(function(){try{var e=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{};e.SENTRY_RELEASE={id:`6abe8bcb35ca0bbc4fa9d940a7a162c4502c308c`};var t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`30f131f9-b5fc-4fd6-a56b-49d7519cf14f`,e._sentryDebugIdIdentifier=`sentry-dbid-30f131f9-b5fc-4fd6-a56b-49d7519cf14f`)}catch{}})();import{I as e,P as t,ct as n,dt as r,s as i}from"./jsx-runtime-Bx1-Jmht.js";import{n as a,t as o}from"./FlexWrapper-R9gvazl_.js";import{F as s,P as c,et as l,i as u}from"./axios-DjoAt_7R.js";import{n as d}from"./useTranslation-BUCYimMC.js";import{t as f}from"./Typography-Ae9LM1Dh.js";import{t as p,w as m}from"./useAPI-C3oCyJ92.js";import{r as h,t as g}from"./friendQueries-B8hgntZ0.js";import{n as _,r as v,t as y}from"./emotion-react-jsx-runtime.browser.esm-CTpzNsbg.js";var b=r(n(),1),x=()=>[{title:`OTL 시간표 친구 초대`},{name:`description`,content:`친구와 OTL 시간표를 공유하고 함께 듣는 수업을 확인하세요.`},{name:`referrer`,content:`no-referrer`},{property:`og:title`,content:`OTL 시간표 친구 초대`},{property:`og:description`,content:`친구와 OTL 시간표를 공유하고 함께 듣는 수업을 확인하세요.`}],S=a(o)`
    width: 100%;
    height: 100%;
    padding: 24px;
    box-sizing: border-box;
    text-align: center;
    overflow-y: auto;
`,C=a(o)`
    width: min(100%, 440px);
    padding: 32px;
    box-sizing: border-box;
    border-radius: 12px;
    background: ${({theme:e})=>e.colors.Background.Section.default};
    box-shadow:
        0 1px 3px rgba(0, 0, 0, 0.1),
        0 1px 2px rgba(0, 0, 0, 0.06);
`,w=a(o)`
    width: min(100%, 560px);
    flex-shrink: 0;
    margin: auto;
`,T=a.img`
    width: min(100%, 340px);
    height: auto;
    max-height: 36svh;
    object-fit: contain;
`,E=a.h1`
    margin: 0;
    color: ${({theme:e})=>e.colors.Text.default};
    font-size: ${({theme:e})=>e.fonts.BiggerBold.fontSize}px;
    font-weight: ${({theme:e})=>e.fonts.BiggerBold.fontWeight};
    line-height: 1.5;
    word-break: keep-all;
    overflow-wrap: anywhere;
`,D=a.button`
    min-height: 44px;
    padding: 12px 24px;
    border: 0;
    border-radius: 8px;
    background: ${({theme:e})=>e.colors.Highlight.default};
    color: ${({theme:e})=>e.colors.Text.onHighlight.default};
    font: inherit;
    font-size: ${({theme:e})=>e.fonts.Normal.fontSize}px;
    cursor: pointer;

    &:hover {
        background: ${({theme:e})=>e.colors.Highlight.dark};
    }

    &:focus-visible {
        outline: 2px solid ${({theme:e})=>e.colors.Highlight.default};
        outline-offset: 3px;
    }
`,O=i(function(){let{t:n}=d(),r=t(),i=``;try{let e=m.safeParse(decodeURIComponent(r.hash.slice(1)));e.success&&(i=e.data)}catch{}let a=e(),x=l(),{status:O,user:k}=u(),A=b.useRef(null),j=k&&i?`${k.id}:${i}`:null,{mutation:M,requestFunction:N}=p(`POST`,`/friends`,{onSuccess:async({friend:e})=>{await g(x),a(`/friends?friendId=${e.id}`,{replace:!0,state:{friendAddedName:e.name}})}});b.useEffect(()=>{O===`idle`&&(A.current=null),O===`success`&&j&&A.current!==j&&(A.current=j,N({code:i}))},[O,i,j,N]);let P=s(M.error)?M.error.response:void 0,F=P?.status,I=O===`success`&&j!==null&&A.current===j&&M.isError&&F===c.BadRequest&&P?.data?.message?.code===`SELF_FRIENDSHIP`,L=!i||F===c.BadRequest||F===c.NotFound?`friends.inviteInvalid`:F===c.TooManyRequests?`friends.inviteRateLimited`:`friends.inviteAddError`;return I?_(S,{direction:`column`,gap:0,align:`center`,justify:`flex-start`,children:v(w,{direction:`column`,gap:24,align:`center`,children:[_(T,{src:`/images/friends/self-invite.png`,alt:n(`friends.selfInviteImageAlt`),width:1024,height:1024}),v(o,{direction:`column`,gap:12,align:`center`,role:`status`,children:[_(E,{children:n(`friends.selfInviteTitle`,{name:k?.name})}),_(f,{type:`Big`,color:`Text.light`,children:n(`friends.selfInviteDescription`)})]}),_(D,{type:`button`,onClick:()=>a(`/friends`,{replace:!0}),children:n(`friends.backToFriends`)})]})}):_(S,{direction:`column`,gap:0,align:`center`,justify:`center`,children:v(C,{direction:`column`,gap:20,align:`center`,children:[_(f,{type:`BigBold`,color:`Text.default`,children:n(`friends.inviteTitle`)}),!i||M.isError&&O!==`idle`?_(f,{type:`Normal`,color:`Highlight.default`,role:`alert`,children:n(L)}):O===`idle`?v(y,{children:[_(f,{type:`Normal`,color:`Text.placeholder`,children:n(`friends.inviteLogin`)}),_(h,{})]}):_(f,{type:`Normal`,color:`Text.placeholder`,children:n(`friends.inviteAccepting`)})]})})});export{O as default,x as meta};
//# sourceMappingURL=friends_.invite-moTn3gm3.js.map