import{j as t,bB as ot,bC as nt,bD as it,bE as lt,B as ct,a1 as be}from"./mui-BGyaDXVq.js";import{r as T}from"./vendor-BIUH9fz7.js";import{u as dt,a7 as pt,a8 as mt,a9 as ut,C as gt,aj as ft,ac as ht,aa as xt,F as Oe,D as We,g as bt,S as ye}from"./index-ByEWOMP8.js";import"./xlsx-DMLx_f5p.js";const yt=`
    :root {
      --primary: #cda363;
      --primary-hover: #bda068;
      --secondary: #ead8b9;
      --dark: #1c2d45;
      --dark-soft: #26384e;
      --light: #ffffff;
      --bg-gradient: linear-gradient(to bottom, #ead9bd 0%, #f2ede5 55%, #f7f7f7 100%);
      --border: #d9bd91;
      --text-main: #1c2d45;
      --text-dark: #1c2d45;
      --text-light: #64748b;
      --shadow-sm: 0 2px 4px rgba(0, 0, 0, 0.05);
      --shadow-md: 0 8px 24px rgba(183, 154, 108, 0.15);
      --shadow-lg: 0 20px 48px rgba(28, 45, 69, 0.1);
      --radius-sm: 8px;
      --radius-md: 12px;
      --radius-lg: 16px;
      --green: #4caf7d;
      --orange: #f2a93b;
      --red: #f43f5e;
      --purple: #b79a6c;
      --teal: #8a6730;
      --blue: #4a90d9;
    }

  
    .dashboard-container {
      max-width: 100%;
      width: 100%;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .header-logo {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .brand-icon {
      font-size: 22px;
      color: var(--light);
    }
    .header-logo h1 {
      font-size: 19px;
      font-weight: 800;
      color: var(--light);
      letter-spacing: -0.5px;
    }
    .header-actions {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .back-btn, .filter-toggle-btn, .reset-btn {
      padding: 6px 12px;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border);
      background: var(--light);
      color: var(--text-main);
      font-size: 15px;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
      transition: all 0.2s ease;
    }
    .back-btn:hover { background: #f8fafc; border-color: var(--text-light); }
    .filter-toggle-btn { background: var(--secondary); color: var(--text-dark); border: none; }
    .filter-toggle-btn:hover {
      background: var(--light);
      box-shadow: 0 4px 12px rgba(183, 154, 108, 0.25);
    }
    .reset-btn:hover { background: #ef4444; color: var(--light); border-color: #ef4444; }

    .applied-filters-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
    }
    .filter-badge {
      background: rgba(255, 255, 255, 0.6);
      border: 1px solid var(--border);
      padding: 6px 14px;
      border-radius: 20px;
      font-size: 15px;
      font-weight: 500;
      color: var(--text-dark);
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .badge-lbl { color: var(--text-light); font-weight: 600; }
    .date-badge {
      background: rgba(205, 163, 99, 0.08);
      border-color: rgba(205, 163, 99, 0.25);
      color: #8a6730;
      font-weight: 600;
    }

    .card-panel {
      display: flex;
      flex-direction: column;
      gap: 0px;
      background: transparent;
      box-shadow: none;
      border: none;
      padding: 0;
    }
    .panel-title { display: flex; flex-direction: column; gap: 4px; }
    .panel-title h2 { font-size: 20px; font-weight: 800; color: var(--text-dark); }
    .panel-title p, .panel-title .helper-txt { font-size: 15px; color: var(--text-light); }
    
    .table-wrapper { overflow-x: auto; }
    .custom-dashboard-table { width: 100%; border-collapse: collapse; text-align: center; }
    .custom-dashboard-table th {
      background: var(--primary);
      padding: 14px 16px;
      font-size: 14px;
      font-weight: 700;
      color: var(--light);
      border-bottom: 2px solid var(--border);
    }
    .custom-dashboard-table td {
      padding: 16px;
      font-size: 14px;
      color: var(--text-main);
      border-bottom: 1px solid var(--border);
    }
    .clickable-row { cursor: pointer; transition: background 0.15s ease; }
    .clickable-row:hover { background: #f8fafc; }
    
    .proj-title { color: var(--primary); font-weight: 700; font-size: 17px; }
    .task-title { font-weight: 700; color: var(--text-dark); }
    
    .indicator-badge {
      background: #f1f5f9;
      padding: 4px 10px;
      border-radius: 12px;
      font-size: 15px;
      font-weight: 600;
      color: var(--text-dark);
    }
    .team-badge {
      background: rgba(205, 163, 99, 0.1);
      color: #8a6730;
      border: 1px solid rgba(205, 163, 99, 0.25);
      cursor: help;
    }

    .progress-cell-container {
      display: flex;
      align-items: center;
      gap: 10px;
      justify-content: center;
      min-width: 140px;
    }
    .progress-pct { font-size: 15px; font-weight: 700; color: var(--text-dark); min-width: 32px; text-align: right; }
    .progress-bar-track {
      width: 100px;
      height: 6px;
      background: #e2e8f0;
      border-radius: 3px;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      margin: 0;
    }
    .progress-bar-fill {
      height: 100%;
      background: linear-gradient(90deg, var(--primary), var(--secondary));
      border-radius: 3px;
      margin: 0;
      transition: width 0.3s ease;
    }

    .status-badge-custom { display: inline-block; padding: 4px 10px; border-radius: 12px; font-size: 14px; font-weight: 700; }
    .status-badge-custom.delay-high { background: rgba(244, 63, 94, 0.1); color: var(--red); }
    .status-badge-custom.delay-normal { background: rgba(16, 185, 129, 0.1); color: var(--green); }

    .panel-header-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
    .panel-actions-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    .filter-date-badge-wrapper { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }

    .drilldown-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
    .drilldown-title { display: flex; align-items: center; gap: 12px; }
    .drilldown-title h2 { font-size: 18px; font-weight: 800; color: var(--text-dark); }
    .back-icon-btn {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: 1.5px solid var(--primary);
      background: var(--light);
      color: var(--text-dark);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
    }
    .back-icon-btn i { font-size: 16px; color: var(--text-dark); }
    .back-icon-btn:hover { background: #f1f5f9; box-shadow: var(--shadow-sm); }
    
    .toggle-all-rows-btn-inline {
      background: transparent;
      border: none;
      color: var(--light);
      cursor: pointer;
      font-size: 16px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      border-radius: var(--radius-sm);
      transition: background 0.2s ease;
    }
    .toggle-all-rows-btn-inline:hover {
      background: rgba(255, 255, 255, 0.2);
    }
    .expand-row-indicator {
      background: transparent;
      border: none;
      color: var(--text-light);
      cursor: pointer;
      transition: transform 0.2s ease;
      display: inline-block;
    }
    .expand-row-indicator.rotated { transform: rotate(90deg); color: var(--primary); }
    
    .detail-row { background: #fbfbfe; }
    
    .filter-drawer-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: rgba(15, 23, 42, 0.4);
      backdrop-filter: blur(4px);
      z-index: 999;
      display: none;
      justify-content: center;
      align-items: center;
    }
    .filter-drawer-overlay.show { display: flex; }
    .filter-drawer {
      width: 100%;
      max-width: 400px;
      max-height: 90vh;
      background: var(--light);
      box-shadow: var(--shadow-lg);
      border-radius: var(--radius-lg);
      display: flex;
      flex-direction: column;
      transform: scale(0.95);
      opacity: 0;
      transition: all 0.2s ease-out;
    }
    .filter-drawer-overlay.show .filter-drawer { transform: scale(1); opacity: 1; }
    
    .filter-drawer-header { padding: 20px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; }
    .filter-drawer-header h2 { font-size: 20px; font-weight: 800; color: var(--text-dark); }
    .close-drawer-btn { background: transparent; border: none; font-size: 28px; cursor: pointer; color: var(--text-light); }
    
    .filter-drawer-body { padding: 20px; display: flex; flex-direction: column; gap: 16px; overflow-y: auto; flex-grow: 1; }
    .form-group { display: flex; flex-direction: column; gap: 6px; }
    .form-group label { font-size: 15px; font-weight: 700; color: var(--text-dark); }
    .form-group input, .form-group select { padding: 10px 12px; border-radius: var(--radius-sm); border: 1px solid var(--border); font-size: 16px; color: var(--text-main); background: var(--light); outline: none; }
    .form-group input:focus, .form-group select:focus { border-color: var(--primary); box-shadow: 0 0 0 3px rgba(92, 85, 233, 0.1); }
    
    .filter-drawer-footer { padding: 20px; border-top: 1px solid var(--border); display: flex; gap: 12px; background: #f8fafc; }
    .clear-btn-drawer { flex: 1; padding: 12px; border-radius: var(--radius-sm); border: 1px solid var(--border); background: var(--light); color: var(--text-main); font-size: 16px; font-weight: 600; cursor: pointer; }
    .apply-btn-drawer { flex: 1.5; padding: 12px; border-radius: var(--radius-sm); border: none; background: var(--primary); color: var(--light); font-size: 16px; font-weight: 600; cursor: pointer; }
    .apply-btn-drawer:hover { background: var(--primary-hover); }

    .hover-tooltip-card {
      background: var(--dark);
      color: var(--light);
      padding: 8px 12px;
      border-radius: var(--radius-sm);
      box-shadow: var(--shadow-lg);
      z-index: 9999;
      max-width: 250px;
      pointer-events: none;
      position: fixed;
      display: none;
    }
    .tooltip-title { font-size: 13px; font-weight: 700; color: var(--secondary); text-transform: uppercase; margin-bottom: 2px; }
    .hover-tooltip-card p { font-size: 14px; line-height: 1.4; }
    
    /* CSS hack to flatten nested tables in expandableComp to align columns with parent */
    tr:has(> td > .my-expand-wrapper),
    td:has(> .my-expand-wrapper),
    .my-expand-wrapper,
    .my-expand-wrapper > table,
    .my-expand-wrapper > table > tbody {
      display: contents !important;
    }
    .detail-row td {
      background-color: #fbfbfe !important;
      border-bottom: 1px solid #e0e0e0 !important;
    }
`,ve=o=>{if(!o)return!0;if(o.Del_Flag===!0||String(o.Del_Flag).toLowerCase()==="true")return!1;const n=Number(o.Project_Status);return!(o.Project_Status!==void 0&&o.Project_Status!==null&&!isNaN(n)&&n===0||o.IsActive!==void 0&&o.IsActive!==null&&Number(o.IsActive)===0||o.statusText&&String(o.statusText).trim().toLowerCase()==="inactive")},Be=o=>{if(!o||typeof o!="string")return!1;const n=o.trim();return n!==""&&n!=="-"&&n.toLowerCase()!=="unassigned"&&n.toLowerCase()!=="employee"&&isNaN(Number(n))},ge=o=>{if(!o)return"";if(typeof o=="string"){if(o.includes("T"))return o.split("T")[0];if(o.length===10&&o.includes("-"))return o}try{const n=typeof o=="string"?new Date(o):o;if(isNaN(n.getTime()))return"";const g=n.getFullYear(),p=String(n.getMonth()+1).padStart(2,"0"),y=String(n.getDate()).padStart(2,"0");return`${g}-${p}-${y}`}catch{return""}},se=o=>{if(!o)return"-";const n=o.split("-");if(n.length!==3)return o;const[g,p,y]=n,S=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],h=parseInt(p,10)-1;return y+" "+(S[h]||p)+" "+g},ke=o=>{if(!o)return"--:--";if(typeof o=="string"){const n=o.trim();if(!n||n==="-")return"--:--";if(n.toLowerCase().includes("am")||n.toLowerCase().includes("pm"))return n;let g=n;n.includes("T")&&(g=n.split("T")[1]);const p=g.split(":");if(p.length>=2){let y=parseInt(p[0],10);const S=parseInt(p[1],10);if(!isNaN(y)&&!isNaN(S)){const h=y>=12?"PM":"AM";return y=y%12||12,`${y}:${String(S).padStart(2,"0")} ${h}`}}}return String(o)},Ye=(o,n)=>{const g=E=>{if(!E||E==="-"||E==="--:--")return null;const B=E.trim().split(" ");if(B.length!==2)return null;const[oe,te]=B[0].split(":");let L=parseInt(oe,10);const G=parseInt(te,10);return isNaN(L)||isNaN(G)?null:(B[1].toUpperCase()==="PM"&&L!==12&&(L+=12),B[1].toUpperCase()==="AM"&&L===12&&(L=0),L*60+G)},p=g(o),y=g(n);if(p===null||y===null)return"-";let S=y-p;S<0&&(S+=1440);const h=Math.floor(S/60),V=S%60;return h+"h "+String(V).padStart(2,"0")+"m"},Re=o=>{if(!o||o==="-")return 0;const n=String(o).trim();if(!n)return 0;const g=Number(n);if(!isNaN(g)&&!/[hm]/i.test(n))return Math.round(g*60);const p=n.split(" ");let y=0;for(const S of p)if(S.includes("h")||S.includes("hr")){const h=parseFloat(S);isNaN(h)||(y+=h*60)}else if(S.includes("m")||S.includes("min")){const h=parseFloat(S);isNaN(h)||(y+=h)}return y===0&&!isNaN(g)?Math.round(g*60):y},Ge=(o,n)=>Ye(o,n),qe=o=>{const n=new Set;return o.filter(g=>{const p=[g.date,g.project,g.taskName,g.employee].join("|");return n.has(p)?!1:(n.add(p),!0)})},Ie=(o,n)=>{const g=typeof o=="number"?o:parseFloat(String(o))||0,p=typeof n=="number"?n:parseFloat(String(n))||0,y=parseFloat((g-p).toFixed(1));return Math.abs(y)<.05?"0.0h":y<0?y.toFixed(1)+"h":"+"+y.toFixed(1)+"h"},ue=o=>{let n=0,g=0,p=0,y=0,S="",h="",V="",E=0,B=0;const oe=o.length>0&&o.every(w=>!!w.hasProcess1||!!w.rawActualCompletedDate),te=o.some(w=>!!w.isScheduleCompleted||Number(w.Sch_Status)===3||Number(w.schStatus)===3||Number(w.Schedule_Sch_Status)===3||String(w.Sch_Status||w.schStatus||w.Schedule_Sch_Status||"").toLowerCase()==="completed"),L=new Set;o.forEach(w=>{w.date&&w.date!=="-"&&L.add(w.date),(!S||w.date<S)&&(S=w.date),(!h||w.date>h)&&(h=w.date);const _e=Ye(w.assignedStart,w.assignedEnd),m=Re(_e),Z=Re(w.executedDuration);n+=m,p+=Z;const I=String(w.executedStatus||"").toLowerCase(),le=String(w.assignedStatus||"").toLowerCase(),ce=I==="completed"||I==="3"||le==="completed"||le==="3"||!!w.hasProcess1||!!w.rawActualCompletedDate||te||!!w.isScheduleCompleted,J=m>0?m:Z>0?Z:60;E+=J,ce?(g+=Z>0?Z:J,B+=J):y+=m>0?m:J,w.rawActualCompletedDate&&(!V||w.rawActualCompletedDate>V)&&(V=w.rawActualCompletedDate)});let G=0;oe||te?G=100:E>0?G=Math.min(100,Math.round(B/E*100)):G=0;let ne="";const ie=y/60;ie>0?ne=ie.toFixed(1)+"h":ne="0.0h";const re=p,je=parseFloat(((n-re)/60).toFixed(1)),K=Ie(n/60,re/60),fe=(n/60).toFixed(1)+"h",O=L.size,he=`${O} ${O===1?"day":"days"}`,Q=`${fe} (${he})`;return{startDate:S?se(S):"-",endDate:h?se(h):"-",actualCompletedDate:V?se(V):"-",assignHrs:Q,completedHrs:(g/60).toFixed(1)+"h",delayHrs:ne,workingHrs:(re/60).toFixed(1)+"h",workingDelta:K,workingDeltaVal:je,progress:G}},Ce=o=>{const n=String(o).trim().replace(/^[+-]/,"");return t.jsx("span",{style:{fontWeight:600},children:n})},De=o=>o.startsWith("+")?t.jsx("span",{style:{color:"var(--green)",fontWeight:700},children:o}):o.startsWith("-")?t.jsx("span",{style:{color:"var(--red)",fontWeight:700},children:o}):t.jsx("span",{children:o}),Xe=new Map,X=o=>Array.isArray(o)?o:o?.data?.items&&Array.isArray(o.data.items)?o.data.items:o?.data?.data&&Array.isArray(o.data.data)?o.data.data:o?.data&&Array.isArray(o.data)?o.data:o?.items&&Array.isArray(o.items)?o.items:[],Ke=o=>{const n=new Map;for(let g=0;g<o.length;g++){const p=o[g],y=ge(p.Task_Assign_dt||p.Schedule_Sch_Date||p.Sch_Date||p.Schedule_Sch_Start_Date),S=String(p.Sch_Id??"").trim(),h=String(p.Sch_Time||p.Sch_Est_Start_Time||"").trim(),V=String(p.EN_Time||p.Sch_Est_End_Time||"").trim(),E=S?`${p.Emp_Id??""}_${p.Task_Id??""}_${S}_${y}_${h}_${V}`:p.Id||`${p.Emp_Id??""}_${p.Task_Id??""}_${y}_${h}_${V}_${g}`;n.has(E)||n.set(E,p)}return Array.from(n.values())},Qe=o=>{const n=new Map;for(let g=0;g<o.length;g++){const p=o[g],y=ge(p.Work_Dt||p.workDate||p.Work_Date),S=p.Work_Id,h=S?`${S}_${y}`:`${p.Task_Id??""}_${p.Sch_Id??""}_${p.Emp_Id??""}_${p.Start_Time||""}_${y}_${g}`;n.has(h)||n.set(h,p)}return Array.from(n.values())},Ue=o=>{if(!o)return null;const n=Xe.get(o);if(n)return n;const g=bt();if(g.employees.length>0&&g.projects.length>0&&g.projectSchedules.length>0&&g.projectEmpSchedules.length>0&&g.workData.length>0){const p=new Map(g.employees.map(h=>[String(h.Emp_Id),h.Emp_Name])),y=new Map(g.projects.map(h=>[String(h.Project_Id),h.Project_Name])),S=g.projectEmpSchedules.map(h=>({...h,Emp_Name:h.Emp_Name||p.get(String(h.Emp_Id))||`Employee ${h.Emp_Id}`,Project_Name:h.Project_Name||y.get(String(h.Project_Id||""))||`Project ${h.Project_Id||""}`}));return{assignedTasks:Ke(S),executedTasks:Qe(g.workData),taskTypes:g.taskTypes,scheduleData:g.projectSchedules,employees:g.employees,projects:g.projects}}return null},Je={0:{label:"New"},1:{label:"New"},2:{label:"In Progress"},3:{label:"Completed"}},jt=o=>{const n=String(o??"").toLowerCase();return n==="3"||n==="completed"?{label:"Completed"}:n==="2"||n==="pending"?{label:"Pending"}:n==="1"||n==="in progress"||n==="inprocess"?{label:"In Progress"}:{label:String(o??"")}};function kt(){const{token:o,user:n,currentCompany:g,isSwitchingCompany:p}=dt(),y=g?.companyId??n?.Company_Id??null,S=o?`${o}::${y??"default"}`:"",h=T.useMemo(()=>Ue(S),[]),[V,E]=T.useState(!h),[,B]=T.useState(!1),[oe,te]=T.useState(()=>h?.assignedTasks??[]),[L,G]=T.useState(()=>h?.executedTasks??[]),[ne,ie]=T.useState(()=>h?.taskTypes??[]),[re,je]=T.useState(()=>h?.scheduleData??[]),[K,fe]=T.useState(()=>h?.employees??[]),[O,he]=T.useState(()=>h?.projects??[]),Q=T.useRef(0),w=T.useRef(!0),_e=T.useRef(!!h);T.useEffect(()=>(w.current=!0,()=>{w.current=!1}),[]);const[m,Z]=T.useState({projectStatus:"ACTIVE",from:"",to:"",project:[],taskType:[],task:[],employee:[]}),[I,le]=T.useState({projectStatus:"ACTIVE",from:"",to:"",project:[],taskType:[],task:[],employee:[]}),[ce,J]=T.useState(null),[Ee,Pe]=T.useState(!0),[Se,Ae]=T.useState({visible:!1,text:"",x:0,y:0}),Ne=T.useCallback(async(r=!1,c=!1)=>{if(!o){E(!1),B(!1);return}const j=++Q.current;try{if(pt(y),!r&&S){const a=Ue(S);a&&(fe(a.employees),he(a.projects),ie(a.taskTypes),je(a.scheduleData),te(a.assignedTasks),G(a.executedTasks),E(!1),c=!0)}c||(r?B(!0):E(!0));const v=mt(y,void 0,void 0,r).then(a=>{if(w.current&&Q.current===j){const l=X(a);l.length>0&&fe(l)}return a}),x=ut(y,void 0,void 0,r).then(a=>{if(w.current&&Q.current===j){const l=X(a);l.length>0&&he(l)}return a}),_=gt({address:"masters/taskType/",method:"GET",bypassCache:r}).then(a=>{if(w.current&&Q.current===j){const l=X(a);l.length>0&&ie(l)}return a}),[b,i,s,d,N,k]=await Promise.all([ft({},y),ht({},y),xt().catch(()=>[]),_,v,x]);if(!w.current||Q.current!==j)return;const P=Ke(X(b)),z=Qe(X(i)),R=X(s),A=X(d),e=X(N),f=X(k);S&&Xe.set(S,{assignedTasks:P,executedTasks:z,taskTypes:A,scheduleData:R,employees:e,projects:f}),ie(A),fe(e),he(f),te(P),G(z),je(R)}catch(v){console.error("Error loading task comparison data:",v)}finally{w.current&&Q.current===j&&(E(!1),B(!1))}},[o,y,S]);T.useEffect(()=>{p||(_e.current?(_e.current=!1,Ne(!1,!0)):Ne(!1,!1))},[Ne,p]);const q=T.useMemo(()=>{const r=new Map,c=new Map;K.forEach(e=>{const f=e.Emp_Id??e.emp_id??e.Emp_ID??e.Id,a=e.Emp_Name||e.emp_name||e.Emp_Name_Full||e.Name;f!=null&&a&&c.set(String(f),a)});const j=new Map;ne.forEach(e=>{e.Task_Type_Id!==void 0&&e.Task_Type&&j.set(String(e.Task_Type_Id),e.Task_Type)});const v=new Map,x=new Map;O.forEach(e=>{const f=e.Project_Id??e.project_id??e.Project_ID??e.Id,a=e.Project_Name??e.project_name??e.Project_NAME??e.Name;f!=null&&v.set(String(f),e),a&&x.set(String(a).trim().toLowerCase(),e)});const _=(e,f)=>{const a=f&&String(f).trim(),l=a&&!isNaN(Number(a));if(e){const u=c.get(String(e));if(u)return u}return a&&!l?a:a||(e?String(e):"Unassigned")},b=e=>e&&j.get(String(e))||null,i=new Map,s=new Set;L.forEach(e=>{if(Number(e.Process_Id??e.process_id??e.Process_ID??e.processId??0)===1){const a=String(e.Sch_Id||e.Sch_Emp_Id||e.sch_id||e.taskDetails?.Sch_Id||""),l=String(e.Task_Id||e.taskDetails?.Task_Id||""),u=String(e.Emp_Id||"");if(a&&l&&u&&s.add(`${a}_${l}_${u}`),l&&u&&s.add(`${l}_${u}`),e.Work_Dt){const C=ge(e.Work_Dt);C&&(a&&l&&u&&i.set(`${a}_${l}_${u}`,C),l&&u&&i.set(`${l}_${u}`,C))}}});const d=new Set,N=new Set,k=new Set;re.forEach(e=>{const f=e.schStatus??e.Sch_Status??e.status;if(Number(f)===3||String(f??"").trim().toLowerCase()==="completed"){const l=String(e.schId??e.Sch_Id??e.id??e.Id??"").trim(),u=String(e.taskId??e.Task_Id??e.Task_Levl_Id??"").trim(),C=String(e.taskName??e.Task_Name??e.taskDetails?.Task_Name??"").trim().toLowerCase();l&&l!=="0"&&l!=="null"&&l!=="undefined"&&d.add(l),u&&u!=="0"&&u!=="null"&&u!=="undefined"&&N.add(u),C&&k.add(C)}});const P=e=>{const f=String(e.Sch_Id||e.Sch_Emp_Id||e.sch_id||e.taskDetails?.Sch_Id||"").trim(),a=String(e.Task_Id||e.taskDetails?.Task_Id||"").trim(),l=String(e.Task_Name||e.taskDetails?.Task_Name||"").trim().toLowerCase();if(f&&d.has(f)||a&&N.has(a)||l&&k.has(l))return!0;const u=e.Schedule_Sch_Status??e.Sch_Status??e.schStatus??e.taskDetails?.Sch_Status;return u!=null&&(Number(u)===3||String(u).trim().toLowerCase()==="completed")},z=e=>{const f=e.Project_Id||e.project_id||e.Project_ID||e.Sch_Project_Id||e.sch_project_id||e.taskDetails?.Project_Id||e.projectDetails?.Project_Id;if(f){const l=v.get(String(f));if(l)return l}const a=e.Project_Name||e.project_name||e.Project_NAME||e.Sch_Project_Name||e.sch_project_name||e.taskDetails?.Project_Name||e.projectDetails?.Project_Name;if(a){const l=String(a).trim().toLowerCase(),u=x.get(l);if(u)return u}return null},R=e=>{const f=z(e);if(f)return ve(f);const a=e.Project_Status??e.project_status??e.Project_ID_Status??e.taskDetails?.Project_Status??e.projectDetails?.Project_Status;if(a!=null&&!isNaN(Number(a))&&Number(a)===0)return!1;const l=e.IsActive??e.is_active??e.taskDetails?.IsActive??e.projectDetails?.IsActive;if(l!=null&&!isNaN(Number(l))&&Number(l)===0)return!1;const u=e.Del_Flag??e.del_flag??e.taskDetails?.Del_Flag??e.projectDetails?.Del_Flag;if(u===!0||String(u).toLowerCase()==="true")return!1;const C=e.statusText??e.taskDetails?.statusText??e.projectDetails?.statusText;return!(C&&String(C).trim().toLowerCase()==="inactive")},A=e=>{const f=z(e);if(f){const u=f.Project_Name||f.project_name||f.Name;if(u)return String(u).trim()}const a=e.Project_Name||e.project_name||e.taskDetails?.Project_Name;if(a&&String(a).trim()!==""&&!String(a).startsWith("Project "))return String(a).trim();const l=e.Project_Id||e.project_id||e.taskDetails?.Project_Id;return a||(l?`Project ${l}`:"Unassigned Project")};return oe.forEach(e=>{const f=ge(e.Task_Assign_dt);if(!f)return;const a=`${f}_${e.Task_Id}_${e.Emp_Id}`,l=Je[Number(e.Invovled_Stat??0)]??Je[0],u=b(e.Task_Type_Id)||b(e.taskDetails?.Task_Type_Id),C=String(e.Sch_Id||e.Sch_Emp_Id||e.sch_id||""),D=String(e.Task_Id||""),F=String(e.Emp_Id||""),U=i.get(`${C}_${D}_${F}`)||i.get(`${D}_${F}`)||null,Y=s.has(`${C}_${D}_${F}`)||s.has(`${D}_${F}`)||!!U,pe=R(e),W=P(e);r.set(a,{date:f,schId:C,project:A(e),taskId:e.Task_Id,empId:e.Emp_Id,taskName:e.Task_Name||`Task ${e.Task_Id}`,taskType:u||e.Task_Type||e.taskDetails?.Task_Type||"Development",employee:_(e.Emp_Id,e.Emp_Name),assignedStart:ke(e.Sch_Time),assignedEnd:ke(e.EN_Time),assignedStatus:l.label,executedStart:"-",executedEnd:"-",executedDuration:"-",executedStatus:"-",rawActualCompletedDate:U,hasProcess1:Y,isProjectActive:pe,isScheduleCompleted:W})}),L.forEach(e=>{const f=ge(e.Work_Dt);if(!f)return;const a=`${f}_${e.Task_Id}_${e.Emp_Id}`,l=jt(e.Work_Status),u=ke(e.Start_Time||e.Sch_Est_Start_Time),C=ke(e.End_Time||e.Sch_Est_End_Time),D=b(e.Task_Type_Id)||b(e.taskDetails?.Task_Type_Id),F=String(e.Sch_Id||e.Sch_Emp_Id||e.sch_id||e.taskDetails?.Sch_Id||""),U=String(e.Task_Id||e.taskDetails?.Task_Id||""),Y=String(e.Emp_Id||""),pe=Number(e.Process_Id??e.process_id??e.Process_ID??e.processId??0),W=i.get(`${F}_${U}_${Y}`)||i.get(`${U}_${Y}`)||null,$=pe===1||s.has(`${F}_${U}_${Y}`)||s.has(`${U}_${Y}`)||!!W,we=R(e),ae=P(e);if(r.has(a)){const M=r.get(a);M.executedStart=u,M.executedEnd=C,M.executedDuration=Ge(u,C),M.executedStatus=l.label,D&&(M.taskType=D),W&&(M.rawActualCompletedDate=W),M.hasProcess1=M.hasProcess1||$,M.isProjectActive===void 0&&(M.isProjectActive=we),M.isScheduleCompleted=M.isScheduleCompleted||ae}else r.set(a,{date:f,schId:F,project:A(e),taskId:e.Task_Id,empId:e.Emp_Id,taskName:e.Task_Name||e.taskDetails?.Task_Name||`Task ${e.Task_Id}`,taskType:D||e.Task_Type||e.taskDetails?.Task_Type||"Development",employee:_(e.Emp_Id,e.Emp_Name),assignedStart:"-",assignedEnd:"-",assignedStatus:"-",executedStart:u,executedEnd:C,executedDuration:Ge(u,C),executedStatus:l.label,rawActualCompletedDate:W,hasProcess1:$,isProjectActive:we,isScheduleCompleted:ae})}),Array.from(r.values())},[oe,L,ne,K,O,re]),de=T.useMemo(()=>{const r=new Map;return O.forEach(c=>{const j=c.Project_Name||c.project_name,v=ve(c)?1:0;j&&(r.set(String(j).trim(),v),r.set(String(j).trim().toLowerCase(),v));const x=c.Project_Id??c.project_id??c.Id;x!=null&&r.set(String(x),v)}),r},[O]),Ze=T.useCallback(()=>{let r=[...q];const{projectStatus:c,from:j,to:v,project:x,taskType:_,task:b,employee:i}=m;if(c&&c!=="ALL"&&(r=r.filter(s=>{let d=s.isProjectActive;if(d===void 0&&s.project){const N=de.get(s.project)??de.get(String(s.project).trim().toLowerCase());N!==void 0&&(d=N!==0)}return d===void 0?!0:c==="ACTIVE"?d===!0:d===!1})),j&&(r=r.filter(s=>!s.date||s.date==="-"||s.date>=j)),v&&(r=r.filter(s=>!s.date||s.date==="-"||s.date<=v)),x&&x.length>0){const s=new Set(x.map(d=>String(d).trim().toLowerCase()));r=r.filter(d=>d.project&&s.has(String(d.project).trim().toLowerCase()))}if(_&&_.length>0){const s=new Set(_.map(d=>String(d).trim().toLowerCase()));r=r.filter(d=>d.taskType&&s.has(String(d.taskType).trim().toLowerCase()))}if(b&&b.length>0){const s=new Set(b.map(d=>String(d).trim().toLowerCase()));r=r.filter(d=>d.taskName&&s.has(String(d.taskName).trim().toLowerCase()))}if(i&&i.length>0){const s=new Set(i.map(d=>String(d).trim().toLowerCase()));r=r.filter(d=>d.employee&&s.has(String(d.employee).trim().toLowerCase()))}return r},[q,m,de]),et=T.useMemo(()=>{let r=[...q];const{from:c,to:j,employee:v,taskType:x,task:_,projectStatus:b}=I;b&&b!=="ALL"&&(r=r.filter(s=>{let d=s.isProjectActive;if(d===void 0&&s.project){const N=de.get(s.project)??de.get(String(s.project).trim().toLowerCase());N!==void 0&&(d=N!==0)}return d===void 0?!0:b==="ACTIVE"?d===!0:d===!1})),c&&(r=r.filter(s=>!s.date||s.date==="-"||s.date>=c)),j&&(r=r.filter(s=>!s.date||s.date==="-"||s.date<=j)),v&&v.length>0&&(r=r.filter(s=>s.employee&&v.includes(s.employee))),x&&x.length>0&&(r=r.filter(s=>s.taskType&&x.includes(s.taskType))),_&&_.length>0&&(r=r.filter(s=>s.taskName&&_.includes(s.taskName)));const i=new Set;return r.forEach(s=>{s.project&&i.add(s.project)}),O.length>0&&v.length===0&&_.length===0&&x.length===0&&O.forEach(s=>{const d=ve(s);if(b==="ACTIVE"&&!d||b==="INACTIVE"&&d)return;const N=s.Project_Name||s.project_name;N&&i.add(N)}),Array.from(i).sort()},[O,q,I,de]),tt=T.useMemo(()=>{let r=[...q];const{from:c,to:j,project:v,employee:x,task:_}=I;c&&(r=r.filter(i=>!i.date||i.date==="-"||i.date>=c)),j&&(r=r.filter(i=>!i.date||i.date==="-"||i.date<=j)),v&&v.length>0&&(r=r.filter(i=>i.project&&v.includes(i.project))),x&&x.length>0&&(r=r.filter(i=>i.employee&&x.includes(i.employee))),_&&_.length>0&&(r=r.filter(i=>i.taskName&&_.includes(i.taskName)));const b=new Set;return r.forEach(i=>{i.taskType&&i.taskType!=="-"&&b.add(i.taskType)}),Array.from(b).sort()},[q,I]),rt=T.useMemo(()=>{let r=[...q];const{from:c,to:j,project:v,employee:x,taskType:_}=I;c&&(r=r.filter(i=>!i.date||i.date==="-"||i.date>=c)),j&&(r=r.filter(i=>!i.date||i.date==="-"||i.date<=j)),v&&v.length>0&&(r=r.filter(i=>i.project&&v.includes(i.project))),x&&x.length>0&&(r=r.filter(i=>i.employee&&x.includes(i.employee))),_&&_.length>0&&(r=r.filter(i=>i.taskType&&_.includes(i.taskType)));const b=new Set;return r.forEach(i=>{i.taskName&&b.add(i.taskName)}),Array.from(b).sort()},[q,I]),at=T.useMemo(()=>{let r=[...q];const{from:c,to:j,project:v,taskType:x,task:_}=I;c&&(r=r.filter(s=>!s.date||s.date==="-"||s.date>=c)),j&&(r=r.filter(s=>!s.date||s.date==="-"||s.date<=j)),v&&v.length>0&&(r=r.filter(s=>s.project&&v.includes(s.project))),x&&x.length>0&&(r=r.filter(s=>s.taskType&&x.includes(s.taskType))),_&&_.length>0&&(r=r.filter(s=>s.taskName&&_.includes(s.taskName)));const b=new Set;K&&K.length>0&&K.forEach(s=>{const d=s.Emp_Name||s.emp_name||s.Emp_Name_Full||s.Name;d&&Be(d)&&b.add(String(d).trim())});const i=new Set;return r.forEach(s=>{const d=s.employee?String(s.employee).trim():"";d&&Be(d)&&(b.size===0||b.has(d))&&i.add(d)}),b.size>0&&v.length===0&&_.length===0&&x.length===0&&b.forEach(s=>i.add(s)),Array.from(i).sort()},[K,q,I]),Fe=()=>{le({...m}),Pe(!0)},$e=()=>{Pe(!1)},Me=()=>{Z({...I}),J(null)},He=()=>{const r={projectStatus:"ACTIVE",from:"",to:"",project:[],taskType:[],task:[],employee:[]};le(r),Z(r),J(null)},xe=(r,c)=>{le(j=>({...j,[r]:c}))},Le=()=>t.jsxs(ct,{display:"flex",flexDirection:"column",gap:2,sx:{pt:.5},children:[t.jsx(be,{size:"small",fullWidth:!0,children:t.jsx(ye,{multiple:!0,value:I.project,onChange:r=>{const c=r.target.value,j=Array.isArray(c)?c:typeof c=="string"&&c?c.split(","):[];xe("project",j)},allOptionLabel:"All Projects",allOptionValue:"",searchPlaceholder:"Search projects...",options:et.map(r=>({value:r,label:r}))})}),t.jsx(be,{size:"small",fullWidth:!0,children:t.jsx(ye,{multiple:!0,value:I.taskType,onChange:r=>{const c=r.target.value,j=Array.isArray(c)?c:typeof c=="string"&&c?c.split(","):[];xe("taskType",j)},allOptionLabel:"All Task Types",allOptionValue:"",searchPlaceholder:"Search task types...",options:tt.map(r=>({value:r,label:r}))})}),t.jsx(be,{size:"small",fullWidth:!0,children:t.jsx(ye,{multiple:!0,value:I.task,onChange:r=>{const c=r.target.value,j=Array.isArray(c)?c:typeof c=="string"&&c?c.split(","):[];xe("task",j)},allOptionLabel:"All Tasks",allOptionValue:"",searchPlaceholder:"Search tasks...",options:rt.map(r=>({value:r,label:r}))})}),t.jsx(be,{size:"small",fullWidth:!0,children:t.jsx(ye,{multiple:!0,value:I.employee,onChange:r=>{const c=r.target.value,j=Array.isArray(c)?c:typeof c=="string"&&c?c.split(","):[];xe("employee",j)},allOptionLabel:"All Employees",allOptionValue:"",searchPlaceholder:"Search employees...",options:at.map(r=>({value:r,label:r}))})}),t.jsx(be,{size:"small",fullWidth:!0,children:t.jsx(ye,{value:I.projectStatus,onChange:r=>xe("projectStatus",r.target.value),allOptionLabel:"All Status",allOptionValue:"ALL",searchPlaceholder:"Search status...",options:[{value:"ACTIVE",label:"Active Only"},{value:"INACTIVE",label:"Inactive Only"}]})})]}),ze=(r,c)=>{Ae({visible:!0,text:c.split("||").filter(Boolean).join(", "),x:r.clientX+12,y:r.clientY+12})},Ve=()=>{Ae(r=>({...r,visible:!1}))},st=()=>{const r=Ze(),c=new Map,j=new Map,v=new Map;if(re.forEach(x=>{const _=x.schEndDate||x.Sch_End_Date||x.sch_End_Date||x.Est_Sch_End_Date;if(!_)return;const b=ge(_);if(!b)return;const i=String(x.Task_Id||x.taskDetails?.Task_Id||x.Task_Levl_Id||""),s=String(x.Sch_Id||x.Id||""),d=String(x.Task_Name||x.taskDetails?.Task_Name||"").toLowerCase();if(i){const N=c.get(i);(!N||b>N)&&c.set(i,b)}if(s){const N=j.get(s);(!N||b>N)&&j.set(s,b)}if(d){const N=v.get(d);(!N||b>N)&&v.set(d,b)}}),ce){const x=r.filter(k=>k.project===ce),_=qe(x),b={};_.forEach(k=>{b[k.taskName]||(b[k.taskName]=[]),b[k.taskName].push(k)});const s=Object.entries(b).map(([k,P])=>{const z=new Set(P.map(D=>D.employee)),R=z.size,A=Array.from(z).join("||"),e=ue(P),f={};P.forEach(D=>{f[D.employee]||(f[D.employee]=[]),f[D.employee].push(D)});let a=0,l=0,u=0;Object.values(f).forEach(D=>{const F=ue(D);a+=parseFloat(F.completedHrs)||0,l+=parseFloat(F.delayHrs)||0,u+=parseFloat(F.workingHrs)||0}),e.completedHrs=a.toFixed(1)+"h",e.delayHrs=l.toFixed(1)+"h",e.workingHrs=u.toFixed(1)+"h",e.workingDelta=Ie(e.assignHrs,e.workingHrs);const C=e.actualCompletedDate;return{taskName:k,taskType:P[0].taskType,empCount:R,empNames:A,assignHrs:e.assignHrs,workingHrs:e.workingHrs,workingDelta:e.workingDelta,progress:e.progress,actualCompletedDate:C,empGroups:f}}),d=[{Field_Name:"taskName",ColumnHeader:"Task Name",Fied_Data:"string",isVisible:1,align:"left",isCustomCell:!0,Cell:({row:k})=>t.jsx("span",{className:"task-title",children:k.taskName})},{Field_Name:"taskType",ColumnHeader:"Task Type",Fied_Data:"string",isVisible:1,align:"left"},{Field_Name:"empCount",ColumnHeader:"Work Employees",Fied_Data:"number",isVisible:1,align:"center",isCustomCell:!0,Cell:({row:k})=>t.jsxs("span",{className:"indicator-badge team-badge",onMouseMove:P=>ze(P,k.empNames),onMouseLeave:Ve,children:[t.jsx(it,{fontSize:"small",style:{fontSize:"16px",marginRight:"4px"}})," ",k.empCount]})},{Field_Name:"assignHrs",ColumnHeader:"Assign Hours",Fied_Data:"string",isVisible:1,align:"center",isCustomCell:!0,Cell:({row:k})=>t.jsx("div",{style:{minWidth:"110px"},children:k.assignHrs})},{Field_Name:"workingHrs",ColumnHeader:"Total Working Hours",Fied_Data:"string",isVisible:1,align:"center",isCustomCell:!0,Cell:({row:k})=>t.jsx("div",{style:{minWidth:"60px"},children:Ce(k.workingHrs)})},{Field_Name:"workingDelta",ColumnHeader:"Delay",Fied_Data:"string",isVisible:1,align:"center",isCustomCell:!0,Cell:({row:k})=>t.jsx("div",{style:{minWidth:"60px"},children:De(k.workingDelta)})},{Field_Name:"progress",ColumnHeader:"Progress",Fied_Data:"number",isVisible:1,align:"center",isCustomCell:!0,Cell:({row:k})=>t.jsxs("div",{className:"progress-cell-container",children:[t.jsxs("span",{className:"progress-pct",children:[k.progress,"%"]}),t.jsx("div",{className:"progress-bar-track",children:t.jsx("div",{className:"progress-bar-fill",style:{width:`${k.progress}%`}})})]})},{Field_Name:"actualCompletedDate",ColumnHeader:"Actual Completed Date",Fied_Data:"string",isVisible:1,align:"left"}],N=({row:k})=>{const P=k.empGroups;return t.jsx("div",{className:"my-expand-wrapper",children:t.jsx("table",{children:t.jsx("tbody",{children:Object.entries(P).map(([z,R])=>{const A=ue(R);return t.jsxs("tr",{className:"detail-row",children:[t.jsx("td",{className:"border-r border-gray-300",style:{padding:"12px"}}),t.jsx("td",{className:"border-r border-gray-300",style:{padding:"12px"}}),t.jsx("td",{className:"border-r border-gray-300",style:{padding:"12px"}}),t.jsx("td",{className:"border-r border-gray-300",style:{padding:"12px",fontSize:"14px"},children:t.jsx("div",{style:{display:"inline-block",textAlign:"left"},children:t.jsxs("strong",{style:{color:"var(--text-main)"},children:[t.jsx(lt,{fontSize:"small",style:{marginRight:"6px",color:"var(--text-light)",opacity:.7,fontSize:"16px",verticalAlign:"middle"}}),z]})})}),t.jsx("td",{className:"border-r border-gray-300",align:"center",style:{padding:"12px",fontSize:"14px"},children:A.assignHrs}),t.jsx("td",{className:"border-r border-gray-300",align:"center",style:{padding:"12px",fontSize:"14px"},children:Ce(A.workingHrs)}),t.jsx("td",{className:"border-r border-gray-300",align:"center",style:{padding:"12px",fontSize:"14px"},children:De(A.workingDelta)}),t.jsx("td",{className:"border-r border-gray-300",align:"center",style:{padding:"12px",fontSize:"14px"},children:t.jsxs("div",{className:"progress-cell-container",children:[t.jsxs("span",{className:"progress-pct",children:[A.progress,"%"]}),t.jsx("div",{className:"progress-bar-track",children:t.jsx("div",{className:"progress-bar-fill",style:{width:`${A.progress}%`}})})]})}),t.jsx("td",{className:"border-r border-gray-300",align:"left",style:{padding:"12px",fontSize:"14px"},children:A.actualCompletedDate})]},z)})})})})};return t.jsx(t.Fragment,{children:t.jsx("div",{className:"table-wrapper",children:t.jsx(Oe,{headerTitle:t.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px"},children:[t.jsxs("button",{className:"back-btn",onClick:()=>J(null),title:"Back",children:[t.jsx(ot,{fontSize:"small",style:{fontSize:"18px"}})," Back"]}),t.jsx("span",{style:{fontWeight:700,color:"#1c2d45",fontSize:"1.25rem"},children:ce})]}),headerActions:t.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"10px",flexWrap:"wrap"},children:[t.jsxs("div",{className:"filter-date-badge-wrapper",id:"innerPillsBar",children:[(m.from||m.to)&&t.jsxs("div",{className:"filter-badge date-badge",children:[t.jsx("i",{className:"fa-regular fa-calendar"}),t.jsxs("span",{children:[m.from?se(m.from):"Start"," -"," ",m.to?se(m.to):"End"]})]}),m.projectStatus&&m.projectStatus!=="ALL"&&t.jsxs("div",{className:"filter-badge status-badge",children:[t.jsx("span",{className:"badge-lbl",children:"Status:"}),t.jsx("span",{children:m.projectStatus==="ACTIVE"?"Active Only":"Inactive Only"})]}),m.project&&m.project.length>0&&t.jsxs("div",{className:"filter-badge project-badge",children:[t.jsx("span",{className:"badge-lbl",children:"Proj:"}),t.jsx("span",{children:m.project.join(", ")})]}),m.taskType&&m.taskType.length>0&&t.jsxs("div",{className:"filter-badge task-badge",children:[t.jsx("span",{className:"badge-lbl",children:"Type:"}),t.jsx("span",{children:m.taskType.join(", ")})]}),m.task&&m.task.length>0&&t.jsxs("div",{className:"filter-badge task-badge",children:[t.jsx("span",{className:"badge-lbl",children:"Task:"}),t.jsx("span",{children:m.task.join(", ")})]}),m.employee&&m.employee.length>0&&t.jsxs("div",{className:"filter-badge resource-badge",children:[t.jsx("span",{className:"badge-lbl",children:"Resource:"}),t.jsx("span",{children:m.employee.join(", ")})]})]}),t.jsx(We,{showTopButton:!0,useSlider:!0,dialogOpen:Ee,onOpenDialog:Fe,onCloseDialog:$e,onSearch:Me,onReset:He,closeOnSearch:!1,children:Le()})]}),dataArray:s,columns:d,isExpendable:!0,expandableComp:N,disablePagination:!1,tableMaxHeight:700,CellSize:"medium",bodyFontSizePx:14,headerFontSizePx:15,PDFPrintOption:!1,ExcelPrintOption:!1,emptyMessage:"No tasks match the filters for this project.",tableProps:{sx:{width:"100%",minWidth:"100%"}}},`project-progress-detail-table-${ce}`)})})}else{const x=qe(r),_={},b=new Map;O.forEach(a=>{const l=a.Project_Name||a.project_name||a.Name;if(l){const u=String(l).trim();b.set(u.toLowerCase(),u)}});const{projectStatus:i,project:s,taskType:d,task:N,employee:k,from:P,to:z}=m,R=d&&d.length>0||N&&N.length>0||k&&k.length>0||!!P||!!z;O.forEach(a=>{const l=a.Project_Name||a.project_name||a.Name;if(!l)return;const u=String(l).trim();if(!u)return;const C=ve(a);i==="ACTIVE"&&!C||i==="INACTIVE"&&C||s&&s.length>0&&!s.includes(u)||R||_[u]||(_[u]=[])}),x.forEach(a=>{if(!a.project)return;const l=b.get(String(a.project).trim().toLowerCase())||a.project;_[l]||(_[l]=[]),_[l].push(a)});const e=Object.entries(_).sort((a,l)=>a[0].localeCompare(l[0])).map(([a,l])=>{const u=new Set(l.map(H=>H.taskName)).size,C=new Set(l.map(H=>H.employee)),D=C.size,F=Array.from(C).join("||");let U=0,Y=0,pe=0;const W={};l.forEach(H=>{W[H.taskName]||(W[H.taskName]=[]),W[H.taskName].push(H)}),Object.values(W).forEach(H=>{const ee={};H.forEach(me=>{ee[me.employee]||(ee[me.employee]=[]),ee[me.employee].push(me)}),Object.values(ee).forEach(me=>{const Te=ue(me);U+=parseFloat(Te.completedHrs)||0,Y+=parseFloat(Te.delayHrs)||0,pe+=parseFloat(Te.workingHrs)||0})});const $=ue(l);$.completedHrs=U.toFixed(1)+"h",$.delayHrs=Y.toFixed(1)+"h",$.workingHrs=pe.toFixed(1)+"h",$.workingDelta=Ie($.assignHrs,$.workingHrs);const we=$.actualCompletedDate,ae=[];Object.values(W).forEach(H=>{const ee=ue(H);ae.push(ee.progress)});const M=ae.length>0?Math.round(ae.reduce((H,ee)=>H+ee,0)/ae.length):$.progress;return{project:a,taskCount:u,empCount:D,empNames:F,assignHrs:$.assignHrs,workingHrs:$.workingHrs,workingDelta:$.workingDelta,progress:M,actualCompletedDate:we,rawData:l}}),f=[{Field_Name:"project",ColumnHeader:"Project Name",Fied_Data:"string",isVisible:1,align:"left",isCustomCell:!0,Cell:({row:a})=>t.jsx("strong",{className:"proj-title",children:a.project})},{Field_Name:"taskCount",ColumnHeader:"Tasks",Fied_Data:"number",isVisible:1,align:"center",isCustomCell:!0,Cell:({row:a})=>t.jsx("span",{className:"indicator-badge",children:a.taskCount})},{Field_Name:"empCount",ColumnHeader:"Work Employees",Fied_Data:"number",isVisible:1,align:"center",isCustomCell:!0,Cell:({row:a})=>t.jsxs("span",{className:"indicator-badge team-badge",onMouseMove:l=>ze(l,a.empNames),onMouseLeave:Ve,children:[t.jsx(nt,{fontSize:"small",style:{fontSize:"16px",marginRight:"4px"}})," ",a.empCount]})},{Field_Name:"assignHrs",ColumnHeader:"Assign Hours",Fied_Data:"string",isVisible:1,align:"center",isCustomCell:!0,Cell:({row:a})=>t.jsx("div",{style:{minWidth:"110px"},children:a.assignHrs})},{Field_Name:"workingHrs",ColumnHeader:"Total Working Hours",Fied_Data:"string",isVisible:1,align:"center",isCustomCell:!0,Cell:({row:a})=>t.jsx("div",{style:{minWidth:"60px"},children:Ce(a.workingHrs)})},{Field_Name:"workingDelta",ColumnHeader:"Delay",Fied_Data:"string",isVisible:1,align:"center",isCustomCell:!0,Cell:({row:a})=>t.jsx("div",{style:{minWidth:"60px"},children:De(a.workingDelta)})},{Field_Name:"progress",ColumnHeader:"Progress",Fied_Data:"number",isVisible:1,align:"center",isCustomCell:!0,Cell:({row:a})=>t.jsxs("div",{className:"progress-cell-container",children:[t.jsxs("span",{className:"progress-pct",children:[a.progress,"%"]}),t.jsx("div",{className:"progress-bar-track",children:t.jsx("div",{className:"progress-bar-fill",style:{width:`${a.progress}%`}})})]})},{Field_Name:"actualCompletedDate",ColumnHeader:"Actual Completed Date",Fied_Data:"string",isVisible:1,align:"left"}];return t.jsx(t.Fragment,{children:t.jsx("div",{className:"table-wrapper",children:t.jsx(Oe,{headerTitle:"Project Progress",headerActions:t.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"10px",flexWrap:"wrap"},children:[t.jsxs("div",{className:"filter-date-badge-wrapper",id:"innerPillsBar",children:[(m.from||m.to)&&t.jsxs("div",{className:"filter-badge date-badge",children:[t.jsx("i",{className:"fa-regular fa-calendar"}),t.jsxs("span",{children:[m.from?se(m.from):"Start"," -"," ",m.to?se(m.to):"End"]})]}),m.projectStatus&&m.projectStatus!=="ALL"&&t.jsxs("div",{className:"filter-badge status-badge",children:[t.jsx("span",{className:"badge-lbl",children:"Status:"}),t.jsx("span",{children:m.projectStatus==="ACTIVE"?"Active Only":"Inactive Only"})]}),m.project&&m.project.length>0&&t.jsxs("div",{className:"filter-badge project-badge",children:[t.jsx("span",{className:"badge-lbl",children:"Proj:"}),t.jsx("span",{children:m.project.join(", ")})]}),m.taskType&&m.taskType.length>0&&t.jsxs("div",{className:"filter-badge task-badge",children:[t.jsx("span",{className:"badge-lbl",children:"Type:"}),t.jsx("span",{children:m.taskType.join(", ")})]}),m.task&&m.task.length>0&&t.jsxs("div",{className:"filter-badge task-badge",children:[t.jsx("span",{className:"badge-lbl",children:"Task:"}),t.jsx("span",{children:m.task.join(", ")})]}),m.employee&&m.employee.length>0&&t.jsxs("div",{className:"filter-badge resource-badge",children:[t.jsx("span",{className:"badge-lbl",children:"Resource:"}),t.jsx("span",{children:m.employee.join(", ")})]})]}),t.jsx(We,{showTopButton:!0,useSlider:!0,dialogOpen:Ee,onOpenDialog:Fe,onCloseDialog:$e,onSearch:Me,onReset:He,closeOnSearch:!1,children:Le()})]}),dataArray:e,columns:f,onClickFun:a=>J(a.project),disablePagination:!1,tableMaxHeight:700,CellSize:"medium",bodyFontSizePx:14,headerFontSizePx:15,PDFPrintOption:!1,ExcelPrintOption:!1,emptyMessage:"No matching records found. Try adjusting filters or click Reset.",tableProps:{sx:{width:"100%",minWidth:"100%"}}},"project-progress-main-table")})})}};return t.jsxs("div",{className:"project-progress-wrapper",children:[t.jsx("style",{children:yt}),t.jsx("div",{className:"dashboard-container",children:V?t.jsx("div",{style:{textAlign:"center",margin:"20px"},children:"Loading..."}):t.jsx("div",{className:"card-panel",children:st()})}),t.jsxs("div",{className:"hover-tooltip-card",style:{display:Se.visible?"block":"none",left:Se.x,top:Se.y},children:[t.jsx("div",{className:"tooltip-title",children:"Assigned Resources:"}),t.jsx("p",{children:Se.text})]})]})}export{kt as default};
