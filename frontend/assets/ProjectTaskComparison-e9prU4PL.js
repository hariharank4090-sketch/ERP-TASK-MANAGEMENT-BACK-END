import{j as t,B as ee,T as te,n as At,b as qe,bn as Wt,bo as Ft,a0 as ms,I as gs,a2 as fs,t as B,$ as xs,as as Ss}from"./mui-BGyaDXVq.js";import{r as y}from"./vendor-BIUH9fz7.js";import{u as bs,a7 as ys,C as Mt,a8 as _s,a9 as Ts,aa as js,aj as Lt,ac as ks,ae as Ds,N as zt,O as Rt,S as Ee,D as vs,g as Ns}from"./index-8umLNUNb.js";import{u as Ie,w as Ot}from"./xlsx-DMLx_f5p.js";const Es=`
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
`,N=c=>{if(!c)return"";if(typeof c=="string"){const h=c.trim();if(h.length>=10&&/^\d{4}-\d{2}-\d{2}/.test(h))return h.slice(0,10);if(/^\d{2}-\d{2}-\d{4}/.test(h)){const f=h.slice(0,10).split("-");return`${f[2]}-${f[1]}-${f[0]}`}if(/^\d{2}\/\d{2}\/\d{4}/.test(h)){const f=h.slice(0,10).split("/");return`${f[2]}-${f[1]}-${f[0]}`}}try{const h=typeof c=="string"?new Date(c):c;if(isNaN(h.getTime()))return"";const f=h.getFullYear(),S=String(h.getMonth()+1).padStart(2,"0"),j=String(h.getDate()).padStart(2,"0");return`${f}-${S}-${j}`}catch{return""}},Te=c=>{if(!c)return"";const h=N(c);if(!h)return c;const f=h.split("-");return f.length===3?`${f[2]}-${f[1]}-${f[0]}`:c},Fe=c=>{if(!c)return new Date;const f=N(c).split("-");return f.length===3?new Date(parseInt(f[0],10),parseInt(f[1],10)-1,parseInt(f[2],10)):new Date(c)},Qe=(c,h)=>{const f=new Map;for(const S of c){let j="";if(h==="assigned"){const I=S._calendarDate||N(S.Task_Assign_dt||S.Schedule_Sch_Date||S.Sch_Date||S.Schedule_Sch_Start_Date),L=S.Sch_Id!=null?String(S.Sch_Id).trim():"",Y=S.Task_Id!=null?String(S.Task_Id).trim():"",ae=S.Emp_Id!=null?String(S.Emp_Id).trim():"",ne=S.Sch_Time!=null?String(S.Sch_Time).trim():"";j=L!==""&&L!=="0"&&L!=="null"&&L!=="undefined"?`${L}_${Y}_${ae}_${I}`:`${Y}_${ae}_${I}_${ne}`}else j=S.Work_Id?.toString()||`${S.Task_Id}_${S.Emp_Id}_${S.Work_Dt||""}`;f.has(j)||f.set(j,S)}return Array.from(f.values())},Is=c=>{if(!c||typeof c!="string")return null;try{if(c.includes("1970-01-01")||c.includes("1900-01-01")){const h=new Date(c);return isNaN(h.getTime())?null:{hours:h.getUTCHours(),minutes:h.getUTCMinutes(),seconds:h.getUTCSeconds()}}}catch{}return null},pe=c=>{if(!c)return"--:--";try{const h=Is(c);if(h){const S=h.hours>=12?"PM":"AM";return`${h.hours%12||12}:${String(h.minutes).padStart(2,"0")} ${S}`}if(typeof c=="string"&&c.includes(":")){const[S,j]=c.split(":"),I=parseInt(S,10),L=I>=12?"PM":"AM";return`${I%12||12}:${(j??"00").padStart(2,"0")} ${L}`}const f=new Date(c);if(!isNaN(f.getTime()))return f.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",hour12:!0})}catch{}return"--:--"},ut=c=>{if(!c||c==="-"||c==="--:--"||c==="—"||c==="--")return null;try{const h=String(c).trim(),f=h.match(/^(\d{1,2})(?::(\d{2}))?(?::\d{2})?\s*(AM|PM)$/i);if(f){let j=parseInt(f[1],10);const I=f[2]?parseInt(f[2],10):0,L=f[3].toUpperCase();return L==="PM"&&j<12&&(j+=12),L==="AM"&&j===12&&(j=0),{hours:j,minutes:I}}let S=h.match(/T(\d{2}):(\d{2}):(\d{2})/);return S||(S=h.match(/(\d{2}):(\d{2}):(\d{2})/)),S||(S=h.match(/(\d{1,2}):(\d{2})/)),S&&S[1]&&S[2]?{hours:parseInt(S[1],10),minutes:parseInt(S[2],10)}:null}catch{return null}},we=c=>{const h=ut(c);return h?h.hours*60+h.minutes:9999},ht=(c,h)=>{const f=ut(c),S=ut(h);if(!f||!S)return null;const j=f.hours*60+f.minutes;let I=S.hours*60+S.minutes;return I<j&&(I+=1440),I<=j?null:{start:j,end:I}},Vt=c=>{if(c.length<=1)return c;const h=[...c].sort((j,I)=>j.start-I.start||j.end-I.end),f=[];let S=h[0];for(let j=1;j<h.length;j++){const I=h[j];I.start<=S.end?S={start:S.start,end:Math.max(S.end,I.end)}:(f.push(S),S=I)}return f.push(S),f},Me=(c,h)=>c==null||h==null?!1:c==="ALL"||h==="ALL"?!0:Number(c)===Number(h),ws=(c,h)=>{const f=ht(c,h);return f?f.end-f.start:0},Ke=(c,h)=>{if(!c||!h||c==="-"||h==="-"||c==="--:--"||h==="--:--"||c==="—"||h==="—")return"-";try{const f=ws(c,h);if(f===0)return"-";const S=Math.floor(f/60),j=f%60;return S>0?`${S}h ${j>0?`${j}m`:""}`.trim():`${j}m`}catch{return"-"}},pt={0:{bg:"#ffc107",label:"New",color:"#000",class:"chip-new"},1:{bg:"#ffc107",label:"New",color:"#000",class:"chip-new"},2:{bg:"#1976d2",label:"In Progress",color:"#fff",class:"chip-progress"},3:{bg:"#4caf50",label:"Completed",color:"#fff",class:"chip-completed"}},Bt=c=>{const h=String(c??"").toLowerCase();return h==="3"||h==="completed"?{bg:"#4caf50",label:"Completed",color:"#fff",class:"chip-completed"}:h==="2"||h==="pending"?{bg:"#ff9800",label:"Pending",color:"#fff",class:"chip-pending"}:h==="1"||h==="in progress"||h==="inprocess"?{bg:"#1976d2",label:"In Progress",color:"#fff",class:"chip-progress"}:{bg:"#9e9e9e",label:String(c??""),color:"#fff",class:"chip-pending"}},Yt=c=>{if(!c)return"--";let h=c;const f=c.trim();if(f.startsWith('"')&&f.endsWith('"'))try{const S=JSON.parse(f);typeof S=="string"&&(h=S)}catch{}return h.replace(/\\n/g,`
`)},Ht=[],Ue=new Map,Xe=new Map,je=c=>Array.isArray(c)?c:c?.data?.items&&Array.isArray(c.data.items)?c.data.items:c?.data?.data&&Array.isArray(c.data.data)?c.data.data:c?.data&&Array.isArray(c.data)?c.data:c?.items&&Array.isArray(c.items)?c.items:[],Gt=(c,h)=>{const f=Ns();if(f.employees.length===0||f.projects.length===0||f.projectSchedules.length===0||f.projectEmpSchedules.length===0||f.workData.length===0)return null;const S=f.employees,j=new Set(S.map(w=>Number(w.Emp_Id))),I=new Map(S.map(w=>[String(w.Emp_Id),w.Emp_Name])),L=new Map(f.projects.map(w=>[String(w.Project_Id),w.Project_Name])),Y=[];for(const w of f.projectEmpSchedules){const q=N(w.Task_Assign_dt||w.Schedule_Sch_Date||w.Sch_Date||w.Schedule_Sch_Start_Date);(!c||q&&q>=c)&&(!h||q&&q<=h)&&(j.size===0||j.has(Number(w.Emp_Id)))&&Y.push({...w,Emp_Name:w.Emp_Name||I.get(String(w.Emp_Id))||`Employee ${w.Emp_Id}`,Project_Name:w.Project_Name||L.get(String(w.Project_Id||""))||`Project ${w.Project_Id||""}`})}const ae=Qe(Y,"assigned"),ne=[];for(const w of f.workData){const q=N(w.Work_Dt||w.workDate||w.Work_Date);(!c||q&&q>=c)&&(!h||q&&q<=h)&&(j.size===0||j.has(Number(w.Emp_Id)))&&ne.push({...w,Task_Name:w.taskDetails?.Task_Name||w.Task_Name||`Task ${w.Task_Id}`})}const ke=Qe(ne,"executed");return{assignedTasks:ae,executedTasks:ke,scheduleData:f.projectSchedules,employees:S,taskTypes:f.taskTypes,projectsList:f.projects}},Ws=()=>{const{token:c,user:h,currentCompany:f,isSwitchingCompany:S}=bs(),j=f?.companyId??h?.Company_Id??null,I=c?`${c}::${j??"default"}`:"",L=y.useMemo(()=>{const e=N(new Date);return{from:e,to:e,key:`${e}..${e}`}},[]),Y=y.useMemo(()=>{if(!I)return null;const e=Ue.get(I),n=e?.byRange.get(L.key);if(e&&n)return{assignedTasks:n.assignedTasks,executedTasks:n.executedTasks,scheduleData:e.scheduleData,employees:e.employees,taskTypes:e.taskTypes,projectsList:e.projectsList,hasFullData:!0};const o=Gt(L.from,L.to);return o?{...o,hasFullData:!0}:null},[]),[ae,ne]=y.useState(!Y?.hasFullData),[,ke]=y.useState(!1),[w,q]=y.useState(()=>Y?.assignedTasks??[]),[mt,Je]=y.useState(()=>Y?.executedTasks??[]),[Le,gt]=y.useState("Day"),[z,ft]=y.useState(""),[Ze,et]=y.useState(""),[R,tt]=y.useState(""),[K,ze]=y.useState(""),[Re,xt]=y.useState(()=>N(new Date)),[Oe,St]=y.useState(()=>N(new Date)),[Ce,bt]=y.useState("table"),[$e,Ve]=y.useState(()=>Y?.employees??[]),[De,st]=y.useState(()=>Y?.taskTypes??[]),[J,yt]=y.useState(""),[oe,_t]=y.useState(""),[H,Tt]=y.useState(""),[re,jt]=y.useState(""),[U,kt]=y.useState(()=>N(new Date)),[le,Dt]=y.useState(()=>N(new Date)),[C,vt]=y.useState("Day"),[qt,at]=y.useState(!1),[ue,Kt]=y.useState(""),[ie,Ut]=y.useState([]),[Be,nt]=y.useState(()=>Y?.scheduleData??[]),[Pe,Ye]=y.useState(()=>Y?.projectsList??[]),ve=y.useRef(0),be=y.useRef(!0),Nt=y.useRef(!!Y?.hasFullData);y.useEffect(()=>(be.current=!0,()=>{be.current=!1}),[]);const ot=y.useMemo(()=>{const e=new Map,n=new Map;for(const o of Pe)if(o?.Project_Id!=null&&!e.has(Number(o.Project_Id))&&e.set(Number(o.Project_Id),o),o?.Project_Name){const r=String(o.Project_Name).trim().toLowerCase();r&&!n.has(r)&&n.set(r,o)}return{byId:e,byName:n}},[Pe]),rt=y.useCallback(e=>{if(!Pe||Pe.length===0)return!0;const n=e?.Project_Id??e?.project_id??e?.Project_ID??e?.Sch_Project_Id??e?.sch_project_id??e?.taskDetails?.Project_Id??e?.projectDetails?.Project_Id;if(n!=null&&n!==0&&n!==""&&n!=="0"){const r=ot.byId.get(Number(n));if(r){const a=r.Project_Status!==void 0?r.Project_Status:r.IsActive;if(a!=null)return Number(a)===1}}const o=e?.Project_Name??e?.project_name??e?.Project_NAME??e?.Sch_Project_Name??e?.sch_project_name??e?.taskDetails?.Project_Name??e?.projectDetails?.Project_Name;if(o){const r=String(o).trim().toLowerCase(),a=ot.byName.get(r);if(a){const l=a.Project_Status!==void 0?a.Project_Status:a.IsActive;if(l!=null)return Number(l)===1}}return e?.Project_Status!==void 0&&e?.Project_Status!==null?Number(e.Project_Status)===1:e?.Project_IsActive!==void 0&&e?.Project_IsActive!==null?Number(e.Project_IsActive)===1:e?.IsActive!==void 0&&e?.IsActive!==null?Number(e.IsActive)===1:!0},[Pe,ot]),[Xt,lt]=y.useState(!1),He=y.useCallback((e,n,o)=>{const r=N(n)||N(new Date),a=r?Fe(r):new Date,l=new Date(a.getFullYear(),a.getMonth(),a.getDate());if(e==="Week"){const u=new Date(l);u.setDate(l.getDate()-l.getDay());const i=new Date(u);return i.setDate(u.getDate()+6),{fromDate:N(u),toDate:N(i)}}if(e==="Month"){const u=new Date(l.getFullYear(),l.getMonth(),1),i=new Date(l.getFullYear(),l.getMonth()+1,0);return{fromDate:N(u),toDate:N(i)}}if(e==="Over All")return{fromDate:"",toDate:""};const d=N(n)||N(new Date),m=N(o)||d;return{fromDate:d,toDate:m}},[]),ye=y.useCallback(async(e=!1,n,o,r,a=!1)=>{if(!c){ne(!1),ke(!1);return}const l=++ve.current;try{ys(j);const d=r??C,m=n??U,u=o??le,{fromDate:i,toDate:g}=He(d,m,u),D=`${i}..${g}`,b=Ue.get(I);let s=!1;if(!e&&b){const E=b.byRange.get(D);E&&(Ve(b.employees),st(b.taskTypes),nt(b.scheduleData),Ye(b.projectsList),q(E.assignedTasks),Je(E.executedTasks),ne(!1),s=!0)}else if(!e){const E=Gt(i,g);E&&(Ve(E.employees),st(E.taskTypes),nt(E.scheduleData),Ye(E.projectsList),q(E.assignedTasks),Je(E.executedTasks),ne(!1),s=!0)}!a&&!s&&(e?ke(!0):ne(!0)),e&&Xe.delete(I),Xe.has(I)||Xe.set(I,Mt({address:"masters/taskType/",method:"GET",bypassCache:e}).catch(()=>[]));const p={},x={};i&&(p.from_Task_Assign_dt=i),g&&(p.to_Task_Assign_dt=g),i&&(x.fromDate=i),g&&(x.toDate=g);const _=_s(j??void 0,void 0,void 0,e).then(E=>{if(be.current&&ve.current===l){const me=je(E);me.length>0&&Ve(me)}return E}),v=Ts(j??void 0,void 0,void 0,e).then(E=>(be.current&&ve.current===l&&Array.isArray(E)&&E.length>0&&Ye(E),E)).catch(()=>[]),k=!e&&b&&b.scheduleData.length>0?Promise.resolve(b.scheduleData):js().catch(()=>Mt({address:"masters/projectSchedule/",method:"GET"})),P=Xe.get(I),$=async()=>{if(d!=="Week"&&d!=="Month")return je(await Lt(p,j));const E=[],me=new Date(`${i}T00:00:00Z`);for(let Se=i;Se<=g;Se=me.toISOString().slice(0,10))E.push(Se),me.setUTCDate(me.getUTCDate()+1);const Pt=[];for(let Se=0;Se<E.length&&!(!be.current||ve.current!==l);Se+=7){const ps=await Promise.all(E.slice(Se,Se+7).map(async dt=>{const us=await Lt({from_Task_Assign_dt:dt,to_Task_Assign_dt:dt},j);return je(us).map(hs=>({...hs,_calendarDate:dt}))}));Pt.push(...ps.flat())}return Pt},[M,F,V,G,ce,A]=await Promise.all([$(),ks(x,j),k,_,P,v]);if(!be.current||ve.current!==l)return;const he=je(F),de=je(V),Z=je(G),ge=je(ce),fe=Array.isArray(A)?A:[];Ve(Z),st(ge);const Ne=new Set(Z.map(E=>Number(E.Emp_Id))),it=Ne.size>0?M.filter(E=>Ne.has(Number(E.Emp_Id))):M,Ge=Qe(it,"assigned"),ct=(Ne.size>0?he.filter(E=>Ne.has(Number(E.Emp_Id))):he).map(E=>{const me=E.taskDetails?.Task_Name||E.Task_Name||`Task ${E.Task_Id}`;return E.Task_Name===me?E:{...E,Task_Name:me}}),$t=Qe(ct,"executed");let xe=Ue.get(I);xe?(xe.employees=Z,xe.taskTypes=ge,xe.scheduleData=de,xe.projectsList=fe):(xe={employees:Z,taskTypes:ge,scheduleData:de,projectsList:fe,byRange:new Map},Ue.set(I,xe)),xe.byRange.set(D,{assignedTasks:Ge,executedTasks:$t}),q(Ge),Je($t),nt(de),Ye(fe)}catch(d){console.error("Error loading task comparison data:",d)}finally{be.current&&ve.current===l&&(ne(!1),ke(!1))}},[c,j,I,C,U,le,He]),Qt=y.useCallback(()=>{yt(z),_t(Ze),Tt(R),jt(K),kt(Re),Dt(Oe),vt(Le),ye(!1,Re,Oe,Le)},[z,Ze,R,K,Re,Oe,Le,ye]),Jt=y.useCallback(()=>{const e=N(new Date);gt("Day"),ft(""),et(""),tt(""),ze(""),xt(e),St(e),bt("table"),yt(""),_t(""),Tt(""),jt(""),kt(e),Dt(e),vt("Day"),ye(!1,e,e,"Day"),lt(!1)},[ye]);y.useEffect(()=>{S||(Nt.current?(Nt.current=!1,ye(!1,void 0,void 0,void 0,!0)):ye())},[ye,S]);const O=y.useMemo(()=>{const n=C==="Day"||C==="List"&&(!le||U===le)?U:void 0,o=n?N(n):void 0,r=new Map;for(const s of Be||Ht){const p=String(s?.schId??s?.Sch_Id??s?.id??"").trim();p&&!r.has(p)&&r.set(p,s)}const a=[];for(const s of w){if(!rt(s))continue;const p=N(s.Task_Assign_dt||s.Schedule_Sch_Date||s.Sch_Date||s.Schedule_Sch_Start_Date),x=n||s._calendarDate||p,_=s.Sch_Id!=null?String(s.Sch_Id).trim():"",v=_?r.get(_):void 0;Ds(s,v?[v]:Ht,x)||a.push(s)}const l=(()=>{if(!o)return a;const s=new Map;for(const p of a){const x=N(p.Task_Assign_dt||p.Schedule_Sch_Date||p.Sch_Date||p.Schedule_Sch_Start_Date),_=!x||x<=o?o:x,v=p.Sch_Id!=null?String(p.Sch_Id).trim():"",k=p.Task_Id!=null?String(p.Task_Id).trim():"",P=p.Emp_Id!=null?String(p.Emp_Id).trim():"",$=p.Sch_Time!=null?String(p.Sch_Time).trim():"",F=v!==""&&v!=="0"&&v!=="null"&&v!=="undefined"?`${_}_${v}_${k}_${P}`:`${_}_${k}_${P}_${$}`;(!s.get(F)||x===o)&&s.set(F,p)}return Array.from(s.values())})(),d=mt.filter(rt),m=new Map,u=new Map,i=new Map,g=new Map;for(const s of l){m.set(s,[]);const p=N(s.Task_Assign_dt||s.Schedule_Sch_Date||s.Sch_Date||s.Schedule_Sch_Start_Date),x=s._calendarDate||(o&&(!p||p<=o)?o:p);if(!x)continue;const _=String(s.Sch_Id||""),v=String(s.Task_Id||""),k=Number(s.Emp_Id);if(_){const $=`${x}_${k}_${v}_${_}`;u.has($)||u.set($,s);const M=`${x}_${k}_${_}`;g.has(M)||g.set(M,s)}const P=`${x}_${k}_${v}`;i.has(P)||i.set(P,s)}const D=new Set;for(const s of d){const p=N(s.Work_Dt||s.workDate||s.Work_Date);if(!p)continue;const x=String(s.Sch_Id||""),_=String(s.Task_Id||""),v=Number(s.Emp_Id);let k;x&&(k=u.get(`${p}_${v}_${_}_${x}`)),k||(k=i.get(`${p}_${v}_${_}`)),!k&&x&&(k=g.get(`${p}_${v}_${x}`)),k&&(m.get(k).push(s),D.add(s))}const b=[];return l.forEach((s,p)=>{const x=s.Sch_Id!=null&&s.Sch_Id!==""&&s.Sch_Id!=="0"&&s.Sch_Id!=="null"?String(s.Sch_Id).trim():"",_=x?r.get(x)??null:null,v=s.Sch_Time||s.Sch_Est_Start_Time||s.Schedule_Sch_Est_Start_Time||_?.schEstStartTime||_?.Sch_Est_Start_Time||null,k=s.EN_Time||s.Sch_Est_End_Time||s.Schedule_Sch_Est_End_Time||_?.schEstEndTime||_?.Sch_Est_End_Time||null,P=N(s.Task_Assign_dt||s.Schedule_Sch_Date||s.Sch_Date||s.Schedule_Sch_Start_Date),$=s._calendarDate||(o&&(!P||P<=o)?o:P);if(!$)return;const M=String(s.Task_Id||""),F=Number(s.Emp_Id),V=pt[Number(s.Invovled_Stat??0)]??pt[0],G=m.get(s)||[],ce=Ke(v,k);if(G.length===0){const A=`assign_${$}_${M}_${x}_${F}_${s.Id||p}`;b.push({key:A,dateStr:Te($),dateObj:Fe($),taskId:s.Task_Id,schId:s.Sch_Id,taskName:s.taskDetails?.Task_Name||s.Task_Name||`Task ${s.Task_Id}`,empId:s.Emp_Id,empName:s.Emp_Name||"",projectName:s.Project_Name||"",taskTypeId:s.Task_Type_Id||s.taskDetails?.Task_Type_Id||null,taskTypeName:s.Task_Type||s.taskDetails?.Task_Type||"",projectId:s.Project_Id||s.taskDetails?.Project_Id||null,assignedStartTime:pe(v),assignedEndTime:pe(k),assignedDuration:ce,assignedStatus:V.label,assignedStatusClass:V.class,executedStartTime:"-",executedEndTime:"-",executedDuration:"-",executedStatus:"-",executedStatusClass:"",workDetails:"-",rawStartTime:null,rawEndTime:null,rawWorkDate:$,rawAssignedStartTime:v||null,rawAssignedEndTime:k||null,rawAssignedDate:$})}else G.sort((A,he)=>{const de=A.Start_Time||A.Sch_Est_Start_Time||"",Z=he.Start_Time||he.Sch_Est_Start_Time||"";return de.localeCompare(Z)}),G.forEach((A,he)=>{const de=Bt(A.Work_Status),Z=A.Start_Time||A.Sch_Est_Start_Time,fe=!A.End_Time&&(A.Work_Status==="In Progress"||String(A.Work_Status)==="2"||!!A.Start_Time)?null:A.End_Time||A.Sch_Est_End_Time||null,Ne=pe(Z),it=fe?pe(fe):"-",Ge=Yt(A.Work_Done),Ct=Ke(Z,fe),ct=`assign_exec_${$}_${M}_${x}_${F}_${A.Work_Id||he}`;b.push({key:ct,dateStr:Te($),dateObj:Fe($),taskId:s.Task_Id,schId:s.Sch_Id,taskName:s.taskDetails?.Task_Name||s.Task_Name||`Task ${s.Task_Id}`,empId:s.Emp_Id,empName:s.Emp_Name||"",projectName:s.Project_Name||A.Project_Name||"",taskTypeId:s.Task_Type_Id||s.taskDetails?.Task_Type_Id||A.Task_Type_Id||A.taskDetails?.Task_Type_Id||null,taskTypeName:s.Task_Type||s.taskDetails?.Task_Type||A.Task_Type||A.taskDetails?.Task_Type||"",projectId:s.Project_Id||s.taskDetails?.Project_Id||A.Project_Id||A.taskDetails?.Project_Id||null,assignedStartTime:pe(v),assignedEndTime:pe(k),assignedDuration:ce,assignedStatus:V.label,assignedStatusClass:V.class,executedStartTime:Ne,executedEndTime:it,executedDuration:Ct,executedStatus:de.label,executedStatusClass:de.class,workDetails:Ge,rawStartTime:Z,rawEndTime:fe,rawWorkDate:$,rawAssignedStartTime:v||null,rawAssignedEndTime:k||null,rawAssignedDate:$})})}),d.forEach((s,p)=>{if(D.has(s))return;const x=N(s.Work_Dt||s.workDate||s.Work_Date);if(!x)return;const _=r.get(String(s.Sch_Id??"").trim()),v=[s.Ticket_Id,s.Schedule_Ticket_Id,s.ticketId,_?.Ticket_Id,_?.ticketId].some(ge=>Number(ge)>0)||[s.Schedule_Sch_No,s.Sch_No,_?.Sch_No,_?.schNo].some(ge=>/TCK-\d+/i.test(String(ge??""))),k=v&&(_?.Sch_Est_Start_Time||_?.schEstStartTime||s.Sch_Est_Start_Time||s.Schedule_Sch_Est_Start_Time)||null,P=v&&(_?.Sch_Est_End_Time||_?.schEstEndTime||s.Sch_Est_End_Time||s.Schedule_Sch_Est_End_Time)||null,$=v?pt[Number(_?.Sch_Status??_?.schStatus)]:void 0,M=Bt(s.Work_Status),F=s.Start_Time||s.Sch_Est_Start_Time,G=!s.End_Time&&(s.Work_Status==="In Progress"||String(s.Work_Status)==="2"||!!s.Start_Time)?null:s.End_Time||s.Sch_Est_End_Time||null,ce=pe(F),A=G?pe(G):"-",he=Yt(s.Work_Done),de=Ke(F,G),Z=`exec_only_${x}_${s.Task_Id}_${s.Sch_Id}_${s.Emp_Id}_${s.Work_Id||p}`;b.push({key:Z,dateStr:Te(x),dateObj:Fe(x),taskId:s.Task_Id,schId:s.Sch_Id,taskName:s.taskDetails?.Task_Name||s.Task_Name||`Task ${s.Task_Id}`,empId:s.Emp_Id,empName:s.Emp_Name||"",projectName:s.Project_Name||s.taskDetails?.Project_Name||"",taskTypeId:s.Task_Type_Id||s.taskDetails?.Task_Type_Id||null,taskTypeName:s.Task_Type||s.taskDetails?.Task_Type||"",projectId:s.Project_Id||s.taskDetails?.Project_Id||null,assignedStartTime:k?pe(k):"-",assignedEndTime:P?pe(P):"-",assignedDuration:k&&P?Ke(k,P):"-",assignedStatus:$?.label??"-",assignedStatusClass:$?.class??"",executedStartTime:ce,executedEndTime:A,executedDuration:de,executedStatus:M.label,executedStatusClass:M.class,workDetails:he,rawStartTime:F,rawEndTime:G,rawWorkDate:x,rawAssignedStartTime:k,rawAssignedEndTime:P,rawAssignedDate:k||P?x:null})}),b.sort((s,p)=>{const x=p.dateObj.getTime()-s.dateObj.getTime();if(x!==0)return x;const _=s.assignedStartTime!=="-"&&s.assignedStartTime!=="--:--",v=p.assignedStartTime!=="-"&&p.assignedStartTime!=="--:--",k=we(_?s.assignedStartTime:s.executedStartTime),P=we(v?p.assignedStartTime:p.executedStartTime);if(k!==9999&&P!==9999&&k!==P)return k-P;if(k===9999)return 1;if(P===9999)return-1;const $=s.assignedEndTime!=="-"&&s.assignedEndTime!=="--:--",M=p.assignedEndTime!=="-"&&p.assignedEndTime!=="--:--",F=we($?s.assignedEndTime:s.executedEndTime),V=we(M?p.assignedEndTime:p.executedEndTime);if(F!==9999&&V!==9999&&F!==V)return F-V;const G=we(s.executedStartTime),ce=we(p.executedStartTime);return G!==9999&&ce!==9999&&G!==ce?G-ce:0})},[w,mt,Be,rt,C,U,le]),Zt=y.useMemo(()=>{const e=new Set;return O.forEach(n=>{let o=!0;R!==""&&(o=Me(n.taskTypeId,R)||String(n.taskTypeName).toLowerCase()===String(R).toLowerCase());let r=!0;K!==""&&(r=String(n.taskId)===K),o&&r&&n.projectName&&e.add(n.projectName)}),Array.from(e)},[O,R,K]),Ae=y.useMemo(()=>{if(!z)return null;const e=O.find(n=>n.projectName===z);return e?e.projectId:null},[z,O]),es=y.useMemo(()=>{const e=new Set;O.forEach(o=>{let r=!0;z!==""&&(r=o.projectName===z);let a=!0;K!==""&&(a=String(o.taskId)===K),r&&a&&(o.taskTypeId&&e.add(String(o.taskTypeId)),o.taskTypeName&&e.add(String(o.taskTypeName).toLowerCase()))});let n=De.filter(o=>Ae&&String(o.Project_Id)!==String(Ae)?!1:e.has(String(o.Task_Type_Id))||e.has(String(o.Task_Type).toLowerCase()));return n.length===0&&(Ae?n=De.filter(o=>String(o.Project_Id)===String(Ae)):n=De),n.map(o=>({label:o.Task_Type,value:String(o.Task_Type_Id)}))},[O,z,K,De,Ae]),ts=y.useMemo(()=>{const e=new Set;return O.forEach(n=>{let o=!0;z!==""&&(o=n.projectName===z);let r=!0;R!==""&&(r=Me(n.taskTypeId,R)||String(n.taskTypeName).toLowerCase()===String(R).toLowerCase());let a=!0;K!==""&&(a=String(n.taskId)===K),o&&r&&a&&e.add(n.empId.toString())}),z===""&&R===""&&K===""?$e:$e.filter(n=>e.has(n.Emp_Id?.toString()))},[$e,z,R,K,O]),ss=y.useMemo(()=>{const e=new Map;return O.forEach(n=>{let o=!0;z!==""&&(o=n.projectName===z);let r=!0;R!==""&&(r=Me(n.taskTypeId,R)||String(n.taskTypeName).toLowerCase()===String(R).toLowerCase()),o&&r&&n.taskId&&n.taskName&&e.set(String(n.taskId),n.taskName)}),Array.from(e.entries()).map(([n,o])=>({value:n,label:o}))},[O,z,R]),Et=y.useCallback(()=>{const e=U?Fe(U):new Date,n=new Date(e.getFullYear(),e.getMonth(),e.getDate()),o=new Date(n);o.setDate(n.getDate()-n.getDay());const r=new Date(o);r.setDate(o.getDate()+6);const a=new Date(n.getFullYear(),n.getMonth(),1),l=new Date(n.getFullYear(),n.getMonth()+1,0);return{today:n,startOfWeek:o,endOfWeek:r,startOfMonth:a,endOfMonth:l}},[U]),W=y.useMemo(()=>{const{startOfWeek:e,endOfWeek:n,startOfMonth:o,endOfMonth:r}=Et();return O.filter(a=>{let l=!0;const d=N(a.dateObj);if(C==="Day"){const D=N(U),b=N(le)||D;D&&d<D&&(l=!1),b&&d>b&&(l=!1)}else if(C==="List"){const D=N(U),b=N(le)||D;D&&d<D&&(l=!1),b&&d>b&&(l=!1)}else if(C==="Week"){const D=N(e),b=N(n);D&&d<D&&(l=!1),b&&d>b&&(l=!1)}else if(C==="Month"){const D=N(o),b=N(r);D&&d<D&&(l=!1),b&&d>b&&(l=!1)}else C==="Over All"&&(l=!0);let m=!0;J!==""&&(m=a.projectName===J);let u=!0;oe!==""&&(u=a.empId.toString()===oe.toString());let i=!0;H!==""&&(i=Me(a.taskTypeId,H)||String(a.taskTypeName).toLowerCase()===String(H).toLowerCase());let g=!0;return re!==""&&(g=String(a.taskId)===re),l&&m&&u&&i&&g})},[O,C,J,oe,U,le,H,re]),se=y.useMemo(()=>{let e=0,n=0,o=0,r=Be;J!==""&&(r=r.filter(l=>l.Project_Name===J||l.projectName===J));const a=r.length;return r.forEach(l=>{const d=Number(l.schStatus||l.Sch_Status);d===3?e++:d===1?n++:d===2&&o++}),a===0?{completed:0,inprocess:0,pending:0}:{completed:Math.round(e/a*100),inprocess:Math.round(n/a*100),pending:Math.round(o/a*100)}},[Be,J]),X=y.useMemo(()=>{const e=new Set,n=new Map,o=new Set;let r=0;W.forEach(s=>{if(s.assignedStartTime==="-"&&s.assignedEndTime==="-")return;const p=`${s.dateStr}_${s.taskId}_${s.schId||""}_${s.empId}`;if(e.has(p))return;e.add(p),r++;const x=N(s.rawAssignedDate||s.dateObj)||s.dateStr;x&&o.add(x);const _=ht(s.rawAssignedStartTime||s.assignedStartTime,s.rawAssignedEndTime||s.assignedEndTime);if(_){const v=`${x}_${s.empId||s.empName||"default"}`;n.has(v)||n.set(v,[]),n.get(v).push(_)}});let a=0;n.forEach(s=>{Vt(s).forEach(x=>{a+=x.end-x.start})});const l=o.size||1,d=Math.round(a/l);let m="0m";const u=Math.floor(d/60),i=d%60;u>0?m=`${u}h ${i>0?`${i}m`:""}`.trim():i>0&&(m=`${i}m`);let g="0m";const D=Math.floor(a/60),b=a%60;return D>0?g=`${D}h ${b>0?`${b}m`:""}`.trim():b>0&&(g=`${b}m`),{records:r,totalMinutes:a,totalDurationStr:g,avgDurationStr:m,daysCount:l}},[W]),Q=y.useMemo(()=>{const e=new Set,n=new Map,o=new Set;let r=0;W.forEach(s=>{if(s.executedStartTime==="-"&&s.executedEndTime==="-"||s.key&&e.has(s.key))return;s.key&&e.add(s.key),r++;const p=N(s.rawWorkDate||s.dateObj)||s.dateStr;p&&o.add(p);const x=ht(s.rawStartTime||s.executedStartTime,s.rawEndTime||s.executedEndTime);if(x){const _=`${p}_${s.empId||s.empName||"default"}`;n.has(_)||n.set(_,[]),n.get(_).push(x)}});let a=0;n.forEach(s=>{Vt(s).forEach(x=>{a+=x.end-x.start})});const l=o.size||1,d=Math.round(a/l);let m="0m";const u=Math.floor(d/60),i=d%60;u>0?m=`${u}h ${i>0?`${i}m`:""}`.trim():i>0&&(m=`${i}m`);let g="0m";const D=Math.floor(a/60),b=a%60;return D>0?g=`${D}h ${b>0?`${b}m`:""}`.trim():b>0&&(g=`${b}m`),{records:r,totalMinutes:a,totalDurationStr:g,avgDurationStr:m,daysCount:l}},[W]),_e=(e,n)=>{Kt(e),Ut(n),at(!0)},T=y.useMemo(()=>{const{fromDate:e,toDate:n}=He(C,U,le),o=J||"All Projects";let r="All Task Types";if(H!==""){const d=De.find(u=>String(u.Task_Type_Id)===String(H)||String(u.Task_Type).toLowerCase()===String(H).toLowerCase()),m=O.find(u=>Me(u.taskTypeId,H)||String(u.taskTypeName).toLowerCase()===String(H).toLowerCase());r=d?.Task_Type||m?.taskTypeName||H}let a="All Tasks";re!==""&&(a=O.find(m=>String(m.taskId)===String(re))?.taskName||re);let l="All Employees";if(oe!==""){const d=$e.find(u=>String(u.Emp_Id)===String(oe)),m=O.find(u=>String(u.empId)===String(oe));l=d?.Emp_Name||m?.empName||oe}return{displayFormatLabel:Ce==="table"?"Table View":"Calendar View",viewLabel:C,projectLabel:o,taskTypeLabel:r,taskLabel:a,employeeLabel:l,fromDateLabel:e?Te(e):"All",toDateLabel:n?Te(n):"All"}},[C,U,le,J,H,re,oe,Ce,De,$e,O,He]),We=y.useMemo(()=>{const e=new Map;return W.forEach(n=>{e.has(n.dateStr)||e.set(n.dateStr,[]),e.get(n.dateStr).push(n)}),Array.from(e.entries()).map(([n,o])=>{let r=0,a=0,l=0;o.forEach(u=>{let i=u.executedStatus;(i==="-"||i==="--"||i==="")&&(i=u.assignedStatus),i=i.toLowerCase(),i.includes("completed")?r++:i.includes("in progress")?a++:i.includes("pending")&&l++});const d=r+l+a,m=d===0?0:Math.round(r/d*100);return{dateStr:n,totalTasks:o.length,completed:r,pending:l,inProgress:a,progressPct:m,rows:o}})},[W]),as=y.useCallback(()=>{if(W.length===0)return;const e=[["Project Task Comparison Report"],["View",T.viewLabel,"Display Format",T.displayFormatLabel,"From Date",T.fromDateLabel,"To Date",T.toDateLabel],["Project",T.projectLabel,"Task Type",T.taskTypeLabel,"Task",T.taskLabel,"Employee",T.employeeLabel],["Assigned Records",X.records,"Assigned Duration",X.totalDurationStr,"Assigned Avg Duration/Day",X.avgDurationStr,"Executed Records",Q.records,"Executed Duration",Q.totalDurationStr,"Executed Avg Duration/Day",Q.avgDurationStr,"Project Completed",`${se.completed}%`,"Project Inprocess",`${se.inprocess}%`,"Project Pending",`${se.pending}%`],[]];C!=="Day"&&(e.push([`${C} View - Date Summary`]),e.push(["Date","Total Tasks","Completed","Pending","In Progress","Progress (%)"]),We.forEach(r=>{e.push([r.dateStr,r.totalTasks,r.completed,r.pending,r.inProgress,`${r.progressPct}%`])}),e.push([])),e.push(["S.No","Date","Project","Task Type","Task Name","Employee","Assigned Start Time","Assigned End Time","Assigned Duration","Assigned Status","Executed Start Time","Executed End Time","Executed Duration","Executed Status","Work Details"]),W.forEach((r,a)=>{e.push([a+1,r.dateStr,r.projectName||"-",r.taskTypeName||"-",r.taskName,r.empName||"-",r.assignedStartTime,r.assignedEndTime,r.assignedDuration,r.assignedStatus,r.executedStartTime,r.executedEndTime,r.executedDuration,r.executedStatus,r.workDetails])});const n=Ie.aoa_to_sheet(e);n["!cols"]=[{wch:8},{wch:14},{wch:24},{wch:20},{wch:32},{wch:22},{wch:18},{wch:18},{wch:16},{wch:16},{wch:18},{wch:18},{wch:16},{wch:16},{wch:40}];const o=Ie.book_new();Ie.book_append_sheet(o,n,`${C}_Comparison`),Ot(o,`Project_Task_Comparison_${C}_${T.fromDateLabel}_to_${T.toDateLabel}.xlsx`)},[W,T,se,oe,X,Q,C,We]),ns=(e,n)=>{const o=n||"",r=(e||"").toLowerCase();return o==="chip-completed"||r.includes("completed")?{bg:[76,175,80],text:[255,255,255]}:o==="chip-progress"||r.includes("in progress")?{bg:[25,118,210],text:[255,255,255]}:o==="chip-pending"||r.includes("pending")?{bg:[255,152,0],text:[255,255,255]}:o==="chip-new"||r.includes("new")?{bg:[255,193,7],text:[0,0,0]}:null},It=(e,n,o,r=10)=>{Rt(e,{head:[[{content:"Date",styles:{fillColor:[245,245,245],textColor:[33,33,33]}},{content:"Task Name",styles:{fillColor:[245,245,245],textColor:[33,33,33]}},{content:"Employee",styles:{fillColor:[245,245,245],textColor:[33,33,33]}},{content:"Assigned Details",colSpan:4,styles:{halign:"center",fillColor:[227,242,253],textColor:[33,33,33]}},{content:"Executed Details",colSpan:5,styles:{halign:"center",fillColor:[232,245,233],textColor:[33,33,33]}}],[{content:"",styles:{fillColor:[245,245,245],textColor:[33,33,33]}},{content:"",styles:{fillColor:[245,245,245],textColor:[33,33,33]}},{content:"",styles:{fillColor:[245,245,245],textColor:[33,33,33]}},{content:"Start Time",styles:{fillColor:[227,242,253],textColor:[33,33,33]}},{content:"End Time",styles:{fillColor:[227,242,253],textColor:[33,33,33]}},{content:"Duration",styles:{fillColor:[227,242,253],textColor:[33,33,33]}},{content:"Status",styles:{fillColor:[227,242,253],textColor:[33,33,33]}},{content:"Start Time",styles:{fillColor:[232,245,233],textColor:[33,33,33]}},{content:"End Time",styles:{fillColor:[232,245,233],textColor:[33,33,33]}},{content:"Duration",styles:{fillColor:[232,245,233],textColor:[33,33,33]}},{content:"Status",styles:{fillColor:[232,245,233],textColor:[33,33,33]}},{content:"Work Details",styles:{fillColor:[232,245,233],textColor:[33,33,33]}}]],body:n.map(a=>[a.dateStr,a.taskName,a.empName||"-",a.assignedStartTime,a.assignedEndTime,a.assignedDuration,a.assignedStatus!=="-"&&a.assignedStatus!=="--"?a.assignedStatus:"-",a.executedStartTime,a.executedEndTime,a.executedDuration,a.executedStatus!=="-"?a.executedStatus:"-",a.workDetails]),startY:o,theme:"grid",styles:{fontSize:8,cellPadding:2.2,overflow:"linebreak",fillColor:[255,255,255],textColor:[33,33,33],lineColor:[224,224,224],lineWidth:.25,valign:"middle"},headStyles:{fontStyle:"bold",lineColor:[204,204,204],lineWidth:.3},columnStyles:{0:{cellWidth:20},1:{cellWidth:38},2:{cellWidth:26},3:{cellWidth:15},4:{cellWidth:15},5:{cellWidth:16},6:{cellWidth:20},7:{cellWidth:15},8:{cellWidth:15},9:{cellWidth:16},10:{cellWidth:20},11:{cellWidth:61}},didDrawCell:a=>{if(a.section==="body"&&(a.column.index===6||a.column.index===10)){const l=n[a.row.index];if(!l)return;const d=a.column.index===6,m=d?l.assignedStatus:l.executedStatus,u=d?l.assignedStatusClass:l.executedStatusClass;if(!m||m==="-"||m==="--")return;const i=ns(m,u);if(!i)return;const g=a.cell;e.setFillColor(255,255,255),e.rect(g.x+.3,g.y+.3,g.width-.6,g.height-.6,"F"),e.setFont("helvetica","bold"),e.setFontSize(7);const D=e.getTextWidth(m),b=Math.min(g.width-2,D+5),s=4.8,p=g.x+(g.width-b)/2,x=g.y+(g.height-s)/2;e.setFillColor(i.bg[0],i.bg[1],i.bg[2]),e.roundedRect(p,x,b,s,2,2,"F"),e.setTextColor(i.text[0],i.text[1],i.text[2]),e.text(m,p+b/2,x+3.3,{align:"center"})}},margin:{left:r,right:r,bottom:12}})},os=y.useCallback(()=>{if(W.length===0)return;const e=new zt({orientation:"landscape"}),n=e.internal.pageSize.getWidth(),o=10,r=n-o*2;let l=(()=>{e.setFont("helvetica","bold"),e.setFontSize(14),e.setTextColor(25,118,210),e.text("Project Task Comparison",o,12);const d=16,m=14;e.setFillColor(255,255,255),e.setDrawColor(224,224,224),e.roundedRect(o,d,r,m,2,2,"FD"),e.setFont("helvetica","bold"),e.setFontSize(8.5),e.setTextColor(25,118,210),e.text("Filter Details:",o+3,d+5.5);const u=(k,P,$,M,F)=>{e.setFont("helvetica","bold"),e.setFontSize(7.5);const V=e.getTextWidth(k)+5;return e.setFillColor(M[0],M[1],M[2]),e.roundedRect(P,$,V,4.8,1.8,1.8,"F"),e.setTextColor(F[0],F[1],F[2]),e.text(k,P+2.5,$+3.4),P+V+2.5};let i=o+26;const g=d+2;i=u(`Format: ${T.displayFormatLabel}`,i,g,[245,245,245],[33,33,33]),i=u(`View: ${T.viewLabel}`,i,g,[227,242,253],[21,101,192]),i=u(`Project: ${T.projectLabel}`,i,g,[245,245,245],[33,33,33]),i=u(`Task Type: ${T.taskTypeLabel}`,i,g,[245,245,245],[33,33,33]),u(`Task: ${T.taskLabel}`,i,g,[245,245,245],[33,33,33]);let D=o+26;const b=d+7.8;D=u(`Employee: ${T.employeeLabel}`,D,b,[245,245,245],[33,33,33]),D=u(`From Date: ${T.fromDateLabel}`,D,b,[232,245,233],[46,125,50]),u(`To Date: ${T.toDateLabel}`,D,b,[232,245,233],[46,125,50]);const s=[{title:"Assigned Records",value:String(X.records),color:[25,118,210]},{title:"Assigned Duration",value:X.totalDurationStr,color:[25,118,210]},{title:"Assigned Avg/Day",value:X.avgDurationStr,color:[25,118,210]},{title:"Executed Records",value:String(Q.records),color:[46,125,50]},{title:"Executed Duration",value:Q.totalDurationStr,color:[46,125,50]},{title:"Executed Avg/Day",value:Q.avgDurationStr,color:[46,125,50]},{title:"Project Completed",value:`${se.completed}%`,color:[25,118,210]},{title:"Project Inprocess",value:`${se.inprocess}%`,color:[76,175,80]},{title:"Project Pending",value:`${se.pending}%`,color:[255,152,0]}],p=d+m+3,x=16,_=3,v=(r-_*(s.length-1))/s.length;return s.forEach((k,P)=>{const $=o+P*(v+_);e.setFillColor(255,255,255),e.setDrawColor(224,224,224),e.roundedRect($,p,v,x,2.5,2.5,"FD"),e.setFont("helvetica","normal"),e.setFontSize(8),e.setTextColor(110,110,110),e.text(k.title,$+v/2,p+5.5,{align:"center"}),e.setFont("helvetica","bold"),e.setFontSize(13),e.setTextColor(k.color[0],k.color[1],k.color[2]),e.text(k.value,$+v/2,p+12.8,{align:"center"})}),p+x+4})();C!=="Day"&&(Rt(e,{head:[["Date",`${C} View Summary (Click to View All)`]],body:We.map(d=>[d.dateStr,`Total Tasks: ${d.totalTasks}     |     Completed (${d.completed})     Pending (${d.pending})     In Progress (${d.inProgress})     |     Progress: ${d.progressPct}%`]),startY:l,theme:"grid",styles:{fontSize:8.5,cellPadding:3,fillColor:[240,248,255],textColor:[33,33,33],fontStyle:"bold",lineColor:[224,224,224],lineWidth:.25},headStyles:{fillColor:[245,245,245],textColor:[33,33,33],fontStyle:"bold"},columnStyles:{0:{cellWidth:32}},didDrawCell:d=>{if(d.section==="body"&&d.column.index===1){const m=We[d.row.index];if(!m)return;const u=d.cell;e.setFillColor(240,248,255),e.rect(u.x+.3,u.y+.3,u.width-.6,u.height-.6,"F");const i=u.y+u.height/2;let g=u.x+6;e.setFont("helvetica","bold"),e.setFontSize(8.5),e.setTextColor(33,33,33);const D=`Total Tasks: ${m.totalTasks}`;e.text(D,g,i+1),g+=e.getTextWidth(D)+8;const b=(x,_)=>{e.setFont("helvetica","bold"),e.setFontSize(7.5);const v=e.getTextWidth(x)+5;e.setFillColor(_[0],_[1],_[2]),e.roundedRect(g,i-2.4,v,4.8,2,2,"F"),e.setTextColor(255,255,255),e.text(x,g+2.5,i+.9),g+=v+3};b(`Completed (${m.completed})`,[46,125,50]),b(`Pending (${m.pending})`,[237,108,2]),b(`In Progress (${m.inProgress})`,[2,136,209]),g+=6,e.setFont("helvetica","normal"),e.setFontSize(7),e.setTextColor(33,33,33),e.text(`${m.progressPct}%`,g,i-.8);const s=35,p=2.2;e.setFillColor(187,222,251),e.roundedRect(g,i+.3,s,p,1,1,"F"),m.progressPct>0&&(e.setFillColor(25,118,210),e.roundedRect(g,i+.3,s*m.progressPct/100,p,1,1,"F")),g+=s+8,e.setFont("helvetica","normal"),e.setFontSize(7.5),e.setTextColor(25,118,210),e.text("(Click to View All)",g,i+1)}},margin:{left:o,right:o}}),l=(e.lastAutoTable?.finalY||l)+5),It(e,W,l,o),e.save(`Project_Task_Comparison_${C}_${T.fromDateLabel}_to_${T.toDateLabel}.pdf`)},[W,T,oe,X,Q,se,C,We]),rs=y.useCallback(()=>{if(ie.length===0)return;const e=[[`Tasks for ${ue} - Employee: ${T.employeeLabel}`],["Date",ue,"Employee",T.employeeLabel,"Project",T.projectLabel,"Task Type",T.taskTypeLabel,"Task",T.taskLabel,"Total Tasks",ie.length],[],["S.No","Date","Task Name","Employee","Assigned Start Time","Assigned End Time","Assigned Duration","Assigned Status","Executed Start Time","Executed End Time","Executed Duration","Executed Status","Work Details"]];ie.forEach((r,a)=>{e.push([a+1,r.dateStr,r.taskName,r.empName||"-",r.assignedStartTime,r.assignedEndTime,r.assignedDuration,r.assignedStatus,r.executedStartTime,r.executedEndTime,r.executedDuration,r.executedStatus,r.workDetails])});const n=Ie.aoa_to_sheet(e);n["!cols"]=[{wch:8},{wch:14},{wch:32},{wch:22},{wch:18},{wch:18},{wch:16},{wch:16},{wch:18},{wch:18},{wch:16},{wch:16},{wch:40}];const o=Ie.book_new();Ie.book_append_sheet(o,n,`Tasks_${ue}`),Ot(o,`Tasks_for_${ue}_${T.employeeLabel}.xlsx`)},[ie,ue,T]),ls=y.useCallback(()=>{if(ie.length===0)return;const e=new zt({orientation:"landscape"}),n=e.internal.pageSize.getWidth(),o=10,r=n-o,a=12;let l=o,d=a;e.setFont("helvetica","bold"),e.setFontSize(14),e.setTextColor(33,33,33);const m=`Tasks for ${ue}`;e.text(m,l,d+5.5),l+=e.getTextWidth(m)+6;const u=g=>{e.setFont("helvetica","bold"),e.setFontSize(8.5);const b=e.getTextWidth(g)+8,s=6;l+b>r&&(l=o,d+=8),e.setFillColor(227,242,253),e.roundedRect(l,d,b,s,2,2,"F"),e.setTextColor(21,101,192),e.text(g,l+4,d+4.2),l+=b+4};J!==""&&u(`Project: ${T.projectLabel}`),H!==""&&u(`Task Type: ${T.taskTypeLabel}`),re!==""&&u(`Task: ${T.taskLabel}`),u(`Employee: ${T.employeeLabel}`);const i=Math.max(d+10,22);It(e,ie,i,o),e.save(`Tasks_for_${ue}_${T.employeeLabel}.pdf`)},[ie,ue,T,J,H,re]),is=()=>{const{startOfWeek:e,startOfMonth:n}=Et(),o=new Map;W.forEach(a=>{o.has(a.dateStr)||o.set(a.dateStr,[]),o.get(a.dateStr).push(a)});const r=a=>{let l=a.executedStatus;return(l==="-"||l==="--"||l==="")&&(l=a.assignedStatus),l=l.toLowerCase(),l.includes("completed")?"completed":l.includes("in progress")?"in-progress":l.includes("pending")?"pending":"none"};if(C==="Day")return W.length===0?t.jsx("div",{style:{padding:16,textAlign:"center",color:"#757575"},children:"No tasks found."}):t.jsx("div",{className:"calendar-list-view",children:W.map(a=>{const l=r(a),d=l==="completed"?"chip-completed":l==="in-progress"?"chip-progress":"chip-pending",m=a.executedStatus!=="-"&&a.executedStatus!=="--"&&a.executedStatus!==""?a.executedStatus:a.assignedStatus;return t.jsxs("div",{className:"calendar-list-item",onClick:()=>_e(a.dateStr,[a]),style:{cursor:"pointer"},children:[t.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"4px"},children:[t.jsx("strong",{style:{color:"var(--primary-color)",fontSize:"1.1rem"},children:a.taskName}),t.jsxs("span",{style:{color:"#757575",fontSize:"0.85rem"},children:["Project: ",a.projectName," | Employee: ",a.empName," | Date: ",a.dateStr]})]}),t.jsx("div",{children:t.jsx("span",{className:`chip ${d}`,children:m})})]},a.key)})});if(C==="List"||C==="Over All")return W.length===0?t.jsx("div",{style:{padding:16,textAlign:"center",color:"#757575"},children:"No tasks found."}):t.jsx("div",{className:"calendar-list-view",children:Array.from(o.entries()).map(([a,l])=>{let d=0,m=0,u=0;return l.forEach(i=>{const g=r(i);g==="completed"?d++:g==="in-progress"?m++:g==="pending"&&u++}),t.jsxs("div",{className:"calendar-list-item",style:{cursor:"pointer"},onClick:()=>_e(a,l),children:[t.jsxs("div",{children:[t.jsx("strong",{style:{color:"var(--primary-color)",fontSize:"1.1rem"},children:a}),t.jsxs("span",{style:{color:"#757575",fontSize:"0.85rem",marginLeft:8},children:["Total Tasks: ",l.length]})]}),t.jsxs("div",{style:{display:"flex",gap:16,alignItems:"center"},children:[d>0&&t.jsxs("span",{className:"chip chip-completed",children:["Completed: ",d]}),m>0&&t.jsxs("span",{className:"chip chip-progress",children:["In Process: ",m]}),u>0&&t.jsxs("span",{className:"chip chip-pending",children:["Pending: ",u]})]})]},a)})});if(C==="Week"){const a=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],l=[];for(let d=0;d<7;d++){const m=new Date(e);m.setDate(e.getDate()+d);const u=Te(N(m)),i=o.get(u)||[];let g=0,D=0,b=0;i.forEach(s=>{const p=r(s);p==="completed"?g++:p==="in-progress"?D++:p==="pending"&&b++}),l.push(t.jsxs("div",{className:`calendar-cell ${i.length===0?"empty":""}`,style:i.length>0?{cursor:"pointer"}:{},onClick:()=>{i.length>0&&_e(u,i)},children:[t.jsx("div",{className:"date-label",children:u}),i.length>0&&t.jsxs("div",{style:{fontSize:"0.7rem",marginBottom:6,display:"flex",gap:4,flexWrap:"wrap"},children:[t.jsxs("span",{style:{background:"var(--completed-color)",color:"#1e4620",padding:"2px 4px",borderRadius:3,fontWeight:"bold"},children:["Completed: ",g]}),t.jsxs("span",{style:{background:"var(--inprocess-color)",color:"#004085",padding:"2px 4px",borderRadius:3,fontWeight:"bold"},children:["In Process: ",D]}),t.jsxs("span",{style:{background:"var(--pending-color)",color:"#856404",padding:"2px 4px",borderRadius:3,fontWeight:"bold"},children:["Pending: ",b]})]}),i.map(s=>t.jsx("div",{className:`calendar-task ${r(s)}`,title:s.taskName,onClick:p=>{p.stopPropagation(),_e(u,[s])},children:s.taskName},s.key))]},d))}return t.jsxs(t.Fragment,{children:[t.jsx("div",{className:"calendar-header",children:a.map(d=>t.jsx("div",{children:d},d))}),t.jsx("div",{className:"calendar-grid",children:l})]})}else if(C==="Month"){const a=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],l=new Date(n);l.setDate(1-n.getDay());const d=[];for(let m=0;m<35;m++){const u=new Date(l);u.setDate(l.getDate()+m);const i=Te(N(u)),g=o.get(i)||[],D=u.getMonth()!==n.getMonth();let b=0,s=0,p=0;g.forEach(x=>{const _=r(x);_==="completed"?b++:_==="in-progress"?s++:_==="pending"&&p++}),d.push(t.jsxs("div",{className:`calendar-cell ${g.length===0?"empty":""}`,style:{opacity:D?.5:1,cursor:g.length>0?"pointer":"default"},onClick:()=>{g.length>0&&_e(i,g)},children:[t.jsx("div",{className:"date-label",children:u.getDate()}),g.length>0&&t.jsxs("div",{style:{fontSize:"0.7rem",marginBottom:6,display:"flex",gap:4,flexWrap:"wrap"},children:[t.jsxs("span",{style:{background:"var(--completed-color)",color:"#1e4620",padding:"2px 4px",borderRadius:3,fontWeight:"bold"},children:["Completed: ",b]}),t.jsxs("span",{style:{background:"var(--inprocess-color)",color:"#004085",padding:"2px 4px",borderRadius:3,fontWeight:"bold"},children:["In Process: ",s]}),t.jsxs("span",{style:{background:"var(--pending-color)",color:"#856404",padding:"2px 4px",borderRadius:3,fontWeight:"bold"},children:["Pending: ",p]})]}),g.map(x=>t.jsx("div",{className:`calendar-task ${r(x)}`,title:x.taskName,onClick:_=>{_.stopPropagation(),_e(i,[x])},children:x.taskName},x.key))]},m))}return t.jsxs(t.Fragment,{children:[t.jsx("div",{className:"calendar-header",children:a.map(m=>t.jsx("div",{children:m},m))}),t.jsx("div",{className:"calendar-grid",children:d})]})}return null},wt=e=>t.jsxs("tr",{children:[t.jsx("td",{children:e.dateStr}),t.jsx("td",{className:"task-name-cell",title:e.taskName,children:e.taskName}),t.jsx("td",{children:e.empName}),t.jsx("td",{className:"border-left",children:e.assignedStartTime}),t.jsx("td",{children:e.assignedEndTime}),t.jsx("td",{children:e.assignedDuration}),t.jsx("td",{children:e.assignedStatus!=="-"&&e.assignedStatus!=="--"?t.jsx("span",{className:`chip ${e.assignedStatusClass}`,children:e.assignedStatus}):"-"}),t.jsx("td",{className:"border-left",children:e.executedStartTime}),t.jsx("td",{children:e.executedEndTime}),t.jsx("td",{children:e.executedDuration}),t.jsx("td",{children:e.executedStatus!=="-"?t.jsx("span",{className:`chip ${e.executedStatusClass}`,children:e.executedStatus}):"-"}),t.jsx("td",{className:"work-details",title:e.workDetails,children:e.workDetails})]},e.key),cs=()=>{if(C==="Day")return W.map(wt);const e=new Map;return W.forEach(n=>{e.has(n.dateStr)||e.set(n.dateStr,[]),e.get(n.dateStr).push(n)}),Array.from(e.entries()).map(([n,o])=>{let r=0,a=0,l=0;o.forEach(u=>{let i=u.executedStatus;(i==="-"||i==="--"||i==="")&&(i=u.assignedStatus),i=i.toLowerCase(),i.includes("completed")?r++:i.includes("in progress")?a++:i.includes("pending")&&l++});const d=r+l+a,m=d===0?0:Math.round(r/d*100);return t.jsxs("tr",{className:"dynamic-group-row",style:{cursor:"pointer"},onClick:()=>_e(n,o),children:[t.jsx("td",{style:{verticalAlign:"middle",fontWeight:600},children:n}),t.jsx("td",{colSpan:9,style:{padding:"8px 16px"},children:t.jsxs(ee,{sx:{display:"flex",alignItems:"center",gap:3,flexWrap:"wrap",justifyContent:"center"},children:[t.jsxs(te,{variant:"body2",sx:{fontWeight:600,color:"var(--text-main)"},children:["Total Tasks: ",o.length]}),t.jsxs(xs,{direction:"row",spacing:1,children:[t.jsx(B,{label:`Completed (${r})`,sx:{background:"#2e7d32",color:"#fff",fontWeight:600},size:"small"}),t.jsx(B,{label:`Pending (${l})`,sx:{background:"#ed6c02",color:"#fff",fontWeight:600},size:"small"}),t.jsx(B,{label:`In Progress (${a})`,sx:{background:"#0288d1",color:"#fff",fontWeight:600},size:"small"})]}),t.jsxs(ee,{sx:{width:160,display:"flex",flexDirection:"column",alignItems:"center"},children:[t.jsxs(te,{fontSize:12,mb:.5,sx:{alignSelf:"flex-start"},children:[m,"%"]}),t.jsx(Ss,{variant:"determinate",value:m,sx:{height:8,borderRadius:5,width:"100%"}})]}),t.jsx(te,{variant:"caption",sx:{color:"var(--primary-color)"},children:"(Click to View All)"})]})})]},n)})},ds=t.jsxs(ee,{sx:{display:"flex",flexDirection:"column",gap:2,pt:1},children:[t.jsxs(ee,{children:[t.jsx(te,{variant:"caption",sx:{fontWeight:600,mb:.5,display:"block"},children:"From Date"}),t.jsx(At,{type:"date",fullWidth:!0,size:"small",value:Re,onChange:e=>xt(e.target.value),InputLabelProps:{shrink:!0},sx:{"& .MuiInputBase-root":{height:"38px",fontSize:"0.9rem",backgroundColor:"white"}}})]}),t.jsxs(ee,{children:[t.jsx(te,{variant:"caption",sx:{fontWeight:600,mb:.5,display:"block"},children:"To Date"}),t.jsx(At,{type:"date",fullWidth:!0,size:"small",value:Oe,onChange:e=>St(e.target.value),InputLabelProps:{shrink:!0},sx:{"& .MuiInputBase-root":{height:"38px",fontSize:"0.9rem",backgroundColor:"white"}}})]}),t.jsxs(ee,{children:[t.jsx(te,{variant:"caption",sx:{fontWeight:600,mb:.5,display:"block"},children:"Display Format"}),t.jsx(Ee,{value:Ce,onChange:e=>bt(e.target.value),options:[{label:"Table View",value:"table"},{label:"Calendar View",value:"calendar"}],sx:{height:"38px",bgcolor:"white",width:"100%","& .MuiSelect-select":{padding:"8px 12px",fontSize:"0.9rem"}}})]}),t.jsxs(ee,{children:[t.jsx(te,{variant:"caption",sx:{fontWeight:600,mb:.5,display:"block"},children:"View"}),t.jsx(Ee,{value:Le,onChange:e=>gt(e.target.value),options:[{label:"Day",value:"Day"},{label:"Week",value:"Week"},{label:"Month",value:"Month"},{label:"List",value:"List"}],sx:{height:"38px",bgcolor:"white",width:"100%","& .MuiSelect-select":{padding:"8px 12px",fontSize:"0.9rem"}}})]}),t.jsxs(ee,{children:[t.jsx(te,{variant:"caption",sx:{fontWeight:600,mb:.5,display:"block"},children:"Select Project"}),t.jsx(Ee,{value:z,onChange:e=>{ft(e.target.value),tt(""),ze(""),et("")},allOptionLabel:"All Projects",allOptionValue:"",options:Zt.map(e=>({label:e,value:e})),sx:{height:"38px",bgcolor:"white",width:"100%","& .MuiSelect-select":{padding:"8px 12px",fontSize:"0.9rem"}}})]}),t.jsxs(ee,{children:[t.jsx(te,{variant:"caption",sx:{fontWeight:600,mb:.5,display:"block"},children:"Select Task Type"}),t.jsx(Ee,{value:R,onChange:e=>{tt(e.target.value),ze("")},allOptionLabel:"All Task Types",allOptionValue:"",options:es,sx:{height:"38px",bgcolor:"white",width:"100%","& .MuiSelect-select":{padding:"8px 12px",fontSize:"0.9rem"}}})]}),t.jsxs(ee,{children:[t.jsx(te,{variant:"caption",sx:{fontWeight:600,mb:.5,display:"block"},children:"Select Task"}),t.jsx(Ee,{value:K,onChange:e=>ze(e.target.value),allOptionLabel:"All Tasks",allOptionValue:"",options:ss,sx:{height:"38px",bgcolor:"white",width:"100%","& .MuiSelect-select":{padding:"8px 12px",fontSize:"0.9rem"}}})]}),t.jsxs(ee,{children:[t.jsx(te,{variant:"caption",sx:{fontWeight:600,mb:.5,display:"block"},children:"Select Employee"}),t.jsx(Ee,{value:Ze,onChange:e=>et(e.target.value),allOptionLabel:"All Employees",allOptionValue:"",options:ts.map(e=>({label:e.Emp_Name,value:String(e.Emp_Id)})),sx:{height:"38px",bgcolor:"white",width:"100%","& .MuiSelect-select":{padding:"8px 12px",fontSize:"0.9rem"}}})]})]});return t.jsxs(t.Fragment,{children:[t.jsx("style",{children:Es}),t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"header-panel",children:[t.jsxs("div",{className:"header-title",children:[t.jsx("svg",{viewBox:"0 0 24 24",children:t.jsx("path",{d:"M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"})}),"Project Task Comparison"]}),t.jsxs("div",{className:"header-actions",children:[t.jsx(qe,{variant:"contained",startIcon:t.jsx(Wt,{}),onClick:as,disabled:ae||W.length===0,size:"small",sx:{borderRadius:"20px",textTransform:"none",backgroundColor:"#28a745",flex:"none",height:"36px","&:hover":{backgroundColor:"#218838"}},children:"Excel"}),t.jsx(qe,{variant:"contained",startIcon:t.jsx(Ft,{}),onClick:os,disabled:ae||W.length===0,size:"small",sx:{borderRadius:"20px",textTransform:"none",backgroundColor:"#dc3545",flex:"none",height:"36px","&:hover":{backgroundColor:"#bb2d3b"}},children:"PDF"}),t.jsx(vs,{dialogOpen:Xt,onOpenDialog:()=>lt(!0),onCloseDialog:()=>{lt(!1)},onSearch:Qt,children:ds}),t.jsx(ms,{title:"Reset Filters & Refresh",children:t.jsx(gs,{onClick:Jt,sx:{backgroundColor:"#ffffff",border:"1.5px solid #000000",borderRadius:"50%",width:36,height:36,padding:0,"&:hover":{backgroundColor:"#f5f5f5",border:"1.5px solid #000000"},boxShadow:"0 1px 3px rgba(0,0,0,0.12)"},children:t.jsx(fs,{sx:{fontSize:20,color:"#000000"}})})})]})]}),t.jsxs(ee,{sx:{background:"var(--card-bg)",borderRadius:"8px",p:"12px 16px",mb:2,boxShadow:"0px 2px 1px -1px rgba(0,0,0,0.2), 0px 1px 1px 0px rgba(0,0,0,0.14), 0px 1px 3px 0px rgba(0,0,0,0.12)",display:"flex",flexWrap:"wrap",alignItems:"center",gap:1.5},children:[t.jsx(te,{variant:"subtitle2",sx:{fontWeight:700,color:"var(--primary-color)",mr:1},children:"Filter Details:"}),t.jsx(B,{size:"small",label:`Format: ${T.displayFormatLabel}`,sx:{fontWeight:600,bgcolor:"#f5f5f5"}}),t.jsx(B,{size:"small",label:`View: ${T.viewLabel}`,sx:{fontWeight:600,bgcolor:"#e3f2fd",color:"#1565c0"}}),t.jsx(B,{size:"small",label:`Project: ${T.projectLabel}`,sx:{fontWeight:600,bgcolor:"#f5f5f5"}}),t.jsx(B,{size:"small",label:`Task Type: ${T.taskTypeLabel}`,sx:{fontWeight:600,bgcolor:"#f5f5f5"}}),t.jsx(B,{size:"small",label:`Task: ${T.taskLabel}`,sx:{fontWeight:600,bgcolor:"#f5f5f5"}}),t.jsx(B,{size:"small",label:`Employee: ${T.employeeLabel}`,sx:{fontWeight:600,bgcolor:"#f5f5f5"}}),t.jsx(B,{size:"small",label:`From Date: ${T.fromDateLabel}`,sx:{fontWeight:600,bgcolor:"#e8f5e9",color:"#2e7d32"}}),t.jsx(B,{size:"small",label:`To Date: ${T.toDateLabel}`,sx:{fontWeight:600,bgcolor:"#e8f5e9",color:"#2e7d32"}})]}),t.jsxs("div",{className:"summary-stats",style:{flexWrap:"wrap"},children:[t.jsxs("div",{className:"stat-box",style:{borderLeft:"4px solid #1976d2",background:"#f4f9fd"},children:[t.jsx("div",{className:"stat-title",style:{color:"#1565c0",fontWeight:700},children:"Assigned Records"}),t.jsx("div",{className:"stat-value",style:{color:"#1976d2"},children:X.records})]}),t.jsxs("div",{className:"stat-box",style:{borderLeft:"4px solid #1976d2",background:"#f4f9fd"},children:[t.jsx("div",{className:"stat-title",style:{color:"#1565c0",fontWeight:700},children:"Assigned Duration"}),t.jsx("div",{className:"stat-value",style:{color:"#1976d2",fontSize:X.totalDurationStr.length>8?"2.1rem":"2.5rem"},children:X.totalDurationStr})]}),t.jsxs("div",{className:"stat-box",style:{borderLeft:"4px solid #1976d2",background:"#f4f9fd"},children:[t.jsx("div",{className:"stat-title",style:{color:"#1565c0",fontWeight:700},children:"Assigned Avg Duration/Day"}),t.jsx("div",{className:"stat-value",style:{color:"#1976d2",fontSize:X.avgDurationStr.length>8?"2.1rem":"2.5rem"},children:X.avgDurationStr})]}),t.jsxs("div",{className:"stat-box",style:{borderLeft:"4px solid #2e7d32",background:"#f4fbf5"},children:[t.jsx("div",{className:"stat-title",style:{color:"#2e7d32",fontWeight:700},children:"Executed Records"}),t.jsx("div",{className:"stat-value",style:{color:"#2e7d32"},children:Q.records})]}),t.jsxs("div",{className:"stat-box",style:{borderLeft:"4px solid #2e7d32",background:"#f4fbf5"},children:[t.jsx("div",{className:"stat-title",style:{color:"#2e7d32",fontWeight:700},children:"Executed Duration"}),t.jsx("div",{className:"stat-value",style:{color:"#2e7d32",fontSize:Q.totalDurationStr.length>8?"2.1rem":"2.5rem"},children:Q.totalDurationStr})]}),t.jsxs("div",{className:"stat-box",style:{borderLeft:"4px solid #2e7d32",background:"#f4fbf5"},children:[t.jsx("div",{className:"stat-title",style:{color:"#2e7d32",fontWeight:700},children:"Executed Avg Duration/Day"}),t.jsx("div",{className:"stat-value",style:{color:"#2e7d32",fontSize:Q.avgDurationStr.length>8?"2.1rem":"2.5rem"},children:Q.avgDurationStr})]}),t.jsxs("div",{className:"stat-box blue",children:[t.jsx("div",{className:"stat-title",children:"project Completed"}),t.jsxs("div",{className:"stat-value",children:[se.completed,"%"]})]}),t.jsxs("div",{className:"stat-box green",children:[t.jsx("div",{className:"stat-title",children:"project inprocess"}),t.jsxs("div",{className:"stat-value",children:[se.inprocess,"%"]})]}),t.jsxs("div",{className:"stat-box orange",children:[t.jsx("div",{className:"stat-title",children:"project pending"}),t.jsxs("div",{className:"stat-value",children:[se.pending,"%"]})]})]}),ae&&t.jsx("div",{style:{textAlign:"center",margin:"20px"},children:"Loading..."}),!ae&&Ce==="table"&&t.jsx("div",{className:"table-container",children:t.jsxs("table",{children:[C==="Day"&&t.jsxs("thead",{children:[t.jsxs("tr",{children:[t.jsx("th",{className:"bg-default",children:"Date"}),t.jsx("th",{className:"bg-default",children:"Task Name"}),t.jsx("th",{className:"bg-default",children:"Employee"}),t.jsx("th",{className:"bg-assigned text-center",colSpan:4,children:"Assigned Details"}),t.jsx("th",{className:"bg-executed text-center",colSpan:5,children:"Executed Details"})]}),t.jsxs("tr",{children:[t.jsx("th",{className:"bg-default"}),t.jsx("th",{className:"bg-default"}),t.jsx("th",{className:"bg-default"}),t.jsx("th",{className:"bg-assigned border-left",children:"Start Time"}),t.jsx("th",{className:"bg-assigned",children:"End Time"}),t.jsx("th",{className:"bg-assigned",children:"Duration"}),t.jsx("th",{className:"bg-assigned",children:"Status"}),t.jsx("th",{className:"bg-executed border-left",children:"Start Time"}),t.jsx("th",{className:"bg-executed",children:"End Time"}),t.jsx("th",{className:"bg-executed",children:"Duration"}),t.jsx("th",{className:"bg-executed",children:"Status"}),t.jsx("th",{className:"bg-executed",children:"Work Details"})]})]}),t.jsx("tbody",{children:cs()})]})}),!ae&&Ce==="calendar"&&t.jsx("div",{className:"calendar-container",children:is()}),qt&&t.jsx("div",{className:"modal open",onClick:e=>{e.target===e.currentTarget&&at(!1)},children:t.jsxs("div",{className:"modal-content",children:[t.jsx("span",{className:"close-btn",onClick:()=>at(!1),children:"×"}),t.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px",flexWrap:"wrap",marginBottom:"12px"},children:[t.jsxs("h2",{style:{margin:0,fontSize:"1.5rem"},children:["Tasks for ",ue]}),J!==""&&t.jsx(B,{label:`Project: ${T.projectLabel}`,sx:{fontSize:"1.5rem",fontWeight:700,height:"auto",py:.25,bgcolor:"#e3f2fd",color:"#1565c0"}}),H!==""&&t.jsx(B,{label:`Task Type: ${T.taskTypeLabel}`,sx:{fontSize:"1.5rem",fontWeight:700,height:"auto",py:.25,bgcolor:"#e3f2fd",color:"#1565c0"}}),re!==""&&t.jsx(B,{label:`Task: ${T.taskLabel}`,sx:{fontSize:"1.5rem",fontWeight:700,height:"auto",py:.25,bgcolor:"#e3f2fd",color:"#1565c0"}}),t.jsx(B,{label:`Employee: ${T.employeeLabel}`,sx:{fontSize:"1.5rem",fontWeight:700,height:"auto",py:.25,bgcolor:"#e3f2fd",color:"#1565c0"}}),t.jsx(qe,{variant:"contained",startIcon:t.jsx(Wt,{}),onClick:rs,disabled:ie.length===0,size:"small",sx:{borderRadius:"20px",textTransform:"none",backgroundColor:"#28a745",flex:"none",height:"36px","&:hover":{backgroundColor:"#218838"}},children:"Excel"}),t.jsx(qe,{variant:"contained",startIcon:t.jsx(Ft,{}),onClick:ls,disabled:ie.length===0,size:"small",sx:{borderRadius:"20px",textTransform:"none",backgroundColor:"#dc3545",flex:"none",height:"36px","&:hover":{backgroundColor:"#bb2d3b"}},children:"PDF"})]}),t.jsx("div",{style:{overflowX:"auto"},children:t.jsxs("table",{className:"modal-table",children:[t.jsxs("thead",{children:[t.jsxs("tr",{children:[t.jsx("th",{className:"bg-default",children:"Date"}),t.jsx("th",{className:"bg-default",children:"Task Name"}),t.jsx("th",{className:"bg-default",children:"Employee"}),t.jsx("th",{className:"bg-assigned text-center",colSpan:4,children:"Assigned Details"}),t.jsx("th",{className:"bg-executed text-center",colSpan:5,children:"Executed Details"})]}),t.jsxs("tr",{children:[t.jsx("th",{className:"bg-default"}),t.jsx("th",{className:"bg-default"}),t.jsx("th",{className:"bg-default"}),t.jsx("th",{className:"bg-assigned border-left",children:"Start Time"}),t.jsx("th",{className:"bg-assigned",children:"End Time"}),t.jsx("th",{className:"bg-assigned",children:"Duration"}),t.jsx("th",{className:"bg-assigned",children:"Status"}),t.jsx("th",{className:"bg-executed border-left",children:"Start Time"}),t.jsx("th",{className:"bg-executed",children:"End Time"}),t.jsx("th",{className:"bg-executed",children:"Duration"}),t.jsx("th",{className:"bg-executed",children:"Status"}),t.jsx("th",{className:"bg-executed",children:"Work Details"})]})]}),t.jsx("tbody",{children:ie.map(wt)})]})})]})})]})]})};export{Ws as default};
