(()=>{var p1=Object.create;var I=Object.defineProperty;var l1=Object.getOwnPropertyDescriptor;var v1=Object.getOwnPropertyNames;var u1=Object.getPrototypeOf,m1=Object.prototype.hasOwnProperty;var O=(e,a,t)=>()=>{if(t)throw t[0];try{return e&&(a=e(e=0)),a}catch(r){throw t=[r],r}};var T=(e,a)=>()=>{try{return a||e((a={exports:{}}).exports,a),a.exports}catch(t){throw a=0,t}};var M1=(e,a,t,r)=>{if(a&&typeof a=="object"||typeof a=="function")for(let n of v1(a))!m1.call(e,n)&&n!==t&&I(e,n,{get:()=>a[n],enumerable:!(r=l1(a,n))||r.enumerable});return e};var U=(e,a,t)=>(t=e!=null?p1(u1(e)):{},M1(a||!e||!e.__esModule?I(t,"default",{value:e,enumerable:!0}):t,e));var Y=T(()=>{var Q=location.hash.slice(1)||sessionStorage.getItem("desk");sessionStorage.setItem("desk",Q);history.replaceState(null,"","/");var A=new WebSocket("ws://"+location.host+"/studio"),W=new Map,Z,G,w1=0,g1=new Promise(e=>G=e);A.onopen=()=>A.send(JSON.stringify({key:Q}));A.onmessage=e=>{let a=JSON.parse(e.data);if(a.status)G(a.status),Z?.(a.status);else{let t=W.get(a.id);W.delete(a.id),t&&(a.error?t.reject(Error(a.error)):t.resolve())}};A.onclose=()=>{window.dispatchEvent(new Event("studioClosed")),document.querySelector("dialog")?.close(),document.querySelector("#root").innerHTML='<div style="padding:40px"><h1>Session closed</h1><p>Open PhoneDeck.exe again to reconnect.</p></div>'};window.deckHost={watch:e=>Z=e,state:()=>g1,action:(e,a)=>new Promise((t,r)=>{let n=++w1;W.set(n,{resolve:t,reject:r}),A.send(JSON.stringify({id:n,type:e,data:a}))})}});var P,J=O(()=>{P={"layout-grid":`<rect width="7" height="7" x="3" y="3" rx="1" />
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
  <path d="M7 2v2" />`}});function g(e,a,t=!1){let r=o("dialog");document.body.append(o("#toast")),r.innerHTML='<div class="row modalhead"><h2>'+h(e)+'</h2><div class="grow"></div>'+(t?"":d("close","x","","ghost","Close"))+"</div>"+a,r.oncancel=n=>{t&&n.preventDefault()},r.open||r.showModal()}function M(e){let a=o("#toast");(o("dialog").open?o("dialog"):document.body).append(a),a.hidden=!1,a.textContent=e,clearTimeout(K),K=setTimeout(()=>a.hidden=!0,2600)}function _(e,a=!1){let t=e.at(-1);return t?["cpu","ram","gpu"].map((r,n)=>'<div class="meter '+["lime","violet","aqua"][n]+'"><div><span class="row">'+c(["cpu","memory-stick","gpu"][n],16)+r.toUpperCase()+"</span><strong>"+(t[r]==null?"N/A":t[r]+"%")+"</strong></div>"+f1(r,e,a)+"</div>").join(""):""}var o,h,c,X,d,z,$,q,K,f1,j=O(()=>{J();o=e=>document.querySelector(e),h=e=>String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;"),c=(e,a=18)=>'<svg width="'+a+'" height="'+a+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(P[e]||P.zap)+"</svg>",X='<div class="brand"><svg width="32" height="32" viewBox="0 0 36 36" fill="currentColor"><g transform="translate(6 3) skewX(-10)"><rect width="14" height="14" rx="4"/><rect x="17" width="14" height="14" rx="4"/><rect y="17" width="14" height="14" rx="4"/><path d="M17 17H31V23Q31 31 23 31H17Z" opacity=".58"/></g></svg>PhoneDeck</div>',d=(e,a,t="",r="",n=t)=>'<button data-act="'+e+'" class="'+r+'" title="'+h(n||e)+'">'+(a?c(a):"")+(t?"<span>"+h(t)+"</span>":"")+"</button>",z=(e,a)=>'<span class="badge '+(e?"active":"")+'"><b></b>'+h(a)+"</span>",$=(e,a,t=!1)=>'<button class="tile '+e.color+'" data-act="tile:'+a+'" '+(t?'draggable="true"':"")+'><span class="tilehead">'+c(e.icon,25)+(t?"<small>"+String(a+1).padStart(2,"0")+"</small>":"")+"</span><strong>"+h(e.name)+"</strong><em>"+h(e.chord.split("+").join(" + "))+"</em></button>",q=()=>{let e=o("#toast");e&&document.body.append(e),o("dialog").close()};f1=(e,a,t)=>{let r=a.map(f=>f[e]??0),n=t?500:106,s=t?105:32;r.length===1&&r.unshift(r[0]);let b=r.map((f,k)=>(n*k/(r.length-1)).toFixed(1)+","+(s-2-f*(s-5)/100).toFixed(1)).join(" ");return'<svg class="chart" viewBox="0 0 '+n+" "+s+'" preserveAspectRatio="none"><defs><linearGradient id="grad'+e+'" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".25"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><polygon points="0,'+s+" "+b+" "+n+","+s+'" fill="url(#grad'+e+')"/><polyline fill="none" stroke="currentColor" vector-effect="non-scaling-stroke" stroke-width="2" points="'+b+'"/></svg>'}});function e1(e,a="off"){let t=a!=="off",r=e?a==="error"?"Capture unavailable. Try restoring the window, or turn off auto-preview and use manual sharing.":a==="live"?"\u25CF Live on your phone":"Waiting for one visible VLC video window\u2026":"Open Media on the paired phone to start.",n='<section class="card narrow vlcPanel"><div class="row">'+c("film",26)+"<h2>VLC auto-preview</h2></div><p>Automatically show the VLC video area on the approved phone when Media is open. Paused frames, subtitles and overlays in that area may be visible.</p>"+(t?'<p class="liveNote">'+r+"</p>"+d("disableVlc","video-off","Turn off auto-preview","wide"):d("enableVlc","video","Enable VLC auto-preview","wide primary"))+"<p>Saved on this PC for future pairings. Supports VLC 3 installed in Program Files on Windows 10 (1903+) or 11. Minimized windows and multiple video outputs are skipped.</p></section>";return t?n:n+x1(e)}function x1(e){return'<section class="card narrow"><div class="row">'+c("video",26)+"<h2>Video preview</h2></div><p>Share a player window or browser tab with the paired phone. Everything visible in that window will appear on the phone. Audio stays on the PC.</p>"+(l?'<p class="liveNote">\u25CF Sharing with your phone</p>'+d("stopPreview","square","Stop sharing","wide"):e?d("startPreview","video","Choose a window or tab","wide primary"):"<p>Open Media on the paired phone to enable preview.</p>")+"<p>Leaving Media on your phone or disconnecting stops sharing. Protected videos may appear black. Some players only provide artwork or basic playback controls.</p></section>"}function w(){if(y=null,!l)return;let{stream:e,video:a,timer:t,id:r}=l;l=null,clearInterval(t),e.getTracks().forEach(n=>n.stop()),a.srcObject=null,window.deckHost.action("preview",{id:r,image:null}).catch(()=>{})}function a1(e){(l&&l.id!==e||y&&y!==e)&&w()}async function t1(e,a){if(!e||l||y)return;y=e;let t;try{if(t=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:{ideal:6,max:8},width:{ideal:960}},audio:!1,monitorTypeSurfaces:"exclude",surfaceSwitching:"exclude",selfBrowserSurface:"exclude"}),y!==e){t.getTracks().forEach(k=>k.stop());return}let r=t.getVideoTracks()[0];if(!["browser","window"].includes(r.getSettings().displaySurface))throw Error("Choose a window or tab.");let n=document.createElement("video"),s=document.createElement("canvas"),b=s.getContext("2d",{alpha:!1});if(n.muted=!0,n.srcObject=t,l={id:e,video:n,stream:t},r.onended=()=>{l?.stream===t&&(w(),a())},await n.play(),l?.stream!==t)return;let f=!1;l.timer=setInterval(async()=>{if(!(f||n.readyState<2||!n.videoWidth||!n.videoHeight)){f=!0;try{let k=Math.min(1,640/n.videoWidth,400/n.videoHeight);s.width=Math.max(1,Math.round(n.videoWidth*k)),s.height=Math.max(1,Math.round(n.videoHeight*k)),b.drawImage(n,0,0,s.width,s.height);let E=s.toDataURL("image/jpeg",.65);E.length>11e4&&(E=s.toDataURL("image/jpeg",.37)),await window.deckHost.action("preview",{id:e,image:E})}catch{l?.stream===t&&(w(),a())}finally{f=!1}}},180),a()}catch(r){t?.getTracks().forEach(n=>n.stop()),l?.stream===t&&l&&w(),r.name!=="NotAllowedError"&&M("Could not share. Choose a player window or browser tab.")}finally{y===e&&(y=null)}}var l,y,n1=O(()=>{j();window.addEventListener("pagehide",w);window.addEventListener("studioClosed",w)});var r1=T((j1,i1)=>{var b1=["mint","blue","violet","peach","pink","aqua","lime","gray"],D=(e,a,t)=>({name:e,icon:a,items:t.map(([r,n,s,b])=>({name:r,icon:n,chord:s,color:b}))}),k1=[D("Essentials","layout-grid",[["Copy","copy","Ctrl+C","mint"],["Paste","clipboard","Ctrl+V","blue"],["Undo","undo-2","Ctrl+Z","violet"],["Redo","redo-2","Ctrl+Y","pink"],["Screenshot","scan-line","Win+Shift+S","peach"],["Task view","panels-top-left","Win+Tab","aqua"],["Search","search","Win+S","lime"],["Desktop","monitor","Win+D","blue"],["Previous","skip-back","Previous","violet"],["Play / Pause","play","PlayPause","mint"],["Next","skip-forward","Next","peach"],["Mute","volume-x","Mute","pink"]]),D("VS Code","code-xml",[["Commands","terminal","Ctrl+Shift+P","blue"],["Quick open","folder-open","Ctrl+P","mint"],["Terminal","square-terminal","Ctrl+Backtick","violet"],["Save","save","Ctrl+S","peach"],["Format","align-left","Shift+Alt+F","pink"],["Comment","message-square","Ctrl+Slash","aqua"],["Find","search","Ctrl+F","lime"],["Replace","replace","Ctrl+H","blue"],["Sidebar","panel-left","Ctrl+B","mint"],["Explorer","files","Ctrl+Shift+E","peach"],["Problems","triangle-alert","Ctrl+Shift+M","violet"],["Debug","bug","F5","pink"]]),D("Presentation","presentation",[["Start","play","F5","mint"],["From here","projector","Shift+F5","blue"],["Previous","arrow-left","PageUp","peach"],["Next","arrow-right","PageDown","lime"],["Black screen","moon","B","violet"],["White screen","sun","W","aqua"],["First slide","skip-back","Home","pink"],["Last slide","skip-forward","End","blue"],["Pen","pencil","Ctrl+P","mint"],["Pointer","mouse-pointer-2","Ctrl+A","peach"],["Erase","eraser","E","violet"],["End show","square","Esc","pink"]]),D("Media","music-2",[["Previous","skip-back","Previous","blue"],["Play / Pause","play","PlayPause","mint"],["Next","skip-forward","Next","violet"],["Stop","square","Stop","pink"],["Volume down","volume-1","VolumeDown","peach"],["Mute","volume-x","Mute","pink"],["Volume up","volume-2","VolumeUp","lime"],["Fullscreen","maximize","F","aqua"]])],S1={up:"W",down:"S",left:"A",right:"D",A:"Space",B:"Shift",X:"E",Y:"R",L:"Q",R:"Ctrl",Start:"Enter",Menu:"Esc"};i1.exports={defaults:k1,game:S1,colors:b1}});var P1=T(()=>{var N1=U(Y());n1();j();var H=U(r1()),B=window.deckHost,i,v="editor",u=0,d1="",L=-1,S="",p,F,m=(e,a)=>B.action(e,a).then(()=>!0).catch(t=>(M(t.message.split("Error: ").at(-1)),!1)),R=(e,a,t)=>'<option value="'+h(e)+'" '+(t?"selected":"")+">"+h(a)+"</option>",x=(e,a)=>"<h2>"+h(e)+"</h2><p>"+h(a)+"</p>",V1=()=>'<label>Network adapter<select id="net">'+i.nets.map(e=>R(e.ip,e.name+" \xB7 "+e.ip,e.ip===i.ip)).join("")+'</select></label><label>Port<input type="number" id="port" min="1024" max="65535" value="'+i.port+'"></label>',N=(e,a,t,r)=>d(e,a,t,r?"nav selected":"nav");function h1(){return'<section class="pair card"><div class="row"><h2>'+(i.device?"Connected device":"Pair your phone")+'</h2><div class="grow"></div>'+c(i.device?"shield-check":"qr-code",19)+"</div>"+(i.device?'<div class="device-art">'+c("smartphone",72)+z(!0,"Connected")+"</div><h3>"+h(i.device)+"</h3><p>Keep this window running. Use Ctrl + Alt + Shift + F12 to disconnect.</p>"+d("disconnect","unplug","Disconnect","wide danger"):i.online?'<p>Scan with your phone camera on the same Wi-Fi network.</p><div class="ticket"><button data-act="zoom" title="Enlarge QR code" class="qr"><img src="'+i.qrData+'" alt="Phone pairing QR code"></button></div><div class="addr">'+c("wifi",16)+"<span>"+h(i.url.replace("http://",""))+"</span>"+d("copy","copy","","ghost","Copy link")+'</div><div class="secure">'+c("shield-check",17)+"<span>Match the code on both screens to approve access.</span></div>"+d("devices","settings-2","Connection settings","wide"):'<div class="device-art">'+c("wifi-off",60)+"</div><p>"+h(i.failure||"Local connections are paused.")+"</p>"+d("start","power","Start pairing","primary wide")+d("settings","settings-2","Network settings","wide"))+"</section>"}function C1(){let e=i.decks[u];return'<div class="studio"><div class="board"><div class="row deck-title"><div class="deck-logo">'+c(e.icon,20)+"</div><h2>"+h(e.name)+"</h2>"+d("rename","pencil","","ghost","Edit profile")+'<div class="grow"></div>'+d("add","plus","Add key","primary")+'</div><div class="grid">'+e.items.map((a,t)=>$(a,t,!0)).join("")+(e.items.length?"":d("add","plus","Your first key","empty"))+'</div><div class="hint">'+c("mouse-pointer-click",15)+"Click a key to edit <b>\xB7</b>"+c("grip-horizontal",16)+" Drag to reorder</div></div>"+h1()+'</div><section class="summary"><div class="row"><h3>System activity</h3><div class="grow"></div>'+d("stats","arrow-up-right","View details","ghost small")+'</div><div class="meters" id="meters"></div></section>'}function H1(){return v==="editor"?C1():v==="stats"?'<section class="card">'+x("Live performance",i.metrics.model+" \xB7 "+i.metrics.total+" GB memory")+'<div class="meters large" id="meters"></div><p>Last 60 seconds \xB7 GPU uses Windows engine counters or NVIDIA utilization. N/A means no counter is available.</p></section>':v==="devices"?'<div class="two">'+h1()+'<section class="card">'+x("Local connection","Only use PhoneDeck on a trusted private network. No account or mobile install is needed.")+V1()+d("apply","check","Apply & restart","primary wide")+(i.online?d("stop","power","Stop server","wide"):"")+"<p>Alternatively, open the displayed address on your phone using HTTP. Confirm the matching code on this PC. The web page loads over HTTP, so avoid shared or public Wi-Fi.</p></section></div>":v==="media"?e1(i.mediaId,i.vlc):v==="obs"?'<section class="card narrow">'+x("OBS Studio","Open Tools \u2192 WebSocket Server Settings in OBS Studio. Enable the server and enter the port and password below.")+z(i.obs.online,i.obs.online?"Connected":"Not connected")+(i.obs.online?"<p>Use More \u2192 OBS Studio on your phone to control scenes, audio, recording and streaming.</p>"+d("obsOff","unplug","Disconnect","wide"):'<label>Local WebSocket port<input id="obsPort" type="number" value="4455"></label><label>Password<input id="obsPass" type="password" placeholder="OBS WebSocket password"></label>'+d("obsOn","plug","Connect OBS","primary wide")+"<p>Connects only to this PC. Your password is not saved.</p>")+"</section>":'<div class="two settings"><section class="card">'+x("Touchpad","Adjust pointer speed for the connected phone.")+"<label>Speed <output>"+i.speed+'\xD7</output><input id="speed" type="range" min="0.4" max="3" step="0.1" value="'+i.speed+'"></label><hr>'+x("Network & privacy","Approve only your own phone. Press Ctrl + Alt + Shift + F12 to cut off remote input.")+d("devices","wifi","Network settings","wide")+"<hr>"+x("Factory profiles","Replace all profiles with the four built-in decks.")+d("defaults","rotate-ccw","Restore default decks","wide")+'</section><section class="card">'+x("Gamepad mapping","Choose keys for games with keyboard controls.")+'<div class="mapkeys">'+Object.keys(H.game).map(e=>"<label>"+e+'<select data-key="'+e+'">'+i.keys.map(a=>R(a,a,i.game[e]===a)).join("")+"</select></label>").join("")+"</div></section></div>"}function C(){u=Math.max(0,Math.min(u,i.decks.length-1));let e=[["editor","layout-grid","Deck editor"],["devices","smartphone","Devices"],["stats","activity","Performance"],["obs","radio","OBS Studio"],["media","video","Media"],["settings","settings-2","Settings"]];o("#root").innerHTML='<div class="titlebar">'+X+'<span class="slash"></span><span>Windows</span></div><div class="shell"><aside><div class="sectionname">Workspace</div>'+e.slice(0,5).map(([a,t,r])=>N(a,t,r,v===a)).join("")+'<hr><div class="row sectionname">Profiles<div class="grow"></div>'+d("new","plus","","ghost","New profile")+'</div><div class="profiles">'+i.decks.map((a,t)=>N("profile:"+t,a.icon,a.name,u===t&&v==="editor")).join("")+'</div><div class="grow"></div>'+N("settings","settings-2","Settings",v==="settings")+'<div class="pc row">'+c("monitor",22)+"<div><strong>"+h(i.pc)+'</strong><small>Windows host</small></div></div></aside><main><header class="row"><h1>'+e.find(a=>a[0]===v)[2]+'</h1><div class="grow"></div>'+z(!!i.device,i.device?"Phone connected":i.online?"Waiting for phone":"Offline")+(i.vlc==="live"?d("disableVlc","video-off","VLC live \xB7 Stop","liveNote"):"")+d("help","circle-help","","ghost","Help")+"</header>"+H1()+"</main></div>"}function c1(e){a1(e.vlc==="off"?e.mediaId:null),i=e;let a=JSON.stringify([v==="media"?i.mediaId:null,i.vlc,i.device,i.online,i.failure,i.url,i.decks,i.game,i.obs.online,i.qrData?.slice(-60)]);d1!==a&&(d1=a,C()),o("#meters")&&(o("#meters").innerHTML=_(i.history,v==="stats")),i.request&&i.request.code!==S?(S=i.request.code,g("Pair this phone?","<p>"+(i.vlc!=="off"?"VLC auto-preview is enabled for this phone. ":"")+h(i.request.label)+' wants to control this PC, including typing and shortcuts. Only approve if your phone displays the same code.</p><div class="code">'+S+'</div><div class="row">'+d("decline","x","Decline","grow")+d("approve","check","Approve","primary grow")+"</div>",!0)):!i.request&&S&&(S="",q())}function s1(e){return'<div class="iconpick">'+Object.keys(P).map(a=>d("icon:"+a,a,"",e===a?"chosen":"",a)).join("")+"</div>"}function o1(e){F=e;let a=i.decks[u];if(e===void 0&&a.items.length>=24)return M("This deck has 24 keys.");p={...a.items[e]||{icon:"zap",color:"lime",name:"",chord:"Ctrl+K"}};let t=p.chord.split("+"),r=t.pop();g(e===void 0?"Add key":"Edit key",'<label>Button label<input id="label" maxlength="22" value="'+h(p.name)+'" placeholder="New shortcut"></label><label>Shortcut</label><div class="row mods">'+["Ctrl","Alt","Shift","Win"].map(n=>d("mod:"+n,"",n,t.includes(n)?"chosen":"")).join("")+'<select id="key">'+i.keys.map(n=>R(n,n,n===r)).join("")+'</select></div><label>Color</label><div class="row">'+H.colors.map(n=>'<button class="color '+n+" "+(n===p.color?"chosen":"")+'" data-act="color:'+n+'" aria-label="'+n+'"></button>').join("")+"</div><label>Icon</label>"+s1(p.icon)+'<div class="row actions">'+(e===void 0?"":d("delete","trash-2","","danger","Delete key"))+'<div class="grow"></div>'+d("close","","Cancel")+d("save","check","Save key","primary")+"</div>"),o("#label").focus()}async function V(e){let a=structuredClone(i.decks);e(a),await m("decks",a)&&(q(),i.decks=a,C())}async function A1(e,a,t){let r=i.decks[u];switch(e){case"close":return q();case"enableVlc":w(),await m("autoVlc",!0);break;case"disableVlc":await m("autoVlc",!1);break;case"startPreview":t1(i.mediaId,C);break;case"stopPreview":w(),C();break;case"editor":case"devices":case"settings":case"stats":case"media":case"obs":v=e,C();break;case"help":g("Using PhoneDeck","<p>Scan the QR code on a trusted network and approve the code here. Keep this app running, then focus the target Windows app.</p><p>Click keys here to customize them. Tap keys on the phone to send them. Presentation controls require the slideshow window to have focus. For OBS, first connect under OBS Studio.</p><p>If pairing fails, check the selected adapter, Wi-Fi isolation and Windows private firewall access. Closing the window stops the server.</p>");break;case"zoom":g("Scan to pair",'<img style="width:100%;border-radius:16px" src="'+i.qrData+'" alt="Pairing QR code"><p>'+h(i.url)+"</p>");break;case"copy":await navigator.clipboard.writeText(i.url),M("Address copied");break;case"profile":u=+a,v="editor",C();break;case"add":o1();break;case"tile":o1(+a);break;case"color":case"icon":p[e]=a,t.parentElement.querySelector(".chosen")?.classList.remove("chosen"),t.classList.add("chosen");break;case"mod":t.classList.toggle("chosen");break;case"save":return p.name=o("#label").value,p.chord=[...document.querySelectorAll(".mods .chosen")].map(n=>n.innerText).concat(o("#key").value).join("+"),V(n=>{n[u].items[F??r.items.length]=p});case"delete":return V(n=>n[u].items.splice(F,1));case"new":case"rename":{if(e==="new"&&i.decks.length>=16)return M("Maximum 16 profiles.");p={icon:e==="new"?"star":r.icon},g(e==="new"?"New profile":"Edit profile",'<label>Profile name<input id="label" maxlength="24" value="'+(e==="new"?"":h(r.name))+'"></label><label>Icon</label>'+s1(p.icon)+'<div class="row actions">'+(e==="rename"&&i.decks.length>1?d("remove","trash-2","Delete","danger"):"")+'<div class="grow"></div>'+d("profileSave:"+e,"check","Save profile","primary")+"</div>"),o("#label").focus();break}case"remove":g("Delete profile?","<p>Remove "+h(r.name)+" and all its keys?</p>"+d("confirmRemove","trash-2","Delete profile","danger wide"));break;case"confirmRemove":return V(n=>n.splice(u,1));case"profileSave":return p.name=o("#label").value,p.name.trim()?(v="editor",V(n=>{a==="new"?(u=n.length,n.push({...p,items:[]})):Object.assign(n[u],p)})):M("Enter a profile name");case"defaults":g("Reset all profiles?","<p>Your custom decks and edited shortcuts will be replaced.</p>"+d("reset","rotate-ccw","Reset profiles","danger wide"));break;case"reset":return V(n=>n.splice(0,n.length,...H.defaults));case"start":return m("start",{ip:i.ip,port:i.port});case"apply":return m("start",{ip:o("#net").value,port:+o("#port").value});case"obsOn":return m("obsConnect",{port:+o("#obsPort").value,password:o("#obsPass").value});case"obsOff":return m("obsDisconnect");case"approve":case"decline":return m(e,S);case"disconnect":case"stop":return m(e)}}document.onclick=e=>{let a=e.target.closest("[data-act]");if(a){let[t,r]=a.dataset.act.split(":");A1(t,r,a).catch(n=>M(n.message))}};document.oninput=e=>{e.target.id==="speed"&&(o("output").value=e.target.value+"\xD7")};document.onchange=e=>{e.target.id==="speed"&&m("speed",+e.target.value),e.target.dataset.key&&m("game",{name:e.target.dataset.key,key:e.target.value})};document.ondragstart=e=>{let a=e.target.closest(".tile");a&&(L=+a.dataset.act.split(":")[1],e.dataTransfer.setData("text/plain",String(L)))};document.ondragover=e=>{e.target.closest(".tile")&&e.preventDefault()};document.ondrop=e=>{e.preventDefault();let a=e.target.closest(".tile");if(!a||L<0)return;let t=+a.dataset.act.split(":")[1];V(r=>{let n=r[u].items;n.splice(t,0,n.splice(L,1)[0])})};document.ondragend=()=>L=-1;B.watch(c1);B.state().then(c1)});P1();})();
