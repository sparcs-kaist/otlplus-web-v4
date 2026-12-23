(function(){try{var e=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{};e.SENTRY_RELEASE={id:`aad87d7f3dcdaf72a4daaad307cd634827a4e079`};var t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`3f9abe51-4461-4a07-b87f-585196a4f44d`,e._sentryDebugIdIdentifier=`sentry-dbid-3f9abe51-4461-4a07-b87f-585196a4f44d`)}catch{}})();import{ct as e,dt as t}from"./jsx-runtime-CYHWdeWg.js";import{n,t as r}from"./FlexWrapper-YrLhU0YP.js";import{n as i}from"./useTranslation-CRb0W8vw.js";import{A as a,C as o,D as s,T as c,w as l}from"./axios-DiO1wVnl.js";import{T as u,d,et as f,nt as p}from"./useAPI-JpuBMeah.js";import{t as m}from"./Typography-D4C663IM.js";import{t as h}from"./Close-D9MhpIVc.js";import{t as g}from"./IconButton-DICUcSWy.js";import{t as _}from"./media-5EhJ8hyV.js";import{r as v}from"./TextInput-DoS2jNDO.js";import{n as y,r as b,t as x}from"./emotion-react-jsx-runtime.browser.esm-BY-DIkBk.js";var S=t(e(),1),C=n.div`
    width: 100%;
    height: 100%;
    display: grid;
    position: relative;
    grid-template-columns: ${({columns:e})=>e};
    grid-template-rows: ${({rows:e})=>e};
    gap: ${({gap:e})=>e};
    align-items: ${({alignItems:e})=>e??`start`};
    justify-items: ${({justifyItems:e})=>e??`start`};
    align-content: ${({alignContents:e})=>e??`start`};
    justify-content: ${({justifyContents:e})=>e??`start`};
    grid-auto-flow: ${({flow:e})=>e};
    padding: ${({padding:e})=>e??`0px`};
`,w=[`monday`,`tuesday`,`wednesday`,`thursday`,`friday`,`saturday`,`sunday`],T=e=>[e.red[1],e.red[2],e.orange[1],e.orange[2],e.yellow[1],e.yellow[2],e.green[1],e.green[2],e.green[3],e.blue[1],e.blue[2],e.purple[1],e.purple[2],e.pink[1],e.pink[2]],E=n(r)`
    display: none;
    grid-column: var(--hover-day);
    grid-row: var(--hover-start) / var(--hover-end);
    pointer-events: none;

    [data-is-dragging="true"] &,
    [data-is-dragging="wait"] & {
        display: flex;
    }

    transition: opacity 0.2s ease;

    [data-is-dragging="wait"] & {
        opacity: 0.5;
    }
`,D=n(r)`
    background: ${({theme:e})=>e.colors.Highlight.medium};
    border-radius: 4px;
`,ee=S.memo(function({style:e,className:t}){return y(E,{direction:`column`,gap:0,padding:`1px 0px`,align:`stretch`,style:e,className:t,children:y(D,{direction:`column`,gap:0,flex:`1 1 auto`})})}),O=`timetable-tile`,k=`lecture-tile`,A=`custom-block-tile`,j=e=>f`
    background: ${e.colors.Highlight.default};

    .tile-title,
    .friend-overlap-label {
        color: ${e.colors.Text.onHighlight.default};
    }

    .tile-info {
        color: ${e.colors.Text.onHighlight.muted};
    }

    .tile-delete-wrapper {
        pointer-events: auto;
        visibility: visible;
    }
`,te=p`${`
    0% { filter: brightness(1) drop-shadow(0 0 0px transparent); transform: scale(1); }
    50% { filter: brightness(1.8) drop-shadow(0 0 12px rgba(255, 255, 255, 0.8)); transform: scale(1.05) translateY(-2px); z-index: 10; }
    100% { filter: brightness(1) drop-shadow(0 0 0px transparent); transform: scale(1); }
`}`,ne=n(r)`
    opacity: 1;
    transition: opacity 0.2s ease;

    .custom-timetable:not([data-selected-items=""]) & {
        opacity: 0.5;
    }

    .custom-timetable[data-selected-items=""] &,
    .custom-timetable[data-selected-items~="${({itemKey:e})=>e}"] & {
        opacity: 1;
    }
`,M=n(r)`
    grid-column: ${({col:e})=>e};
    grid-row: ${({rowStart:e,rowEnd:t})=>e===void 0?`auto`:`${e} / ${t}`};
    overflow: hidden;
    pointer-events: none;
    position: relative;

    [data-selected-items~="${({itemKey:e})=>e}"] & {
        transform: translateY(-2px);
        box-shadow: ${({theme:e})=>e.elevation.raised};
    }

    [data-flash-items~="${({itemKey:e})=>e}"] & {
        animation: ${te} 0.3s ease-out forwards;
    }
`,N=n(ne)`
    background: ${({theme:e,colorIndex:t})=>{let n=T(e.colors.Tile.TimeTable.default);return n.at(t%n.length)}};
    border-radius: 2px;
    overflow: hidden;
    pointer-events: none;

    [data-ghost="true"] & {
        opacity: 0.8;
    }

    [data-interaction="true"] & {
        pointer-events: auto;
        cursor: pointer;
    }

    @media (hover: hover) {
        .custom-timetable[data-interaction="true"]:has(
                .${O}[data-item-key="${({itemKey:e})=>e}"]:hover
            )
            & {
            ${({theme:e})=>j(e)}
        }
    }

    [data-is-dragging="true"] & {
        pointer-events: none;
    }

    [data-selected-items~="${({itemKey:e})=>e}"] & {
        ${({theme:e})=>j(e)}
    }

    ${({lectureId:e,theme:t})=>e!==void 0&&f`
            @media (hover: hover) {
                .custom-timetable:not(:hover)[data-hovered-lectures~="${e}"] & {
                    ${j(t)}
                }
            }
        `}

    &[data-friend-overlap] .lecture-content {
        min-width: 0;
        min-height: 0;

        ${_.tablet} {
            padding: 2px;
        }
    }
`,P=n.div`
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    column-gap: 4px;
    align-items: start;
    width: 100%;
    min-width: 0;
    flex-shrink: 0;

    .tile-title {
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .friend-overlap-label {
        white-space: nowrap;
    }

    ${_.tablet} {
        display: flex;
        flex-direction: column;

        .friend-overlap-label {
            order: -1;
            align-self: flex-end;
            font-size: ${({theme:e})=>e.fonts.Smaller.fontSize}px;
            line-height: ${({theme:e})=>e.fonts.Smaller.lineHeight}px;
        }
    }
`;function F({item:e,overlapLabel:t}){let n=e.kind===a.LECTURE,r=y(m,{type:`SmallMedium`,className:n?`tile-title lecture-title`:`tile-title block-title`,color:`TimeTable.title`,children:n?`${e.data.name} ${e.data.subtitle}`:e.data.block_name});return t?b(P,{children:[r,y(m,{type:`SmallBold`,className:`friend-overlap-label`,color:`TimeTable.title`,children:t})]}):r}function re({item:e,classIdx:t,overlapLabel:n,timeLabel:r,overflow:i=!1}){let o=e.kind===a.LECTURE,s=o&&t!=null?e.data.classes[t]:null,c=o?`tile-info lecture-info`:`tile-info block-info`,l=o?[e.data.professors.map(e=>e.name).join(`, `),s==null?``:`(${s.buildingCode}) ${s.roomName}`]:[...e.data.place?[e.data.place]:[],...i&&r?[r]:[]];return b(x,{children:[y(F,{item:e,overlapLabel:o?n:void 0}),l.map((e,t)=>y(m,{type:`Small`,className:c,color:`TimeTable.detail`,children:e},t))]})}var I=n(r)`
    pointer-events: none;
    visibility: hidden;
    position: absolute;
    top: 4px;
    right: 4px;
    backdrop-filter: blur(16px);

    [data-item-deletable="false"] & {
        pointer-events: none !important;
        display: none !important;
    }
`;function ie({onDelete:e,ariaLabel:t,className:n=`tile-delete-wrapper lecture-delete-wrapper`}){return y(I,{direction:`column`,flex:`1 1 auto`,gap:0,className:n,onPointerDown:e=>e.stopPropagation(),onClick:e=>e.stopPropagation(),children:y(g,{"aria-label":t,styles:{padding:3},onClick:e,children:y(u,{size:12,style:{color:`rgba(255, 255, 255, 0.6)`,opacity:1,pointerEvents:`auto`},onClick:()=>{},children:y(h,{})})})})}var ae=S.memo(function({item:e,time:t,classIdx:n,displayedDayCount:o=5,overflow:c=!1,overlapLabel:l,onSelect:u,onHover:d,onLeave:f,onDelete:p}){let{t:m}=i(),h=e.kind===a.LECTURE,g=s(e),_=S.useCallback(t=>{u?.(e,t)},[u,e]),x=S.useCallback(()=>{d?.(e)},[d,e]),C=S.useCallback(()=>{f?.()},[f]),T=S.useCallback(()=>{p?.(e)},[p,e]),E=h&&n!==void 0?e.data.classes[n]:null;if(h&&n!==void 0&&E==null)return null;let D=`${m(`common.days.${w[t.day]}`)} ${v(t.begin)}–${v(t.end)}`,ee=h?e.data.courseId:e.data.id;return y(M,{direction:`column`,gap:0,padding:`1px 0px`,justify:`stretch`,align:`stretch`,col:Math.min(t.day,o-1)+1,rowStart:c?void 0:t.begin/30-14,rowEnd:c?void 0:t.end/30-14,itemKey:g,"data-class-time":t.day*24*60+t.begin,"data-custom-block-id":h?void 0:e.data.id,title:h?void 0:`${e.data.block_name} · ${D}`,onPointerDown:u?_:void 0,onPointerEnter:d?x:void 0,onPointerLeave:f?C:void 0,children:b(N,{itemKey:g,"data-item-key":g,direction:`row`,gap:0,flex:`1 1 auto`,align:`stretch`,justify:`stretch`,padding:`2px`,colorIndex:ee,lectureId:h?e.data.id:void 0,className:`${O} ${h?k:A}`,"data-friend-overlap":h&&l?!0:void 0,role:!h&&u?`button`:void 0,tabIndex:!h&&u?0:void 0,"aria-label":!h&&u?`${e.data.block_name} · ${D}`:void 0,onKeyDown:!h&&u?t=>{t.target===t.currentTarget&&(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),u(e))}:void 0,children:[y(r,{className:h?`lecture-content`:void 0,direction:`column`,justify:`center`,flex:`1 1 auto`,gap:0,padding:`4px`,children:y(r,{direction:`column`,gap:0,align:`flex-start`,style:{overflow:`hidden`},children:y(re,{item:e,classIdx:n,overlapLabel:l,timeLabel:D,overflow:c})})}),p&&y(ie,{onDelete:T,ariaLabel:h?void 0:`Delete custom block: ${e.data.block_name}`,className:h?`tile-delete-wrapper lecture-delete-wrapper`:`tile-delete-wrapper custom-block-delete-wrapper`})]})})}),oe=n(r)`
    grid-column: ${({day:e})=>e+1};
    grid-row: ${({begin:e,end:t})=>`${e+2} / ${t+2}`};
    pointer-events: none;
    backdrop-filter: grayscale(100%);
`,L=n(r)`
    border-radius: 2px;
`;function R({day:e,begin:t,end:n}){return y(oe,{direction:`column`,gap:0,day:e,begin:t,end:n,align:`stretch`,justify:`stretch`,children:y(L,{direction:`column`,gap:0,flex:`1 1 auto`})})}var z=n(r)`
    overflow: hidden;
    min-width: 0;
    min-height: 0;
    width: 100%;
    height: 100%;
`,B=n(N)`
    position: relative;
    min-width: 0;
    min-height: 0;
    width: 100%;
    height: 100%;
    cursor: pointer;

    [data-selected-items~="${({itemKey:e})=>e}"] & {
        transform: translateY(-2px);
        box-shadow: ${({theme:e})=>e.elevation.raised};
    }

    [data-flash-items~="${({itemKey:e})=>e}"] & {
        animation: ${te} 0.3s ease-out forwards;
    }

    &[data-friend-overlap] {
        ${_.tablet} {
            padding: 2px;
        }
    }
`;function V({lecture:e,classIdx:t,overlapLabel:n,deleteLecture:o}){let c=t==null?null:e.classes[t],{t:l}=i(),u={kind:a.LECTURE,data:e};return b(z,{direction:`column`,gap:2,align:`stretch`,justify:`stretch`,padding:`2px`,flex:`1 1 auto`,lectureId:e.id,children:[y(r,{direction:`column`,gap:0,align:`center`,children:c!=null&&w[c.day]&&c.begin!=null&&c.end!=null?b(m,{type:`Smaller`,color:`Text.light`,children:[l(`common.days.${w[c.day]}`),` `,v(c.begin),` -`,` `,v(c.end)]}):y(m,{type:`Smaller`,color:`Text.light`,children:l(`timetable.noTimeInfo`)})}),b(B,{itemKey:s(u),"data-item-key":s(u),direction:`column`,gap:0,align:`flex-start`,padding:`6px`,colorIndex:e.courseId,lectureId:e.id,flex:`1 1 auto`,className:`${O} ${k}`,"data-friend-overlap":n?!0:void 0,children:[y(re,{item:u,classIdx:t,overlapLabel:n}),o&&y(ie,{onDelete:o})]})]})}var H=8,se=24,ce=Array.from({length:17},(e,t)=>H+t),le=ce.map(e=>(e%12||12).toString()),U=(le.length-1)*2,ue=[`monday`,`tuesday`,`wednesday`,`thursday`,`friday`,`saturday`,`sunday`],W=20,de=.8,et=5,G=1,tt=n(C)`
    z-index: 1;
`,nt=n(r)`
    grid-row: 1;
    user-select: none;
    overflow: hidden;
`,rt=n(r)`
    overflow: auto;
    user-select: none;
    min-width: 0;
    min-height: 0;
    grid-row: 2;
    display: none;

    scrollbar-width: none;
    &::-webkit-scrollbar {
        display: none;
    }

    &.has-overflow {
        display: flex;
    }
`,it=n(C)`
    position: absolute;
    z-index: 2;
    pointer-events: none;

    --hover-day: 0;
    --hover-start: 0;
    --hover-end: 0;
`,K=n(r)`
    box-sizing: border-box;

    &.half {
        border-top: ${G}px dashed ${({theme:e})=>e.colors.Line.block};
    }

    &.hour {
        border-top: ${G}px solid ${({theme:e})=>e.colors.Line.block};
    }

    &.last {
        border-bottom: ${G}px solid ${({theme:e})=>e.colors.Line.darker};
    }

    &.bold {
        border-color: ${({theme:e})=>e.colors.Line.darker};
    }

    user-select: none;

    [data-need-time-filter="true"] & {
        pointer-events: auto;
        cursor: pointer;
        touch-action: none;

        @media (hover: hover) {
            :hover div {
                background: ${({theme:e})=>e.colors.Highlight.subtle};
            }
        }
    }

    [data-need-time-filter="true"][data-is-dragging="true"] & {
        :hover div {
            background: none;
        }

        cursor: ns-resize;
    }
`,at=S.memo(({dayIdx:e,timeIdx:t,...n})=>y(K,{direction:`column`,gap:0,padding:`1px`,align:`stretch`,justify:`stretch`,...n,children:y(r,{direction:`column`,gap:0,flex:`1 1 auto`,style:{borderRadius:`4px`,pointerEvents:`none`}})})),ot=n.div`
    display: contents;
`,st=S.memo(({lecture:e,displayedDayCount:t,overlapLabel:n,handleLectureTileHover:r,handleLectureTileLeave:i,handleLectureTileSelect:o,deleteLecture:s,isGhost:c=!1})=>{let l=S.useMemo(()=>({kind:a.LECTURE,data:e}),[e]),u=S.useCallback(()=>{r?.(e)},[r,e]),d=S.useCallback(()=>{i?.()},[i]),f=S.useCallback(t=>{o?.(e,t)},[o,e]),p=S.useCallback(()=>{s?.(e)},[s,e]);return y(ot,{"data-lecture-id":e.id,onPointerEnter:u,onPointerLeave:d,onPointerDown:f,onTouchMove:u,onTouchEnd:d,...c?{"data-ghost":!0}:{},children:e.classes.map((e,r)=>J(e,t)?y(ae,{item:l,time:e,classIdx:r,displayedDayCount:t,overlapLabel:n,onDelete:s?p:void 0},`${r}-lecture`):null)})}),q=n.div`
    display: contents;
    z-index: 4;

    .custom-timetable:has(.${k}:hover) .${k} {
        ${({theme:e})=>j(e)}
    }
`,ct=S.memo(({overlaps:e})=>y(q,{children:e.map((e,t)=>y(R,{...e},t))}));function J(e,t){if(!e)return!1;let n=e.begin/60-H,r=e.end/60-H,{day:i}=e;return d.Mon<=i&&i<t&&n>=0&&r<=16&&r-n>=.5&&e.begin%30==0&&e.end%30==0}var lt=n.div`
    display: contents;
    z-index: 3;
    overflow: hidden;
    pointer-events: auto;
`,ut=S.memo(({lecture:e,displayedDayCount:t,overlapLabel:n,isGhost:r,deleteLecture:i,handleLectureTileHover:a,handleLectureTileLeave:o,handleLectureTileSelect:s})=>{let c=S.useCallback(()=>{a?.(e)},[a,e]),l=S.useCallback(()=>{o?.()},[o]),u=S.useCallback(t=>{s?.(e,t)},[s,e]),d=S.useCallback(()=>{i?.(e)},[i,e]);return e.classes.length===0||e.classes.some(e=>!J(e,t))?y(lt,{"data-lecture-id":e.id,"data-ghost":r?!0:void 0,onPointerEnter:c,onPointerLeave:l,onPointerDown:u,onTouchMove:c,onTouchEnd:l,children:e.classes.length===0?y(V,{lecture:e,overlapLabel:n,deleteLecture:r||!i?void 0:d},e.id):e.classes.map((a,o)=>{let{day:s,begin:c,end:l}=a;return J({day:s,begin:c,end:l},t)?null:y(V,{lecture:e,classIdx:o,overlapLabel:n,deleteLecture:r||!i?void 0:d},o)})}):null}),dt=n.div`
    grid-column: ${({dayIndex:e})=>e+1};
    grid-row: 1 / -1;
    position: relative;
    top: calc(
        ${W}px + (100% - ${W*1.2}px) *
            ${({ratio:e})=>e}
    );
    width: 100%;
    height: 2px;
    background-color: ${({theme:e})=>e.colors.Highlight.default};
    z-index: 10;
    pointer-events: none;

    &::before {
        content: "";
        position: absolute;
        top: 50%;
        left: 0;
        transform: translateY(-50%);
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background-color: ${({theme:e})=>e.colors.Highlight.default};
    }
`,en=S.memo(function({timetableItems:e=[],overlappedLectureIds:t=[],displayedDayCount:n=5,selectedItems:u=[],hoveredItems:d=[],flashItemKeys:f,onItemSelect:p,onItemHover:h,onItemLeave:g,onItemDelete:_,cellWidth:v,needTimeFilter:x=!0,timeFilter:w,setTimeFilter:T,needItemInteraction:E=!0,needItemDeletable:D=!0,isCustomBlockSectionOpen:O=!1,customBlockDraftTimes:k=[],needCurrentTimeBar:A=!1}){let{t:j}=i(),te=ue.slice(0,n),ne=S.useMemo(()=>new Set(t),[t]),M=S.useMemo(()=>l(e),[e]),N=S.useMemo(()=>o(e),[e]),P=S.useMemo(()=>N.flatMap(e=>{let t={kind:a.CUSTOM,data:e};return e.times.map((n,r)=>({item:t,block:e,time:n,index:r}))}),[N]),F=S.useMemo(()=>l(u),[u]),re=S.useMemo(()=>o(u).map(e=>e.id),[u]),I=S.useMemo(()=>l(d),[d]),ie=(f??[]).filter(e=>e.startsWith(`lecture:`)).map(e=>Number(e.split(`:`)[1])),oe=S.useRef(null),L=S.useRef(null),R=S.useRef(null),z=S.useRef(!1),B=S.useRef(null),V=S.useRef(null),K=S.useRef(null),[ot,q]=S.useState(null),[lt,en]=S.useState(-1),Y=S.useCallback(()=>{let e=new Date,t=(e.getDay()+6)%7,r=e.getHours()+e.getMinutes()/60;if(r<H||r>se||t>=n){q(null);return}let i=(r-H)/16;q(i),en(t)},[n]);S.useEffect(()=>{if(!A)return;Y();let e=setInterval(Y,6e4);return window.addEventListener(`resize`,Y),()=>{clearInterval(e),window.removeEventListener(`resize`,Y)}},[A,Y]);let tn=S.useMemo(()=>{let e=[...M,...I,...F].filter(e=>e!=null),t=new Map;return e.forEach(e=>{t.set(e.id,e)}),Array.from(t.values())},[M,I,F]),X=S.useMemo(()=>{if(!E)return[];let e=I.filter(e=>!M.some(t=>t.id===e.id)),t=F.filter(e=>!M.some(t=>t.id===e.id)),n=new Map;return t.forEach(e=>n.set(e.id,e)),e.forEach(e=>n.set(e.id,e)),Array.from(n.values())},[I,F,M,E]),nn=S.useMemo(()=>{if(!E||X.length===0)return[];let t=[],n=e.flatMap(c);for(let e of X)for(let r of e.classes)for(let e of n){let n=Math.max(r.begin,e.begin),i=Math.min(r.end,e.end);r.day===e.day&&n<i&&t.push({day:r.day,begin:(n/60-H)*2,end:(i/60-H)*2})}return t},[X,e,E]),rn=tn.some(e=>e.classes.length===0||e.classes.some(e=>!J(e,n)))||P.some(({time:e})=>!J(e,n)),an=S.useCallback((e,t)=>{let n=document.elementFromPoint(e,t);if(n==null||!n.classList.contains(`background-grid-block`))return;let r=parseInt(n.getAttribute(`data-time-idx`)||``,10),i=parseInt(n.getAttribute(`data-day-idx`)||``,10);if(r==null||i==null)return;let a=r+2;R.current?.style.setProperty(`--hover-day`,(i+1).toString()),R.current?.style.setProperty(`--hover-start`,a.toString()),R.current?.style.setProperty(`--hover-end`,(a+1).toString()),R.current?.setAttribute(`data-is-dragging`,`true`),L.current?.setAttribute(`data-is-dragging`,`true`),z.current=!0,V.current=[r,r+1],K.current=i,B.current=r},[]),Z=S.useCallback((e,t)=>{let n=document.elementFromPoint(e,t);if(n==null||!n.classList.contains(`background-grid-block`))return;let r=parseInt(n.getAttribute(`data-time-idx`)||``,10);if(r==null)return;let i=B.current==null?r:B.current,a=r,o=Math.min(i,a),s=Math.max(i,a),c=o+2,l=s+3;R.current?.style.setProperty(`--hover-start`,c.toString()),R.current?.style.setProperty(`--hover-end`,l.toString()),V.current=[o,s+1]},[]),on=S.useCallback(()=>{let e=V.current!==null&&V.current[1]-V.current[0]>1;e&&V.current&&K.current!==null&&T?.({day:K.current,begin:(H+V.current[0]*.5)*60,end:(H+V.current[1]*.5)*60}),O?(R.current?.setAttribute(`data-is-dragging`,`false`),L.current?.setAttribute(`data-is-dragging`,`false`)):e?(R.current?.setAttribute(`data-is-dragging`,`wait`),L.current?.setAttribute(`data-is-dragging`,`wait`)):(V.current&&V.current[1]-V.current[0]<=1||!w)&&(R.current?.setAttribute(`data-is-dragging`,`false`),L.current?.setAttribute(`data-is-dragging`,`false`),T?.(null)),z.current=!1,V.current=null,K.current=null,B.current=null},[O,w,T]);S.useEffect(()=>{(!w||O&&!z.current)&&(R.current?.setAttribute(`data-is-dragging`,`false`),L.current?.setAttribute(`data-is-dragging`,`false`))},[w,O]);let sn=S.useCallback(e=>{!z.current&&x&&an(e.clientX,e.clientY)},[x]),cn=S.useCallback(e=>{z.current&&B.current!==null&&Z(e.clientX,e.clientY)},[Z]),ln=S.useCallback(e=>{if(!z.current||B.current===null)return;let t=e.touches[0];t!=null&&Z(t.clientX,t.clientY)},[Z]),un=S.useCallback(e=>{E&&h?.({kind:a.LECTURE,data:e})},[h,E]),dn=S.useCallback((e,t)=>{E&&p?.({kind:a.LECTURE,data:e},t)},[p,E]),Q=S.useCallback(()=>{g?.(),R.current?.setAttribute(`data-is-hovering`,`false`)},[g]),$=S.useCallback(e=>{E&&D&&(Q(),_?.(e))},[E,D,_,Q]),er=S.useCallback(e=>{$({kind:a.LECTURE,data:e})},[$]),tr=S.useCallback((e,t)=>{E&&p?.(e,t)},[E,p]),nr=S.useCallback(e=>{E&&h?.(e)},[E,h]);return y(r,{direction:`column`,gap:8,align:`stretch`,justify:`stretch`,flex:`1 1 auto`,style:{overflow:`hidden`},className:`custom-timetable`,ref:oe,"data-hovered-lectures":E?I.map(e=>e.id).join(` `):``,"data-selected-lectures":E?F.map(e=>e.id).join(` `):``,"data-selected-custom-blocks":E?re.join(` `):``,"data-selected-items":E?u.map(s).join(` `):``,"data-flash-items":(f??[]).join(` `),"data-flash-custom-blocks":(f??[]).filter(e=>e.startsWith(`custom:`)).map(e=>e.split(`:`)[1]).join(` `),"data-flash-lectures":ie.join(` `),"data-interaction":E,"data-item-deletable":D,onPointerLeave:Q,onTouchEnd:Q,children:b(C,{columns:`1fr`,rows:rn?`minmax(0, 1fr) 96px`:`1fr`,gap:`0px`,alignItems:`stretch`,justifyItems:`stretch`,flow:`column`,children:[b(nt,{direction:`row`,gap:10,align:`stretch`,justify:`stretch`,flex:`1 1 auto`,className:rn?`has-overflow`:``,children:[y(r,{direction:`column`,gap:0,align:`stretch`,padding:`${W*de}px 0 0 0`,children:y(r,{direction:`column`,gap:0,align:`end`,justify:`space-between`,flex:`1 1 auto`,style:{fontSize:`var(--timetable-hour-size, 8px)`},children:le.map((e,t)=>y(m,{color:`Text.dark`,children:e},t))})}),b(r,{direction:`column`,gap:0,align:`stretch`,justify:`stretch`,flex:`1 1 auto`,padding:`0 0 ${W*.19999999999999996}px 0`,className:`timetable-grid-wrapper`,children:[y(tt,{columns:`repeat(${n}, ${v||`1fr`})`,rows:`${W}px repeat(${U}, 1fr)`,flow:`column`,gap:`0px ${et}px`,alignItems:`stretch`,justifyItems:`stretch`,ref:L,"data-is-dragging":`false`,"data-need-time-filter":x,...x?{onPointerDown:sn,onPointerMove:cn,onPointerUp:on,onPointerLeave:on,onTouchMove:ln,onTouchEnd:on}:{},children:te.map((e,t)=>b(S.Fragment,{children:[y(r,{direction:`column`,gap:0,align:`center`,children:y(m,{type:`Small`,color:`Text.dark`,children:j(`common.days.${e}`)})}),Array.from({length:U}).map((n,r)=>y(at,{dayIdx:t,timeIdx:r,className:[`background-grid-block`,r%2==0?`hour`:`half`,r===U-1?`last`:``,r%2==0&&(ce[Math.floor(r/2)]||0)%6==0?`bold`:``].join(` `),"data-day-idx":t,"data-time-idx":r},`${e}-${r}-memo`))]},`${e}-${t}`))}),b(it,{columns:`repeat(${n}, ${v||`1fr`})`,rows:`${W}px repeat(${U}, 1fr)`,flow:`column`,gap:`${G}px ${et}px`,alignItems:`stretch`,justifyItems:`stretch`,padding:`0 0 ${W*.19999999999999996}px 0`,ref:R,"data-is-dragging":!1,children:[x&&y(ee,{}),O&&k.filter(e=>J(e,n)).map((e,t)=>y(ee,{className:`custom-block-draft-time`,style:{display:`flex`,opacity:.5,gridColumn:e.day+1,gridRow:`${(e.begin/60-H)*2+2} / ${(e.end/60-H)*2+2}`}},t)),M.map((e,t)=>y(st,{lecture:e,displayedDayCount:n,overlapLabel:ne.has(e.id)?j(`friends.overlapLabel`):void 0,deleteLecture:E&&D&&_?er:void 0,handleLectureTileHover:un,handleLectureTileLeave:Q,handleLectureTileSelect:dn},`${e.id}-lecture-tile-${t}`)),P.filter(({time:e})=>J(e,n)).map(({item:e,block:t,time:r,index:i})=>y(ae,{item:e,time:r,displayedDayCount:n,onSelect:E&&p?tr:void 0,onDelete:E&&D&&_?$:void 0,onHover:E?nr:void 0,onLeave:E?Q:void 0},`custom-block-${t.id}-${i}`)),X.map(e=>y(st,{lecture:e,displayedDayCount:n,isGhost:!0,handleLectureTileLeave:Q},`ghost-${e.id}`)),X.length>0&&y(ct,{overlaps:nn}),A&&ot!==null&&y(dt,{ratio:ot,dayIndex:lt})]})]})]}),y(rt,{direction:`column`,gap:0,align:`stretch`,justify:`stretch`,flex:`1 1 auto`,padding:`0 0 0 18px`,className:`overflow-grid-wrapper`+(rn?` has-overflow`:``),children:b(C,{columns:`repeat(${n}, ${v||`1fr`})`,rows:`minmax(56px, auto)`,gap:`4px ${et}px`,flow:`row`,alignItems:`stretch`,justifyItems:`stretch`,style:{height:`auto`,gridAutoRows:`minmax(56px, auto)`},children:[P.filter(({time:e})=>!J(e,n)).map(({item:e,block:t,time:r,index:i})=>y(ae,{item:e,time:r,displayedDayCount:n,onSelect:E&&p?tr:void 0,onDelete:E&&D&&_?$:void 0,onHover:E?nr:void 0,onLeave:E?Q:void 0,overflow:!0},`custom-overflow-${t.id}-${i}`)),tn.map((e,t)=>y(ut,{lecture:e,displayedDayCount:n,overlapLabel:ne.has(e.id)&&M.some(t=>t.id===e.id)?j(`friends.overlapLabel`):void 0,isGhost:M.every(t=>t.id!==e.id),deleteLecture:E&&D&&_?er:void 0,handleLectureTileSelect:dn,handleLectureTileHover:un,handleLectureTileLeave:Q},`${e.id}-overflow-${t}`))]})})]})})});export{T as n,en as t};
//# sourceMappingURL=CustomTimeTableGrid-BiwcRVzq.js.map