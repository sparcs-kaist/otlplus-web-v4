(function(){try{var e=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{};e.SENTRY_RELEASE={id:`0521001e4bcea51389529c030fad62805ce6039d`};var t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`80f66797-345f-4909-98ac-539cbd24c187`,e._sentryDebugIdIdentifier=`sentry-dbid-80f66797-345f-4909-98ac-539cbd24c187`)}catch{}})();import{ct as e,dt as t}from"./jsx-runtime-BSV5LdNE.js";import{n,t as r}from"./FlexWrapper-DJD0o7LT.js";import{n as i}from"./useTranslation-DJI9N_F6.js";import{C as a,O as o,T as s,j as c,w as l}from"./axios-BnoGS0Ce.js";import{T as u,d,et as f,nt as p}from"./useAPI-DuKBVU4y.js";import{t as m}from"./Typography-BFU6y9IF.js";import{t as h}from"./Close-xp2Wv30o.js";import{t as g}from"./IconButton-B7Z6dPpb.js";import{t as _}from"./media-0yrO2L3N.js";import{r as v}from"./TextInput-DglQCSQp.js";import{n as y,r as b,t as x}from"./emotion-react-jsx-runtime.browser.esm-ltUJ826u.js";var S=t(e(),1),C=n.div`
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
`,w=e=>e-480+2,T=[`monday`,`tuesday`,`wednesday`,`thursday`,`friday`,`saturday`,`sunday`],E=e=>[e.red[1],e.red[2],e.orange[1],e.orange[2],e.yellow[1],e.yellow[2],e.green[1],e.green[2],e.green[3],e.blue[1],e.blue[2],e.purple[1],e.purple[2],e.pink[1],e.pink[2]],D=n(r)`
    display: none;
    grid-column: var(--hover-day);
    grid-row: var(--hover-start) / var(--hover-end);
    min-height: 1px;
    pointer-events: none;

    [data-is-dragging="true"] &,
    [data-is-dragging="wait"] & {
        display: flex;
    }

    transition: opacity 0.2s ease;

    [data-is-dragging="wait"] & {
        opacity: 0.5;
    }
`,O=n(r)`
    background: ${({theme:e})=>e.colors.Highlight.medium};
    border-radius: 4px;
`,ee=S.memo(function({style:e,className:t}){return y(D,{direction:`column`,gap:0,padding:`1px 0px`,align:`stretch`,style:e,className:t,children:y(O,{direction:`column`,gap:0,flex:`1 1 auto`})})}),k=`timetable-tile`,A=`lecture-tile`,j=`custom-block-tile`,M=e=>f`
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
`,N=p`${`
    0% { filter: brightness(1) drop-shadow(0 0 0px transparent); transform: scale(1); }
    50% { filter: brightness(1.8) drop-shadow(0 0 12px rgba(255, 255, 255, 0.8)); transform: scale(1.05) translateY(-2px); z-index: 10; }
    100% { filter: brightness(1) drop-shadow(0 0 0px transparent); transform: scale(1); }
`}`,P=n(r)`
    opacity: 1;
    transition: opacity 0.2s ease;

    .custom-timetable:not([data-selected-items=""]) & {
        opacity: 0.5;
    }

    .custom-timetable[data-selected-items=""] &,
    .custom-timetable[data-selected-items~="${({itemKey:e})=>e}"] & {
        opacity: 1;
    }
`,te=n(r)`
    grid-column: ${({col:e})=>e};
    grid-row: ${({rowStart:e,rowEnd:t})=>e===void 0?`auto`:`${e} / ${t}`};
    overflow: hidden;
    min-height: 1px;
    pointer-events: none;
    position: relative;

    [data-selected-items~="${({itemKey:e})=>e}"] & {
        transform: translateY(-2px);
        box-shadow: ${({theme:e})=>e.elevation.raised};
    }

    [data-flash-items~="${({itemKey:e})=>e}"] & {
        animation: ${N} 0.3s ease-out forwards;
    }
`,F=n(P)`
    background: ${({theme:e,colorIndex:t})=>{let n=E(e.colors.Tile.TimeTable.default);return n.at(t%n.length)}};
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
                .${k}[data-item-key="${({itemKey:e})=>e}"]:hover
            )
            & {
            ${({theme:e})=>M(e)}
        }
    }

    [data-is-dragging="true"] & {
        pointer-events: none;
    }

    [data-selected-items~="${({itemKey:e})=>e}"] & {
        ${({theme:e})=>M(e)}
    }

    ${({lectureId:e,theme:t})=>e!==void 0&&f`
            @media (hover: hover) {
                .custom-timetable:not(:hover)[data-hovered-lectures~="${e}"] & {
                    ${M(t)}
                }
            }
        `}

    &[data-short-slot] {
        .tile-info {
            display: none;
        }

        .tile-title {
            font-size: ${({theme:e})=>e.fonts.Smaller.fontSize}px;
            line-height: 1;
            white-space: nowrap;
            max-width: 100%;
            overflow: hidden;
            text-overflow: ellipsis;
        }
    }

    &[data-friend-overlap] .lecture-content {
        min-width: 0;
        min-height: 0;

        ${_.tablet} {
            padding: 2px;
        }
    }
`,I=n.div`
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
`;function ne({item:e,overlapLabel:t}){let n=e.kind===c.LECTURE,r=y(m,{type:`SmallMedium`,className:n?`tile-title lecture-title`:`tile-title block-title`,color:`TimeTable.title`,children:n?`${e.data.name} ${e.data.subtitle}`:e.data.block_name});return t?b(I,{children:[r,y(m,{type:`SmallBold`,className:`friend-overlap-label`,color:`TimeTable.title`,children:t})]}):r}function L({item:e,classIdx:t,overlapLabel:n,timeLabel:r,overflow:i=!1}){let a=e.kind===c.LECTURE,o=a&&t!=null?e.data.classes[t]:null,s=a?`tile-info lecture-info`:`tile-info block-info`,l=a?[e.data.professors.map(e=>e.name).join(`, `),o==null?``:`(${o.buildingCode}) ${o.roomName}`]:[...e.data.place?[e.data.place]:[],...i&&r?[r]:[]];return b(x,{children:[y(ne,{item:e,overlapLabel:a?n:void 0}),l.map((e,t)=>y(m,{type:`Small`,className:s,color:`TimeTable.detail`,children:e},t))]})}var re=n(r)`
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
`;function ie({onDelete:e,ariaLabel:t,className:n=`tile-delete-wrapper lecture-delete-wrapper`}){return y(re,{direction:`column`,flex:`1 1 auto`,gap:0,className:n,onPointerDown:e=>e.stopPropagation(),onClick:e=>e.stopPropagation(),children:y(g,{"aria-label":t,styles:{padding:3},onClick:e,children:y(u,{size:12,style:{color:`rgba(255, 255, 255, 0.6)`,opacity:1,pointerEvents:`auto`},onClick:()=>{},children:y(h,{})})})})}var ae=S.memo(function({item:e,time:t,classIdx:n,displayedDayCount:a=5,overflow:s=!1,overlapLabel:l,onSelect:u,onHover:d,onLeave:f,onDelete:p}){let{t:m}=i(),h=e.kind===c.LECTURE,g=o(e),_=S.useCallback(t=>{u?.(e,t)},[u,e]),x=S.useCallback(()=>{d?.(e)},[d,e]),C=S.useCallback(()=>{f?.()},[f]),E=S.useCallback(()=>{p?.(e)},[p,e]),D=h&&n!==void 0?e.data.classes[n]:null;if(h&&n!==void 0&&D==null)return null;let O=`${m(`common.days.${T[t.day]}`)} ${v(t.begin)}–${v(t.end)}`,ee=h?e.data.courseId:e.data.id,M=!s&&t.end-t.begin<30,N=h?e.data.name:e.data.block_name;return y(te,{direction:`column`,gap:0,padding:M?`0`:`1px 0px`,justify:`stretch`,align:`stretch`,col:Math.min(t.day,a-1)+1,rowStart:s?void 0:w(t.begin),rowEnd:s?void 0:w(t.end),itemKey:g,"data-class-time":t.day*24*60+t.begin,"data-custom-block-id":h?void 0:e.data.id,title:!h||M?`${N} · ${O}`:void 0,onPointerDown:u?_:void 0,onPointerEnter:d?x:void 0,onPointerLeave:f?C:void 0,children:b(F,{itemKey:g,"data-item-key":g,direction:`row`,gap:0,flex:`1 1 auto`,align:`stretch`,justify:`stretch`,padding:M?`0 2px`:`2px`,"data-short-slot":M||void 0,colorIndex:ee,lectureId:h?e.data.id:void 0,className:`${k} ${h?A:j}`,"data-friend-overlap":h&&l?!0:void 0,role:!h&&u?`button`:void 0,tabIndex:!h&&u?0:void 0,"aria-label":!h&&u?`${e.data.block_name} · ${O}`:void 0,onKeyDown:!h&&u?t=>{t.target===t.currentTarget&&(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),u(e))}:void 0,children:[y(r,{className:h?`lecture-content`:void 0,direction:`column`,justify:`center`,flex:`1 1 auto`,gap:0,padding:M?`0 4px`:`4px`,children:y(r,{direction:`column`,gap:0,align:`flex-start`,style:{overflow:`hidden`},children:y(L,{item:e,classIdx:n,overlapLabel:l,timeLabel:O,overflow:s})})}),p&&y(ie,{onDelete:E,ariaLabel:h?void 0:`Delete custom block: ${e.data.block_name}`,className:h?`tile-delete-wrapper lecture-delete-wrapper`:`tile-delete-wrapper custom-block-delete-wrapper`})]})})}),R=n(r)`
    grid-column: ${({day:e})=>e+1};
    grid-row: ${({begin:e,end:t})=>`${w(e)} / ${w(t)}`};
    min-height: 1px;
    pointer-events: none;
    backdrop-filter: grayscale(100%);
`,z=n(r)`
    border-radius: 2px;
`;function B({day:e,begin:t,end:n}){return y(R,{className:`overlap-tile`,direction:`column`,gap:0,day:e,begin:t,end:n,align:`stretch`,justify:`stretch`,children:y(z,{direction:`column`,gap:0,flex:`1 1 auto`})})}var V=n(r)`
    overflow: hidden;
    min-width: 0;
    min-height: 0;
    width: 100%;
    height: 100%;
`,H=n(F)`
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
        animation: ${N} 0.3s ease-out forwards;
    }

    &[data-friend-overlap] {
        ${_.tablet} {
            padding: 2px;
        }
    }
`;function U({lecture:e,classIdx:t,overlapLabel:n,deleteLecture:a}){let s=t==null?null:e.classes[t],{t:l}=i(),u={kind:c.LECTURE,data:e};return b(V,{direction:`column`,gap:2,align:`stretch`,justify:`stretch`,padding:`2px`,flex:`1 1 auto`,lectureId:e.id,children:[y(r,{direction:`column`,gap:0,align:`center`,children:s!=null&&T[s.day]&&s.begin!=null&&s.end!=null?b(m,{type:`Smaller`,color:`Text.light`,children:[l(`common.days.${T[s.day]}`),` `,v(s.begin),` -`,` `,v(s.end)]}):y(m,{type:`Smaller`,color:`Text.light`,children:l(`timetable.noTimeInfo`)})}),b(H,{itemKey:o(u),"data-item-key":o(u),direction:`column`,gap:0,align:`flex-start`,padding:`6px`,colorIndex:e.courseId,lectureId:e.id,flex:`1 1 auto`,className:`${k} ${A}`,"data-friend-overlap":n?!0:void 0,children:[y(L,{item:u,classIdx:t,overlapLabel:n}),a&&y(ie,{onDelete:a})]})]})}var oe=8,se=24,ce=Array.from({length:17},(e,t)=>oe+t),le=ce.map(e=>(e%12||12).toString()),ue=(le.length-1)*2,W=e=>480+e*30,G=e=>e-480+2,de=[`monday`,`tuesday`,`wednesday`,`thursday`,`friday`,`saturday`,`sunday`],K=20,et=.8,tt=5,nt=n(C)`
    z-index: 1;
`,rt=n(r)`
    grid-row: 1;
    user-select: none;
    overflow: hidden;
`,it=n(r)`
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
`,at=n(C)`
    position: absolute;
    z-index: 2;
    pointer-events: none;

    --hover-day: 0;
    --hover-start: 0;
    --hover-end: 0;
`,ot=n(r)`
    box-sizing: border-box;

    &.half {
        border-top: ${1}px dashed ${({theme:e})=>e.colors.Line.block};
    }

    &.hour {
        border-top: ${1}px solid ${({theme:e})=>e.colors.Line.block};
    }

    &.last {
        border-bottom: ${1}px solid ${({theme:e})=>e.colors.Line.darker};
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
`,st=S.memo(({dayIdx:e,timeIdx:t,...n})=>y(ot,{direction:`column`,gap:0,padding:`1px`,align:`stretch`,justify:`stretch`,...n,children:y(r,{direction:`column`,gap:0,flex:`1 1 auto`,style:{borderRadius:`4px`,pointerEvents:`none`}})})),ct=n.div`
    display: contents;
`,lt=S.memo(({lecture:e,displayedDayCount:t,overlapLabel:n,handleLectureTileHover:r,handleLectureTileLeave:i,handleLectureTileSelect:a,deleteLecture:o,isGhost:s=!1})=>{let l=S.useMemo(()=>({kind:c.LECTURE,data:e}),[e]),u=S.useCallback(()=>{r?.(e)},[r,e]),d=S.useCallback(()=>{i?.()},[i]),f=S.useCallback(t=>{a?.(e,t)},[a,e]),p=S.useCallback(()=>{o?.(e)},[o,e]);return y(ct,{"data-lecture-id":e.id,onPointerEnter:u,onPointerLeave:d,onPointerDown:f,onTouchMove:u,onTouchEnd:d,...s?{"data-ghost":!0}:{},children:e.classes.map((e,r)=>q(e,t)?y(ae,{item:l,time:e,classIdx:r,displayedDayCount:t,overlapLabel:n,onDelete:o?p:void 0},`${r}-lecture`):null)})}),ut=n.div`
    display: contents;
    z-index: 4;

    .custom-timetable:has(.${A}:hover) .${A} {
        ${({theme:e})=>M(e)}
    }
`,dt=S.memo(({overlaps:e})=>y(ut,{children:e.map((e,t)=>y(B,{...e},t))}));function q(e,t){if(!e)return!1;let{day:n,begin:r,end:i}=e;return d.Mon<=n&&n<t&&r>=480&&i<=1440&&i>r&&Number.isInteger(r)&&Number.isInteger(i)}var en=n.div`
    display: contents;
    z-index: 3;
    overflow: hidden;
    pointer-events: auto;
`,tn=S.memo(({lecture:e,displayedDayCount:t,overlapLabel:n,isGhost:r,deleteLecture:i,handleLectureTileHover:a,handleLectureTileLeave:o,handleLectureTileSelect:s})=>{let c=S.useCallback(()=>{a?.(e)},[a,e]),l=S.useCallback(()=>{o?.()},[o]),u=S.useCallback(t=>{s?.(e,t)},[s,e]),d=S.useCallback(()=>{i?.(e)},[i,e]);return e.classes.length===0||e.classes.some(e=>!q(e,t))?y(en,{"data-lecture-id":e.id,"data-ghost":r?!0:void 0,onPointerEnter:c,onPointerLeave:l,onPointerDown:u,onTouchMove:c,onTouchEnd:l,children:e.classes.length===0?y(U,{lecture:e,overlapLabel:n,deleteLecture:r||!i?void 0:d},e.id):e.classes.map((a,o)=>{let{day:s,begin:c,end:l}=a;return q({day:s,begin:c,end:l},t)?null:y(U,{lecture:e,classIdx:o,overlapLabel:n,deleteLecture:r||!i?void 0:d},o)})}):null}),nn=n.div`
    grid-column: ${({dayIndex:e})=>e+1};
    grid-row: 1 / -1;
    position: relative;
    top: calc(
        ${K}px + (100% - ${K*1.2}px) *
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
`,J=S.memo(function({timetableItems:e=[],overlappedLectureIds:t=[],displayedDayCount:n=5,selectedItems:u=[],hoveredItems:d=[],flashItemKeys:f,onItemSelect:p,onItemHover:h,onItemLeave:g,onItemDelete:_,cellWidth:v,needTimeFilter:x=!0,timeFilter:w,setTimeFilter:T,needItemInteraction:E=!0,needItemDeletable:D=!0,isCustomBlockSectionOpen:O=!1,customBlockDraftTimes:k=[],needCurrentTimeBar:A=!1}){let{t:j}=i(),M=de.slice(0,n),N=S.useMemo(()=>new Set(t),[t]),P=S.useMemo(()=>l(e),[e]),te=S.useMemo(()=>a(e),[e]),F=S.useMemo(()=>te.flatMap(e=>{let t={kind:c.CUSTOM,data:e};return e.times.map((n,r)=>({item:t,block:e,time:n,index:r}))}),[te]),I=S.useMemo(()=>l(u),[u]),ne=S.useMemo(()=>a(u).map(e=>e.id),[u]),L=S.useMemo(()=>l(d),[d]),re=(f??[]).filter(e=>e.startsWith(`lecture:`)).map(e=>Number(e.split(`:`)[1])),ie=S.useRef(null),R=S.useRef(null),z=S.useRef(null),B=S.useRef(!1),V=S.useRef(null),H=S.useRef(null),U=S.useRef(null),[ot,ct]=S.useState(null),[ut,en]=S.useState(-1),J=S.useCallback(()=>{let e=new Date,t=(e.getDay()+6)%7,r=e.getHours()+e.getMinutes()/60;if(r<oe||r>se||t>=n){ct(null);return}let i=(r-oe)/16;ct(i),en(t)},[n]);S.useEffect(()=>{if(!A)return;J();let e=setInterval(J,6e4);return window.addEventListener(`resize`,J),()=>{clearInterval(e),window.removeEventListener(`resize`,J)}},[A,J]);let rn=S.useMemo(()=>{let e=[...P,...L,...I].filter(e=>e!=null),t=new Map;return e.forEach(e=>{t.set(e.id,e)}),Array.from(t.values())},[P,L,I]),Y=S.useMemo(()=>{if(!E)return[];let e=L.filter(e=>!P.some(t=>t.id===e.id)),t=I.filter(e=>!P.some(t=>t.id===e.id)),n=new Map;return t.forEach(e=>n.set(e.id,e)),e.forEach(e=>n.set(e.id,e)),Array.from(n.values())},[L,I,P,E]),an=S.useMemo(()=>{if(!E||Y.length===0)return[];let t=[],r=e.flatMap(s).filter(e=>q(e,n));for(let e of Y)for(let i of e.classes)if(q(i,n))for(let e of r){let n=Math.max(i.begin,e.begin),r=Math.min(i.end,e.end);i.day===e.day&&n<r&&t.push({day:i.day,begin:n,end:r})}return t},[Y,e,E,n]),X=rn.some(e=>e.classes.length===0||e.classes.some(e=>!q(e,n)))||F.some(({time:e})=>!q(e,n)),on=S.useCallback((e,t)=>{let n=document.elementFromPoint(e,t);if(n==null||!n.classList.contains(`background-grid-block`))return;let r=parseInt(n.getAttribute(`data-time-idx`)||``,10),i=parseInt(n.getAttribute(`data-day-idx`)||``,10);if(r==null||i==null)return;let a=G(W(r));z.current?.style.setProperty(`--hover-day`,(i+1).toString()),z.current?.style.setProperty(`--hover-start`,a.toString()),z.current?.style.setProperty(`--hover-end`,G(W(r+1)).toString()),z.current?.setAttribute(`data-is-dragging`,`true`),R.current?.setAttribute(`data-is-dragging`,`true`),B.current=!0,H.current=[r,r+1],U.current=i,V.current=r},[]),Z=S.useCallback((e,t)=>{let n=document.elementFromPoint(e,t);if(n==null||!n.classList.contains(`background-grid-block`))return;let r=parseInt(n.getAttribute(`data-time-idx`)||``,10);if(r==null)return;let i=V.current==null?r:V.current,a=r,o=Math.min(i,a),s=Math.max(i,a),c=G(W(o)),l=G(W(s+1));z.current?.style.setProperty(`--hover-start`,c.toString()),z.current?.style.setProperty(`--hover-end`,l.toString()),H.current=[o,s+1]},[]),sn=S.useCallback(()=>{let e=H.current!==null&&H.current[1]-H.current[0]>1;e&&H.current&&U.current!==null&&T?.({day:U.current,begin:W(H.current[0]),end:W(H.current[1])}),O?(z.current?.setAttribute(`data-is-dragging`,`false`),R.current?.setAttribute(`data-is-dragging`,`false`)):e?(z.current?.setAttribute(`data-is-dragging`,`wait`),R.current?.setAttribute(`data-is-dragging`,`wait`)):(H.current&&H.current[1]-H.current[0]<=1||!w)&&(z.current?.setAttribute(`data-is-dragging`,`false`),R.current?.setAttribute(`data-is-dragging`,`false`),T?.(null)),B.current=!1,H.current=null,U.current=null,V.current=null},[O,w,T]);S.useEffect(()=>{(!w||O&&!B.current)&&(z.current?.setAttribute(`data-is-dragging`,`false`),R.current?.setAttribute(`data-is-dragging`,`false`))},[w,O]);let cn=S.useCallback(e=>{!B.current&&x&&on(e.clientX,e.clientY)},[x]),ln=S.useCallback(e=>{B.current&&V.current!==null&&Z(e.clientX,e.clientY)},[Z]),un=S.useCallback(e=>{if(!B.current||V.current===null)return;let t=e.touches[0];t!=null&&Z(t.clientX,t.clientY)},[Z]),dn=S.useCallback(e=>{E&&h?.({kind:c.LECTURE,data:e})},[h,E]),er=S.useCallback((e,t)=>{E&&p?.({kind:c.LECTURE,data:e},t)},[p,E]),Q=S.useCallback(()=>{g?.(),z.current?.setAttribute(`data-is-hovering`,`false`)},[g]),$=S.useCallback(e=>{E&&D&&(Q(),_?.(e))},[E,D,_,Q]),tr=S.useCallback(e=>{$({kind:c.LECTURE,data:e})},[$]),nr=S.useCallback((e,t)=>{E&&p?.(e,t)},[E,p]),rr=S.useCallback(e=>{E&&h?.(e)},[E,h]);return y(r,{direction:`column`,gap:8,align:`stretch`,justify:`stretch`,flex:`1 1 auto`,style:{overflow:`hidden`},className:`custom-timetable`,ref:ie,"data-hovered-lectures":E?L.map(e=>e.id).join(` `):``,"data-selected-lectures":E?I.map(e=>e.id).join(` `):``,"data-selected-custom-blocks":E?ne.join(` `):``,"data-selected-items":E?u.map(o).join(` `):``,"data-flash-items":(f??[]).join(` `),"data-flash-custom-blocks":(f??[]).filter(e=>e.startsWith(`custom:`)).map(e=>e.split(`:`)[1]).join(` `),"data-flash-lectures":re.join(` `),"data-interaction":E,"data-item-deletable":D,onPointerLeave:Q,onTouchEnd:Q,children:b(C,{columns:`1fr`,rows:X?`minmax(0, 1fr) 96px`:`1fr`,gap:`0px`,alignItems:`stretch`,justifyItems:`stretch`,flow:`column`,children:[b(rt,{direction:`row`,gap:10,align:`stretch`,justify:`stretch`,flex:`1 1 auto`,className:X?`has-overflow`:``,children:[y(r,{direction:`column`,gap:0,align:`stretch`,padding:`${K*et}px 0 0 0`,children:y(r,{direction:`column`,gap:0,align:`end`,justify:`space-between`,flex:`1 1 auto`,style:{fontSize:`var(--timetable-hour-size, 8px)`},children:le.map((e,t)=>y(m,{color:`Text.dark`,children:e},t))})}),b(r,{direction:`column`,gap:0,align:`stretch`,justify:`stretch`,flex:`1 1 auto`,padding:`0 0 ${K*.19999999999999996}px 0`,className:`timetable-grid-wrapper`,children:[y(nt,{columns:`repeat(${n}, ${v||`1fr`})`,rows:`${K}px repeat(${ue}, 1fr)`,flow:`column`,gap:`0px ${tt}px`,alignItems:`stretch`,justifyItems:`stretch`,ref:R,"data-is-dragging":`false`,"data-need-time-filter":x,...x?{onPointerDown:cn,onPointerMove:ln,onPointerUp:sn,onPointerLeave:sn,onTouchMove:un,onTouchEnd:sn}:{},children:M.map((e,t)=>b(S.Fragment,{children:[y(r,{direction:`column`,gap:0,align:`center`,children:y(m,{type:`Small`,color:`Text.dark`,children:j(`common.days.${e}`)})}),Array.from({length:ue}).map((n,r)=>y(st,{dayIdx:t,timeIdx:r,className:[`background-grid-block`,r%2==0?`hour`:`half`,r===ue-1?`last`:``,r%2==0&&(ce[Math.floor(r/2)]||0)%6==0?`bold`:``].join(` `),"data-day-idx":t,"data-time-idx":r},`${e}-${r}-memo`))]},`${e}-${t}`))}),b(at,{columns:`repeat(${n}, ${v||`1fr`})`,rows:`${K}px repeat(960, minmax(0, 1fr))`,flow:`column`,gap:`0px ${tt}px`,alignItems:`stretch`,justifyItems:`stretch`,padding:`0 0 ${K*.19999999999999996}px 0`,ref:z,"data-is-dragging":!1,children:[x&&y(ee,{}),O&&k.filter(e=>q(e,n)).map((e,t)=>y(ee,{className:`custom-block-draft-time`,style:{display:`flex`,opacity:.5,padding:e.end-e.begin<30?0:void 0,gridColumn:e.day+1,gridRow:`${G(e.begin)} / ${G(e.end)}`}},t)),P.map((e,t)=>y(lt,{lecture:e,displayedDayCount:n,overlapLabel:N.has(e.id)?j(`friends.overlapLabel`):void 0,deleteLecture:E&&D&&_?tr:void 0,handleLectureTileHover:dn,handleLectureTileLeave:Q,handleLectureTileSelect:er},`${e.id}-lecture-tile-${t}`)),F.filter(({time:e})=>q(e,n)).map(({item:e,block:t,time:r,index:i})=>y(ae,{item:e,time:r,displayedDayCount:n,onSelect:E&&p?nr:void 0,onDelete:E&&D&&_?$:void 0,onHover:E?rr:void 0,onLeave:E?Q:void 0},`custom-block-${t.id}-${i}`)),Y.map(e=>y(lt,{lecture:e,displayedDayCount:n,isGhost:!0,handleLectureTileLeave:Q},`ghost-${e.id}`)),Y.length>0&&y(dt,{overlaps:an}),A&&ot!==null&&y(nn,{ratio:ot,dayIndex:ut})]})]})]}),y(it,{direction:`column`,gap:0,align:`stretch`,justify:`stretch`,flex:`1 1 auto`,padding:`0 0 0 18px`,className:`overflow-grid-wrapper`+(X?` has-overflow`:``),children:b(C,{columns:`repeat(${n}, ${v||`1fr`})`,rows:`minmax(56px, auto)`,gap:`4px ${tt}px`,flow:`row`,alignItems:`stretch`,justifyItems:`stretch`,style:{height:`auto`,gridAutoRows:`minmax(56px, auto)`},children:[F.filter(({time:e})=>!q(e,n)).map(({item:e,block:t,time:r,index:i})=>y(ae,{item:e,time:r,displayedDayCount:n,onSelect:E&&p?nr:void 0,onDelete:E&&D&&_?$:void 0,onHover:E?rr:void 0,onLeave:E?Q:void 0,overflow:!0},`custom-overflow-${t.id}-${i}`)),rn.map((e,t)=>y(tn,{lecture:e,displayedDayCount:n,overlapLabel:N.has(e.id)&&P.some(t=>t.id===e.id)?j(`friends.overlapLabel`):void 0,isGhost:P.every(t=>t.id!==e.id),deleteLecture:E&&D&&_?tr:void 0,handleLectureTileSelect:er,handleLectureTileHover:dn,handleLectureTileLeave:Q},`${e.id}-overflow-${t}`))]})})]})})});export{E as n,J as t};
//# sourceMappingURL=CustomTimeTableGrid-cqgx9SrL.js.map