(function(){try{var e=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{};e.SENTRY_RELEASE={id:`6abe8bcb35ca0bbc4fa9d940a7a162c4502c308c`};var t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`ce41ea5a-158c-4434-939a-0b4f3eaa9996`,e._sentryDebugIdIdentifier=`sentry-dbid-ce41ea5a-158c-4434-939a-0b4f3eaa9996`)}catch{}})();import{ct as e,dt as t,s as n,t as r}from"./jsx-runtime-Bx1-Jmht.js";import{n as i,t as a}from"./FlexWrapper-R9gvazl_.js";import{M as o,i as s,j as c,y as l}from"./axios-DjoAt_7R.js";import{n as u,r as d,t as f,u as p}from"./emotion-react-jsx-runtime.browser.esm-CTpzNsbg.js";import{t as m}from"./Lock-CAv6kGU8.js";import{t as h}from"./Line-dHG9j6CG.js";import{t as g}from"./LoadingCircle-BoVICFrO.js";import{D as _,T as v,et as y,h as b,t as x}from"./useAPI-C3oCyJ92.js";import{t as S}from"./Typography-Ae9LM1Dh.js";import{t as C}from"./Widget-CIr8GpAT.js";import{n as w,r as T,t as ee}from"./ScrollableDropdown-CQ0kVeVJ.js";import{n as E}from"./useTranslation-BUCYimMC.js";import{t as D}from"./media-9hqVkXEB.js";import{t as O}from"./handleLoginLogout-Cx4Ps0O2.js";import{t as k}from"./useIsDevice-BV3Dfy-I.js";import"./themes-WYxrgliZ.js";import{t as A}from"./Trans-6lZcobXx.js";import{n as j,r as M,t as te}from"./Credits-B63y9BHu.js";import{i as ne,r as re,t as N}from"./ReviewBlock-DFiMrXMB.js";import{t as P}from"./ReviewWritingBlock-Cqh6eBLu.js";var F=t(e(),1),I=i.div`
    width: 200px;
    flex-shrink: 1;
    position: relative;
    user-select: none;
`,L=i(a)`
    padding: 5px 8px;
    color: ${({theme:e})=>e.colors.Text.default};
    background-color: ${({theme:e})=>e.colors.Background.Block.default};
    border-radius: 6px;
    height: 50px;
    cursor: pointer;
`,R=i.div`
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
`,z=i(S)`
    padding: 4px 12px;
    background-color: ${({theme:e})=>e.colors.Background.Block.default};
    border-top: 1px solid ${({theme:e})=>e.colors.Line.default};
    border-bottom: 1px solid ${({theme:e})=>e.colors.Line.default};

    &:first-of-type {
        border-top: none;
    }
`,B=i(a)`
    padding: 11px 12px;
    cursor: pointer;
    background-color: ${({theme:e,selected:t})=>t?e.colors.Background.Section.transparent:e.colors.Background.Section.default};
    color: ${({theme:e,selected:t})=>t?e.colors.Highlight.default:e.colors.Text.default};

    &:hover {
        background-color: ${({theme:e})=>e.colors.Background.Block.default};
    }
`;function V({lecturesWrap:e,selectedLecture:t,setSelectedLecture:n,setSelectedLectureIndex:r}){let{t:i}=E(),[s,c]=F.useState(!1),[l,f]=F.useState(``),p=F.useRef(null);F.useEffect(()=>{if(!e)return;let n=``;for(let r of e){for(let e of r.lectures)if(t&&e.lectureId===t.lectureId){n=e.code;break}if(n)break}f(n)},[t,e]),F.useEffect(()=>{let e=e=>{p.current&&!p.current.contains(e.target)&&c(!1)};return document.addEventListener(`mousedown`,e),()=>{document.removeEventListener(`mousedown`,e)}},[]);let m=(e,t,i,a,o)=>{n({name:i.name,lectureId:i.lectureId,courseId:i.courseId,professors:i.professors,year:a,semester:o}),r?.([e,t]),c(!1),f(i.code)};return d(I,{ref:p,children:[d(L,{onClick:()=>c(!s),direction:`row`,gap:0,justify:`center`,align:`center`,children:[t?d(a,{direction:`column`,gap:0,align:`center`,children:[u(S,{type:`NormalBold`,children:t?.name}),u(S,{type:`Normal`,children:l})]}):u(S,{type:`Big`,color:`Text.placeholder`,children:i(`writeReviews.mySummary.selectPlaceholder`)}),d(a,{direction:`column`,gap:0,style:{position:`absolute`,right:`8px`},children:[u(v,{size:14,children:u(T,{})}),u(v,{size:14,children:u(w,{})})]})]}),s&&e&&u(R,{children:e.map((e,n)=>d(F.Fragment,{children:[d(z,{type:`NormalMedium`,color:`Text.placeholder`,children:[e.year,` `,o(e.semester)]}),e.lectures.map((r,i)=>{let a=t?.lectureId===r.lectureId&&t?.year===e.year&&t?.semester===e.semester;return d(B,{selected:a,onClick:()=>m(n,i,r,e.year,e.semester),direction:`row`,gap:8,children:[u(S,{type:`Small`,color:`Text.default`,children:r.code}),u(S,{type:`Small`,children:r.name})]},r.lectureId)})]},`${e.year}-${e.semester}`))})]})}function H({totalLectures:e,reviewedLectures:t,totalLikes:n}){let r=k(`mobile`),{t:i}=E();return d(a,{direction:`column`,align:`center`,gap:10,children:[!r&&u(S,{type:`Big`,color:`Text.default`,children:i(`writeReviews.mySummary.title`)}),d(a,{direction:`row`,align:`center`,gap:r?18:48,children:[d(a,{direction:`column`,align:`center`,gap:2,children:[d(a,{direction:`row`,align:`flex-end`,gap:0,children:[u(S,{type:`BiggerBold`,color:`Text.default`,children:t}),d(S,{type:`SmallBold`,color:`Text.default`,children:[`/`,e]})]}),u(S,{type:`Smaller`,color:`Text.default`,children:i(`writeReviews.mySummary.written`)})]}),d(a,{direction:`column`,align:`center`,gap:2,children:[u(a,{direction:`row`,align:`flex-end`,gap:0,children:u(S,{type:`BiggerBold`,color:`Text.default`,children:n})}),u(S,{type:`Smaller`,color:`Text.default`,children:i(`writeReviews.mySummary.likes`)})]})]})]})}var U=e=>y`
    background: ${e.colors.Background.Block.highlight};
    cursor: pointer;
`,W=e=>y`
    background: ${e.colors.Background.Block.darker};
`,G=i(a)`
    background: ${({theme:e})=>e.colors.Background.Block.default};
    border-radius: 5px;
    opacity: ${({written:e,isSelected:t})=>t?1:e?.3:1};
    text-align: center;

    ${({theme:e,isHovered:t})=>t&&U(e)};
    ${({theme:e,isSelected:t})=>t&&W(e)};
`;function K({lecture:e,isSelected:t,written:n}){let{status:r}=s(),[i,o]=F.useState(!1);return d(G,{direction:`column`,align:`center`,gap:2,padding:`8px 10px`,isHovered:i,isSelected:t,written:n,onMouseOver:()=>{r!==`idle`&&o(!0)},onMouseLeave:()=>{r!==`idle`&&o(!1)},children:[d(a,{direction:`row`,gap:8,justify:n?`space-between`:`center`,align:`center`,style:{width:`100%`},children:[n&&u(`div`,{style:{width:`37px`}}),u(S,{type:`NormalBold`,color:`Text.default`,children:e.name}),n&&u(S,{type:`Smaller`,color:`Text.lighter`,children:`작성 완료`})]}),u(S,{type:`Normal`,color:`Text.default`,children:e.code})]})}function q(e,t,n,r){return e.courseId===t.courseId&&n===t.year&&r===t.semester}var J=F.memo(function({lectureWrapIndex:e,lecturesWrap:t,selectedLecture:n,setSelectedLecture:r,setSelectedLectureIndex:i,last:c}){let{status:l}=s();return d(a,{direction:`column`,align:`stretch`,justify:`stretch`,gap:10,children:[d(S,{type:`NormalBold`,color:`Text.default`,children:[t.year,` `,o(t.semester)]}),u(a,{direction:`column`,align:`stretch`,justify:`stretch`,gap:8,children:t.lectures.map((o,s)=>u(a,{direction:`column`,gap:0,align:`stretch`,justify:`stretch`,onClick:()=>{if(l===`idle`)return;if(n&&q(o,n,t.year,t.semester)){r(null),i(null);return}let{name:a,courseId:c,professors:u}=o,{year:d,semester:f}=t;r({name:a,courseId:c,lectureId:o.lectureId,professors:u,year:d,semester:f}),i([e,s])},children:u(K,{lecture:o,isSelected:n?q(o,n,t.year,t.semester):!1,written:o.written},s)},s))}),!c&&u(h,{height:2,color:`Line.divider`})]})}),Y=i(a)`
    min-height: 0;
    overflow: ${({scrollLock:e})=>e?`hidden`:`auto`};
    scrollbar-width: none;
    &::-webkit-scrollbar {
        display: none;
    }
`,X=i(C)`
    width: 288px;
    flex: 0 0 auto;
    padding: 16px;

    ${D.tablet} {
        min-width: 240px;
        flex-shrink: 1;
    }

    ${D.mobile} {
        width: 100%;
        padding: 8px 16px;
        box-shadow: 0 4px 3px -3px rgba(237, 140, 156, 0.8);
        min-height: 65px;
    }
`,ie=i(a)`
    filter: ${e=>e.blur?`blur(4px)`:`none`};
    width: 100%;
    height: 100%;
    user-select: ${e=>e.blur?`none`:`auto`};
`,ae=i(a)`
    width: 100%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 10;
`,oe=i.div`
    width: 50px;
    height: 50px;
    border-radius: 100%;
    border: 2px solid ${({theme:e})=>e.colors.Highlight.default};
    padding: 8px;
`,se=i.div`
    padding: 8px 20px;
    border-radius: 20px;
    background-color: ${({theme:e})=>e.colors.Background.Button.highlight};
    cursor: pointer;
    user-select: none;

    &:hover {
        background-color: ${({theme:e})=>e.colors.Background.Button.highlightDark};
    }
`;function ce({selectedLecture:e,setSelectedLecture:t}){let n=k(`mobile`),r=p(),{user:i,status:a}=s(),{query:o}=x(`GET`,`/users/${i?.id}/lectures`,{enabled:a===`success`}),[c,l]=F.useState(null);F.useEffect(()=>{if(!o.isLoading&&o.data&&o.data.lecturesWrap.length>0){let e=o.data.lecturesWrap[c?.[0]??0],n=e?.lectures[c?.[1]??0];e&&n&&t({name:n.name,lectureId:n.lectureId,courseId:n.courseId,professors:n.professors,year:e.year,semester:e.semester})}},[o.data]);let _={year:2026,semester:1,lectures:Array(30).fill({courseId:1,lectureId:1,name:`전산기조직개론`,code:`CS311`,professors:[],written:!1})};return u(X,{borderRadius:12,direction:`column`,gap:0,children:a===`loading`?u(g,{}):d(f,{children:[a===`idle`&&d(ae,{direction:n?`row`:`column`,gap:12,align:`center`,justify:n?`space-evenly`:`center`,children:[u(oe,{children:u(v,{size:30,color:r.colors.Highlight.default,children:u(m,{})})}),u(se,{onClick:O,children:u(S,{type:`BigBold`,color:`Highlight.default`,children:`로그인하러가기`})})]}),d(ie,{blur:a===`idle`,direction:n?`row`:`column`,align:n?`center`:`stretch`,justify:n?`space-between`:`stretch`,gap:12,children:[u(H,{totalLectures:o.data?o.data.totalLecturesCount:0,reviewedLectures:o.data?o.data.reviewedLecturesCount:0,totalLikes:o.data?o.data.totalLikesCount:0}),!n&&u(h,{height:2,color:`Line.divider`}),n?u(V,{lecturesWrap:o.data?.lecturesWrap,selectedLecture:e,setSelectedLecture:t,setSelectedLectureIndex:l}):u(Y,{direction:`column`,align:`stretch`,gap:24,scrollLock:a===`idle`,children:a===`idle`?u(J,{lectureWrapIndex:0,lecturesWrap:_,selectedLecture:null,setSelectedLecture:()=>{},setSelectedLectureIndex:()=>{},last:!0}):o.data?.lecturesWrap.map((n,r)=>u(J,{lectureWrapIndex:r,lecturesWrap:n,selectedLecture:e,setSelectedLecture:t,setSelectedLectureIndex:l,last:r===o.data.lecturesWrap.length-1},r))})]})]})})}var Z={WRITE:`write`,RECENT_FEED:`recentFeed`,HALL_OF_FAME_FEED:`hallOfFameFeed`,LIKED:`liked`},le=[Z.WRITE,Z.RECENT_FEED,Z.HALL_OF_FAME_FEED,Z.LIKED],ue=i(a)`
    width: 225px;
    height: 36px;
`,de=20;function et(){let{t:e}=E(),{query:t}=x(`GET`,`/semesters`,{select:e=>({...e,semesters:e.semesters.filter(e=>e.year>=2013)})}),{query:n,setParams:r,data:i}=j(`GET`,`/reviews`,{infinites:[`reviews`],limit:de}),{ref:s,inView:l}=M({threshold:0});F.useEffect(()=>{l&&n.hasNextPage&&!n.isFetchingNextPage&&n.fetchNextPage()},[l]);let[p,m]=F.useState(0);return F.useEffect(()=>{r({mode:b.HALL_OF_FAME})},[]),F.useEffect(()=>{r(p===0?{mode:b.HALL_OF_FAME}:{mode:b.HALL_OF_FAME,year:t.data?.semesters[p-1]?.year??2025,semester:t.data?.semesters[p-1]?.semester??c.SPRING})},[p]),d(a,{direction:`column`,align:`stretch`,gap:12,children:[d(a,{direction:`row`,align:`center`,gap:8,children:[u(S,{type:`NormalBold`,color:`Text.default`,children:e(`common.year`)}),u(ue,{direction:`row`,gap:0,children:u(ee,{options:[e(`writeReviews.hallOfFameFeed.total`)].concat(t.data?.semesters?t.data.semesters.map(e=>`${e.year} ${o(e.semester)}`):[]),selectedOption:p,setSelectedOption:m})})]}),n.isLoading?u(g,{}):d(f,{children:[d(a,{direction:`column`,align:`center`,gap:12,children:[u(S,{type:`NormalBold`,color:`Text.default`,children:p===0?e(`writeReviews.hallOfFameFeed.total`):u(A,{i18nKey:`writeReviews.hallOfFameFeed.title`,values:{year:t.data?.semesters[p-1]?.year??``,semester:t.data?.semesters[p-1]?.semester?o(t.data.semesters[p-1]?.semester):``},components:{space:u(f,{children:`\xA0`})}})}),d(a,{direction:`column`,align:`center`,gap:0,children:[u(S,{type:`Bigger`,color:`Text.default`,children:i?.reviews.length}),u(S,{type:`Smaller`,color:`Text.default`,children:e(`writeReviews.hallOfFameFeed.total`)})]})]}),d(a,{direction:`column`,align:`stretch`,gap:12,children:[i?.reviews.map(e=>u(N,{review:e},e.id)),n.hasNextPage&&u(g,{ref:s})]})]})]})}function tt(){let{t:e}=E(),{user:t,status:n}=s(),{query:r,setParams:i}=x(`GET`,`/users/${t?.id}/reviews/liked`,{enabled:n===`success`});return F.useEffect(()=>{t!==null&&i({userId:t.id})},[n]),d(a,{direction:`column`,align:`stretch`,gap:12,children:[u(a,{direction:`column`,align:`center`,gap:12,children:u(S,{type:`NormalBold`,color:`Text.default`,children:e(`writeReviews.likedReviews.title`)})}),r.isLoading?u(g,{}):u(a,{direction:`column`,align:`stretch`,gap:12,children:r.data?.reviews.map(e=>u(N,{review:e},e.id))})]})}function nt(){let{t:e}=E(),{query:t,setParams:n,data:r}=j(`GET`,`/reviews`,{infinites:[`reviews`],initialOffset:0,limit:10}),{ref:i,inView:o}=M({threshold:0});return F.useEffect(()=>{o&&t.hasNextPage&&!t.isFetchingNextPage&&t.fetchNextPage()},[o]),F.useEffect(()=>{n({mode:b.RECENT})},[]),d(a,{direction:`column`,align:`stretch`,gap:12,children:[u(a,{direction:`column`,align:`center`,gap:12,children:u(S,{type:`NormalBold`,color:`Text.default`,children:e(`writeReviews.tabs.recentFeed`)})}),t.isLoading?u(g,{}):d(a,{direction:`column`,align:`stretch`,gap:12,children:[r?.reviews.map(e=>u(N,{review:e},e.id)),t.hasNextPage&&u(g,{ref:i})]})]})}var Q=t(r(),1),rt=_(Q.jsx(`path`,{d:`M3 17.25V21h3.75L17.81 9.94l-3.75-3.75zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75z`}),`Edit`),it=_(Q.jsx(`path`,{d:`m14.06 9.02.92.92L5.92 19H5v-.92zM17.66 3c-.25 0-.51.1-.7.29l-1.83 1.83 3.75 3.75 1.83-1.83c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z`}),`EditOutlined`),at=_(Q.jsx(`path`,{d:`M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H7v2h10v-2h-4v-3.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2M5 8V7h2v3.82C5.84 10.4 5 9.3 5 8m14 0c0 1.3-.84 2.4-2 2.82V7h2z`}),`EmojiEvents`),ot=_(Q.jsx(`path`,{d:`M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H7v2h10v-2h-4v-3.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2M5 8V7h2v3.82C5.84 10.4 5 9.3 5 8m7 6c-1.65 0-3-1.35-3-3V5h6v6c0 1.65-1.35 3-3 3m7-6c0 1.3-.84 2.4-2 2.82V7h2z`}),`EmojiEventsOutlined`),st=_(Q.jsx(`path`,{d:`M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67M11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8`}),`Whatshot`),ct=_(Q.jsx(`path`,{d:`M11.57 13.16c-1.36.28-2.17 1.16-2.17 2.41 0 1.34 1.11 2.42 2.49 2.42 2.05 0 3.71-1.66 3.71-3.71 0-1.07-.15-2.12-.46-3.12-.79 1.07-2.2 1.72-3.57 2M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67M12 20c-3.31 0-6-2.69-6-6 0-1.53.3-3.04.86-4.43 1.01 1.01 2.41 1.63 3.97 1.63 2.66 0 4.75-1.83 5.28-4.43C17.34 8.97 18 11.44 18 14c0 3.31-2.69 6-6 6`}),`WhatshotOutlined`),lt={[Z.WRITE]:it,[Z.RECENT_FEED]:ct,[Z.HALL_OF_FAME_FEED]:ot,[Z.LIKED]:re},ut={[Z.WRITE]:rt,[Z.RECENT_FEED]:st,[Z.HALL_OF_FAME_FEED]:at,[Z.LIKED]:ne},dt=({theme:e})=>y`
    background: ${e.colors.Background.Section.default};
    color: ${e.colors.Highlight.default};

    &:hover {
        background: ${e.colors.Background.Section.default};
    }
`,en=i(a)`
    background: ${({theme:e})=>e.colors.Background.Tab.dark};
    color: ${({theme:e})=>e.colors.Text.lighter};
    border-radius: 12px 12px 0 0;
    cursor: pointer;
    height: 34px;

    &:hover {
        background: ${({theme:e})=>e.colors.Background.Tab.darker};
    }

    ${({selected:e,theme:t})=>e&&dt({theme:t})}
`;function tn({tab:e,setTab:t}){let n=k(`tablet`),{t:r}=E(),{status:i}=s();return u(a,{direction:`row`,gap:6,children:le.map(a=>{let o=lt[a],s=ut[a];return i!==`success`&&(a===Z.LIKED||a===Z.WRITE)?null:d(en,{direction:`row`,align:`center`,gap:6,padding:`8px 12px`,selected:e==a,onClick:()=>t(a),children:[u(v,{size:12,children:u(e==a?s:o,{})}),n?e==a&&u(S,{type:`Normal`,children:r(`writeReviews.tabs.${a}`)}):u(S,{type:`Normal`,children:r(`writeReviews.tabs.${a}`)})]},a)})})}var nn=i(S)`
    width: 100%;
    flex-grow: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 12px 0;
    text-align: center;
    word-break: keep-all;
`;function rn({selectedLecture:e}){let{t}=E(),{query:n,setParams:r,data:i}=j(`GET`,`/reviews`,{infinites:[`reviews`],initialOffset:0,limit:10,enabled:e!==null}),{ref:o,inView:s}=M({threshold:0});return F.useEffect(()=>{s&&n.hasNextPage&&!n.isFetchingNextPage&&n.fetchNextPage()},[s]),F.useEffect(()=>{e!==null&&r({mode:b.DEFAULT,courseId:e.courseId,professorId:e.professors[0]?.id,year:e.year,semester:e.semester})},[e]),e===null?u(a,{direction:`column`,align:`stretch`,justify:`center`,flex:`1 1 auto`,gap:12,children:u(te,{})}):n.isLoading?u(a,{direction:`column`,align:`stretch`,justify:`center`,flex:`1 1 auto`,gap:12,children:u(g,{})}):d(a,{direction:`column`,align:`stretch`,gap:12,flex:`1 1 auto`,children:[d(a,{direction:`column`,gap:12,align:`center`,children:[u(S,{type:`NormalBold`,color:`Text.default`,children:u(A,{i18nKey:`writeReviews.write.title`,values:{lectureName:e.name}})}),u(P,{name:e.name,lectureId:e.lectureId,professors:e.professors,year:e.year,semester:e.semester})]}),u(h,{height:1,color:`Line.default`}),d(a,{direction:`column`,gap:12,align:`stretch`,flex:`1 1 auto`,children:[u(a,{direction:`column`,gap:0,align:`center`,children:u(S,{type:`NormalBold`,color:`Text.default`,children:u(A,{i18nKey:`writeReviews.write.related`,values:{lectureName:e.name}})})}),n.isSuccess&&i?.reviews.length===0&&u(nn,{type:`Bigger`,color:`Text.placeholder`,role:`status`,children:t(`common.review.empty`)}),i?.reviews.map(e=>u(N,{review:e},e.id)),n.hasNextPage&&u(g,{ref:o})]})]})}var $=i(C)`
    background: transparent;
    overflow: hidden;
    width: 1300px;
    flex: 0 1 auto;

    ${D.mobile} {
        width: 100%;
        flex-grow: 1;
    }

    &::-webkit-scrollbar {
        display: none;
    }
`,an=i(a)`
    background: ${({theme:e})=>e.colors.Background.Section.default};
    flex: 1 1 auto;
    border-top-right-radius: 16px;
    overflow-y: auto;

    scrollbar-width: none;
    &::-webkit-scrollbar {
        display: none;
    }
`,on=i(a)`
    overflow-y: auto;
    scrollbar-width: none;
    &::-webkit-scrollbar {
        display: none;
    }
`;function sn(e){throw Error(`Unexpected review tab: ${String(e)}`)}function cn({selectedLecture:e,setSelectedLecture:t}){let{status:n}=s(),[r,i]=F.useState(Z.WRITE);return F.useEffect(()=>{n===`idle`&&i(Z.RECENT_FEED)},[n]),F.useEffect(()=>{r!==Z.WRITE&&t(null)},[r]),F.useEffect(()=>{e!==null&&i(Z.WRITE)},[e]),d($,{direction:`column`,align:`stretch`,justify:`stretch`,gap:0,children:[u(tn,{tab:r,setTab:i}),u(an,{direction:`column`,align:`stretch`,justify:`stretch`,gap:0,padding:`16px`,children:u(on,{direction:`column`,align:`stretch`,gap:12,justify:`stretch`,flex:`1 1 auto`,children:(()=>{switch(r){case Z.WRITE:return u(rn,{selectedLecture:e});case Z.RECENT_FEED:return u(nt,{});case Z.HALL_OF_FAME_FEED:return u(et,{});case Z.LIKED:return u(tt,{});default:return sn(r)}})()})})]})}var ln=i(a)`
    width: 100%;
    overflow: auto;
    padding: 0 20px 15px 20px;

    ${D.mobile} {
        padding: 0 8px 12px 8px;
    }
`,un=n(function(){let e=k(`mobile`),[t,n]=F.useState(null);return F.useEffect(()=>{l(`Page View`,{page:`Write Reviews`})},[]),u(a,{direction:`column`,align:`center`,justify:`stretch`,gap:0,flex:`1 0 0`,children:d(ln,{direction:e?`column`:`row`,align:`stretch`,justify:`center`,gap:12,flex:`1 0 0`,children:[u(ce,{selectedLecture:t,setSelectedLecture:n}),u(cn,{selectedLecture:t,setSelectedLecture:n})]})})});export{un as default};
//# sourceMappingURL=write-reviews-fDht776H.js.map