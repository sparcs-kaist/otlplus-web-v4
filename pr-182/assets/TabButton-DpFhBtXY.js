(function(){try{var e=typeof window<`u`?window:typeof global<`u`?global:typeof globalThis<`u`?globalThis:typeof self<`u`?self:{};e.SENTRY_RELEASE={id:`33e2e88f39aa570570732ab64cbb321695b7f5a6`};var t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`b836748f-b904-404e-a7b7-ac476167d6a3`,e._sentryDebugIdIdentifier=`sentry-dbid-b836748f-b904-404e-a7b7-ac476167d6a3`)}catch{}})();import{n as e,s as t,t as n}from"./jsx-runtime-CKHiCMdP.js";import{O as r,n as i}from"./chunk-62JRHF6Z-BQcdSbIj.js";import{l as a,n as o,r as s,t as c}from"./emotion-react-jsx-runtime.browser.esm-BL7pWMu_.js";import{n as l,t as u}from"./FlexWrapper-ztK-XALD.js";import{A as d,D as f,O as ee,S as p,f as te,i as ne,y as m,z as re}from"./axios-go00-wkr.js";import{h as ie,l as h,t as g}from"./useAPI-BKGIxaia.js";import{n as _,r as v,t as ae}from"./Credits-B6PnC3N5.js";import{r as y,t as b}from"./Icon-Dq_QRhsN.js";import{n as x}from"./TextInput-wHsnCocc.js";import{t as S}from"./useTranslation-ZWg09jB4.js";import{t as C}from"./IconButton-CrQ0vsT7.js";import{t as w}from"./Close-CPJJzaKp.js";import{t as T}from"./Typography-BZ2zHdFr.js";import{t as E}from"./Button-DiooCf1U.js";import{t as D}from"./StyledDivider-D16Bvmyl.js";import{t as O}from"./LoadingCircle-Ce-c1-DV.js";import{i as oe,t as k}from"./ReviewBlock-DI8YUZ5p.js";import{t as se}from"./Add-hfTvav55.js";import{n as ce,t as le}from"./ReviewScoreSummary-_YXoCe99.js";import{n as ue}from"./CustomTimeTableGrid-Doxrsu1y.js";var A=t(n(),1),j=y((0,A.jsx)(`path`,{d:`M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z`}),`Star`),M=y((0,A.jsx)(`path`,{d:`m22 9.24-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28z`}),`StarBorder`),N=t(e(),1),P=l(u)`
    color: ${({theme:e})=>e.colors.Text.default};
    width: 100%;
    height: 100%;
    min-height: 0;
    overflow-y: auto;
    overflow-wrap: anywhere;
`,F=l(T)`
    flex-shrink: 0;
    min-width: 3em;
    white-space: nowrap;
`;function I({block:e,timetableName:t,onClose:n}){let{t:r}=S(),i=a();return s(P,{direction:`column`,gap:12,align:`stretch`,role:`region`,"aria-label":r(`friends.customBlockDetail`),children:[s(u,{direction:`row`,gap:8,justify:n?`space-between`:`center`,align:`center`,style:{textAlign:`center`},children:[n&&o(`div`,{style:{flex:`0 0 36px`}}),o(T,{type:`Bigger`,color:`Text.default`,children:e.block_name}),n&&o(C,{"aria-label":r(`common.search.close`),onClick:n,children:o(b,{size:20,color:i.colors.Text.default,children:o(w,{})})})]}),s(u,{direction:`row`,gap:10,align:`flex-start`,children:[o(F,{type:`NormalBold`,color:`Text.light`,children:r(`timetable.customBlock.timetable`)}),o(T,{type:`NormalMedium`,color:`Highlight.default`,children:t})]}),s(u,{direction:`row`,gap:10,align:`flex-start`,children:[o(F,{type:`NormalBold`,color:`Text.light`,children:r(`timetable.customBlock.time`)}),o(u,{direction:`column`,gap:8,align:`stretch`,flex:`1`,style:{minWidth:0},children:e.times.map((e,t)=>o(x,{timeFilter:e,setTimeFilter:void 0},t))})]}),s(u,{direction:`row`,gap:10,align:`flex-start`,children:[o(F,{type:`NormalBold`,color:`Text.light`,children:r(`timetable.customBlock.place`)}),o(T,{type:`Normal`,color:`Text.default`,children:e.place||`—`})]})]})}var L=l(u)`
    width: 100%;
    min-height: 135px;
    flex-shrink: 0;
`,R=l(u)`
    flex-wrap: wrap;
`,z=l(T)`
    min-height: 28px;
    padding: 5px 16px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    text-align: left;
`,B=l.button`
    min-height: 28px;
    padding: 5px 16px;
    border: 0;
    border-radius: 16px;
    max-width: 100%;
    overflow-wrap: anywhere;
    background: ${({theme:e})=>e.colors.Background.Block.default};
    font: inherit;
    text-align: left;
    text-decoration: none;
    cursor: pointer;

    &:focus-visible {
        outline: 2px solid ${({theme:e})=>e.colors.Highlight.default};
        outline-offset: 2px;
    }
`;function V(){let{t:e}=S();return o(L,{direction:`column`,gap:24,align:`stretch`,"aria-busy":`true`,children:o(T,{type:`Small`,color:`Text.placeholder`,role:`status`,children:e(`friends.loadingOverlaps`)})})}function H({title:e,friends:t}){let{t:n}=S(),i=r();return s(u,{direction:`column`,gap:10,align:`stretch`,children:[o(T,{type:`NormalBold`,color:`Text.default`,children:e}),t.length?o(R,{direction:`row`,gap:6,children:t.map(e=>{let t=new URLSearchParams({friendId:String(e.id),year:String(e.timetable.year),semester:String(e.timetable.semester)});return o(B,{type:`button`,title:e.description,"aria-description":e.description,onClick:()=>i(`/friends?${t}`),children:o(T,{type:`Normal`,color:`Text.light`,children:e.name})},e.id)})}):o(z,{type:`Normal`,color:`Text.disable`,children:n(`friends.nobody`)})]})}function de({lectureId:e}){let{t}=S(),{query:n}=g(`GET`,`/friends/lectures/${e}/overlaps`,{});return n.isPending?o(V,{}):o(L,{direction:`column`,gap:24,align:`stretch`,children:n.isError?o(T,{type:`Small`,color:`Highlight.default`,role:`alert`,children:t(`friends.loadError`)}):s(c,{children:[o(H,{title:t(`friends.currentLectureFriends`),friends:(n.data?.sameLecture??[]).map(e=>({...e,description:t(`friends.sameLecture`)}))}),o(H,{title:t(`friends.pastLectureFriends`),friends:(n.data?.sameCourseOtherSemester??[]).map(e=>({...e,description:t(`friends.sameCourseOtherSemester`)}))})]})})}function U({status:e,currentTimetableId:t,hasOverlap:n}){return e!==`idle`&&t===null||n}var W=`https://erp.kaist.ac.kr/com/lgin/SsoCtr/initExtPageWork.do`;function fe(e,t,n){return`${W}?link=estblSubjt&params=${btoa(JSON.stringify({syy:String(t),smtDivCd:String(n),subjtCd:e,syllabusOpenYn:`0`}))}`}function G(e){return e.map(e=>e.name).join(`, `)}function K(e,t){return t===0?`0.00:1`:e==null?`-`:`${(e/t).toFixed(2)}:1`}function q(e){return e.slice().sort((e,t)=>{let n=e.day,r=t.day;return n===r?e.begin-t.begin:n-r}).map(e=>e.str).join(` / `)}function J(e){let t={};return e.forEach(e=>{let n=e.buildingCode,r=e.roomName;n in t?t[n]&&!t[n].includes(r)&&(t[n]=t[n].concat(`, ${r}`)):t[n]=r}),Object.entries(t).map(([e,t])=>`(${e}) ${t}`).join(` / `)}var Y=l(u)`
    width: 100%;
`,X=l(u)`
    width: 100%;
    max-width: 300px;
    padding: 10px;
`,Z=l(u)`
    flex: 1 0 0;
`,Q=l(T)`
    white-space: nowrap;
`,pe=({selectedLecture:e,metrics:t=`enrollment`})=>{let{t:n}=S();if(!e)return null;let r=K(e.numPeople,e.limitPeople);return s(c,{children:[s(Y,{direction:`column`,gap:8,children:[s(u,{direction:`row`,gap:6,children:[o(Q,{type:`NormalBold`,color:`Text.default`,children:n(`common.search.type`)}),o(T,{type:`Normal`,color:`Text.default`,children:e?.type})]}),s(u,{direction:`row`,gap:6,children:[o(Q,{type:`NormalBold`,color:`Text.default`,children:n(`common.search.department`)}),o(T,{type:`Normal`,color:`Text.default`,children:e?.department.name})]}),s(u,{direction:`row`,gap:6,children:[o(Q,{type:`NormalBold`,color:`Text.default`,children:n(`common.professor`)}),o(T,{type:`Normal`,color:`Text.default`,children:G(e?.professors||[])})]}),s(u,{direction:`row`,gap:6,children:[o(Q,{type:`NormalBold`,color:`Text.default`,children:n(`common.room`)}),o(T,{type:`Normal`,color:`Text.default`,children:J(e?.classes||[])})]}),s(u,{direction:`row`,gap:6,children:[o(Q,{type:`NormalBold`,color:`Text.default`,children:n(`common.limit`)}),o(T,{type:`Normal`,color:`Text.default`,children:e?.limitPeople})]}),s(u,{direction:`row`,gap:6,children:[o(Q,{type:`NormalBold`,color:`Text.default`,children:n(`common.exam`)}),o(T,{type:`Normal`,color:`Text.default`,children:q(e?.examTimes||[])})]})]}),o(X,{direction:`row`,gap:0,justify:`space-around`,align:`center`,children:(t===`course`?[[e.classDuration,n(`common.numClasses`)],[e.expDuration,n(`common.numLabs`)],e.creditAU?[e.creditAU,`AU`]:[e.credit,n(`common.credit`)]]:[[e.isEnglish?`Eng`:`한`,n(`common.language`)],[e.credit,n(`common.credit`)],[r,n(`timetable.competitionRate`)]]).map(([e,t],n)=>s(Z,{direction:`column`,gap:0,align:`center`,children:[o(T,{type:`Bigger`,color:`Text.default`,children:e}),o(T,{type:`Smaller`,color:`Text.default`,children:t})]},n))})]})},$=l(T)`
    width: 100%;
    flex-grow: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 12px 0;
    text-align: center;
    word-break: keep-all;
`,me=({selectedCourseId:e,selectedProfessorId:t})=>{let{t:n}=S(),[r,i]=(0,N.useState)(!1),{query:a,setParams:l,data:u}=_(`GET`,`/reviews`,{infinites:[`reviews`],limit:20}),{ref:d,inView:f}=v({threshold:0});return(0,N.useEffect)(()=>{i(!1);let n=setTimeout(()=>{l({mode:ie.DEFAULT,courseId:e??void 0,professorId:t??void 0}),i(!0)},1e3);return()=>clearTimeout(n)},[e,t]),(0,N.useEffect)(()=>{f&&a.hasNextPage&&!a.isFetchingNextPage&&a.fetchNextPage()},[f,a]),!u||!r?o(O,{}):s(c,{children:[a.isSuccess&&u.reviews.length===0&&o($,{type:`Bigger`,color:`Text.placeholder`,role:`status`,children:n(`common.review.empty`)}),u.reviews.map(e=>o(k,{review:e,linkToDictionary:!0},e.id)),a.hasNextPage&&o(O,{ref:d})]})},he=l(u)`
    width: 100%;
    height: 100%;
    overflow-x: hidden;
    overflow-y: auto;

    scrollbar-width: none;
    &::-webkit-scrollbar {
        display: none;
    }
`,ge=l(u)`
    width: 100%;
`,_e=l(u)`
    width: 100%;
    position: sticky;
    top: 0;
    background-color: ${({theme:e})=>e.colors.Background.Section.default};
    z-index: 10;
    padding-bottom: 10px;
    text-align: center;
`,ve=l(u)`
    position: sticky;
    bottom: 0;
    width: 100%;
    padding: 12px 0;
    background-color: ${({theme:e})=>e.colors.Background.Section.default};
    margin-top: auto;
    z-index: 20;
`,ye=l(i)`
    text-decoration: none;
`,be=l.a`
    text-decoration: none;
`,xe=l(u)`
    width: 100%;
    text-align: center;
`,Se=l(u)`
    padding: 12px 16px;
    background-color: ${({theme:e})=>e.colors.Background.Block.default};
    border-radius: 12px;
    box-shadow: ${({theme:e})=>e.elevation.low};
`,Ce=({addLectures:e,removeLectures:t,onMobileModalClose:n,currentTimetableId:r,timetableItems:i=[],readOnlySelection:l})=>{let ie=re(),_=a(),{t:v}=S(),{user:y,status:x}=ne(),O=p(e=>e.selectedItems),k=l?[]:O,A=p(e=>e.hoveredItems),j=p(e=>e.currentTimetableName),M=p(e=>e.year),P=l?.year??M,F=p(e=>e.semesterEnum),L=l?.semester??F,R=k.length===1?k[0]:void 0,z=A.length===1?A[0]:void 0,B=l?l.lecture:R?.kind===d.LECTURE?R.data:k.length===0&&z?.kind===d.LECTURE?z.data:null,H=!l&&k.length===0&&z?.kind===d.CUSTOM?z.data:null,W=k.length>1||R!==void 0&&R.kind!==d.LECTURE,G=ue(_.colors.Tile.TimeTable.default),[K,q]=(0,N.useState)([]),{query:J,setParams:Y}=g(`GET`,`/users/${y?.id}/wishlist`,{enabled:!l&&x===`success`&&P!==-1});(0,N.useEffect)(()=>{l||P===-1||Y({year:P,semester:L})},[P,L,r]),(0,N.useEffect)(()=>{J.data&&q(J.data.courses.flatMap(e=>e.lectures).map(e=>e.id))},[J.data]);let{requestFunction:X}=g(`PATCH`,`/users/${y?.id}/wishlist`,{onSuccess:()=>{y&&ie.invalidateQueries({queryKey:[te.userWishlist(y.id)]})}}),Z=(0,N.useRef)(null),Q=t=>{let n=i.some(e=>ee(e,{kind:d.LECTURE,data:t}));if(U({status:x,currentTimetableId:r??null,hasOverlap:n})){n&&alert(v(`timetable.addLectureConflict`));return}e?.([t]),m(`Add Lecture to Timetable`,{lectureId:t.id,lectureCode:t.code,courseName:t.name,timetableId:r,source:`LectureDetail`})},$=(e,t)=>{if(x===`idle`)return;let n=e?h.DELETE:h.ADD;m(`Update Wishlist`,{action:n,lectureId:t,source:`LectureDetail`}),X({lectureId:t,mode:n})};return o(he,{direction:`column`,gap:12,align:`center`,justify:!B&&!H&&!k.length?`center`:`start`,children:W?s(xe,{direction:`column`,gap:16,align:`stretch`,justify:`flex-start`,children:[s(u,{direction:`row`,gap:8,align:`center`,justify:n?`space-between`:`center`,children:[n&&o(`div`,{style:{width:20}}),s(T,{type:`Bigger`,color:`Text.default`,children:[k.length,v(`timetable.numSelected`)]}),n&&o(C,{"aria-label":`Close selected items`,onClick:n,children:o(b,{size:20,color:_.colors.Text.default,children:o(w,{})})})]}),k.map(e=>{let{title:t,description:n,colorIndex:r}=e.kind===d.LECTURE?{title:`${e.data.name} ${e.data.subtitle}`,colorIndex:e.data.courseId,description:s(c,{children:[e.data.professors[0]?.name,` `,e.data.professors.length>1?`${v(`common.professors.over`)} ${e.data.professors.length-1}${v(`common.professors.people`)} `:` `,`| `,e.data.department.name,` |`,` `,e.data.credit,v(`common.credit`)]})}:{title:e.data.block_name,colorIndex:e.data.id,description:e.data.place};return s(Se,{"data-timetable-item-key":f(e),direction:`row`,gap:12,align:`center`,children:[o(b,{size:14,color:G.at(r%G.length),children:o(ce,{})}),s(u,{direction:`column`,gap:4,flex:`1 1 auto`,children:[o(T,{type:`BigBold`,color:`Text.default`,children:t}),o(T,{type:`Small`,color:`Text.dark`,children:n})]})]},f(e))})]}):B?s(c,{children:[s(_e,{direction:`column`,gap:2,align:`center`,justify:`center`,children:[s(u,{direction:`row`,align:`center`,gap:8,justify:n?`space-between`:`center`,style:{width:`100%`},children:[n&&o(`div`,{style:{flex:`0 0 36px`}}),o(T,{type:`Bigger`,color:`Text.default`,children:B.name+B.subtitle}),n&&o(C,{"aria-label":v(`common.search.close`),onClick:n,children:o(b,{size:20,color:_.colors.Text.default,children:o(w,{})})})]}),o(T,{type:`Big`,color:`Text.default`,children:B.code+` `+(B.classNo===``?``:`(${B.classNo})`)})]}),s(u,{direction:`row`,gap:8,justify:`flex-end`,style:{width:`100%`},children:[o(ye,{to:`/dictionary?courseId=${B.courseId}`,children:o(T,{type:`Normal`,color:`Highlight.default`,style:{cursor:`pointer`},children:v(`header.dictionary`)})}),o(be,{href:fe(B.code,P,L),rel:`noopener noreferrer`,target:`_blank`,children:o(T,{type:`Normal`,color:`Highlight.default`,style:{cursor:`pointer`},children:v(`header.syllabus`)})})]}),s(ge,{direction:`column`,gap:10,align:`center`,children:[o(pe,{selectedLecture:B,metrics:l?`course`:`enrollment`}),o(le,{averageGrade:B.averageGrade/3,averageLoad:B.averageLoad/3,averageSpeech:B.averageSpeech/3,reviewCount:void 0,labels:{grade:v(`common.grade`),load:v(`common.load`),speech:v(`common.speech`)},fluid:!0})]}),o(D,{}),(x!==`idle`||l)&&s(c,{children:[x===`loading`&&!l?o(V,{}):o(de,{lectureId:B.id}),o(D,{})]}),o(ge,{ref:Z,direction:`column`,gap:10,flex:`1 1 auto`,children:o(me,{selectedCourseId:B.courseId,selectedProfessorId:B.professors[0]?.id??-1},B.id)}),n&&!l&&s(ve,{direction:`row`,gap:12,justify:`flex-end`,children:[x===`success`&&s(E,{onClick:()=>{$(K.includes(B.id),B.id),n()},children:[o(b,{size:15,children:o(oe,{})}),o(T,{type:`NormalBold`,children:K.includes(B.id)?v(`timetable.removeFromWishlist`):v(`timetable.addToWishlist`)})]}),(r!=null||x===`idle`)&&(i.some(e=>e.kind===d.LECTURE&&e.data.id===B.id)?s(E,{type:`selected`,onClick:()=>{t&&t(B.id),n()},children:[o(b,{size:15,children:o(w,{})}),o(T,{type:`NormalBold`,children:v(`timetable.removeFromTimetable`)})]}):s(E,{type:`selected`,onClick:()=>{Q(B),n()},children:[o(b,{size:15,children:o(se,{})}),o(T,{type:`NormalBold`,children:v(`timetable.addToTimetable`)})]}))]})]}):H?o(I,{block:H,timetableName:j}):l?o(T,{type:`Normal`,color:`Text.placeholder`,children:v(`friends.selectLecture`)}):o(ae,{})})},we=l.div`
    display: inline-flex;
    padding: 5px 12px;
    justify-content: center;
    align-items: center;
    border-top-right-radius: 12px;
    border-top-left-radius: 12px;
    font-size: 14px;
    line-height: 17.5px;
    font-weight: 400;
`,Te={default:l(we)`
    color: ${({theme:e})=>e.colors.Text.lighter};
    background-color: ${({theme:e})=>e.colors.Background.Tab.dark};
    cursor: pointer;

    &:hover {
        background-color: ${({theme:e})=>e.colors.Background.Tab.darker};
    }
`,selected:l(we)`
    color: ${({theme:e})=>e.colors.Highlight.default};
    background-color: ${({theme:e})=>e.colors.Background.Section.default};
    cursor: pointer;
`},Ee=l.div`
    width: 100%;
    height: 100%;
    justify-content: center;
    align-items: center;
    gap: 6px;
    display: inline-flex;
    white-space: nowrap;
`,De=({type:e=`default`,children:t=void 0,buttonRef:n,...r})=>{let i=Te[e];return o(i,{ref:n,...r,onClick:r.onClick,children:o(Ee,{children:t})})};export{I as a,U as i,Ce as n,M as o,G as r,j as s,De as t};
//# sourceMappingURL=TabButton-DpFhBtXY.js.map