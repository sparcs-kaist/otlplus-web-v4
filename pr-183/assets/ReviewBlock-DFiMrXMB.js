(function(){try{var e=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{};e.SENTRY_RELEASE={id:`6abe8bcb35ca0bbc4fa9d940a7a162c4502c308c`};var t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`276400c7-e6e0-48b9-9a6c-8011c50d0597`,e._sentryDebugIdIdentifier=`sentry-dbid-276400c7-e6e0-48b9-9a6c-8011c50d0597`)}catch{}})();import{I as e,ct as t,dt as n,t as r}from"./jsx-runtime-Bx1-Jmht.js";import{n as i,t as a}from"./FlexWrapper-R9gvazl_.js";import{D as o,T as s,c,p as l,t as u}from"./useAPI-C3oCyJ92.js";import{M as d,et as f,f as p,i as m}from"./axios-DjoAt_7R.js";import{m as h,n as g}from"./useTranslation-BUCYimMC.js";import{t as _}from"./Typography-Ae9LM1Dh.js";import{n as v,r as y}from"./emotion-react-jsx-runtime.browser.esm-CTpzNsbg.js";var b=n(t(),1),x=n(r(),1),S=o(x.jsx(`path`,{d:`m12 21.35-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z`}),`Favorite`),C=o(x.jsx(`path`,{d:`M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3m-4.4 15.55-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05`}),`FavoriteBorderOutlined`);function w(e){return!e||e.length===0?``:`${e[0]?.name}${e.length>1?h.t(`common.professors.over`)+(e.length-1)+h.t(`common.professors.people`):``}`}var T=i(_,{shouldForwardProp:e=>e!==`overflow`})`
    line-height: 1.5;
    width: 100%;
    white-space: pre-wrap;

    word-break: break-word;
    ${e=>e.overflow&&`
        text-overflow: ellipsis;
        overflow: hidden;
        word-break: break-word;
        
        display: -webkit-box;
        -webkit-line-clamp: 5;
        -webkit-box-orient: vertical;
    `}
`,E=i.div`
    padding: 8px 6px;
    width: 100%;
    border-radius: 6px;
    border: 1px ${({theme:e})=>e.colors.Background.Block.dark} solid;
    background-color: ${({theme:e})=>e.colors.Background.Block.default};

    &:hover {
        background-color: ${e=>e.clickable?e.theme.colors.Background.Block.dark:e.theme.colors.Background.Block.default};
    }
`,D=i(a)`
    width: 100%;
    cursor: ${e=>e.clickable?`pointer`:`auto`};
    user-select: ${e=>e.clickable?`none`:`auto`};
`,O=i(a)`
    cursor: ${({nonLogin:e})=>e?`not-allowed`:`pointer`};
    opacity: ${({nonLogin:e})=>e?.5:1};
    color: ${({theme:e,nonLogin:t})=>t?e.colors.Text.disable:e.colors.Highlight.default};
`,k=b.memo(function({review:t,withWrapper:n=!0,linkToDictionary:r=!0}){let{t:i}=g(),{user:o,status:h}=m(),x=e(),k=f(),{query:A}=u(`GET`,`/users/written-reviews`,{enabled:h===`success`}),{requestFunction:j}=u(`PATCH`,`/reviews/${t.id}/liked`,{onSuccess:()=>{N(e=>e===null?!t.likedByUser:!e),k.invalidateQueries({queryKey:[p.reviews],refetchType:`none`}),k.invalidateQueries({queryKey:[p.writtenReviews],refetchType:`none`}),o&&k.invalidateQueries({queryKey:[`/users/${o.id}/reviews/liked`],refetchType:`none`})}}),[M,N]=b.useState(null),P=b.useMemo(()=>A.data?A.data.reviews.map(e=>e.id):[],[A.data]);if(!t)return null;let F=e=>{e.stopPropagation(),h===`success`&&j({reviewId:t.id,action:M??t.likedByUser?c.UNLIKE:c.LIKE})},I=y(D,{direction:`column`,align:`stretch`,gap:8,padding:`3px 4px 0px 4px`,clickable:r,onClick:()=>{r&&x(`/dictionary?courseId=${t.courseId}&professorId=${t.professors[0]?.id??``}`)},children:[y(a,{direction:`column`,gap:8,children:[y(a,{direction:`row`,gap:6,style:{wordBreak:`keep-all`},children:[v(_,{type:`NormalBold`,color:`Text.default`,children:t.courseName}),v(_,{type:`Normal`,color:`Text.lighter`,children:w(t.professors)}),y(_,{type:`Normal`,color:`Text.lighter`,children:[t.year,` `,d(t.semester)]})]}),v(a,{direction:`row`,gap:0,style:{overflow:`hidden`},children:v(T,{type:`Normal`,color:`Text.default`,overflow:!n,children:t.content})})]}),y(a,{direction:`row`,justify:`space-between`,align:`center`,gap:0,children:[y(a,{direction:`row`,gap:8,children:[y(_,{type:`Normal`,color:`Text.lighter`,children:[i(`common.review.like`),` `,t.like]}),y(_,{type:`Normal`,color:`Text.lighter`,children:[i(`common.grade`),` `,l[t.grade]]}),y(_,{type:`Normal`,color:`Text.lighter`,children:[i(`common.load`),` `,l[t.load]]}),y(_,{type:`Normal`,color:`Text.lighter`,children:[i(`common.speech`),` `,l[t.speech]]})]}),!P.includes(t.id)&&y(O,{direction:`row`,gap:4,align:`center`,onClick:e=>F(e),nonLogin:h!==`success`,children:[v(_,{type:`Normal`,children:i(`common.review.like`)}),v(s,{size:18,children:M??t.likedByUser?v(S,{}):v(C,{})})]})]})]});return n?v(E,{clickable:r,children:I}):I});export{S as i,w as n,C as r,k as t};
//# sourceMappingURL=ReviewBlock-DFiMrXMB.js.map