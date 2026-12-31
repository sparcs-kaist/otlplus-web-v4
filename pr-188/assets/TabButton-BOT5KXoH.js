(function(){try{var e=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{};e.SENTRY_RELEASE={id:`0dd3c3eaf3e8b9bc12322d014a17b5d57b7c9e9f`};var t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`b43d19a2-0a51-48d4-90a2-aa594c09dd52`,e._sentryDebugIdIdentifier=`sentry-dbid-b43d19a2-0a51-48d4-90a2-aa594c09dd52`)}catch{}})();import{I as e,ct as t,dt as n,t as r}from"./jsx-runtime-DwGgLpTi.js";import{t as i}from"./lib-t4_LUKA9.js";import{D as a,T as o,h as s,l as c,t as l}from"./useAPI-HnLI3TAD.js";import{n as u,r as d,t as f,u as p}from"./emotion-react-jsx-runtime.browser.esm-3Jl5HGId.js";import{n as m,t as h}from"./FlexWrapper-D7DRx1_l.js";import{D as ee,O as g,S as _,f as te,i as ne,j as v,k as re,tt as ie,y}from"./axios-DtQBY8SG.js";import{n as b,r as x,t as ae}from"./Credits-BFlEStJS.js";import{n as S}from"./useTranslation-B9ErGgM5.js";import{n as C}from"./TextInput-BVaT2mXk.js";import{t as w}from"./IconButton-BaiMJnrV.js";import{t as T}from"./LoadingCircle-DdLmg5yd.js";import{t as E}from"./Close-DCC_yToO.js";import{t as D}from"./Typography-BiNZV73N.js";import{t as O}from"./Button-DnKAjgpS.js";import{t as k}from"./StyledDivider-D4saQ8wf.js";import{i as oe,t as A}from"./ReviewBlock-CE2OnnV2.js";import{t as se}from"./Add-BUxTt9wp.js";import{n as ce,t as le}from"./ReviewScoreSummary-CJUdBooJ.js";import{n as ue}from"./CustomTimeTableGrid-CePY2FFT.js";var j=n(r(),1),M=a(j.jsx(`path`,{d:`M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z`}),`Star`),N=a(j.jsx(`path`,{d:`m22 9.24-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28z`}),`StarBorder`),P=n(t(),1),F=m(h)`
    color: ${({theme:e})=>e.colors.Text.default};
    width: 100%;
    height: 100%;
    min-height: 0;
    overflow-y: auto;
    overflow-wrap: anywhere;
`,I=m(D)`
    flex-shrink: 0;
    min-width: 3em;
    white-space: nowrap;
`;function L({block:e,timetableName:t,onClose:n}){let{t:r}=S(),i=p();return d(F,{direction:`column`,gap:12,align:`stretch`,role:`region`,"aria-label":r(`friends.customBlockDetail`),children:[d(h,{direction:`row`,gap:8,justify:n?`space-between`:`center`,align:`center`,style:{textAlign:`center`},children:[n&&u(`div`,{style:{flex:`0 0 36px`}}),u(D,{type:`Bigger`,color:`Text.default`,children:e.block_name}),n&&u(w,{"aria-label":r(`common.search.close`),onClick:n,children:u(o,{size:20,color:i.colors.Text.default,children:u(E,{})})})]}),d(h,{direction:`row`,gap:10,align:`flex-start`,children:[u(I,{type:`NormalBold`,color:`Text.light`,children:r(`timetable.customBlock.timetable`)}),u(D,{type:`NormalMedium`,color:`Highlight.default`,children:t})]}),d(h,{direction:`row`,gap:10,align:`flex-start`,children:[u(I,{type:`NormalBold`,color:`Text.light`,children:r(`timetable.customBlock.time`)}),u(h,{direction:`column`,gap:8,align:`stretch`,flex:`1`,style:{minWidth:0},children:e.times.map((e,t)=>u(C,{timeFilter:e,setTimeFilter:void 0},t))})]}),d(h,{direction:`row`,gap:10,align:`flex-start`,children:[u(I,{type:`NormalBold`,color:`Text.light`,children:r(`timetable.customBlock.place`)}),u(D,{type:`Normal`,color:`Text.default`,children:e.place||`—`})]})]})}var R=m(h)`
    width: 100%;
    min-height: 135px;
    flex-shrink: 0;
`,z=m(h)`
    flex-wrap: wrap;
`,B=m(D)`
    min-height: 28px;
    padding: 5px 16px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    text-align: left;
`,V=m.button`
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
`;function H(){let{t:e}=S();return u(R,{direction:`column`,gap:24,align:`stretch`,"aria-busy":`true`,children:u(D,{type:`Small`,color:`Text.placeholder`,role:`status`,children:e(`friends.loadingOverlaps`)})})}function U({title:t,friends:n}){let{t:r}=S(),i=e();return d(h,{direction:`column`,gap:10,align:`stretch`,children:[u(D,{type:`NormalBold`,color:`Text.default`,children:t}),n.length?u(z,{direction:`row`,gap:6,children:n.map(e=>{let t=new URLSearchParams({friendId:String(e.id),year:String(e.timetable.year),semester:String(e.timetable.semester)});return u(V,{type:`button`,title:e.description,"aria-description":e.description,onClick:()=>i(`/friends?${t}`),children:u(D,{type:`Normal`,color:`Text.light`,children:e.name})},e.id)})}):u(B,{type:`Normal`,color:`Text.disable`,children:r(`friends.nobody`)})]})}function de({lectureId:e,delayMs:t=0}){let[n,r]=P.useState(!1);return P.useEffect(()=>{if(!t)return;let e=setTimeout(()=>r(!0),t);return()=>clearTimeout(e)},[t]),t&&!n?u(H,{}):u(W,{lectureId:e})}function W({lectureId:e}){let{t}=S(),{query:n}=l(`GET`,`/friends/lectures/${e}/overlaps`,{});return n.isPending?u(H,{}):u(R,{direction:`column`,gap:24,align:`stretch`,children:n.isError?u(D,{type:`Small`,color:`Highlight.default`,role:`alert`,children:t(`friends.loadError`)}):d(f,{children:[u(U,{title:t(`friends.currentLectureFriends`),friends:(n.data?.sameLecture??[]).map(e=>({...e,description:t(`friends.sameLecture`)}))}),u(U,{title:t(`friends.pastLectureFriends`),friends:(n.data?.sameCourseOtherSemester??[]).map(e=>({...e,description:t(`friends.sameCourseOtherSemester`)}))})]})})}function G({status:e,currentTimetableId:t,hasOverlap:n}){return e!==`idle`&&t===null||n}var et=`https://erp.kaist.ac.kr/com/lgin/SsoCtr/initExtPageWork.do`;function K(e){return e.map(e=>e.name).join(`, `)}function q(e){let t={};return e.forEach(e=>{let n=e.buildingCode,r=e.roomName;n in t?t[n]&&!t[n].includes(r)&&(t[n]=t[n].concat(`, ${r}`)):t[n]=r}),Object.entries(t).map(([e,t])=>`(${e}) ${t}`).join(` / `)}var J=m(h)`
    width: 100%;
`,Y=m(h)`
    width: 100%;
    max-width: 300px;
    padding: 10px;
`,X=m(h)`
    flex: 1 0 0;
`,Z=m(D)`
    white-space: nowrap;
`,tt=({selectedLecture:e,metrics:t=`enrollment`})=>{let{t:n}=S();if(!e)return null;let r=function(e,t){return t===0?`0.00:1`:e==null?`-`:`${(e/t).toFixed(2)}:1`}(e.numPeople,e.limitPeople);return d(f,{children:[d(J,{direction:`column`,gap:8,children:[d(h,{direction:`row`,gap:6,children:[u(Z,{type:`NormalBold`,color:`Text.default`,children:n(`common.search.type`)}),u(D,{type:`Normal`,color:`Text.default`,children:e?.type})]}),d(h,{direction:`row`,gap:6,children:[u(Z,{type:`NormalBold`,color:`Text.default`,children:n(`common.search.department`)}),u(D,{type:`Normal`,color:`Text.default`,children:e?.department.name})]}),d(h,{direction:`row`,gap:6,children:[u(Z,{type:`NormalBold`,color:`Text.default`,children:n(`common.professor`)}),u(D,{type:`Normal`,color:`Text.default`,children:K(e?.professors||[])})]}),d(h,{direction:`row`,gap:6,children:[u(Z,{type:`NormalBold`,color:`Text.default`,children:n(`common.room`)}),u(D,{type:`Normal`,color:`Text.default`,children:q(e?.classes||[])})]}),d(h,{direction:`row`,gap:6,children:[u(Z,{type:`NormalBold`,color:`Text.default`,children:n(`common.limit`)}),u(D,{type:`Normal`,color:`Text.default`,children:e?.limitPeople})]}),d(h,{direction:`row`,gap:6,children:[u(Z,{type:`NormalBold`,color:`Text.default`,children:n(`common.exam`)}),u(D,{type:`Normal`,color:`Text.default`,children:(e?.examTimes||[]).slice().sort((e,t)=>{let n=e.day,r=t.day;return n===r?e.begin-t.begin:n-r}).map(e=>e.str).join(` / `)})]})]}),u(Y,{direction:`row`,gap:0,justify:`space-around`,align:`center`,children:(t===`course`?[[e.classDuration,n(`common.numClasses`)],[e.expDuration,n(`common.numLabs`)],e.creditAU?[e.creditAU,`AU`]:[e.credit,n(`common.credit`)]]:[[e.isEnglish?`Eng`:`한`,n(`common.language`)],[e.credit,n(`common.credit`)],[r,n(`timetable.competitionRate`)]]).map(([e,t],n)=>d(X,{direction:`column`,gap:0,align:`center`,children:[u(D,{type:`Bigger`,color:`Text.default`,children:e}),u(D,{type:`Smaller`,color:`Text.default`,children:t})]},n))})]})},nt=m(D)`
    width: 100%;
    flex-grow: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 12px 0;
    text-align: center;
    word-break: keep-all;
`,rt=({selectedCourseId:e,selectedProfessorId:t})=>{let{t:n}=S(),[r,i]=P.useState(!1),{query:a,setParams:o,data:c}=b(`GET`,`/reviews`,{infinites:[`reviews`],limit:20}),{ref:l,inView:p}=x({threshold:0});return P.useEffect(()=>{i(!1);let n=setTimeout(()=>{o({mode:s.DEFAULT,courseId:e??void 0,professorId:t??void 0}),i(!0)},1e3);return()=>clearTimeout(n)},[e,t]),P.useEffect(()=>{p&&a.hasNextPage&&!a.isFetchingNextPage&&a.fetchNextPage()},[p,a]),!c||!r?u(T,{}):d(f,{children:[a.isSuccess&&c.reviews.length===0&&u(nt,{type:`Bigger`,color:`Text.placeholder`,role:`status`,children:n(`common.review.empty`)}),c.reviews.map(e=>u(A,{review:e,linkToDictionary:!0},e.id)),a.hasNextPage&&u(T,{ref:l})]})},it=m(h)`
    width: 100%;
    height: 100%;
    overflow-x: hidden;
    overflow-y: auto;

    scrollbar-width: none;
    &::-webkit-scrollbar {
        display: none;
    }
`,at=m(h)`
    width: 100%;
`,ot=m(h)`
    width: 100%;
    position: sticky;
    top: 0;
    background-color: ${({theme:e})=>e.colors.Background.Section.default};
    z-index: 10;
    padding-bottom: 10px;
    text-align: center;
`,st=m(h)`
    position: sticky;
    bottom: 0;
    width: 100%;
    padding: 12px 0;
    background-color: ${({theme:e})=>e.colors.Background.Section.default};
    margin-top: auto;
    z-index: 20;
`,ct=m(i)`
    text-decoration: none;
`,lt=m.a`
    text-decoration: none;
`,ut=m(h)`
    width: 100%;
    text-align: center;
`,dt=m(h)`
    padding: 12px 16px;
    background-color: ${({theme:e})=>e.colors.Background.Block.default};
    border-radius: 12px;
    box-shadow: ${({theme:e})=>e.elevation.low};
`,en=({addLectures:e,removeLectures:t,onMobileModalClose:n,currentTimetableId:r,timetableItems:i=[],readOnlySelection:a})=>{let s=ie(),m=p(),{t:b}=S(),{user:x,status:C}=ne(),T=_(e=>e.selectedItems),A=a?[]:T,j=_(e=>e.hoveredItems),M=_(e=>e.currentTimetableName),N=_(e=>e.year),F=a?.year??N,I=_(e=>e.semesterEnum),R=a?.semester??I,z=A.length===1?A[0]:void 0,B=j.length===1?j[0]:void 0,V=a?a.lecture:z?.kind===v.LECTURE?z.data:A.length===0&&B?.kind===v.LECTURE?B.data:null,U=a?!!a.isHover:A.length===0,W=!a&&A.length===0&&B?.kind===v.CUSTOM?B.data:null,K=A.length>1||z!==void 0&&z.kind!==v.LECTURE,q=ue(m.colors.Tile.TimeTable.default),[J,Y]=P.useState([]),{query:X,setParams:Z}=l(`GET`,`/users/${x?.id}/wishlist`,{enabled:!a&&C===`success`&&F!==-1});P.useEffect(()=>{a||F===-1||Z({year:F,semester:R})},[F,R,r]),P.useEffect(()=>{X.data&&Y(X.data.courses.flatMap(e=>e.lectures).map(e=>e.id))},[X.data]);let{requestFunction:nt}=l(`PATCH`,`/users/${x?.id}/wishlist`,{onSuccess:()=>{x&&s.invalidateQueries({queryKey:[te.userWishlist(x.id)]})}}),en=P.useRef(null),Q=t=>{let n=i.some(e=>re(e,{kind:v.LECTURE,data:t}));G({status:C,currentTimetableId:r??null,hasOverlap:n})?n&&alert(b(`timetable.addLectureConflict`)):(e?.([t]),y(`Add Lecture to Timetable`,{lectureId:t.id,lectureCode:t.code,courseName:t.name,timetableId:r,source:`LectureDetail`}))},$=(e,t)=>{if(C===`idle`)return;let n=e?c.DELETE:c.ADD;y(`Update Wishlist`,{action:n,lectureId:t,source:`LectureDetail`}),nt({lectureId:t,mode:n})};return u(it,{direction:`column`,gap:12,align:`center`,justify:!V&&!W&&!A.length?`center`:`start`,children:K?d(ut,{direction:`column`,gap:16,align:`stretch`,justify:`flex-start`,children:[d(h,{direction:`row`,gap:8,align:`center`,justify:n?`space-between`:`center`,children:[n&&u(`div`,{style:{width:20}}),d(D,{type:`Bigger`,color:`Text.default`,children:[A.length,b(`timetable.numSelected`)]}),n&&u(w,{"aria-label":`Close selected items`,onClick:n,children:u(o,{size:20,color:m.colors.Text.default,children:u(E,{})})})]}),A.map(e=>{let{title:t,description:n,colorIndex:r}=e.kind===v.LECTURE?{title:`${e.data.name} ${e.data.subtitle}`,colorIndex:e.data.courseId,description:d(f,{children:[e.data.professors[0]?.name,` `,e.data.professors.length>1?`${b(`common.professors.over`)} ${e.data.professors.length-1}${b(`common.professors.people`)} `:` `,`| `,e.data.department.name,` |`,` `,e.data.credit,b(`common.credit`)]})}:{title:e.data.block_name,colorIndex:e.data.id,description:e.data.place};return d(dt,{"data-timetable-item-key":g(e),direction:`row`,gap:12,align:`center`,children:[u(o,{size:14,color:q.at(r%q.length),children:u(ce,{})}),d(h,{direction:`column`,gap:4,flex:`1 1 auto`,children:[u(D,{type:`BigBold`,color:`Text.default`,children:t}),u(D,{type:`Small`,color:`Text.dark`,children:n})]})]},g(e))})]}):V?d(f,{children:[d(ot,{direction:`column`,gap:2,align:`center`,justify:`center`,children:[d(h,{direction:`row`,align:`center`,gap:8,justify:n?`space-between`:`center`,style:{width:`100%`},children:[n&&u(`div`,{style:{flex:`0 0 36px`}}),u(D,{type:`Bigger`,color:`Text.default`,children:V.name+V.subtitle}),n&&u(w,{"aria-label":b(`common.search.close`),onClick:n,children:u(o,{size:20,color:m.colors.Text.default,children:u(E,{})})})]}),u(D,{type:`Big`,color:`Text.default`,children:V.code+` `+(V.classNo===``?``:`(${V.classNo})`)})]}),d(h,{direction:`row`,gap:8,justify:`flex-end`,style:{width:`100%`},children:[u(ct,{to:`/dictionary?courseId=${V.courseId}`,children:u(D,{type:`Normal`,color:`Highlight.default`,style:{cursor:`pointer`},children:b(`header.dictionary`)})}),u(lt,{href:function(e,t,n){return`${et}?link=estblSubjt&params=${btoa(JSON.stringify({syy:String(t),smtDivCd:String(n),subjtCd:e,syllabusOpenYn:`0`}))}`}(V.code,F,R),rel:`noopener noreferrer`,target:`_blank`,children:u(D,{type:`Normal`,color:`Highlight.default`,style:{cursor:`pointer`},children:b(`header.syllabus`)})})]}),d(at,{direction:`column`,gap:10,align:`center`,children:[u(tt,{selectedLecture:V,metrics:a?`course`:`enrollment`}),u(le,{averageGrade:V.averageGrade/3,averageLoad:V.averageLoad/3,averageSpeech:V.averageSpeech/3,reviewCount:void 0,labels:{grade:b(`common.grade`),load:b(`common.load`),speech:b(`common.speech`)},fluid:!0})]}),u(k,{}),(C!==`idle`||a)&&d(f,{children:[C===`loading`&&!a?u(H,{}):u(de,{lectureId:V.id,delayMs:U?1e3:0},V.id),u(k,{})]}),u(at,{ref:en,direction:`column`,gap:10,flex:`1 1 auto`,children:u(rt,{selectedCourseId:V.courseId,selectedProfessorId:V.professors[0]?.id??-1},V.id)}),n&&!a&&d(st,{direction:`row`,gap:12,justify:`flex-end`,children:[C===`success`&&d(O,{onClick:()=>{$(J.includes(V.id),V.id),n()},children:[u(o,{size:15,children:u(oe,{})}),u(D,{type:`NormalBold`,children:J.includes(V.id)?b(`timetable.removeFromWishlist`):b(`timetable.addToWishlist`)})]}),(r!=null||C===`idle`)&&(ee(i,V.id)?d(O,{type:`selected`,onClick:()=>{t&&t(V.id),n()},children:[u(o,{size:15,children:u(E,{})}),u(D,{type:`NormalBold`,children:b(`timetable.removeFromTimetable`)})]}):d(O,{type:`selected`,onClick:()=>{Q(V),n()},children:[u(o,{size:15,children:u(se,{})}),u(D,{type:`NormalBold`,children:b(`timetable.addToTimetable`)})]}))]})]}):W?u(L,{block:W,timetableName:M}):a?u(D,{type:`Normal`,color:`Text.placeholder`,children:b(`friends.selectLecture`)}):u(ae,{})})},Q=m.div`
    display: inline-flex;
    padding: 5px 12px;
    justify-content: center;
    align-items: center;
    border-top-right-radius: 12px;
    border-top-left-radius: 12px;
    font-size: 14px;
    line-height: 17.5px;
    font-weight: 400;
`,$={default:m(Q)`
    color: ${({theme:e})=>e.colors.Text.lighter};
    background-color: ${({theme:e})=>e.colors.Background.Tab.dark};
    cursor: pointer;

    &:hover {
        background-color: ${({theme:e})=>e.colors.Background.Tab.darker};
    }
`,selected:m(Q)`
    color: ${({theme:e})=>e.colors.Highlight.default};
    background-color: ${({theme:e})=>e.colors.Background.Section.default};
    cursor: pointer;
`},tn=m.div`
    width: 100%;
    height: 100%;
    justify-content: center;
    align-items: center;
    gap: 6px;
    display: inline-flex;
    white-space: nowrap;
`,nn=({type:e=`default`,children:t=void 0,buttonRef:n,...r})=>{let i=$[e];return u(i,{ref:n,...r,onClick:r.onClick,children:u(tn,{children:t})})};export{L as a,G as i,en as n,N as o,K as r,M as s,nn as t};
//# sourceMappingURL=TabButton-BOT5KXoH.js.map