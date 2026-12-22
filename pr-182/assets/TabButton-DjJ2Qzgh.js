(function(){try{var e=typeof window<`u`?window:typeof global<`u`?global:typeof globalThis<`u`?globalThis:typeof self<`u`?self:{};e.SENTRY_RELEASE={id:`967713fa2d3d38f6c7829c37bdf8647ae8af954c`};var t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`259ad4a8-cc9f-48a7-8881-688032982f4a`,e._sentryDebugIdIdentifier=`sentry-dbid-259ad4a8-cc9f-48a7-8881-688032982f4a`)}catch{}})();import{n as e,s as t,t as n}from"./jsx-runtime-yfxVC_rQ.js";import{O as r,n as i}from"./chunk-62JRHF6Z-06iDeZsn.js";import{l as a,n as o,r as s,t as c}from"./emotion-react-jsx-runtime.browser.esm-COeR4vGC.js";import{n as l,t as u}from"./FlexWrapper-kZFMMx4M.js";import{A as d,D as f,O as ee,S as p,f as te,i as ne,y as m,z as re}from"./axios-DByY9_oh.js";import{h,l as g,t as _}from"./useAPI-C2ZC8Hbn.js";import{n as v,r as y,t as ie}from"./Credits-CLu5u4Sf.js";import{r as b,t as x}from"./Icon-CTG_hVaH.js";import{n as S}from"./TextInput-ulbvwmHI.js";import{t as C}from"./useTranslation-C-RL9497.js";import{t as w}from"./IconButton-CKPf_pPp.js";import{t as T}from"./Close-CC0Ryty1.js";import{t as E}from"./Typography-C4m6yUnL.js";import{t as D}from"./Button-BJaq4eFR.js";import{t as O}from"./StyledDivider-lmfIu120.js";import{t as ae}from"./useIsDevice-C_2qffrW.js";import{t as k}from"./LoadingCircle-CtzFpHdb.js";import{i as oe,t as A}from"./ReviewBlock-kvQiaQ7_.js";import{t as se}from"./Add-EtH_LCMV.js";import{n as ce,t as le}from"./ReviewScoreSummary-C4QOBcap.js";import{n as ue}from"./CustomTimeTableGrid-CHdd_uRH.js";var j=t(n(),1),M=b((0,j.jsx)(`path`,{d:`M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z`}),`Star`),N=b((0,j.jsx)(`path`,{d:`m22 9.24-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28z`}),`StarBorder`),P=t(e(),1),F=l(u)`
    color: ${({theme:e})=>e.colors.Text.default};
    width: 100%;
    height: 100%;
    min-height: 0;
    overflow-y: auto;
    overflow-wrap: anywhere;
`,I=l(E)`
    flex-shrink: 0;
    min-width: 3em;
    white-space: nowrap;
`;function L({block:e,timetableName:t,onClose:n}){let{t:r}=C(),i=a();return s(F,{direction:`column`,gap:12,align:`stretch`,role:`region`,"aria-label":r(`friends.customBlockDetail`),children:[s(u,{direction:`row`,gap:8,justify:n?`space-between`:`center`,align:`center`,style:{textAlign:`center`},children:[n&&o(`div`,{style:{flex:`0 0 36px`}}),o(E,{type:`Bigger`,color:`Text.default`,children:e.block_name}),n&&o(w,{"aria-label":r(`common.search.close`),onClick:n,children:o(x,{size:20,color:i.colors.Text.default,children:o(T,{})})})]}),s(u,{direction:`row`,gap:10,align:`flex-start`,children:[o(I,{type:`NormalBold`,color:`Text.light`,children:r(`timetable.customBlock.timetable`)}),o(E,{type:`NormalMedium`,color:`Highlight.default`,children:t})]}),s(u,{direction:`row`,gap:10,align:`flex-start`,children:[o(I,{type:`NormalBold`,color:`Text.light`,children:r(`timetable.customBlock.time`)}),o(u,{direction:`column`,gap:8,align:`stretch`,flex:`1`,style:{minWidth:0},children:e.times.map((e,t)=>o(S,{timeFilter:e,setTimeFilter:void 0},t))})]}),s(u,{direction:`row`,gap:10,align:`flex-start`,children:[o(I,{type:`NormalBold`,color:`Text.light`,children:r(`timetable.customBlock.place`)}),o(E,{type:`Normal`,color:`Text.default`,children:e.place||`—`})]})]})}var R=l(u)`
    width: 100%;
    min-height: 135px;
    flex-shrink: 0;
`,z=l(u)`
    flex-wrap: wrap;
`,B=l(E)`
    min-height: 28px;
    padding: 5px 16px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    text-align: left;
`,V=l.button`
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
`;function H(){let{t:e}=C();return o(R,{direction:`column`,gap:24,align:`stretch`,"aria-busy":`true`,children:o(E,{type:`Small`,color:`Text.placeholder`,role:`status`,children:e(`friends.loadingOverlaps`)})})}function U({title:e,friends:t}){let{t:n}=C(),i=r();return s(u,{direction:`column`,gap:10,align:`stretch`,children:[o(E,{type:`NormalBold`,color:`Text.default`,children:e}),t.length?o(z,{direction:`row`,gap:6,children:t.map(e=>{let t=new URLSearchParams({friendId:String(e.id),year:String(e.timetable.year),semester:String(e.timetable.semester)});return o(V,{type:`button`,title:e.description,"aria-description":e.description,onClick:()=>i(`/friends?${t}`),children:o(E,{type:`Normal`,color:`Text.light`,children:e.name})},e.id)})}):o(B,{type:`Normal`,color:`Text.disable`,children:n(`friends.nobody`)})]})}function de({lectureId:e}){let{t}=C(),{query:n}=_(`GET`,`/friends/lectures/${e}/overlaps`,{});return n.isPending?o(H,{}):o(R,{direction:`column`,gap:24,align:`stretch`,children:n.isError?o(E,{type:`Small`,color:`Highlight.default`,role:`alert`,children:t(`friends.loadError`)}):s(c,{children:[o(U,{title:t(`friends.currentLectureFriends`),friends:(n.data?.sameLecture??[]).map(e=>({...e,description:t(`friends.sameLecture`)}))}),o(U,{title:t(`friends.pastLectureFriends`),friends:(n.data?.sameCourseOtherSemester??[]).map(e=>({...e,description:t(`friends.sameCourseOtherSemester`)}))})]})})}function W({status:e,currentTimetableId:t,hasOverlap:n}){return e!==`idle`&&t===null||n}var G=`https://erp.kaist.ac.kr/com/lgin/SsoCtr/initExtPageWork.do`;function fe(e,t,n){return`${G}?link=estblSubjt&params=${btoa(JSON.stringify({syy:String(t),smtDivCd:String(n),subjtCd:e,syllabusOpenYn:`0`}))}`}function K(e){return e.map(e=>e.name).join(`, `)}function q(e,t){return t===0?`0.00:1`:e==null?`-`:`${(e/t).toFixed(2)}:1`}function J(e){return e.slice().sort((e,t)=>{let n=e.day,r=t.day;return n===r?e.begin-t.begin:n-r}).map(e=>e.str).join(` / `)}function Y(e){let t={};return e.forEach(e=>{let n=e.buildingCode,r=e.roomName;n in t?t[n]&&!t[n].includes(r)&&(t[n]=t[n].concat(`, ${r}`)):t[n]=r}),Object.entries(t).map(([e,t])=>`(${e}) ${t}`).join(` / `)}var X=l(u)`
    width: 100%;
`,Z=l(u)`
    width: 100%;
    max-width: 300px;
    padding: 10px;
`,Q=l(u)`
    flex: 1 0 0;
`,$=l(E)`
    white-space: nowrap;
`,pe=({selectedLecture:e,metrics:t=`enrollment`})=>{let{t:n}=C();if(!e)return null;let r=q(e.numPeople,e.limitPeople);return s(c,{children:[s(X,{direction:`column`,gap:8,children:[s(u,{direction:`row`,gap:6,children:[o($,{type:`NormalBold`,color:`Text.default`,children:n(`common.search.type`)}),o(E,{type:`Normal`,color:`Text.default`,children:e?.type})]}),s(u,{direction:`row`,gap:6,children:[o($,{type:`NormalBold`,color:`Text.default`,children:n(`common.search.department`)}),o(E,{type:`Normal`,color:`Text.default`,children:e?.department.name})]}),s(u,{direction:`row`,gap:6,children:[o($,{type:`NormalBold`,color:`Text.default`,children:n(`common.professor`)}),o(E,{type:`Normal`,color:`Text.default`,children:K(e?.professors||[])})]}),s(u,{direction:`row`,gap:6,children:[o($,{type:`NormalBold`,color:`Text.default`,children:n(`common.room`)}),o(E,{type:`Normal`,color:`Text.default`,children:Y(e?.classes||[])})]}),s(u,{direction:`row`,gap:6,children:[o($,{type:`NormalBold`,color:`Text.default`,children:n(`common.limit`)}),o(E,{type:`Normal`,color:`Text.default`,children:e?.limitPeople})]}),s(u,{direction:`row`,gap:6,children:[o($,{type:`NormalBold`,color:`Text.default`,children:n(`common.exam`)}),o(E,{type:`Normal`,color:`Text.default`,children:J(e?.examTimes||[])})]})]}),o(Z,{direction:`row`,gap:0,justify:`space-around`,align:`center`,children:(t===`course`?[[e.classDuration,n(`common.numClasses`)],[e.expDuration,n(`common.numLabs`)],e.creditAU?[e.creditAU,`AU`]:[e.credit,n(`common.credit`)]]:[[e.isEnglish?`Eng`:`한`,n(`common.language`)],[e.credit,n(`common.credit`)],[r,n(`timetable.competitionRate`)]]).map(([e,t],n)=>s(Q,{direction:`column`,gap:0,align:`center`,children:[o(E,{type:`Bigger`,color:`Text.default`,children:e}),o(E,{type:`Smaller`,color:`Text.default`,children:t})]},n))})]})},me=l(E)`
    width: 100%;
    flex-grow: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 12px 0;
    text-align: center;
    word-break: keep-all;
`,he=({selectedCourseId:e,selectedProfessorId:t})=>{let{t:n}=C(),[r,i]=(0,P.useState)(!1),{query:a,setParams:l,data:u}=v(`GET`,`/reviews`,{infinites:[`reviews`],limit:20}),{ref:d,inView:f}=y({threshold:0});return(0,P.useEffect)(()=>{i(!1);let n=setTimeout(()=>{l({mode:h.DEFAULT,courseId:e??void 0,professorId:t??void 0}),i(!0)},1e3);return()=>clearTimeout(n)},[e,t]),(0,P.useEffect)(()=>{f&&a.hasNextPage&&!a.isFetchingNextPage&&a.fetchNextPage()},[f,a]),!u||!r?o(k,{}):s(c,{children:[a.isSuccess&&u.reviews.length===0&&o(me,{type:`Bigger`,color:`Text.placeholder`,role:`status`,children:n(`common.review.empty`)}),u.reviews.map(e=>o(A,{review:e,linkToDictionary:!0},e.id)),a.hasNextPage&&o(k,{ref:d})]})},ge=l(u)`
    width: 100%;
    height: 100%;
    overflow-x: hidden;
    overflow-y: auto;

    scrollbar-width: none;
    &::-webkit-scrollbar {
        display: none;
    }
`,_e=l(u)`
    width: 100%;
`,ve=l(u)`
    width: 100%;
    position: sticky;
    top: 0;
    background-color: ${({theme:e})=>e.colors.Background.Section.default};
    z-index: 10;
    padding-bottom: 10px;
    text-align: center;
`,ye=l(u)`
    position: sticky;
    bottom: 0;
    width: 100%;
    padding: 12px 0;
    background-color: ${({theme:e})=>e.colors.Background.Section.default};
    margin-top: auto;
    z-index: 20;
`,be=l(i)`
    text-decoration: none;
`,xe=l.a`
    text-decoration: none;
`,Se=l(u)`
    width: 100%;
    text-align: center;
`,Ce=l(u)`
    padding: 12px 16px;
    background-color: ${({theme:e})=>e.colors.Background.Block.default};
    border-radius: 12px;
    box-shadow: ${({theme:e})=>e.elevation.low};
`,we=({addLectures:e,removeLectures:t,onMobileModalClose:n,currentTimetableId:r,timetableItems:i=[],readOnlySelection:l})=>{let h=re(),v=a(),{t:y}=C(),{user:b,status:S}=ne(),k=ae(`tablet`),A=p(e=>e.selectedItems),j=l?[]:A,M=p(e=>e.hoveredItems),N=p(e=>e.currentTimetableName),F=p(e=>e.year),I=l?.year??F,R=p(e=>e.semesterEnum),z=l?.semester??R,B=j.length===1?j[0]:void 0,V=M.length===1?M[0]:void 0,U=l?l.lecture:B?.kind===d.LECTURE?B.data:j.length===0&&V?.kind===d.LECTURE?V.data:null,G=!l&&j.length===0&&V?.kind===d.CUSTOM?V.data:null,K=j.length>1||B!==void 0&&B.kind!==d.LECTURE,q=ue(v.colors.Tile.TimeTable.default),[J,Y]=(0,P.useState)([]),{query:X,setParams:Z}=_(`GET`,`/users/${b?.id}/wishlist`,{enabled:!l&&S===`success`&&I!==-1});(0,P.useEffect)(()=>{l||I===-1||Z({year:I,semester:z})},[I,z,r]),(0,P.useEffect)(()=>{X.data&&Y(X.data.courses.flatMap(e=>e.lectures).map(e=>e.id))},[X.data]);let{requestFunction:Q}=_(`PATCH`,`/users/${b?.id}/wishlist`,{onSuccess:()=>{b&&h.invalidateQueries({queryKey:[te.userWishlist(b.id)]})}}),$=(0,P.useRef)(null),me=t=>{let n=i.some(e=>ee(e,{kind:d.LECTURE,data:t}));if(W({status:S,currentTimetableId:r??null,hasOverlap:n})){n&&alert(y(`timetable.addLectureConflict`));return}e?.([t]),m(`Add Lecture to Timetable`,{lectureId:t.id,lectureCode:t.code,courseName:t.name,timetableId:r,source:`LectureDetail`})},we=(e,t)=>{if(S===`idle`)return;let n=e?g.DELETE:g.ADD;m(`Update Wishlist`,{action:n,lectureId:t,source:`LectureDetail`}),Q({lectureId:t,mode:n})};return o(ge,{direction:`column`,gap:12,align:`center`,justify:!U&&!G&&!j.length?`center`:`start`,children:K?s(Se,{direction:`column`,gap:16,align:`stretch`,justify:`flex-start`,children:[s(u,{direction:`row`,gap:8,align:`center`,justify:k?`space-between`:`center`,children:[k&&o(`div`,{style:{width:20}}),s(E,{type:`Bigger`,color:`Text.default`,children:[j.length,y(`timetable.numSelected`)]}),k&&n&&o(w,{"aria-label":`Close selected items`,onClick:n,children:o(x,{size:20,color:v.colors.Text.default,children:o(T,{})})})]}),j.map(e=>{let{title:t,description:n,colorIndex:r}=e.kind===d.LECTURE?{title:`${e.data.name} ${e.data.subtitle}`,colorIndex:e.data.courseId,description:s(c,{children:[e.data.professors[0]?.name,` `,e.data.professors.length>1?`${y(`common.professors.over`)} ${e.data.professors.length-1}${y(`common.professors.people`)} `:` `,`| `,e.data.department.name,` |`,` `,e.data.credit,y(`common.credit`)]})}:{title:e.data.block_name,colorIndex:e.data.id,description:e.data.place};return s(Ce,{"data-timetable-item-key":f(e),direction:`row`,gap:12,align:`center`,children:[o(x,{size:14,color:q.at(r%q.length),children:o(ce,{})}),s(u,{direction:`column`,gap:4,flex:`1 1 auto`,children:[o(E,{type:`BigBold`,color:`Text.default`,children:t}),o(E,{type:`Small`,color:`Text.dark`,children:n})]})]},f(e))})]}):U?s(c,{children:[s(ve,{direction:`column`,gap:2,align:`center`,justify:`center`,children:[s(u,{direction:`row`,align:`center`,gap:8,justify:k&&n?`space-between`:`center`,style:{width:`100%`},children:[k&&n&&o(`div`,{style:{flex:`0 0 36px`}}),o(E,{type:`Bigger`,color:`Text.default`,children:U.name+U.subtitle}),k&&n&&o(w,{"aria-label":y(`common.search.close`),onClick:n,children:o(x,{size:20,color:v.colors.Text.default,children:o(T,{})})})]}),o(E,{type:`Big`,color:`Text.default`,children:U.code+` `+(U.classNo===``?``:`(${U.classNo})`)})]}),s(u,{direction:`row`,gap:8,justify:`flex-end`,style:{width:`100%`},children:[o(be,{to:`/dictionary?courseId=${U.courseId}`,children:o(E,{type:`Normal`,color:`Highlight.default`,style:{cursor:`pointer`},children:y(`header.dictionary`)})}),o(xe,{href:fe(U.code,I,z),rel:`noopener noreferrer`,target:`_blank`,children:o(E,{type:`Normal`,color:`Highlight.default`,style:{cursor:`pointer`},children:y(`header.syllabus`)})})]}),s(_e,{direction:`column`,gap:10,align:`center`,children:[o(pe,{selectedLecture:U,metrics:l?`course`:`enrollment`}),o(le,{averageGrade:U.averageGrade/3,averageLoad:U.averageLoad/3,averageSpeech:U.averageSpeech/3,reviewCount:void 0,labels:{grade:y(`common.grade`),load:y(`common.load`),speech:y(`common.speech`)},fluid:!0})]}),o(O,{}),(S!==`idle`||l)&&s(c,{children:[S===`loading`&&!l?o(H,{}):o(de,{lectureId:U.id}),o(O,{})]}),o(_e,{ref:$,direction:`column`,gap:10,flex:`1 1 auto`,children:o(he,{selectedCourseId:U.courseId,selectedProfessorId:U.professors[0]?.id??-1},U.id)}),k&&!l&&s(ye,{direction:`row`,gap:12,justify:`flex-end`,children:[S===`success`&&s(D,{onClick:()=>{we(J.includes(U.id),U.id),n&&n()},children:[o(x,{size:15,children:o(oe,{})}),o(E,{type:`NormalBold`,children:J.includes(U.id)?y(`timetable.removeFromWishlist`):y(`timetable.addToWishlist`)})]}),(r!=null||S===`idle`)&&(i.some(e=>e.kind===d.LECTURE&&e.data.id===U.id)?s(D,{type:`selected`,onClick:()=>{t&&t(U.id),n&&n()},children:[o(x,{size:15,children:o(T,{})}),o(E,{type:`NormalBold`,children:y(`timetable.removeFromTimetable`)})]}):s(D,{type:`selected`,onClick:()=>{me(U),n&&n()},children:[o(x,{size:15,children:o(se,{})}),o(E,{type:`NormalBold`,children:y(`timetable.addToTimetable`)})]}))]})]}):G?o(L,{block:G,timetableName:N}):l?o(E,{type:`Normal`,color:`Text.placeholder`,children:y(`friends.selectLecture`)}):o(ie,{})})},Te=l.div`
    display: inline-flex;
    padding: 5px 12px;
    justify-content: center;
    align-items: center;
    border-top-right-radius: 12px;
    border-top-left-radius: 12px;
    font-size: 14px;
    line-height: 17.5px;
    font-weight: 400;
`,Ee={default:l(Te)`
    color: ${({theme:e})=>e.colors.Text.lighter};
    background-color: ${({theme:e})=>e.colors.Background.Tab.dark};
    cursor: pointer;

    &:hover {
        background-color: ${({theme:e})=>e.colors.Background.Tab.darker};
    }
`,selected:l(Te)`
    color: ${({theme:e})=>e.colors.Highlight.default};
    background-color: ${({theme:e})=>e.colors.Background.Section.default};
    cursor: pointer;
`},De=l.div`
    width: 100%;
    height: 100%;
    justify-content: center;
    align-items: center;
    gap: 6px;
    display: inline-flex;
    white-space: nowrap;
`,Oe=({type:e=`default`,children:t=void 0,buttonRef:n,...r})=>{let i=Ee[e];return o(i,{ref:n,...r,onClick:r.onClick,children:o(De,{children:t})})};export{L as a,W as i,we as n,N as o,K as r,M as s,Oe as t};
//# sourceMappingURL=TabButton-DjJ2Qzgh.js.map