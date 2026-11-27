import{j as t,B as Q,T as Z,n as Ct,b as qe,bn as wt,bo as $t,a0 as ls,I as is,a2 as cs,t as B,$ as ds,as as ps}from"./mui-Cieyl3v9.js";import{r as y}from"./vendor-BIUH9fz7.js";import{u as us,a3 as hs,C as Pt,a4 as ms,a5 as gs,a6 as fs,a8 as xs,a9 as Ss,aa as bs,J as At,K as Wt,S as je,D as ys,g as Ts}from"./index-qp_YEsIb.js";import{u as ke,w as Ft}from"./xlsx-DMLx_f5p.js";const _s=`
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
`,v=c=>{if(!c)return"";if(typeof c=="string"){const h=c.trim();if(h.length>=10&&/^\d{4}-\d{2}-\d{2}/.test(h))return h.slice(0,10);if(/^\d{2}-\d{2}-\d{4}/.test(h)){const g=h.slice(0,10).split("-");return`${g[2]}-${g[1]}-${g[0]}`}if(/^\d{2}\/\d{2}\/\d{4}/.test(h)){const g=h.slice(0,10).split("/");return`${g[2]}-${g[1]}-${g[0]}`}}try{const h=typeof c=="string"?new Date(c):c;if(isNaN(h.getTime()))return"";const g=h.getFullYear(),S=String(h.getMonth()+1).padStart(2,"0"),j=String(h.getDate()).padStart(2,"0");return`${g}-${S}-${j}`}catch{return""}},Se=c=>{if(!c)return"";const h=v(c);if(!h)return c;const g=h.split("-");return g.length===3?`${g[2]}-${g[1]}-${g[0]}`:c},Ae=c=>{if(!c)return new Date;const g=v(c).split("-");return g.length===3?new Date(parseInt(g[0],10),parseInt(g[1],10)-1,parseInt(g[2],10)):new Date(c)},Xe=(c,h)=>{const g=new Map;for(const S of c){let j="";if(h==="assigned"){const I=S.Task_Assign_dt||S.Schedule_Sch_Date||S.Sch_Date||S.Schedule_Sch_Start_Date?v(S.Task_Assign_dt||S.Schedule_Sch_Date||S.Sch_Date||S.Schedule_Sch_Start_Date):"",M=S.Sch_Id!=null?String(S.Sch_Id).trim():"",Y=S.Task_Id!=null?String(S.Task_Id).trim():"",se=S.Emp_Id!=null?String(S.Emp_Id).trim():"",ae=S.Sch_Time!=null?String(S.Sch_Time).trim():"";j=M!==""&&M!=="0"&&M!=="null"&&M!=="undefined"?`${M}_${Y}_${se}_${I}`:`${Y}_${se}_${I}_${ae}`}else j=S.Work_Id?.toString()||`${S.Task_Id}_${S.Emp_Id}_${S.Work_Dt||""}`;g.has(j)||g.set(j,S)}return Array.from(g.values())},js=c=>{if(!c||typeof c!="string")return null;try{if(c.includes("1970-01-01")||c.includes("1900-01-01")){const h=new Date(c);return isNaN(h.getTime())?null:{hours:h.getUTCHours(),minutes:h.getUTCMinutes(),seconds:h.getUTCSeconds()}}}catch{}return null},me=c=>{if(!c)return"--:--";try{const h=js(c);if(h){const S=h.hours>=12?"PM":"AM";return`${h.hours%12||12}:${String(h.minutes).padStart(2,"0")} ${S}`}if(typeof c=="string"&&c.includes(":")){const[S,j]=c.split(":"),I=parseInt(S,10),M=I>=12?"PM":"AM";return`${I%12||12}:${(j??"00").padStart(2,"0")} ${M}`}const g=new Date(c);if(!isNaN(g.getTime()))return g.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",hour12:!0})}catch{}return"--:--"},ct=c=>{if(!c||c==="-"||c==="--:--"||c==="—"||c==="--")return null;try{const h=String(c).trim(),g=h.match(/^(\d{1,2})(?::(\d{2}))?(?::\d{2})?\s*(AM|PM)$/i);if(g){let j=parseInt(g[1],10);const I=g[2]?parseInt(g[2],10):0,M=g[3].toUpperCase();return M==="PM"&&j<12&&(j+=12),M==="AM"&&j===12&&(j=0),{hours:j,minutes:I}}let S=h.match(/T(\d{2}):(\d{2}):(\d{2})/);return S||(S=h.match(/(\d{2}):(\d{2}):(\d{2})/)),S||(S=h.match(/(\d{1,2}):(\d{2})/)),S&&S[1]&&S[2]?{hours:parseInt(S[1],10),minutes:parseInt(S[2],10)}:null}catch{return null}},De=c=>{const h=ct(c);return h?h.hours*60+h.minutes:9999},dt=(c,h)=>{const g=ct(c),S=ct(h);if(!g||!S)return null;const j=g.hours*60+g.minutes;let I=S.hours*60+S.minutes;return I<j&&(I+=1440),I<=j?null:{start:j,end:I}},Mt=c=>{if(c.length<=1)return c;const h=[...c].sort((j,I)=>j.start-I.start||j.end-I.end),g=[];let S=h[0];for(let j=1;j<h.length;j++){const I=h[j];I.start<=S.end?S={start:S.start,end:Math.max(S.end,I.end)}:(g.push(S),S=I)}return g.push(S),g},We=(c,h)=>c==null||h==null?!1:c==="ALL"||h==="ALL"?!0:Number(c)===Number(h),ks=(c,h)=>{const g=dt(c,h);return g?g.end-g.start:0},it=(c,h)=>{if(!c||!h||c==="-"||h==="-"||c==="--:--"||h==="--:--"||c==="—"||h==="—")return"-";try{const g=ks(c,h);if(g===0)return"-";const S=Math.floor(g/60),j=g%60;return S>0?`${S}h ${j>0?`${j}m`:""}`.trim():`${j}m`}catch{return"-"}},Lt={0:{bg:"#ffc107",label:"New",color:"#000",class:"chip-new"},1:{bg:"#ffc107",label:"New",color:"#000",class:"chip-new"},2:{bg:"#1976d2",label:"In Progress",color:"#fff",class:"chip-progress"},3:{bg:"#4caf50",label:"Completed",color:"#fff",class:"chip-completed"}},zt=c=>{const h=String(c??"").toLowerCase();return h==="3"||h==="completed"?{bg:"#4caf50",label:"Completed",color:"#fff",class:"chip-completed"}:h==="2"||h==="pending"?{bg:"#ff9800",label:"Pending",color:"#fff",class:"chip-pending"}:h==="1"||h==="in progress"||h==="inprocess"?{bg:"#1976d2",label:"In Progress",color:"#fff",class:"chip-progress"}:{bg:"#9e9e9e",label:String(c??""),color:"#fff",class:"chip-pending"}},Rt=c=>{if(!c)return"--";let h=c;const g=c.trim();if(g.startsWith('"')&&g.endsWith('"'))try{const S=JSON.parse(g);typeof S=="string"&&(h=S)}catch{}return h.replace(/\\n/g,`
`)},Ot=[],Ke=new Map,Ue=new Map,ve=c=>Array.isArray(c)?c:c?.data?.items&&Array.isArray(c.data.items)?c.data.items:c?.data?.data&&Array.isArray(c.data.data)?c.data.data:c?.data&&Array.isArray(c.data)?c.data:c?.items&&Array.isArray(c.items)?c.items:[],Vt=(c,h)=>{const g=Ts();if(g.employees.length===0||g.projects.length===0||g.projectSchedules.length===0||g.projectEmpSchedules.length===0||g.workData.length===0)return null;const S=g.employees,j=new Set(S.map(E=>Number(E.Emp_Id))),I=new Map(S.map(E=>[String(E.Emp_Id),E.Emp_Name])),M=new Map(g.projects.map(E=>[String(E.Project_Id),E.Project_Name])),Y=[];for(const E of g.projectEmpSchedules){const G=v(E.Task_Assign_dt||E.Schedule_Sch_Date||E.Sch_Date||E.Schedule_Sch_Start_Date);(!c||G&&G>=c)&&(!h||G&&G<=h)&&(j.size===0||j.has(Number(E.Emp_Id)))&&Y.push({...E,Emp_Name:E.Emp_Name||I.get(String(E.Emp_Id))||`Employee ${E.Emp_Id}`,Project_Name:E.Project_Name||M.get(String(E.Project_Id||""))||`Project ${E.Project_Id||""}`})}const se=Xe(Y,"assigned"),ae=[];for(const E of g.workData){const G=v(E.Work_Dt||E.workDate||E.Work_Date);(!c||G&&G>=c)&&(!h||G&&G<=h)&&(j.size===0||j.has(Number(E.Emp_Id)))&&ae.push({...E,Task_Name:E.taskDetails?.Task_Name||E.Task_Name||`Task ${E.Task_Id}`})}const be=Xe(ae,"executed");return{assignedTasks:se,executedTasks:be,scheduleData:g.projectSchedules,employees:S,taskTypes:g.taskTypes,projectsList:g.projects}},Es=()=>{const{token:c,user:h,currentCompany:g,isSwitchingCompany:S}=us(),j=g?.companyId??h?.Company_Id??null,I=c?`${c}::${j??"default"}`:"",M=y.useMemo(()=>{const e=v(new Date);return{from:e,to:e,key:`${e}..${e}`}},[]),Y=y.useMemo(()=>{if(!I)return null;const e=Ke.get(I),n=e?.byRange.get(M.key);if(e&&n)return{assignedTasks:n.assignedTasks,executedTasks:n.executedTasks,scheduleData:e.scheduleData,employees:e.employees,taskTypes:e.taskTypes,projectsList:e.projectsList,hasFullData:!0};const o=Vt(M.from,M.to);return o?{...o,hasFullData:!0}:null},[]),[se,ae]=y.useState(!Y?.hasFullData),[,be]=y.useState(!1),[E,G]=y.useState(()=>Y?.assignedTasks??[]),[pt,Je]=y.useState(()=>Y?.executedTasks??[]),[Fe,ut]=y.useState("Day"),[L,ht]=y.useState(""),[Qe,Ze]=y.useState(""),[z,et]=y.useState(""),[q,Me]=y.useState(""),[Le,mt]=y.useState(()=>v(new Date)),[ze,gt]=y.useState(()=>v(new Date)),[Ne,ft]=y.useState("table"),[Ie,Re]=y.useState(()=>Y?.employees??[]),[ye,tt]=y.useState(()=>Y?.taskTypes??[]),[J,xt]=y.useState(""),[ne,St]=y.useState(""),[H,bt]=y.useState(""),[oe,yt]=y.useState(""),[K,Tt]=y.useState(()=>v(new Date)),[re,_t]=y.useState(()=>v(new Date)),[w,jt]=y.useState("Day"),[Bt,st]=y.useState(!1),[ce,Yt]=y.useState(""),[le,Ht]=y.useState([]),[Oe,at]=y.useState(()=>Y?.scheduleData??[]),[Ee,Ve]=y.useState(()=>Y?.projectsList??[]),Ce=y.useRef(0),Te=y.useRef(!0),kt=y.useRef(!!Y?.hasFullData);y.useEffect(()=>(Te.current=!0,()=>{Te.current=!1}),[]);const nt=y.useMemo(()=>{const e=new Map,n=new Map;for(const o of Ee)if(o?.Project_Id!=null&&!e.has(Number(o.Project_Id))&&e.set(Number(o.Project_Id),o),o?.Project_Name){const r=String(o.Project_Name).trim().toLowerCase();r&&!n.has(r)&&n.set(r,o)}return{byId:e,byName:n}},[Ee]),ot=y.useCallback(e=>{if(!Ee||Ee.length===0)return!0;const n=e?.Project_Id??e?.project_id??e?.Project_ID??e?.Sch_Project_Id??e?.sch_project_id??e?.taskDetails?.Project_Id??e?.projectDetails?.Project_Id;if(n!=null&&n!==0&&n!==""&&n!=="0"){const r=nt.byId.get(Number(n));if(r){const a=r.Project_Status!==void 0?r.Project_Status:r.IsActive;if(a!=null)return Number(a)===1}}const o=e?.Project_Name??e?.project_name??e?.Project_NAME??e?.Sch_Project_Name??e?.sch_project_name??e?.taskDetails?.Project_Name??e?.projectDetails?.Project_Name;if(o){const r=String(o).trim().toLowerCase(),a=nt.byName.get(r);if(a){const l=a.Project_Status!==void 0?a.Project_Status:a.IsActive;if(l!=null)return Number(l)===1}}return e?.Project_Status!==void 0&&e?.Project_Status!==null?Number(e.Project_Status)===1:e?.Project_IsActive!==void 0&&e?.Project_IsActive!==null?Number(e.Project_IsActive)===1:e?.IsActive!==void 0&&e?.IsActive!==null?Number(e.IsActive)===1:!0},[Ee,nt]),[Gt,Be]=y.useState(!1),Ye=y.useCallback((e,n,o)=>{const r=v(n)||v(new Date),a=r?Ae(r):new Date,l=new Date(a.getFullYear(),a.getMonth(),a.getDate());if(e==="Week"){const u=new Date(l);u.setDate(l.getDate()-l.getDay());const i=new Date(u);return i.setDate(u.getDate()+6),{fromDate:v(u),toDate:v(i)}}if(e==="Month"){const u=new Date(l.getFullYear(),l.getMonth(),1),i=new Date(l.getFullYear(),l.getMonth()+1,0);return{fromDate:v(u),toDate:v(i)}}if(e==="Over All")return{fromDate:"",toDate:""};const d=v(n)||v(new Date),m=v(o)||d;return{fromDate:d,toDate:m}},[]),ge=y.useCallback(async(e=!1,n,o,r,a=!1)=>{if(!c){ae(!1),be(!1);return}const l=++Ce.current;try{hs(j);const d=r??w,m=n??K,u=o??re,{fromDate:i,toDate:f}=Ye(d,m,u),k=`${i}..${f}`,b=Ke.get(I);let s=!1;if(!e&&b){const C=b.byRange.get(k);C&&(Re(b.employees),tt(b.taskTypes),at(b.scheduleData),Ve(b.projectsList),G(C.assignedTasks),Je(C.executedTasks),ae(!1),s=!0)}else if(!e){const C=Vt(i,f);C&&(Re(C.employees),tt(C.taskTypes),at(C.scheduleData),Ve(C.projectsList),G(C.assignedTasks),Je(C.executedTasks),ae(!1),s=!0)}!a&&!s&&(e?be(!0):ae(!0)),e&&Ue.delete(I),Ue.has(I)||Ue.set(I,Pt({address:"masters/taskType/",method:"GET",bypassCache:e}).catch(()=>[]));const p={},x={};i&&(p.from_Task_Assign_dt=i),f&&(p.to_Task_Assign_dt=f),i&&(x.fromDate=i),f&&(x.toDate=f);const _=ms(j??void 0,void 0,void 0,e).then(C=>{if(Te.current&&Ce.current===l){const Pe=ve(C);Pe.length>0&&Re(Pe)}return C}),D=gs(j??void 0,void 0,void 0,e).then(C=>(Te.current&&Ce.current===l&&Array.isArray(C)&&C.length>0&&Ve(C),C)).catch(()=>[]),N=!e&&b&&b.scheduleData.length>0?Promise.resolve(b.scheduleData):fs().catch(()=>Pt({address:"masters/projectSchedule/",method:"GET"})),P=Ue.get(I),[$,O,F,V,te,de]=await Promise.all([xs(p,j),Ss(x,j),N,_,P,D]);if(!Te.current||Ce.current!==l)return;const A=ve($),xe=ve(O),pe=ve(F),ie=ve(V),He=ve(te),ue=Array.isArray(de)?de:[];Re(ie),tt(He);const _e=new Set(ie.map(C=>Number(C.Emp_Id))),rt=_e.size>0?A.filter(C=>_e.has(Number(C.Emp_Id))):A,Ge=Xe(rt,"assigned"),lt=(_e.size>0?xe.filter(C=>_e.has(Number(C.Emp_Id))):xe).map(C=>{const Pe=C.taskDetails?.Task_Name||C.Task_Name||`Task ${C.Task_Id}`;return C.Task_Name===Pe?C:{...C,Task_Name:Pe}}),Et=Xe(lt,"executed");let he=Ke.get(I);he?(he.employees=ie,he.taskTypes=He,he.scheduleData=pe,he.projectsList=ue):(he={employees:ie,taskTypes:He,scheduleData:pe,projectsList:ue,byRange:new Map},Ke.set(I,he)),he.byRange.set(k,{assignedTasks:Ge,executedTasks:Et}),G(Ge),Je(Et),at(pe),Ve(ue)}catch(d){console.error("Error loading task comparison data:",d)}finally{Te.current&&Ce.current===l&&(ae(!1),be(!1))}},[c,j,I,w,K,re,Ye]),qt=y.useCallback(()=>{xt(L),St(Qe),bt(z),yt(q),Tt(Le),_t(ze),jt(Fe),ge(!1,Le,ze,Fe),Be(!1)},[L,Qe,z,q,Le,ze,Fe,ge]),Kt=y.useCallback(()=>{const e=v(new Date);ut("Day"),ht(""),Ze(""),et(""),Me(""),mt(e),gt(e),ft("table"),xt(""),St(""),bt(""),yt(""),Tt(e),_t(e),jt("Day"),ge(!1,e,e,"Day"),Be(!1)},[ge]);y.useEffect(()=>{S||(kt.current?(kt.current=!1,ge(!1,void 0,void 0,void 0,!0)):ge())},[ge,S]);const R=y.useMemo(()=>{const n=w==="Day"||w==="List"&&(!re||K===re)?K:void 0,o=n?v(n):void 0,r=new Map;for(const s of Oe||Ot){const p=String(s?.schId??s?.Sch_Id??s?.id??"").trim();p&&!r.has(p)&&r.set(p,s)}const a=[];for(const s of E){if(!ot(s))continue;const p=v(s.Task_Assign_dt||s.Schedule_Sch_Date||s.Sch_Date||s.Schedule_Sch_Start_Date),x=n||p,_=s.Sch_Id!=null?String(s.Sch_Id).trim():"",D=_?r.get(_):void 0;bs(s,D?[D]:Ot,x)||a.push(s)}const l=(()=>{if(!o)return a;const s=new Map;for(const p of a){const x=v(p.Task_Assign_dt||p.Schedule_Sch_Date||p.Sch_Date||p.Schedule_Sch_Start_Date),_=!x||x<=o?o:x,D=p.Sch_Id!=null?String(p.Sch_Id).trim():"",N=p.Task_Id!=null?String(p.Task_Id).trim():"",P=p.Emp_Id!=null?String(p.Emp_Id).trim():"",$=p.Sch_Time!=null?String(p.Sch_Time).trim():"",F=D!==""&&D!=="0"&&D!=="null"&&D!=="undefined"?`${_}_${D}_${N}_${P}`:`${_}_${N}_${P}_${$}`;(!s.get(F)||x===o)&&s.set(F,p)}return Array.from(s.values())})(),d=pt.filter(ot),m=new Map,u=new Map,i=new Map,f=new Map;for(const s of l){m.set(s,[]);const p=v(s.Task_Assign_dt||s.Schedule_Sch_Date||s.Sch_Date||s.Schedule_Sch_Start_Date),x=o&&(!p||p<=o)?o:p;if(!x)continue;const _=String(s.Sch_Id||""),D=String(s.Task_Id||""),N=Number(s.Emp_Id);if(_){const $=`${x}_${N}_${D}_${_}`;u.has($)||u.set($,s);const O=`${x}_${N}_${_}`;f.has(O)||f.set(O,s)}const P=`${x}_${N}_${D}`;i.has(P)||i.set(P,s)}const k=new Set;for(const s of d){const p=v(s.Work_Dt||s.workDate||s.Work_Date);if(!p)continue;const x=String(s.Sch_Id||""),_=String(s.Task_Id||""),D=Number(s.Emp_Id);let N;x&&(N=u.get(`${p}_${D}_${_}_${x}`)),N||(N=i.get(`${p}_${D}_${_}`)),!N&&x&&(N=f.get(`${p}_${D}_${x}`)),N&&(m.get(N).push(s),k.add(s))}const b=[];return l.forEach((s,p)=>{const x=s.Sch_Id!=null&&s.Sch_Id!==""&&s.Sch_Id!=="0"&&s.Sch_Id!=="null"?String(s.Sch_Id).trim():"",_=x?r.get(x)??null:null,D=s.Sch_Time||s.Sch_Est_Start_Time||s.Schedule_Sch_Est_Start_Time||_?.schEstStartTime||_?.Sch_Est_Start_Time||null,N=s.EN_Time||s.Sch_Est_End_Time||s.Schedule_Sch_Est_End_Time||_?.schEstEndTime||_?.Sch_Est_End_Time||null,P=v(s.Task_Assign_dt||s.Schedule_Sch_Date||s.Sch_Date||s.Schedule_Sch_Start_Date),$=o&&(!P||P<=o)?o:P;if(!$)return;const O=String(s.Task_Id||""),F=Number(s.Emp_Id),V=Lt[Number(s.Invovled_Stat??0)]??Lt[0],te=m.get(s)||[],de=it(D,N);if(te.length===0){const A=`assign_${$}_${O}_${x}_${F}_${s.Id||p}`;b.push({key:A,dateStr:Se($),dateObj:Ae($),taskId:s.Task_Id,schId:s.Sch_Id,taskName:s.taskDetails?.Task_Name||s.Task_Name||`Task ${s.Task_Id}`,empId:s.Emp_Id,empName:s.Emp_Name||"",projectName:s.Project_Name||"",taskTypeId:s.Task_Type_Id||s.taskDetails?.Task_Type_Id||null,taskTypeName:s.Task_Type||s.taskDetails?.Task_Type||"",projectId:s.Project_Id||s.taskDetails?.Project_Id||null,assignedStartTime:me(D),assignedEndTime:me(N),assignedDuration:de,assignedStatus:V.label,assignedStatusClass:V.class,executedStartTime:"-",executedEndTime:"-",executedDuration:"-",executedStatus:"-",executedStatusClass:"",workDetails:"-",rawStartTime:null,rawEndTime:null,rawWorkDate:$,rawAssignedStartTime:D||null,rawAssignedEndTime:N||null,rawAssignedDate:$})}else te.sort((A,xe)=>{const pe=A.Start_Time||A.Sch_Est_Start_Time||"",ie=xe.Start_Time||xe.Sch_Est_Start_Time||"";return pe.localeCompare(ie)}),te.forEach((A,xe)=>{const pe=zt(A.Work_Status),ie=A.Start_Time||A.Sch_Est_Start_Time,ue=!A.End_Time&&(A.Work_Status==="In Progress"||String(A.Work_Status)==="2"||!!A.Start_Time)?null:A.End_Time||A.Sch_Est_End_Time||null,_e=me(ie),rt=ue?me(ue):"-",Ge=Rt(A.Work_Done),It=it(ie,ue),lt=`assign_exec_${$}_${O}_${x}_${F}_${A.Work_Id||xe}`;b.push({key:lt,dateStr:Se($),dateObj:Ae($),taskId:s.Task_Id,schId:s.Sch_Id,taskName:s.taskDetails?.Task_Name||s.Task_Name||`Task ${s.Task_Id}`,empId:s.Emp_Id,empName:s.Emp_Name||"",projectName:s.Project_Name||A.Project_Name||"",taskTypeId:s.Task_Type_Id||s.taskDetails?.Task_Type_Id||A.Task_Type_Id||A.taskDetails?.Task_Type_Id||null,taskTypeName:s.Task_Type||s.taskDetails?.Task_Type||A.Task_Type||A.taskDetails?.Task_Type||"",projectId:s.Project_Id||s.taskDetails?.Project_Id||A.Project_Id||A.taskDetails?.Project_Id||null,assignedStartTime:me(D),assignedEndTime:me(N),assignedDuration:de,assignedStatus:V.label,assignedStatusClass:V.class,executedStartTime:_e,executedEndTime:rt,executedDuration:It,executedStatus:pe.label,executedStatusClass:pe.class,workDetails:Ge,rawStartTime:ie,rawEndTime:ue,rawWorkDate:$,rawAssignedStartTime:D||null,rawAssignedEndTime:N||null,rawAssignedDate:$})})}),d.forEach((s,p)=>{if(k.has(s))return;const x=v(s.Work_Dt||s.workDate||s.Work_Date);if(!x)return;const _=zt(s.Work_Status),D=s.Start_Time||s.Sch_Est_Start_Time,P=!s.End_Time&&(s.Work_Status==="In Progress"||String(s.Work_Status)==="2"||!!s.Start_Time)?null:s.End_Time||s.Sch_Est_End_Time||null,$=me(D),O=P?me(P):"-",F=Rt(s.Work_Done),V=it(D,P),te=`exec_only_${x}_${s.Task_Id}_${s.Sch_Id}_${s.Emp_Id}_${s.Work_Id||p}`;b.push({key:te,dateStr:Se(x),dateObj:Ae(x),taskId:s.Task_Id,schId:s.Sch_Id,taskName:s.taskDetails?.Task_Name||s.Task_Name||`Task ${s.Task_Id}`,empId:s.Emp_Id,empName:s.Emp_Name||"",projectName:s.Project_Name||s.taskDetails?.Project_Name||"",taskTypeId:s.Task_Type_Id||s.taskDetails?.Task_Type_Id||null,taskTypeName:s.Task_Type||s.taskDetails?.Task_Type||"",projectId:s.Project_Id||s.taskDetails?.Project_Id||null,assignedStartTime:"-",assignedEndTime:"-",assignedDuration:"-",assignedStatus:"-",assignedStatusClass:"",executedStartTime:$,executedEndTime:O,executedDuration:V,executedStatus:_.label,executedStatusClass:_.class,workDetails:F,rawStartTime:D,rawEndTime:P,rawWorkDate:x,rawAssignedStartTime:null,rawAssignedEndTime:null,rawAssignedDate:null})}),b.sort((s,p)=>{const x=p.dateObj.getTime()-s.dateObj.getTime();if(x!==0)return x;const _=s.assignedStartTime!=="-"&&s.assignedStartTime!=="--:--",D=p.assignedStartTime!=="-"&&p.assignedStartTime!=="--:--",N=De(_?s.assignedStartTime:s.executedStartTime),P=De(D?p.assignedStartTime:p.executedStartTime);if(N!==9999&&P!==9999&&N!==P)return N-P;if(N===9999)return 1;if(P===9999)return-1;const $=s.assignedEndTime!=="-"&&s.assignedEndTime!=="--:--",O=p.assignedEndTime!=="-"&&p.assignedEndTime!=="--:--",F=De($?s.assignedEndTime:s.executedEndTime),V=De(O?p.assignedEndTime:p.executedEndTime);if(F!==9999&&V!==9999&&F!==V)return F-V;const te=De(s.executedStartTime),de=De(p.executedStartTime);return te!==9999&&de!==9999&&te!==de?te-de:0})},[E,pt,Oe,ot,w,K,re]),Ut=y.useMemo(()=>{const e=new Set;return R.forEach(n=>{let o=!0;z!==""&&(o=We(n.taskTypeId,z)||String(n.taskTypeName).toLowerCase()===String(z).toLowerCase());let r=!0;q!==""&&(r=String(n.taskId)===q),o&&r&&n.projectName&&e.add(n.projectName)}),Array.from(e)},[R,z,q]),we=y.useMemo(()=>{if(!L)return null;const e=R.find(n=>n.projectName===L);return e?e.projectId:null},[L,R]),Xt=y.useMemo(()=>{const e=new Set;R.forEach(o=>{let r=!0;L!==""&&(r=o.projectName===L);let a=!0;q!==""&&(a=String(o.taskId)===q),r&&a&&(o.taskTypeId&&e.add(String(o.taskTypeId)),o.taskTypeName&&e.add(String(o.taskTypeName).toLowerCase()))});let n=ye.filter(o=>we&&String(o.Project_Id)!==String(we)?!1:e.has(String(o.Task_Type_Id))||e.has(String(o.Task_Type).toLowerCase()));return n.length===0&&(we?n=ye.filter(o=>String(o.Project_Id)===String(we)):n=ye),n.map(o=>({label:o.Task_Type,value:String(o.Task_Type_Id)}))},[R,L,q,ye,we]),Jt=y.useMemo(()=>{const e=new Set;return R.forEach(n=>{let o=!0;L!==""&&(o=n.projectName===L);let r=!0;z!==""&&(r=We(n.taskTypeId,z)||String(n.taskTypeName).toLowerCase()===String(z).toLowerCase());let a=!0;q!==""&&(a=String(n.taskId)===q),o&&r&&a&&e.add(n.empId.toString())}),L===""&&z===""&&q===""?Ie:Ie.filter(n=>e.has(n.Emp_Id?.toString()))},[Ie,L,z,q,R]),Qt=y.useMemo(()=>{const e=new Map;return R.forEach(n=>{let o=!0;L!==""&&(o=n.projectName===L);let r=!0;z!==""&&(r=We(n.taskTypeId,z)||String(n.taskTypeName).toLowerCase()===String(z).toLowerCase()),o&&r&&n.taskId&&n.taskName&&e.set(String(n.taskId),n.taskName)}),Array.from(e.entries()).map(([n,o])=>({value:n,label:o}))},[R,L,z]),Dt=y.useCallback(()=>{const e=K?Ae(K):new Date,n=new Date(e.getFullYear(),e.getMonth(),e.getDate()),o=new Date(n);o.setDate(n.getDate()-n.getDay());const r=new Date(o);r.setDate(o.getDate()+6);const a=new Date(n.getFullYear(),n.getMonth(),1),l=new Date(n.getFullYear(),n.getMonth()+1,0);return{today:n,startOfWeek:o,endOfWeek:r,startOfMonth:a,endOfMonth:l}},[K]),W=y.useMemo(()=>{const{startOfWeek:e,endOfWeek:n,startOfMonth:o,endOfMonth:r}=Dt();return R.filter(a=>{let l=!0;const d=v(a.dateObj);if(w==="Day"){const k=v(K),b=v(re)||k;k&&d<k&&(l=!1),b&&d>b&&(l=!1)}else if(w==="List"){const k=v(K),b=v(re)||k;k&&d<k&&(l=!1),b&&d>b&&(l=!1)}else if(w==="Week"){const k=v(e),b=v(n);k&&d<k&&(l=!1),b&&d>b&&(l=!1)}else if(w==="Month"){const k=v(o),b=v(r);k&&d<k&&(l=!1),b&&d>b&&(l=!1)}else w==="Over All"&&(l=!0);let m=!0;J!==""&&(m=a.projectName===J);let u=!0;ne!==""&&(u=a.empId.toString()===ne.toString());let i=!0;H!==""&&(i=We(a.taskTypeId,H)||String(a.taskTypeName).toLowerCase()===String(H).toLowerCase());let f=!0;return oe!==""&&(f=String(a.taskId)===oe),l&&m&&u&&i&&f})},[R,w,J,ne,K,re,H,oe]),ee=y.useMemo(()=>{let e=0,n=0,o=0,r=Oe;J!==""&&(r=r.filter(l=>l.Project_Name===J||l.projectName===J));const a=r.length;return r.forEach(l=>{const d=Number(l.schStatus||l.Sch_Status);d===3?e++:d===1?n++:d===2&&o++}),a===0?{completed:0,inprocess:0,pending:0}:{completed:Math.round(e/a*100),inprocess:Math.round(n/a*100),pending:Math.round(o/a*100)}},[Oe,J]),U=y.useMemo(()=>{const e=new Set,n=new Map,o=new Set;let r=0;W.forEach(s=>{if(s.assignedStartTime==="-"&&s.assignedEndTime==="-")return;const p=`${s.dateStr}_${s.taskId}_${s.schId||""}_${s.empId}`;if(e.has(p))return;e.add(p),r++;const x=v(s.rawAssignedDate||s.dateObj)||s.dateStr;x&&o.add(x);const _=dt(s.rawAssignedStartTime||s.assignedStartTime,s.rawAssignedEndTime||s.assignedEndTime);if(_){const D=`${x}_${s.empId||s.empName||"default"}`;n.has(D)||n.set(D,[]),n.get(D).push(_)}});let a=0;n.forEach(s=>{Mt(s).forEach(x=>{a+=x.end-x.start})});const l=o.size||1,d=Math.round(a/l);let m="0m";const u=Math.floor(d/60),i=d%60;u>0?m=`${u}h ${i>0?`${i}m`:""}`.trim():i>0&&(m=`${i}m`);let f="0m";const k=Math.floor(a/60),b=a%60;return k>0?f=`${k}h ${b>0?`${b}m`:""}`.trim():b>0&&(f=`${b}m`),{records:r,totalMinutes:a,totalDurationStr:f,avgDurationStr:m,daysCount:l}},[W]),X=y.useMemo(()=>{const e=new Set,n=new Map,o=new Set;let r=0;W.forEach(s=>{if(s.executedStartTime==="-"&&s.executedEndTime==="-"||s.key&&e.has(s.key))return;s.key&&e.add(s.key),r++;const p=v(s.rawWorkDate||s.dateObj)||s.dateStr;p&&o.add(p);const x=dt(s.rawStartTime||s.executedStartTime,s.rawEndTime||s.executedEndTime);if(x){const _=`${p}_${s.empId||s.empName||"default"}`;n.has(_)||n.set(_,[]),n.get(_).push(x)}});let a=0;n.forEach(s=>{Mt(s).forEach(x=>{a+=x.end-x.start})});const l=o.size||1,d=Math.round(a/l);let m="0m";const u=Math.floor(d/60),i=d%60;u>0?m=`${u}h ${i>0?`${i}m`:""}`.trim():i>0&&(m=`${i}m`);let f="0m";const k=Math.floor(a/60),b=a%60;return k>0?f=`${k}h ${b>0?`${b}m`:""}`.trim():b>0&&(f=`${b}m`),{records:r,totalMinutes:a,totalDurationStr:f,avgDurationStr:m,daysCount:l}},[W]),fe=(e,n)=>{Yt(e),Ht(n),st(!0)},T=y.useMemo(()=>{const{fromDate:e,toDate:n}=Ye(w,K,re),o=J||"All Projects";let r="All Task Types";if(H!==""){const d=ye.find(u=>String(u.Task_Type_Id)===String(H)||String(u.Task_Type).toLowerCase()===String(H).toLowerCase()),m=R.find(u=>We(u.taskTypeId,H)||String(u.taskTypeName).toLowerCase()===String(H).toLowerCase());r=d?.Task_Type||m?.taskTypeName||H}let a="All Tasks";oe!==""&&(a=R.find(m=>String(m.taskId)===String(oe))?.taskName||oe);let l="All Employees";if(ne!==""){const d=Ie.find(u=>String(u.Emp_Id)===String(ne)),m=R.find(u=>String(u.empId)===String(ne));l=d?.Emp_Name||m?.empName||ne}return{displayFormatLabel:Ne==="table"?"Table View":"Calendar View",viewLabel:w,projectLabel:o,taskTypeLabel:r,taskLabel:a,employeeLabel:l,fromDateLabel:e?Se(e):"All",toDateLabel:n?Se(n):"All"}},[w,K,re,J,H,oe,ne,Ne,ye,Ie,R,Ye]),$e=y.useMemo(()=>{const e=new Map;return W.forEach(n=>{e.has(n.dateStr)||e.set(n.dateStr,[]),e.get(n.dateStr).push(n)}),Array.from(e.entries()).map(([n,o])=>{let r=0,a=0,l=0;o.forEach(u=>{let i=u.executedStatus;(i==="-"||i==="--"||i==="")&&(i=u.assignedStatus),i=i.toLowerCase(),i.includes("completed")?r++:i.includes("in progress")?a++:i.includes("pending")&&l++});const d=r+l+a,m=d===0?0:Math.round(r/d*100);return{dateStr:n,totalTasks:o.length,completed:r,pending:l,inProgress:a,progressPct:m,rows:o}})},[W]),Zt=y.useCallback(()=>{if(W.length===0)return;const e=[["Project Task Comparison Report"],["View",T.viewLabel,"Display Format",T.displayFormatLabel,"From Date",T.fromDateLabel,"To Date",T.toDateLabel],["Project",T.projectLabel,"Task Type",T.taskTypeLabel,"Task",T.taskLabel,"Employee",T.employeeLabel],["Assigned Records",U.records,"Assigned Duration",U.totalDurationStr,"Assigned Avg Duration/Day",U.avgDurationStr,"Executed Records",X.records,"Executed Duration",X.totalDurationStr,"Executed Avg Duration/Day",X.avgDurationStr,"Project Completed",`${ee.completed}%`,"Project Inprocess",`${ee.inprocess}%`,"Project Pending",`${ee.pending}%`],[]];w!=="Day"&&(e.push([`${w} View - Date Summary`]),e.push(["Date","Total Tasks","Completed","Pending","In Progress","Progress (%)"]),$e.forEach(r=>{e.push([r.dateStr,r.totalTasks,r.completed,r.pending,r.inProgress,`${r.progressPct}%`])}),e.push([])),e.push(["S.No","Date","Project","Task Type","Task Name","Employee","Assigned Start Time","Assigned End Time","Assigned Duration","Assigned Status","Executed Start Time","Executed End Time","Executed Duration","Executed Status","Work Details"]),W.forEach((r,a)=>{e.push([a+1,r.dateStr,r.projectName||"-",r.taskTypeName||"-",r.taskName,r.empName||"-",r.assignedStartTime,r.assignedEndTime,r.assignedDuration,r.assignedStatus,r.executedStartTime,r.executedEndTime,r.executedDuration,r.executedStatus,r.workDetails])});const n=ke.aoa_to_sheet(e);n["!cols"]=[{wch:8},{wch:14},{wch:24},{wch:20},{wch:32},{wch:22},{wch:18},{wch:18},{wch:16},{wch:16},{wch:18},{wch:18},{wch:16},{wch:16},{wch:40}];const o=ke.book_new();ke.book_append_sheet(o,n,`${w}_Comparison`),Ft(o,`Project_Task_Comparison_${w}_${T.fromDateLabel}_to_${T.toDateLabel}.xlsx`)},[W,T,ee,ne,U,X,w,$e]),es=(e,n)=>{const o=n||"",r=(e||"").toLowerCase();return o==="chip-completed"||r.includes("completed")?{bg:[76,175,80],text:[255,255,255]}:o==="chip-progress"||r.includes("in progress")?{bg:[25,118,210],text:[255,255,255]}:o==="chip-pending"||r.includes("pending")?{bg:[255,152,0],text:[255,255,255]}:o==="chip-new"||r.includes("new")?{bg:[255,193,7],text:[0,0,0]}:null},vt=(e,n,o,r=10)=>{Wt(e,{head:[[{content:"Date",styles:{fillColor:[245,245,245],textColor:[33,33,33]}},{content:"Task Name",styles:{fillColor:[245,245,245],textColor:[33,33,33]}},{content:"Employee",styles:{fillColor:[245,245,245],textColor:[33,33,33]}},{content:"Assigned Details",colSpan:4,styles:{halign:"center",fillColor:[227,242,253],textColor:[33,33,33]}},{content:"Executed Details",colSpan:5,styles:{halign:"center",fillColor:[232,245,233],textColor:[33,33,33]}}],[{content:"",styles:{fillColor:[245,245,245],textColor:[33,33,33]}},{content:"",styles:{fillColor:[245,245,245],textColor:[33,33,33]}},{content:"",styles:{fillColor:[245,245,245],textColor:[33,33,33]}},{content:"Start Time",styles:{fillColor:[227,242,253],textColor:[33,33,33]}},{content:"End Time",styles:{fillColor:[227,242,253],textColor:[33,33,33]}},{content:"Duration",styles:{fillColor:[227,242,253],textColor:[33,33,33]}},{content:"Status",styles:{fillColor:[227,242,253],textColor:[33,33,33]}},{content:"Start Time",styles:{fillColor:[232,245,233],textColor:[33,33,33]}},{content:"End Time",styles:{fillColor:[232,245,233],textColor:[33,33,33]}},{content:"Duration",styles:{fillColor:[232,245,233],textColor:[33,33,33]}},{content:"Status",styles:{fillColor:[232,245,233],textColor:[33,33,33]}},{content:"Work Details",styles:{fillColor:[232,245,233],textColor:[33,33,33]}}]],body:n.map(a=>[a.dateStr,a.taskName,a.empName||"-",a.assignedStartTime,a.assignedEndTime,a.assignedDuration,a.assignedStatus!=="-"&&a.assignedStatus!=="--"?a.assignedStatus:"-",a.executedStartTime,a.executedEndTime,a.executedDuration,a.executedStatus!=="-"?a.executedStatus:"-",a.workDetails]),startY:o,theme:"grid",styles:{fontSize:8,cellPadding:2.2,overflow:"linebreak",fillColor:[255,255,255],textColor:[33,33,33],lineColor:[224,224,224],lineWidth:.25,valign:"middle"},headStyles:{fontStyle:"bold",lineColor:[204,204,204],lineWidth:.3},columnStyles:{0:{cellWidth:20},1:{cellWidth:38},2:{cellWidth:26},3:{cellWidth:15},4:{cellWidth:15},5:{cellWidth:16},6:{cellWidth:20},7:{cellWidth:15},8:{cellWidth:15},9:{cellWidth:16},10:{cellWidth:20},11:{cellWidth:61}},didDrawCell:a=>{if(a.section==="body"&&(a.column.index===6||a.column.index===10)){const l=n[a.row.index];if(!l)return;const d=a.column.index===6,m=d?l.assignedStatus:l.executedStatus,u=d?l.assignedStatusClass:l.executedStatusClass;if(!m||m==="-"||m==="--")return;const i=es(m,u);if(!i)return;const f=a.cell;e.setFillColor(255,255,255),e.rect(f.x+.3,f.y+.3,f.width-.6,f.height-.6,"F"),e.setFont("helvetica","bold"),e.setFontSize(7);const k=e.getTextWidth(m),b=Math.min(f.width-2,k+5),s=4.8,p=f.x+(f.width-b)/2,x=f.y+(f.height-s)/2;e.setFillColor(i.bg[0],i.bg[1],i.bg[2]),e.roundedRect(p,x,b,s,2,2,"F"),e.setTextColor(i.text[0],i.text[1],i.text[2]),e.text(m,p+b/2,x+3.3,{align:"center"})}},margin:{left:r,right:r,bottom:12}})},ts=y.useCallback(()=>{if(W.length===0)return;const e=new At({orientation:"landscape"}),n=e.internal.pageSize.getWidth(),o=10,r=n-o*2;let l=(()=>{e.setFont("helvetica","bold"),e.setFontSize(14),e.setTextColor(25,118,210),e.text("Project Task Comparison",o,12);const d=16,m=14;e.setFillColor(255,255,255),e.setDrawColor(224,224,224),e.roundedRect(o,d,r,m,2,2,"FD"),e.setFont("helvetica","bold"),e.setFontSize(8.5),e.setTextColor(25,118,210),e.text("Filter Details:",o+3,d+5.5);const u=(N,P,$,O,F)=>{e.setFont("helvetica","bold"),e.setFontSize(7.5);const V=e.getTextWidth(N)+5;return e.setFillColor(O[0],O[1],O[2]),e.roundedRect(P,$,V,4.8,1.8,1.8,"F"),e.setTextColor(F[0],F[1],F[2]),e.text(N,P+2.5,$+3.4),P+V+2.5};let i=o+26;const f=d+2;i=u(`Format: ${T.displayFormatLabel}`,i,f,[245,245,245],[33,33,33]),i=u(`View: ${T.viewLabel}`,i,f,[227,242,253],[21,101,192]),i=u(`Project: ${T.projectLabel}`,i,f,[245,245,245],[33,33,33]),i=u(`Task Type: ${T.taskTypeLabel}`,i,f,[245,245,245],[33,33,33]),u(`Task: ${T.taskLabel}`,i,f,[245,245,245],[33,33,33]);let k=o+26;const b=d+7.8;k=u(`Employee: ${T.employeeLabel}`,k,b,[245,245,245],[33,33,33]),k=u(`From Date: ${T.fromDateLabel}`,k,b,[232,245,233],[46,125,50]),u(`To Date: ${T.toDateLabel}`,k,b,[232,245,233],[46,125,50]);const s=[{title:"Assigned Records",value:String(U.records),color:[25,118,210]},{title:"Assigned Duration",value:U.totalDurationStr,color:[25,118,210]},{title:"Assigned Avg/Day",value:U.avgDurationStr,color:[25,118,210]},{title:"Executed Records",value:String(X.records),color:[46,125,50]},{title:"Executed Duration",value:X.totalDurationStr,color:[46,125,50]},{title:"Executed Avg/Day",value:X.avgDurationStr,color:[46,125,50]},{title:"Project Completed",value:`${ee.completed}%`,color:[25,118,210]},{title:"Project Inprocess",value:`${ee.inprocess}%`,color:[76,175,80]},{title:"Project Pending",value:`${ee.pending}%`,color:[255,152,0]}],p=d+m+3,x=16,_=3,D=(r-_*(s.length-1))/s.length;return s.forEach((N,P)=>{const $=o+P*(D+_);e.setFillColor(255,255,255),e.setDrawColor(224,224,224),e.roundedRect($,p,D,x,2.5,2.5,"FD"),e.setFont("helvetica","normal"),e.setFontSize(8),e.setTextColor(110,110,110),e.text(N.title,$+D/2,p+5.5,{align:"center"}),e.setFont("helvetica","bold"),e.setFontSize(13),e.setTextColor(N.color[0],N.color[1],N.color[2]),e.text(N.value,$+D/2,p+12.8,{align:"center"})}),p+x+4})();w!=="Day"&&(Wt(e,{head:[["Date",`${w} View Summary (Click to View All)`]],body:$e.map(d=>[d.dateStr,`Total Tasks: ${d.totalTasks}     |     Completed (${d.completed})     Pending (${d.pending})     In Progress (${d.inProgress})     |     Progress: ${d.progressPct}%`]),startY:l,theme:"grid",styles:{fontSize:8.5,cellPadding:3,fillColor:[240,248,255],textColor:[33,33,33],fontStyle:"bold",lineColor:[224,224,224],lineWidth:.25},headStyles:{fillColor:[245,245,245],textColor:[33,33,33],fontStyle:"bold"},columnStyles:{0:{cellWidth:32}},didDrawCell:d=>{if(d.section==="body"&&d.column.index===1){const m=$e[d.row.index];if(!m)return;const u=d.cell;e.setFillColor(240,248,255),e.rect(u.x+.3,u.y+.3,u.width-.6,u.height-.6,"F");const i=u.y+u.height/2;let f=u.x+6;e.setFont("helvetica","bold"),e.setFontSize(8.5),e.setTextColor(33,33,33);const k=`Total Tasks: ${m.totalTasks}`;e.text(k,f,i+1),f+=e.getTextWidth(k)+8;const b=(x,_)=>{e.setFont("helvetica","bold"),e.setFontSize(7.5);const D=e.getTextWidth(x)+5;e.setFillColor(_[0],_[1],_[2]),e.roundedRect(f,i-2.4,D,4.8,2,2,"F"),e.setTextColor(255,255,255),e.text(x,f+2.5,i+.9),f+=D+3};b(`Completed (${m.completed})`,[46,125,50]),b(`Pending (${m.pending})`,[237,108,2]),b(`In Progress (${m.inProgress})`,[2,136,209]),f+=6,e.setFont("helvetica","normal"),e.setFontSize(7),e.setTextColor(33,33,33),e.text(`${m.progressPct}%`,f,i-.8);const s=35,p=2.2;e.setFillColor(187,222,251),e.roundedRect(f,i+.3,s,p,1,1,"F"),m.progressPct>0&&(e.setFillColor(25,118,210),e.roundedRect(f,i+.3,s*m.progressPct/100,p,1,1,"F")),f+=s+8,e.setFont("helvetica","normal"),e.setFontSize(7.5),e.setTextColor(25,118,210),e.text("(Click to View All)",f,i+1)}},margin:{left:o,right:o}}),l=(e.lastAutoTable?.finalY||l)+5),vt(e,W,l,o),e.save(`Project_Task_Comparison_${w}_${T.fromDateLabel}_to_${T.toDateLabel}.pdf`)},[W,T,ne,U,X,ee,w,$e]),ss=y.useCallback(()=>{if(le.length===0)return;const e=[[`Tasks for ${ce} - Employee: ${T.employeeLabel}`],["Date",ce,"Employee",T.employeeLabel,"Project",T.projectLabel,"Task Type",T.taskTypeLabel,"Task",T.taskLabel,"Total Tasks",le.length],[],["S.No","Date","Task Name","Employee","Assigned Start Time","Assigned End Time","Assigned Duration","Assigned Status","Executed Start Time","Executed End Time","Executed Duration","Executed Status","Work Details"]];le.forEach((r,a)=>{e.push([a+1,r.dateStr,r.taskName,r.empName||"-",r.assignedStartTime,r.assignedEndTime,r.assignedDuration,r.assignedStatus,r.executedStartTime,r.executedEndTime,r.executedDuration,r.executedStatus,r.workDetails])});const n=ke.aoa_to_sheet(e);n["!cols"]=[{wch:8},{wch:14},{wch:32},{wch:22},{wch:18},{wch:18},{wch:16},{wch:16},{wch:18},{wch:18},{wch:16},{wch:16},{wch:40}];const o=ke.book_new();ke.book_append_sheet(o,n,`Tasks_${ce}`),Ft(o,`Tasks_for_${ce}_${T.employeeLabel}.xlsx`)},[le,ce,T]),as=y.useCallback(()=>{if(le.length===0)return;const e=new At({orientation:"landscape"}),n=e.internal.pageSize.getWidth(),o=10,r=n-o,a=12;let l=o,d=a;e.setFont("helvetica","bold"),e.setFontSize(14),e.setTextColor(33,33,33);const m=`Tasks for ${ce}`;e.text(m,l,d+5.5),l+=e.getTextWidth(m)+6;const u=f=>{e.setFont("helvetica","bold"),e.setFontSize(8.5);const b=e.getTextWidth(f)+8,s=6;l+b>r&&(l=o,d+=8),e.setFillColor(227,242,253),e.roundedRect(l,d,b,s,2,2,"F"),e.setTextColor(21,101,192),e.text(f,l+4,d+4.2),l+=b+4};J!==""&&u(`Project: ${T.projectLabel}`),H!==""&&u(`Task Type: ${T.taskTypeLabel}`),oe!==""&&u(`Task: ${T.taskLabel}`),u(`Employee: ${T.employeeLabel}`);const i=Math.max(d+10,22);vt(e,le,i,o),e.save(`Tasks_for_${ce}_${T.employeeLabel}.pdf`)},[le,ce,T,J,H,oe]),ns=()=>{const{startOfWeek:e,startOfMonth:n}=Dt(),o=new Map;W.forEach(a=>{o.has(a.dateStr)||o.set(a.dateStr,[]),o.get(a.dateStr).push(a)});const r=a=>{let l=a.executedStatus;return(l==="-"||l==="--"||l==="")&&(l=a.assignedStatus),l=l.toLowerCase(),l.includes("completed")?"completed":l.includes("in progress")?"in-progress":l.includes("pending")?"pending":"none"};if(w==="Day")return W.length===0?t.jsx("div",{style:{padding:16,textAlign:"center",color:"#757575"},children:"No tasks found."}):t.jsx("div",{className:"calendar-list-view",children:W.map(a=>{const l=r(a),d=l==="completed"?"chip-completed":l==="in-progress"?"chip-progress":"chip-pending",m=a.executedStatus!=="-"&&a.executedStatus!=="--"&&a.executedStatus!==""?a.executedStatus:a.assignedStatus;return t.jsxs("div",{className:"calendar-list-item",onClick:()=>fe(a.dateStr,[a]),style:{cursor:"pointer"},children:[t.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"4px"},children:[t.jsx("strong",{style:{color:"var(--primary-color)",fontSize:"1.1rem"},children:a.taskName}),t.jsxs("span",{style:{color:"#757575",fontSize:"0.85rem"},children:["Project: ",a.projectName," | Employee: ",a.empName," | Date: ",a.dateStr]})]}),t.jsx("div",{children:t.jsx("span",{className:`chip ${d}`,children:m})})]},a.key)})});if(w==="List"||w==="Over All")return W.length===0?t.jsx("div",{style:{padding:16,textAlign:"center",color:"#757575"},children:"No tasks found."}):t.jsx("div",{className:"calendar-list-view",children:Array.from(o.entries()).map(([a,l])=>{let d=0,m=0,u=0;return l.forEach(i=>{const f=r(i);f==="completed"?d++:f==="in-progress"?m++:f==="pending"&&u++}),t.jsxs("div",{className:"calendar-list-item",style:{cursor:"pointer"},onClick:()=>fe(a,l),children:[t.jsxs("div",{children:[t.jsx("strong",{style:{color:"var(--primary-color)",fontSize:"1.1rem"},children:a}),t.jsxs("span",{style:{color:"#757575",fontSize:"0.85rem",marginLeft:8},children:["Total Tasks: ",l.length]})]}),t.jsxs("div",{style:{display:"flex",gap:16,alignItems:"center"},children:[d>0&&t.jsxs("span",{className:"chip chip-completed",children:["Completed: ",d]}),m>0&&t.jsxs("span",{className:"chip chip-progress",children:["In Process: ",m]}),u>0&&t.jsxs("span",{className:"chip chip-pending",children:["Pending: ",u]})]})]},a)})});if(w==="Week"){const a=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],l=[];for(let d=0;d<7;d++){const m=new Date(e);m.setDate(e.getDate()+d);const u=Se(v(m)),i=o.get(u)||[];let f=0,k=0,b=0;i.forEach(s=>{const p=r(s);p==="completed"?f++:p==="in-progress"?k++:p==="pending"&&b++}),l.push(t.jsxs("div",{className:`calendar-cell ${i.length===0?"empty":""}`,style:i.length>0?{cursor:"pointer"}:{},onClick:()=>{i.length>0&&fe(u,i)},children:[t.jsx("div",{className:"date-label",children:u}),i.length>0&&t.jsxs("div",{style:{fontSize:"0.7rem",marginBottom:6,display:"flex",gap:4,flexWrap:"wrap"},children:[t.jsxs("span",{style:{background:"var(--completed-color)",color:"#1e4620",padding:"2px 4px",borderRadius:3,fontWeight:"bold"},children:["Completed: ",f]}),t.jsxs("span",{style:{background:"var(--inprocess-color)",color:"#004085",padding:"2px 4px",borderRadius:3,fontWeight:"bold"},children:["In Process: ",k]}),t.jsxs("span",{style:{background:"var(--pending-color)",color:"#856404",padding:"2px 4px",borderRadius:3,fontWeight:"bold"},children:["Pending: ",b]})]}),i.map(s=>t.jsx("div",{className:`calendar-task ${r(s)}`,title:s.taskName,onClick:p=>{p.stopPropagation(),fe(u,[s])},children:s.taskName},s.key))]},d))}return t.jsxs(t.Fragment,{children:[t.jsx("div",{className:"calendar-header",children:a.map(d=>t.jsx("div",{children:d},d))}),t.jsx("div",{className:"calendar-grid",children:l})]})}else if(w==="Month"){const a=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],l=new Date(n);l.setDate(1-n.getDay());const d=[];for(let m=0;m<35;m++){const u=new Date(l);u.setDate(l.getDate()+m);const i=Se(v(u)),f=o.get(i)||[],k=u.getMonth()!==n.getMonth();let b=0,s=0,p=0;f.forEach(x=>{const _=r(x);_==="completed"?b++:_==="in-progress"?s++:_==="pending"&&p++}),d.push(t.jsxs("div",{className:`calendar-cell ${f.length===0?"empty":""}`,style:{opacity:k?.5:1,cursor:f.length>0?"pointer":"default"},onClick:()=>{f.length>0&&fe(i,f)},children:[t.jsx("div",{className:"date-label",children:u.getDate()}),f.length>0&&t.jsxs("div",{style:{fontSize:"0.7rem",marginBottom:6,display:"flex",gap:4,flexWrap:"wrap"},children:[t.jsxs("span",{style:{background:"var(--completed-color)",color:"#1e4620",padding:"2px 4px",borderRadius:3,fontWeight:"bold"},children:["Completed: ",b]}),t.jsxs("span",{style:{background:"var(--inprocess-color)",color:"#004085",padding:"2px 4px",borderRadius:3,fontWeight:"bold"},children:["In Process: ",s]}),t.jsxs("span",{style:{background:"var(--pending-color)",color:"#856404",padding:"2px 4px",borderRadius:3,fontWeight:"bold"},children:["Pending: ",p]})]}),f.map(x=>t.jsx("div",{className:`calendar-task ${r(x)}`,title:x.taskName,onClick:_=>{_.stopPropagation(),fe(i,[x])},children:x.taskName},x.key))]},m))}return t.jsxs(t.Fragment,{children:[t.jsx("div",{className:"calendar-header",children:a.map(m=>t.jsx("div",{children:m},m))}),t.jsx("div",{className:"calendar-grid",children:d})]})}return null},Nt=e=>t.jsxs("tr",{children:[t.jsx("td",{children:e.dateStr}),t.jsx("td",{className:"task-name-cell",title:e.taskName,children:e.taskName}),t.jsx("td",{children:e.empName}),t.jsx("td",{className:"border-left",children:e.assignedStartTime}),t.jsx("td",{children:e.assignedEndTime}),t.jsx("td",{children:e.assignedDuration}),t.jsx("td",{children:e.assignedStatus!=="-"&&e.assignedStatus!=="--"?t.jsx("span",{className:`chip ${e.assignedStatusClass}`,children:e.assignedStatus}):"-"}),t.jsx("td",{className:"border-left",children:e.executedStartTime}),t.jsx("td",{children:e.executedEndTime}),t.jsx("td",{children:e.executedDuration}),t.jsx("td",{children:e.executedStatus!=="-"?t.jsx("span",{className:`chip ${e.executedStatusClass}`,children:e.executedStatus}):"-"}),t.jsx("td",{className:"work-details",title:e.workDetails,children:e.workDetails})]},e.key),os=()=>{if(w==="Day")return W.map(Nt);const e=new Map;return W.forEach(n=>{e.has(n.dateStr)||e.set(n.dateStr,[]),e.get(n.dateStr).push(n)}),Array.from(e.entries()).map(([n,o])=>{let r=0,a=0,l=0;o.forEach(u=>{let i=u.executedStatus;(i==="-"||i==="--"||i==="")&&(i=u.assignedStatus),i=i.toLowerCase(),i.includes("completed")?r++:i.includes("in progress")?a++:i.includes("pending")&&l++});const d=r+l+a,m=d===0?0:Math.round(r/d*100);return t.jsxs("tr",{className:"dynamic-group-row",style:{cursor:"pointer"},onClick:()=>fe(n,o),children:[t.jsx("td",{style:{verticalAlign:"middle",fontWeight:600},children:n}),t.jsx("td",{colSpan:9,style:{padding:"8px 16px"},children:t.jsxs(Q,{sx:{display:"flex",alignItems:"center",gap:3,flexWrap:"wrap",justifyContent:"center"},children:[t.jsxs(Z,{variant:"body2",sx:{fontWeight:600,color:"var(--text-main)"},children:["Total Tasks: ",o.length]}),t.jsxs(ds,{direction:"row",spacing:1,children:[t.jsx(B,{label:`Completed (${r})`,sx:{background:"#2e7d32",color:"#fff",fontWeight:600},size:"small"}),t.jsx(B,{label:`Pending (${l})`,sx:{background:"#ed6c02",color:"#fff",fontWeight:600},size:"small"}),t.jsx(B,{label:`In Progress (${a})`,sx:{background:"#0288d1",color:"#fff",fontWeight:600},size:"small"})]}),t.jsxs(Q,{sx:{width:160,display:"flex",flexDirection:"column",alignItems:"center"},children:[t.jsxs(Z,{fontSize:12,mb:.5,sx:{alignSelf:"flex-start"},children:[m,"%"]}),t.jsx(ps,{variant:"determinate",value:m,sx:{height:8,borderRadius:5,width:"100%"}})]}),t.jsx(Z,{variant:"caption",sx:{color:"var(--primary-color)"},children:"(Click to View All)"})]})})]},n)})},rs=t.jsxs(Q,{sx:{display:"flex",flexDirection:"column",gap:2,pt:1},children:[t.jsxs(Q,{children:[t.jsx(Z,{variant:"caption",sx:{fontWeight:600,mb:.5,display:"block"},children:"Display Format"}),t.jsx(je,{value:Ne,onChange:e=>ft(e.target.value),options:[{label:"Table View",value:"table"},{label:"Calendar View",value:"calendar"}],sx:{height:"38px",bgcolor:"white",width:"100%","& .MuiSelect-select":{padding:"8px 12px",fontSize:"0.9rem"}}})]}),t.jsxs(Q,{children:[t.jsx(Z,{variant:"caption",sx:{fontWeight:600,mb:.5,display:"block"},children:"View"}),t.jsx(je,{value:Fe,onChange:e=>ut(e.target.value),options:[{label:"Day",value:"Day"},{label:"Week",value:"Week"},{label:"Month",value:"Month"},{label:"List",value:"List"}],sx:{height:"38px",bgcolor:"white",width:"100%","& .MuiSelect-select":{padding:"8px 12px",fontSize:"0.9rem"}}})]}),t.jsxs(Q,{children:[t.jsx(Z,{variant:"caption",sx:{fontWeight:600,mb:.5,display:"block"},children:"Select Project"}),t.jsx(je,{value:L,onChange:e=>{ht(e.target.value),et(""),Me(""),Ze("")},allOptionLabel:"All Projects",allOptionValue:"",options:Ut.map(e=>({label:e,value:e})),sx:{height:"38px",bgcolor:"white",width:"100%","& .MuiSelect-select":{padding:"8px 12px",fontSize:"0.9rem"}}})]}),t.jsxs(Q,{children:[t.jsx(Z,{variant:"caption",sx:{fontWeight:600,mb:.5,display:"block"},children:"Select Task Type"}),t.jsx(je,{value:z,onChange:e=>{et(e.target.value),Me("")},allOptionLabel:"All Task Types",allOptionValue:"",options:Xt,sx:{height:"38px",bgcolor:"white",width:"100%","& .MuiSelect-select":{padding:"8px 12px",fontSize:"0.9rem"}}})]}),t.jsxs(Q,{children:[t.jsx(Z,{variant:"caption",sx:{fontWeight:600,mb:.5,display:"block"},children:"Select Task"}),t.jsx(je,{value:q,onChange:e=>Me(e.target.value),allOptionLabel:"All Tasks",allOptionValue:"",options:Qt,sx:{height:"38px",bgcolor:"white",width:"100%","& .MuiSelect-select":{padding:"8px 12px",fontSize:"0.9rem"}}})]}),t.jsxs(Q,{children:[t.jsx(Z,{variant:"caption",sx:{fontWeight:600,mb:.5,display:"block"},children:"Select Employee"}),t.jsx(je,{value:Qe,onChange:e=>Ze(e.target.value),allOptionLabel:"All Employees",allOptionValue:"",options:Jt.map(e=>({label:e.Emp_Name,value:String(e.Emp_Id)})),sx:{height:"38px",bgcolor:"white",width:"100%","& .MuiSelect-select":{padding:"8px 12px",fontSize:"0.9rem"}}})]}),t.jsxs(Q,{children:[t.jsx(Z,{variant:"caption",sx:{fontWeight:600,mb:.5,display:"block"},children:"From Date"}),t.jsx(Ct,{type:"date",fullWidth:!0,size:"small",value:Le,onChange:e=>mt(e.target.value),InputLabelProps:{shrink:!0},sx:{"& .MuiInputBase-root":{height:"38px",fontSize:"0.9rem",backgroundColor:"white"}}})]}),t.jsxs(Q,{children:[t.jsx(Z,{variant:"caption",sx:{fontWeight:600,mb:.5,display:"block"},children:"To Date"}),t.jsx(Ct,{type:"date",fullWidth:!0,size:"small",value:ze,onChange:e=>gt(e.target.value),InputLabelProps:{shrink:!0},sx:{"& .MuiInputBase-root":{height:"38px",fontSize:"0.9rem",backgroundColor:"white"}}})]})]});return t.jsxs(t.Fragment,{children:[t.jsx("style",{children:_s}),t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"header-panel",children:[t.jsxs("div",{className:"header-title",children:[t.jsx("svg",{viewBox:"0 0 24 24",children:t.jsx("path",{d:"M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"})}),"Project Task Comparison"]}),t.jsxs("div",{className:"header-actions",children:[t.jsx(qe,{variant:"contained",startIcon:t.jsx(wt,{}),onClick:Zt,disabled:se||W.length===0,size:"small",sx:{borderRadius:"20px",textTransform:"none",backgroundColor:"#28a745",flex:"none",height:"36px","&:hover":{backgroundColor:"#218838"}},children:"Excel"}),t.jsx(qe,{variant:"contained",startIcon:t.jsx($t,{}),onClick:ts,disabled:se||W.length===0,size:"small",sx:{borderRadius:"20px",textTransform:"none",backgroundColor:"#dc3545",flex:"none",height:"36px","&:hover":{backgroundColor:"#bb2d3b"}},children:"PDF"}),t.jsx(ys,{dialogOpen:Gt,onOpenDialog:()=>Be(!0),onCloseDialog:()=>{Be(!1)},onSearch:qt,children:rs}),t.jsx(ls,{title:"Reset Filters & Refresh",children:t.jsx(is,{onClick:Kt,sx:{backgroundColor:"#ffffff",border:"1.5px solid #000000",borderRadius:"50%",width:36,height:36,padding:0,"&:hover":{backgroundColor:"#f5f5f5",border:"1.5px solid #000000"},boxShadow:"0 1px 3px rgba(0,0,0,0.12)"},children:t.jsx(cs,{sx:{fontSize:20,color:"#000000"}})})})]})]}),t.jsxs(Q,{sx:{background:"var(--card-bg)",borderRadius:"8px",p:"12px 16px",mb:2,boxShadow:"0px 2px 1px -1px rgba(0,0,0,0.2), 0px 1px 1px 0px rgba(0,0,0,0.14), 0px 1px 3px 0px rgba(0,0,0,0.12)",display:"flex",flexWrap:"wrap",alignItems:"center",gap:1.5},children:[t.jsx(Z,{variant:"subtitle2",sx:{fontWeight:700,color:"var(--primary-color)",mr:1},children:"Filter Details:"}),t.jsx(B,{size:"small",label:`Format: ${T.displayFormatLabel}`,sx:{fontWeight:600,bgcolor:"#f5f5f5"}}),t.jsx(B,{size:"small",label:`View: ${T.viewLabel}`,sx:{fontWeight:600,bgcolor:"#e3f2fd",color:"#1565c0"}}),t.jsx(B,{size:"small",label:`Project: ${T.projectLabel}`,sx:{fontWeight:600,bgcolor:"#f5f5f5"}}),t.jsx(B,{size:"small",label:`Task Type: ${T.taskTypeLabel}`,sx:{fontWeight:600,bgcolor:"#f5f5f5"}}),t.jsx(B,{size:"small",label:`Task: ${T.taskLabel}`,sx:{fontWeight:600,bgcolor:"#f5f5f5"}}),t.jsx(B,{size:"small",label:`Employee: ${T.employeeLabel}`,sx:{fontWeight:600,bgcolor:"#f5f5f5"}}),t.jsx(B,{size:"small",label:`From Date: ${T.fromDateLabel}`,sx:{fontWeight:600,bgcolor:"#e8f5e9",color:"#2e7d32"}}),t.jsx(B,{size:"small",label:`To Date: ${T.toDateLabel}`,sx:{fontWeight:600,bgcolor:"#e8f5e9",color:"#2e7d32"}})]}),t.jsxs("div",{className:"summary-stats",style:{flexWrap:"wrap"},children:[t.jsxs("div",{className:"stat-box",style:{borderLeft:"4px solid #1976d2",background:"#f4f9fd"},children:[t.jsx("div",{className:"stat-title",style:{color:"#1565c0",fontWeight:700},children:"Assigned Records"}),t.jsx("div",{className:"stat-value",style:{color:"#1976d2"},children:U.records})]}),t.jsxs("div",{className:"stat-box",style:{borderLeft:"4px solid #1976d2",background:"#f4f9fd"},children:[t.jsx("div",{className:"stat-title",style:{color:"#1565c0",fontWeight:700},children:"Assigned Duration"}),t.jsx("div",{className:"stat-value",style:{color:"#1976d2",fontSize:U.totalDurationStr.length>8?"2.1rem":"2.5rem"},children:U.totalDurationStr})]}),t.jsxs("div",{className:"stat-box",style:{borderLeft:"4px solid #1976d2",background:"#f4f9fd"},children:[t.jsx("div",{className:"stat-title",style:{color:"#1565c0",fontWeight:700},children:"Assigned Avg Duration/Day"}),t.jsx("div",{className:"stat-value",style:{color:"#1976d2",fontSize:U.avgDurationStr.length>8?"2.1rem":"2.5rem"},children:U.avgDurationStr})]}),t.jsxs("div",{className:"stat-box",style:{borderLeft:"4px solid #2e7d32",background:"#f4fbf5"},children:[t.jsx("div",{className:"stat-title",style:{color:"#2e7d32",fontWeight:700},children:"Executed Records"}),t.jsx("div",{className:"stat-value",style:{color:"#2e7d32"},children:X.records})]}),t.jsxs("div",{className:"stat-box",style:{borderLeft:"4px solid #2e7d32",background:"#f4fbf5"},children:[t.jsx("div",{className:"stat-title",style:{color:"#2e7d32",fontWeight:700},children:"Executed Duration"}),t.jsx("div",{className:"stat-value",style:{color:"#2e7d32",fontSize:X.totalDurationStr.length>8?"2.1rem":"2.5rem"},children:X.totalDurationStr})]}),t.jsxs("div",{className:"stat-box",style:{borderLeft:"4px solid #2e7d32",background:"#f4fbf5"},children:[t.jsx("div",{className:"stat-title",style:{color:"#2e7d32",fontWeight:700},children:"Executed Avg Duration/Day"}),t.jsx("div",{className:"stat-value",style:{color:"#2e7d32",fontSize:X.avgDurationStr.length>8?"2.1rem":"2.5rem"},children:X.avgDurationStr})]}),t.jsxs("div",{className:"stat-box blue",children:[t.jsx("div",{className:"stat-title",children:"project Completed"}),t.jsxs("div",{className:"stat-value",children:[ee.completed,"%"]})]}),t.jsxs("div",{className:"stat-box green",children:[t.jsx("div",{className:"stat-title",children:"project inprocess"}),t.jsxs("div",{className:"stat-value",children:[ee.inprocess,"%"]})]}),t.jsxs("div",{className:"stat-box orange",children:[t.jsx("div",{className:"stat-title",children:"project pending"}),t.jsxs("div",{className:"stat-value",children:[ee.pending,"%"]})]})]}),se&&t.jsx("div",{style:{textAlign:"center",margin:"20px"},children:"Loading..."}),!se&&Ne==="table"&&t.jsx("div",{className:"table-container",children:t.jsxs("table",{children:[w==="Day"&&t.jsxs("thead",{children:[t.jsxs("tr",{children:[t.jsx("th",{className:"bg-default",children:"Date"}),t.jsx("th",{className:"bg-default",children:"Task Name"}),t.jsx("th",{className:"bg-default",children:"Employee"}),t.jsx("th",{className:"bg-assigned text-center",colSpan:4,children:"Assigned Details"}),t.jsx("th",{className:"bg-executed text-center",colSpan:5,children:"Executed Details"})]}),t.jsxs("tr",{children:[t.jsx("th",{className:"bg-default"}),t.jsx("th",{className:"bg-default"}),t.jsx("th",{className:"bg-default"}),t.jsx("th",{className:"bg-assigned border-left",children:"Start Time"}),t.jsx("th",{className:"bg-assigned",children:"End Time"}),t.jsx("th",{className:"bg-assigned",children:"Duration"}),t.jsx("th",{className:"bg-assigned",children:"Status"}),t.jsx("th",{className:"bg-executed border-left",children:"Start Time"}),t.jsx("th",{className:"bg-executed",children:"End Time"}),t.jsx("th",{className:"bg-executed",children:"Duration"}),t.jsx("th",{className:"bg-executed",children:"Status"}),t.jsx("th",{className:"bg-executed",children:"Work Details"})]})]}),t.jsx("tbody",{children:os()})]})}),!se&&Ne==="calendar"&&t.jsx("div",{className:"calendar-container",children:ns()}),Bt&&t.jsx("div",{className:"modal open",onClick:e=>{e.target===e.currentTarget&&st(!1)},children:t.jsxs("div",{className:"modal-content",children:[t.jsx("span",{className:"close-btn",onClick:()=>st(!1),children:"×"}),t.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px",flexWrap:"wrap",marginBottom:"12px"},children:[t.jsxs("h2",{style:{margin:0,fontSize:"1.5rem"},children:["Tasks for ",ce]}),J!==""&&t.jsx(B,{label:`Project: ${T.projectLabel}`,sx:{fontSize:"1.5rem",fontWeight:700,height:"auto",py:.25,bgcolor:"#e3f2fd",color:"#1565c0"}}),H!==""&&t.jsx(B,{label:`Task Type: ${T.taskTypeLabel}`,sx:{fontSize:"1.5rem",fontWeight:700,height:"auto",py:.25,bgcolor:"#e3f2fd",color:"#1565c0"}}),oe!==""&&t.jsx(B,{label:`Task: ${T.taskLabel}`,sx:{fontSize:"1.5rem",fontWeight:700,height:"auto",py:.25,bgcolor:"#e3f2fd",color:"#1565c0"}}),t.jsx(B,{label:`Employee: ${T.employeeLabel}`,sx:{fontSize:"1.5rem",fontWeight:700,height:"auto",py:.25,bgcolor:"#e3f2fd",color:"#1565c0"}}),t.jsx(qe,{variant:"contained",startIcon:t.jsx(wt,{}),onClick:ss,disabled:le.length===0,size:"small",sx:{borderRadius:"20px",textTransform:"none",backgroundColor:"#28a745",flex:"none",height:"36px","&:hover":{backgroundColor:"#218838"}},children:"Excel"}),t.jsx(qe,{variant:"contained",startIcon:t.jsx($t,{}),onClick:as,disabled:le.length===0,size:"small",sx:{borderRadius:"20px",textTransform:"none",backgroundColor:"#dc3545",flex:"none",height:"36px","&:hover":{backgroundColor:"#bb2d3b"}},children:"PDF"})]}),t.jsx("div",{style:{overflowX:"auto"},children:t.jsxs("table",{className:"modal-table",children:[t.jsxs("thead",{children:[t.jsxs("tr",{children:[t.jsx("th",{className:"bg-default",children:"Date"}),t.jsx("th",{className:"bg-default",children:"Task Name"}),t.jsx("th",{className:"bg-default",children:"Employee"}),t.jsx("th",{className:"bg-assigned text-center",colSpan:4,children:"Assigned Details"}),t.jsx("th",{className:"bg-executed text-center",colSpan:5,children:"Executed Details"})]}),t.jsxs("tr",{children:[t.jsx("th",{className:"bg-default"}),t.jsx("th",{className:"bg-default"}),t.jsx("th",{className:"bg-default"}),t.jsx("th",{className:"bg-assigned border-left",children:"Start Time"}),t.jsx("th",{className:"bg-assigned",children:"End Time"}),t.jsx("th",{className:"bg-assigned",children:"Duration"}),t.jsx("th",{className:"bg-assigned",children:"Status"}),t.jsx("th",{className:"bg-executed border-left",children:"Start Time"}),t.jsx("th",{className:"bg-executed",children:"End Time"}),t.jsx("th",{className:"bg-executed",children:"Duration"}),t.jsx("th",{className:"bg-executed",children:"Status"}),t.jsx("th",{className:"bg-executed",children:"Work Details"})]})]}),t.jsx("tbody",{children:le.map(Nt)})]})})]})})]})]})};export{Es as default};
