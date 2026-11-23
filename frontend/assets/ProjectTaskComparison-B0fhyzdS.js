import{j as t,B as J,T as Z,n as Ct,b as Ge,bn as Et,bo as $t,a0 as ls,I as is,a2 as cs,t as R,$ as ds,as as ps}from"./mui-Cieyl3v9.js";import{r as y}from"./vendor-BIUH9fz7.js";import{u as us,M as hs,z as Pt,N as ms,O as gs,Q as fs,T as xs,U as bs,V as Ss,I as Wt,J as At,S as _e,D as ys,g as Ts}from"./index-BrKeP0m5.js";import{u as je,w as Ft}from"./xlsx-DMLx_f5p.js";const _s=`
    :root {
      --primary-color: #1976d2;
      --bg-color: #f5f5f5;
      --card-bg: #ffffff;
      --text-main: rgba(0, 0, 0, 0.87);
      --border-color: #e0e0e0;
      --header-bg: #f5f5f5;
      --assigned-bg: #e3f2fd;
      --executed-bg: #e8f5e9;
      --completed-color: #d4edda;
      --inprocess-color: #cce5ff;
      --pending-color: #fff3cd;
    }

    .container {
      width: 100%;
      max-width: 100%;
      margin: 0;
    }

    .header-panel {
      padding: 8px 0 16px 0;
      margin-bottom: 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px;
    }

    .header-title {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 1.25rem;
      font-weight: 600;
    }

    .header-title svg {
      fill: var(--primary-color);
      width: 24px;
      height: 24px;
    }

    .header-actions {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
    }

    .reset-btn {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 6px 16px;
      background-color: transparent;
      color: #333;
      border: 1.5px solid #ccc;
      border-radius: 4px;
      font-size: 0.85rem;
      font-weight: 500;
      cursor: pointer;
      outline: none;
      height: 36px;
      transition: all 0.2s;
    }

    .reset-btn:hover {
      background-color: #f5f5f5;
      border-color: #bbb;
    }

    .reset-btn svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }

    .summary-stats {
      display: flex;
      gap: 16px;
      margin-bottom: 16px;
    }

    .stat-box {
      flex: 1;
      background: var(--card-bg);
      border-radius: 12px;
      padding: 24px;
      box-shadow: 0px 2px 1px -1px rgba(0,0,0,0.2), 0px 1px 1px 0px rgba(0,0,0,0.14), 0px 1px 3px 0px rgba(0,0,0,0.12);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
    }

    .stat-title {
      font-size: 1rem;
      color: rgba(0, 0, 0, 0.6);
      font-weight: 500;
      margin-bottom: 8px;
    }

    .stat-value {
      font-size: 2.5rem;
      font-weight: bold;
    }

    .stat-box.blue .stat-value { color: #1976d2; }
    .stat-box.green .stat-value { color: #4caf50; }
    .stat-box.orange .stat-value { color: #ff9800; }
    .stat-box.purple .stat-value { color: #9c27b0; }
    .stat-box.teal .stat-value { color: #009688; }

    .table-container {
      background: var(--card-bg);
      border-radius: 4px;
      box-shadow: 0px 2px 1px -1px rgba(0,0,0,0.2), 0px 1px 1px 0px rgba(0,0,0,0.14), 0px 1px 3px 0px rgba(0,0,0,0.12);
      overflow-x: auto;
      max-height: 700px;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
      font-size: 0.875rem;
    }

    th, td {
      padding: 6px 16px;
      border-bottom: 1px solid rgba(224, 224, 224, 1);
    }

    th {
      font-weight: bold;
      position: sticky;
      top: 0;
      z-index: 2;
    }
    
    tr:nth-child(2) th {
      top: 36px;
      z-index: 1;
    }

    tbody tr:hover {
      background-color: rgba(0, 0, 0, 0.04);
      cursor: pointer;
    }

    /* Task Name column - full width, no truncation */
    .task-name-cell {
      white-space: normal !important;
      word-break: break-word;
      min-width: 150px;
      max-width: 300px;
    }

    .bg-default { background-color: var(--header-bg); }
    .bg-assigned { background-color: var(--assigned-bg); border-left: 2px solid #ccc; }
    .bg-executed { background-color: var(--executed-bg); border-left: 2px solid #ccc; }
    
    .border-left { border-left: 2px solid #ccc; }
    .text-center { text-align: center; }

    .chip {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      height: 24px;
      padding: 0 8px;
      border-radius: 16px;
      font-size: 0.7rem;
      font-weight: bold;
      white-space: nowrap;
    }

    .chip-new { background-color: #ffc107; color: #000; }
    .chip-progress { background-color: #1976d2; color: #fff; }
    .chip-completed { background-color: #4caf50; color: #fff; }
    .chip-pending { background-color: #ff9800; color: #fff; }

    .text-truncate {
      max-width: 200px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .work-details {
      max-width: 300px;
      white-space: pre-wrap;
    }

    .modal {
      display: none; 
      position: fixed; 
      z-index: 1000; 
      left: 0;
      top: 0;
      width: 100%; 
      height: 100%; 
      overflow: auto; 
      background-color: rgba(0,0,0,0.5); 
    }
    
    .modal.open {
      display: block;
    }

    .modal-content {
      background-color: var(--card-bg);
      margin: 5% auto; 
      padding: 24px;
      border-radius: 8px;
      width: 95%; 
      max-width: 1200px;
      box-shadow: 0px 4px 20px rgba(0,0,0,0.2);
      position: relative;
    }

    .close-btn {
      color: #999;
      float: right;
      font-size: 28px;
      font-weight: bold;
      cursor: pointer;
      line-height: 1;
    }

    .close-btn:hover,
    .close-btn:focus {
      color: #333;
      text-decoration: none;
    }

    .modal-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 16px;
    }

    .modal-table th, .modal-table td {
      border: 1px solid var(--border-color);
      padding: 10px 16px;
      text-align: left;
    }

    .modal-table th {
      background-color: var(--header-bg);
      font-weight: 600;
    }

    .dynamic-group-row {
      background-color: #f0f8ff !important;
      font-weight: 500;
    }

    .calendar-container {
      background-color: var(--card-bg);
      border-radius: 8px;
      box-shadow: 0px 4px 20px rgba(0,0,0,0.05);
      padding: 16px;
      margin-bottom: 24px;
      overflow-x: auto;
    }

    .calendar-header {
      display: grid;
      grid-template-columns: repeat(7, minmax(0, 1fr));
      min-width: 900px;
      text-align: center;
      font-weight: 600;
      color: #757575;
      margin-bottom: 8px;
      border-bottom: 1px solid var(--border-color);
      padding-bottom: 8px;
    }

    .calendar-grid {
      display: grid;
      grid-template-columns: repeat(7, minmax(0, 1fr));
      min-width: 900px;
      gap: 8px;
      min-height: 400px;
    }

    .calendar-cell {
      border: 1px solid var(--border-color);
      border-radius: 4px;
      min-height: 100px;
      min-width: 0;
      padding: 8px;
      display: flex;
      flex-direction: column;
      gap: 4px;
      background-color: #fafafa;
    }

    .calendar-cell.empty {
      background-color: #f5f5f5;
    }

    .calendar-cell .date-label {
      font-weight: bold;
      text-align: right;
      font-size: 0.85rem;
      color: var(--text-main);
      margin-bottom: 4px;
      white-space: nowrap;
    }

    .calendar-task {
      font-size: 0.75rem;
      padding: 4px;
      border-radius: 4px;
      color: white;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      cursor: pointer;
      background-color: var(--primary-color);
    }
    
    .calendar-task.completed { background-color: var(--completed-color); color: #1e4620; }
    .calendar-task.in-progress { background-color: var(--inprocess-color); color: #004085; }
    .calendar-task.pending { background-color: var(--pending-color); color: #856404; }

    .calendar-list-view {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .calendar-list-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px;
      border: 1px solid var(--border-color);
      border-radius: 4px;
      background-color: #fafafa;
    }
`,v=c=>{if(!c)return"";if(typeof c=="string"){const u=c.trim();if(u.length>=10&&/^\d{4}-\d{2}-\d{2}/.test(u))return u.slice(0,10);if(/^\d{2}-\d{2}-\d{4}/.test(u)){const g=u.slice(0,10).split("-");return`${g[2]}-${g[1]}-${g[0]}`}if(/^\d{2}\/\d{2}\/\d{4}/.test(u)){const g=u.slice(0,10).split("/");return`${g[2]}-${g[1]}-${g[0]}`}}try{const u=typeof c=="string"?new Date(c):c;if(isNaN(u.getTime()))return"";const g=u.getFullYear(),b=String(u.getMonth()+1).padStart(2,"0"),k=String(u.getDate()).padStart(2,"0");return`${g}-${b}-${k}`}catch{return""}},xe=c=>{if(!c)return"";const u=v(c);if(!u)return c;const g=u.split("-");return g.length===3?`${g[2]}-${g[1]}-${g[0]}`:c},Pe=c=>{if(!c)return new Date;const g=v(c).split("-");return g.length===3?new Date(parseInt(g[0],10),parseInt(g[1],10)-1,parseInt(g[2],10)):new Date(c)},Xe=(c,u)=>{const g=new Map;for(const b of c){let k="";if(u==="assigned"){const I=b.Task_Assign_dt||b.Schedule_Sch_Date||b.Sch_Date||b.Schedule_Sch_Start_Date?v(b.Task_Assign_dt||b.Schedule_Sch_Date||b.Sch_Date||b.Schedule_Sch_Start_Date):"",F=b.Sch_Id!=null?String(b.Sch_Id).trim():"",O=b.Task_Id!=null?String(b.Task_Id).trim():"",te=b.Emp_Id!=null?String(b.Emp_Id).trim():"",se=b.Sch_Time!=null?String(b.Sch_Time).trim():"";k=F!==""&&F!=="0"&&F!=="null"&&F!=="undefined"?`${F}_${O}_${te}_${I}`:`${O}_${te}_${I}_${se}`}else k=b.Work_Id?.toString()||`${b.Task_Id}_${b.Emp_Id}_${b.Work_Dt||""}`;g.has(k)||g.set(k,b)}return Array.from(g.values())},js=c=>{if(!c||typeof c!="string")return null;try{if(c.includes("1970-01-01")||c.includes("1900-01-01")){const u=new Date(c);return isNaN(u.getTime())?null:{hours:u.getUTCHours(),minutes:u.getUTCMinutes(),seconds:u.getUTCSeconds()}}}catch{}return null},ue=c=>{if(!c)return"--:--";try{const u=js(c);if(u){const b=u.hours>=12?"PM":"AM";return`${u.hours%12||12}:${String(u.minutes).padStart(2,"0")} ${b}`}if(typeof c=="string"&&c.includes(":")){const[b,k]=c.split(":"),I=parseInt(b,10),F=I>=12?"PM":"AM";return`${I%12||12}:${(k??"00").padStart(2,"0")} ${F}`}const g=new Date(c);if(!isNaN(g.getTime()))return g.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",hour12:!0})}catch{}return"--:--"},ct=c=>{if(!c||c==="-"||c==="--:--"||c==="—"||c==="--")return null;try{const u=String(c).trim(),g=u.match(/^(\d{1,2})(?::(\d{2}))?(?::\d{2})?\s*(AM|PM)$/i);if(g){let k=parseInt(g[1],10);const I=g[2]?parseInt(g[2],10):0,F=g[3].toUpperCase();return F==="PM"&&k<12&&(k+=12),F==="AM"&&k===12&&(k=0),{hours:k,minutes:I}}let b=u.match(/T(\d{2}):(\d{2}):(\d{2})/);return b||(b=u.match(/(\d{2}):(\d{2}):(\d{2})/)),b||(b=u.match(/(\d{1,2}):(\d{2})/)),b&&b[1]&&b[2]?{hours:parseInt(b[1],10),minutes:parseInt(b[2],10)}:null}catch{return null}},qe=c=>{const u=ct(c);return u?u.hours*60+u.minutes:9999},dt=(c,u)=>{const g=ct(c),b=ct(u);if(!g||!b)return null;const k=g.hours*60+g.minutes;let I=b.hours*60+b.minutes;return I<k&&(I+=1440),I<=k?null:{start:k,end:I}},Mt=c=>{if(c.length<=1)return c;const u=[...c].sort((k,I)=>k.start-I.start||k.end-I.end),g=[];let b=u[0];for(let k=1;k<u.length;k++){const I=u[k];I.start<=b.end?b={start:b.start,end:Math.max(b.end,I.end)}:(g.push(b),b=I)}return g.push(b),g},We=(c,u)=>c==null||u==null?!1:c==="ALL"||u==="ALL"?!0:Number(c)===Number(u),ks=(c,u)=>{const g=dt(c,u);return g?g.end-g.start:0},it=(c,u)=>{if(!c||!u||c==="-"||u==="-"||c==="--:--"||u==="--:--"||c==="—"||u==="—")return"-";try{const g=ks(c,u);if(g===0)return"-";const b=Math.floor(g/60),k=g%60;return b>0?`${b}h ${k>0?`${k}m`:""}`.trim():`${k}m`}catch{return"-"}},Lt={0:{bg:"#ffc107",label:"New",color:"#000",class:"chip-new"},1:{bg:"#ffc107",label:"New",color:"#000",class:"chip-new"},2:{bg:"#1976d2",label:"In Progress",color:"#fff",class:"chip-progress"},3:{bg:"#4caf50",label:"Completed",color:"#fff",class:"chip-completed"}},zt=c=>{const u=String(c??"").toLowerCase();return u==="3"||u==="completed"?{bg:"#4caf50",label:"Completed",color:"#fff",class:"chip-completed"}:u==="2"||u==="pending"?{bg:"#ff9800",label:"Pending",color:"#fff",class:"chip-pending"}:u==="1"||u==="in progress"||u==="inprocess"?{bg:"#1976d2",label:"In Progress",color:"#fff",class:"chip-progress"}:{bg:"#9e9e9e",label:String(c??""),color:"#fff",class:"chip-pending"}},Rt=c=>{if(!c)return"--";let u=c;const g=c.trim();if(g.startsWith('"')&&g.endsWith('"'))try{const b=JSON.parse(g);typeof b=="string"&&(u=b)}catch{}return u.replace(/\\n/g,`
`)},Ot=[],Ke=new Map,Ue=new Map,ke=c=>Array.isArray(c)?c:c?.data?.items&&Array.isArray(c.data.items)?c.data.items:c?.data?.data&&Array.isArray(c.data.data)?c.data.data:c?.data&&Array.isArray(c.data)?c.data:c?.items&&Array.isArray(c.items)?c.items:[],Vt=(c,u)=>{const g=Ts();if(g.employees.length===0||g.projects.length===0||g.projectSchedules.length===0||g.projectEmpSchedules.length===0||g.workData.length===0)return null;const b=g.employees,k=new Set(b.map(w=>Number(w.Emp_Id))),I=new Map(b.map(w=>[String(w.Emp_Id),w.Emp_Name])),F=new Map(g.projects.map(w=>[String(w.Project_Id),w.Project_Name])),O=[];for(const w of g.projectEmpSchedules){const Y=v(w.Task_Assign_dt||w.Schedule_Sch_Date||w.Sch_Date||w.Schedule_Sch_Start_Date);(!c||Y&&Y>=c)&&(!u||Y&&Y<=u)&&(k.size===0||k.has(Number(w.Emp_Id)))&&O.push({...w,Emp_Name:w.Emp_Name||I.get(String(w.Emp_Id))||`Employee ${w.Emp_Id}`,Project_Name:w.Project_Name||F.get(String(w.Project_Id||""))||`Project ${w.Project_Id||""}`})}const te=Xe(O,"assigned"),se=[];for(const w of g.workData){const Y=v(w.Work_Dt||w.workDate||w.Work_Date);(!c||Y&&Y>=c)&&(!u||Y&&Y<=u)&&(k.size===0||k.has(Number(w.Emp_Id)))&&se.push({...w,Task_Name:w.taskDetails?.Task_Name||w.Task_Name||`Task ${w.Task_Id}`})}const be=Xe(se,"executed");return{assignedTasks:te,executedTasks:be,scheduleData:g.projectSchedules,employees:b,taskTypes:g.taskTypes,projectsList:g.projects}},ws=()=>{const{token:c,user:u,currentCompany:g,isSwitchingCompany:b}=us(),k=g?.companyId??u?.Company_Id??null,I=c?`${c}::${k??"default"}`:"",F=y.useMemo(()=>{const e=v(new Date);return{from:e,to:e,key:`${e}..${e}`}},[]),O=y.useMemo(()=>{if(!I)return null;const e=Ke.get(I),n=e?.byRange.get(F.key);if(e&&n)return{assignedTasks:n.assignedTasks,executedTasks:n.executedTasks,scheduleData:e.scheduleData,employees:e.employees,taskTypes:e.taskTypes,projectsList:e.projectsList,hasFullData:!0};const o=Vt(F.from,F.to);return o?{...o,hasFullData:!0}:null},[]),[te,se]=y.useState(!O?.hasFullData),[,be]=y.useState(!1),[w,Y]=y.useState(()=>O?.assignedTasks??[]),[pt,Qe]=y.useState(()=>O?.executedTasks??[]),[Ae,ut]=y.useState("Day"),[M,ht]=y.useState(""),[Je,Ze]=y.useState(""),[L,et]=y.useState(""),[H,Fe]=y.useState(""),[Me,mt]=y.useState(()=>v(new Date)),[Le,gt]=y.useState(()=>v(new Date)),[De,ft]=y.useState("table"),[ve,ze]=y.useState(()=>O?.employees??[]),[Se,tt]=y.useState(()=>O?.taskTypes??[]),[X,xt]=y.useState(""),[ae,bt]=y.useState(""),[V,St]=y.useState(""),[ne,yt]=y.useState(""),[G,Tt]=y.useState(()=>v(new Date)),[oe,_t]=y.useState(()=>v(new Date)),[E,jt]=y.useState("Day"),[Bt,st]=y.useState(!1),[ie,Yt]=y.useState(""),[re,Ht]=y.useState([]),[Re,at]=y.useState(()=>O?.scheduleData??[]),[Ne,Oe]=y.useState(()=>O?.projectsList??[]),Ie=y.useRef(0),ye=y.useRef(!0),kt=y.useRef(!!O?.hasFullData);y.useEffect(()=>(ye.current=!0,()=>{ye.current=!1}),[]);const nt=y.useMemo(()=>{const e=new Map,n=new Map;for(const o of Ne)if(o?.Project_Id!=null&&!e.has(Number(o.Project_Id))&&e.set(Number(o.Project_Id),o),o?.Project_Name){const r=String(o.Project_Name).trim().toLowerCase();r&&!n.has(r)&&n.set(r,o)}return{byId:e,byName:n}},[Ne]),ot=y.useCallback(e=>{if(!Ne||Ne.length===0)return!0;const n=e?.Project_Id??e?.project_id??e?.Project_ID??e?.Sch_Project_Id??e?.sch_project_id??e?.taskDetails?.Project_Id??e?.projectDetails?.Project_Id;if(n!=null&&n!==0&&n!==""&&n!=="0"){const r=nt.byId.get(Number(n));if(r){const a=r.Project_Status!==void 0?r.Project_Status:r.IsActive;if(a!=null)return Number(a)===1}}const o=e?.Project_Name??e?.project_name??e?.Project_NAME??e?.Sch_Project_Name??e?.sch_project_name??e?.taskDetails?.Project_Name??e?.projectDetails?.Project_Name;if(o){const r=String(o).trim().toLowerCase(),a=nt.byName.get(r);if(a){const l=a.Project_Status!==void 0?a.Project_Status:a.IsActive;if(l!=null)return Number(l)===1}}return e?.Project_Status!==void 0&&e?.Project_Status!==null?Number(e.Project_Status)===1:e?.Project_IsActive!==void 0&&e?.Project_IsActive!==null?Number(e.Project_IsActive)===1:e?.IsActive!==void 0&&e?.IsActive!==null?Number(e.IsActive)===1:!0},[Ne,nt]),[Gt,Ve]=y.useState(!1),Be=y.useCallback((e,n,o)=>{const r=v(n)||v(new Date),a=r?Pe(r):new Date,l=new Date(a.getFullYear(),a.getMonth(),a.getDate());if(e==="Week"){const p=new Date(l);p.setDate(l.getDate()-l.getDay());const i=new Date(p);return i.setDate(p.getDate()+6),{fromDate:v(p),toDate:v(i)}}if(e==="Month"){const p=new Date(l.getFullYear(),l.getMonth(),1),i=new Date(l.getFullYear(),l.getMonth()+1,0);return{fromDate:v(p),toDate:v(i)}}if(e==="Over All")return{fromDate:"",toDate:""};const d=v(n)||v(new Date),m=v(o)||d;return{fromDate:d,toDate:m}},[]),he=y.useCallback(async(e=!1,n,o,r,a=!1)=>{if(!c){se(!1),be(!1);return}const l=++Ie.current;try{hs(k);const d=r??E,m=n??G,p=o??oe,{fromDate:i,toDate:f}=Be(d,m,p),D=`${i}..${f}`,S=Ke.get(I);let s=!1;if(!e&&S){const C=S.byRange.get(D);C&&(ze(S.employees),tt(S.taskTypes),at(S.scheduleData),Oe(S.projectsList),Y(C.assignedTasks),Qe(C.executedTasks),se(!1),s=!0)}else if(!e){const C=Vt(i,f);C&&(ze(C.employees),tt(C.taskTypes),at(C.scheduleData),Oe(C.projectsList),Y(C.assignedTasks),Qe(C.executedTasks),se(!1),s=!0)}!a&&!s&&(e?be(!0):se(!0)),e&&Ue.delete(I),Ue.has(I)||Ue.set(I,Pt({address:"masters/taskType/",method:"GET",bypassCache:e}).catch(()=>[]));const h={},x={};i&&(h.from_Task_Assign_dt=i),f&&(h.to_Task_Assign_dt=f),i&&(x.fromDate=i),f&&(x.toDate=f);const _=ms(k??void 0,void 0,void 0,e).then(C=>{if(ye.current&&Ie.current===l){const $e=ke(C);$e.length>0&&ze($e)}return C}),j=gs(k??void 0,void 0,void 0,e).then(C=>(ye.current&&Ie.current===l&&Array.isArray(C)&&C.length>0&&Oe(C),C)).catch(()=>[]),N=!e&&S&&S.scheduleData.length>0?Promise.resolve(S.scheduleData):fs().catch(()=>Pt({address:"masters/projectSchedule/",method:"GET"})),P=Ue.get(I),[$,B,U,Q,ge,Ee]=await Promise.all([xs(h,k),bs(x,k),N,_,P,j]);if(!ye.current||Ie.current!==l)return;const W=ke($),fe=ke(B),ce=ke(U),le=ke(Q),Ye=ke(ge),de=Array.isArray(Ee)?Ee:[];ze(le),tt(Ye);const Te=new Set(le.map(C=>Number(C.Emp_Id))),rt=Te.size>0?W.filter(C=>Te.has(Number(C.Emp_Id))):W,He=Xe(rt,"assigned"),lt=(Te.size>0?fe.filter(C=>Te.has(Number(C.Emp_Id))):fe).map(C=>{const $e=C.taskDetails?.Task_Name||C.Task_Name||`Task ${C.Task_Id}`;return C.Task_Name===$e?C:{...C,Task_Name:$e}}),wt=Xe(lt,"executed");let pe=Ke.get(I);pe?(pe.employees=le,pe.taskTypes=Ye,pe.scheduleData=ce,pe.projectsList=de):(pe={employees:le,taskTypes:Ye,scheduleData:ce,projectsList:de,byRange:new Map},Ke.set(I,pe)),pe.byRange.set(D,{assignedTasks:He,executedTasks:wt}),Y(He),Qe(wt),at(ce),Oe(de)}catch(d){console.error("Error loading task comparison data:",d)}finally{ye.current&&Ie.current===l&&(se(!1),be(!1))}},[c,k,I,E,G,oe,Be]),qt=y.useCallback(()=>{xt(M),bt(Je),St(L),yt(H),Tt(Me),_t(Le),jt(Ae),he(!1,Me,Le,Ae),Ve(!1)},[M,Je,L,H,Me,Le,Ae,he]),Kt=y.useCallback(()=>{const e=v(new Date);ut("Day"),ht(""),Ze(""),et(""),Fe(""),mt(e),gt(e),ft("table"),xt(""),bt(""),St(""),yt(""),Tt(e),_t(e),jt("Day"),he(!1,e,e,"Day"),Ve(!1)},[he]);y.useEffect(()=>{b||(kt.current?(kt.current=!1,he(!1,void 0,void 0,void 0,!0)):he())},[he,b]);const z=y.useMemo(()=>{const n=E==="Day"||E==="List"&&(!oe||G===oe)?G:void 0,o=n?v(n):void 0,r=new Map;for(const s of Re||Ot){const h=String(s?.schId??s?.Sch_Id??s?.id??"").trim();h&&!r.has(h)&&r.set(h,s)}const a=[];for(const s of w){if(!ot(s))continue;const h=v(s.Task_Assign_dt||s.Schedule_Sch_Date||s.Sch_Date||s.Schedule_Sch_Start_Date),x=n||h,_=s.Sch_Id!=null?String(s.Sch_Id).trim():"",j=_?r.get(_):void 0;Ss(s,j?[j]:Ot,x)||a.push(s)}const l=(()=>{if(!o)return a;const s=new Map;for(const h of a){const x=v(h.Task_Assign_dt||h.Schedule_Sch_Date||h.Sch_Date||h.Schedule_Sch_Start_Date),_=!x||x<=o?o:x,j=h.Sch_Id!=null?String(h.Sch_Id).trim():"",N=h.Task_Id!=null?String(h.Task_Id).trim():"",P=h.Emp_Id!=null?String(h.Emp_Id).trim():"",$=h.Sch_Time!=null?String(h.Sch_Time).trim():"",U=j!==""&&j!=="0"&&j!=="null"&&j!=="undefined"?`${_}_${j}_${N}_${P}`:`${_}_${N}_${P}_${$}`;(!s.get(U)||x===o)&&s.set(U,h)}return Array.from(s.values())})(),d=pt.filter(ot),m=new Map,p=new Map,i=new Map,f=new Map;for(const s of l){m.set(s,[]);const h=v(s.Task_Assign_dt||s.Schedule_Sch_Date||s.Sch_Date||s.Schedule_Sch_Start_Date),x=o&&(!h||h<=o)?o:h;if(!x)continue;const _=String(s.Sch_Id||""),j=String(s.Task_Id||""),N=Number(s.Emp_Id);if(_){const $=`${x}_${N}_${j}_${_}`;p.has($)||p.set($,s);const B=`${x}_${N}_${_}`;f.has(B)||f.set(B,s)}const P=`${x}_${N}_${j}`;i.has(P)||i.set(P,s)}const D=new Set;for(const s of d){const h=v(s.Work_Dt||s.workDate||s.Work_Date);if(!h)continue;const x=String(s.Sch_Id||""),_=String(s.Task_Id||""),j=Number(s.Emp_Id);let N;x&&(N=p.get(`${h}_${j}_${_}_${x}`)),N||(N=i.get(`${h}_${j}_${_}`)),!N&&x&&(N=f.get(`${h}_${j}_${x}`)),N&&(m.get(N).push(s),D.add(s))}const S=[];return l.forEach((s,h)=>{const x=s.Sch_Id!=null&&s.Sch_Id!==""&&s.Sch_Id!=="0"&&s.Sch_Id!=="null"?String(s.Sch_Id).trim():"",_=x?r.get(x)??null:null,j=s.Sch_Time||s.Sch_Est_Start_Time||s.Schedule_Sch_Est_Start_Time||_?.schEstStartTime||_?.Sch_Est_Start_Time||null,N=s.EN_Time||s.Sch_Est_End_Time||s.Schedule_Sch_Est_End_Time||_?.schEstEndTime||_?.Sch_Est_End_Time||null,P=v(s.Task_Assign_dt||s.Schedule_Sch_Date||s.Sch_Date||s.Schedule_Sch_Start_Date),$=o&&(!P||P<=o)?o:P;if(!$)return;const B=String(s.Task_Id||""),U=Number(s.Emp_Id),Q=Lt[Number(s.Invovled_Stat??0)]??Lt[0],ge=m.get(s)||[],Ee=it(j,N);if(ge.length===0){const W=`assign_${$}_${B}_${x}_${U}_${s.Id||h}`;S.push({key:W,dateStr:xe($),dateObj:Pe($),taskId:s.Task_Id,schId:s.Sch_Id,taskName:s.taskDetails?.Task_Name||s.Task_Name||`Task ${s.Task_Id}`,empId:s.Emp_Id,empName:s.Emp_Name||"",projectName:s.Project_Name||"",taskTypeId:s.Task_Type_Id||s.taskDetails?.Task_Type_Id||null,taskTypeName:s.Task_Type||s.taskDetails?.Task_Type||"",projectId:s.Project_Id||s.taskDetails?.Project_Id||null,assignedStartTime:ue(j),assignedEndTime:ue(N),assignedDuration:Ee,assignedStatus:Q.label,assignedStatusClass:Q.class,executedStartTime:"-",executedEndTime:"-",executedDuration:"-",executedStatus:"-",executedStatusClass:"",workDetails:"-",rawStartTime:null,rawEndTime:null,rawWorkDate:$,rawAssignedStartTime:j||null,rawAssignedEndTime:N||null,rawAssignedDate:$})}else ge.sort((W,fe)=>{const ce=W.Start_Time||W.Sch_Est_Start_Time||"",le=fe.Start_Time||fe.Sch_Est_Start_Time||"";return ce.localeCompare(le)}),ge.forEach((W,fe)=>{const ce=zt(W.Work_Status),le=W.Start_Time||W.Sch_Est_Start_Time,de=!W.End_Time&&(W.Work_Status==="In Progress"||String(W.Work_Status)==="2"||!!W.Start_Time)?null:W.End_Time||W.Sch_Est_End_Time||null,Te=ue(le),rt=de?ue(de):"-",He=Rt(W.Work_Done),It=it(le,de),lt=`assign_exec_${$}_${B}_${x}_${U}_${W.Work_Id||fe}`;S.push({key:lt,dateStr:xe($),dateObj:Pe($),taskId:s.Task_Id,schId:s.Sch_Id,taskName:s.taskDetails?.Task_Name||s.Task_Name||`Task ${s.Task_Id}`,empId:s.Emp_Id,empName:s.Emp_Name||"",projectName:s.Project_Name||W.Project_Name||"",taskTypeId:s.Task_Type_Id||s.taskDetails?.Task_Type_Id||W.Task_Type_Id||W.taskDetails?.Task_Type_Id||null,taskTypeName:s.Task_Type||s.taskDetails?.Task_Type||W.Task_Type||W.taskDetails?.Task_Type||"",projectId:s.Project_Id||s.taskDetails?.Project_Id||W.Project_Id||W.taskDetails?.Project_Id||null,assignedStartTime:ue(j),assignedEndTime:ue(N),assignedDuration:Ee,assignedStatus:Q.label,assignedStatusClass:Q.class,executedStartTime:Te,executedEndTime:rt,executedDuration:It,executedStatus:ce.label,executedStatusClass:ce.class,workDetails:He,rawStartTime:le,rawEndTime:de,rawWorkDate:$,rawAssignedStartTime:j||null,rawAssignedEndTime:N||null,rawAssignedDate:$})})}),d.forEach((s,h)=>{if(D.has(s))return;const x=v(s.Work_Dt||s.workDate||s.Work_Date);if(!x)return;const _=zt(s.Work_Status),j=s.Start_Time||s.Sch_Est_Start_Time,P=!s.End_Time&&(s.Work_Status==="In Progress"||String(s.Work_Status)==="2"||!!s.Start_Time)?null:s.End_Time||s.Sch_Est_End_Time||null,$=ue(j),B=P?ue(P):"-",U=Rt(s.Work_Done),Q=it(j,P),ge=`exec_only_${x}_${s.Task_Id}_${s.Sch_Id}_${s.Emp_Id}_${s.Work_Id||h}`;S.push({key:ge,dateStr:xe(x),dateObj:Pe(x),taskId:s.Task_Id,schId:s.Sch_Id,taskName:s.taskDetails?.Task_Name||s.Task_Name||`Task ${s.Task_Id}`,empId:s.Emp_Id,empName:s.Emp_Name||"",projectName:s.Project_Name||s.taskDetails?.Project_Name||"",taskTypeId:s.Task_Type_Id||s.taskDetails?.Task_Type_Id||null,taskTypeName:s.Task_Type||s.taskDetails?.Task_Type||"",projectId:s.Project_Id||s.taskDetails?.Project_Id||null,assignedStartTime:"-",assignedEndTime:"-",assignedDuration:"-",assignedStatus:"-",assignedStatusClass:"",executedStartTime:$,executedEndTime:B,executedDuration:Q,executedStatus:_.label,executedStatusClass:_.class,workDetails:U,rawStartTime:j,rawEndTime:P,rawWorkDate:x,rawAssignedStartTime:null,rawAssignedEndTime:null,rawAssignedDate:null})}),S.sort((s,h)=>{const x=h.dateObj.getTime()-s.dateObj.getTime();if(x!==0)return x;const _=qe(s.executedStartTime!=="-"?s.executedStartTime:s.assignedStartTime),j=qe(h.executedStartTime!=="-"?h.executedStartTime:h.assignedStartTime);if(_!==9999&&j!==9999&&_!==j)return _-j;if(_===9999)return 1;if(j===9999)return-1;const N=qe(s.executedEndTime!=="-"?s.executedEndTime:s.assignedEndTime),P=qe(h.executedEndTime!=="-"?h.executedEndTime:h.assignedEndTime);return N!==9999&&P!==9999&&N!==P?N-P:0})},[w,pt,Re,ot,E,G,oe]),Ut=y.useMemo(()=>{const e=new Set;return z.forEach(n=>{let o=!0;L!==""&&(o=We(n.taskTypeId,L)||String(n.taskTypeName).toLowerCase()===String(L).toLowerCase());let r=!0;H!==""&&(r=String(n.taskId)===H),o&&r&&n.projectName&&e.add(n.projectName)}),Array.from(e)},[z,L,H]),we=y.useMemo(()=>{if(!M)return null;const e=z.find(n=>n.projectName===M);return e?e.projectId:null},[M,z]),Xt=y.useMemo(()=>{const e=new Set;z.forEach(o=>{let r=!0;M!==""&&(r=o.projectName===M);let a=!0;H!==""&&(a=String(o.taskId)===H),r&&a&&(o.taskTypeId&&e.add(String(o.taskTypeId)),o.taskTypeName&&e.add(String(o.taskTypeName).toLowerCase()))});let n=Se.filter(o=>we&&String(o.Project_Id)!==String(we)?!1:e.has(String(o.Task_Type_Id))||e.has(String(o.Task_Type).toLowerCase()));return n.length===0&&(we?n=Se.filter(o=>String(o.Project_Id)===String(we)):n=Se),n.map(o=>({label:o.Task_Type,value:String(o.Task_Type_Id)}))},[z,M,H,Se,we]),Qt=y.useMemo(()=>{const e=new Set;return z.forEach(n=>{let o=!0;M!==""&&(o=n.projectName===M);let r=!0;L!==""&&(r=We(n.taskTypeId,L)||String(n.taskTypeName).toLowerCase()===String(L).toLowerCase());let a=!0;H!==""&&(a=String(n.taskId)===H),o&&r&&a&&e.add(n.empId.toString())}),M===""&&L===""&&H===""?ve:ve.filter(n=>e.has(n.Emp_Id?.toString()))},[ve,M,L,H,z]),Jt=y.useMemo(()=>{const e=new Map;return z.forEach(n=>{let o=!0;M!==""&&(o=n.projectName===M);let r=!0;L!==""&&(r=We(n.taskTypeId,L)||String(n.taskTypeName).toLowerCase()===String(L).toLowerCase()),o&&r&&n.taskId&&n.taskName&&e.set(String(n.taskId),n.taskName)}),Array.from(e.entries()).map(([n,o])=>({value:n,label:o}))},[z,M,L]),Dt=y.useCallback(()=>{const e=G?Pe(G):new Date,n=new Date(e.getFullYear(),e.getMonth(),e.getDate()),o=new Date(n);o.setDate(n.getDate()-n.getDay());const r=new Date(o);r.setDate(o.getDate()+6);const a=new Date(n.getFullYear(),n.getMonth(),1),l=new Date(n.getFullYear(),n.getMonth()+1,0);return{today:n,startOfWeek:o,endOfWeek:r,startOfMonth:a,endOfMonth:l}},[G]),A=y.useMemo(()=>{const{startOfWeek:e,endOfWeek:n,startOfMonth:o,endOfMonth:r}=Dt();return z.filter(a=>{let l=!0;const d=v(a.dateObj);if(E==="Day"){const D=v(G),S=v(oe)||D;D&&d<D&&(l=!1),S&&d>S&&(l=!1)}else if(E==="List"){const D=v(G),S=v(oe)||D;D&&d<D&&(l=!1),S&&d>S&&(l=!1)}else if(E==="Week"){const D=v(e),S=v(n);D&&d<D&&(l=!1),S&&d>S&&(l=!1)}else if(E==="Month"){const D=v(o),S=v(r);D&&d<D&&(l=!1),S&&d>S&&(l=!1)}else E==="Over All"&&(l=!0);let m=!0;X!==""&&(m=a.projectName===X);let p=!0;ae!==""&&(p=a.empId.toString()===ae.toString());let i=!0;V!==""&&(i=We(a.taskTypeId,V)||String(a.taskTypeName).toLowerCase()===String(V).toLowerCase());let f=!0;return ne!==""&&(f=String(a.taskId)===ne),l&&m&&p&&i&&f})},[z,E,X,ae,G,oe,V,ne]),ee=y.useMemo(()=>{let e=0,n=0,o=0,r=Re;X!==""&&(r=r.filter(l=>l.Project_Name===X||l.projectName===X));const a=r.length;return r.forEach(l=>{const d=Number(l.schStatus||l.Sch_Status);d===3?e++:d===1?n++:d===2&&o++}),a===0?{completed:0,inprocess:0,pending:0}:{completed:Math.round(e/a*100),inprocess:Math.round(n/a*100),pending:Math.round(o/a*100)}},[Re,X]),q=y.useMemo(()=>{const e=new Set,n=new Map,o=new Set;let r=0;A.forEach(s=>{if(s.assignedStartTime==="-"&&s.assignedEndTime==="-")return;const h=`${s.dateStr}_${s.taskId}_${s.schId||""}_${s.empId}`;if(e.has(h))return;e.add(h),r++;const x=v(s.rawAssignedDate||s.dateObj)||s.dateStr;x&&o.add(x);const _=dt(s.rawAssignedStartTime||s.assignedStartTime,s.rawAssignedEndTime||s.assignedEndTime);if(_){const j=`${x}_${s.empId||s.empName||"default"}`;n.has(j)||n.set(j,[]),n.get(j).push(_)}});let a=0;n.forEach(s=>{Mt(s).forEach(x=>{a+=x.end-x.start})});const l=o.size||1,d=Math.round(a/l);let m="0m";const p=Math.floor(d/60),i=d%60;p>0?m=`${p}h ${i>0?`${i}m`:""}`.trim():i>0&&(m=`${i}m`);let f="0m";const D=Math.floor(a/60),S=a%60;return D>0?f=`${D}h ${S>0?`${S}m`:""}`.trim():S>0&&(f=`${S}m`),{records:r,totalMinutes:a,totalDurationStr:f,avgDurationStr:m,daysCount:l}},[A]),K=y.useMemo(()=>{const e=new Set,n=new Map,o=new Set;let r=0;A.forEach(s=>{if(s.executedStartTime==="-"&&s.executedEndTime==="-"||s.key&&e.has(s.key))return;s.key&&e.add(s.key),r++;const h=v(s.rawWorkDate||s.dateObj)||s.dateStr;h&&o.add(h);const x=dt(s.rawStartTime||s.executedStartTime,s.rawEndTime||s.executedEndTime);if(x){const _=`${h}_${s.empId||s.empName||"default"}`;n.has(_)||n.set(_,[]),n.get(_).push(x)}});let a=0;n.forEach(s=>{Mt(s).forEach(x=>{a+=x.end-x.start})});const l=o.size||1,d=Math.round(a/l);let m="0m";const p=Math.floor(d/60),i=d%60;p>0?m=`${p}h ${i>0?`${i}m`:""}`.trim():i>0&&(m=`${i}m`);let f="0m";const D=Math.floor(a/60),S=a%60;return D>0?f=`${D}h ${S>0?`${S}m`:""}`.trim():S>0&&(f=`${S}m`),{records:r,totalMinutes:a,totalDurationStr:f,avgDurationStr:m,daysCount:l}},[A]),me=(e,n)=>{Yt(e),Ht(n),st(!0)},T=y.useMemo(()=>{const{fromDate:e,toDate:n}=Be(E,G,oe),o=X||"All Projects";let r="All Task Types";if(V!==""){const d=Se.find(p=>String(p.Task_Type_Id)===String(V)||String(p.Task_Type).toLowerCase()===String(V).toLowerCase()),m=z.find(p=>We(p.taskTypeId,V)||String(p.taskTypeName).toLowerCase()===String(V).toLowerCase());r=d?.Task_Type||m?.taskTypeName||V}let a="All Tasks";ne!==""&&(a=z.find(m=>String(m.taskId)===String(ne))?.taskName||ne);let l="All Employees";if(ae!==""){const d=ve.find(p=>String(p.Emp_Id)===String(ae)),m=z.find(p=>String(p.empId)===String(ae));l=d?.Emp_Name||m?.empName||ae}return{displayFormatLabel:De==="table"?"Table View":"Calendar View",viewLabel:E,projectLabel:o,taskTypeLabel:r,taskLabel:a,employeeLabel:l,fromDateLabel:e?xe(e):"All",toDateLabel:n?xe(n):"All"}},[E,G,oe,X,V,ne,ae,De,Se,ve,z,Be]),Ce=y.useMemo(()=>{const e=new Map;return A.forEach(n=>{e.has(n.dateStr)||e.set(n.dateStr,[]),e.get(n.dateStr).push(n)}),Array.from(e.entries()).map(([n,o])=>{let r=0,a=0,l=0;o.forEach(p=>{let i=p.executedStatus;(i==="-"||i==="--"||i==="")&&(i=p.assignedStatus),i=i.toLowerCase(),i.includes("completed")?r++:i.includes("in progress")?a++:i.includes("pending")&&l++});const d=r+l+a,m=d===0?0:Math.round(r/d*100);return{dateStr:n,totalTasks:o.length,completed:r,pending:l,inProgress:a,progressPct:m,rows:o}})},[A]),Zt=y.useCallback(()=>{if(A.length===0)return;const e=[["Project Task Comparison Report"],["View",T.viewLabel,"Display Format",T.displayFormatLabel,"From Date",T.fromDateLabel,"To Date",T.toDateLabel],["Project",T.projectLabel,"Task Type",T.taskTypeLabel,"Task",T.taskLabel,"Employee",T.employeeLabel],["Assigned Records",q.records,"Assigned Duration",q.totalDurationStr,"Assigned Avg Duration/Day",q.avgDurationStr,"Executed Records",K.records,"Executed Duration",K.totalDurationStr,"Executed Avg Duration/Day",K.avgDurationStr,"Project Completed",`${ee.completed}%`,"Project Inprocess",`${ee.inprocess}%`,"Project Pending",`${ee.pending}%`],[]];E!=="Day"&&(e.push([`${E} View - Date Summary`]),e.push(["Date","Total Tasks","Completed","Pending","In Progress","Progress (%)"]),Ce.forEach(r=>{e.push([r.dateStr,r.totalTasks,r.completed,r.pending,r.inProgress,`${r.progressPct}%`])}),e.push([])),e.push(["S.No","Date","Project","Task Type","Task Name","Employee","Assigned Start Time","Assigned End Time","Assigned Duration","Assigned Status","Executed Start Time","Executed End Time","Executed Duration","Executed Status","Work Details"]),A.forEach((r,a)=>{e.push([a+1,r.dateStr,r.projectName||"-",r.taskTypeName||"-",r.taskName,r.empName||"-",r.assignedStartTime,r.assignedEndTime,r.assignedDuration,r.assignedStatus,r.executedStartTime,r.executedEndTime,r.executedDuration,r.executedStatus,r.workDetails])});const n=je.aoa_to_sheet(e);n["!cols"]=[{wch:8},{wch:14},{wch:24},{wch:20},{wch:32},{wch:22},{wch:18},{wch:18},{wch:16},{wch:16},{wch:18},{wch:18},{wch:16},{wch:16},{wch:40}];const o=je.book_new();je.book_append_sheet(o,n,`${E}_Comparison`),Ft(o,`Project_Task_Comparison_${E}_${T.fromDateLabel}_to_${T.toDateLabel}.xlsx`)},[A,T,ee,ae,q,K,E,Ce]),es=(e,n)=>{const o=n||"",r=(e||"").toLowerCase();return o==="chip-completed"||r.includes("completed")?{bg:[76,175,80],text:[255,255,255]}:o==="chip-progress"||r.includes("in progress")?{bg:[25,118,210],text:[255,255,255]}:o==="chip-pending"||r.includes("pending")?{bg:[255,152,0],text:[255,255,255]}:o==="chip-new"||r.includes("new")?{bg:[255,193,7],text:[0,0,0]}:null},vt=(e,n,o,r=10)=>{At(e,{head:[[{content:"Date",styles:{fillColor:[245,245,245],textColor:[33,33,33]}},{content:"Task Name",styles:{fillColor:[245,245,245],textColor:[33,33,33]}},{content:"Employee",styles:{fillColor:[245,245,245],textColor:[33,33,33]}},{content:"Assigned Details",colSpan:4,styles:{halign:"center",fillColor:[227,242,253],textColor:[33,33,33]}},{content:"Executed Details",colSpan:5,styles:{halign:"center",fillColor:[232,245,233],textColor:[33,33,33]}}],[{content:"",styles:{fillColor:[245,245,245],textColor:[33,33,33]}},{content:"",styles:{fillColor:[245,245,245],textColor:[33,33,33]}},{content:"",styles:{fillColor:[245,245,245],textColor:[33,33,33]}},{content:"Start Time",styles:{fillColor:[227,242,253],textColor:[33,33,33]}},{content:"End Time",styles:{fillColor:[227,242,253],textColor:[33,33,33]}},{content:"Duration",styles:{fillColor:[227,242,253],textColor:[33,33,33]}},{content:"Status",styles:{fillColor:[227,242,253],textColor:[33,33,33]}},{content:"Start Time",styles:{fillColor:[232,245,233],textColor:[33,33,33]}},{content:"End Time",styles:{fillColor:[232,245,233],textColor:[33,33,33]}},{content:"Duration",styles:{fillColor:[232,245,233],textColor:[33,33,33]}},{content:"Status",styles:{fillColor:[232,245,233],textColor:[33,33,33]}},{content:"Work Details",styles:{fillColor:[232,245,233],textColor:[33,33,33]}}]],body:n.map(a=>[a.dateStr,a.taskName,a.empName||"-",a.assignedStartTime,a.assignedEndTime,a.assignedDuration,a.assignedStatus!=="-"&&a.assignedStatus!=="--"?a.assignedStatus:"-",a.executedStartTime,a.executedEndTime,a.executedDuration,a.executedStatus!=="-"?a.executedStatus:"-",a.workDetails]),startY:o,theme:"grid",styles:{fontSize:8,cellPadding:2.2,overflow:"linebreak",fillColor:[255,255,255],textColor:[33,33,33],lineColor:[224,224,224],lineWidth:.25,valign:"middle"},headStyles:{fontStyle:"bold",lineColor:[204,204,204],lineWidth:.3},columnStyles:{0:{cellWidth:20},1:{cellWidth:38},2:{cellWidth:26},3:{cellWidth:15},4:{cellWidth:15},5:{cellWidth:16},6:{cellWidth:20},7:{cellWidth:15},8:{cellWidth:15},9:{cellWidth:16},10:{cellWidth:20},11:{cellWidth:61}},didDrawCell:a=>{if(a.section==="body"&&(a.column.index===6||a.column.index===10)){const l=n[a.row.index];if(!l)return;const d=a.column.index===6,m=d?l.assignedStatus:l.executedStatus,p=d?l.assignedStatusClass:l.executedStatusClass;if(!m||m==="-"||m==="--")return;const i=es(m,p);if(!i)return;const f=a.cell;e.setFillColor(255,255,255),e.rect(f.x+.3,f.y+.3,f.width-.6,f.height-.6,"F"),e.setFont("helvetica","bold"),e.setFontSize(7);const D=e.getTextWidth(m),S=Math.min(f.width-2,D+5),s=4.8,h=f.x+(f.width-S)/2,x=f.y+(f.height-s)/2;e.setFillColor(i.bg[0],i.bg[1],i.bg[2]),e.roundedRect(h,x,S,s,2,2,"F"),e.setTextColor(i.text[0],i.text[1],i.text[2]),e.text(m,h+S/2,x+3.3,{align:"center"})}},margin:{left:r,right:r,bottom:12}})},ts=y.useCallback(()=>{if(A.length===0)return;const e=new Wt({orientation:"landscape"}),n=e.internal.pageSize.getWidth(),o=10,r=n-o*2;let l=(()=>{e.setFont("helvetica","bold"),e.setFontSize(14),e.setTextColor(25,118,210),e.text("Project Task Comparison",o,12);const d=16,m=14;e.setFillColor(255,255,255),e.setDrawColor(224,224,224),e.roundedRect(o,d,r,m,2,2,"FD"),e.setFont("helvetica","bold"),e.setFontSize(8.5),e.setTextColor(25,118,210),e.text("Filter Details:",o+3,d+5.5);const p=(N,P,$,B,U)=>{e.setFont("helvetica","bold"),e.setFontSize(7.5);const Q=e.getTextWidth(N)+5;return e.setFillColor(B[0],B[1],B[2]),e.roundedRect(P,$,Q,4.8,1.8,1.8,"F"),e.setTextColor(U[0],U[1],U[2]),e.text(N,P+2.5,$+3.4),P+Q+2.5};let i=o+26;const f=d+2;i=p(`Format: ${T.displayFormatLabel}`,i,f,[245,245,245],[33,33,33]),i=p(`View: ${T.viewLabel}`,i,f,[227,242,253],[21,101,192]),i=p(`Project: ${T.projectLabel}`,i,f,[245,245,245],[33,33,33]),i=p(`Task Type: ${T.taskTypeLabel}`,i,f,[245,245,245],[33,33,33]),p(`Task: ${T.taskLabel}`,i,f,[245,245,245],[33,33,33]);let D=o+26;const S=d+7.8;D=p(`Employee: ${T.employeeLabel}`,D,S,[245,245,245],[33,33,33]),D=p(`From Date: ${T.fromDateLabel}`,D,S,[232,245,233],[46,125,50]),p(`To Date: ${T.toDateLabel}`,D,S,[232,245,233],[46,125,50]);const s=[{title:"Assigned Records",value:String(q.records),color:[25,118,210]},{title:"Assigned Duration",value:q.totalDurationStr,color:[25,118,210]},{title:"Assigned Avg/Day",value:q.avgDurationStr,color:[25,118,210]},{title:"Executed Records",value:String(K.records),color:[46,125,50]},{title:"Executed Duration",value:K.totalDurationStr,color:[46,125,50]},{title:"Executed Avg/Day",value:K.avgDurationStr,color:[46,125,50]},{title:"Project Completed",value:`${ee.completed}%`,color:[25,118,210]},{title:"Project Inprocess",value:`${ee.inprocess}%`,color:[76,175,80]},{title:"Project Pending",value:`${ee.pending}%`,color:[255,152,0]}],h=d+m+3,x=16,_=3,j=(r-_*(s.length-1))/s.length;return s.forEach((N,P)=>{const $=o+P*(j+_);e.setFillColor(255,255,255),e.setDrawColor(224,224,224),e.roundedRect($,h,j,x,2.5,2.5,"FD"),e.setFont("helvetica","normal"),e.setFontSize(8),e.setTextColor(110,110,110),e.text(N.title,$+j/2,h+5.5,{align:"center"}),e.setFont("helvetica","bold"),e.setFontSize(13),e.setTextColor(N.color[0],N.color[1],N.color[2]),e.text(N.value,$+j/2,h+12.8,{align:"center"})}),h+x+4})();E!=="Day"&&(At(e,{head:[["Date",`${E} View Summary (Click to View All)`]],body:Ce.map(d=>[d.dateStr,`Total Tasks: ${d.totalTasks}     |     Completed (${d.completed})     Pending (${d.pending})     In Progress (${d.inProgress})     |     Progress: ${d.progressPct}%`]),startY:l,theme:"grid",styles:{fontSize:8.5,cellPadding:3,fillColor:[240,248,255],textColor:[33,33,33],fontStyle:"bold",lineColor:[224,224,224],lineWidth:.25},headStyles:{fillColor:[245,245,245],textColor:[33,33,33],fontStyle:"bold"},columnStyles:{0:{cellWidth:32}},didDrawCell:d=>{if(d.section==="body"&&d.column.index===1){const m=Ce[d.row.index];if(!m)return;const p=d.cell;e.setFillColor(240,248,255),e.rect(p.x+.3,p.y+.3,p.width-.6,p.height-.6,"F");const i=p.y+p.height/2;let f=p.x+6;e.setFont("helvetica","bold"),e.setFontSize(8.5),e.setTextColor(33,33,33);const D=`Total Tasks: ${m.totalTasks}`;e.text(D,f,i+1),f+=e.getTextWidth(D)+8;const S=(x,_)=>{e.setFont("helvetica","bold"),e.setFontSize(7.5);const j=e.getTextWidth(x)+5;e.setFillColor(_[0],_[1],_[2]),e.roundedRect(f,i-2.4,j,4.8,2,2,"F"),e.setTextColor(255,255,255),e.text(x,f+2.5,i+.9),f+=j+3};S(`Completed (${m.completed})`,[46,125,50]),S(`Pending (${m.pending})`,[237,108,2]),S(`In Progress (${m.inProgress})`,[2,136,209]),f+=6,e.setFont("helvetica","normal"),e.setFontSize(7),e.setTextColor(33,33,33),e.text(`${m.progressPct}%`,f,i-.8);const s=35,h=2.2;e.setFillColor(187,222,251),e.roundedRect(f,i+.3,s,h,1,1,"F"),m.progressPct>0&&(e.setFillColor(25,118,210),e.roundedRect(f,i+.3,s*m.progressPct/100,h,1,1,"F")),f+=s+8,e.setFont("helvetica","normal"),e.setFontSize(7.5),e.setTextColor(25,118,210),e.text("(Click to View All)",f,i+1)}},margin:{left:o,right:o}}),l=(e.lastAutoTable?.finalY||l)+5),vt(e,A,l,o),e.save(`Project_Task_Comparison_${E}_${T.fromDateLabel}_to_${T.toDateLabel}.pdf`)},[A,T,ae,q,K,ee,E,Ce]),ss=y.useCallback(()=>{if(re.length===0)return;const e=[[`Tasks for ${ie} - Employee: ${T.employeeLabel}`],["Date",ie,"Employee",T.employeeLabel,"Project",T.projectLabel,"Task Type",T.taskTypeLabel,"Task",T.taskLabel,"Total Tasks",re.length],[],["S.No","Date","Task Name","Employee","Assigned Start Time","Assigned End Time","Assigned Duration","Assigned Status","Executed Start Time","Executed End Time","Executed Duration","Executed Status","Work Details"]];re.forEach((r,a)=>{e.push([a+1,r.dateStr,r.taskName,r.empName||"-",r.assignedStartTime,r.assignedEndTime,r.assignedDuration,r.assignedStatus,r.executedStartTime,r.executedEndTime,r.executedDuration,r.executedStatus,r.workDetails])});const n=je.aoa_to_sheet(e);n["!cols"]=[{wch:8},{wch:14},{wch:32},{wch:22},{wch:18},{wch:18},{wch:16},{wch:16},{wch:18},{wch:18},{wch:16},{wch:16},{wch:40}];const o=je.book_new();je.book_append_sheet(o,n,`Tasks_${ie}`),Ft(o,`Tasks_for_${ie}_${T.employeeLabel}.xlsx`)},[re,ie,T]),as=y.useCallback(()=>{if(re.length===0)return;const e=new Wt({orientation:"landscape"}),n=e.internal.pageSize.getWidth(),o=10,r=n-o,a=12;let l=o,d=a;e.setFont("helvetica","bold"),e.setFontSize(14),e.setTextColor(33,33,33);const m=`Tasks for ${ie}`;e.text(m,l,d+5.5),l+=e.getTextWidth(m)+6;const p=f=>{e.setFont("helvetica","bold"),e.setFontSize(8.5);const S=e.getTextWidth(f)+8,s=6;l+S>r&&(l=o,d+=8),e.setFillColor(227,242,253),e.roundedRect(l,d,S,s,2,2,"F"),e.setTextColor(21,101,192),e.text(f,l+4,d+4.2),l+=S+4};X!==""&&p(`Project: ${T.projectLabel}`),V!==""&&p(`Task Type: ${T.taskTypeLabel}`),ne!==""&&p(`Task: ${T.taskLabel}`),p(`Employee: ${T.employeeLabel}`);const i=Math.max(d+10,22);vt(e,re,i,o),e.save(`Tasks_for_${ie}_${T.employeeLabel}.pdf`)},[re,ie,T,X,V,ne]),ns=()=>{const{startOfWeek:e,startOfMonth:n}=Dt(),o=new Map;A.forEach(a=>{o.has(a.dateStr)||o.set(a.dateStr,[]),o.get(a.dateStr).push(a)});const r=a=>{let l=a.executedStatus;return(l==="-"||l==="--"||l==="")&&(l=a.assignedStatus),l=l.toLowerCase(),l.includes("completed")?"completed":l.includes("in progress")?"in-progress":l.includes("pending")?"pending":"none"};if(E==="Day")return A.length===0?t.jsx("div",{style:{padding:16,textAlign:"center",color:"#757575"},children:"No tasks found."}):t.jsx("div",{className:"calendar-list-view",children:A.map(a=>{const l=r(a),d=l==="completed"?"chip-completed":l==="in-progress"?"chip-progress":"chip-pending",m=a.executedStatus!=="-"&&a.executedStatus!=="--"&&a.executedStatus!==""?a.executedStatus:a.assignedStatus;return t.jsxs("div",{className:"calendar-list-item",onClick:()=>me(a.dateStr,[a]),style:{cursor:"pointer"},children:[t.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"4px"},children:[t.jsx("strong",{style:{color:"var(--primary-color)",fontSize:"1.1rem"},children:a.taskName}),t.jsxs("span",{style:{color:"#757575",fontSize:"0.85rem"},children:["Project: ",a.projectName," | Employee: ",a.empName," | Date: ",a.dateStr]})]}),t.jsx("div",{children:t.jsx("span",{className:`chip ${d}`,children:m})})]},a.key)})});if(E==="List"||E==="Over All")return A.length===0?t.jsx("div",{style:{padding:16,textAlign:"center",color:"#757575"},children:"No tasks found."}):t.jsx("div",{className:"calendar-list-view",children:Array.from(o.entries()).map(([a,l])=>{let d=0,m=0,p=0;return l.forEach(i=>{const f=r(i);f==="completed"?d++:f==="in-progress"?m++:f==="pending"&&p++}),t.jsxs("div",{className:"calendar-list-item",style:{cursor:"pointer"},onClick:()=>me(a,l),children:[t.jsxs("div",{children:[t.jsx("strong",{style:{color:"var(--primary-color)",fontSize:"1.1rem"},children:a}),t.jsxs("span",{style:{color:"#757575",fontSize:"0.85rem",marginLeft:8},children:["Total Tasks: ",l.length]})]}),t.jsxs("div",{style:{display:"flex",gap:16,alignItems:"center"},children:[d>0&&t.jsxs("span",{className:"chip chip-completed",children:["Completed: ",d]}),m>0&&t.jsxs("span",{className:"chip chip-progress",children:["In Process: ",m]}),p>0&&t.jsxs("span",{className:"chip chip-pending",children:["Pending: ",p]})]})]},a)})});if(E==="Week"){const a=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],l=[];for(let d=0;d<7;d++){const m=new Date(e);m.setDate(e.getDate()+d);const p=xe(v(m)),i=o.get(p)||[];let f=0,D=0,S=0;i.forEach(s=>{const h=r(s);h==="completed"?f++:h==="in-progress"?D++:h==="pending"&&S++}),l.push(t.jsxs("div",{className:`calendar-cell ${i.length===0?"empty":""}`,style:i.length>0?{cursor:"pointer"}:{},onClick:()=>{i.length>0&&me(p,i)},children:[t.jsx("div",{className:"date-label",children:p}),i.length>0&&t.jsxs("div",{style:{fontSize:"0.7rem",marginBottom:6,display:"flex",gap:4,flexWrap:"wrap"},children:[t.jsxs("span",{style:{background:"var(--completed-color)",color:"#1e4620",padding:"2px 4px",borderRadius:3,fontWeight:"bold"},children:["Completed: ",f]}),t.jsxs("span",{style:{background:"var(--inprocess-color)",color:"#004085",padding:"2px 4px",borderRadius:3,fontWeight:"bold"},children:["In Process: ",D]}),t.jsxs("span",{style:{background:"var(--pending-color)",color:"#856404",padding:"2px 4px",borderRadius:3,fontWeight:"bold"},children:["Pending: ",S]})]}),i.map(s=>t.jsx("div",{className:`calendar-task ${r(s)}`,title:s.taskName,onClick:h=>{h.stopPropagation(),me(p,[s])},children:s.taskName},s.key))]},d))}return t.jsxs(t.Fragment,{children:[t.jsx("div",{className:"calendar-header",children:a.map(d=>t.jsx("div",{children:d},d))}),t.jsx("div",{className:"calendar-grid",children:l})]})}else if(E==="Month"){const a=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],l=new Date(n);l.setDate(1-n.getDay());const d=[];for(let m=0;m<35;m++){const p=new Date(l);p.setDate(l.getDate()+m);const i=xe(v(p)),f=o.get(i)||[],D=p.getMonth()!==n.getMonth();let S=0,s=0,h=0;f.forEach(x=>{const _=r(x);_==="completed"?S++:_==="in-progress"?s++:_==="pending"&&h++}),d.push(t.jsxs("div",{className:`calendar-cell ${f.length===0?"empty":""}`,style:{opacity:D?.5:1,cursor:f.length>0?"pointer":"default"},onClick:()=>{f.length>0&&me(i,f)},children:[t.jsx("div",{className:"date-label",children:p.getDate()}),f.length>0&&t.jsxs("div",{style:{fontSize:"0.7rem",marginBottom:6,display:"flex",gap:4,flexWrap:"wrap"},children:[t.jsxs("span",{style:{background:"var(--completed-color)",color:"#1e4620",padding:"2px 4px",borderRadius:3,fontWeight:"bold"},children:["Completed: ",S]}),t.jsxs("span",{style:{background:"var(--inprocess-color)",color:"#004085",padding:"2px 4px",borderRadius:3,fontWeight:"bold"},children:["In Process: ",s]}),t.jsxs("span",{style:{background:"var(--pending-color)",color:"#856404",padding:"2px 4px",borderRadius:3,fontWeight:"bold"},children:["Pending: ",h]})]}),f.map(x=>t.jsx("div",{className:`calendar-task ${r(x)}`,title:x.taskName,onClick:_=>{_.stopPropagation(),me(i,[x])},children:x.taskName},x.key))]},m))}return t.jsxs(t.Fragment,{children:[t.jsx("div",{className:"calendar-header",children:a.map(m=>t.jsx("div",{children:m},m))}),t.jsx("div",{className:"calendar-grid",children:d})]})}return null},Nt=e=>t.jsxs("tr",{children:[t.jsx("td",{children:e.dateStr}),t.jsx("td",{className:"task-name-cell",title:e.taskName,children:e.taskName}),t.jsx("td",{children:e.empName}),t.jsx("td",{className:"border-left",children:e.assignedStartTime}),t.jsx("td",{children:e.assignedEndTime}),t.jsx("td",{children:e.assignedDuration}),t.jsx("td",{children:e.assignedStatus!=="-"&&e.assignedStatus!=="--"?t.jsx("span",{className:`chip ${e.assignedStatusClass}`,children:e.assignedStatus}):"-"}),t.jsx("td",{className:"border-left",children:e.executedStartTime}),t.jsx("td",{children:e.executedEndTime}),t.jsx("td",{children:e.executedDuration}),t.jsx("td",{children:e.executedStatus!=="-"?t.jsx("span",{className:`chip ${e.executedStatusClass}`,children:e.executedStatus}):"-"}),t.jsx("td",{className:"work-details",title:e.workDetails,children:e.workDetails})]},e.key),os=()=>{if(E==="Day")return A.map(Nt);const e=new Map;return A.forEach(n=>{e.has(n.dateStr)||e.set(n.dateStr,[]),e.get(n.dateStr).push(n)}),Array.from(e.entries()).map(([n,o])=>{let r=0,a=0,l=0;o.forEach(p=>{let i=p.executedStatus;(i==="-"||i==="--"||i==="")&&(i=p.assignedStatus),i=i.toLowerCase(),i.includes("completed")?r++:i.includes("in progress")?a++:i.includes("pending")&&l++});const d=r+l+a,m=d===0?0:Math.round(r/d*100);return t.jsxs("tr",{className:"dynamic-group-row",style:{cursor:"pointer"},onClick:()=>me(n,o),children:[t.jsx("td",{style:{verticalAlign:"middle",fontWeight:600},children:n}),t.jsx("td",{colSpan:9,style:{padding:"8px 16px"},children:t.jsxs(J,{sx:{display:"flex",alignItems:"center",gap:3,flexWrap:"wrap",justifyContent:"center"},children:[t.jsxs(Z,{variant:"body2",sx:{fontWeight:600,color:"var(--text-main)"},children:["Total Tasks: ",o.length]}),t.jsxs(ds,{direction:"row",spacing:1,children:[t.jsx(R,{label:`Completed (${r})`,sx:{background:"#2e7d32",color:"#fff",fontWeight:600},size:"small"}),t.jsx(R,{label:`Pending (${l})`,sx:{background:"#ed6c02",color:"#fff",fontWeight:600},size:"small"}),t.jsx(R,{label:`In Progress (${a})`,sx:{background:"#0288d1",color:"#fff",fontWeight:600},size:"small"})]}),t.jsxs(J,{sx:{width:160,display:"flex",flexDirection:"column",alignItems:"center"},children:[t.jsxs(Z,{fontSize:12,mb:.5,sx:{alignSelf:"flex-start"},children:[m,"%"]}),t.jsx(ps,{variant:"determinate",value:m,sx:{height:8,borderRadius:5,width:"100%"}})]}),t.jsx(Z,{variant:"caption",sx:{color:"var(--primary-color)"},children:"(Click to View All)"})]})})]},n)})},rs=t.jsxs(J,{sx:{display:"flex",flexDirection:"column",gap:2,pt:1},children:[t.jsxs(J,{children:[t.jsx(Z,{variant:"caption",sx:{fontWeight:600,mb:.5,display:"block"},children:"Display Format"}),t.jsx(_e,{value:De,onChange:e=>ft(e.target.value),options:[{label:"Table View",value:"table"},{label:"Calendar View",value:"calendar"}],sx:{height:"38px",bgcolor:"white",width:"100%","& .MuiSelect-select":{padding:"8px 12px",fontSize:"0.9rem"}}})]}),t.jsxs(J,{children:[t.jsx(Z,{variant:"caption",sx:{fontWeight:600,mb:.5,display:"block"},children:"View"}),t.jsx(_e,{value:Ae,onChange:e=>ut(e.target.value),options:[{label:"Day",value:"Day"},{label:"Week",value:"Week"},{label:"Month",value:"Month"},{label:"List",value:"List"}],sx:{height:"38px",bgcolor:"white",width:"100%","& .MuiSelect-select":{padding:"8px 12px",fontSize:"0.9rem"}}})]}),t.jsxs(J,{children:[t.jsx(Z,{variant:"caption",sx:{fontWeight:600,mb:.5,display:"block"},children:"Select Project"}),t.jsx(_e,{value:M,onChange:e=>{ht(e.target.value),et(""),Fe(""),Ze("")},allOptionLabel:"All Projects",allOptionValue:"",options:Ut.map(e=>({label:e,value:e})),sx:{height:"38px",bgcolor:"white",width:"100%","& .MuiSelect-select":{padding:"8px 12px",fontSize:"0.9rem"}}})]}),t.jsxs(J,{children:[t.jsx(Z,{variant:"caption",sx:{fontWeight:600,mb:.5,display:"block"},children:"Select Task Type"}),t.jsx(_e,{value:L,onChange:e=>{et(e.target.value),Fe("")},allOptionLabel:"All Task Types",allOptionValue:"",options:Xt,sx:{height:"38px",bgcolor:"white",width:"100%","& .MuiSelect-select":{padding:"8px 12px",fontSize:"0.9rem"}}})]}),t.jsxs(J,{children:[t.jsx(Z,{variant:"caption",sx:{fontWeight:600,mb:.5,display:"block"},children:"Select Task"}),t.jsx(_e,{value:H,onChange:e=>Fe(e.target.value),allOptionLabel:"All Tasks",allOptionValue:"",options:Jt,sx:{height:"38px",bgcolor:"white",width:"100%","& .MuiSelect-select":{padding:"8px 12px",fontSize:"0.9rem"}}})]}),t.jsxs(J,{children:[t.jsx(Z,{variant:"caption",sx:{fontWeight:600,mb:.5,display:"block"},children:"Select Employee"}),t.jsx(_e,{value:Je,onChange:e=>Ze(e.target.value),allOptionLabel:"All Employees",allOptionValue:"",options:Qt.map(e=>({label:e.Emp_Name,value:String(e.Emp_Id)})),sx:{height:"38px",bgcolor:"white",width:"100%","& .MuiSelect-select":{padding:"8px 12px",fontSize:"0.9rem"}}})]}),t.jsxs(J,{children:[t.jsx(Z,{variant:"caption",sx:{fontWeight:600,mb:.5,display:"block"},children:"From Date"}),t.jsx(Ct,{type:"date",fullWidth:!0,size:"small",value:Me,onChange:e=>mt(e.target.value),InputLabelProps:{shrink:!0},sx:{"& .MuiInputBase-root":{height:"38px",fontSize:"0.9rem",backgroundColor:"white"}}})]}),t.jsxs(J,{children:[t.jsx(Z,{variant:"caption",sx:{fontWeight:600,mb:.5,display:"block"},children:"To Date"}),t.jsx(Ct,{type:"date",fullWidth:!0,size:"small",value:Le,onChange:e=>gt(e.target.value),InputLabelProps:{shrink:!0},sx:{"& .MuiInputBase-root":{height:"38px",fontSize:"0.9rem",backgroundColor:"white"}}})]})]});return t.jsxs(t.Fragment,{children:[t.jsx("style",{children:_s}),t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"header-panel",children:[t.jsxs("div",{className:"header-title",children:[t.jsx("svg",{viewBox:"0 0 24 24",children:t.jsx("path",{d:"M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"})}),"Project Task Comparison"]}),t.jsxs("div",{className:"header-actions",children:[t.jsx(Ge,{variant:"contained",startIcon:t.jsx(Et,{}),onClick:Zt,disabled:te||A.length===0,size:"small",sx:{borderRadius:"20px",textTransform:"none",backgroundColor:"#28a745",flex:"none",height:"36px","&:hover":{backgroundColor:"#218838"}},children:"Excel"}),t.jsx(Ge,{variant:"contained",startIcon:t.jsx($t,{}),onClick:ts,disabled:te||A.length===0,size:"small",sx:{borderRadius:"20px",textTransform:"none",backgroundColor:"#dc3545",flex:"none",height:"36px","&:hover":{backgroundColor:"#bb2d3b"}},children:"PDF"}),t.jsx(ys,{dialogOpen:Gt,onOpenDialog:()=>Ve(!0),onCloseDialog:()=>{Ve(!1)},onSearch:qt,children:rs}),t.jsx(ls,{title:"Reset Filters & Refresh",children:t.jsx(is,{onClick:Kt,sx:{backgroundColor:"#ffffff",border:"1.5px solid #000000",borderRadius:"50%",width:36,height:36,padding:0,"&:hover":{backgroundColor:"#f5f5f5",border:"1.5px solid #000000"},boxShadow:"0 1px 3px rgba(0,0,0,0.12)"},children:t.jsx(cs,{sx:{fontSize:20,color:"#000000"}})})})]})]}),t.jsxs(J,{sx:{background:"var(--card-bg)",borderRadius:"8px",p:"12px 16px",mb:2,boxShadow:"0px 2px 1px -1px rgba(0,0,0,0.2), 0px 1px 1px 0px rgba(0,0,0,0.14), 0px 1px 3px 0px rgba(0,0,0,0.12)",display:"flex",flexWrap:"wrap",alignItems:"center",gap:1.5},children:[t.jsx(Z,{variant:"subtitle2",sx:{fontWeight:700,color:"var(--primary-color)",mr:1},children:"Filter Details:"}),t.jsx(R,{size:"small",label:`Format: ${T.displayFormatLabel}`,sx:{fontWeight:600,bgcolor:"#f5f5f5"}}),t.jsx(R,{size:"small",label:`View: ${T.viewLabel}`,sx:{fontWeight:600,bgcolor:"#e3f2fd",color:"#1565c0"}}),t.jsx(R,{size:"small",label:`Project: ${T.projectLabel}`,sx:{fontWeight:600,bgcolor:"#f5f5f5"}}),t.jsx(R,{size:"small",label:`Task Type: ${T.taskTypeLabel}`,sx:{fontWeight:600,bgcolor:"#f5f5f5"}}),t.jsx(R,{size:"small",label:`Task: ${T.taskLabel}`,sx:{fontWeight:600,bgcolor:"#f5f5f5"}}),t.jsx(R,{size:"small",label:`Employee: ${T.employeeLabel}`,sx:{fontWeight:600,bgcolor:"#f5f5f5"}}),t.jsx(R,{size:"small",label:`From Date: ${T.fromDateLabel}`,sx:{fontWeight:600,bgcolor:"#e8f5e9",color:"#2e7d32"}}),t.jsx(R,{size:"small",label:`To Date: ${T.toDateLabel}`,sx:{fontWeight:600,bgcolor:"#e8f5e9",color:"#2e7d32"}})]}),t.jsxs("div",{className:"summary-stats",style:{flexWrap:"wrap"},children:[t.jsxs("div",{className:"stat-box",style:{borderLeft:"4px solid #1976d2",background:"#f4f9fd"},children:[t.jsx("div",{className:"stat-title",style:{color:"#1565c0",fontWeight:700},children:"Assigned Records"}),t.jsx("div",{className:"stat-value",style:{color:"#1976d2"},children:q.records})]}),t.jsxs("div",{className:"stat-box",style:{borderLeft:"4px solid #1976d2",background:"#f4f9fd"},children:[t.jsx("div",{className:"stat-title",style:{color:"#1565c0",fontWeight:700},children:"Assigned Duration"}),t.jsx("div",{className:"stat-value",style:{color:"#1976d2",fontSize:q.totalDurationStr.length>8?"2.1rem":"2.5rem"},children:q.totalDurationStr})]}),t.jsxs("div",{className:"stat-box",style:{borderLeft:"4px solid #1976d2",background:"#f4f9fd"},children:[t.jsx("div",{className:"stat-title",style:{color:"#1565c0",fontWeight:700},children:"Assigned Avg Duration/Day"}),t.jsx("div",{className:"stat-value",style:{color:"#1976d2",fontSize:q.avgDurationStr.length>8?"2.1rem":"2.5rem"},children:q.avgDurationStr})]}),t.jsxs("div",{className:"stat-box",style:{borderLeft:"4px solid #2e7d32",background:"#f4fbf5"},children:[t.jsx("div",{className:"stat-title",style:{color:"#2e7d32",fontWeight:700},children:"Executed Records"}),t.jsx("div",{className:"stat-value",style:{color:"#2e7d32"},children:K.records})]}),t.jsxs("div",{className:"stat-box",style:{borderLeft:"4px solid #2e7d32",background:"#f4fbf5"},children:[t.jsx("div",{className:"stat-title",style:{color:"#2e7d32",fontWeight:700},children:"Executed Duration"}),t.jsx("div",{className:"stat-value",style:{color:"#2e7d32",fontSize:K.totalDurationStr.length>8?"2.1rem":"2.5rem"},children:K.totalDurationStr})]}),t.jsxs("div",{className:"stat-box",style:{borderLeft:"4px solid #2e7d32",background:"#f4fbf5"},children:[t.jsx("div",{className:"stat-title",style:{color:"#2e7d32",fontWeight:700},children:"Executed Avg Duration/Day"}),t.jsx("div",{className:"stat-value",style:{color:"#2e7d32",fontSize:K.avgDurationStr.length>8?"2.1rem":"2.5rem"},children:K.avgDurationStr})]}),t.jsxs("div",{className:"stat-box blue",children:[t.jsx("div",{className:"stat-title",children:"project Completed"}),t.jsxs("div",{className:"stat-value",children:[ee.completed,"%"]})]}),t.jsxs("div",{className:"stat-box green",children:[t.jsx("div",{className:"stat-title",children:"project inprocess"}),t.jsxs("div",{className:"stat-value",children:[ee.inprocess,"%"]})]}),t.jsxs("div",{className:"stat-box orange",children:[t.jsx("div",{className:"stat-title",children:"project pending"}),t.jsxs("div",{className:"stat-value",children:[ee.pending,"%"]})]})]}),te&&t.jsx("div",{style:{textAlign:"center",margin:"20px"},children:"Loading..."}),!te&&De==="table"&&t.jsx("div",{className:"table-container",children:t.jsxs("table",{children:[E==="Day"&&t.jsxs("thead",{children:[t.jsxs("tr",{children:[t.jsx("th",{className:"bg-default",children:"Date"}),t.jsx("th",{className:"bg-default",children:"Task Name"}),t.jsx("th",{className:"bg-default",children:"Employee"}),t.jsx("th",{className:"bg-assigned text-center",colSpan:4,children:"Assigned Details"}),t.jsx("th",{className:"bg-executed text-center",colSpan:5,children:"Executed Details"})]}),t.jsxs("tr",{children:[t.jsx("th",{className:"bg-default"}),t.jsx("th",{className:"bg-default"}),t.jsx("th",{className:"bg-default"}),t.jsx("th",{className:"bg-assigned border-left",children:"Start Time"}),t.jsx("th",{className:"bg-assigned",children:"End Time"}),t.jsx("th",{className:"bg-assigned",children:"Duration"}),t.jsx("th",{className:"bg-assigned",children:"Status"}),t.jsx("th",{className:"bg-executed border-left",children:"Start Time"}),t.jsx("th",{className:"bg-executed",children:"End Time"}),t.jsx("th",{className:"bg-executed",children:"Duration"}),t.jsx("th",{className:"bg-executed",children:"Status"}),t.jsx("th",{className:"bg-executed",children:"Work Details"})]})]}),t.jsx("tbody",{children:os()})]})}),!te&&De==="calendar"&&t.jsx("div",{className:"calendar-container",children:ns()}),Bt&&t.jsx("div",{className:"modal open",onClick:e=>{e.target===e.currentTarget&&st(!1)},children:t.jsxs("div",{className:"modal-content",children:[t.jsx("span",{className:"close-btn",onClick:()=>st(!1),children:"×"}),t.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px",flexWrap:"wrap",marginBottom:"12px"},children:[t.jsxs("h2",{style:{margin:0,fontSize:"1.5rem"},children:["Tasks for ",ie]}),X!==""&&t.jsx(R,{label:`Project: ${T.projectLabel}`,sx:{fontSize:"1.5rem",fontWeight:700,height:"auto",py:.25,bgcolor:"#e3f2fd",color:"#1565c0"}}),V!==""&&t.jsx(R,{label:`Task Type: ${T.taskTypeLabel}`,sx:{fontSize:"1.5rem",fontWeight:700,height:"auto",py:.25,bgcolor:"#e3f2fd",color:"#1565c0"}}),ne!==""&&t.jsx(R,{label:`Task: ${T.taskLabel}`,sx:{fontSize:"1.5rem",fontWeight:700,height:"auto",py:.25,bgcolor:"#e3f2fd",color:"#1565c0"}}),t.jsx(R,{label:`Employee: ${T.employeeLabel}`,sx:{fontSize:"1.5rem",fontWeight:700,height:"auto",py:.25,bgcolor:"#e3f2fd",color:"#1565c0"}}),t.jsx(Ge,{variant:"contained",startIcon:t.jsx(Et,{}),onClick:ss,disabled:re.length===0,size:"small",sx:{borderRadius:"20px",textTransform:"none",backgroundColor:"#28a745",flex:"none",height:"36px","&:hover":{backgroundColor:"#218838"}},children:"Excel"}),t.jsx(Ge,{variant:"contained",startIcon:t.jsx($t,{}),onClick:as,disabled:re.length===0,size:"small",sx:{borderRadius:"20px",textTransform:"none",backgroundColor:"#dc3545",flex:"none",height:"36px","&:hover":{backgroundColor:"#bb2d3b"}},children:"PDF"})]}),t.jsx("div",{style:{overflowX:"auto"},children:t.jsxs("table",{className:"modal-table",children:[t.jsxs("thead",{children:[t.jsxs("tr",{children:[t.jsx("th",{className:"bg-default",children:"Date"}),t.jsx("th",{className:"bg-default",children:"Task Name"}),t.jsx("th",{className:"bg-default",children:"Employee"}),t.jsx("th",{className:"bg-assigned text-center",colSpan:4,children:"Assigned Details"}),t.jsx("th",{className:"bg-executed text-center",colSpan:5,children:"Executed Details"})]}),t.jsxs("tr",{children:[t.jsx("th",{className:"bg-default"}),t.jsx("th",{className:"bg-default"}),t.jsx("th",{className:"bg-default"}),t.jsx("th",{className:"bg-assigned border-left",children:"Start Time"}),t.jsx("th",{className:"bg-assigned",children:"End Time"}),t.jsx("th",{className:"bg-assigned",children:"Duration"}),t.jsx("th",{className:"bg-assigned",children:"Status"}),t.jsx("th",{className:"bg-executed border-left",children:"Start Time"}),t.jsx("th",{className:"bg-executed",children:"End Time"}),t.jsx("th",{className:"bg-executed",children:"Duration"}),t.jsx("th",{className:"bg-executed",children:"Status"}),t.jsx("th",{className:"bg-executed",children:"Work Details"})]})]}),t.jsx("tbody",{children:re.map(Nt)})]})})]})})]})]})};export{ws as default};
