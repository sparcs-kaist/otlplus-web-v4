(function(){try{var e=typeof window<`u`?window:typeof global<`u`?global:typeof globalThis<`u`?globalThis:typeof self<`u`?self:{};e.SENTRY_RELEASE={id:`33e2e88f39aa570570732ab64cbb321695b7f5a6`};var t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`1f3e69d1-8a39-4d6e-9641-212e9f8ebd28`,e._sentryDebugIdIdentifier=`sentry-dbid-1f3e69d1-8a39-4d6e-9641-212e9f8ebd28`)}catch{}})();import{n as e,s as t,t as n}from"./jsx-runtime-CKHiCMdP.js";import{A as r}from"./chunk-62JRHF6Z-BQcdSbIj.js";import{l as i,n as a,r as o,t as s}from"./emotion-react-jsx-runtime.browser.esm-BL7pWMu_.js";import{n as c,t as l}from"./FlexWrapper-ztK-XALD.js";import{n as u}from"./emotion-react.browser.esm-UfJnFVVi.js";import{M as d,i as f,j as p,y as m}from"./axios-go00-wkr.js";import{h,t as g}from"./useAPI-BKGIxaia.js";import{n as _,r as v,t as y}from"./Credits-B6PnC3N5.js";import{r as b,t as x}from"./Icon-Dq_QRhsN.js";import{t as S}from"./Trans-Bk9sIyzS.js";import{t as C}from"./useTranslation-ZWg09jB4.js";import{t as w}from"./Typography-BZ2zHdFr.js";import{t as T}from"./media-DC5P_vsq.js";import{t as E}from"./handleLoginLogout-BMfWIoke.js";import{t as D}from"./useIsDevice-0BkbSKV7.js";import"./themes-BzQdY83x.js";import{t as O}from"./Widget-BEKYPWuJ.js";import{t as k}from"./Lock-Dld-SH-p.js";import{t as A}from"./Line-CL_fpN1j.js";import{t as j}from"./LoadingCircle-Ce-c1-DV.js";import{n as M,r as ee,t as te}from"./ScrollableDropdown-DteWK2RG.js";import{i as ne,r as re,t as N}from"./ReviewBlock-DI8YUZ5p.js";import{t as P}from"./ReviewWritingBlock-BYr4BYjw.js";var F=t(e()),I=c.div`
    width: 200px;
    flex-shrink: 1;
    position: relative;
    user-select: none;
`,L=c(l)`
    padding: 5px 8px;
    color: ${({theme:e})=>e.colors.Text.default};
    background-color: ${({theme:e})=>e.colors.Background.Block.default};
    border-radius: 6px;
    height: 50px;
    cursor: pointer;
`,R=c.div`
    position: absolute;
    top: 50px;
    left: 0;
    width: 100%;
    max-height: 250px;
    overflow-y: auto;
    background-color: ${({theme:e})=>e.colors.Background.Block.default};
    border: 1px solid ${({theme:e})=>e.colors.Line.default};
    border-radius: 6px;
    z-index: 100;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);

    &::-webkit-scrollbar {
        width: 0;
    }
`,z=c(w)`
    padding: 4px 12px;
    background-color: ${({theme:e})=>e.colors.Background.Block.default};
    border-top: 1px solid ${({theme:e})=>e.colors.Line.default};
    border-bottom: 1px solid ${({theme:e})=>e.colors.Line.default};

    &:first-of-type {
        border-top: none;
    }
`,B=c(l)`
    padding: 11px 12px;
    cursor: pointer;
    background-color: ${({theme:e,selected:t})=>t?e.colors.Background.Section.transparent:e.colors.Background.Section.default};
    color: ${({theme:e,selected:t})=>t?e.colors.Highlight.default:e.colors.Text.default};

    &:hover {
        background-color: ${({theme:e})=>e.colors.Background.Block.default};
    }
`;function V({lecturesWrap:e,selectedLecture:t,setSelectedLecture:n,setSelectedLectureIndex:r}){let{t:i}=C(),[s,c]=(0,F.useState)(!1),[u,f]=(0,F.useState)(``),p=(0,F.useRef)(null);(0,F.useEffect)(()=>{if(!e)return;let n=``;for(let r of e){for(let e of r.lectures)if(t&&e.lectureId===t.lectureId){n=e.code;break}if(n)break}f(n)},[t,e]),(0,F.useEffect)(()=>{let e=e=>{p.current&&!p.current.contains(e.target)&&c(!1)};return document.addEventListener(`mousedown`,e),()=>{document.removeEventListener(`mousedown`,e)}},[]);let m=(e,t,i,a,o)=>{n({name:i.name,lectureId:i.lectureId,courseId:i.courseId,professors:i.professors,year:a,semester:o}),r?.([e,t]),c(!1),f(i.code)};return o(I,{ref:p,children:[o(L,{onClick:()=>c(!s),direction:`row`,gap:0,justify:`center`,align:`center`,children:[t?o(l,{direction:`column`,gap:0,align:`center`,children:[a(w,{type:`NormalBold`,children:t?.name}),a(w,{type:`Normal`,children:u})]}):a(w,{type:`Big`,color:`Text.placeholder`,children:i(`writeReviews.mySummary.selectPlaceholder`)}),o(l,{direction:`column`,gap:0,style:{position:`absolute`,right:`8px`},children:[a(x,{size:14,children:a(ee,{})}),a(x,{size:14,children:a(M,{})})]})]}),s&&e&&a(R,{children:e.map((e,n)=>o(F.Fragment,{children:[o(z,{type:`NormalMedium`,color:`Text.placeholder`,children:[e.year,` `,d(e.semester)]}),e.lectures.map((r,i)=>{let s=t?.lectureId===r.lectureId&&t?.year===e.year&&t?.semester===e.semester;return o(B,{selected:s,onClick:()=>m(n,i,r,e.year,e.semester),direction:`row`,gap:8,children:[a(w,{type:`Small`,color:`Text.default`,children:r.code}),a(w,{type:`Small`,children:r.name})]},r.lectureId)})]},`${e.year}-${e.semester}`))})]})}function H({totalLectures:e,reviewedLectures:t,totalLikes:n}){let r=D(`mobile`),{t:i}=C();return o(l,{direction:`column`,align:`center`,gap:10,children:[!r&&a(w,{type:`Big`,color:`Text.default`,children:i(`writeReviews.mySummary.title`)}),o(l,{direction:`row`,align:`center`,gap:r?18:48,children:[o(l,{direction:`column`,align:`center`,gap:2,children:[o(l,{direction:`row`,align:`flex-end`,gap:0,children:[a(w,{type:`BiggerBold`,color:`Text.default`,children:t}),o(w,{type:`SmallBold`,color:`Text.default`,children:[`/`,e]})]}),a(w,{type:`Smaller`,color:`Text.default`,children:i(`writeReviews.mySummary.written`)})]}),o(l,{direction:`column`,align:`center`,gap:2,children:[a(l,{direction:`row`,align:`flex-end`,gap:0,children:a(w,{type:`BiggerBold`,color:`Text.default`,children:n})}),a(w,{type:`Smaller`,color:`Text.default`,children:i(`writeReviews.mySummary.likes`)})]})]})]})}var U=e=>u`
    background: ${e.colors.Background.Block.highlight};
    cursor: pointer;
`,W=e=>u`
    background: ${e.colors.Background.Block.darker};
`,G=c(l)`
    background: ${({theme:e})=>e.colors.Background.Block.default};
    border-radius: 5px;
    opacity: ${({written:e,isSelected:t})=>t?1:e?.3:1};
    text-align: center;

    ${({theme:e,isHovered:t})=>t&&U(e)};
    ${({theme:e,isSelected:t})=>t&&W(e)};
`;function K({lecture:e,isSelected:t,written:n}){let{status:r}=f(),[i,s]=(0,F.useState)(!1);return o(G,{direction:`column`,align:`center`,gap:2,padding:`8px 10px`,isHovered:i,isSelected:t,written:n,onMouseOver:()=>{r!==`idle`&&s(!0)},onMouseLeave:()=>{r!==`idle`&&s(!1)},children:[o(l,{direction:`row`,gap:8,justify:n?`space-between`:`center`,align:`center`,style:{width:`100%`},children:[n&&a(`div`,{style:{width:`37px`}}),a(w,{type:`NormalBold`,color:`Text.default`,children:e.name}),n&&a(w,{type:`Smaller`,color:`Text.lighter`,children:`작성 완료`})]}),a(w,{type:`Normal`,color:`Text.default`,children:e.code})]})}function q(e,t,n,r){return e.courseId===t.courseId&&n===t.year&&r===t.semester}function J({lectureWrapIndex:e,lecturesWrap:t,selectedLecture:n,setSelectedLecture:r,setSelectedLectureIndex:i,last:s}){let{status:c}=f();return o(l,{direction:`column`,align:`stretch`,justify:`stretch`,gap:10,children:[o(w,{type:`NormalBold`,color:`Text.default`,children:[t.year,` `,d(t.semester)]}),a(l,{direction:`column`,align:`stretch`,justify:`stretch`,gap:8,children:t.lectures.map((o,s)=>a(l,{direction:`column`,gap:0,align:`stretch`,justify:`stretch`,onClick:()=>{if(c===`idle`)return;if(n&&q(o,n,t.year,t.semester)){r(null),i(null);return}let{name:a,courseId:l,professors:u}=o,{year:d,semester:f}=t;r({name:a,courseId:l,lectureId:o.lectureId,professors:u,year:d,semester:f}),i([e,s])},children:a(K,{lecture:o,isSelected:n?q(o,n,t.year,t.semester):!1,written:o.written},s)},s))}),!s&&a(A,{height:2,color:`Line.divider`})]})}var Y=(0,F.memo)(J),X=c(l)`
    min-height: 0;
    overflow: ${({scrollLock:e})=>e?`hidden`:`auto`};
    scrollbar-width: none;
    &::-webkit-scrollbar {
        display: none;
    }
`,ie=c(O)`
    width: 288px;
    flex: 0 0 auto;
    padding: 16px;

    ${T.tablet} {
        min-width: 240px;
        flex-shrink: 1;
    }

    ${T.mobile} {
        width: 100%;
        padding: 8px 16px;
        box-shadow: 0 4px 3px -3px rgba(237, 140, 156, 0.8);
        min-height: 65px;
    }
`,ae=c(l)`
    filter: ${e=>e.blur?`blur(4px)`:`none`};
    width: 100%;
    height: 100%;
    user-select: ${e=>e.blur?`none`:`auto`};
`,oe=c(l)`
    width: 100%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 10;
`,se=c.div`
    width: 50px;
    height: 50px;
    border-radius: 100%;
    border: 2px solid ${({theme:e})=>e.colors.Highlight.default};
    padding: 8px;
`,ce=c.div`
    padding: 8px 20px;
    border-radius: 20px;
    background-color: ${({theme:e})=>e.colors.Background.Button.highlight};
    cursor: pointer;
    user-select: none;

    &:hover {
        background-color: ${({theme:e})=>e.colors.Background.Button.highlightDark};
    }
`;function le({selectedLecture:e,setSelectedLecture:t}){let n=D(`mobile`),r=i(),{user:c,status:l}=f(),{query:u}=g(`GET`,`/users/${c?.id}/lectures`,{enabled:l===`success`}),[d,p]=(0,F.useState)(null);(0,F.useEffect)(()=>{if(!u.isLoading&&u.data&&u.data.lecturesWrap.length>0){let e=u.data.lecturesWrap[d?.[0]??0],n=e?.lectures[d?.[1]??0];e&&n&&t({name:n.name,lectureId:n.lectureId,courseId:n.courseId,professors:n.professors,year:e.year,semester:e.semester})}},[u.data]);let m={year:2026,semester:1,lectures:Array(30).fill({courseId:1,lectureId:1,name:`전산기조직개론`,code:`CS311`,professors:[],written:!1})};return a(ie,{borderRadius:12,direction:`column`,gap:0,children:l===`loading`?a(j,{}):o(s,{children:[l===`idle`&&o(oe,{direction:n?`row`:`column`,gap:12,align:`center`,justify:n?`space-evenly`:`center`,children:[a(se,{children:a(x,{size:30,color:r.colors.Highlight.default,children:a(k,{})})}),a(ce,{onClick:E,children:a(w,{type:`BigBold`,color:`Highlight.default`,children:`로그인하러가기`})})]}),o(ae,{blur:l===`idle`,direction:n?`row`:`column`,align:n?`center`:`stretch`,justify:n?`space-between`:`stretch`,gap:12,children:[a(H,{totalLectures:u.data?u.data.totalLecturesCount:0,reviewedLectures:u.data?u.data.reviewedLecturesCount:0,totalLikes:u.data?u.data.totalLikesCount:0}),!n&&a(A,{height:2,color:`Line.divider`}),n?a(V,{lecturesWrap:u.data?.lecturesWrap,selectedLecture:e,setSelectedLecture:t,setSelectedLectureIndex:p}):a(X,{direction:`column`,align:`stretch`,gap:24,scrollLock:l===`idle`,children:l===`idle`?a(Y,{lectureWrapIndex:0,lecturesWrap:m,selectedLecture:null,setSelectedLecture:()=>{},setSelectedLectureIndex:()=>{},last:!0}):u.data?.lecturesWrap.map((n,r)=>a(Y,{lectureWrapIndex:r,lecturesWrap:n,selectedLecture:e,setSelectedLecture:t,setSelectedLectureIndex:p,last:r===u.data.lecturesWrap.length-1},r))})]})]})})}var Z={WRITE:`write`,RECENT_FEED:`recentFeed`,HALL_OF_FAME_FEED:`hallOfFameFeed`,LIKED:`liked`},ue=[Z.WRITE,Z.RECENT_FEED,Z.HALL_OF_FAME_FEED,Z.LIKED],de=c(l)`
    width: 225px;
    height: 36px;
`,fe=20;function pe(){let{t:e}=C(),{query:t}=g(`GET`,`/semesters`,{select:e=>({...e,semesters:e.semesters.filter(e=>e.year>=2013)})}),{query:n,setParams:r,data:i}=_(`GET`,`/reviews`,{infinites:[`reviews`],limit:fe}),{ref:c,inView:u}=v({threshold:0});(0,F.useEffect)(()=>{u&&n.hasNextPage&&!n.isFetchingNextPage&&n.fetchNextPage()},[u]);let[f,m]=(0,F.useState)(0);return(0,F.useEffect)(()=>{r({mode:h.HALL_OF_FAME})},[]),(0,F.useEffect)(()=>{if(f===0){r({mode:h.HALL_OF_FAME});return}r({mode:h.HALL_OF_FAME,year:t.data?.semesters[f-1]?.year??2025,semester:t.data?.semesters[f-1]?.semester??p.SPRING})},[f]),o(l,{direction:`column`,align:`stretch`,gap:12,children:[o(l,{direction:`row`,align:`center`,gap:8,children:[a(w,{type:`NormalBold`,color:`Text.default`,children:e(`common.year`)}),a(de,{direction:`row`,gap:0,children:a(te,{options:[e(`writeReviews.hallOfFameFeed.total`)].concat(t.data?.semesters?t.data.semesters.map(e=>`${e.year} ${d(e.semester)}`):[]),selectedOption:f,setSelectedOption:m})})]}),n.isLoading?a(j,{}):o(s,{children:[o(l,{direction:`column`,align:`center`,gap:12,children:[a(w,{type:`NormalBold`,color:`Text.default`,children:f===0?e(`writeReviews.hallOfFameFeed.total`):a(S,{i18nKey:`writeReviews.hallOfFameFeed.title`,values:{year:t.data?.semesters[f-1]?.year??``,semester:t.data?.semesters[f-1]?.semester?d(t.data.semesters[f-1]?.semester):``},components:{space:a(s,{children:`\xA0`})}})}),o(l,{direction:`column`,align:`center`,gap:0,children:[a(w,{type:`Bigger`,color:`Text.default`,children:i?.reviews.length}),a(w,{type:`Smaller`,color:`Text.default`,children:e(`writeReviews.hallOfFameFeed.total`)})]})]}),o(l,{direction:`column`,align:`stretch`,gap:12,children:[i?.reviews.map(e=>a(N,{review:e},e.id)),n.hasNextPage&&a(j,{ref:c})]})]})]})}function me(){let{t:e}=C(),{user:t,status:n}=f(),{query:r,setParams:i}=g(`GET`,`/users/${t?.id}/reviews/liked`,{enabled:n===`success`});return(0,F.useEffect)(()=>{t!==null&&i({userId:t.id})},[n]),o(l,{direction:`column`,align:`stretch`,gap:12,children:[a(l,{direction:`column`,align:`center`,gap:12,children:a(w,{type:`NormalBold`,color:`Text.default`,children:e(`writeReviews.likedReviews.title`)})}),r.isLoading?a(j,{}):a(l,{direction:`column`,align:`stretch`,gap:12,children:r.data?.reviews.map(e=>a(N,{review:e},e.id))})]})}function he(){let{t:e}=C(),{query:t,setParams:n,data:r}=_(`GET`,`/reviews`,{infinites:[`reviews`],initialOffset:0,limit:10}),{ref:i,inView:s}=v({threshold:0});return(0,F.useEffect)(()=>{s&&t.hasNextPage&&!t.isFetchingNextPage&&t.fetchNextPage()},[s]),(0,F.useEffect)(()=>{n({mode:h.RECENT})},[]),o(l,{direction:`column`,align:`stretch`,gap:12,children:[a(l,{direction:`column`,align:`center`,gap:12,children:a(w,{type:`NormalBold`,color:`Text.default`,children:e(`writeReviews.tabs.recentFeed`)})}),t.isLoading?a(j,{}):o(l,{direction:`column`,align:`stretch`,gap:12,children:[r?.reviews.map(e=>a(N,{review:e},e.id)),t.hasNextPage&&a(j,{ref:i})]})]})}var Q=t(n(),1),ge=b((0,Q.jsx)(`path`,{d:`M3 17.25V21h3.75L17.81 9.94l-3.75-3.75zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75z`}),`Edit`),_e=b((0,Q.jsx)(`path`,{d:`m14.06 9.02.92.92L5.92 19H5v-.92zM17.66 3c-.25 0-.51.1-.7.29l-1.83 1.83 3.75 3.75 1.83-1.83c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z`}),`EditOutlined`),ve=b((0,Q.jsx)(`path`,{d:`M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H7v2h10v-2h-4v-3.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2M5 8V7h2v3.82C5.84 10.4 5 9.3 5 8m14 0c0 1.3-.84 2.4-2 2.82V7h2z`}),`EmojiEvents`),ye=b((0,Q.jsx)(`path`,{d:`M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H7v2h10v-2h-4v-3.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2M5 8V7h2v3.82C5.84 10.4 5 9.3 5 8m7 6c-1.65 0-3-1.35-3-3V5h6v6c0 1.65-1.35 3-3 3m7-6c0 1.3-.84 2.4-2 2.82V7h2z`}),`EmojiEventsOutlined`),be=b((0,Q.jsx)(`path`,{d:`M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67M11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8`}),`Whatshot`),xe=b((0,Q.jsx)(`path`,{d:`M11.57 13.16c-1.36.28-2.17 1.16-2.17 2.41 0 1.34 1.11 2.42 2.49 2.42 2.05 0 3.71-1.66 3.71-3.71 0-1.07-.15-2.12-.46-3.12-.79 1.07-2.2 1.72-3.57 2M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67M12 20c-3.31 0-6-2.69-6-6 0-1.53.3-3.04.86-4.43 1.01 1.01 2.41 1.63 3.97 1.63 2.66 0 4.75-1.83 5.28-4.43C17.34 8.97 18 11.44 18 14c0 3.31-2.69 6-6 6`}),`WhatshotOutlined`),Se={[Z.WRITE]:_e,[Z.RECENT_FEED]:xe,[Z.HALL_OF_FAME_FEED]:ye,[Z.LIKED]:re},Ce={[Z.WRITE]:ge,[Z.RECENT_FEED]:be,[Z.HALL_OF_FAME_FEED]:ve,[Z.LIKED]:ne},we=({theme:e})=>u`
    background: ${e.colors.Background.Section.default};
    color: ${e.colors.Highlight.default};

    &:hover {
        background: ${e.colors.Background.Section.default};
    }
`,Te=c(l)`
    background: ${({theme:e})=>e.colors.Background.Tab.dark};
    color: ${({theme:e})=>e.colors.Text.lighter};
    border-radius: 12px 12px 0 0;
    cursor: pointer;
    height: 34px;

    &:hover {
        background: ${({theme:e})=>e.colors.Background.Tab.darker};
    }

    ${({selected:e,theme:t})=>e&&we({theme:t})}
`;function Ee({tab:e,setTab:t}){let n=D(`tablet`),{t:r}=C(),{status:i}=f();return a(l,{direction:`row`,gap:6,children:ue.map(s=>{let c=Se[s],l=Ce[s];return i!==`success`&&(s===Z.LIKED||s===Z.WRITE)?null:o(Te,{direction:`row`,align:`center`,gap:6,padding:`8px 12px`,selected:e==s,onClick:()=>t(s),children:[a(x,{size:12,children:a(e==s?l:c,{})}),n?e==s&&a(w,{type:`Normal`,children:r(`writeReviews.tabs.${s}`)}):a(w,{type:`Normal`,children:r(`writeReviews.tabs.${s}`)})]},s)})})}var De=c(w)`
    width: 100%;
    flex-grow: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 12px 0;
    text-align: center;
    word-break: keep-all;
`;function $({selectedLecture:e}){let{t}=C(),{query:n,setParams:r,data:i}=_(`GET`,`/reviews`,{infinites:[`reviews`],initialOffset:0,limit:10,enabled:e!==null}),{ref:s,inView:c}=v({threshold:0});return(0,F.useEffect)(()=>{c&&n.hasNextPage&&!n.isFetchingNextPage&&n.fetchNextPage()},[c]),(0,F.useEffect)(()=>{e!==null&&r({mode:h.DEFAULT,courseId:e.courseId,professorId:e.professors[0]?.id,year:e.year,semester:e.semester})},[e]),e===null?a(l,{direction:`column`,align:`stretch`,justify:`center`,flex:`1 1 auto`,gap:12,children:a(y,{})}):n.isLoading?a(l,{direction:`column`,align:`stretch`,justify:`center`,flex:`1 1 auto`,gap:12,children:a(j,{})}):o(l,{direction:`column`,align:`stretch`,gap:12,flex:`1 1 auto`,children:[o(l,{direction:`column`,gap:12,align:`center`,children:[a(w,{type:`NormalBold`,color:`Text.default`,children:a(S,{i18nKey:`writeReviews.write.title`,values:{lectureName:e.name}})}),a(P,{name:e.name,lectureId:e.lectureId,professors:e.professors,year:e.year,semester:e.semester})]}),a(A,{height:1,color:`Line.default`}),o(l,{direction:`column`,gap:12,align:`stretch`,flex:`1 1 auto`,children:[a(l,{direction:`column`,gap:0,align:`center`,children:a(w,{type:`NormalBold`,color:`Text.default`,children:a(S,{i18nKey:`writeReviews.write.related`,values:{lectureName:e.name}})})}),n.isSuccess&&i?.reviews.length===0&&a(De,{type:`Bigger`,color:`Text.placeholder`,role:`status`,children:t(`common.review.empty`)}),i?.reviews.map(e=>a(N,{review:e},e.id)),n.hasNextPage&&a(j,{ref:s})]})]})}var Oe=c(O)`
    background: transparent;
    overflow: hidden;
    width: 1300px;
    flex: 0 1 auto;

    ${T.mobile} {
        width: 100%;
        flex-grow: 1;
    }

    &::-webkit-scrollbar {
        display: none;
    }
`,ke=c(l)`
    background: ${({theme:e})=>e.colors.Background.Section.default};
    flex: 1 1 auto;
    border-top-right-radius: 16px;
    overflow-y: auto;

    scrollbar-width: none;
    &::-webkit-scrollbar {
        display: none;
    }
`,Ae=c(l)`
    overflow-y: auto;
    scrollbar-width: none;
    &::-webkit-scrollbar {
        display: none;
    }
`;function je(e){throw Error(`Unexpected review tab: ${String(e)}`)}function Me({selectedLecture:e,setSelectedLecture:t}){let{status:n}=f(),[r,i]=(0,F.useState)(Z.WRITE);return(0,F.useEffect)(()=>{n===`idle`&&i(Z.RECENT_FEED)},[n]),(0,F.useEffect)(()=>{r!==Z.WRITE&&t(null)},[r]),(0,F.useEffect)(()=>{e!==null&&i(Z.WRITE)},[e]),o(Oe,{direction:`column`,align:`stretch`,justify:`stretch`,gap:0,children:[a(Ee,{tab:r,setTab:i}),a(ke,{direction:`column`,align:`stretch`,justify:`stretch`,gap:0,padding:`16px`,children:a(Ae,{direction:`column`,align:`stretch`,gap:12,justify:`stretch`,flex:`1 1 auto`,children:(()=>{switch(r){case Z.WRITE:return a($,{selectedLecture:e});case Z.RECENT_FEED:return a(he,{});case Z.HALL_OF_FAME_FEED:return a(pe,{});case Z.LIKED:return a(me,{});default:return je(r)}})()})})]})}var Ne=c(l)`
    width: 100%;
    overflow: auto;
    padding: 0 20px 15px 20px;

    ${T.mobile} {
        padding: 0 8px 12px 8px;
    }
`,Pe=r(function(){let e=D(`mobile`),[t,n]=(0,F.useState)(null);return(0,F.useEffect)(()=>{m(`Page View`,{page:`Write Reviews`})},[]),a(l,{direction:`column`,align:`center`,justify:`stretch`,gap:0,flex:`1 0 0`,children:o(Ne,{direction:e?`column`:`row`,align:`stretch`,justify:`center`,gap:12,flex:`1 0 0`,children:[a(le,{selectedLecture:t,setSelectedLecture:n}),a(Me,{selectedLecture:t,setSelectedLecture:n})]})})});export{Pe as default};
//# sourceMappingURL=write-reviews-DkLzUtu2.js.map