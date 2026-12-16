(()=>{var A2=Object.create;var t2=Object.defineProperty;var E2=Object.getOwnPropertyDescriptor;var S2=Object.getOwnPropertyNames;var L2=Object.getPrototypeOf,U2=Object.prototype.hasOwnProperty;var a2=(h=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(h,{get:(d,y)=>(typeof require<"u"?require:d)[y]}):h)(function(h){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+h+'" is not supported')});var f2=(h,d,y)=>()=>{if(y)throw y[0];try{return h&&(d=h(h=0)),d}catch(w){throw y=[w],w}};var t0=(h,d)=>()=>{try{return d||h((d={exports:{}}).exports,d),d.exports}catch(y){throw d=0,y}};var V2=(h,d,y,w)=>{if(d&&typeof d=="object"||typeof d=="function")for(let U of S2(d))!U2.call(h,U)&&U!==y&&t2(h,U,{get:()=>d[U],enumerable:!(w=E2(d,U))||w.enumerable});return h};var B2=(h,d,y)=>(y=h!=null?A2(L2(h)):{},V2(d||!h||!h.__esModule?t2(y,"default",{value:h,enumerable:!0}):y,h));var U0,r2=f2(()=>{U0={"layout-grid":`<rect width="7" height="7" x="3" y="3" rx="1" />
  <rect width="7" height="7" x="14" y="3" rx="1" />
  <rect width="7" height="7" x="14" y="14" rx="1" />
  <rect width="7" height="7" x="3" y="14" rx="1" />`,copy:`<rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />`,clipboard:`<rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />`,"undo-2":`<path d="M9 14 4 9l5-5" />
  <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11" />`,"redo-2":`<path d="m15 14 5-5-5-5" />
  <path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13" />`,"scan-line":`<path d="M3 7V5a2 2 0 0 1 2-2h2" />
  <path d="M17 3h2a2 2 0 0 1 2 2v2" />
  <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
  <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
  <path d="M7 12h10" />`,"panels-top-left":`<rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M3 9h18" />
  <path d="M9 21V9" />`,search:`<path d="m21 21-4.34-4.34" />
  <circle cx="11" cy="11" r="8" />`,monitor:`<rect width="20" height="14" x="2" y="3" rx="2" />
  <line x1="8" x2="16" y1="21" y2="21" />
  <line x1="12" x2="12" y1="17" y2="21" />`,"skip-back":`<path d="M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z" />
  <path d="M3 20V4" />`,play:'<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />',"skip-forward":`<path d="M21 4v16" />
  <path d="M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z" />`,"volume-x":`<path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z" />
  <path d="m16.5 14.5 5-5" />
  <path d="m16.5 9.5 5 5" />`,"code-xml":`<path d="m18 16 4-4-4-4" />
  <path d="m6 8-4 4 4 4" />
  <path d="m14.5 4-5 16" />`,terminal:`<path d="M12 19h8" />
  <path d="m4 17 6-6-6-6" />`,"folder-open":'<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" />',"square-terminal":`<path d="m7 11 2-2-2-2" />
  <path d="M11 13h4" />
  <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />`,save:`<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
  <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" />
  <path d="M7 3v4a1 1 0 0 0 1 1h7" />`,"align-left":`<path d="M21 5H3" />
  <path d="M15 12H3" />
  <path d="M17 19H3" />`,"message-square":'<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />',replace:`<path d="M14 4a1 1 0 0 1 1-1" />
  <path d="M15 10a1 1 0 0 1-1-1" />
  <path d="M21 4a1 1 0 0 0-1-1" />
  <path d="M21 9a1 1 0 0 1-1 1" />
  <path d="m3 7 3 3 3-3" />
  <path d="M6 10V5a2 2 0 0 1 2-2h2" />
  <rect x="3" y="14" width="7" height="7" rx="1" />`,"panel-left":`<rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M9 3v18" />`,files:`<path d="M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8" />
  <path d="M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z" />
  <path d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1" />`,"triangle-alert":`<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
  <path d="M12 9v4" />
  <path d="M12 17h.01" />`,bug:`<path d="M12 20v-9" />
  <path d="M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z" />
  <path d="M14.12 3.88 16 2" />
  <path d="M21 21a4 4 0 0 0-3.81-4" />
  <path d="M21 5a4 4 0 0 1-3.55 3.97" />
  <path d="M22 13h-4" />
  <path d="M3 21a4 4 0 0 1 3.81-4" />
  <path d="M3 5a4 4 0 0 0 3.55 3.97" />
  <path d="M6 13H2" />
  <path d="m8 2 1.88 1.88" />
  <path d="M9 7.13V6a3 3 0 1 1 6 0v1.13" />`,presentation:`<path d="M2 3h20" />
  <path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" />
  <path d="m7 21 5-5 5 5" />`,projector:`<path d="M5 7 3 5" />
  <path d="M9 6V3" />
  <path d="m13 7 2-2" />
  <circle cx="9" cy="13" r="3" />
  <path d="M11.83 12H20a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h2.17" />
  <path d="M16 16h2" />`,"arrow-left":`<path d="m12 19-7-7 7-7" />
  <path d="M19 12H5" />`,"arrow-right":`<path d="M5 12h14" />
  <path d="m12 5 7 7-7 7" />`,moon:'<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />',sun:`<circle cx="12" cy="12" r="4" />
  <path d="M12 2v2" />
  <path d="M12 20v2" />
  <path d="m4.93 4.93 1.41 1.41" />
  <path d="m17.66 17.66 1.41 1.41" />
  <path d="M2 12h2" />
  <path d="M20 12h2" />
  <path d="m6.34 17.66-1.41 1.41" />
  <path d="m19.07 4.93-1.41 1.41" />`,pencil:`<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
  <path d="m15 5 4 4" />`,"mouse-pointer-2":'<path d="M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z" />',eraser:`<path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21" />
  <path d="m5.082 11.09 8.828 8.828" />`,square:'<rect width="18" height="18" x="3" y="3" rx="2" />',"music-2":`<path d="m19 6-5.2-3.9a.5.5 0 0 0-.8.4V18" />
  <circle cx="9" cy="18" r="4" />`,"volume-1":`<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
  <path d="M16 9a5 5 0 0 1 0 6" />`,"volume-2":`<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
  <path d="M16 9a5 5 0 0 1 0 6" />
  <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />`,maximize:`<path d="M8 3H5a2 2 0 0 0-2 2v3" />
  <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
  <path d="M3 16v3a2 2 0 0 0 2 2h3" />
  <path d="M16 21h3a2 2 0 0 0 2-2v-3" />`,cpu:`<path d="M12 20v2" />
  <path d="M12 2v2" />
  <path d="M17 20v2" />
  <path d="M17 2v2" />
  <path d="M2 12h2" />
  <path d="M2 17h2" />
  <path d="M2 7h2" />
  <path d="M20 12h2" />
  <path d="M20 17h2" />
  <path d="M20 7h2" />
  <path d="M7 20v2" />
  <path d="M7 2v2" />
  <rect x="4" y="4" width="16" height="16" rx="2" />
  <rect x="8" y="8" width="8" height="8" rx="1" />`,"memory-stick":`<path d="M12 12v-2" />
  <path d="M12 18v-2" />
  <path d="M16 12v-2" />
  <path d="M16 18v-2" />
  <path d="M2 11h1.5" />
  <path d="M20 18v-2" />
  <path d="M20.5 11H22" />
  <path d="M4 18v-2" />
  <path d="M8 12v-2" />
  <path d="M8 18v-2" />
  <rect x="2" y="6" width="20" height="10" rx="2" />`,gpu:`<path d="M2 17h18a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H2" />
  <path d="M2 21V3" />
  <path d="M7 17v3a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-3" />
  <circle cx="16" cy="11" r="2" />
  <circle cx="8" cy="11" r="2" />`,"monitor-dot":`<path d="M12 17v4" />
  <path d="M22 12.307V15a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8.693" />
  <path d="M8 21h8" />
  <circle cx="19" cy="6" r="3" />`,activity:'<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />',"settings-2":`<path d="M14 17H5" />
  <path d="M19 7h-9" />
  <circle cx="17" cy="17" r="3" />
  <circle cx="7" cy="7" r="3" />`,settings:`<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
  <circle cx="12" cy="12" r="3" />`,wifi:`<path d="M12 20h.01" />
  <path d="M2 8.82a15 15 0 0 1 20 0" />
  <path d="M5 12.859a10 10 0 0 1 14 0" />
  <path d="M8.5 16.429a5 5 0 0 1 7 0" />`,"wifi-off":`<path d="M12 20h.01" />
  <path d="M8.5 16.429a5 5 0 0 1 7 0" />
  <path d="M5 12.859a10 10 0 0 1 5.17-2.69" />
  <path d="M19 12.859a10 10 0 0 0-2.007-1.523" />
  <path d="M2 8.82a15 15 0 0 1 4.177-2.643" />
  <path d="M22 8.82a15 15 0 0 0-11.288-3.764" />
  <path d="m2 2 20 20" />`,"monitor-smartphone":`<path d="M10 14v4" />
  <path d="M18 5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h7" />
  <path d="M7 18h4" />
  <rect x="15" y="9" width="7" height="12" rx="2" />`,smartphone:`<rect x="6" y="2" width="12" height="20" rx="2" ry="2" />
  <path d="M12 18h.01" />`,"tablet-smartphone":`<path d="M5 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2h-4.4" />
  <path d="M7 18h.01" />
  <rect x="3" y="8" width="8" height="14" rx="2" />`,"qr-code":`<rect width="5" height="5" x="3" y="3" rx="1" />
  <rect width="5" height="5" x="16" y="3" rx="1" />
  <rect width="5" height="5" x="3" y="16" rx="1" />
  <path d="M21 16h-3a2 2 0 0 0-2 2v3" />
  <path d="M21 21v.01" />
  <path d="M12 7v3a2 2 0 0 1-2 2H7" />
  <path d="M3 12h.01" />
  <path d="M12 3h.01" />
  <path d="M12 16v.01" />
  <path d="M16 12h1" />
  <path d="M21 12v.01" />
  <path d="M12 21v-1" />`,plus:`<path d="M5 12h14" />
  <path d="M12 5v14" />`,x:`<path d="M18 6 6 18" />
  <path d="m6 6 12 12" />`,check:'<path d="M20 6 9 17l-5-5" />',"refresh-cw":`<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
  <path d="M21 3v5h-5" />
  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
  <path d="M8 16H3v5" />`,"chevron-down":'<path d="m6 9 6 6 6-6" />',"chevron-right":'<path d="m9 18 6-6-6-6" />',"chevron-left":'<path d="m15 18-6-6 6-6" />',"chevron-up":'<path d="m18 15-6-6-6 6" />',move:`<path d="M12 2v20" />
  <path d="m15 19-3 3-3-3" />
  <path d="m19 9 3 3-3 3" />
  <path d="M2 12h20" />
  <path d="m5 9-3 3 3 3" />
  <path d="m9 5 3-3 3 3" />`,"rotate-ccw":`<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
  <path d="M3 3v5h5" />`,"grip-vertical":`<circle cx="9" cy="12" r="1" />
  <circle cx="9" cy="5" r="1" />
  <circle cx="9" cy="19" r="1" />
  <circle cx="15" cy="12" r="1" />
  <circle cx="15" cy="5" r="1" />
  <circle cx="15" cy="19" r="1" />`,"grip-horizontal":`<circle cx="12" cy="9" r="1" />
  <circle cx="19" cy="9" r="1" />
  <circle cx="5" cy="9" r="1" />
  <circle cx="12" cy="15" r="1" />
  <circle cx="19" cy="15" r="1" />
  <circle cx="5" cy="15" r="1" />`,ellipsis:`<circle cx="12" cy="12" r="1" />
  <circle cx="19" cy="12" r="1" />
  <circle cx="5" cy="12" r="1" />`,"trash-2":`<path d="M10 11v6" />
  <path d="M14 11v6" />
  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
  <path d="M3 6h18" />
  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />`,"plus-square":`<rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M8 12h8" />
  <path d="M12 8v8" />`,keyboard:`<path d="M10 8h.01" />
  <path d="M12 12h.01" />
  <path d="M14 8h.01" />
  <path d="M16 12h.01" />
  <path d="M18 8h.01" />
  <path d="M6 8h.01" />
  <path d="M7 16h10" />
  <path d="M8 12h.01" />
  <rect width="20" height="16" x="2" y="4" rx="2" />`,mouse:`<rect x="5" y="2" width="14" height="20" rx="7" />
  <path d="M12 6v4" />`,touchpad:`<rect width="20" height="16" x="2" y="4" rx="2" />
  <path d="M2 14h20" />
  <path d="M12 20v-6" />`,"gamepad-2":`<line x1="6" x2="10" y1="11" y2="11" />
  <line x1="8" x2="8" y1="9" y2="13" />
  <line x1="15" x2="15.01" y1="12" y2="12" />
  <line x1="18" x2="18.01" y1="10" y2="10" />
  <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5" />`,"circle-dot":`<circle cx="12" cy="12" r="1" />
  <circle cx="12" cy="12" r="10" />`,video:`<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
  <rect x="2" y="6" width="14" height="12" rx="2" />`,camera:`<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" />
  <circle cx="12" cy="13" r="3" />`,mic:`<path d="M12 19v3" />
  <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
  <rect x="9" y="2" width="6" height="13" rx="3" />`,"mic-off":`<path d="M12 19v3" />
  <path d="M15 9.34V5a3 3 0 0 0-5.68-1.33" />
  <path d="M16.95 16.95A7 7 0 0 1 5 12v-2" />
  <path d="M18.89 13.23A7 7 0 0 0 19 12v-2" />
  <path d="m2 2 20 20" />
  <path d="M9 9v3a3 3 0 0 0 5.12 2.12" />`,radio:`<path d="M16.247 7.761a6 6 0 0 1 0 8.478" />
  <path d="M19.075 4.933a10 10 0 0 1 0 14.134" />
  <path d="M4.925 19.067a10 10 0 0 1 0-14.134" />
  <path d="M7.753 16.239a6 6 0 0 1 0-8.478" />
  <circle cx="12" cy="12" r="2" />`,cast:`<path d="M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6" />
  <path d="M2 12a9 9 0 0 1 8 8" />
  <path d="M2 16a5 5 0 0 1 4 4" />
  <line x1="2" x2="2.01" y1="20" y2="20" />`,"app-window":`<rect x="2" y="4" width="20" height="16" rx="2" />
  <path d="M14 4v4" />
  <path d="M18 4v4" />
  <path d="M2 8h20" />`,palette:`<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />
  <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
  <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
  <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
  <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />`,heart:'<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />',layers:`<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
  <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
  <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />`,zap:'<path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" />',bolt:`<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16" />
  <circle cx="12" cy="12" r="4" />`,sparkles:`<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
  <path d="M20 2v4" />
  <path d="M22 4h-4" />
  <circle cx="4" cy="20" r="2" />`,"sliders-horizontal":`<path d="M10 5H3" />
  <path d="M12 19H3" />
  <path d="M14 3v4" />
  <path d="M16 17v4" />
  <path d="M21 12h-9" />
  <path d="M21 19h-5" />
  <path d="M21 5h-7" />
  <path d="M8 10v4" />
  <path d="M8 12H3" />`,lightbulb:`<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
  <path d="M9 18h6" />
  <path d="M10 22h4" />`,crop:`<path d="M6 2v14a2 2 0 0 0 2 2h14" />
  <path d="M18 22V8a2 2 0 0 0-2-2H2" />`,bell:`<path d="M10.268 21a2 2 0 0 0 3.464 0" />
  <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />`,folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />',send:`<path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" />
  <path d="M20.7 3.3 9.34 14.66" />`,rocket:`<path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
  <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09" />
  <path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z" />
  <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" />`,"lock-keyhole":`<circle cx="12" cy="16" r="1" />
  <rect x="3" y="10" width="18" height="12" rx="2" />
  <path d="M7 10V7a5 5 0 0 1 10 0v3" />`,"shield-check":`<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
  <path d="m9 12 2 2 4-4" />`,cable:`<path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z" />
  <path d="M17 21v-2" />
  <path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10" />
  <path d="M21 21v-2" />
  <path d="M3 5V3" />
  <path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z" />
  <path d="M7 5V3" />`,power:`<path d="M12 2v10" />
  <path d="M18.4 6.6a9 9 0 1 1-12.77.04" />`,unplug:`<path d="m19 5 3-3" />
  <path d="m2 22 3-3" />
  <path d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z" />
  <path d="M7.5 13.5 10 11" />
  <path d="M10.5 16.5 13 14" />
  <path d="m12 6 6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z" />`,plug:`<path d="M12 22v-5" />
  <path d="M15 8V2" />
  <path d="M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z" />
  <path d="M9 8V2" />`,"replace-all":`<path d="M14 14a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" />
  <path d="M14 4a1 1 0 0 1 1-1" />
  <path d="M15 10a1 1 0 0 1-1-1" />
  <path d="M19 14a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" />
  <path d="M21 4a1 1 0 0 0-1-1" />
  <path d="M21 9a1 1 0 0 1-1 1" />
  <path d="m3 7 3 3 3-3" />
  <path d="M6 10V5a2 2 0 0 1 2-2h2" />
  <rect x="3" y="14" width="7" height="7" rx="1" />`,"panel-right":`<rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M15 3v18" />`,"clock-3":`<circle cx="12" cy="12" r="10" />
  <path d="M12 6v6h4" />`,"arrow-up":`<path d="m5 12 7-7 7 7" />
  <path d="M12 19V5" />`,"arrow-down":`<path d="M12 5v14" />
  <path d="m19 12-7 7-7-7" />`,"arrow-up-right":`<path d="M7 7h10v10" />
  <path d="M7 17 17 7" />`,"arrow-down-left":`<path d="M17 7 7 17" />
  <path d="M17 17H7V7" />`,"arrow-up-down":`<path d="m21 16-4 4-4-4" />
  <path d="M17 20V4" />
  <path d="m3 8 4-4 4 4" />
  <path d="M7 4v16" />`,timer:`<line x1="10" x2="14" y1="2" y2="2" />
  <line x1="12" x2="15" y1="14" y2="11" />
  <circle cx="12" cy="14" r="8" />`,"circle-help":`<circle cx="12" cy="12" r="10" />
  <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
  <path d="M12 17h.01" />`,"mouse-pointer-click":`<path d="M14 4.1 12 6" />
  <path d="m5.1 8-2.9-.8" />
  <path d="m6 12-1.9 2" />
  <path d="M7.2 2.2 8 5.1" />
  <path d="M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z" />`,music:`<path d="M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19" />
  <circle cx="18" cy="16" r="3" />
  <circle cx="6" cy="19" r="3" />`,headphones:'<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />',pause:`<rect x="14" y="3" width="5" height="18" rx="1" />
  <rect x="5" y="3" width="5" height="18" rx="1" />`,circle:'<circle cx="12" cy="12" r="10" />',"circle-stop":`<circle cx="12" cy="12" r="10" />
  <rect x="9" y="9" width="6" height="6" rx="1" />`,"screen-share":`<path d="M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3" />
  <path d="M8 21h8" />
  <path d="M12 17v4" />
  <path d="m17 8 5-5" />
  <path d="M17 3h5v5" />`,airplay:`<path d="M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1" />
  <path d="m12 15 5 6H7Z" />`,list:`<path d="M3 5h.01" />
  <path d="M3 12h.01" />
  <path d="M3 19h.01" />
  <path d="M8 5h13" />
  <path d="M8 12h13" />
  <path d="M8 19h13" />`,menu:`<path d="M4 5h16" />
  <path d="M4 12h16" />
  <path d="M4 19h16" />`,volume:'<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />',"video-off":`<path d="M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248-3.062A.5.5 0 0 1 22 7.87v8.196" />
  <path d="M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2" />
  <path d="m2 2 20 20" />`,equal:`<line x1="5" x2="19" y1="9" y2="9" />
  <line x1="5" x2="19" y1="15" y2="15" />`,bluetooth:'<path d="m7 7 10 10-5 5V2l5 5L7 17" />',"circle-plus":`<circle cx="12" cy="12" r="10" />
  <path d="M8 12h8" />
  <path d="M12 8v8" />`,"check-check":`<path d="M18 6 7 17l-5-5" />
  <path d="m22 10-7.5 7.5L13 16" />`,dot:'<circle cx="12" cy="12" r="1" />',film:`<rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M7 3v18" />
  <path d="M3 7.5h4" />
  <path d="M3 12h18" />
  <path d="M3 16.5h4" />
  <path d="M17 3v18" />
  <path d="M17 7.5h4" />
  <path d="M17 16.5h4" />`,clapperboard:`<path d="m12.296 3.464 3.02 3.956" />
  <path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z" />
  <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  <path d="m6.18 5.276 3.1 3.899" />`,"audio-lines":`<path d="M2 10v3" />
  <path d="M6 6v11" />
  <path d="M10 3v18" />
  <path d="M14 8v7" />
  <path d="M18 5v13" />
  <path d="M22 10v3" />`,command:'<path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" />',pointer:`<path d="M22 14a8 8 0 0 1-8 8" />
  <path d="M18 11v-1a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />
  <path d="M14 10V9a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1" />
  <path d="M10 9.5V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v10" />
  <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />`,"circle-play":`<path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" />
  <circle cx="12" cy="12" r="10" />`,shield:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />',scan:`<path d="M3 7V5a2 2 0 0 1 2-2h2" />
  <path d="M17 3h2a2 2 0 0 1 2 2v2" />
  <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
  <path d="M7 21H5a2 2 0 0 1-2-2v-2" />`,tablet:`<rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
  <line x1="12" x2="12.01" y1="18" y2="18" />`,"maximize-2":`<path d="M15 3h6v6" />
  <path d="m21 3-7 7" />
  <path d="m3 21 7-7" />
  <path d="M9 21H3v-6" />`,"minimize-2":`<path d="m14 10 7-7" />
  <path d="M20 10h-6V4" />
  <path d="m3 21 7-7" />
  <path d="M4 14h6v6" />`,"keyboard-music":`<rect width="20" height="16" x="2" y="4" rx="2" />
  <path d="M6 8h4" />
  <path d="M14 8h.01" />
  <path d="M18 8h.01" />
  <path d="M2 12h20" />
  <path d="M6 12v4" />
  <path d="M10 12v4" />
  <path d="M14 12v4" />
  <path d="M18 12v4" />`,loader:`<path d="M12 2v4" />
  <path d="m16.2 7.8 2.9-2.9" />
  <path d="M18 12h4" />
  <path d="m16.2 16.2 2.9 2.9" />
  <path d="M12 18v4" />
  <path d="m4.9 19.1 2.9-2.9" />
  <path d="M2 12h4" />
  <path d="m4.9 4.9 2.9 2.9" />`,"rotate-cw":`<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
  <path d="M21 3v5h-5" />`,"folder-plus":`<path d="M12 10v6" />
  <path d="M9 13h6" />
  <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />`,"circle-check":`<circle cx="12" cy="12" r="10" />
  <path d="m16 9-5.5 5.5L8 12" />`,"sliders-vertical":`<path d="M10 8h4" />
  <path d="M12 21v-9" />
  <path d="M12 8V3" />
  <path d="M17 16h4" />
  <path d="M19 12V3" />
  <path d="M19 21v-5" />
  <path d="M3 14h4" />
  <path d="M5 10V3" />
  <path d="M5 21v-7" />`,"sun-medium":`<circle cx="12" cy="12" r="4" />
  <path d="M12 3v1" />
  <path d="M12 20v1" />
  <path d="M3 12h1" />
  <path d="M20 12h1" />
  <path d="m18.364 5.636-.707.707" />
  <path d="m6.343 17.657-.707.707" />
  <path d="m5.636 5.636.707.707" />
  <path d="m17.657 17.657.707.707" />`,"circle-pause":`<circle cx="12" cy="12" r="10" />
  <line x1="10" x2="10" y1="15" y2="9" />
  <line x1="14" x2="14" y1="15" y2="9" />`,"radio-tower":`<path d="M4.9 16.1C1 12.2 1 5.8 4.9 1.9" />
  <path d="M7.8 4.7a6.14 6.14 0 0 0-.8 7.5" />
  <circle cx="12" cy="9" r="2" />
  <path d="M16.2 4.8c2 2 2.26 5.11.8 7.47" />
  <path d="M19.1 1.9a9.96 9.96 0 0 1 0 14.1" />
  <path d="M9.5 18h5" />
  <path d="m8 22 4-11 4 11" />`,history:`<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
  <path d="M3 3v5h5" />
  <path d="M12 7v5l4 2" />`,"arrow-right-left":`<path d="m16 3 4 4-4 4" />
  <path d="M20 7H4" />
  <path d="m8 21-4-4 4-4" />
  <path d="M4 17h16" />`,link:`<path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13" />
  <path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11" />
  <path d="m9 15 6-6" />`,unlink:`<path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13" />
  <path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11" />
  <path d="M17 20v2" />
  <path d="M2 7h2" />
  <path d="M20 17h2" />
  <path d="M7 2v2" />`}});function a0(h,d,y=!1){let w=e1("dialog");document.body.append(e1("#toast")),w.innerHTML='<div class="row modalhead"><h2>'+x1(h)+'</h2><div class="grow"></div>'+(y?"":W("close","x","","ghost","Close"))+"</div>"+d,w.oncancel=U=>{y&&U.preventDefault()},w.open||w.showModal()}function f0(h){let d=e1("#toast");(e1("dialog").open?e1("dialog"):document.body).append(d),d.hidden=!1,d.textContent=h,clearTimeout(e2),e2=setTimeout(()=>d.hidden=!0,2600)}function H0(h,d=!1){let y=h.at(-1);return y?["cpu","ram","gpu"].map((w,U)=>'<div class="meter '+["lime","violet","aqua"][U]+'"><div><span class="row">'+w1(["cpu","memory-stick","gpu"][U],16)+w.toUpperCase()+"</span><strong>"+(y[w]==null?"N/A":y[w]+"%")+"</strong></div>"+C2(w,h,d)+"</div>").join(""):""}var e1,x1,w1,V0,W,B0,n2,N1,e2,C2,h2=f2(()=>{r2();e1=h=>document.querySelector(h),x1=h=>String(h??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;"),w1=(h,d=18)=>'<svg width="'+d+'" height="'+d+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(U0[h]||U0.zap)+"</svg>",V0='<div class="brand"><svg width="32" height="32" viewBox="0 0 36 36" fill="currentColor"><g transform="translate(6 3) skewX(-10)"><rect width="14" height="14" rx="4"/><rect x="17" width="14" height="14" rx="4"/><rect y="17" width="14" height="14" rx="4"/><path d="M17 17H31V23Q31 31 23 31H17Z" opacity=".58"/></g></svg>PhoneDeck</div>',W=(h,d,y="",w="",U=y)=>'<button data-act="'+h+'" class="'+w+'" title="'+x1(U||h)+'">'+(d?w1(d):"")+(y?"<span>"+x1(y)+"</span>":"")+"</button>",B0=(h,d)=>'<span class="badge '+(h?"active":"")+'"><b></b>'+x1(d)+"</span>",n2=(h,d,y=!1)=>'<button class="tile '+h.color+'" data-act="tile:'+d+'" '+(y?'draggable="true"':"")+'><span class="tilehead">'+w1(h.icon,25)+(y?"<small>"+String(d+1).padStart(2,"0")+"</small>":"")+"</span><strong>"+x1(h.name)+"</strong><em>"+x1(h.chord.split("+").join(" + "))+"</em></button>",N1=()=>{let h=e1("#toast");h&&document.body.append(h),e1("dialog").close()};C2=(h,d,y)=>{let w=d.map(h1=>h1[h]??0),U=y?500:106,G=y?105:32;w.length===1&&w.unshift(w[0]);let Q=w.map((h1,J)=>(U*J/(w.length-1)).toFixed(1)+","+(G-2-h1*(G-5)/100).toFixed(1)).join(" ");return'<svg class="chart" viewBox="0 0 '+U+" "+G+'" preserveAspectRatio="none"><defs><linearGradient id="grad'+h+'" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".25"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><polygon points="0,'+G+" "+Q+" "+U+","+G+'" fill="url(#grad'+h+')"/><polyline fill="none" stroke="currentColor" vector-effect="non-scaling-stroke" stroke-width="2" points="'+Q+'"/></svg>'}});var i2=t0(()=>{});var o2=t0((at,r0)=>{(function(h){"use strict";var d=function(a){var r,f=new Float64Array(16);if(a)for(r=0;r<a.length;r++)f[r]=a[r];return f},y=function(){throw new Error("no PRNG")},w=new Uint8Array(16),U=new Uint8Array(32);U[0]=9;var G=d(),Q=d([1]),h1=d([56129,1]),J=d([30883,4953,19914,30187,55467,16705,2637,112,59544,30585,16505,36039,65139,11119,27886,20995]),c1=d([61785,9906,39828,60374,45398,33411,5274,224,53552,61171,33010,6542,64743,22239,55772,9222]),V1=d([54554,36645,11616,51542,42930,38181,51040,26924,56412,64982,57905,49316,21502,52590,14035,8553]),z0=d([26200,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214]),l2=d([41136,18958,6951,50414,58488,44335,6150,12099,55207,15867,153,11085,57099,20417,9344,11139]);function k0(a,r,f,t){a[r]=f>>24&255,a[r+1]=f>>16&255,a[r+2]=f>>8&255,a[r+3]=f&255,a[r+4]=t>>24&255,a[r+5]=t>>16&255,a[r+6]=t>>8&255,a[r+7]=t&255}function x0(a,r,f,t,e){var i,o=0;for(i=0;i<e;i++)o|=a[r+i]^f[t+i];return(1&o-1>>>8)-1}function Y0(a,r,f,t){return x0(a,r,f,t,16)}function c0(a,r,f,t){return x0(a,r,f,t,32)}function u2(a,r,f,t){for(var e=t[0]&255|(t[1]&255)<<8|(t[2]&255)<<16|(t[3]&255)<<24,i=f[0]&255|(f[1]&255)<<8|(f[2]&255)<<16|(f[3]&255)<<24,o=f[4]&255|(f[5]&255)<<8|(f[6]&255)<<16|(f[7]&255)<<24,p=f[8]&255|(f[9]&255)<<8|(f[10]&255)<<16|(f[11]&255)<<24,M=f[12]&255|(f[13]&255)<<8|(f[14]&255)<<16|(f[15]&255)<<24,L=t[4]&255|(t[5]&255)<<8|(t[6]&255)<<16|(t[7]&255)<<24,g=r[0]&255|(r[1]&255)<<8|(r[2]&255)<<16|(r[3]&255)<<24,q=r[4]&255|(r[5]&255)<<8|(r[6]&255)<<16|(r[7]&255)<<24,_=r[8]&255|(r[9]&255)<<8|(r[10]&255)<<16|(r[11]&255)<<24,H=r[12]&255|(r[13]&255)<<8|(r[14]&255)<<16|(r[15]&255)<<24,C=t[8]&255|(t[9]&255)<<8|(t[10]&255)<<16|(t[11]&255)<<24,j=f[16]&255|(f[17]&255)<<8|(f[18]&255)<<16|(f[19]&255)<<24,Y=f[20]&255|(f[21]&255)<<8|(f[22]&255)<<16|(f[23]&255)<<24,T=f[24]&255|(f[25]&255)<<8|(f[26]&255)<<16|(f[27]&255)<<24,k=f[28]&255|(f[29]&255)<<8|(f[30]&255)<<16|(f[31]&255)<<24,z=t[12]&255|(t[13]&255)<<8|(t[14]&255)<<16|(t[15]&255)<<24,A=e,V=i,m=o,E=p,S=M,b=L,x=g,c=q,u=_,s=H,l=C,v=j,B=Y,P=T,R=k,O=z,n,I=0;I<20;I+=2)n=A+B|0,S^=n<<7|n>>>25,n=S+A|0,u^=n<<9|n>>>23,n=u+S|0,B^=n<<13|n>>>19,n=B+u|0,A^=n<<18|n>>>14,n=b+V|0,s^=n<<7|n>>>25,n=s+b|0,P^=n<<9|n>>>23,n=P+s|0,V^=n<<13|n>>>19,n=V+P|0,b^=n<<18|n>>>14,n=l+x|0,R^=n<<7|n>>>25,n=R+l|0,m^=n<<9|n>>>23,n=m+R|0,x^=n<<13|n>>>19,n=x+m|0,l^=n<<18|n>>>14,n=O+v|0,E^=n<<7|n>>>25,n=E+O|0,c^=n<<9|n>>>23,n=c+E|0,v^=n<<13|n>>>19,n=v+c|0,O^=n<<18|n>>>14,n=A+E|0,V^=n<<7|n>>>25,n=V+A|0,m^=n<<9|n>>>23,n=m+V|0,E^=n<<13|n>>>19,n=E+m|0,A^=n<<18|n>>>14,n=b+S|0,x^=n<<7|n>>>25,n=x+b|0,c^=n<<9|n>>>23,n=c+x|0,S^=n<<13|n>>>19,n=S+c|0,b^=n<<18|n>>>14,n=l+s|0,v^=n<<7|n>>>25,n=v+l|0,u^=n<<9|n>>>23,n=u+v|0,s^=n<<13|n>>>19,n=s+u|0,l^=n<<18|n>>>14,n=O+R|0,B^=n<<7|n>>>25,n=B+O|0,P^=n<<9|n>>>23,n=P+B|0,R^=n<<13|n>>>19,n=R+P|0,O^=n<<18|n>>>14;A=A+e|0,V=V+i|0,m=m+o|0,E=E+p|0,S=S+M|0,b=b+L|0,x=x+g|0,c=c+q|0,u=u+_|0,s=s+H|0,l=l+C|0,v=v+j|0,B=B+Y|0,P=P+T|0,R=R+k|0,O=O+z|0,a[0]=A>>>0&255,a[1]=A>>>8&255,a[2]=A>>>16&255,a[3]=A>>>24&255,a[4]=V>>>0&255,a[5]=V>>>8&255,a[6]=V>>>16&255,a[7]=V>>>24&255,a[8]=m>>>0&255,a[9]=m>>>8&255,a[10]=m>>>16&255,a[11]=m>>>24&255,a[12]=E>>>0&255,a[13]=E>>>8&255,a[14]=E>>>16&255,a[15]=E>>>24&255,a[16]=S>>>0&255,a[17]=S>>>8&255,a[18]=S>>>16&255,a[19]=S>>>24&255,a[20]=b>>>0&255,a[21]=b>>>8&255,a[22]=b>>>16&255,a[23]=b>>>24&255,a[24]=x>>>0&255,a[25]=x>>>8&255,a[26]=x>>>16&255,a[27]=x>>>24&255,a[28]=c>>>0&255,a[29]=c>>>8&255,a[30]=c>>>16&255,a[31]=c>>>24&255,a[32]=u>>>0&255,a[33]=u>>>8&255,a[34]=u>>>16&255,a[35]=u>>>24&255,a[36]=s>>>0&255,a[37]=s>>>8&255,a[38]=s>>>16&255,a[39]=s>>>24&255,a[40]=l>>>0&255,a[41]=l>>>8&255,a[42]=l>>>16&255,a[43]=l>>>24&255,a[44]=v>>>0&255,a[45]=v>>>8&255,a[46]=v>>>16&255,a[47]=v>>>24&255,a[48]=B>>>0&255,a[49]=B>>>8&255,a[50]=B>>>16&255,a[51]=B>>>24&255,a[52]=P>>>0&255,a[53]=P>>>8&255,a[54]=P>>>16&255,a[55]=P>>>24&255,a[56]=R>>>0&255,a[57]=R>>>8&255,a[58]=R>>>16&255,a[59]=R>>>24&255,a[60]=O>>>0&255,a[61]=O>>>8&255,a[62]=O>>>16&255,a[63]=O>>>24&255}function v2(a,r,f,t){for(var e=t[0]&255|(t[1]&255)<<8|(t[2]&255)<<16|(t[3]&255)<<24,i=f[0]&255|(f[1]&255)<<8|(f[2]&255)<<16|(f[3]&255)<<24,o=f[4]&255|(f[5]&255)<<8|(f[6]&255)<<16|(f[7]&255)<<24,p=f[8]&255|(f[9]&255)<<8|(f[10]&255)<<16|(f[11]&255)<<24,M=f[12]&255|(f[13]&255)<<8|(f[14]&255)<<16|(f[15]&255)<<24,L=t[4]&255|(t[5]&255)<<8|(t[6]&255)<<16|(t[7]&255)<<24,g=r[0]&255|(r[1]&255)<<8|(r[2]&255)<<16|(r[3]&255)<<24,q=r[4]&255|(r[5]&255)<<8|(r[6]&255)<<16|(r[7]&255)<<24,_=r[8]&255|(r[9]&255)<<8|(r[10]&255)<<16|(r[11]&255)<<24,H=r[12]&255|(r[13]&255)<<8|(r[14]&255)<<16|(r[15]&255)<<24,C=t[8]&255|(t[9]&255)<<8|(t[10]&255)<<16|(t[11]&255)<<24,j=f[16]&255|(f[17]&255)<<8|(f[18]&255)<<16|(f[19]&255)<<24,Y=f[20]&255|(f[21]&255)<<8|(f[22]&255)<<16|(f[23]&255)<<24,T=f[24]&255|(f[25]&255)<<8|(f[26]&255)<<16|(f[27]&255)<<24,k=f[28]&255|(f[29]&255)<<8|(f[30]&255)<<16|(f[31]&255)<<24,z=t[12]&255|(t[13]&255)<<8|(t[14]&255)<<16|(t[15]&255)<<24,A=e,V=i,m=o,E=p,S=M,b=L,x=g,c=q,u=_,s=H,l=C,v=j,B=Y,P=T,R=k,O=z,n,I=0;I<20;I+=2)n=A+B|0,S^=n<<7|n>>>25,n=S+A|0,u^=n<<9|n>>>23,n=u+S|0,B^=n<<13|n>>>19,n=B+u|0,A^=n<<18|n>>>14,n=b+V|0,s^=n<<7|n>>>25,n=s+b|0,P^=n<<9|n>>>23,n=P+s|0,V^=n<<13|n>>>19,n=V+P|0,b^=n<<18|n>>>14,n=l+x|0,R^=n<<7|n>>>25,n=R+l|0,m^=n<<9|n>>>23,n=m+R|0,x^=n<<13|n>>>19,n=x+m|0,l^=n<<18|n>>>14,n=O+v|0,E^=n<<7|n>>>25,n=E+O|0,c^=n<<9|n>>>23,n=c+E|0,v^=n<<13|n>>>19,n=v+c|0,O^=n<<18|n>>>14,n=A+E|0,V^=n<<7|n>>>25,n=V+A|0,m^=n<<9|n>>>23,n=m+V|0,E^=n<<13|n>>>19,n=E+m|0,A^=n<<18|n>>>14,n=b+S|0,x^=n<<7|n>>>25,n=x+b|0,c^=n<<9|n>>>23,n=c+x|0,S^=n<<13|n>>>19,n=S+c|0,b^=n<<18|n>>>14,n=l+s|0,v^=n<<7|n>>>25,n=v+l|0,u^=n<<9|n>>>23,n=u+v|0,s^=n<<13|n>>>19,n=s+u|0,l^=n<<18|n>>>14,n=O+R|0,B^=n<<7|n>>>25,n=B+O|0,P^=n<<9|n>>>23,n=P+B|0,R^=n<<13|n>>>19,n=R+P|0,O^=n<<18|n>>>14;a[0]=A>>>0&255,a[1]=A>>>8&255,a[2]=A>>>16&255,a[3]=A>>>24&255,a[4]=b>>>0&255,a[5]=b>>>8&255,a[6]=b>>>16&255,a[7]=b>>>24&255,a[8]=l>>>0&255,a[9]=l>>>8&255,a[10]=l>>>16&255,a[11]=l>>>24&255,a[12]=O>>>0&255,a[13]=O>>>8&255,a[14]=O>>>16&255,a[15]=O>>>24&255,a[16]=x>>>0&255,a[17]=x>>>8&255,a[18]=x>>>16&255,a[19]=x>>>24&255,a[20]=c>>>0&255,a[21]=c>>>8&255,a[22]=c>>>16&255,a[23]=c>>>24&255,a[24]=u>>>0&255,a[25]=u>>>8&255,a[26]=u>>>16&255,a[27]=u>>>24&255,a[28]=s>>>0&255,a[29]=s>>>8&255,a[30]=s>>>16&255,a[31]=s>>>24&255}function D1(a,r,f,t){u2(a,r,f,t)}function F1(a,r,f,t){v2(a,r,f,t)}var m1=new Uint8Array([101,120,112,97,110,100,32,51,50,45,98,121,116,101,32,107]);function j0(a,r,f,t,e,i,o){var p=new Uint8Array(16),M=new Uint8Array(64),L,g;for(g=0;g<16;g++)p[g]=0;for(g=0;g<8;g++)p[g]=i[g];for(;e>=64;){for(D1(M,p,o,m1),g=0;g<64;g++)a[r+g]=f[t+g]^M[g];for(L=1,g=8;g<16;g++)L=L+(p[g]&255)|0,p[g]=L&255,L>>>=8;e-=64,r+=64,t+=64}if(e>0)for(D1(M,p,o,m1),g=0;g<e;g++)a[r+g]=f[t+g]^M[g];return 0}function P0(a,r,f,t,e){var i=new Uint8Array(16),o=new Uint8Array(64),p,M;for(M=0;M<16;M++)i[M]=0;for(M=0;M<8;M++)i[M]=t[M];for(;f>=64;){for(D1(o,i,e,m1),M=0;M<64;M++)a[r+M]=o[M];for(p=1,M=8;M<16;M++)p=p+(i[M]&255)|0,i[M]=p&255,p>>>=8;f-=64,r+=64}if(f>0)for(D1(o,i,e,m1),M=0;M<f;M++)a[r+M]=o[M];return 0}function O0(a,r,f,t,e){var i=new Uint8Array(32);F1(i,t,e,m1);for(var o=new Uint8Array(8),p=0;p<8;p++)o[p]=t[p+16];return P0(a,r,f,o,i)}function s0(a,r,f,t,e,i,o){var p=new Uint8Array(32);F1(p,i,o,m1);for(var M=new Uint8Array(8),L=0;L<8;L++)M[L]=i[L+16];return j0(a,r,f,t,e,M,p)}var K1=function(a){this.buffer=new Uint8Array(16),this.r=new Uint16Array(10),this.h=new Uint16Array(10),this.pad=new Uint16Array(8),this.leftover=0,this.fin=0;var r,f,t,e,i,o,p,M;r=a[0]&255|(a[1]&255)<<8,this.r[0]=r&8191,f=a[2]&255|(a[3]&255)<<8,this.r[1]=(r>>>13|f<<3)&8191,t=a[4]&255|(a[5]&255)<<8,this.r[2]=(f>>>10|t<<6)&7939,e=a[6]&255|(a[7]&255)<<8,this.r[3]=(t>>>7|e<<9)&8191,i=a[8]&255|(a[9]&255)<<8,this.r[4]=(e>>>4|i<<12)&255,this.r[5]=i>>>1&8190,o=a[10]&255|(a[11]&255)<<8,this.r[6]=(i>>>14|o<<2)&8191,p=a[12]&255|(a[13]&255)<<8,this.r[7]=(o>>>11|p<<5)&8065,M=a[14]&255|(a[15]&255)<<8,this.r[8]=(p>>>8|M<<8)&8191,this.r[9]=M>>>5&127,this.pad[0]=a[16]&255|(a[17]&255)<<8,this.pad[1]=a[18]&255|(a[19]&255)<<8,this.pad[2]=a[20]&255|(a[21]&255)<<8,this.pad[3]=a[22]&255|(a[23]&255)<<8,this.pad[4]=a[24]&255|(a[25]&255)<<8,this.pad[5]=a[26]&255|(a[27]&255)<<8,this.pad[6]=a[28]&255|(a[29]&255)<<8,this.pad[7]=a[30]&255|(a[31]&255)<<8};K1.prototype.blocks=function(a,r,f){for(var t=this.fin?0:2048,e,i,o,p,M,L,g,q,_,H,C,j,Y,T,k,z,A,V,m,E=this.h[0],S=this.h[1],b=this.h[2],x=this.h[3],c=this.h[4],u=this.h[5],s=this.h[6],l=this.h[7],v=this.h[8],B=this.h[9],P=this.r[0],R=this.r[1],O=this.r[2],n=this.r[3],I=this.r[4],Z=this.r[5],X=this.r[6],N=this.r[7],F=this.r[8],K=this.r[9];f>=16;)e=a[r+0]&255|(a[r+1]&255)<<8,E+=e&8191,i=a[r+2]&255|(a[r+3]&255)<<8,S+=(e>>>13|i<<3)&8191,o=a[r+4]&255|(a[r+5]&255)<<8,b+=(i>>>10|o<<6)&8191,p=a[r+6]&255|(a[r+7]&255)<<8,x+=(o>>>7|p<<9)&8191,M=a[r+8]&255|(a[r+9]&255)<<8,c+=(p>>>4|M<<12)&8191,u+=M>>>1&8191,L=a[r+10]&255|(a[r+11]&255)<<8,s+=(M>>>14|L<<2)&8191,g=a[r+12]&255|(a[r+13]&255)<<8,l+=(L>>>11|g<<5)&8191,q=a[r+14]&255|(a[r+15]&255)<<8,v+=(g>>>8|q<<8)&8191,B+=q>>>5|t,_=0,H=_,H+=E*P,H+=S*(5*K),H+=b*(5*F),H+=x*(5*N),H+=c*(5*X),_=H>>>13,H&=8191,H+=u*(5*Z),H+=s*(5*I),H+=l*(5*n),H+=v*(5*O),H+=B*(5*R),_+=H>>>13,H&=8191,C=_,C+=E*R,C+=S*P,C+=b*(5*K),C+=x*(5*F),C+=c*(5*N),_=C>>>13,C&=8191,C+=u*(5*X),C+=s*(5*Z),C+=l*(5*I),C+=v*(5*n),C+=B*(5*O),_+=C>>>13,C&=8191,j=_,j+=E*O,j+=S*R,j+=b*P,j+=x*(5*K),j+=c*(5*F),_=j>>>13,j&=8191,j+=u*(5*N),j+=s*(5*X),j+=l*(5*Z),j+=v*(5*I),j+=B*(5*n),_+=j>>>13,j&=8191,Y=_,Y+=E*n,Y+=S*O,Y+=b*R,Y+=x*P,Y+=c*(5*K),_=Y>>>13,Y&=8191,Y+=u*(5*F),Y+=s*(5*N),Y+=l*(5*X),Y+=v*(5*Z),Y+=B*(5*I),_+=Y>>>13,Y&=8191,T=_,T+=E*I,T+=S*n,T+=b*O,T+=x*R,T+=c*P,_=T>>>13,T&=8191,T+=u*(5*K),T+=s*(5*F),T+=l*(5*N),T+=v*(5*X),T+=B*(5*Z),_+=T>>>13,T&=8191,k=_,k+=E*Z,k+=S*I,k+=b*n,k+=x*O,k+=c*R,_=k>>>13,k&=8191,k+=u*P,k+=s*(5*K),k+=l*(5*F),k+=v*(5*N),k+=B*(5*X),_+=k>>>13,k&=8191,z=_,z+=E*X,z+=S*Z,z+=b*I,z+=x*n,z+=c*O,_=z>>>13,z&=8191,z+=u*R,z+=s*P,z+=l*(5*K),z+=v*(5*F),z+=B*(5*N),_+=z>>>13,z&=8191,A=_,A+=E*N,A+=S*X,A+=b*Z,A+=x*I,A+=c*n,_=A>>>13,A&=8191,A+=u*O,A+=s*R,A+=l*P,A+=v*(5*K),A+=B*(5*F),_+=A>>>13,A&=8191,V=_,V+=E*F,V+=S*N,V+=b*X,V+=x*Z,V+=c*I,_=V>>>13,V&=8191,V+=u*n,V+=s*O,V+=l*R,V+=v*P,V+=B*(5*K),_+=V>>>13,V&=8191,m=_,m+=E*K,m+=S*F,m+=b*N,m+=x*X,m+=c*Z,_=m>>>13,m&=8191,m+=u*I,m+=s*n,m+=l*O,m+=v*R,m+=B*P,_+=m>>>13,m&=8191,_=(_<<2)+_|0,_=_+H|0,H=_&8191,_=_>>>13,C+=_,E=H,S=C,b=j,x=Y,c=T,u=k,s=z,l=A,v=V,B=m,r+=16,f-=16;this.h[0]=E,this.h[1]=S,this.h[2]=b,this.h[3]=x,this.h[4]=c,this.h[5]=u,this.h[6]=s,this.h[7]=l,this.h[8]=v,this.h[9]=B},K1.prototype.finish=function(a,r){var f=new Uint16Array(10),t,e,i,o;if(this.leftover){for(o=this.leftover,this.buffer[o++]=1;o<16;o++)this.buffer[o]=0;this.fin=1,this.blocks(this.buffer,0,16)}for(t=this.h[1]>>>13,this.h[1]&=8191,o=2;o<10;o++)this.h[o]+=t,t=this.h[o]>>>13,this.h[o]&=8191;for(this.h[0]+=t*5,t=this.h[0]>>>13,this.h[0]&=8191,this.h[1]+=t,t=this.h[1]>>>13,this.h[1]&=8191,this.h[2]+=t,f[0]=this.h[0]+5,t=f[0]>>>13,f[0]&=8191,o=1;o<10;o++)f[o]=this.h[o]+t,t=f[o]>>>13,f[o]&=8191;for(f[9]-=8192,e=(t^1)-1,o=0;o<10;o++)f[o]&=e;for(e=~e,o=0;o<10;o++)this.h[o]=this.h[o]&e|f[o];for(this.h[0]=(this.h[0]|this.h[1]<<13)&65535,this.h[1]=(this.h[1]>>>3|this.h[2]<<10)&65535,this.h[2]=(this.h[2]>>>6|this.h[3]<<7)&65535,this.h[3]=(this.h[3]>>>9|this.h[4]<<4)&65535,this.h[4]=(this.h[4]>>>12|this.h[5]<<1|this.h[6]<<14)&65535,this.h[5]=(this.h[6]>>>2|this.h[7]<<11)&65535,this.h[6]=(this.h[7]>>>5|this.h[8]<<8)&65535,this.h[7]=(this.h[8]>>>8|this.h[9]<<5)&65535,i=this.h[0]+this.pad[0],this.h[0]=i&65535,o=1;o<8;o++)i=(this.h[o]+this.pad[o]|0)+(i>>>16)|0,this.h[o]=i&65535;a[r+0]=this.h[0]>>>0&255,a[r+1]=this.h[0]>>>8&255,a[r+2]=this.h[1]>>>0&255,a[r+3]=this.h[1]>>>8&255,a[r+4]=this.h[2]>>>0&255,a[r+5]=this.h[2]>>>8&255,a[r+6]=this.h[3]>>>0&255,a[r+7]=this.h[3]>>>8&255,a[r+8]=this.h[4]>>>0&255,a[r+9]=this.h[4]>>>8&255,a[r+10]=this.h[5]>>>0&255,a[r+11]=this.h[5]>>>8&255,a[r+12]=this.h[6]>>>0&255,a[r+13]=this.h[6]>>>8&255,a[r+14]=this.h[7]>>>0&255,a[r+15]=this.h[7]>>>8&255},K1.prototype.update=function(a,r,f){var t,e;if(this.leftover){for(e=16-this.leftover,e>f&&(e=f),t=0;t<e;t++)this.buffer[this.leftover+t]=a[r+t];if(f-=e,r+=e,this.leftover+=e,this.leftover<16)return;this.blocks(this.buffer,0,16),this.leftover=0}if(f>=16&&(e=f-f%16,this.blocks(a,r,e),r+=e,f-=e),f){for(t=0;t<f;t++)this.buffer[this.leftover+t]=a[r+t];this.leftover+=f}};function p0(a,r,f,t,e,i){var o=new K1(i);return o.update(f,t,e),o.finish(a,r),0}function R0(a,r,f,t,e,i){var o=new Uint8Array(16);return p0(o,0,f,t,e,i),Y0(a,r,o,0)}function l0(a,r,f,t,e){var i;if(f<32)return-1;for(s0(a,0,r,0,f,t,e),p0(a,16,a,32,f-32,a),i=0;i<16;i++)a[i]=0;return 0}function u0(a,r,f,t,e){var i,o=new Uint8Array(32);if(f<32||(O0(o,0,32,t,e),R0(r,16,r,32,f-32,o)!==0))return-1;for(s0(a,0,r,0,f,t,e),i=0;i<32;i++)a[i]=0;return 0}function M1(a,r){var f;for(f=0;f<16;f++)a[f]=r[f]|0}function v0(a){var r,f,t=1;for(r=0;r<16;r++)f=a[r]+t+65535,t=Math.floor(f/65536),a[r]=f-t*65536;a[0]+=t-1+37*(t-1)}function B1(a,r,f){for(var t,e=~(f-1),i=0;i<16;i++)t=e&(a[i]^r[i]),a[i]^=t,r[i]^=t}function H1(a,r){var f,t,e,i=d(),o=d();for(f=0;f<16;f++)o[f]=r[f];for(v0(o),v0(o),v0(o),t=0;t<2;t++){for(i[0]=o[0]-65517,f=1;f<15;f++)i[f]=o[f]-65535-(i[f-1]>>16&1),i[f-1]&=65535;i[15]=o[15]-32767-(i[14]>>16&1),e=i[15]>>16&1,i[14]&=65535,B1(o,i,1-e)}for(f=0;f<16;f++)a[2*f]=o[f]&255,a[2*f+1]=o[f]>>8}function N0(a,r){var f=new Uint8Array(32),t=new Uint8Array(32);return H1(f,a),H1(t,r),c0(f,0,t,0)}function I0(a){var r=new Uint8Array(32);return H1(r,a),r[0]&1}function M0(a,r){var f;for(f=0;f<16;f++)a[f]=r[2*f]+(r[2*f+1]<<8);a[15]&=32767}function u1(a,r,f){for(var t=0;t<16;t++)a[t]=r[t]+f[t]}function v1(a,r,f){for(var t=0;t<16;t++)a[t]=r[t]-f[t]}function D(a,r,f){var t,e,i=0,o=0,p=0,M=0,L=0,g=0,q=0,_=0,H=0,C=0,j=0,Y=0,T=0,k=0,z=0,A=0,V=0,m=0,E=0,S=0,b=0,x=0,c=0,u=0,s=0,l=0,v=0,B=0,P=0,R=0,O=0,n=f[0],I=f[1],Z=f[2],X=f[3],N=f[4],F=f[5],K=f[6],r1=f[7],$=f[8],t1=f[9],a1=f[10],f1=f[11],n1=f[12],i1=f[13],o1=f[14],d1=f[15];t=r[0],i+=t*n,o+=t*I,p+=t*Z,M+=t*X,L+=t*N,g+=t*F,q+=t*K,_+=t*r1,H+=t*$,C+=t*t1,j+=t*a1,Y+=t*f1,T+=t*n1,k+=t*i1,z+=t*o1,A+=t*d1,t=r[1],o+=t*n,p+=t*I,M+=t*Z,L+=t*X,g+=t*N,q+=t*F,_+=t*K,H+=t*r1,C+=t*$,j+=t*t1,Y+=t*a1,T+=t*f1,k+=t*n1,z+=t*i1,A+=t*o1,V+=t*d1,t=r[2],p+=t*n,M+=t*I,L+=t*Z,g+=t*X,q+=t*N,_+=t*F,H+=t*K,C+=t*r1,j+=t*$,Y+=t*t1,T+=t*a1,k+=t*f1,z+=t*n1,A+=t*i1,V+=t*o1,m+=t*d1,t=r[3],M+=t*n,L+=t*I,g+=t*Z,q+=t*X,_+=t*N,H+=t*F,C+=t*K,j+=t*r1,Y+=t*$,T+=t*t1,k+=t*a1,z+=t*f1,A+=t*n1,V+=t*i1,m+=t*o1,E+=t*d1,t=r[4],L+=t*n,g+=t*I,q+=t*Z,_+=t*X,H+=t*N,C+=t*F,j+=t*K,Y+=t*r1,T+=t*$,k+=t*t1,z+=t*a1,A+=t*f1,V+=t*n1,m+=t*i1,E+=t*o1,S+=t*d1,t=r[5],g+=t*n,q+=t*I,_+=t*Z,H+=t*X,C+=t*N,j+=t*F,Y+=t*K,T+=t*r1,k+=t*$,z+=t*t1,A+=t*a1,V+=t*f1,m+=t*n1,E+=t*i1,S+=t*o1,b+=t*d1,t=r[6],q+=t*n,_+=t*I,H+=t*Z,C+=t*X,j+=t*N,Y+=t*F,T+=t*K,k+=t*r1,z+=t*$,A+=t*t1,V+=t*a1,m+=t*f1,E+=t*n1,S+=t*i1,b+=t*o1,x+=t*d1,t=r[7],_+=t*n,H+=t*I,C+=t*Z,j+=t*X,Y+=t*N,T+=t*F,k+=t*K,z+=t*r1,A+=t*$,V+=t*t1,m+=t*a1,E+=t*f1,S+=t*n1,b+=t*i1,x+=t*o1,c+=t*d1,t=r[8],H+=t*n,C+=t*I,j+=t*Z,Y+=t*X,T+=t*N,k+=t*F,z+=t*K,A+=t*r1,V+=t*$,m+=t*t1,E+=t*a1,S+=t*f1,b+=t*n1,x+=t*i1,c+=t*o1,u+=t*d1,t=r[9],C+=t*n,j+=t*I,Y+=t*Z,T+=t*X,k+=t*N,z+=t*F,A+=t*K,V+=t*r1,m+=t*$,E+=t*t1,S+=t*a1,b+=t*f1,x+=t*n1,c+=t*i1,u+=t*o1,s+=t*d1,t=r[10],j+=t*n,Y+=t*I,T+=t*Z,k+=t*X,z+=t*N,A+=t*F,V+=t*K,m+=t*r1,E+=t*$,S+=t*t1,b+=t*a1,x+=t*f1,c+=t*n1,u+=t*i1,s+=t*o1,l+=t*d1,t=r[11],Y+=t*n,T+=t*I,k+=t*Z,z+=t*X,A+=t*N,V+=t*F,m+=t*K,E+=t*r1,S+=t*$,b+=t*t1,x+=t*a1,c+=t*f1,u+=t*n1,s+=t*i1,l+=t*o1,v+=t*d1,t=r[12],T+=t*n,k+=t*I,z+=t*Z,A+=t*X,V+=t*N,m+=t*F,E+=t*K,S+=t*r1,b+=t*$,x+=t*t1,c+=t*a1,u+=t*f1,s+=t*n1,l+=t*i1,v+=t*o1,B+=t*d1,t=r[13],k+=t*n,z+=t*I,A+=t*Z,V+=t*X,m+=t*N,E+=t*F,S+=t*K,b+=t*r1,x+=t*$,c+=t*t1,u+=t*a1,s+=t*f1,l+=t*n1,v+=t*i1,B+=t*o1,P+=t*d1,t=r[14],z+=t*n,A+=t*I,V+=t*Z,m+=t*X,E+=t*N,S+=t*F,b+=t*K,x+=t*r1,c+=t*$,u+=t*t1,s+=t*a1,l+=t*f1,v+=t*n1,B+=t*i1,P+=t*o1,R+=t*d1,t=r[15],A+=t*n,V+=t*I,m+=t*Z,E+=t*X,S+=t*N,b+=t*F,x+=t*K,c+=t*r1,u+=t*$,s+=t*t1,l+=t*a1,v+=t*f1,B+=t*n1,P+=t*i1,R+=t*o1,O+=t*d1,i+=38*V,o+=38*m,p+=38*E,M+=38*S,L+=38*b,g+=38*x,q+=38*c,_+=38*u,H+=38*s,C+=38*l,j+=38*v,Y+=38*B,T+=38*P,k+=38*R,z+=38*O,e=1,t=i+e+65535,e=Math.floor(t/65536),i=t-e*65536,t=o+e+65535,e=Math.floor(t/65536),o=t-e*65536,t=p+e+65535,e=Math.floor(t/65536),p=t-e*65536,t=M+e+65535,e=Math.floor(t/65536),M=t-e*65536,t=L+e+65535,e=Math.floor(t/65536),L=t-e*65536,t=g+e+65535,e=Math.floor(t/65536),g=t-e*65536,t=q+e+65535,e=Math.floor(t/65536),q=t-e*65536,t=_+e+65535,e=Math.floor(t/65536),_=t-e*65536,t=H+e+65535,e=Math.floor(t/65536),H=t-e*65536,t=C+e+65535,e=Math.floor(t/65536),C=t-e*65536,t=j+e+65535,e=Math.floor(t/65536),j=t-e*65536,t=Y+e+65535,e=Math.floor(t/65536),Y=t-e*65536,t=T+e+65535,e=Math.floor(t/65536),T=t-e*65536,t=k+e+65535,e=Math.floor(t/65536),k=t-e*65536,t=z+e+65535,e=Math.floor(t/65536),z=t-e*65536,t=A+e+65535,e=Math.floor(t/65536),A=t-e*65536,i+=e-1+37*(e-1),e=1,t=i+e+65535,e=Math.floor(t/65536),i=t-e*65536,t=o+e+65535,e=Math.floor(t/65536),o=t-e*65536,t=p+e+65535,e=Math.floor(t/65536),p=t-e*65536,t=M+e+65535,e=Math.floor(t/65536),M=t-e*65536,t=L+e+65535,e=Math.floor(t/65536),L=t-e*65536,t=g+e+65535,e=Math.floor(t/65536),g=t-e*65536,t=q+e+65535,e=Math.floor(t/65536),q=t-e*65536,t=_+e+65535,e=Math.floor(t/65536),_=t-e*65536,t=H+e+65535,e=Math.floor(t/65536),H=t-e*65536,t=C+e+65535,e=Math.floor(t/65536),C=t-e*65536,t=j+e+65535,e=Math.floor(t/65536),j=t-e*65536,t=Y+e+65535,e=Math.floor(t/65536),Y=t-e*65536,t=T+e+65535,e=Math.floor(t/65536),T=t-e*65536,t=k+e+65535,e=Math.floor(t/65536),k=t-e*65536,t=z+e+65535,e=Math.floor(t/65536),z=t-e*65536,t=A+e+65535,e=Math.floor(t/65536),A=t-e*65536,i+=e-1+37*(e-1),a[0]=i,a[1]=o,a[2]=p,a[3]=M,a[4]=L,a[5]=g,a[6]=q,a[7]=_,a[8]=H,a[9]=C,a[10]=j,a[11]=Y,a[12]=T,a[13]=k,a[14]=z,a[15]=A}function p1(a,r){D(a,r,r)}function D0(a,r){var f=d(),t;for(t=0;t<16;t++)f[t]=r[t];for(t=253;t>=0;t--)p1(f,f),t!==2&&t!==4&&D(f,f,r);for(t=0;t<16;t++)a[t]=f[t]}function F0(a,r){var f=d(),t;for(t=0;t<16;t++)f[t]=r[t];for(t=250;t>=0;t--)p1(f,f),t!==1&&D(f,f,r);for(t=0;t<16;t++)a[t]=f[t]}function q1(a,r,f){var t=new Uint8Array(32),e=new Float64Array(80),i,o,p=d(),M=d(),L=d(),g=d(),q=d(),_=d();for(o=0;o<31;o++)t[o]=r[o];for(t[31]=r[31]&127|64,t[0]&=248,M0(e,f),o=0;o<16;o++)M[o]=e[o],g[o]=p[o]=L[o]=0;for(p[0]=g[0]=1,o=254;o>=0;--o)i=t[o>>>3]>>>(o&7)&1,B1(p,M,i),B1(L,g,i),u1(q,p,L),v1(p,p,L),u1(L,M,g),v1(M,M,g),p1(g,q),p1(_,p),D(p,L,p),D(L,M,q),u1(q,p,L),v1(p,p,L),p1(M,p),v1(L,g,_),D(p,L,h1),u1(p,p,g),D(L,L,p),D(p,g,_),D(g,M,e),p1(M,q),B1(p,M,i),B1(L,g,i);for(o=0;o<16;o++)e[o+16]=p[o],e[o+32]=L[o],e[o+48]=M[o],e[o+64]=g[o];var H=e.subarray(32),C=e.subarray(16);return D0(H,H),D(C,C,H),H1(a,C),0}function Z1(a,r){return q1(a,r,U)}function K0(a,r){return y(r,32),Z1(a,r)}function X1(a,r,f){var t=new Uint8Array(32);return q1(t,f,r),F1(a,w,t,m1)}var q0=l0,M2=u0;function y2(a,r,f,t,e,i){var o=new Uint8Array(32);return X1(o,e,i),q0(a,r,f,t,o)}function b2(a,r,f,t,e,i){var o=new Uint8Array(32);return X1(o,e,i),M2(a,r,f,t,o)}var Z0=[1116352408,3609767458,1899447441,602891725,3049323471,3964484399,3921009573,2173295548,961987163,4081628472,1508970993,3053834265,2453635748,2937671579,2870763221,3664609560,3624381080,2734883394,310598401,1164996542,607225278,1323610764,1426881987,3590304994,1925078388,4068182383,2162078206,991336113,2614888103,633803317,3248222580,3479774868,3835390401,2666613458,4022224774,944711139,264347078,2341262773,604807628,2007800933,770255983,1495990901,1249150122,1856431235,1555081692,3175218132,1996064986,2198950837,2554220882,3999719339,2821834349,766784016,2952996808,2566594879,3210313671,3203337956,3336571891,1034457026,3584528711,2466948901,113926993,3758326383,338241895,168717936,666307205,1188179964,773529912,1546045734,1294757372,1522805485,1396182291,2643833823,1695183700,2343527390,1986661051,1014477480,2177026350,1206759142,2456956037,344077627,2730485921,1290863460,2820302411,3158454273,3259730800,3505952657,3345764771,106217008,3516065817,3606008344,3600352804,1432725776,4094571909,1467031594,275423344,851169720,430227734,3100823752,506948616,1363258195,659060556,3750685593,883997877,3785050280,958139571,3318307427,1322822218,3812723403,1537002063,2003034995,1747873779,3602036899,1955562222,1575990012,2024104815,1125592928,2227730452,2716904306,2361852424,442776044,2428436474,593698344,2756734187,3733110249,3204031479,2999351573,3329325298,3815920427,3391569614,3928383900,3515267271,566280711,3940187606,3454069534,4118630271,4000239992,116418474,1914138554,174292421,2731055270,289380356,3203993006,460393269,320620315,685471733,587496836,852142971,1086792851,1017036298,365543100,1126000580,2618297676,1288033470,3409855158,1501505948,4234509866,1607167915,987167468,1816402316,1246189591];function X0(a,r,f,t){for(var e=new Int32Array(16),i=new Int32Array(16),o,p,M,L,g,q,_,H,C,j,Y,T,k,z,A,V,m,E,S,b,x,c,u,s,l,v,B=a[0],P=a[1],R=a[2],O=a[3],n=a[4],I=a[5],Z=a[6],X=a[7],N=r[0],F=r[1],K=r[2],r1=r[3],$=r[4],t1=r[5],a1=r[6],f1=r[7],n1=0;t>=128;){for(S=0;S<16;S++)b=8*S+n1,e[S]=f[b+0]<<24|f[b+1]<<16|f[b+2]<<8|f[b+3],i[S]=f[b+4]<<24|f[b+5]<<16|f[b+6]<<8|f[b+7];for(S=0;S<80;S++)if(o=B,p=P,M=R,L=O,g=n,q=I,_=Z,H=X,C=N,j=F,Y=K,T=r1,k=$,z=t1,A=a1,V=f1,x=X,c=f1,u=c&65535,s=c>>>16,l=x&65535,v=x>>>16,x=(n>>>14|$<<18)^(n>>>18|$<<14)^($>>>9|n<<23),c=($>>>14|n<<18)^($>>>18|n<<14)^(n>>>9|$<<23),u+=c&65535,s+=c>>>16,l+=x&65535,v+=x>>>16,x=n&I^~n&Z,c=$&t1^~$&a1,u+=c&65535,s+=c>>>16,l+=x&65535,v+=x>>>16,x=Z0[S*2],c=Z0[S*2+1],u+=c&65535,s+=c>>>16,l+=x&65535,v+=x>>>16,x=e[S%16],c=i[S%16],u+=c&65535,s+=c>>>16,l+=x&65535,v+=x>>>16,s+=u>>>16,l+=s>>>16,v+=l>>>16,m=l&65535|v<<16,E=u&65535|s<<16,x=m,c=E,u=c&65535,s=c>>>16,l=x&65535,v=x>>>16,x=(B>>>28|N<<4)^(N>>>2|B<<30)^(N>>>7|B<<25),c=(N>>>28|B<<4)^(B>>>2|N<<30)^(B>>>7|N<<25),u+=c&65535,s+=c>>>16,l+=x&65535,v+=x>>>16,x=B&P^B&R^P&R,c=N&F^N&K^F&K,u+=c&65535,s+=c>>>16,l+=x&65535,v+=x>>>16,s+=u>>>16,l+=s>>>16,v+=l>>>16,H=l&65535|v<<16,V=u&65535|s<<16,x=L,c=T,u=c&65535,s=c>>>16,l=x&65535,v=x>>>16,x=m,c=E,u+=c&65535,s+=c>>>16,l+=x&65535,v+=x>>>16,s+=u>>>16,l+=s>>>16,v+=l>>>16,L=l&65535|v<<16,T=u&65535|s<<16,P=o,R=p,O=M,n=L,I=g,Z=q,X=_,B=H,F=C,K=j,r1=Y,$=T,t1=k,a1=z,f1=A,N=V,S%16===15)for(b=0;b<16;b++)x=e[b],c=i[b],u=c&65535,s=c>>>16,l=x&65535,v=x>>>16,x=e[(b+9)%16],c=i[(b+9)%16],u+=c&65535,s+=c>>>16,l+=x&65535,v+=x>>>16,m=e[(b+1)%16],E=i[(b+1)%16],x=(m>>>1|E<<31)^(m>>>8|E<<24)^m>>>7,c=(E>>>1|m<<31)^(E>>>8|m<<24)^(E>>>7|m<<25),u+=c&65535,s+=c>>>16,l+=x&65535,v+=x>>>16,m=e[(b+14)%16],E=i[(b+14)%16],x=(m>>>19|E<<13)^(E>>>29|m<<3)^m>>>6,c=(E>>>19|m<<13)^(m>>>29|E<<3)^(E>>>6|m<<26),u+=c&65535,s+=c>>>16,l+=x&65535,v+=x>>>16,s+=u>>>16,l+=s>>>16,v+=l>>>16,e[b]=l&65535|v<<16,i[b]=u&65535|s<<16;x=B,c=N,u=c&65535,s=c>>>16,l=x&65535,v=x>>>16,x=a[0],c=r[0],u+=c&65535,s+=c>>>16,l+=x&65535,v+=x>>>16,s+=u>>>16,l+=s>>>16,v+=l>>>16,a[0]=B=l&65535|v<<16,r[0]=N=u&65535|s<<16,x=P,c=F,u=c&65535,s=c>>>16,l=x&65535,v=x>>>16,x=a[1],c=r[1],u+=c&65535,s+=c>>>16,l+=x&65535,v+=x>>>16,s+=u>>>16,l+=s>>>16,v+=l>>>16,a[1]=P=l&65535|v<<16,r[1]=F=u&65535|s<<16,x=R,c=K,u=c&65535,s=c>>>16,l=x&65535,v=x>>>16,x=a[2],c=r[2],u+=c&65535,s+=c>>>16,l+=x&65535,v+=x>>>16,s+=u>>>16,l+=s>>>16,v+=l>>>16,a[2]=R=l&65535|v<<16,r[2]=K=u&65535|s<<16,x=O,c=r1,u=c&65535,s=c>>>16,l=x&65535,v=x>>>16,x=a[3],c=r[3],u+=c&65535,s+=c>>>16,l+=x&65535,v+=x>>>16,s+=u>>>16,l+=s>>>16,v+=l>>>16,a[3]=O=l&65535|v<<16,r[3]=r1=u&65535|s<<16,x=n,c=$,u=c&65535,s=c>>>16,l=x&65535,v=x>>>16,x=a[4],c=r[4],u+=c&65535,s+=c>>>16,l+=x&65535,v+=x>>>16,s+=u>>>16,l+=s>>>16,v+=l>>>16,a[4]=n=l&65535|v<<16,r[4]=$=u&65535|s<<16,x=I,c=t1,u=c&65535,s=c>>>16,l=x&65535,v=x>>>16,x=a[5],c=r[5],u+=c&65535,s+=c>>>16,l+=x&65535,v+=x>>>16,s+=u>>>16,l+=s>>>16,v+=l>>>16,a[5]=I=l&65535|v<<16,r[5]=t1=u&65535|s<<16,x=Z,c=a1,u=c&65535,s=c>>>16,l=x&65535,v=x>>>16,x=a[6],c=r[6],u+=c&65535,s+=c>>>16,l+=x&65535,v+=x>>>16,s+=u>>>16,l+=s>>>16,v+=l>>>16,a[6]=Z=l&65535|v<<16,r[6]=a1=u&65535|s<<16,x=X,c=f1,u=c&65535,s=c>>>16,l=x&65535,v=x>>>16,x=a[7],c=r[7],u+=c&65535,s+=c>>>16,l+=x&65535,v+=x>>>16,s+=u>>>16,l+=s>>>16,v+=l>>>16,a[7]=X=l&65535|v<<16,r[7]=f1=u&65535|s<<16,n1+=128,t-=128}return t}function _1(a,r,f){var t=new Int32Array(8),e=new Int32Array(8),i=new Uint8Array(256),o,p=f;for(t[0]=1779033703,t[1]=3144134277,t[2]=1013904242,t[3]=2773480762,t[4]=1359893119,t[5]=2600822924,t[6]=528734635,t[7]=1541459225,e[0]=4089235720,e[1]=2227873595,e[2]=4271175723,e[3]=1595750129,e[4]=2917565137,e[5]=725511199,e[6]=4215389547,e[7]=327033209,X0(t,e,r,f),f%=128,o=0;o<f;o++)i[o]=r[p-f+o];for(i[f]=128,f=256-128*(f<112?1:0),i[f-9]=0,k0(i,f-8,p/536870912|0,p<<3),X0(t,e,i,f),o=0;o<8;o++)k0(a,8*o,t[o],e[o]);return 0}function W1(a,r){var f=d(),t=d(),e=d(),i=d(),o=d(),p=d(),M=d(),L=d(),g=d();v1(f,a[1],a[0]),v1(g,r[1],r[0]),D(f,f,g),u1(t,a[0],a[1]),u1(g,r[0],r[1]),D(t,t,g),D(e,a[3],r[3]),D(e,e,c1),D(i,a[2],r[2]),u1(i,i,i),v1(o,t,f),v1(p,i,e),u1(M,i,e),u1(L,t,f),D(a[0],o,p),D(a[1],L,M),D(a[2],M,p),D(a[3],o,L)}function W0(a,r,f){var t;for(t=0;t<4;t++)B1(a[t],r[t],f)}function y0(a,r){var f=d(),t=d(),e=d();D0(e,r[2]),D(f,r[0],e),D(t,r[1],e),H1(a,t),a[31]^=I0(f)<<7}function b0(a,r,f){var t,e;for(M1(a[0],G),M1(a[1],Q),M1(a[2],Q),M1(a[3],G),e=255;e>=0;--e)t=f[e/8|0]>>(e&7)&1,W0(a,r,t),W1(r,a),W1(a,a),W0(a,r,t)}function G1(a,r){var f=[d(),d(),d(),d()];M1(f[0],V1),M1(f[1],z0),M1(f[2],Q),D(f[3],V1,z0),b0(a,f,r)}function g0(a,r,f){var t=new Uint8Array(64),e=[d(),d(),d(),d()],i;for(f||y(r,32),_1(t,r,32),t[0]&=248,t[31]&=127,t[31]|=64,G1(e,t),y0(a,e),i=0;i<32;i++)r[i+32]=a[i];return 0}var J1=new Float64Array([237,211,245,92,26,99,18,88,214,156,247,162,222,249,222,20,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,16]);function w0(a,r){var f,t,e,i;for(t=63;t>=32;--t){for(f=0,e=t-32,i=t-12;e<i;++e)r[e]+=f-16*r[t]*J1[e-(t-32)],f=Math.floor((r[e]+128)/256),r[e]-=f*256;r[e]+=f,r[t]=0}for(f=0,e=0;e<32;e++)r[e]+=f-(r[31]>>4)*J1[e],f=r[e]>>8,r[e]&=255;for(e=0;e<32;e++)r[e]-=f*J1[e];for(t=0;t<32;t++)r[t+1]+=r[t]>>8,a[t]=r[t]&255}function m0(a){var r=new Float64Array(64),f;for(f=0;f<64;f++)r[f]=a[f];for(f=0;f<64;f++)a[f]=0;w0(a,r)}function G0(a,r,f,t){var e=new Uint8Array(64),i=new Uint8Array(64),o=new Uint8Array(64),p,M,L=new Float64Array(64),g=[d(),d(),d(),d()];_1(e,t,32),e[0]&=248,e[31]&=127,e[31]|=64;var q=f+64;for(p=0;p<f;p++)a[64+p]=r[p];for(p=0;p<32;p++)a[32+p]=e[32+p];for(_1(o,a.subarray(32),f+32),m0(o),G1(g,o),y0(a,g),p=32;p<64;p++)a[p]=t[p];for(_1(i,a,f+64),m0(i),p=0;p<64;p++)L[p]=0;for(p=0;p<32;p++)L[p]=o[p];for(p=0;p<32;p++)for(M=0;M<32;M++)L[p+M]+=i[p]*e[M];return w0(a.subarray(32),L),q}function g2(a,r){var f=d(),t=d(),e=d(),i=d(),o=d(),p=d(),M=d();return M1(a[2],Q),M0(a[1],r),p1(e,a[1]),D(i,e,J),v1(e,e,a[2]),u1(i,a[2],i),p1(o,i),p1(p,o),D(M,p,o),D(f,M,e),D(f,f,i),F0(f,f),D(f,f,e),D(f,f,i),D(f,f,i),D(a[0],f,i),p1(t,a[0]),D(t,t,i),N0(t,e)&&D(a[0],a[0],l2),p1(t,a[0]),D(t,t,i),N0(t,e)?-1:(I0(a[0])===r[31]>>7&&v1(a[0],G,a[0]),D(a[3],a[0],a[1]),0)}function _0(a,r,f,t){var e,i=new Uint8Array(32),o=new Uint8Array(64),p=[d(),d(),d(),d()],M=[d(),d(),d(),d()];if(f<64||g2(M,t))return-1;for(e=0;e<f;e++)a[e]=r[e];for(e=0;e<32;e++)a[e+32]=t[e];if(_1(o,a,f),m0(o),b0(p,M,o),G1(M,r.subarray(32)),W1(p,M),y0(i,p),f-=64,c0(r,0,i,0)){for(e=0;e<f;e++)a[e]=0;return-1}for(e=0;e<f;e++)a[e]=r[e+64];return f}var A0=32,$1=24,j1=32,C1=16,P1=32,Q1=32,O1=32,R1=32,E0=32,J0=$1,w2=j1,m2=C1,y1=64,A1=32,T1=64,S0=32,L0=64;h.lowlevel={crypto_core_hsalsa20:F1,crypto_stream_xor:s0,crypto_stream:O0,crypto_stream_salsa20_xor:j0,crypto_stream_salsa20:P0,crypto_onetimeauth:p0,crypto_onetimeauth_verify:R0,crypto_verify_16:Y0,crypto_verify_32:c0,crypto_secretbox:l0,crypto_secretbox_open:u0,crypto_scalarmult:q1,crypto_scalarmult_base:Z1,crypto_box_beforenm:X1,crypto_box_afternm:q0,crypto_box:y2,crypto_box_open:b2,crypto_box_keypair:K0,crypto_hash:_1,crypto_sign:G0,crypto_sign_keypair:g0,crypto_sign_open:_0,crypto_secretbox_KEYBYTES:A0,crypto_secretbox_NONCEBYTES:$1,crypto_secretbox_ZEROBYTES:j1,crypto_secretbox_BOXZEROBYTES:C1,crypto_scalarmult_BYTES:P1,crypto_scalarmult_SCALARBYTES:Q1,crypto_box_PUBLICKEYBYTES:O1,crypto_box_SECRETKEYBYTES:R1,crypto_box_BEFORENMBYTES:E0,crypto_box_NONCEBYTES:J0,crypto_box_ZEROBYTES:w2,crypto_box_BOXZEROBYTES:m2,crypto_sign_BYTES:y1,crypto_sign_PUBLICKEYBYTES:A1,crypto_sign_SECRETKEYBYTES:T1,crypto_sign_SEEDBYTES:S0,crypto_hash_BYTES:L0,gf:d,D:J,L:J1,pack25519:H1,unpack25519:M0,M:D,A:u1,S:p1,Z:v1,pow2523:F0,add:W1,set25519:M1,modL:w0,scalarmult:b0,scalarbase:G1};function $0(a,r){if(a.length!==A0)throw new Error("bad key size");if(r.length!==$1)throw new Error("bad nonce size")}function _2(a,r){if(a.length!==O1)throw new Error("bad public key size");if(r.length!==R1)throw new Error("bad secret key size")}function s1(){for(var a=0;a<arguments.length;a++)if(!(arguments[a]instanceof Uint8Array))throw new TypeError("unexpected type, use Uint8Array")}function Q0(a){for(var r=0;r<a.length;r++)a[r]=0}h.randomBytes=function(a){var r=new Uint8Array(a);return y(r,a),r},h.secretbox=function(a,r,f){s1(a,r,f),$0(f,r);for(var t=new Uint8Array(j1+a.length),e=new Uint8Array(t.length),i=0;i<a.length;i++)t[i+j1]=a[i];return l0(e,t,t.length,r,f),e.subarray(C1)},h.secretbox.open=function(a,r,f){s1(a,r,f),$0(f,r);for(var t=new Uint8Array(C1+a.length),e=new Uint8Array(t.length),i=0;i<a.length;i++)t[i+C1]=a[i];return t.length<32||u0(e,t,t.length,r,f)!==0?null:e.subarray(j1)},h.secretbox.keyLength=A0,h.secretbox.nonceLength=$1,h.secretbox.overheadLength=C1,h.scalarMult=function(a,r){if(s1(a,r),a.length!==Q1)throw new Error("bad n size");if(r.length!==P1)throw new Error("bad p size");var f=new Uint8Array(P1);return q1(f,a,r),f},h.scalarMult.base=function(a){if(s1(a),a.length!==Q1)throw new Error("bad n size");var r=new Uint8Array(P1);return Z1(r,a),r},h.scalarMult.scalarLength=Q1,h.scalarMult.groupElementLength=P1,h.box=function(a,r,f,t){var e=h.box.before(f,t);return h.secretbox(a,r,e)},h.box.before=function(a,r){s1(a,r),_2(a,r);var f=new Uint8Array(E0);return X1(f,a,r),f},h.box.after=h.secretbox,h.box.open=function(a,r,f,t){var e=h.box.before(f,t);return h.secretbox.open(a,r,e)},h.box.open.after=h.secretbox.open,h.box.keyPair=function(){var a=new Uint8Array(O1),r=new Uint8Array(R1);return K0(a,r),{publicKey:a,secretKey:r}},h.box.keyPair.fromSecretKey=function(a){if(s1(a),a.length!==R1)throw new Error("bad secret key size");var r=new Uint8Array(O1);return Z1(r,a),{publicKey:r,secretKey:new Uint8Array(a)}},h.box.publicKeyLength=O1,h.box.secretKeyLength=R1,h.box.sharedKeyLength=E0,h.box.nonceLength=J0,h.box.overheadLength=h.secretbox.overheadLength,h.sign=function(a,r){if(s1(a,r),r.length!==T1)throw new Error("bad secret key size");var f=new Uint8Array(y1+a.length);return G0(f,a,a.length,r),f},h.sign.open=function(a,r){if(s1(a,r),r.length!==A1)throw new Error("bad public key size");var f=new Uint8Array(a.length),t=_0(f,a,a.length,r);if(t<0)return null;for(var e=new Uint8Array(t),i=0;i<e.length;i++)e[i]=f[i];return e},h.sign.detached=function(a,r){for(var f=h.sign(a,r),t=new Uint8Array(y1),e=0;e<t.length;e++)t[e]=f[e];return t},h.sign.detached.verify=function(a,r,f){if(s1(a,r,f),r.length!==y1)throw new Error("bad signature size");if(f.length!==A1)throw new Error("bad public key size");var t=new Uint8Array(y1+a.length),e=new Uint8Array(y1+a.length),i;for(i=0;i<y1;i++)t[i]=r[i];for(i=0;i<a.length;i++)t[i+y1]=a[i];return _0(e,t,t.length,f)>=0},h.sign.keyPair=function(){var a=new Uint8Array(A1),r=new Uint8Array(T1);return g0(a,r),{publicKey:a,secretKey:r}},h.sign.keyPair.fromSecretKey=function(a){if(s1(a),a.length!==T1)throw new Error("bad secret key size");for(var r=new Uint8Array(A1),f=0;f<r.length;f++)r[f]=a[32+f];return{publicKey:r,secretKey:new Uint8Array(a)}},h.sign.keyPair.fromSeed=function(a){if(s1(a),a.length!==S0)throw new Error("bad seed size");for(var r=new Uint8Array(A1),f=new Uint8Array(T1),t=0;t<32;t++)f[t]=a[t];return g0(r,f,!0),{publicKey:r,secretKey:f}},h.sign.publicKeyLength=A1,h.sign.secretKeyLength=T1,h.sign.seedLength=S0,h.sign.signatureLength=y1,h.hash=function(a){s1(a);var r=new Uint8Array(L0);return _1(r,a,a.length),r},h.hash.hashLength=L0,h.verify=function(a,r){return s1(a,r),a.length===0||r.length===0||a.length!==r.length?!1:x0(a,0,r,0,a.length)===0},h.setPRNG=function(a){y=a},(function(){var a=typeof self<"u"?self.crypto||self.msCrypto:null;if(a&&a.getRandomValues){var r=65536;h.setPRNG(function(f,t){var e,i=new Uint8Array(t);for(e=0;e<t;e+=r)a.getRandomValues(i.subarray(e,e+Math.min(t-e,r)));for(e=0;e<t;e++)f[e]=i[e];Q0(i)})}else typeof a2<"u"&&(a=i2(),a&&a.randomBytes&&h.setPRNG(function(f,t){var e,i=a.randomBytes(t);for(e=0;e<t;e++)f[e]=i[e];Q0(i)}))})()})(typeof r0<"u"&&r0.exports?r0.exports:self.nacl=self.nacl||{})});var c2=t0((rt,x2)=>{var I1=o2(),T2=new TextEncoder,z2=new TextDecoder,d2=h=>Array.from(h,d=>d.toString(16).padStart(2,"0")).join("");function k2(h){if(typeof h!="string"||!/^[a-f0-9]{64}$/.test(h))throw Error("Invalid public key");return Uint8Array.from(h.match(/../g),d=>parseInt(d,16))}function Y2(){let h=I1.box.keyPair();return{pub:d2(h.publicKey),secret:h.secretKey}}function j2(h,d,y){let w=I1.box.before(k2(d),h.secret),U=String(parseInt(d2(I1.hash(w)).slice(0,10),16)%1e6).padStart(6,"0"),G=0,Q=0;function h1(J,c1){let V1=new Uint8Array(24);return V1[0]=Number(J),new DataView(V1.buffer).setFloat64(8,c1),V1}return{code:U,send(J){return I1.secretbox(T2.encode(JSON.stringify(J)),h1(y,++G),w)},read(J){let c1=I1.secretbox.open(new Uint8Array(J),h1(!y,++Q),w);if(!c1)throw Error("Invalid message");return JSON.parse(z2.decode(c1))}}}x2.exports={pair:Y2,channel:j2}});var X2=t0(()=>{h2();var o0=B2(c2()),Y1,E1,k1=!1,b1="deck",L1=0,l1,S1=[],i0=0,C0,s2,g1=h=>{k1&&Y1?.readyState===1&&Y1.send(E1.send(h))},P2=h=>g1({kind:"tap",key:h}),z1=(h,d=0,y=0)=>g1({kind:"mouse",key:h,x:d,y});function T0(h,d,y="",w=!1){e1("#root").innerHTML='<div class="linkscreen">'+V0+'<div class="orb">'+w1(y?"shield-check":w?"wifi-off":"wifi",48)+"</div><h1>"+x1(h)+"</h1><p>"+x1(d)+"</p>"+(y?'<div class="code">'+y+"</div>":"")+(w?W("retry","refresh-cw","Try again","primary"):'<span class="loading"></span>')+"</div>"}function p2(){let h=(0,o0.pair)(),d=!1;k1=!1,E1=null,clearInterval(C0),T0("Finding your PC","Keep PhoneDeck open on Windows.");let y=Y1=new WebSocket("ws://"+location.host+"/link");y.binaryType="arraybuffer",y.onopen=()=>y.send(JSON.stringify({pub:h.pub,device:navigator.userAgent.match(/Android|iPhone|iPad/i)?.[0]||"Browser"})),y.onmessage=w=>{try{if(!E1){let{pub:G}=JSON.parse(w.data);if(location.hash&&location.hash.slice(1)!==G){y.close(4004,"New pairing code");return}E1=(0,o0.channel)(h,G,!1);return}let U=E1.read(w.data);if(U.challenge){T0("Confirm on Windows","Only approve if both screens display this code.",E1.code),y.send(E1.send({ready:!0}));return}if(U.approved&&(d=k1=!0,S1=[],b1="deck",L1=0,C0=setInterval(()=>g1({ping:Date.now()}),1e3)),!k1)return;if(U.pong&&(i0=Date.now()-U.pong,e1("#ping")&&(e1("#ping").textContent=Math.max(1,i0)+" ms")),U.error&&f0(U.error),U.metrics&&(S1.push(U.metrics),S1.length>60&&S1.shift(),e1("#metrics")&&(e1("#metrics").innerHTML=H0(S1,!0))),U.state){let G=!l1||JSON.stringify(l1.decks)!==JSON.stringify(U.state.decks),Q=b1==="obs"&&JSON.stringify(l1?.obs)!==JSON.stringify(U.state.obs);l1=U.state,(G||U.approved||Q)&&n0()}}catch{y.close(4005,"Invalid connection")}},y.onclose=w=>{Y1===y&&(clearInterval(C0),k1=!1,N1(),T0(d?"Disconnected":"Could not pair",{4001:"Pairing timed out. Please try again.",4002:"Another phone is paired or waiting for approval.",4003:"Your request was declined.",4004:"The QR code has changed. Scan the new code on your PC."}[w.code]||"Check Wi-Fi and scan the current code on your PC.","",!0))}}function U1(h,d=""){return'<div class="row phonehead"><h1>'+x1(h)+'</h1><div class="grow"></div>'+d+"</div>"}function O2(){L1=Math.min(L1,l1.decks.length-1);let h=l1.decks[L1];return'<div class="row phonehead"><button class="deckselect" data-act="profiles">'+x1(h.name)+w1("chevron-down",22)+'</button><span class="grow"></span><small>'+h.items.length+' keys</small></div><div class="grid">'+h.items.map((d,y)=>n2(d,y)).join("")+"</div>"+(h.items.length?"":"<p>Add keys in the Windows editor.</p>")}function R2(){return U1("Touchpad",W("keyboard","keyboard","Keyboard","compact"))+'<div class="track" id="track">'+w1("touchpad",44)+'<strong>Move with one finger</strong><small>Tap to click \xB7 Two fingers to scroll</small><small>Long press & move to drag</small></div><div class="row mousekeys">'+W("left","mouse","Left click","grow")+W("right","mouse","Right click","grow")+'</div><div class="quick">'+["Esc","Tab","Ctrl+C","Ctrl+V","Enter","Backspace","Left","Right","Up","Down"].map(h=>W("tap:"+h,"",h==="Backspace"?"\u232B":h)).join("")+"</div>"}function N2(){return U1("Media")+'<div class="player"><div class="vinyl"><div>'+w1("music-2",40)+'</div></div><h2>Windows audio</h2><p>Controls your active media session</p><div class="row playback">'+W("tap:Previous","skip-back","","ghost","Previous")+W("tap:PlayPause","play","","primary","Play or pause")+W("tap:Next","skip-forward","","ghost","Next")+'</div><div class="row">'+W("tap:VolumeDown","volume-1","","grow","Volume down")+W("tap:Mute","volume-x","","grow","Mute")+W("tap:VolumeUp","volume-2","","grow","Volume up")+"</div></div>"}function I2(){let h=(d,y=d,w="")=>'<button class="hold '+w+'" data-hold="'+d+'">'+y+"</button>";return U1("Gamepad",W("full","maximize","","ghost","Fullscreen"))+'<div class="game"><div class="shoulders row">'+h("L","L")+'<div class="grow"></div>'+h("R","R")+'</div><div class="gamebody"><div id="stick"><div id="knob"></div></div><div class="abxy">'+["Y","X","B","A"].map((d,y)=>h(d,d,["peach","blue","pink","lime"][y])).join("")+'</div></div><div class="row center">'+h("Menu","Menu")+h("Start","Start")+"</div><p>Keyboard mode \xB7 A = "+x1(l1.game.A)+" \xB7 B = "+x1(l1.game.B)+" \xB7 X = "+x1(l1.game.X)+" \xB7 Y = "+x1(l1.game.Y)+"</p></div>"}function D2(){return U1("Presentation")+'<div class="row">'+W("tap:F5","play","Start","grow")+W("tap:Shift+F5","projector","From here","grow")+'</div><div class="slidekeys">'+W("tap:PageUp","arrow-left","Previous")+W("tap:PageDown","arrow-right","Next","primary")+'</div><div class="row">'+W("tap:B","moon","Black","grow")+W("tap:W","sun","White","grow")+W("tap:Esc","square","Exit","grow")+"</div><p>Focus PowerPoint on your PC before starting.</p>"}function F2(){let h=l1.obs;return U1("OBS Studio",B0(h.online,h.online?"Online":"Offline"))+(h.online?'<div class="row">'+W("ask:record","circle-dot",h.recording?"Stop recording":"Record",h.recording?"danger grow":"grow")+W("ask:stream","radio",h.streaming?"End stream":"Stream",h.streaming?"danger grow":"grow")+"</div><h3>Scenes</h3>"+(h.scenes||[]).map((d,y)=>W("scene:"+y,"clapperboard",d,h.current===d?"wide primary":"wide")).join("")+"<h3>Audio</h3>"+(h.audio||[]).map((d,y)=>W("mute:"+y,d.muted?"mic-off":"mic",d.name,d.muted?"wide danger":"wide")).join(""):"<p>Connect OBS Studio from PhoneDeck on your PC first.</p>")}function K2(){return U1("More")+[["obs","radio","OBS Studio"],["slides","presentation","Presentation"],["stats","activity","System activity"],["keyboard","keyboard","Keyboard"],["full","maximize","Fullscreen"],["bye","unplug","Disconnect"]].map(([h,d,y])=>W(h,d,y,"wide moreitem")).join("")}function n0(){d0();let h={deck:O2,pad:R2,media:N2,gamepad:I2,slides:D2,obs:F2,more:K2,stats:()=>U1("System activity")+'<div id="metrics" class="meters large">'+H0(S1,!0)+"</div><p>"+x1(S1.at(-1)?.model)+"</p>"};e1("#root").innerHTML='<header class="row">'+V0+'<div class="grow"></div>'+B0(!0,"Connected")+'<span id="ping">'+(i0?i0+" ms":"\u2014")+"</span></header><main>"+h[b1]()+"</main><nav>"+[["deck","layout-grid","Deck"],["pad","touchpad","Touch"],["media","music-2","Media"],["gamepad","gamepad-2","Game"],["more","ellipsis","More"]].map(([d,y,w])=>W("mode:"+d,y,w,d===b1||d==="more"&&["obs","stats","slides"].includes(b1)?"on":"")).join("")+"</nav>",b1==="pad"&&q2(),b1==="gamepad"&&Z2()}function q2(){let h=e1("#track"),d=new Map,y,w=!1,U,G=!1,Q=0,h1=!1;h.onpointerdown=J=>{h.setPointerCapture(J.pointerId),d.set(J.pointerId,J),clearTimeout(U),d.size===1?(y=J,h1=!0,G=!1,U=setTimeout(()=>{h1&&(w=!0,z1("drag"),h.classList.add("dragging"))},420)):(G=!0,h1=!1,Q=0)},h.onpointermove=J=>{let c1=d.get(J.pointerId);c1&&(d.set(J.pointerId,J),Math.hypot(J.clientX-y.clientX,J.clientY-y.clientY)>5&&(h1=!1,clearTimeout(U)),G?d.size>1&&(Q+=J.clientY-c1.clientY,Math.abs(Q)>18&&(z1("scroll",0,Math.sign(Q)*120),Q=0)):z1("move",(J.clientX-c1.clientX)*2,(J.clientY-c1.clientY)*2))},h.onpointerup=h.onpointercancel=h.onlostpointercapture=J=>{d.delete(J.pointerId)&&(clearTimeout(U),d.size||(w?(z1("drop"),w=!1,h.classList.remove("dragging")):h1&&J.type==="pointerup"&&z1("click")))}}var h0=new Set;function e0(h,d){h0.has(h)!==d&&(d?h0.add(h):h0.delete(h),g1({kind:"game",key:h,down:d}))}function d0(){h0.clear(),g1({kind:"release"})}function Z2(){document.querySelectorAll("[data-hold]").forEach(w=>{w.onpointerdown=U=>{w.setPointerCapture(U.pointerId),e0(w.dataset.hold,!0),w.classList.add("pressed")},w.onpointerup=w.onlostpointercapture=w.onpointercancel=()=>{e0(w.dataset.hold,!1),w.classList.remove("pressed")}});let h=e1("#stick"),d=e1("#knob"),y=null;h.onpointerdown=w=>{y===null&&(y=w.pointerId,h.setPointerCapture(y),h.onpointermove(w))},h.onpointermove=w=>{if(w.pointerId!==y)return;let U=h.getBoundingClientRect(),G=w.clientX-U.left-U.width/2,Q=w.clientY-U.top-U.height/2,h1=Math.max(1,Math.hypot(G,Q)/(U.width*.27));d.style.transform="translate("+G/h1+"px,"+Q/h1+"px)";for(let[J,c1]of Object.entries({up:-Q,down:Q,left:-G,right:G}))e0(J,c1/h1>U.width*.1)},h.onpointerup=h.onlostpointercapture=h.onpointercancel=w=>{if(y===w.pointerId){y=null,d.style.transform="";for(let U of["up","down","left","right"])e0(U,!1)}}}document.addEventListener("visibilitychange",()=>{document.hidden&&d0()});window.onpagehide=()=>{d0(),Y1.close()};window.onblur=d0;document.oncontextmenu=h=>{h.target.matches("textarea")||h.preventDefault()};document.onclick=h=>{let d=h.target.closest("[data-act]");if(!d)return;let[y,w]=d.dataset.act.split(":");if(y==="retry"){p2();return}if(k1)switch(navigator.vibrate?.(9),y){case"close":N1();break;case"profiles":a0("Choose profile",l1.decks.map((U,G)=>W("choose:"+G,U.icon,U.name,G===L1?"wide primary":"wide")).join(""));break;case"choose":L1=+w,N1(),n0();break;case"tile":g1({kind:"tile",deck:L1,index:+w});break;case"mode":b1=w,n0();break;case"slides":case"stats":case"obs":b1=y,n0();break;case"tap":P2(w);break;case"keyboard":a0("Type on PC",'<textarea id="typing" maxlength="500" placeholder="Type here, then tap Send" rows="4"></textarea><p>Focus a text field on Windows. Do not send passwords.</p><div class="row">'+W("tap:Backspace","","\u232B","grow")+W("tap:Enter","","Enter","grow")+W("text","send","Send","primary grow")+'</div><div class="quick extra">'+["Esc","Tab","Home","End","Delete","Ctrl+A","Ctrl+Z","Ctrl+C","Ctrl+V","Space","Left","Right","Up","Down","PageUp","PageDown",...Array.from({length:12},(U,G)=>"F"+(G+1))].map(U=>W("tap:"+U,"",U)).join("")+"</div>"),e1("#typing").focus();break;case"text":g1({kind:"text",key:e1("#typing").value}),e1("#typing").value="";break;case"right":case"left":z1(y==="left"?"click":"right");break;case"scene":case"mute":g1({kind:"obs",key:y,index:+w});break;case"ask":s2=w,a0(d.innerText+"?","<p>Confirm this action in OBS Studio.</p>"+W("confirm","check","Confirm","primary wide"));break;case"confirm":N1(),g1({kind:"obs",key:s2});break;case"bye":Y1.close();break;case"full":document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>f0("Fullscreen unavailable")):f0("Use Add to Home Screen for fullscreen");break}};p2()});X2();})();
