(function(){try{var e=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{};e.SENTRY_RELEASE={id:`6abe8bcb35ca0bbc4fa9d940a7a162c4502c308c`};var t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`48c777c4-3113-4aa9-8d0b-0f36f9432077`,e._sentryDebugIdIdentifier=`sentry-dbid-48c777c4-3113-4aa9-8d0b-0f36f9432077`)}catch{}})();import{ct as e,dt as t,s as n,t as r}from"./jsx-runtime-Bx1-Jmht.js";import{_ as i,b as a,v as o,y as s}from"./sentryEventFilter-BvCM115k.js";import{n as c,t as l}from"./FlexWrapper-R9gvazl_.js";import{n as u}from"./useTranslation-BUCYimMC.js";import{t as d}from"./LoadingCircle-BoVICFrO.js";import{t as f}from"./Typography-Ae9LM1Dh.js";import{t as p}from"./Widget-CIr8GpAT.js";import{t as m}from"./media-9hqVkXEB.js";import{C as h,D as g,S as _,T as v,a as y,b,i as x,o as S,s as C,t as w,u as ee,v as T,x as E,y as te}from"./useAPI-C3oCyJ92.js";import{i as ne,y as re}from"./axios-DjoAt_7R.js";import{n as D,r as O,t as k}from"./emotion-react-jsx-runtime.browser.esm-CTpzNsbg.js";import{t as ie}from"./Add-CKuZh8V5.js";import{t as ae}from"./ContentCopy-GIRs-lcw.js";import{t as oe}from"./KeyboardArrowDown-DVSNFiSl.js";import{t as se}from"./featureFlags-Bd1HpVfJ.js";var A=t(e(),1),ce=t(r(),1),le=g(ce.jsx(`path`,{d:`M16 9v10H8V9zm-1.5-6h-5l-1 1H5v2h14V4h-3.5zM18 7H6v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2z`}),`DeleteOutlined`),ue=g(ce.jsx(`path`,{d:`M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z`}),`KeyboardArrowUp`),j=c.button`
    appearance: none;
    border: 1px solid
        ${({$danger:e,$primary:t,theme:n})=>e?n.colors.Highlight.dark:t?n.colors.Highlight.default:n.colors.Line.default};
    border-radius: 6px;
    padding: 8px 12px;
    color: ${({$danger:e,$primary:t,theme:n})=>e||t?n.colors.Text.onHighlight.default:n.colors.Text.default};
    background: ${({$danger:e,$primary:t,theme:n})=>e?n.colors.Highlight.dark:t?n.colors.Highlight.default:n.colors.Background.Button.default};
    flex-shrink: 0;
    font-size: ${({theme:e})=>e.fonts.Normal.fontSize}px;
    font-weight: ${({theme:e})=>e.fonts.Normal.fontWeight};
    line-height: ${({theme:e})=>e.fonts.Normal.lineHeight}px;
    white-space: nowrap;
    cursor: pointer;
    transition:
        background-color 120ms ease,
        transform 120ms ease;

    &:hover:not(:disabled) {
        filter: brightness(0.96);
    }

    &:active:not(:disabled) {
        transform: translateY(1px);
    }

    &:focus-visible {
        outline: 2px solid ${({theme:e})=>e.colors.Highlight.default};
        outline-offset: 2px;
    }

    &:disabled {
        cursor: not-allowed;
        color: ${({theme:e})=>e.colors.Text.disable};
        background: ${({theme:e})=>e.colors.Background.Input.disabled};
        border-color: ${({theme:e})=>e.colors.Line.block};
    }

    ${m.mobile} {
        min-width: 44px;
        min-height: 44px;
    }
`,M=c.div`
    padding: 10px 12px;
    border: 1px solid ${({theme:e})=>e.colors.Notice.border};
    border-radius: 6px;
    color: ${({theme:e})=>e.colors.Notice.text};
    background: ${({theme:e})=>e.colors.Notice.background};
    font-size: ${({theme:e})=>e.fonts.Normal.fontSize}px;
    font-weight: ${({theme:e})=>e.fonts.NormalBold.fontWeight};
    overflow-wrap: anywhere;
    text-align: center;
    word-break: keep-all;
`,N=c.input`
    min-width: 0;
    width: 100%;
    border: 1px solid ${({theme:e})=>e.colors.Line.default};
    border-radius: 6px;
    padding: 8px 10px;
    color: ${({theme:e})=>e.colors.Text.default};
    background: ${({theme:e})=>e.colors.Background.Section.default};
    font: inherit;

    &:focus-visible {
        outline: 2px solid ${({theme:e})=>e.colors.Highlight.default};
        outline-offset: 1px;
    }

    &:disabled {
        cursor: not-allowed;
        color: ${({theme:e})=>e.colors.Text.disable};
        background: ${({theme:e})=>e.colors.Background.Input.disabled};
        border-color: ${({theme:e})=>e.colors.Line.block};
    }
`,P=c.select`
    min-width: 0;
    width: 100%;
    border: 1px solid ${({theme:e})=>e.colors.Line.default};
    border-radius: 6px;
    padding: 8px 10px;
    color: ${({theme:e})=>e.colors.Text.default};
    background: ${({theme:e})=>e.colors.Background.Section.default};
    font: inherit;

    &:focus-visible {
        outline: 2px solid ${({theme:e})=>e.colors.Highlight.default};
        outline-offset: 1px;
    }

    &:disabled {
        cursor: not-allowed;
        color: ${({theme:e})=>e.colors.Text.disable};
        background: ${({theme:e})=>e.colors.Background.Input.disabled};
        border-color: ${({theme:e})=>e.colors.Line.block};
    }
`,F=c.label`
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 0;
    color: ${({theme:e})=>e.colors.Text.light};
    font-size: ${({theme:e})=>e.fonts.Small.fontSize}px;
`,de=c.form`
    display: flex;
    flex-direction: column;
    gap: 12px;
`,et=c.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(180px, 100%), 1fr));
    gap: 10px;
`,I=c.h2`
    margin: 0;
    color: ${({theme:e})=>e.colors.Text.default};
    font-size: ${({theme:e})=>e.fonts.Big.fontSize}px;
    line-height: ${({theme:e})=>e.fonts.Big.lineHeight}px;
`;function tt(e){let t=e.getFullYear(),n=e.getMonth()+1;return n>=3&&n<=6?{year:t,semester:1}:n>=7&&n<=8?{year:t,semester:2}:n>=9?{year:t,semester:3}:{year:t-1,semester:4}}function L(e,t){let n=tt(t);return e.year===n.year?e.semester<n.semester:e.year<n.year}function R(e){let t=0;for(let n of e){t=Math.min(t,n.id);for(let e of[...n.taken_items,...n.future_items,...n.arbitrary_items])t=Math.min(t,e.id)}return t-1}function nt(e=[]){let t=R(e);return{next:()=>{let e=t;return--t,e},reserve:e=>{t=Math.min(t,R(e))}}}function rt(e,t,n){let r=e=>({...e,id:t()});return{id:t(),start_year:e.startYear,end_year:e.endYear,general_track:e.generalTrack,major_track:e.majorTrack,additional_tracks:[...e.additionalTracks],taken_items:n?.taken_items.map(r)??[],future_items:n?.future_items.map(r)??[],arbitrary_items:n?.arbitrary_items.map(r)??[],arrange_order:0}}function z(e,t,n){return e.map(e=>e.id===t?n(e):e)}function it(e,t,n){let r=[...e].sort((e,t)=>e.arrange_order-t.arrange_order),i=r.findIndex(e=>e.id===t),a=i+n;if(i<0||a<0||a>=r.length)return r;let o=r[i],s=r[a];return o===void 0||s===void 0||(r[i]={...s,arrange_order:i},r[a]={...o,arrange_order:a}),r}function at(e,t,n){let r=e=>{if(e.id!==t.id)return e;let r=n.isExcluded??e.is_excluded;return e.item_type===`TAKEN`||n.semester===void 0?{...e,is_excluded:r}:{...e,semester:n.semester,is_excluded:r}};return{...e,taken_items:e.taken_items.map(r),future_items:e.future_items.map(r),arbitrary_items:e.arbitrary_items.map(r)}}var ot=`otlplus.planner.local`,st=s({version:i(1),planners:E}).strict(),B=s({version:o().int().nonnegative()}).passthrough();function V(e){try{return e.localStorage}catch{return null}}function H(e,t){try{return e.removeItem(t),!0}catch{return!1}}function ct(e){if(e===null)return!1;try{let t=B.safeParse(JSON.parse(e));return t.success&&t.data.version>1}catch{return!1}}function U(e,t,n){let r=E.safeParse(n);if(!r.success)return!1;try{return!ct(e.getItem(t))&&(e.setItem(t,JSON.stringify({version:1,planners:r.data})),!0)}catch{return!1}}function lt(e,t){let n,r;try{n=e.getItem(t)}catch{return{status:`unavailable`}}if(n===null)return{status:`loaded`,planners:[]};try{r=JSON.parse(n)}catch{return H(e,t)?{status:`loaded`,planners:[]}:{status:`unavailable`}}let i=st.safeParse(r);if(i.success)return{status:`loaded`,planners:i.data.planners};let a=B.safeParse(r);if(a.success&&a.data.version>1)return{status:`unsupported-version`};let o=E.safeParse(r);return o.success?(U(e,t,o.data),{status:`loaded`,planners:o.data}):H(e,t)?{status:`loaded`,planners:[]}:{status:`unavailable`}}var ut=s({year:o().int(),semester:_,department:b,type:a().min(1),typeEn:a().min(1),credit:o().int().nonnegative(),creditAU:o().int().nonnegative()}).strict();function dt(e){let t=`/users/${e.userId}/planners/${e.selectedPlannerId??0}`,n=w(`POST`,`${t}/add-future-item`,{apiPrefix:`/api`}).mutation,r=w(`POST`,`${t}/add-arbitrary-item`,{apiPrefix:`/api`}).mutation,i=w(`POST`,`${t}/remove-item`,{apiPrefix:`/api`}).mutation,a=w(`POST`,`${t}/update-item`,{apiPrefix:`/api`}).mutation,o=A.useCallback(async(t,r,i,o)=>{if(e.selectedPlanner===null)return;let s=e.selectedPlanner.id;if(e.isAuthenticated){if(x.parse(await n.mutateAsync({course:t.id,year:r,semester:i})),o?.excludeTakenDuplicates){let n=e.selectedPlanner.taken_items.filter(e=>!e.is_excluded&&e.course.id===t.id);await Promise.all(n.map(e=>a.mutateAsync({item:e.id,item_type:e.item_type,is_excluded:!0})))}await e.refresh();return}let c=e.allocateLocalId();e.setLocalPlanners(e=>z(e,s,e=>{var n;return{...e,taken_items:o?.excludeTakenDuplicates?e.taken_items.map(e=>!e.is_excluded&&e.course.id===t.id?{...e,is_excluded:!0}:e):e.taken_items,future_items:[...e.future_items,{id:c,item_type:`FUTURE`,is_excluded:!1,year:r,semester:i,course:(n=t,{id:n.id,old_code:n.old_code,old_old_code:n.old_old_code,department:n.department,type:n.type,type_en:n.type_en,title:n.title,title_en:n.title_en,summary:n.summary,review_total_weight:n.review_total_weight,credit:n.credit,credit_au:n.credit_au,num_classes:n.num_classes,num_labs:n.num_labs})}]}}))},[n,e,a]),s=A.useCallback(async t=>{if(e.selectedPlanner===null)return;let n=ut.safeParse(t);if(!n.success)return;let i=n.data,a=e.selectedPlanner.id;if(i.year<e.selectedPlanner.start_year||i.year>e.selectedPlanner.end_year)return;if(e.isAuthenticated){T.parse(await r.mutateAsync({year:i.year,semester:i.semester,department:i.department.id,type:i.type,type_en:i.typeEn,credit:i.credit,credit_au:i.creditAU})),await e.refresh();return}let o=e.allocateLocalId();e.setLocalPlanners(e=>z(e,a,e=>({...e,arbitrary_items:[...e.arbitrary_items,{id:o,item_type:`ARBITRARY`,is_excluded:!1,year:i.year,semester:i.semester,department:i.department,type:i.type,type_en:i.typeEn,credit:i.credit,credit_au:i.creditAU}]})))},[r,e]),c=A.useCallback(async(t,n)=>{if(e.selectedPlanner===null)return;let r=e.selectedPlanner.id;e.isAuthenticated?(S.parse(await a.mutateAsync({item:t.id,item_type:t.item_type,semester:n.semester,is_excluded:n.isExcluded})),await e.refresh()):e.setLocalPlanners(e=>z(e,r,e=>at(e,t,n)))},[e,a]),l=A.useCallback(async t=>{if(e.selectedPlanner===null||t.item_type===`TAKEN`)return;let n=e.selectedPlanner.id;e.isAuthenticated?(y.parse(await i.mutateAsync({item:t.id,item_type:t.item_type})),await e.refresh()):e.setLocalPlanners(e=>z(e,n,e=>function(e,t){return t.item_type===`TAKEN`?e:{...e,future_items:e.future_items.filter(e=>e.id!==t.id),arbitrary_items:e.arbitrary_items.filter(e=>e.id!==t.id)}}(e,t)))},[e,i]),u=[n,r,i,a];return{addFuture:o,addArbitrary:s,updateItem:c,removeItem:l,isBusy:u.some(e=>e.isPending),error:u.find(e=>e.error)?.error}}var W=[4,5,6,7,8];function G(e,t){return e.start_year<=t&&t<=e.end_year}function en(e,t){if(e===void 0)return null;let n=Number(String(e).slice(0,4));return Number.isInteger(n)&&n>=2e3&&n<=t?n:null}function tn(e,t,n){if(e===void 0)return null;let r=en(t?.studentNumber,n)??n,i=e.general.filter(e=>G(e,r)),a=i.find(e=>!e.is_foreign)??i[0],o=e.major.filter(e=>G(e,r)),s=new Set(t?.majorDepartments?.map(e=>e.code)),c=o.find(e=>s.has(e.department.code))??o[0];return a===void 0||c===void 0?null:{startYear:r,endYear:r+3,generalTrack:a,majorTrack:c,additionalTracks:[]}}function nn(e,t,n){if(!G(e,t))return!0;let r=e.department?.code;switch(e.type){case`DOUBLE`:case`MINOR`:return r===n.department.code;case`ADVANCED`:return r!==n.department.code;case`INTERDISCIPLINARY`:return!1}}function rn(e,t){let n=new Map,r=0,i=0;for(let a of e){let e=a.department?.code;if((a.type===`DOUBLE`||a.type===`MINOR`)&&e!==void 0){if(e===t.department.code)return`sameAsPrimary`;let r=(n.get(e)??0)+1;if(n.set(e,r),r>1)return`duplicateDepartment`}if(a.type===`ADVANCED`){if(r+=1,e!==t.department.code)return`advancedDepartment`;if(r>1)return`multipleAdvanced`}if(a.type===`INTERDISCIPLINARY`&&(i+=1)>1)return`multipleInterdisciplinary`}return null}function an(e,t,n){let r=e=>e<t||e>n;return e.taken_items.filter(e=>r(e.lecture.year)).length+e.future_items.filter(e=>r(e.year)).length+e.arbitrary_items.filter(e=>r(e.year)).length}function on(e){let t=w(`POST`,`/users/${e.userId}/planners`,{apiPrefix:`/api`}).mutation,n=`/users/${e.userId}/planners/${e.selectedPlannerId??0}`,r=w(`PATCH`,n,{apiPrefix:`/api`}).mutation,i=w(`DELETE`,n,{apiPrefix:`/api`}).mutation,a=w(`POST`,`${n}/reorder`,{apiPrefix:`/api`}).mutation,o=A.useCallback(()=>tn(e.tracks,e.user,new Date().getFullYear()),[e.tracks,e.user]),s=A.useCallback(async n=>{let r=n?e.selectedPlanner:null,i=r?{startYear:r.start_year,endYear:r.end_year,generalTrack:r.general_track,majorTrack:r.major_track,additionalTracks:r.additional_tracks}:o();if(i===null)return;if(!e.isAuthenticated){let t=rt(i,e.allocateLocalId,r??void 0);e.setLocalPlanners(e=>[...e,{...t,arrange_order:e.length}]),e.setSelectedPlannerId(t.id);return}let a=y.parse(await t.mutateAsync({start_year:i.startYear,end_year:i.endYear,general_track:i.generalTrack.id,major_track:i.majorTrack.id,additional_tracks:i.additionalTracks.map(e=>e.id),should_update_taken_semesters:r===null||void 0,taken_items_to_copy:r?.taken_items.map(e=>e.id)??[],future_items_to_copy:r?.future_items.map(e=>e.id)??[],arbitrary_items_to_copy:r?.arbitrary_items.map(e=>e.id)??[]}));await e.refresh(),e.setSelectedPlannerId(a.id)},[t,o,e]),c=A.useCallback(async()=>{if(e.selectedPlanner===null)return;let t=e.selectedPlanner.id;e.isAuthenticated?(await i.mutateAsync({}),await e.refresh()):e.setLocalPlanners(e=>e.filter(e=>e.id!==t)),e.setSelectedPlannerId(null)},[i,e]),l=A.useCallback(async t=>{if(e.selectedPlanner===null)return;let n=e.selectedPlanner.id;if(e.isAuthenticated){let n=y.parse(await r.mutateAsync({start_year:t.startYear,end_year:t.endYear,general_track:t.generalTrack.id,major_track:t.majorTrack.id,additional_tracks:t.additionalTracks.map(e=>e.id),should_update_taken_semesters:!0}));e.setSelectedPlannerId(n.id),await e.refresh()}else e.setLocalPlanners(e=>z(e,n,e=>({...e,start_year:t.startYear,end_year:t.endYear,general_track:t.generalTrack,major_track:t.majorTrack,additional_tracks:[...t.additionalTracks],taken_items:e.taken_items.filter(e=>e.lecture.year>=t.startYear&&e.lecture.year<=t.endYear),future_items:e.future_items.filter(e=>e.year>=t.startYear&&e.year<=t.endYear),arbitrary_items:e.arbitrary_items.filter(e=>e.year>=t.startYear&&e.year<=t.endYear)})))},[e,r]),u=A.useCallback(async t=>{if(e.selectedPlanner===null)return;let n=e.selectedPlanner.id,r=e.selectedPlanner.arrange_order+t;r<0||r>=e.planners.length||(e.isAuthenticated?(te.parse(await a.mutateAsync({arrange_order:r})),await e.refresh()):e.setLocalPlanners(e=>it(e,n,t)))},[e,a]),d=[t,r,i,a];return{createPlanner:s,deletePlanner:c,updateTracks:l,reorderPlanner:u,isBusy:d.some(e=>e.isPending),error:d.find(e=>e.error)?.error}}function sn(){let{status:e,user:t}=ne(),n=e===`success`&&t!==null,r=t?.id??0,[i,a]=A.useState([]),[o,s]=A.useState(`hydrating`),[c,l]=A.useState(null),u=A.useRef(nt()),d=w(`GET`,`/tracks`,{select:e=>h.parse(e),apiPrefix:`/api`}).query,f=w(`GET`,`/users/${r}/planners`,{enabled:n,select:e=>C.parse(e),apiPrefix:`/api`}).query;A.useEffect(()=>{let e=V(window);if(e===null){s(`unavailable`);return}let t=lt(e,ot);t.status===`loaded`?(a(t.planners),u.current.reserve(t.planners),s(`available`)):s(`unavailable`)},[]),A.useEffect(()=>{if(o!==`available`)return;let e=V(window);e!==null&&U(e,`otlplus.planner.local`,i)||s(`unavailable`)},[i,o]);let p=A.useMemo(()=>[...n?f.data??[]:i].sort((e,t)=>e.arrange_order-t.arrange_order),[n,i,f.data]),m=p.find(e=>e.id===c)??p[0]??null;A.useEffect(()=>{m!==null&&m.id!==c&&l(m.id)},[m,c]);let g=A.useCallback(async()=>{n&&await f.refetch()},[n,f]),_={userId:r,isAuthenticated:n,selectedPlanner:m,selectedPlannerId:c,setLocalPlanners:a,allocateLocalId:u.current.next,refresh:g},v=on({..._,user:t,planners:p,tracks:d.data,setSelectedPlannerId:l}),y=dt(_);return{planners:p,selectedPlanner:m,selectedPlannerId:c,setSelectedPlannerId:l,tracks:d.data,isLoading:d.isLoading||o===`hydrating`||n&&f.isLoading,isBusy:v.isBusy||y.isBusy,error:d.error??f.error??v.error??y.error,createPlanner:v.createPlanner,deletePlanner:v.deletePlanner,updateTracks:v.updateTracks,reorderPlanner:v.reorderPlanner,addFuture:y.addFuture,addArbitrary:y.addArbitrary,updateItem:y.updateItem,removeItem:y.removeItem}}var K={basicRequired:`기초필수`,basicElective:`기초선택`,majorRequired:`전공필수`,majorElective:`전공선택`,thesisStudy:`졸업연구`,generalRequired:`교양필수`,humanities:`인문사회선택`,freeElective:`자유선택`};function cn(e){return e.title.includes(`특강`)||e.title_en.includes(`Special Lectures`)||e.title_en.includes(`Special Topics`)}function ln(e,t){return cn(t)?`none`:e.future_items.some(e=>!e.is_excluded&&e.course.id===t.id)?`future`:e.taken_items.some(e=>!e.is_excluded&&e.course.id===t.id)?`taken`:`none`}function un(e){return e.item_type===`TAKEN`||e.item_type===`FUTURE`?e.course:null}function dn(e,t){let n=un(t);return n===null||t.is_excluded||cn(n)?!1:[...e.taken_items,...e.future_items].filter(e=>!e.is_excluded&&un(e)?.id===n.id).length>1}var er=c.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`,tr=c.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(140px, 100%), 1fr));
    gap: 8px;
`,nr=[[`기초필수`,`Basic Required`],[`기초선택`,`Basic Elective`],[`전공필수`,`Major Required`],[`전공선택`,`Major Elective`],[`졸업연구`,`Thesis Study(Undergraduate)`],[`교양필수`,`General Required`],[`인문사회선택`,`Humanities & Social Elective`],[`자유선택`,`Other Elective`]];function rr({departments:e,defaultDepartmentId:t,year:n,semester:r,busy:i,onAdd:a}){let{t:o,i18n:s}=u(),[c,l]=A.useState(0),[d,f]=A.useState(3),[p,m]=A.useState(0),[h,g]=A.useState(t);A.useEffect(()=>g(t),[t]);let _=!Number.isInteger(d)||!Number.isInteger(p)||d<0||p<0;return O(er,{children:[D(I,{children:o(`planner.arbitrary.title`)}),O(tr,{children:[O(F,{children:[o(`planner.arbitrary.department`),D(P,{value:h,onChange:e=>g(Number(e.target.value)),children:e.map(e=>D(`option`,{value:e.id,children:s.resolvedLanguage===`en`?e.name_en:e.name},e.id))})]}),O(F,{children:[o(`planner.arbitrary.type`),D(P,{value:c,onChange:e=>l(Number(e.target.value)),children:nr.map((e,t)=>D(`option`,{value:t,children:o(`planner.categories.${e[1]}`)},e[1]))})]}),O(F,{children:[o(`planner.arbitrary.credit`),D(N,{type:`number`,min:0,step:1,value:d,onChange:e=>f(Number(e.target.value))})]}),O(F,{children:[o(`planner.arbitrary.creditAU`),D(N,{type:`number`,min:0,step:1,value:p,onChange:e=>m(Number(e.target.value))})]})]}),D(j,{$primary:!0,type:`button`,disabled:i||_,onClick:()=>{let t=e.find(e=>e.id===h),i=nr[c];t!==void 0&&i!==void 0&&a({year:n,semester:r,department:t,type:i[0],typeEn:i[1],credit:d,creditAU:p})},children:o(`planner.actions.addArbitrary`)})]})}var ir=c.section`
    display: flex;
    flex-direction: column;
    gap: 12px;
`,ar=c.form`
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 8px;

    ${m.mobile} {
        grid-template-columns: minmax(0, 1fr);
    }
`,or=c.div`
    display: grid;
    max-height: 220px;
    grid-template-columns: repeat(auto-fit, minmax(min(190px, 100%), 1fr));
    gap: 6px;
    overflow-y: auto;
`,sr=c.button`
    min-width: 0;
    border: 1px solid
        ${({$selected:e,theme:t})=>e?t.colors.Highlight.default:t.colors.Line.default};
    border-radius: 6px;
    padding: 10px;
    color: ${({theme:e})=>e.colors.Text.default};
    background: ${({$selected:e,theme:t})=>e?t.colors.Background.Button.highlight:t.colors.Background.Block.default};
    font: inherit;
    text-align: start;
    cursor: pointer;
    transition: background-color 120ms ease;

    &:hover:not(:disabled) {
        background-color: ${({$selected:e,theme:t})=>e?t.colors.Background.Button.highlightDark:t.colors.Background.Button.dark};
    }

    &:focus-visible {
        outline: 2px solid ${({theme:e})=>e.colors.Highlight.default};
        outline-offset: 2px;
    }
`,cr=c.span`
    display: block;
    margin-bottom: 3px;
    color: ${({theme:e})=>e.colors.Text.placeholder};
    font-size: ${({theme:e})=>e.fonts.Small.fontSize}px;
`,lr=c.button`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 10px;
    border: 1px solid ${({theme:e})=>e.colors.Highlight.default};
    border-radius: 999px;
    color: ${({theme:e})=>e.colors.Highlight.default};
    background: ${({theme:e})=>e.colors.Background.Button.highlight};
    font-size: ${({theme:e})=>e.fonts.Small.fontSize}px;
    cursor: pointer;

    &:focus-visible {
        outline: 2px solid ${({theme:e})=>e.colors.Highlight.default};
        outline-offset: 2px;
    }
`,ur=c.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(140px, 100%), 1fr));
    gap: 8px;
`,dr=c.hr`
    width: 100%;
    margin: 4px 0;
    border: 0;
    border-top: 1px solid ${({theme:e})=>e.colors.Line.default};
`,ei=[1,2,3,4];function ti({planner:e,departments:t,busy:n,year:r,semester:i,onYearChange:a,onSemesterChange:o,keywordInputRef:s,drillTypeKo:c=null,onDrillTypeClear:l,onAddFuture:d,onAddArbitrary:f}){let{t:p,i18n:m}=u(),[h,g]=A.useState(``),[v,y]=A.useState(null),[b,x]=A.useState(!1),S=w(`GET`,`/planner-courses`,{enabled:b,apiPrefix:`/api`,apiPath:`/courses`,select:e=>ee.parse(e)}),C=S.query.data?.find(e=>e.id===v)??null,T=C===null?`none`:ln(e,C);return O(ir,{"aria-labelledby":`planner-course-search-title`,children:[D(I,{id:`planner-course-search-title`,children:p(`planner.search.title`)}),O(ar,{onSubmit:e=>{e.preventDefault(),h.trim()!==``&&(S.setParams({keyword:h.trim(),offset:0,limit:20}),x(!0))},children:[D(N,{"aria-label":p(`planner.search.keyword`),ref:s,value:h,onChange:e=>g(e.target.value),placeholder:p(`planner.search.placeholder`)}),D(j,{$primary:!0,type:`submit`,disabled:n,children:p(`planner.actions.search`)})]}),c!==null&&O(lr,{type:`button`,onClick:()=>l?.(),children:[p(`planner.search.drillChip`,{type:c}),` ✕`]}),D(or,{children:function(e,t){return t===null?[...e]:e.filter(e=>e.type===t)}(S.query.data??[],c).map(e=>O(sr,{type:`button`,$selected:e.id===v,"aria-pressed":e.id===v,onClick:()=>y(e.id),children:[D(cr,{children:e.old_code}),m.resolvedLanguage===`en`?e.title_en:e.title]},e.id))}),O(ur,{children:[O(F,{children:[p(`planner.grid.targetYear`),D(P,{value:r,onChange:e=>a(Number(e.target.value)),children:Array.from({length:e.end_year-e.start_year+1},(t,n)=>e.start_year+n).map(e=>D(`option`,{value:e,children:e},e))})]}),O(F,{children:[p(`planner.grid.targetSemester`),D(P,{value:i,onChange:e=>o(_.parse(Number(e.target.value))),children:ei.map(e=>D(`option`,{value:e,children:p(`planner.semesters.${e}`)},e))})]})]}),T===`future`?D(M,{role:`status`,"aria-live":`polite`,children:p(`planner.search.duplicate`)}):D(j,{$primary:!0,type:`button`,disabled:n||C===null,onClick:()=>{if(C===null)return;let e=T===`taken`&&window.confirm(p(`planner.search.takenDuplicateConfirm`));(T!==`taken`||e)&&d(C,r,i,{excludeTakenDuplicates:e})},children:p(`planner.actions.addCourse`)}),D(dr,{}),D(rr,{departments:t,defaultDepartmentId:e.major_track.department.id,year:r,semester:i,busy:n,onAdd:f})]})}var ni=[1,2,3,4];function ri({planner:e}){let{t,i18n:n}=u(),r=[];for(let t=e.start_year;t<=e.end_year;t+=1)r.push(t);let i=e=>n.resolvedLanguage===`en`?e.title_en:e.title;return O(l,{direction:`column`,gap:10,children:[D(I,{children:t(`planner.roadmap.title`)}),e.future_items.length===0&&D(f,{type:`Small`,color:`Text.placeholder`,children:t(`planner.roadmap.empty`)}),D(l,{direction:`column`,gap:6,children:r.map(n=>O(l,{direction:`row`,align:`stretch`,gap:6,"data-testid":`roadmap-year-row`,children:[D(f,{type:`SmallBold`,color:`Text.light`,children:n}),ni.map(r=>{let a=e.future_items.filter(e=>e.year===n&&e.semester===r);return O(l,{direction:`column`,gap:4,"data-roadmap-cell":`${n}-${r}`,children:[D(f,{type:`Smaller`,color:`Text.placeholder`,children:t(`planner.semesters.${r}`)}),a.map(e=>D(f,{type:`Smaller`,children:i(e.course)},e.id))]},r)})]},n))})]})}var ii=c.nav`
    display: flex;
    width: 100%;
    min-width: 0;
    box-sizing: border-box;
    flex-direction: column;
    gap: 8px;
    padding: 16px;
    border-radius: 12px;
    background: ${({theme:e})=>e.colors.Background.Section.default};
    box-shadow: ${({theme:e})=>e.elevation.surface};

    ${m.tablet} {
        gap: 6px;
        padding: 12px;
    }
`,ai=c.div`
    display: flex;
    min-width: 0;
    align-items: center;
    gap: 8px;

    ${m.mobile} {
        flex-direction: column;
        align-items: stretch;
        gap: 6px;
    }
`,oi=c.div`
    display: flex;
    min-width: 0;
    flex: 1 1 auto;
    gap: 6px;
    overflow-x: auto;
    overflow-y: hidden;
    scroll-snap-type: x proximity;
`,si=c.div`
    display: flex;
    flex: 0 0 auto;
    flex-wrap: wrap;
    gap: 6px;
`,ci=c.button`
    min-width: 0;
    border: 1px solid
        ${({$selected:e,theme:t})=>e?t.colors.Highlight.default:t.colors.Line.default};
    border-radius: 6px;
    padding: 10px 12px;
    color: ${({$selected:e,theme:t})=>e?t.colors.Highlight.default:t.colors.Text.default};
    background: ${({$selected:e,theme:t})=>e?t.colors.Background.Button.highlight:t.colors.Background.Button.default};
    font: inherit;
    text-align: start;
    cursor: pointer;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    transition: background-color 120ms ease;

    flex: 0 0 min(180px, 42vw);
    scroll-snap-align: start;

    &:hover:not(:disabled) {
        background-color: ${({$selected:e,theme:t})=>e?t.colors.Background.Button.highlightDark:t.colors.Background.Block.darker};
    }

    &:focus-visible {
        outline: 2px solid ${({theme:e})=>e.colors.Highlight.default};
        outline-offset: 2px;
    }
`;function li({planners:e,selectedPlannerId:t,busy:n,onSelect:r,onCreate:i,onDelete:a,onReorder:o}){let{t:s}=u(),c=e.findIndex(e=>e.id===t);return O(ii,{"aria-label":s(`planner.list.title`),children:[D(I,{children:s(`planner.list.title`)}),O(ai,{children:[O(oi,{children:[e.map((e,n)=>D(ci,{$selected:e.id===t,"aria-pressed":e.id===t,onClick:()=>r(e.id),children:s(`planner.list.item`,{index:n+1})},e.id)),e.length===0&&D(f,{type:`Small`,color:`Text.placeholder`,children:s(`planner.list.empty`)})]}),O(si,{children:[D(j,{$primary:!0,disabled:n,onClick:()=>void i(!1),"aria-label":s(`planner.actions.create`),children:D(v,{size:16,color:`inherit`,children:D(ie,{})})}),D(j,{disabled:n||t===null,onClick:()=>void i(!0),"aria-label":s(`planner.actions.copy`),children:D(v,{size:16,color:`inherit`,children:D(ae,{})})}),D(j,{disabled:n||c<=0,onClick:()=>void o(-1),"aria-label":s(`planner.actions.moveUp`),children:D(v,{size:16,color:`inherit`,children:D(ue,{})})}),D(j,{disabled:n||c<0||c>=e.length-1,onClick:()=>void o(1),"aria-label":s(`planner.actions.moveDown`),children:D(v,{size:16,color:`inherit`,children:D(oe,{})})}),D(j,{$danger:!0,disabled:n||t===null,onClick:()=>{window.confirm(s(`planner.actions.deleteConfirm`))&&a()},"aria-label":s(`planner.actions.delete`),children:D(v,{size:16,color:`inherit`,children:D(le,{})})})]})]})]})}function ui(e){return e.item_type===`TAKEN`?e.lecture.credit:e.item_type===`FUTURE`?e.course.credit:e.credit}function di(e){return e.item_type===`TAKEN`?e.lecture.credit_au:e.item_type===`FUTURE`?e.course.credit_au:e.credit_au}function ea(e){return e.item_type===`TAKEN`?e.lecture.type_en:e.item_type===`FUTURE`?e.course.type_en:e.type_en}function ta(e){return e.item_type===`TAKEN`?e.lecture.department_code:e.item_type===`FUTURE`?e.course.department.code:e.department?.code??null}function q(e=0){return{taken:0,planned:0,required:e}}function J(e,t,n){e[t]+=n}function na(e){let t=e.additional_tracks.find(e=>e.type===`ADVANCED`),n={key:`PRIMARY:${e.major_track.department.code}`,type:t===void 0?`PRIMARY`:`ADVANCED`,department:e.major_track.department,required:q(e.major_track.major_required+(t?.major_required??0)),elective:q(e.major_track.major_elective+(t?.major_elective??0))},r={DOUBLE:0,MINOR:1,INTERDISCIPLINARY:2};return[n,...e.additional_tracks.filter(e=>e.type!==`ADVANCED`).sort((e,t)=>r[e.type]-r[t.type]).map(e=>({key:`${e.type}:${e.department?.code??e.id}`,type:e.type,department:e.department,required:q(e.major_required),elective:q(e.major_elective)}))]}function ra(e){let t=Math.max(0,e.required.taken-e.required.required);e.required.taken-=t,e.elective.taken+=t;let n=Math.max(0,e.required.required-e.required.taken),r=Math.max(0,e.required.planned-n);e.required.planned-=r,e.elective.planned+=r}function ia(e){let t=e.additional_tracks.some(e=>e.type===`DOUBLE`),n={credit:q(e.general_track.total_credit),au:q(e.general_track.total_au)},r=q(e.general_track.basic_required),i=q(t?e.major_track.basic_elective_doublemajor:e.general_track.basic_elective),a=q(t?e.general_track.thesis_study_doublemajor:e.general_track.thesis_study),o={credit:q(e.general_track.general_required_credit),au:q(e.general_track.general_required_au)},s=q(t?e.general_track.humanities_doublemajor:e.general_track.humanities),c=q(),l=na(e),u=[...e.taken_items,...e.future_items,...e.arbitrary_items];for(let e of u){if(e.is_excluded)continue;let t=e.item_type===`TAKEN`?`taken`:`planned`,u=ui(e),d=di(e);J(n.credit,t,u),J(n.au,t,d);let f=ea(e);if(f===`Basic Required`)J(r,t,u);else if(f===`Basic Elective`)J(i,t,u);else if(f===`Thesis Study(Undergraduate)`)J(a,t,u);else if(f===`Individual Study`)J(c,t,u);else if(f===`General Required`||f===`Mandatory General Courses`)J(o.credit,t,u),J(o.au,t,d);else if(f.startsWith(`Humanities & Social Elective`))J(s,t,u);else if(f===`Major Required`||f===`Major Elective`||f===`Elective(Graduate)`){let n=ta(e),r=l.find(e=>e.department?.code===n);J(r===void 0?c:f===`Major Required`?r.required:r.elective,t,u)}else J(c,t,u)}return l.forEach(ra),{total:n,basicRequired:r,basicElective:i,thesisStudy:a,generalRequired:o,humanities:s,other:c,majors:l}}var aa=c.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr));
    gap: 8px;
`,oa=c.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px;
    border: 1px solid ${({theme:e})=>e.colors.Line.default};
    border-radius: 8px;
    background: ${({theme:e})=>e.colors.Background.Block.default};
    cursor: ${({$selectable:e})=>e?`pointer`:`default`};

    &:focus-visible {
        outline: 2px solid ${({theme:e})=>e.colors.Highlight.default};
        outline-offset: 2px;
    }
`,sa=c.span`
    color: ${({theme:e})=>e.colors.Text.light};
    font-size: ${({theme:e})=>e.fonts.Small.fontSize}px;
`,Y=c.span`
    white-space: nowrap;
`,ca=c.strong`
    color: ${({theme:e})=>e.colors.Text.default};
    font-size: ${({theme:e})=>e.fonts.Big.fontSize}px;
`,la=c.div`
    display: flex;
    height: 5px;
    margin-top: auto;
    overflow: hidden;
    border-radius: 999px;
    background: ${({theme:e})=>e.colors.Line.default};
`,ua=c.div`
    width: ${({$ratio:e})=>`${Math.min(100,Math.max(0,e*100))}%`};
    height: 100%;
    background: ${({theme:e})=>e.colors.Highlight.default};
`,da=c.div`
    width: ${({$ratio:e})=>`${Math.min(100,Math.max(0,e*100))}%`};
    height: 100%;
    background-color: ${({theme:e})=>e.colors.Highlight.subtle};
    background-image: repeating-linear-gradient(
        45deg,
        ${({theme:e})=>e.colors.Highlight.default} 0 3px,
        transparent 3px 6px
    );
`;function eo(e){if(e.required===0)return{taken:0,planned:0};let t=Math.min(1,Math.max(0,e.taken/e.required));return{taken:t,planned:Math.min(Math.max(0,1-t),Math.max(0,e.planned/e.required))}}function X({label:e,progress:t,unit:n,trackId:r,onSelect:i}){let{t:a}=u(),o=t.taken+t.planned,s=eo(t);return O(oa,{as:i===void 0?`div`:`button`,...i===void 0?{}:{type:`button`,onClick:i},$selectable:i!==void 0,children:[D(sa,{children:e}),O(ca,{children:[o,` / `,t.required,` `,n]}),D(sa,{children:a(`planner.summary.breakdown`,{taken:t.taken,planned:t.planned})}),O(la,{"aria-hidden":`true`,"data-track":r,children:[D(ua,{"data-segment":`taken`,"data-ratio":s.taken,$ratio:s.taken}),t.planned>0&&D(da,{"data-segment":`planned`,"data-ratio":s.planned,$ratio:s.planned})]})]})}function to({planner:e,onSelectCategory:t}){let{t:n,i18n:r}=u(),i=ia(e),a=n(`planner.summary.units.credit`),o=n(`planner.summary.units.au`),s=[[`totalCredit`,i.total.credit,a],[`totalAu`,i.total.au,o],[`basicRequired`,i.basicRequired,a],[`basicElective`,i.basicElective,a],[`thesisStudy`,i.thesisStudy,a],[`generalRequiredCredit`,i.generalRequired.credit,a],[`generalRequiredAu`,i.generalRequired.au,o],[`humanities`,i.humanities,a],[`other`,i.other,a]],c={basicRequired:K.basicRequired,basicElective:K.basicElective,thesisStudy:K.thesisStudy,generalRequiredCredit:K.generalRequired,generalRequiredAu:K.generalRequired,humanities:K.humanities};return O(`section`,{"aria-labelledby":`planner-summary-title`,children:[D(I,{id:`planner-summary-title`,children:n(`planner.summary.title`)}),D(M,{role:`note`,children:n(`planner.summary.disclaimer`)}),O(aa,{children:[s.map(([e,r,i])=>{let a=c[e];return D(X,{label:n(`planner.summary.categories.${e}`),progress:r,unit:i,trackId:e,onSelect:t!==void 0&&a!==void 0?()=>t(a):void 0},e)}),i.majors.flatMap(e=>{let i=e.department?r.resolvedLanguage===`en`?e.department.name_en:e.department.name:null,o=n(`planner.trackTypes.${e.type}`),s=e=>O(k,{children:[i!==null&&O(k,{children:[D(Y,{children:i}),` · `]}),D(Y,{children:o}),` · `,D(Y,{children:e})]});return[D(X,{label:s(n(`planner.summary.categories.majorRequired`)),progress:e.required,unit:a,trackId:`${e.key}:required`,onSelect:t===void 0?void 0:()=>t(K.majorRequired)},`${e.key}:required`),D(X,{label:s(n(`planner.summary.categories.majorElective`)),progress:e.elective,unit:a,trackId:`${e.key}:elective`,onSelect:t===void 0?void 0:()=>t(K.majorElective)},`${e.key}:elective`)]})]})]})}function no(e){let t=e.map(e=>ia(e));if(t.length===0)return[];let n=(e,n)=>{let r=t.map(e=>n(e));return{key:e,taken:r.map(e=>e.taken),planned:r.map(e=>e.planned),required:r[0]?.required??0}},r=e=>n(`major${e===`required`?`Required`:`Elective`}`,t=>{let n=t.majors[0];if(n===void 0)return{taken:0,planned:0,required:0};let r=n[e];return{taken:r.taken,planned:r.planned,required:r.required}});return[n(`totalCredit`,e=>({taken:e.total.credit.taken,planned:e.total.credit.planned,required:e.total.credit.required})),n(`basicRequired`,e=>e.basicRequired),n(`thesisStudy`,e=>e.thesisStudy),n(`generalRequired`,e=>({taken:e.generalRequired.credit.taken,planned:e.generalRequired.credit.planned,required:e.generalRequired.credit.required})),n(`humanities`,e=>e.humanities),r(`required`),r(`elective`)]}var ro=c.table`
    width: 100%;
    border-collapse: collapse;
    font-size: ${({theme:e})=>e.fonts.Small.fontSize}px;
`,io=c.td`
    padding: 6px 8px;
    border-bottom: 1px solid ${({theme:e})=>e.colors.Line.default};
    color: ${({theme:e})=>e.colors.Text.default};
`,ao=c.th`
    padding: 6px 8px;
    border-bottom: 1px solid ${({theme:e})=>e.colors.Line.block};
    color: ${({theme:e})=>e.colors.Text.light};
    font-weight: ${({theme:e})=>e.fonts.NormalBold.fontWeight};
    text-align: start;
`;function oo({planners:e,selectedId:t}){let{t:n}=u(),r=e.find(e=>e.id===t);if(r===void 0)return null;let i=[r,...e.filter(e=>e.id!==t)],a=no(i);return O(k,{children:[D(I,{children:n(`planner.comparison.title`)}),O(ro,{children:[D(`thead`,{children:O(`tr`,{children:[D(ao,{children:n(`planner.comparison.category`)}),i.map((e,t)=>D(ao,{children:n(`planner.list.item`,{index:t+1})},e.id))]})}),D(`tbody`,{children:a.map(e=>O(`tr`,{children:[D(io,{children:n(`planner.summary.categories.${e.key}`)}),e.taken.map((t,n)=>O(io,{children:[t,` + `,e.planned[n],` / `,e.required]},n))]},e.key))})]})]})}var so=c.article`
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 6px;
    padding: 10px;
    border-radius: 6px;
    background: ${({theme:e})=>e.colors.Background.Section.default};
    opacity: ${({$excluded:e})=>e?.55:1};
`,co=c.strong`
    overflow: hidden;
    color: ${({theme:e})=>e.colors.Text.default};
    font-size: ${({theme:e})=>e.fonts.Normal.fontSize}px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,lo=c.span`
    color: ${({theme:e})=>e.colors.Text.placeholder};
    font-size: ${({theme:e})=>e.fonts.Small.fontSize}px;
`,uo=c.span`
    display: inline-flex;
    width: 18px;
    height: 18px;
    align-items: center;
    justify-content: center;
    margin-left: 6px;
    border-radius: 50%;
    color: ${({theme:e})=>e.colors.Text.onHighlight.default};
    background: ${({theme:e})=>e.colors.Highlight.dark};
    font-weight: 700;
`,es=c.div`
    display: flex;
    min-width: 0;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
`,ts=c(P)`
    width: auto;
    min-width: 96px;
    flex: 1 1 96px;
`,ns=[1,2,3,4];function rs({planner:e,item:t,title:n,code:r,busy:i,onUpdate:a,onRemove:o}){let{t:s}=u(),c=t.item_type===`TAKEN`?{credit:t.lecture.credit,creditAU:t.lecture.credit_au}:t.item_type===`FUTURE`?{credit:t.course.credit,creditAU:t.course.credit_au}:{credit:t.credit,creditAU:t.credit_au};return O(so,{$excluded:t.is_excluded,children:[D(co,{title:n,children:n}),O(lo,{children:[r,` · `,c.credit,s(`planner.items.credits`),c.creditAU>0&&O(k,{children:[` · `,c.creditAU,` `,s(`planner.items.au`)]}),dn(e,t)&&D(uo,{"aria-label":s(`planner.items.duplicate`),title:s(`planner.items.duplicate`),children:`!`})]}),O(es,{children:[D(j,{type:`button`,disabled:i,onClick:()=>void a(t,{isExcluded:!t.is_excluded}),children:s(t.is_excluded?`planner.actions.include`:`planner.actions.exclude`)}),t.item_type!==`TAKEN`&&D(ts,{"aria-label":s(`planner.actions.changeSemester`),value:t.semester,disabled:i,onChange:e=>void a(t,{semester:_.parse(Number(e.target.value))}),children:ns.map(e=>D(`option`,{value:e,children:s(`planner.semesters.${e}`)},e))}),t.item_type!==`TAKEN`&&D(j,{$danger:!0,type:`button`,disabled:i,"aria-label":s(`planner.actions.removeItem`),onClick:()=>{window.confirm(s(`planner.actions.removeItemConfirm`))&&o(t)},children:D(v,{size:14,color:`inherit`,children:D(le,{})})})]})]})}var is=c.div`
    display: flex;
    flex-direction: column;
    gap: 16px;
`,as=c.section`
    display: flex;
    flex-direction: column;
    gap: 8px;
`,os=c.h3`
    margin: 0;
    color: ${({theme:e})=>e.colors.Text.default};
    font-size: ${({theme:e})=>e.fonts.NormalBold.fontSize}px;
`,ss=c.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(210px, 100%), 1fr));
    gap: 8px;

    ${m.tablet} {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    ${m.mobile} {
        grid-template-columns: minmax(0, 1fr);
    }
`,cs=c.div`
    display: flex;
    min-width: 0;
    align-self: start;
    flex-direction: column;
    gap: 8px;
    padding: 10px;
    border: 1px solid ${({theme:e})=>e.colors.Line.default};
    border-radius: 8px;
    background: ${({theme:e})=>e.colors.Background.Block.default};
`,ls=c.h4`
    margin: 0;
    color: ${({theme:e})=>e.colors.Text.light};
    font-size: ${({theme:e})=>e.fonts.SmallBold.fontSize}px;
`,us=c.button`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 28px;
    padding: 3px 10px;
    border: 1px dashed ${({theme:e})=>e.colors.Notice.border};
    border-radius: 999px;
    color: ${({theme:e})=>e.colors.Notice.text};
    background: ${({theme:e})=>e.colors.Notice.background};
    font-size: ${({theme:e})=>e.fonts.Small.fontSize}px;
    white-space: nowrap;
    cursor: pointer;
    transition: background-color 120ms ease;

    &:hover:not(:disabled) {
        filter: brightness(0.97);
    }

    &:focus-visible {
        outline: 2px solid ${({theme:e})=>e.colors.Highlight.default};
        outline-offset: 2px;
    }

    &:disabled {
        cursor: not-allowed;
        color: ${({theme:e})=>e.colors.Text.disable};
        background: ${({theme:e})=>e.colors.Background.Input.disabled};
        border-color: ${({theme:e})=>e.colors.Line.block};
    }

    ${m.mobile} {
        min-height: 36px;
    }
`,ds=[1,2,3,4];function ec({planner:e,busy:t,onUpdate:n,onRemove:r,onRequestAdd:i}){let{t:a,i18n:o}=u(),s=[...e.taken_items,...e.future_items,...e.arbitrary_items],c=Array.from({length:e.end_year-e.start_year+1},(t,n)=>e.start_year+n),l=e=>e.item_type===`ARBITRARY`?o.resolvedLanguage===`en`?e.type_en:e.type:o.resolvedLanguage===`en`?e.course.title_en:e.course.title,d=e=>e.item_type===`ARBITRARY`?a(`planner.items.arbitrary`):e.course.old_code;return O(`section`,{"aria-labelledby":`semester-grid-title`,children:[D(I,{id:`semester-grid-title`,children:a(`planner.grid.title`)}),D(is,{children:c.map(o=>O(as,{children:[D(os,{children:a(`planner.grid.year`,{year:o})}),D(ss,{children:ds.map(c=>{let u=s.filter(e=>(e.item_type===`TAKEN`?e.lecture.year:e.year)===o&&(e.item_type===`TAKEN`?e.lecture.semester:e.semester)===c);return O(cs,{children:[D(ls,{children:a(`planner.semesters.${c}`)}),u.map(i=>D(rs,{planner:e,item:i,title:l(i),code:d(i),busy:t,onUpdate:n,onRemove:r},i.id)),u.length===0&&O(us,{type:`button`,"data-slot-chip":`true`,disabled:t,onClick:()=>i(o,c),children:[`+`,` `,a(`planner.grid.addHere`,{year:o,semester:a(`planner.semesters.${c}`)})]})]},c)})})]},o))})]})}function tc({planner:e,busy:t,onConfirm:n}){let{t:r,i18n:i}=u(),[a,o]=A.useState(new Set),[s,c]=A.useState(!1);A.useEffect(()=>{o(new Set)},[e.id]);let d=e.future_items.filter(e=>L({year:e.year,semester:e.semester},new Date));if(d.length===0)return null;let p=d.filter(e=>!a.has(e.id)),m=t||s||p.length===0,h=e=>{o(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})},g=()=>{c(!0),n(p).finally(()=>c(!1))},_=e=>i.resolvedLanguage===`en`?e.title_en:e.title;return O(l,{direction:`column`,gap:8,children:[D(f,{type:`NormalBold`,color:`Text.default`,children:r(`planner.wizard.title`)}),D(f,{type:`Small`,color:`Text.light`,children:r(`planner.wizard.description`,{count:d.length})}),D(l,{direction:`column`,gap:4,children:d.map(e=>O(`label`,{children:[D(`input`,{type:`checkbox`,checked:!a.has(e.id),onChange:()=>h(e.id)}),` `,r(`planner.wizard.item`,{year:e.year,semester:r(`planner.semesters.${e.semester}`),course:_(e.course)})]},e.id))}),D(l,{direction:`row`,justify:`flex-end`,gap:8,children:D(j,{type:`button`,$primary:!0,disabled:m,onClick:g,children:r(`planner.wizard.confirm`)})})]})}function nc({planner:e,tracks:t,busy:n,onSave:r}){let{t:i,i18n:a}=u(),o=new Date().getFullYear(),s=e.end_year-e.start_year+1,[c,d]=A.useState(e.start_year),[f,p]=A.useState(W.includes(s)?s:4),[m,h]=A.useState(e.general_track.id),[g,_]=A.useState(e.major_track.id),[v,y]=A.useState(e.additional_tracks.map(e=>e.id)),[b,x]=A.useState(``);A.useEffect(()=>{let t=e.end_year-e.start_year+1;d(e.start_year),p(W.includes(t)?t:4),h(e.general_track.id),_(e.major_track.id),y(e.additional_tracks.map(e=>e.id))},[e]);let S=A.useMemo(()=>{let t=function(e){return Array.from({length:Math.max(0,e-2015+1)},(e,t)=>t+2015)}(o);return e.start_year>=2e3&&e.start_year<=o?[...new Set([e.start_year,...t])].sort((e,t)=>e-t):t},[o,e.start_year]),C=t.general.filter(e=>e.end_year>=2020||e.id===m),w=t.major.filter(e=>e.end_year>=2020||e.id===g),ee=A.useMemo(()=>{let e=t.additional.filter(e=>e.end_year>=2020||v.includes(e.id)),n=b.trim().toLowerCase();return n===``?e:e.filter(e=>[e.department?.name??``,e.department?.name_en??``,e.type].join(` `).toLowerCase().includes(n))},[t.additional,v,b]),T=e=>a.resolvedLanguage===`en`?e.name_en:e.name;return O(de,{onSubmit:n=>{n.preventDefault();let a=t.general.find(e=>e.id===m),o=t.major.find(e=>e.id===g);if(a===void 0||o===void 0)return;let s=t.additional.filter(e=>v.includes(e.id)),l=rn(s,o);if(l!==null){window.alert(i(`planner.settings.errors.${l}`));return}let u={startYear:c,endYear:c+f-1,generalTrack:a,majorTrack:o,additionalTracks:s},d=an(e,u.startYear,u.endYear);if(d>0&&!window.confirm(i(`planner.settings.confirmRange`,{startYear:u.startYear,endYear:u.endYear,count:d})))return;let p=function(e){return[e.generalTrack,e.majorTrack,...e.additionalTracks].filter(t=>!G(t,e.startYear)).length}(u);p>0&&!window.confirm(i(`planner.settings.confirmIncompatible`,{startYear:u.startYear,count:p}))||r(u)},children:[D(I,{children:i(`planner.settings.title`)}),O(et,{children:[O(F,{children:[i(`planner.settings.startYear`),D(P,{value:c,onChange:e=>d(Number(e.target.value)),children:S.map(e=>D(`option`,{value:e,children:e},e))})]}),O(F,{children:[i(`planner.settings.duration`),D(P,{value:f,onChange:e=>p(Number(e.target.value)),children:W.map(e=>D(`option`,{value:e,children:i(`planner.settings.durationYears`,{count:e})},e))})]}),O(F,{children:[i(`planner.settings.generalTrack`),D(P,{value:m,onChange:e=>h(Number(e.target.value)),children:C.map(e=>D(`option`,{value:e.id,disabled:!G(e,c),children:e.is_foreign?i(`planner.settings.foreign`):i(`planner.settings.domestic`)},e.id))})]}),O(F,{children:[i(`planner.settings.majorTrack`),D(P,{value:g,onChange:e=>_(Number(e.target.value)),children:w.map(e=>D(`option`,{value:e.id,disabled:!G(e,c),children:T(e.department)},e.id))})]})]}),O(F,{children:[i(`planner.settings.additionalTracks`),D(N,{type:`text`,value:b,onChange:e=>x(e.target.value),"aria-label":i(`planner.settings.additionalFilter`),placeholder:i(`planner.settings.additionalFilterPlaceholder`)}),D(P,{multiple:!0,size:6,value:v.map(String),onChange:e=>y(Array.from(e.target.selectedOptions,e=>Number(e.value))),children:ee.map(n=>O(`option`,{value:n.id,disabled:nn(n,c,t.major.find(e=>e.id===g)??e.major_track),children:[i(`planner.trackTypes.${n.type}`),n.department===null?``:` · ${T(n.department)}`]},n.id))})]}),D(l,{direction:`row`,justify:`flex-end`,gap:8,children:D(j,{$primary:!0,type:`submit`,disabled:n,children:i(`planner.actions.save`)})})]})}var Z=`otlplus.tracks.signature`;function rc(e){let t=e=>Array.isArray(e)?`[${e.map(t).join(`,`)}]`:typeof e==`object`&&e?`{${Object.entries(e).sort(([e],[t])=>e<t?-1:+(e>t)).map(([e,n])=>`${JSON.stringify(e)}:${t(n)}`).join(`,`)}}`:JSON.stringify(e)??`null`;return ic(t(e))}function ic(e){let t=5381;for(let n=0;n<e.length;n+=1)t=(t<<5)+t+e.charCodeAt(n)|0;return`h${(t>>>0).toString(16)}`}function ac(e,t,n=Z){let r=rc(e),i=t.getItem(n);return i===null||i===r?{show:!1}:{show:!0,current:r}}function oc(e,t,n=Z){t.setItem(n,e)}var sc=c.main`
    display: flex;
    min-width: 0;
    min-height: 0;
    flex: 1 0 auto;
    flex-direction: column;
    gap: 12px;
    padding: 0 20px 20px;

    ${m.tablet} {
        padding: 0 8px 12px;
    }
`,Q=c(p)`
    width: 100%;
    min-width: 0;
    box-sizing: border-box;
    align-items: stretch;
    padding: 16px;

    ${m.mobile} {
        padding: 12px;
    }
`,cc=c.div`
    display: grid;
    min-width: 0;
    grid-template-columns: minmax(0, 1fr) minmax(300px, 340px);
    align-items: start;
    gap: 12px;

    ${m.tablet} {
        grid-template-columns: minmax(0, 1fr);
    }
`,lc=c.div`
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 12px;
`,uc=c.aside`
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 12px;
`,$=c(p)`
    min-height: 240px;
    padding: 24px;
`,dc=n(function(){return D(se,{flag:`planner-enabled`,children:D(el,{})})});function el(){let{t:e}=u(),t=sn(),n=t.selectedPlanner?.id??null,r=A.useRef(t.planners);r.current=t.planners;let i=A.useRef(null),[a,o]=A.useState(!1),[s,c]=A.useState(null);A.useEffect(()=>{let e=t.tracks;if(e===void 0)return;let n=ac(e,window.localStorage);o(n.show)},[t.tracks]);let p=()=>{let e=t.tracks;e!==void 0&&oc(rc(e),window.localStorage),o(!1)},[m,h]=A.useState({year:new Date().getFullYear(),semester:1});A.useEffect(()=>{re(`Page View`,{page:`Planner`})},[]),A.useEffect(()=>{if(n===null)return;let e=r.current.find(e=>e.id===n);e!==void 0&&h({year:e.start_year,semester:1})},[n]);let g=A.useMemo(()=>{let e=t.selectedPlanner;return e!==null&&e.future_items.some(e=>L({year:e.year,semester:e.semester},new Date))},[t.selectedPlanner]),_=async e=>{for(let n of e)await t.addArbitrary({year:n.year,semester:n.semester,department:n.course.department,type:n.course.type,typeEn:n.course.type_en,credit:n.course.credit,creditAU:n.course.credit_au}),await t.removeItem(n)},v=e=>{c(e),requestAnimationFrame(()=>{let e=i.current;e?.scrollIntoView({behavior:`smooth`,block:`center`}),e?.focus({preventScroll:!0})})},y=(e,t)=>{h({year:e,semester:t}),requestAnimationFrame(()=>{let e=i.current;e?.scrollIntoView({behavior:`smooth`,block:`center`}),e?.focus({preventScroll:!0})})},b=A.useMemo(()=>{let e=[...t.tracks?.major.map(e=>e.department)??[],...t.tracks?.additional.flatMap(e=>e.department===null?[]:[e.department])??[]];return e.filter((t,n)=>e.findIndex(e=>e.id===t.id)===n)},[t.tracks]);return t.isLoading?D(sc,{children:O($,{direction:`column`,align:`center`,justify:`center`,gap:12,children:[D(d,{}),D(f,{type:`Normal`,color:`Text.placeholder`,children:e(`planner.status.loading`)})]})}):O(sc,{children:[D(li,{planners:t.planners,selectedPlannerId:t.selectedPlannerId,busy:t.isBusy,onSelect:t.setSelectedPlannerId,onCreate:t.createPlanner,onDelete:t.deletePlanner,onReorder:t.reorderPlanner}),a&&O(M,{role:`status`,children:[e(`planner.notice.tracksUpdated`),D(l,{direction:`row`,justify:`flex-end`,gap:6,children:D(j,{type:`button`,onClick:p,children:e(`planner.notice.dismiss`)})})]}),t.error!==null&&t.error!==void 0&&O(Q,{direction:`column`,gap:6,children:[D(f,{type:`NormalBold`,color:`Highlight.dark`,children:e(`planner.status.error`)}),D(f,{type:`Small`,color:`Text.light`,children:t.error.message})]}),t.selectedPlanner===null||t.tracks===void 0?O($,{direction:`column`,align:`center`,justify:`center`,gap:12,children:[D(f,{type:`BiggerBold`,color:`Text.default`,children:e(`planner.empty.title`)}),D(f,{type:`Normal`,color:`Text.placeholder`,children:e(`planner.empty.description`)}),D(j,{$primary:!0,disabled:t.isBusy||t.tracks===void 0,onClick:()=>void t.createPlanner(!1),children:e(`planner.actions.create`)})]}):O(cc,{children:[O(lc,{children:[g&&D(Q,{direction:`column`,gap:12,children:D(tc,{planner:t.selectedPlanner,busy:t.isBusy,onConfirm:_})}),D(Q,{direction:`column`,gap:12,children:D(ec,{planner:t.selectedPlanner,busy:t.isBusy,onUpdate:t.updateItem,onRemove:t.removeItem,onRequestAdd:y})}),D(Q,{direction:`column`,gap:12,children:D(ri,{planner:t.selectedPlanner})}),D(Q,{direction:`column`,gap:12,children:D(ti,{planner:t.selectedPlanner,departments:b,busy:t.isBusy,drillTypeKo:s,onDrillTypeClear:()=>c(null),year:m.year,semester:m.semester,onYearChange:e=>h(t=>({...t,year:e})),onSemesterChange:e=>h(t=>({...t,semester:e})),keywordInputRef:i,onAddFuture:t.addFuture,onAddArbitrary:t.addArbitrary})})]}),O(uc,{"aria-label":e(`planner.settings.title`),children:[D(Q,{direction:`column`,gap:12,children:D(nc,{planner:t.selectedPlanner,tracks:t.tracks,busy:t.isBusy,onSave:t.updateTracks})}),D(Q,{direction:`column`,gap:12,children:D(to,{planner:t.selectedPlanner,onSelectCategory:v})}),t.planners.length>=2&&D(Q,{direction:`column`,gap:12,children:D(oo,{planners:t.planners,selectedId:t.selectedPlanner.id})})]})]})]})}export{dc as default};
//# sourceMappingURL=planner-D5FJ2unR.js.map