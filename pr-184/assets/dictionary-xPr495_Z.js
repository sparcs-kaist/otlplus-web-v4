(function(){try{var e=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{};e.SENTRY_RELEASE={id:`aad87d7f3dcdaf72a4daaad307cd634827a4e079`};var t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`2e46dc48-5a1c-4838-8dcd-ca2b6ee9b61a`,e._sentryDebugIdIdentifier=`sentry-dbid-2e46dc48-5a1c-4838-8dcd-ca2b6ee9b61a`)}catch{}})();import{ct as e,dt as t,s as n}from"./jsx-runtime-CYHWdeWg.js";import{r}from"./lib-BwQOTks5.js";import{n as i,t as a}from"./FlexWrapper-YrLhU0YP.js";import{n as o}from"./useTranslation-CRb0W8vw.js";import{t as s}from"./Modal-DCnafQ2h.js";import{t as c}from"./Widget-DOLwNlSv.js";import{t as l}from"./Close-D9MhpIVc.js";import{n as u,r as d,t as f}from"./Credits-DWSQy_5M.js";import{t as p}from"./LoadingCircle-KreAOjzK.js";import{t as m}from"./ReviewWritingBlock-qlFRiSbd.js";import{T as h,_ as g,g as _,h as v,t as y,tt as b}from"./useAPI-JpuBMeah.js";import{t as x}from"./Typography-D4C663IM.js";import{n as S,r as C,t as w,u as T}from"./emotion-react-jsx-runtime.browser.esm-BY-DIkBk.js";import{t as E}from"./KeyboardArrowDown-BvHnxrVS.js";import{t as D}from"./proxy-B7pqpRvL.js";import{M as O,y as k}from"./axios-DiO1wVnl.js";import{t as A}from"./IconButton-DICUcSWy.js";import{n as j,t as M}from"./ReviewBlock-Dw-kKxkH.js";import{t as N}from"./useIsDevice-D1nFDTFu.js";import{n as P,t as F}from"./ReviewScoreSummary-DBTF78ca.js";import{t as I}from"./Trans-BSR9RS1R.js";import{t as ee}from"./ScrollableDropdown-kId4eBX0.js";import{n as te,t as L}from"./checkEmpty-Ds-usIEr.js";import{t as R}from"./media-5EhJ8hyV.js";var z=t(e(),1),B=i.div`
    min-width: 150px;
    height: 28px;
    display: inline-flex;
    padding: 8px 16px;
    justify-content: flex-start;
    align-items: center;
    border-radius: 16px;
    font-size: 14px;
    line-height: 17.5px;
    font-weight: 400;
`,ne=i(B)`
    color: ${({theme:e})=>e.colors.Text.light};
    background: ${({theme:e})=>e.colors.Background.Button.default};
    cursor: pointer;

    &:hover {
        background: ${({theme:e})=>e.colors.Background.Button.dark};
    }
`,re=i(B)`
    color: ${({theme:e})=>e.colors.Highlight.default};
    background: ${({theme:e})=>e.colors.Background.Button.highlight};
    cursor: pointer;

    &:hover {
        background: ${({theme:e})=>e.colors.Background.Button.highlightDark};
    }
`,ie=i.div`
    display: inline-flex;
    flex-direction: row;
    gap: 6px;
    width: 100%;
    height: 100%;
    align-items: center;
    justify-content: flex-start;
`,ae=({selected:e=!1,chipIndex:t=``,chipText:n=``,...r})=>{let i=()=>C(ie,{children:[S(x,{type:`NormalBold`,children:t}),S(x,{type:`Normal`,children:n})]});return S(e?re:ne,{...r,children:S(i,{})})},oe=i(D.div)`
    width: 100%;
    overflow-x: auto;
    overflow-y: hidden;
    white-space: nowrap;
    display: flex;
    flex-direction: column;
    gap: 10px;
    overscroll-behavior: auto;

    &::-webkit-scrollbar {
        height: 7px;
    }

    &::-webkit-scrollbar-track {
        background-color: ${({theme:e})=>e.colors.Background.Section.default};
    }

    &::-webkit-scrollbar-thumb {
        background-color: ${({theme:e})=>e.colors.Line.default};
        border-radius: 8px;
    }

    &:hover::-webkit-scrollbar-thumb {
        background-color: ${({theme:e})=>e.colors.Line.dark};
        height: 0;
    }
    -webkit-overflow-scrolling: touch;
`,se=i(a)`
    height: 100%;
`,ce=i(E)`
    transform: ${e=>e.isfolded===`true`?`rotate(0deg)`:`rotate(180deg)`};
    transition: transform 0.2s ease-in-out;
`,V=i(x)`
    min-width: 150px;
    flex-grow: 1;
    display: flex;
    align-items: center;
    justify-content: center;
`,H=({courseDetail:e,selectedProfessorId:t,setSelectedProfessorId:n})=>{let{t:r}=o(),i=T(),s=N(`mobile`),c=z.useRef(null),[l,u]=z.useState(!0);return z.useEffect(()=>{c.current&&(c.current.scrollLeft=c.current.scrollWidth)},[e]),z.useEffect(()=>{if(s){u(!0);return}let t=e?.history?.some(e=>e.classes.length>4)??!1;u(t)},[s,e]),C(w,{children:[C(a,{direction:`row`,gap:0,justify:`space-between`,align:`center`,style:{width:`100%`,cursor:`pointer`},onClick:()=>u(e=>!e),children:[S(x,{type:`NormalBold`,color:`Text.default`,children:r(`dictionary.courseHistory`)}),S(A,{onClick:()=>{},children:S(h,{size:20,color:i.colors.Text.default,onClick:()=>{},children:S(ce,{isfolded:l.toString()})})})]}),C(oe,{ref:c,initial:{height:l?0:`auto`},animate:{height:l?0:`auto`},transition:{duration:.2,ease:`easeInOut`},children:[S(`div`,{}),S(a,{direction:`row`,gap:20,style:{minWidth:`min-content`},children:[...e?.history||[]].reverse().map((e,i)=>C(se,{direction:`column`,gap:6,align:`center`,children:[C(x,{type:`Normal`,color:`Text.default`,children:[e.year,` `,O(e.semester)]}),e.classes.length===0?S(V,{color:`Text.disable`,type:`Normal`,children:r(`dictionary.notOffered`)}):S(a,{direction:`column`,gap:4,align:`stretch`,children:e.classes.map((e,r)=>S(ae,{selected:t==(e.professors[0]?.id??-1),chipIndex:e.classNo+` `+e.subtitle,chipText:j(e.professors),onClick:()=>{t===(e.professors[0]?.id??-1)?n(null):n(e.professors[0]?.id??null)}},r))})]},i))})]})]})},U=i(a)`
    width: 100%;
`,W=i(a)`
    width: 300px;
    padding: 10px;
`,G=i(a)`
    flex: 1 0 0;
`,le=i(x)`
    white-space: nowrap;
`,ue=({courseDetail:e})=>{let{t}=o();return C(w,{children:[S(U,{direction:`column`,gap:8,children:[[t(`common.class`),e?.department.name+`, `+e?.type],[t(`common.description`),e?.summary]].map(([e,t],n)=>C(a,{direction:`row`,gap:6,children:[S(le,{type:`NormalBold`,color:`Text.default`,children:e}),S(x,{type:`Normal`,color:`Text.default`,children:t})]},n))}),S(W,{direction:`row`,gap:0,justify:`space-around`,align:`center`,children:[[e?.classDuration,t(`common.numClasses`)],[e?.expDuration,t(`common.numLabs`)],e?.creditAU?[e?.creditAU,`AU`]:[e?.credit,t(`common.credit`)]].map(([e,t],n)=>C(G,{direction:`column`,gap:0,align:`center`,children:[S(x,{type:`Bigger`,color:`Text.default`,children:e}),S(x,{type:`Smaller`,color:`Text.default`,children:t})]},n))})]})},K=i.div`
    width: 58px;
    height: 28px;
    display: inline-flex;
    padding: 8px;
    justify-content: center;
    align-items: center;
    border-radius: 16px;
    font-size: 14px;
    line-height: 17.5px;
    font-weight: 400;
`,de=i(K)`
    color: ${({theme:e})=>e.colors.Text.light};
    background: ${({theme:e})=>e.colors.Background.Button.default};
    cursor: pointer;

    &:hover {
        background: ${({theme:e})=>e.colors.Background.Button.dark};
    }
`,et=i(K)`
    color: ${({theme:e})=>e.colors.Highlight.default};
    background: ${({theme:e})=>e.colors.Background.Button.highlight};
    cursor: pointer;

    &:hover {
        background: ${({theme:e})=>e.colors.Background.Button.highlightDark};
    }
`,tt=i.div`
    display: inline-flex;
    flex-direction: row;
    gap: 6px;
    width: 100%;
    height: 100%;
    justify-content: center;
    align-items: center;
`,nt=({selected:e=!1,chipText:t=``,...n})=>{let r=()=>S(tt,{children:t});return S(e?et:de,{...n,children:S(r,{})})},rt=i(x)`
    width: 100%;
    flex-grow: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 12px 0;
    text-align: center;
    word-break: keep-all;
`,it=20,at=[`all`,`english`],ot=({selectedCourseId:e,selectedProfessorId:t,writableReviewProps:n})=>{let{t:r}=o(),[i,s]=z.useState(`all`),[c,l]=z.useState(!1),{query:f,setParams:h,data:g}=u(`GET`,`/reviews`,{infinites:[`reviews`],limit:it,enabled:c}),{ref:_,inView:y}=d();z.useEffect(()=>{h({mode:v.DEFAULT,courseId:e||void 0,professorId:t||void 0})},[]),z.useEffect(()=>{h(n=>{let r=n??{};return t===null&&delete r.professorId,{...r,...e===null?{}:{courseId:e},...t===null?{}:{professorId:t}}}),l(e!==null)},[t,e]),z.useEffect(()=>{y&&f.hasNextPage&&!f.isFetchingNextPage&&!f.isError&&f.fetchNextPage()},[y,f.data]);let T=i===`english`?g?.reviews.filter(e=>/^[A-Za-z0-9\s\p{P}\p{S}]+$/u.test(e.content)):g?.reviews;return C(w,{children:[S(x,{type:`NormalBold`,color:`Text.default`,children:r(`dictionary.review`)}),C(a,{direction:`column`,gap:6,children:[S(x,{type:`NormalBold`,color:`Text.default`,children:r(`dictionary.reviewLanguage`)}),S(a,{direction:`row`,gap:6,children:at.map(e=>S(nt,{selected:i==e,chipText:r(`dictionary.reviewLanguageOptions.${e}`),onClick:()=>s(e)},e))})]}),f.isLoading?S(p,{}):C(w,{children:[S(a,{direction:`row`,gap:0,justify:`center`,align:`center`,style:{width:`100%`},children:S(F,{averageGrade:g?.averageGrade,averageLoad:g?.averageLoad,averageSpeech:g?.averageSpeech,reviewCount:g?.reviews.length,labels:{grade:r(`common.grade`),load:r(`common.load`),speech:r(`common.speech`)}})}),n.map((e,t)=>b(m,{...e,key:t})),f.isSuccess&&!f.hasNextPage&&T?.length===0&&S(rt,{type:`Bigger`,color:`Text.placeholder`,role:`status`,children:r(g?.reviews.length?`common.review.emptyEnglish`:`common.review.empty`)}),T?.map(e=>S(M,{review:e,linkToDictionary:!1},e.id)),f.hasNextPage&&S(p,{ref:_})]})]})},st=i(a)`
    width: 100%;
    height: 100%;
    overflow-y: auto;

    scrollbar-width: none;
    &::-webkit-scrollbar {
        display: none;
    }
`,q=i(a)`
    width: 100%;
`,ct=i(a)`
    width: 100%;
    position: sticky;
    top: 0;
    background-color: ${({theme:e})=>e.colors.Background.Section.default};
    z-index: 10;
    padding-bottom: 10px;
    text-align: center;
`,lt=i.div`
    width: 44px;
    height: 44px;
`,ut=i.button`
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: ${({theme:e})=>e.colors.Text.default};
    cursor: pointer;

    &:hover {
        background-color: ${({theme:e})=>e.colors.Background.Button.default};
    }

    &:focus-visible {
        outline: 2px solid ${({theme:e})=>e.colors.Highlight.default};
        outline-offset: 2px;
    }
`,J=i.div`
    width: 100%;
    min-height: 1px;
    background-color: ${({theme:e})=>e.colors.Line.divider};
`,Y=({selectedCourseId:e,isMobileModal:t=!1,onMobileModalClose:n})=>{let{t:i}=o(),[s,c]=r(),{query:u}=y(`GET`,`/courses/${e}`,{enabled:e!==null}),[d,m]=z.useState(null),[g,_]=z.useState([]);return z.useEffect(()=>{if(u.data){let e=[];u.data.history.forEach(t=>{if(t.myLectureId!==null){let n=t.classes.find(e=>e.lectureId===t.myLectureId)?.professors||[];e.push({name:u.data.name,lectureId:t.myLectureId,professors:n,year:t.year,semester:t.semester})}}),_(e)}},[u.data]),z.useEffect(()=>{m(null);let e=s.get(`professorId`);if(e){let t=parseInt(e,10);isNaN(t)?m(null):(m(t),c({}))}},[e]),S(st,{direction:`column`,gap:12,align:`center`,justify:e?`start`:`center`,children:e?u.isLoading?S(p,{}):C(w,{children:[C(ct,{direction:`column`,gap:2,align:`center`,justify:`center`,children:[C(a,{direction:`row`,align:`center`,gap:8,justify:t?`space-between`:`center`,style:{width:`100%`},children:[t&&S(lt,{}),S(x,{type:`Bigger`,color:`Text.default`,children:u.data?.name}),t&&S(ut,{type:`button`,"aria-label":i(`common.search.close`),title:i(`common.search.close`),onClick:n,children:S(h,{size:20,children:S(l,{})})})]}),S(x,{type:`Big`,color:`Text.default`,children:u.data?.code})]}),S(q,{direction:`column`,gap:10,align:`center`,children:S(ue,{courseDetail:u.data})}),S(J,{}),S(q,{direction:`column`,gap:0,children:S(H,{courseDetail:u.data,selectedProfessorId:d,setSelectedProfessorId:m})}),S(J,{}),S(q,{direction:`column`,gap:10,flex:`1 1 auto`,children:S(ot,{selectedCourseId:e,selectedProfessorId:d,writableReviewProps:g})})]}):S(f,{})})},dt=i.div`
    width: 100%;
    border-radius: 7px;
    padding: 8px 10px;
    border: 1px ${({theme:e})=>e.colors.Background.Block.dark} solid;
    cursor: pointer;
    &:hover {
        background-color: ${({theme:e,selected:t})=>t?e.colors.Background.Block.darker:e.colors.Background.Block.dark};
    }
    background-color: ${({selected:e,theme:t})=>e?t.colors.Background.Block.darker:t.colors.Background.Block.default};
`,en=i.div`
    width: 100%;
    height: 1px;
    background-color: ${({theme:e})=>e.colors.Line.default};
    margin: 6px 0;
`,X=i(x)`
    white-space: nowrap;
`,tn=z.memo(({course:e,isSelected:t,selectCourseId:n})=>{let{t:r}=o(),i=T(),s=z.useCallback(()=>{t?n(null):(n(e.id),k(`Select Course`,{courseId:e.id,courseCode:e.code,courseName:e.name,department:e.department.name}))},[t,e.id,n]);return C(dt,{onClick:s,selected:t,children:[C(a,{direction:`row`,gap:0,justify:`space-between`,align:`center`,children:[C(a,{direction:`row`,gap:6,align:`center`,children:[S(h,{size:12,color:e.open?i.colors.Highlight.default:i.colors.Text.disable,children:S(P,{})}),S(x,{type:`NormalBold`,color:`Text.default`,children:e.name}),S(x,{type:`Normal`,color:`Text.placeholder`,children:e.code})]}),e.completed&&S(x,{type:`Normal`,color:`Text.lighter`,children:r(`common.completedCourse`)})]}),S(en,{}),C(a,{direction:`column`,gap:4,children:[C(a,{direction:`row`,gap:6,children:[S(X,{type:`NormalBold`,color:`Text.default`,children:r(`common.class`)}),C(x,{type:`Normal`,color:`Text.default`,children:[e.department.name,`, `,e.type]})]}),C(a,{direction:`row`,gap:6,children:[S(X,{type:`NormalBold`,color:`Text.default`,children:r(`common.professor`)}),S(x,{type:`Normal`,color:`Text.default`,children:e.professors.map(e=>e.name).join(`, `)})]}),C(a,{direction:`row`,gap:6,children:[S(X,{type:`NormalBold`,color:`Text.default`,children:r(`common.description`)}),S(x,{type:`Normal`,color:`Text.default`,children:e.summary})]})]})]})}),nn=i(a)`
    width: 100%;
    height: 100%;
    overflow: hidden;
`,rn=i.div`
    border-radius: 6px;
    border: 1px solid ${({theme:e})=>e.colors.Line.divider};
    max-height: 100%;
`,an=i(x)`
    width: 100%;
    flex-grow: 1;
    display: flex;
    align-items: center;
    justify-content: center;
`,on=i(x)`
    display: flex;
    flex-direction: ${({direction:e})=>e};
    gap: 1px;
    font-size: ${({theme:e})=>e.fonts.Normal.fontSize}px;
    flex-wrap: wrap;
    white-space: nowrap;
`,Z=i(a)`
    white-space: nowrap;
`,sn=i(a)`
    flex-grow: 1;
    height: 36px;
`,cn=i(a)`
    flex-grow: 1;
    overflow-y: auto;

    scrollbar-width: none;
    &::-webkit-scrollbar {
        display: none;
    }
`,Q=20;function ln({selectedCourseId:e,setSelectedCourseId:t}){let{t:n}=o(),i=T(),s=N(`mobile`),c=z.useRef(null),[l]=r(),[f,m]=z.useState(0),[v,y]=z.useState(!1),[b,E]=z.useState({courses:[],totalCount:0}),{query:D,setParams:O,data:A}=u(`GET`,`/courses`,{infinites:[`courses`],limit:Q,enabled:v}),{inView:j,ref:M}=d({threshold:0});z.useEffect(()=>{j&&D.hasNextPage&&!D.isFetchingNextPage&&D.fetchNextPage()},[j]),z.useEffect(()=>{let e=l.get(`term`)?parseInt(l.get(`term`)):void 0,t={keyword:l.get(`keyword`)||``,type:l.getAll(`type`),departmentCode:l.getAll(`departmentCode`),level:l.getAll(`level`).map(e=>parseInt(e))};e!==void 0&&(t.term=e),L(t)||F(t)},[]),z.useEffect(()=>{A!==void 0&&E(A)},[A]),z.useEffect(()=>{(f!=0||v!=0)&&(E({courses:[],totalCount:0}),O(e=>({...e,order:_[f]??g.CODE,offset:0})),y(!0),c.current?.scrollTo(0,0))},[f]);let F=e=>{if(L(e)){alert(n(`common.search.empty`));return}let t={...e,order:_[f]??g.CODE,offset:0,limit:Q};O(t),y(!0),c.current?.scrollTo(0,0),k(`Search Courses`,{keyword:e.keyword??``,department:e.departmentCode??``,type:e.type??``,level:e.level??``,term:e.term??``})};return C(nn,{direction:`column`,justify:`stretch`,align:`stretch`,gap:8,children:[S(rn,{children:S(te,{options:[`type`,`department`,`level`,`term`],onSearch:F})}),b.courses.length===0?D.isLoading?S(p,{}):S(an,{type:`Bigger`,color:`Text.placeholder`,children:n(`dictionary.noResults`)}):C(w,{children:[C(a,{direction:`row`,gap:0,justify:`space-between`,align:`center`,children:[C(on,{color:`Text.default`,direction:s?`column`:`row`,children:[S(a,{direction:`row`,gap:4,align:`center`,children:S(I,{i18nKey:`dictionary.courseCountInfo1`,count:A?.totalCount,components:{bold:S(x,{type:`NormalBold`,children:void 0}),space:S(w,{children:`\xA0`})}})}),S(a,{direction:`row`,gap:1,align:`center`,children:S(I,{i18nKey:`dictionary.courseCountInfo2`,count:A?.totalCount,components:{icon:S(h,{size:12,color:i.colors.Highlight.default,children:S(P,{})}),space:S(w,{children:`\xA0`})}})})]}),C(Z,{direction:`row`,gap:8,align:`center`,children:[S(x,{type:`NormalBold`,color:`Text.default`,children:n(`dictionary.sort`)}),S(sn,{direction:`row`,gap:0,children:S(ee,{options:[n(`dictionary.sortOptions.code`),n(`dictionary.sortOptions.popularity`),n(`dictionary.sortOptions.studentCount`)],setSelectedOption:m,selectedOption:f})})]})]}),C(cn,{direction:`column`,gap:12,ref:c,children:[b.courses.map(n=>S(tn,{course:n,isSelected:e==n.id,selectCourseId:t},n.id)),D.hasNextPage&&S(p,{ref:M})]})]})]})}var un=i(a)`
    flex: 1 0 0;
    min-height: 0;
    padding: 0 20px 12px 20px;

    ${R.tablet} {
        padding: 0 40px 12px 40px;
    }

    ${R.mobile} {
        padding: 0 8px 12px 8px;
    }
`,$=i(c)`
    height: 100%;
    overflow: hidden;
    padding: 16px;

    ${R.mobile} {
        padding: 16px 12px;
    }
`,dn=i($)`
    max-width: 508px;
    flex: 1 1 0;

    ${R.tablet} {
        max-width: none;
    }
`,er=i($)`
    flex: 1 1 0;
    max-width: 976px;

    ${R.tablet} {
        display: none;
    }
`,tr=n(function(){let e=N(`tablet`),{t}=o(),[n,i]=r(),[a,c]=z.useState(!1),[l,u]=z.useState(null);z.useEffect(()=>{k(`Page View`,{page:`Dictionary`})},[]),z.useEffect(()=>{let e=n.get(`courseId`);if(e){let t=parseInt(e,10);isNaN(t)?u(null):(u(t),i(e=>(e.delete(`courseId`),e)))}},[]),z.useEffect(()=>{e?l!==null&&c(!0):c(!1)},[e]),z.useEffect(()=>{e&&l!==null&&c(!0)},[l]);let d=z.useCallback(()=>{c(!1),u(null)},[]);return C(un,{direction:`row`,align:`stretch`,justify:`center`,gap:12,children:[S(dn,{direction:`column`,align:`stretch`,gap:0,borderRadius:12,children:S(ln,{selectedCourseId:l,setSelectedCourseId:u})}),S(er,{direction:`column`,align:`stretch`,gap:0,borderRadius:12,children:S(Y,{selectedCourseId:l})}),e&&S(s,{ariaLabel:t(`header.dictionary`),isOpen:a,onClose:d,header:!1,fullScreen:!0,children:S(Y,{selectedCourseId:l,isMobileModal:!0,onMobileModalClose:d})})]})});export{tr as default};
//# sourceMappingURL=dictionary-xPr495_Z.js.map