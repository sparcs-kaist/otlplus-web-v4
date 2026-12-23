(function(){try{var e=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{};e.SENTRY_RELEASE={id:`aad87d7f3dcdaf72a4daaad307cd634827a4e079`};var t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`0866a420-8375-4398-8394-e376ca5c490d`,e._sentryDebugIdIdentifier=`sentry-dbid-0866a420-8375-4398-8394-e376ca5c490d`)}catch{}})();import{ct as e,dt as t}from"./jsx-runtime-CYHWdeWg.js";import{n,t as r}from"./FlexWrapper-YrLhU0YP.js";import{M as i,et as a,f as o,i as s,j as c,y as l}from"./axios-DiO1wVnl.js";import{n as u}from"./useTranslation-CRb0W8vw.js";import{t as d}from"./Button-Bza097It.js";import{t as f}from"./GradeWrap-g_K47Psy.js";import{t as p}from"./TextInputArea-jQHFLzNa.js";import{t as m}from"./Typography-D4C663IM.js";import{t as h}from"./useAPI-JpuBMeah.js";import{n as g}from"./ReviewBlock-Dw-kKxkH.js";import{n as _,r as v}from"./emotion-react-jsx-runtime.browser.esm-BY-DIkBk.js";var y=t(e(),1),b=n(r)`
    padding: 8px 10px;
    width: 100%;
    border-radius: 6px;
    border: 1px ${({theme:e})=>e.colors.Background.Block.dark} solid;
    background-color: ${({theme:e})=>e.colors.Background.Block.default};
`,x=n(r)`
    height: 160px;
`,S=n(r)`
    flex-wrap: wrap;
`,C=n(r)`
    width: 100%;
    height: 100%;
    filter: ${e=>e.blur?`blur(4px)`:`none`};
    pointer-events: ${e=>e.blur?`none`:`auto`};
    user-select: ${e=>e.blur?`none`:`auto`};
`,w=n(m)`
    position: absolute;
    padding: 0 20px 0 0;
    width: 100%;
    top: 50%;
    transform: translateY(-50%);
    text-align: center;
    z-index: 10;
`;function T({name:e,lectureId:t,professors:n,year:T,semester:E}){let{t:D}=u(),{user:O,status:k}=s(),A=a(),[j,M]=y.useState(null),N=()=>{A.invalidateQueries({queryKey:[o.reviews]}),O&&A.invalidateQueries({queryKey:[o.userLectures(O.id)]}),A.invalidateQueries({queryKey:[o.writtenReviews]}),A.invalidateQueries({queryKey:[o.writableReview]})},{requestFunction:P}=h(`POST`,`/reviews`,{onSuccess:N}),{requestFunction:F}=h(`PUT`,`/reviews/${j?.id}`,{onSuccess:N}),{query:I}=h(`GET`,`/users/written-reviews`,{enabled:k===`success`}),{query:L}=h(`GET`,`/semesters`),R=y.useMemo(()=>{if(!L.data)return!1;let e=L.data.semesters.find(e=>e.year===T&&e.semester===E);return E===c.SUMMER||E===c.WINTER?!0:e?new Date(e.courseDropDeadline)<new Date:!1},[L.data]);y.useEffect(()=>{if(I.data){let e=I.data.reviews.find(e=>e.lectureId===t);M(e||null)}},[I.data,t]);let[z,B]=y.useState(``),[V,H]=y.useState(0),[U,W]=y.useState(0),[G,K]=y.useState(0);function q(){B(``),H(0),W(0),K(0)}return y.useEffect(()=>{q()},[t]),y.useEffect(()=>{j?(B(j.content),H(j.grade),W(j.load),K(j.speech)):q()},[j]),v(b,{direction:`column`,gap:0,children:[!R&&_(w,{type:`BigBold`,color:`Text.default`,children:D(`common.review.notOpenYet`)}),v(C,{blur:!R,direction:`column`,gap:8,align:`stretch`,children:[v(r,{direction:`row`,gap:6,align:`center`,children:[_(m,{type:`NormalBold`,color:`Text.default`,children:e}),[g(n),T,i(E||c.SPRING)].map((e,t)=>_(m,{type:`Normal`,color:`Text.lighter`,children:e},t))]}),_(x,{direction:`column`,gap:0,justify:`stretch`,align:`stretch`,children:_(p,{placeholder:D(`common.review.writingPlaceholder`),value:z,handleChange:B,area:!0,disabled:!R})}),v(r,{direction:`row`,gap:20,justify:`space-between`,align:`center`,children:[_(S,{direction:`row`,gap:12,inert:!R,children:[[D(`common.grade`),V,H],[D(`common.load`),U,W],[D(`common.speech`),G,K]].map(([e,t,n])=>v(r,{direction:`row`,gap:6,align:`center`,children:[_(m,{type:`Normal`,color:`Text.default`,children:e}),_(f,{score:t,setScore:n})]},e))}),_(d,{type:z&&V&&G&&U?`selected`:`disabled`,$paddingLeft:8,$paddingTop:8,onClick:function(){R&&(j?(F({content:z,grade:V,load:U,speech:G}),l(`Edit Review`,{reviewId:j.id,lectureId:t,courseName:e,grade:V,load:U,speech:G})):(P({lectureId:t,content:z,grade:V,load:U,speech:G}),l(`Submit Review`,{lectureId:t,courseName:e,grade:V,load:U,speech:G})))},children:_(m,{type:`Normal`,children:D(j?`writeReviews.write.edit`:`common.upload`)})})]})]})]})}export{T as t};
//# sourceMappingURL=ReviewWritingBlock-qlFRiSbd.js.map