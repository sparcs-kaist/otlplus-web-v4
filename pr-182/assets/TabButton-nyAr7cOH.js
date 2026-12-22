(function(){try{var e=typeof window<`u`?window:typeof global<`u`?global:typeof globalThis<`u`?globalThis:typeof self<`u`?self:{};e.SENTRY_RELEASE={id:`0b6f31ca5f0d2f1eb640285e1600926894ebc4d6`};var t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`1fddb903-ec17-40d8-8905-7f91b7d8bb30`,e._sentryDebugIdIdentifier=`sentry-dbid-1fddb903-ec17-40d8-8905-7f91b7d8bb30`)}catch{}})();import{n as e,s as t,t as n}from"./jsx-runtime-A-r3Oqm0.js";import{O as r,n as i}from"./chunk-62JRHF6Z-__V1GHUw.js";import{l as a,n as o,r as s,t as c}from"./emotion-react-jsx-runtime.browser.esm-CDTuu45f.js";import{n as l,t as u}from"./FlexWrapper-WQaodnY0.js";import{A as d,D as f,O as ee,S as p,f as te,i as ne,y as m,z as re}from"./axios-CQx1KHiA.js";import{h,l as g,t as _}from"./useAPI-DRPJc2fA.js";import{n as v,r as y,t as ie}from"./Credits-Bj7UpjM2.js";import{r as b,t as x}from"./Icon-CCqzzkaN.js";import{n as S}from"./TextInput-D9T52AoY.js";import{t as C}from"./useTranslation-Bgm0IAUY.js";import{t as w}from"./IconButton-DBU0OUBi.js";import{t as T}from"./Close-C3sYU94g.js";import{t as E}from"./Typography-CdSn3oPI.js";import{t as D}from"./Button-DEKBt4jd.js";import{t as O}from"./StyledDivider-DB-J-RaF.js";import{t as ae}from"./useIsDevice--XGvq8Ps.js";import{t as k}from"./LoadingCircle-L9svHqBN.js";import{i as oe,t as se}from"./ReviewBlock-BBDHaSoO.js";import{t as ce}from"./Add-QxEp8IJf.js";import{n as le,t as ue}from"./ReviewScoreSummary-B9k9Tqxh.js";import{n as de}from"./CustomTimeTableGrid-BfWQDe1r.js";var A=t(n(),1),j=b((0,A.jsx)(`path`,{d:`M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z`}),`Star`),M=b((0,A.jsx)(`path`,{d:`m22 9.24-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28z`}),`StarBorder`),N=t(e(),1),P=l(u)`
    color: ${({theme:e})=>e.colors.Text.default};
    width: 100%;
    height: 100%;
    min-height: 0;
    overflow-y: auto;
    overflow-wrap: anywhere;
`,F=l(E)`
    flex-shrink: 0;
    min-width: 3em;
    white-space: nowrap;
`;function I({block:e,timetableName:t,onClose:n}){let{t:r}=C();return s(P,{direction:`column`,gap:12,align:`stretch`,role:`region`,"aria-label":r(`friends.customBlockDetail`),children:[s(u,{direction:`row`,gap:8,justify:`space-between`,align:`center`,children:[o(E,{type:`BigBold`,color:`Text.default`,children:e.block_name}),n&&o(w,{"aria-label":r(`common.search.close`),onClick:n,children:o(x,{size:20,children:o(T,{})})})]}),s(u,{direction:`row`,gap:10,align:`flex-start`,children:[o(F,{type:`NormalBold`,color:`Text.light`,children:r(`timetable.customBlock.timetable`)}),o(E,{type:`NormalMedium`,color:`Highlight.default`,children:t})]}),s(u,{direction:`row`,gap:10,align:`flex-start`,children:[o(F,{type:`NormalBold`,color:`Text.light`,children:r(`timetable.customBlock.time`)}),o(u,{direction:`column`,gap:8,align:`stretch`,flex:`1`,style:{minWidth:0},children:e.times.map((e,t)=>o(S,{timeFilter:e,setTimeFilter:void 0},t))})]}),s(u,{direction:`row`,gap:10,align:`flex-start`,children:[o(F,{type:`NormalBold`,color:`Text.light`,children:r(`timetable.customBlock.place`)}),o(E,{type:`Normal`,color:`Text.default`,children:e.place||`—`})]})]})}var L=l(u)`
    width: 100%;
    min-height: 135px;
    flex-shrink: 0;
`,R=l(u)`
    flex-wrap: wrap;
`,z=l(E)`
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
`;function V(){let{t:e}=C();return o(L,{direction:`column`,gap:24,align:`stretch`,"aria-busy":`true`,children:o(E,{type:`Small`,color:`Text.placeholder`,role:`status`,children:e(`friends.loadingOverlaps`)})})}function H({title:e,friends:t}){let{t:n}=C(),i=r();return s(u,{direction:`column`,gap:10,align:`stretch`,children:[o(E,{type:`NormalBold`,color:`Text.default`,children:e}),t.length?o(R,{direction:`row`,gap:6,children:t.map(e=>{let t=new URLSearchParams({friendId:String(e.id),year:String(e.timetable.year),semester:String(e.timetable.semester)});return o(B,{type:`button`,title:e.description,"aria-description":e.description,onClick:()=>i(`/friends?${t}`),children:o(E,{type:`Normal`,color:`Text.light`,children:e.name})},e.id)})}):o(z,{type:`Normal`,color:`Text.disable`,children:n(`friends.nobody`)})]})}function fe({lectureId:e}){let{t}=C(),{query:n}=_(`GET`,`/friends/lectures/${e}/overlaps`,{});return n.isPending?o(V,{}):o(L,{direction:`column`,gap:24,align:`stretch`,children:n.isError?o(E,{type:`Small`,color:`Highlight.default`,role:`alert`,children:t(`friends.loadError`)}):s(c,{children:[o(H,{title:t(`friends.currentLectureFriends`),friends:(n.data?.sameLecture??[]).map(e=>({...e,description:t(`friends.sameLecture`)}))}),o(H,{title:t(`friends.pastLectureFriends`),friends:(n.data?.sameCourseOtherSemester??[]).map(e=>({...e,description:t(`friends.sameCourseOtherSemester`)}))})]})})}function U({status:e,currentTimetableId:t,hasOverlap:n}){return e!==`idle`&&t===null||n}var W=`https://erp.kaist.ac.kr/com/lgin/SsoCtr/initExtPageWork.do`;function pe(e,t,n){return`${W}?link=estblSubjt&params=${btoa(JSON.stringify({syy:String(t),smtDivCd:String(n),subjtCd:e,syllabusOpenYn:`0`}))}`}function G(e){return e.map(e=>e.name).join(`, `)}function K(e,t){return t===0?`0.00:1`:e==null?`-`:`${(e/t).toFixed(2)}:1`}function q(e){return e.slice().sort((e,t)=>{let n=e.day,r=t.day;return n===r?e.begin-t.begin:n-r}).map(e=>e.str).join(` / `)}function J(e){let t={};return e.forEach(e=>{let n=e.buildingCode,r=e.roomName;n in t?t[n]&&!t[n].includes(r)&&(t[n]=t[n].concat(`, ${r}`)):t[n]=r}),Object.entries(t).map(([e,t])=>`(${e}) ${t}`).join(` / `)}var Y=l(u)`
    width: 100%;
`,me=l(u)`
    width: 100%;
    max-width: 300px;
    padding: 10px;
`,he=l(u)`
    flex: 1 0 0;
`,X=l(E)`
    white-space: nowrap;
`,ge=({selectedLecture:e,metrics:t=`enrollment`})=>{let{t:n}=C();if(!e)return null;let r=K(e.numPeople,e.limitPeople);return s(c,{children:[s(Y,{direction:`column`,gap:8,children:[s(u,{direction:`row`,gap:6,children:[o(X,{type:`NormalBold`,color:`Text.default`,children:n(`common.search.type`)}),o(E,{type:`Normal`,color:`Text.default`,children:e?.type})]}),s(u,{direction:`row`,gap:6,children:[o(X,{type:`NormalBold`,color:`Text.default`,children:n(`common.search.department`)}),o(E,{type:`Normal`,color:`Text.default`,children:e?.department.name})]}),s(u,{direction:`row`,gap:6,children:[o(X,{type:`NormalBold`,color:`Text.default`,children:n(`common.professor`)}),o(E,{type:`Normal`,color:`Text.default`,children:G(e?.professors||[])})]}),s(u,{direction:`row`,gap:6,children:[o(X,{type:`NormalBold`,color:`Text.default`,children:n(`common.room`)}),o(E,{type:`Normal`,color:`Text.default`,children:J(e?.classes||[])})]}),s(u,{direction:`row`,gap:6,children:[o(X,{type:`NormalBold`,color:`Text.default`,children:n(`common.limit`)}),o(E,{type:`Normal`,color:`Text.default`,children:e?.limitPeople})]}),s(u,{direction:`row`,gap:6,children:[o(X,{type:`NormalBold`,color:`Text.default`,children:n(`common.exam`)}),o(E,{type:`Normal`,color:`Text.default`,children:q(e?.examTimes||[])})]})]}),o(me,{direction:`row`,gap:0,justify:`space-around`,align:`center`,children:(t===`course`?[[e.classDuration,n(`common.numClasses`)],[e.expDuration,n(`common.numLabs`)],e.creditAU?[e.creditAU,`AU`]:[e.credit,n(`common.credit`)]]:[[e.isEnglish?`Eng`:`한`,n(`common.language`)],[e.credit,n(`common.credit`)],[r,n(`timetable.competitionRate`)]]).map(([e,t],n)=>s(he,{direction:`column`,gap:0,align:`center`,children:[o(E,{type:`Bigger`,color:`Text.default`,children:e}),o(E,{type:`Smaller`,color:`Text.default`,children:t})]},n))})]})},_e=({selectedCourseId:e,selectedProfessorId:t})=>{let[n,r]=(0,N.useState)(!1),{query:i,setParams:a,data:l}=v(`GET`,`/reviews`,{infinites:[`reviews`],limit:20}),{ref:u,inView:d}=y({threshold:0});return(0,N.useEffect)(()=>{r(!1);let n=setTimeout(()=>{a({mode:h.DEFAULT,courseId:e??void 0,professorId:t??void 0}),r(!0)},1e3);return()=>clearTimeout(n)},[e,t]),(0,N.useEffect)(()=>{d&&i.hasNextPage&&!i.isFetchingNextPage&&i.fetchNextPage()},[d,i]),!l||!n?o(k,{}):s(c,{children:[l?.reviews.map(e=>o(se,{review:e,linkToDictionary:!0},e.id)),i.hasNextPage&&o(k,{ref:u})]})},ve=l(u)`
    width: 100%;
    height: 100%;
    overflow-x: hidden;
    overflow-y: auto;

    scrollbar-width: none;
    &::-webkit-scrollbar {
        display: none;
    }
`,Z=l(u)`
    width: 100%;
`,ye=l(u)`
    width: 100%;
    position: sticky;
    top: 0;
    background-color: ${({theme:e})=>e.colors.Background.Section.default};
    z-index: 10;
    padding-bottom: 10px;
    text-align: center;
`,be=l(u)`
    position: sticky;
    bottom: 0;
    width: 100%;
    padding: 12px 0;
    background-color: ${({theme:e})=>e.colors.Background.Section.default};
    margin-top: auto;
    z-index: 20;
`,xe=l(i)`
    text-decoration: none;
`,Se=l.a`
    text-decoration: none;
`,Ce=l(u)`
    width: 100%;
    text-align: center;
`,we=l(u)`
    padding: 12px 16px;
    background-color: ${({theme:e})=>e.colors.Background.Block.default};
    border-radius: 12px;
    box-shadow: ${({theme:e})=>e.elevation.low};
`,Q=({addLectures:e,removeLectures:t,onMobileModalClose:n,currentTimetableId:r,timetableItems:i=[],readOnlySelection:l})=>{let h=re(),v=a(),{t:y}=C(),{user:b,status:S}=ne(),k=ae(`tablet`),se=p(e=>e.selectedItems),A=l?[]:se,j=p(e=>e.hoveredItems),M=p(e=>e.currentTimetableName),P=p(e=>e.year),F=l?.year??P,L=p(e=>e.semesterEnum),R=l?.semester??L,z=A.length===1?A[0]:void 0,B=j.length===1?j[0]:void 0,H=l?l.lecture:z?.kind===d.LECTURE?z.data:A.length===0&&B?.kind===d.LECTURE?B.data:null,W=!l&&A.length===0&&B?.kind===d.CUSTOM?B.data:null,G=A.length>1||z!==void 0&&z.kind!==d.LECTURE,K=de(v.colors.Tile.TimeTable.default),[q,J]=(0,N.useState)([]),{query:Y,setParams:me}=_(`GET`,`/users/${b?.id}/wishlist`,{enabled:!l&&S===`success`&&F!==-1});(0,N.useEffect)(()=>{l||F===-1||me({year:F,semester:R})},[F,R,r]),(0,N.useEffect)(()=>{Y.data&&J(Y.data.courses.flatMap(e=>e.lectures).map(e=>e.id))},[Y.data]);let{requestFunction:he}=_(`PATCH`,`/users/${b?.id}/wishlist`,{onSuccess:()=>{b&&h.invalidateQueries({queryKey:[te.userWishlist(b.id)]})}}),X=(0,N.useRef)(null),Q=t=>{let n=i.some(e=>ee(e,{kind:d.LECTURE,data:t}));if(U({status:S,currentTimetableId:r??null,hasOverlap:n})){n&&alert(y(`timetable.addLectureConflict`));return}e?.([t]),m(`Add Lecture to Timetable`,{lectureId:t.id,lectureCode:t.code,courseName:t.name,timetableId:r,source:`LectureDetail`})},$=(e,t)=>{if(S===`idle`)return;let n=e?g.DELETE:g.ADD;m(`Update Wishlist`,{action:n,lectureId:t,source:`LectureDetail`}),he({lectureId:t,mode:n})};return o(ve,{direction:`column`,gap:12,align:`center`,justify:!H&&!W&&!A.length?`center`:`start`,children:G?s(Ce,{direction:`column`,gap:16,align:`stretch`,justify:`flex-start`,children:[s(u,{direction:`row`,gap:8,align:`center`,justify:k?`space-between`:`center`,children:[k&&o(`div`,{style:{width:20}}),s(E,{type:`Bigger`,color:`Text.default`,children:[A.length,y(`timetable.numSelected`)]}),k&&n&&o(w,{"aria-label":`Close selected items`,onClick:n,children:o(x,{size:20,color:v.colors.Text.default,children:o(T,{})})})]}),A.map(e=>{let{title:t,description:n,colorIndex:r}=e.kind===d.LECTURE?{title:`${e.data.name} ${e.data.subtitle}`,colorIndex:e.data.courseId,description:s(c,{children:[e.data.professors[0]?.name,` `,e.data.professors.length>1?`${y(`common.professors.over`)} ${e.data.professors.length-1}${y(`common.professors.people`)} `:` `,`| `,e.data.department.name,` |`,` `,e.data.credit,y(`common.credit`)]})}:{title:e.data.block_name,colorIndex:e.data.id,description:e.data.place};return s(we,{"data-timetable-item-key":f(e),direction:`row`,gap:12,align:`center`,children:[o(x,{size:14,color:K.at(r%K.length),children:o(le,{})}),s(u,{direction:`column`,gap:4,flex:`1 1 auto`,children:[o(E,{type:`BigBold`,color:`Text.default`,children:t}),o(E,{type:`Small`,color:`Text.dark`,children:n})]})]},f(e))})]}):H?s(c,{children:[s(ye,{direction:`column`,gap:2,align:`center`,justify:`center`,children:[s(u,{direction:`row`,align:`center`,gap:8,justify:k&&n?`space-between`:`center`,style:{width:`100%`},children:[k&&n&&o(`div`,{style:{flex:`0 0 36px`}}),o(E,{type:`Bigger`,color:`Text.default`,children:H.name+H.subtitle}),k&&n&&o(w,{"aria-label":y(`common.search.close`),onClick:n,children:o(x,{size:20,color:v.colors.Text.default,children:o(T,{})})})]}),o(E,{type:`Big`,color:`Text.default`,children:H.code+` `+(H.classNo===``?``:`(${H.classNo})`)})]}),s(u,{direction:`row`,gap:8,justify:`flex-end`,style:{width:`100%`},children:[o(xe,{to:`/dictionary?courseId=${H.courseId}`,children:o(E,{type:`Normal`,color:`Highlight.default`,style:{cursor:`pointer`},children:y(`header.dictionary`)})}),o(Se,{href:pe(H.code,F,R),rel:`noopener noreferrer`,target:`_blank`,children:o(E,{type:`Normal`,color:`Highlight.default`,style:{cursor:`pointer`},children:y(`header.syllabus`)})})]}),s(Z,{direction:`column`,gap:10,align:`center`,children:[o(ge,{selectedLecture:H,metrics:l?`course`:`enrollment`}),o(ue,{averageGrade:H.averageGrade/3,averageLoad:H.averageLoad/3,averageSpeech:H.averageSpeech/3,reviewCount:void 0,labels:{grade:y(`common.grade`),load:y(`common.load`),speech:y(`common.speech`)},fluid:!0})]}),o(O,{}),(S!==`idle`||l)&&s(c,{children:[S===`loading`&&!l?o(V,{}):o(fe,{lectureId:H.id}),o(O,{})]}),o(Z,{ref:X,direction:`column`,gap:10,children:o(_e,{selectedCourseId:H.courseId,selectedProfessorId:H.professors[0]?.id??-1},H.id)}),k&&!l&&s(be,{direction:`row`,gap:12,justify:`flex-end`,children:[S===`success`&&s(D,{onClick:()=>{$(q.includes(H.id),H.id),n&&n()},children:[o(x,{size:15,children:o(oe,{})}),o(E,{type:`NormalBold`,children:q.includes(H.id)?y(`timetable.removeFromWishlist`):y(`timetable.addToWishlist`)})]}),(r!=null||S===`idle`)&&(i.some(e=>e.kind===d.LECTURE&&e.data.id===H.id)?s(D,{type:`selected`,onClick:()=>{t&&t(H.id),n&&n()},children:[o(x,{size:15,children:o(T,{})}),o(E,{type:`NormalBold`,children:y(`timetable.removeFromTimetable`)})]}):s(D,{type:`selected`,onClick:()=>{Q(H),n&&n()},children:[o(x,{size:15,children:o(ce,{})}),o(E,{type:`NormalBold`,children:y(`timetable.addToTimetable`)})]}))]})]}):W?o(I,{block:W,timetableName:M}):l?o(E,{type:`Normal`,color:`Text.placeholder`,children:y(`friends.selectLecture`)}):o(ie,{})})},$=l.div`
    display: inline-flex;
    padding: 5px 12px;
    justify-content: center;
    align-items: center;
    border-top-right-radius: 12px;
    border-top-left-radius: 12px;
    font-size: 14px;
    line-height: 17.5px;
    font-weight: 400;
`,Te={default:l($)`
    color: ${({theme:e})=>e.colors.Text.lighter};
    background-color: ${({theme:e})=>e.colors.Background.Tab.dark};
    cursor: pointer;

    &:hover {
        background-color: ${({theme:e})=>e.colors.Background.Tab.darker};
    }
`,selected:l($)`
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
`,De=({type:e=`default`,children:t=void 0,buttonRef:n,...r})=>{let i=Te[e];return o(i,{ref:n,...r,onClick:r.onClick,children:o(Ee,{children:t})})};export{I as a,U as i,Q as n,M as o,G as r,j as s,De as t};
//# sourceMappingURL=TabButton-nyAr7cOH.js.map