(function(){try{var e=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{};e.SENTRY_RELEASE={id:`6abe8bcb35ca0bbc4fa9d940a7a162c4502c308c`};var t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`31838d01-7274-4022-9fd6-b97661eb0914`,e._sentryDebugIdIdentifier=`sentry-dbid-31838d01-7274-4022-9fd6-b97661eb0914`)}catch{}})();import{I as e,ct as t,dt as n,t as r}from"./jsx-runtime-Bx1-Jmht.js";import{t as i}from"./lib-F2hQGRkw.js";import{D as a,T as o,h as s,l as c,t as l}from"./useAPI-C3oCyJ92.js";import{n as u,r as d,t as f,u as p}from"./emotion-react-jsx-runtime.browser.esm-CTpzNsbg.js";import{n as m,t as h}from"./FlexWrapper-R9gvazl_.js";import{A as g,D as _,O as ee,S as v,et as te,f as ne,i as re,y}from"./axios-DjoAt_7R.js";import{n as b,r as x,t as ie}from"./Credits-B63y9BHu.js";import{n as S}from"./useTranslation-BUCYimMC.js";import{n as C}from"./TextInput-5KbinjTF.js";import{t as w}from"./IconButton-ySm-KFWr.js";import{t as T}from"./LoadingCircle-BoVICFrO.js";import{t as E}from"./Close-B8NhbZg-.js";import{t as D}from"./Typography-Ae9LM1Dh.js";import{t as O}from"./Button-CWZjUlqj.js";import{t as k}from"./StyledDivider-za9P63Hn.js";import{i as ae,t as A}from"./ReviewBlock-DFiMrXMB.js";import{t as oe}from"./Add-CKuZh8V5.js";import{n as se,t as ce}from"./ReviewScoreSummary-Dby3AyHP.js";import{n as le}from"./CustomTimeTableGrid-B--3aOJf.js";var j=n(r(),1),ue=a(j.jsx(`path`,{d:`M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z`}),`Star`),M=a(j.jsx(`path`,{d:`m22 9.24-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28z`}),`StarBorder`),N=n(t(),1),P=m(h)`
    color: ${({theme:e})=>e.colors.Text.default};
    width: 100%;
    height: 100%;
    min-height: 0;
    overflow-y: auto;
    overflow-wrap: anywhere;
`,F=m(D)`
    flex-shrink: 0;
    min-width: 3em;
    white-space: nowrap;
`;function I({block:e,timetableName:t,onClose:n}){let{t:r}=S(),i=p();return d(P,{direction:`column`,gap:12,align:`stretch`,role:`region`,"aria-label":r(`friends.customBlockDetail`),children:[d(h,{direction:`row`,gap:8,justify:n?`space-between`:`center`,align:`center`,style:{textAlign:`center`},children:[n&&u(`div`,{style:{flex:`0 0 36px`}}),u(D,{type:`Bigger`,color:`Text.default`,children:e.block_name}),n&&u(w,{"aria-label":r(`common.search.close`),onClick:n,children:u(o,{size:20,color:i.colors.Text.default,children:u(E,{})})})]}),d(h,{direction:`row`,gap:10,align:`flex-start`,children:[u(F,{type:`NormalBold`,color:`Text.light`,children:r(`timetable.customBlock.timetable`)}),u(D,{type:`NormalMedium`,color:`Highlight.default`,children:t})]}),d(h,{direction:`row`,gap:10,align:`flex-start`,children:[u(F,{type:`NormalBold`,color:`Text.light`,children:r(`timetable.customBlock.time`)}),u(h,{direction:`column`,gap:8,align:`stretch`,flex:`1`,style:{minWidth:0},children:e.times.map((e,t)=>u(C,{timeFilter:e,setTimeFilter:void 0},t))})]}),d(h,{direction:`row`,gap:10,align:`flex-start`,children:[u(F,{type:`NormalBold`,color:`Text.light`,children:r(`timetable.customBlock.place`)}),u(D,{type:`Normal`,color:`Text.default`,children:e.place||`—`})]})]})}var L=m(h)`
    width: 100%;
    min-height: 135px;
    flex-shrink: 0;
`,R=m(h)`
    flex-wrap: wrap;
`,z=m(D)`
    min-height: 28px;
    padding: 5px 16px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    text-align: left;
`,B=m.button`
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
`;function V(){let{t:e}=S();return u(L,{direction:`column`,gap:24,align:`stretch`,"aria-busy":`true`,children:u(D,{type:`Small`,color:`Text.placeholder`,role:`status`,children:e(`friends.loadingOverlaps`)})})}function H({title:t,friends:n}){let{t:r}=S(),i=e();return d(h,{direction:`column`,gap:10,align:`stretch`,children:[u(D,{type:`NormalBold`,color:`Text.default`,children:t}),n.length?u(R,{direction:`row`,gap:6,children:n.map(e=>{let t=new URLSearchParams({friendId:String(e.id),year:String(e.timetable.year),semester:String(e.timetable.semester)});return u(B,{type:`button`,title:e.description,"aria-description":e.description,onClick:()=>i(`/friends?${t}`),children:u(D,{type:`Normal`,color:`Text.light`,children:e.name})},e.id)})}):u(z,{type:`Normal`,color:`Text.disable`,children:r(`friends.nobody`)})]})}function de({lectureId:e}){let{t}=S(),{query:n}=l(`GET`,`/friends/lectures/${e}/overlaps`,{});return n.isPending?u(V,{}):u(L,{direction:`column`,gap:24,align:`stretch`,children:n.isError?u(D,{type:`Small`,color:`Highlight.default`,role:`alert`,children:t(`friends.loadError`)}):d(f,{children:[u(H,{title:t(`friends.currentLectureFriends`),friends:(n.data?.sameLecture??[]).map(e=>({...e,description:t(`friends.sameLecture`)}))}),u(H,{title:t(`friends.pastLectureFriends`),friends:(n.data?.sameCourseOtherSemester??[]).map(e=>({...e,description:t(`friends.sameCourseOtherSemester`)}))})]})})}function U({status:e,currentTimetableId:t,hasOverlap:n}){return e!==`idle`&&t===null||n}var et=`https://erp.kaist.ac.kr/com/lgin/SsoCtr/initExtPageWork.do`;function W(e){return e.map(e=>e.name).join(`, `)}function G(e){let t={};return e.forEach(e=>{let n=e.buildingCode,r=e.roomName;n in t?t[n]&&!t[n].includes(r)&&(t[n]=t[n].concat(`, ${r}`)):t[n]=r}),Object.entries(t).map(([e,t])=>`(${e}) ${t}`).join(` / `)}var K=m(h)`
    width: 100%;
`,q=m(h)`
    width: 100%;
    max-width: 300px;
    padding: 10px;
`,J=m(h)`
    flex: 1 0 0;
`,Y=m(D)`
    white-space: nowrap;
`,tt=({selectedLecture:e,metrics:t=`enrollment`})=>{let{t:n}=S();if(!e)return null;let r=function(e,t){return t===0?`0.00:1`:e==null?`-`:`${(e/t).toFixed(2)}:1`}(e.numPeople,e.limitPeople);return d(f,{children:[d(K,{direction:`column`,gap:8,children:[d(h,{direction:`row`,gap:6,children:[u(Y,{type:`NormalBold`,color:`Text.default`,children:n(`common.search.type`)}),u(D,{type:`Normal`,color:`Text.default`,children:e?.type})]}),d(h,{direction:`row`,gap:6,children:[u(Y,{type:`NormalBold`,color:`Text.default`,children:n(`common.search.department`)}),u(D,{type:`Normal`,color:`Text.default`,children:e?.department.name})]}),d(h,{direction:`row`,gap:6,children:[u(Y,{type:`NormalBold`,color:`Text.default`,children:n(`common.professor`)}),u(D,{type:`Normal`,color:`Text.default`,children:W(e?.professors||[])})]}),d(h,{direction:`row`,gap:6,children:[u(Y,{type:`NormalBold`,color:`Text.default`,children:n(`common.room`)}),u(D,{type:`Normal`,color:`Text.default`,children:G(e?.classes||[])})]}),d(h,{direction:`row`,gap:6,children:[u(Y,{type:`NormalBold`,color:`Text.default`,children:n(`common.limit`)}),u(D,{type:`Normal`,color:`Text.default`,children:e?.limitPeople})]}),d(h,{direction:`row`,gap:6,children:[u(Y,{type:`NormalBold`,color:`Text.default`,children:n(`common.exam`)}),u(D,{type:`Normal`,color:`Text.default`,children:(e?.examTimes||[]).slice().sort((e,t)=>{let n=e.day,r=t.day;return n===r?e.begin-t.begin:n-r}).map(e=>e.str).join(` / `)})]})]}),u(q,{direction:`row`,gap:0,justify:`space-around`,align:`center`,children:(t===`course`?[[e.classDuration,n(`common.numClasses`)],[e.expDuration,n(`common.numLabs`)],e.creditAU?[e.creditAU,`AU`]:[e.credit,n(`common.credit`)]]:[[e.isEnglish?`Eng`:`한`,n(`common.language`)],[e.credit,n(`common.credit`)],[r,n(`timetable.competitionRate`)]]).map(([e,t],n)=>d(J,{direction:`column`,gap:0,align:`center`,children:[u(D,{type:`Bigger`,color:`Text.default`,children:e}),u(D,{type:`Smaller`,color:`Text.default`,children:t})]},n))})]})},X=m(D)`
    width: 100%;
    flex-grow: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 12px 0;
    text-align: center;
    word-break: keep-all;
`,nt=({selectedCourseId:e,selectedProfessorId:t})=>{let{t:n}=S(),[r,i]=N.useState(!1),{query:a,setParams:o,data:c}=b(`GET`,`/reviews`,{infinites:[`reviews`],limit:20}),{ref:l,inView:p}=x({threshold:0});return N.useEffect(()=>{i(!1);let n=setTimeout(()=>{o({mode:s.DEFAULT,courseId:e??void 0,professorId:t??void 0}),i(!0)},1e3);return()=>clearTimeout(n)},[e,t]),N.useEffect(()=>{p&&a.hasNextPage&&!a.isFetchingNextPage&&a.fetchNextPage()},[p,a]),!c||!r?u(T,{}):d(f,{children:[a.isSuccess&&c.reviews.length===0&&u(X,{type:`Bigger`,color:`Text.placeholder`,role:`status`,children:n(`common.review.empty`)}),c.reviews.map(e=>u(A,{review:e,linkToDictionary:!0},e.id)),a.hasNextPage&&u(T,{ref:l})]})},rt=m(h)`
    width: 100%;
    height: 100%;
    overflow-x: hidden;
    overflow-y: auto;

    scrollbar-width: none;
    &::-webkit-scrollbar {
        display: none;
    }
`,Z=m(h)`
    width: 100%;
`,it=m(h)`
    width: 100%;
    position: sticky;
    top: 0;
    background-color: ${({theme:e})=>e.colors.Background.Section.default};
    z-index: 10;
    padding-bottom: 10px;
    text-align: center;
`,at=m(h)`
    position: sticky;
    bottom: 0;
    width: 100%;
    padding: 12px 0;
    background-color: ${({theme:e})=>e.colors.Background.Section.default};
    margin-top: auto;
    z-index: 20;
`,ot=m(i)`
    text-decoration: none;
`,st=m.a`
    text-decoration: none;
`,ct=m(h)`
    width: 100%;
    text-align: center;
`,lt=m(h)`
    padding: 12px 16px;
    background-color: ${({theme:e})=>e.colors.Background.Block.default};
    border-radius: 12px;
    box-shadow: ${({theme:e})=>e.elevation.low};
`,ut=({addLectures:e,removeLectures:t,onMobileModalClose:n,currentTimetableId:r,timetableItems:i=[],readOnlySelection:a})=>{let s=te(),m=p(),{t:b}=S(),{user:x,status:C}=re(),T=v(e=>e.selectedItems),A=a?[]:T,j=v(e=>e.hoveredItems),ue=v(e=>e.currentTimetableName),M=v(e=>e.year),P=a?.year??M,F=v(e=>e.semesterEnum),L=a?.semester??F,R=A.length===1?A[0]:void 0,z=j.length===1?j[0]:void 0,B=a?a.lecture:R?.kind===g.LECTURE?R.data:A.length===0&&z?.kind===g.LECTURE?z.data:null,H=!a&&A.length===0&&z?.kind===g.CUSTOM?z.data:null,W=A.length>1||R!==void 0&&R.kind!==g.LECTURE,G=le(m.colors.Tile.TimeTable.default),[K,q]=N.useState([]),{query:J,setParams:Y}=l(`GET`,`/users/${x?.id}/wishlist`,{enabled:!a&&C===`success`&&P!==-1});N.useEffect(()=>{a||P===-1||Y({year:P,semester:L})},[P,L,r]),N.useEffect(()=>{J.data&&q(J.data.courses.flatMap(e=>e.lectures).map(e=>e.id))},[J.data]);let{requestFunction:X}=l(`PATCH`,`/users/${x?.id}/wishlist`,{onSuccess:()=>{x&&s.invalidateQueries({queryKey:[ne.userWishlist(x.id)]})}}),ut=N.useRef(null),Q=t=>{let n=i.some(e=>ee(e,{kind:g.LECTURE,data:t}));U({status:C,currentTimetableId:r??null,hasOverlap:n})?n&&alert(b(`timetable.addLectureConflict`)):(e?.([t]),y(`Add Lecture to Timetable`,{lectureId:t.id,lectureCode:t.code,courseName:t.name,timetableId:r,source:`LectureDetail`}))},$=(e,t)=>{if(C===`idle`)return;let n=e?c.DELETE:c.ADD;y(`Update Wishlist`,{action:n,lectureId:t,source:`LectureDetail`}),X({lectureId:t,mode:n})};return u(rt,{direction:`column`,gap:12,align:`center`,justify:!B&&!H&&!A.length?`center`:`start`,children:W?d(ct,{direction:`column`,gap:16,align:`stretch`,justify:`flex-start`,children:[d(h,{direction:`row`,gap:8,align:`center`,justify:n?`space-between`:`center`,children:[n&&u(`div`,{style:{width:20}}),d(D,{type:`Bigger`,color:`Text.default`,children:[A.length,b(`timetable.numSelected`)]}),n&&u(w,{"aria-label":`Close selected items`,onClick:n,children:u(o,{size:20,color:m.colors.Text.default,children:u(E,{})})})]}),A.map(e=>{let{title:t,description:n,colorIndex:r}=e.kind===g.LECTURE?{title:`${e.data.name} ${e.data.subtitle}`,colorIndex:e.data.courseId,description:d(f,{children:[e.data.professors[0]?.name,` `,e.data.professors.length>1?`${b(`common.professors.over`)} ${e.data.professors.length-1}${b(`common.professors.people`)} `:` `,`| `,e.data.department.name,` |`,` `,e.data.credit,b(`common.credit`)]})}:{title:e.data.block_name,colorIndex:e.data.id,description:e.data.place};return d(lt,{"data-timetable-item-key":_(e),direction:`row`,gap:12,align:`center`,children:[u(o,{size:14,color:G.at(r%G.length),children:u(se,{})}),d(h,{direction:`column`,gap:4,flex:`1 1 auto`,children:[u(D,{type:`BigBold`,color:`Text.default`,children:t}),u(D,{type:`Small`,color:`Text.dark`,children:n})]})]},_(e))})]}):B?d(f,{children:[d(it,{direction:`column`,gap:2,align:`center`,justify:`center`,children:[d(h,{direction:`row`,align:`center`,gap:8,justify:n?`space-between`:`center`,style:{width:`100%`},children:[n&&u(`div`,{style:{flex:`0 0 36px`}}),u(D,{type:`Bigger`,color:`Text.default`,children:B.name+B.subtitle}),n&&u(w,{"aria-label":b(`common.search.close`),onClick:n,children:u(o,{size:20,color:m.colors.Text.default,children:u(E,{})})})]}),u(D,{type:`Big`,color:`Text.default`,children:B.code+` `+(B.classNo===``?``:`(${B.classNo})`)})]}),d(h,{direction:`row`,gap:8,justify:`flex-end`,style:{width:`100%`},children:[u(ot,{to:`/dictionary?courseId=${B.courseId}`,children:u(D,{type:`Normal`,color:`Highlight.default`,style:{cursor:`pointer`},children:b(`header.dictionary`)})}),u(st,{href:function(e,t,n){return`${et}?link=estblSubjt&params=${btoa(JSON.stringify({syy:String(t),smtDivCd:String(n),subjtCd:e,syllabusOpenYn:`0`}))}`}(B.code,P,L),rel:`noopener noreferrer`,target:`_blank`,children:u(D,{type:`Normal`,color:`Highlight.default`,style:{cursor:`pointer`},children:b(`header.syllabus`)})})]}),d(Z,{direction:`column`,gap:10,align:`center`,children:[u(tt,{selectedLecture:B,metrics:a?`course`:`enrollment`}),u(ce,{averageGrade:B.averageGrade/3,averageLoad:B.averageLoad/3,averageSpeech:B.averageSpeech/3,reviewCount:void 0,labels:{grade:b(`common.grade`),load:b(`common.load`),speech:b(`common.speech`)},fluid:!0})]}),u(k,{}),(C!==`idle`||a)&&d(f,{children:[C===`loading`&&!a?u(V,{}):u(de,{lectureId:B.id}),u(k,{})]}),u(Z,{ref:ut,direction:`column`,gap:10,flex:`1 1 auto`,children:u(nt,{selectedCourseId:B.courseId,selectedProfessorId:B.professors[0]?.id??-1},B.id)}),n&&!a&&d(at,{direction:`row`,gap:12,justify:`flex-end`,children:[C===`success`&&d(O,{onClick:()=>{$(K.includes(B.id),B.id),n()},children:[u(o,{size:15,children:u(ae,{})}),u(D,{type:`NormalBold`,children:K.includes(B.id)?b(`timetable.removeFromWishlist`):b(`timetable.addToWishlist`)})]}),(r!=null||C===`idle`)&&(i.some(e=>e.kind===g.LECTURE&&e.data.id===B.id)?d(O,{type:`selected`,onClick:()=>{t&&t(B.id),n()},children:[u(o,{size:15,children:u(E,{})}),u(D,{type:`NormalBold`,children:b(`timetable.removeFromTimetable`)})]}):d(O,{type:`selected`,onClick:()=>{Q(B),n()},children:[u(o,{size:15,children:u(oe,{})}),u(D,{type:`NormalBold`,children:b(`timetable.addToTimetable`)})]}))]})]}):H?u(I,{block:H,timetableName:ue}):a?u(D,{type:`Normal`,color:`Text.placeholder`,children:b(`friends.selectLecture`)}):u(ie,{})})},Q=m.div`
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
`},dt=m.div`
    width: 100%;
    height: 100%;
    justify-content: center;
    align-items: center;
    gap: 6px;
    display: inline-flex;
    white-space: nowrap;
`,en=({type:e=`default`,children:t=void 0,buttonRef:n,...r})=>{let i=$[e];return u(i,{ref:n,...r,onClick:r.onClick,children:u(dt,{children:t})})};export{I as a,U as i,ut as n,M as o,W as r,ue as s,en as t};
//# sourceMappingURL=TabButton-DAil9nuD.js.map