import{j as r,B as pe,Z as He,a1 as Q,n as _e}from"./mui-Cieyl3v9.js";import{r as E,a as Re}from"./vendor-BIUH9fz7.js";import{u as Be,a2 as We,a3 as Ye,a4 as Ge,a7 as Je,a8 as Ue,C as qe,a5 as Ke,as as Xe,F as ye,D as be,g as Ze,S as oe}from"./index-CUKn-4Oz.js";import"./xlsx-DMLx_f5p.js";const Qe=`
  @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css');
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');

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
    font-family: 'Plus Jakarta Sans', sans-serif;
  }

  /* Header & Navigation */
  .dashboard-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: var(--primary);
    border: 1px solid var(--border);
    padding: 8px 16px;
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-md);
    flex-wrap: wrap;
    gap: 10px;
  }
  .header-logo {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .brand-icon {
    font-size: 20px;
    color: var(--light);
  }
  .header-logo h1 {
    font-size: 15px;
    font-weight: 800;
    color: var(--light);
    letter-spacing: -0.5px;
  }
  .header-actions {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .back-btn {
    padding: 6px 12px;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border);
    background: var(--light);
    color: var(--text-main);
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 8px;
    transition: all 0.2s ease;
  }
  .back-btn:hover { background: #f8fafc; border-color: var(--text-light); }

  /* Applied Filters Bar */
  .applied-filters-bar {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
  }
  .filter-badge {
    background: #ffffff;
    border: 1px solid rgba(0, 0, 0, 0.12);
    padding: 6px 14px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;
    color: var(--text-dark);
    display: flex;
    align-items: center;
    gap: 6px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  }
  .badge-lbl { color: var(--text-light); font-weight: 600; }
  .date-badge {
    background: #ffffff;
    border-color: rgba(0, 0, 0, 0.12);
    color: #1c2d45;
    font-weight: 600;
  }
  .date-badge i {
    color: #8a6730;
  }

  /* Card Panels & Tables */
  .card-panel {
    background: transparent;
    border-radius: 0;
    padding: 0;
    box-shadow: none;
    border: none;
    display: flex;
    flex-direction: column;
    gap: 0;
  }
  .panel-title { display: flex; flex-direction: column; gap: 4px; }
  .panel-title h2 { font-size: 16px; font-weight: 800; color: var(--text-dark); margin: 0; }
  .panel-title p, .panel-title .helper-txt { font-size: 12px; color: var(--text-light); }
  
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
  
  .proj-title { color: var(--primary); font-weight: 700; font-size: 15px; }
  .task-title { font-weight: 700; color: var(--text-dark); font-size: 14px; }
  
  .indicator-badge {
    background: #f1f5f9;
    padding: 4px 10px;
    border-radius: 12px;
    font-size: 13px;
    font-weight: 600;
    color: var(--text-dark);
  }
  .team-badge {
    background: rgba(205, 163, 99, 0.1);
    color: #8a6730;
    border: 1px solid rgba(205, 163, 99, 0.25);
    cursor: help;
  }

  .panel-header-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
  .panel-actions-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
  .filter-date-badge-wrapper { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }

  /* Nested Table Detail Rows */
  .drilldown-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
  .drilldown-title { display: flex; align-items: center; gap: 12px; }
  .drilldown-title h2 { font-size: 16px; font-weight: 800; color: var(--text-dark); margin: 0; }
  .back-icon-btn {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    border: 1px solid var(--border);
    background: var(--light);
    color: var(--text-dark);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
  }
  .back-icon-btn:hover { background: #f1f5f9; }
  
  .toggle-all-rows-btn-inline {
    background: transparent;
    border: none;
    color: var(--light);
    cursor: pointer;
    font-size: 13px;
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
  .nested-table-container {
    padding: 0;
  }
  .nested-table-container h4 { font-size: 14px; font-weight: 700; color: var(--text-dark); margin-bottom: 12px; padding: 0 16px; }
  .nested-dashboard-table { width: 100%; border-collapse: collapse; }
  .nested-dashboard-table th { padding: 10px 12px; font-size: 13px; background: #f1f5f9; border-bottom: 1px solid var(--border); }
  .nested-dashboard-table td { padding: 12px; font-size: 13px; border-bottom: 1px solid #f1f5f9; }

  /* Float Team tooltip */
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
  }
  .tooltip-title { font-size: 10px; font-weight: 700; color: var(--secondary); text-transform: uppercase; margin-bottom: 2px; }
  .hover-tooltip-card p { font-size: 11px; line-height: 1.4; margin: 0; }
  .no-data { text-align: center; padding: 40px; color: var(--text-light); }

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
`;function ge(s){if(s==null||s==="-"||s==="")return null;if(typeof s=="number")return s;let l=String(s).trim();if(!l||l==="-")return null;l.includes("T")&&(l=l.split("T")[1]);const o=l.split(" ");if(o.length===2&&(o[1].toUpperCase()==="AM"||o[1].toUpperCase()==="PM")){const f=o[0].split(":");let g=parseInt(f[0],10);const h=parseInt(f[1]||"0",10);return isNaN(g)||isNaN(h)?null:(o[1].toUpperCase()==="PM"&&g!==12&&(g+=12),o[1].toUpperCase()==="AM"&&g===12&&(g=0),g*60+h)}const c=l.split(":");if(c.length>=2){const f=parseInt(c[0],10),g=parseInt(c[1],10);if(!isNaN(f)&&!isNaN(g))return f*60+g}const j=parseFloat(l);return isNaN(j)?null:j}function U(s){if(!s||s==="-")return"-";const l=ge(s);if(l===null)return s;let o=Math.floor(l/60);const c=l%60,j=o>=12?"PM":"AM";return o=o%12,o===0&&(o=12),`${o}:${String(c).padStart(2,"0")} ${j}`}function ve(s,l,o){const c=ge(s),j=ge(l);if(c!==null&&j!==null){let f=j-c;f<0&&(f+=1440);const g=Math.floor(f/60),h=f%60;return g+"h "+String(h).padStart(2,"0")+"m"}if(o){const f=he(o);if(f>0){const g=Math.floor(f/60),h=f%60;return g+"h "+String(h).padStart(2,"0")+"m"}}return"-"}function he(s){if(s==null||s==="-")return 0;if(typeof s=="number")return s;let l=String(s).trim();if(!l||l==="-")return 0;if(l.includes("T")&&(l=l.split("T")[1]),l.includes("h")||l.includes("m")){const c=l.split(" ");let j=0;for(const f of c)if(f.includes("h")){const g=parseInt(f,10);isNaN(g)||(j+=g*60)}else if(f.includes("m")){const g=parseInt(f,10);isNaN(g)||(j+=g)}return j}if(l.includes(":")){const c=l.split(":"),j=parseInt(c[0],10)||0,f=parseInt(c[1],10)||0;return j*60+f}const o=parseFloat(l);return isNaN(o)?0:o}function K(s){if(!s)return"-";const l=s.split("-");if(l.length!==3)return s;const[o,c,j]=l,f=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],g=parseInt(c,10)-1;return j+" "+(f[g]||c)+" "+o}function ke(s){const l=new Set;return s.filter(o=>{const c=[o.date,o.project,o.taskName,o.employee].join("|");return l.has(c)?!1:(l.add(c),!0)})}function ee(s){if(!s||typeof s!="string")return!1;const l=s.trim();return l!==""&&l!=="-"&&l.toLowerCase()!=="unassigned"&&l.toLowerCase()!=="employee"}function ie(s){if(!s)return!0;if(s.Del_Flag===!0||String(s.Del_Flag).toLowerCase()==="true"||String(s.del_flag).toLowerCase()==="true")return!1;const l=String(s.Project_Status??s.project_status??s.Project_Status_Name??s.Project_Status_Id??s.project_status_id??s.Project_ID_Status??s.Project_Stat??s.statusText??s.status??s.Status??"").trim().toLowerCase();if(l==="inactive"||l==="disabled"||l==="completed"||l==="closed"||l==="0"||l==="false")return!1;const o=s.Project_Status??s.project_status??s.Project_ID_Status??s.Project_Status_Id??s.project_status_id??s.Project_Status_ID??s.Project_Stat??s.project_stat??s.Status??s.status;if(o!=null&&o!==""){const j=Number(o);if(!isNaN(j)){if(j===0||j===2)return!1;if(j===1)return!0}}const c=s.IsActive??s.is_active??s.Is_Active??s.Active??s.active;if(c!=null&&c!==""){const j=Number(c);if(!isNaN(j)&&j===0||c===!1||String(c).toLowerCase()==="false")return!1}return!0}function ue(s){let l=0,o=0,c=0,j=0,f="",g="",h="";const z=new Set;s.forEach(C=>{const L=C.startDate&&C.startDate!=="-"?C.startDate:C.date&&C.date!=="-"?C.date:"",e=C.endDate&&C.endDate!=="-"?C.endDate:L;L&&((!f||L<f)&&(f=L),z.add(L)),e&&((!g||e>g)&&(g=e),z.add(e)),C.executedStatus==="Completed"&&(!h||e&&e>h)&&(h=e);const p=ve(C.assignedStart,C.assignedEnd,C.assignedDurationRaw),d=he(p);l+=d;const u=he(C.executedDuration);c+=u,C.executedStatus==="Completed"||C.executedStatus==="In Progress"?o+=u:j+=d});const R=l>0?Math.round(o/l*100):0;let V="";const H=j/60;H>0?V=H.toFixed(1)+"h":V="0.0h";const B=c;let O="";const Y=(l-B)/60;Y<0?O=Y.toFixed(1)+"h":Y>0?O="+"+Y.toFixed(1)+"h":O="0.0h";const m=h?K(h):"-",G=(l/60).toFixed(1)+"h",J=z.size,X=`${J} ${J===1?"day":"days"}`,N=`${G} (${X})`;return{startDate:f?K(f):"-",endDate:g?K(g):"-",actualCompletedDate:m,assignHrs:N,completedHrs:(o/60).toFixed(1)+"h",delayHrs:V,workingHrs:(B/60).toFixed(1)+"h",workingDelta:O,progress:R}}const et=()=>{const s=new Date,l=s.getFullYear(),o=s.getMonth(),c=new Date(l,o,1),j=new Date(l,o+1,0),f=g=>{const h=g.getFullYear(),z=String(g.getMonth()+1).padStart(2,"0"),R=String(g.getDate()).padStart(2,"0");return`${h}-${z}-${R}`};return{startDate:f(c),endDate:f(j)}},{startDate:me,endDate:fe}=et(),De=new Map,q=s=>Array.isArray(s)?s:s?.data?.items&&Array.isArray(s.data.items)?s.data.items:s?.data?.data&&Array.isArray(s.data.data)?s.data.data:s?.data&&Array.isArray(s.data)?s.data:s?.items&&Array.isArray(s.items)?s.items:[],tt=s=>{const l=new Map;for(let o=0;o<s.length;o++){const c=s[o],j=c.Task_Assign_dt||c.Sch_Start_Date||c.Sch_Date||"",f=j?String(j).slice(0,10):"",g=String(c.Sch_Id??"").trim(),h=String(c.Sch_Time||c.Sch_Est_Start_Time||"").trim(),z=String(c.EN_Time||c.Sch_Est_End_Time||"").trim(),R=g?`${c.Emp_Id??""}_${c.Task_Id??""}_${g}_${f}_${h}_${z}`:c.Id||`${c.Emp_Id??""}_${c.Task_Id??""}_${f}_${h}_${z}_${o}`;l.has(R)||l.set(R,c)}return Array.from(l.values())},at=s=>{const l=new Map;for(let o=0;o<s.length;o++){const c=s[o],j=c.Work_Dt||c.workDate||c.Work_Date||"",f=j?String(j).slice(0,10):"",g=c.Work_Id,h=g?`${g}_${f}`:`${c.Task_Id??""}_${c.Sch_Id??""}_${c.Emp_Id??""}_${c.Start_Time||""}_${f}_${o}`;l.has(h)||l.set(h,c)}return Array.from(l.values())},Ne=(s,l,o,c,j,f,g)=>{const h=tt(s),z=at(l),R=new Map;o.forEach(e=>{const p=e.Emp_Id??e.emp_id??e.Id??e.value,d=e.Emp_Name??e.emp_name??e.Name??e.label;p!=null&&d&&R.set(String(p).trim(),String(d).trim())});const V=e=>{if(e.Emp_Name&&typeof e.Emp_Name=="string"&&e.Emp_Name.trim()!==""&&e.Emp_Name.trim()!=="Employee")return e.Emp_Name.trim();const p=e.Emp_Id??e.emp_id??e.Assigned_Emp_Id;if(p!=null&&String(p).trim()!==""){const d=R.get(String(p).trim());if(d)return d}return"-"},H=new Map;j.forEach(e=>{const p=e.Task_Type_Id??e.task_type_id??e.Id,d=e.Task_Type??e.task_type??e.Task_Type_Name??e.Name;p!=null&&d&&H.set(String(p).trim(),String(d).trim())});const B=e=>{const p=e.Task_Type_Id??e.task_type_id??e.Schedule_Task_Type_Id??e.taskDetails?.Task_Type_Id??e.projectDetails?.Task_Type_Id;if(p!=null&&String(p).trim()!==""){const u=H.get(String(p).trim());if(u)return u}const d=e.Task_Type??e.task_type??e.taskType??e.taskDetails?.Task_Type??e.projectDetails?.Task_Type;return d&&typeof d=="string"&&d.trim()!==""&&d.trim()!=="Development"?d.trim():"-"},O=new Map,Y=new Map;c.forEach(e=>{const p=ie(e),d=e.Project_Id??e.project_id??e.Id,u=e.Project_Name??e.project_name??e.Name;d!=null&&String(d).trim()!==""&&(O.set(String(d).trim().toLowerCase(),p),u&&Y.set(String(d).trim(),String(u).trim())),u&&String(u).trim()!==""&&O.set(String(u).trim().toLowerCase(),p)});const m=e=>{if(!e||!ie(e))return!1;const p=e.Project_Id??e.project_id??e.taskDetails?.Project_Id??e.projectDetails?.Project_Id;if(p!=null&&String(p).trim()!==""){const u=String(p).trim().toLowerCase();if(O.has(u)&&!O.get(u))return!1}const d=e.Project_Name??e.project_name??e.taskDetails?.Project_Name??e.projectDetails?.Project_Name;if(d&&String(d).trim()!==""){const u=String(d).trim().toLowerCase();if(O.has(u)&&!O.get(u))return!1}return!0},G=new Map;f.forEach(e=>{const p=e.schId??e.Sch_Id??e.Id??e.id??e.Schedule_Sch_Id;if(p!=null&&String(p).trim()!==""){const d=String(p).trim(),u=e.schType??e.Sch_Type??e.Sch_Type_Id??e.schTypeId??e.Schedule_Sch_Type??e.SCH_TYPE??e.sch_type;u!=null&&u!==""&&G.set(d,u)}}),h.forEach(e=>{const p=e.schId??e.Sch_Id??e.Id??e.id??e.Schedule_Sch_Id;if(p!=null&&String(p).trim()!==""){const d=String(p).trim(),u=e.schType??e.Sch_Type??e.Sch_Type_Id??e.schTypeId??e.Schedule_Sch_Type??e.SCH_TYPE??e.sch_type;u!=null&&u!==""&&!G.has(d)&&G.set(d,u)}});const J=e=>{if(!e)return"-";const p=b=>{if(b==null||b===""||b==="-")return null;const D=String(b).trim().toLowerCase();if(D==="2"||D==="repetitive"||D==="repetative")return"Repetitive";if(D==="1"||D==="onetime"||D==="one-time"||D==="one time")return"One Time";const F=Number(D);return F===2?"Repetitive":F===1?"One Time":null},d=e.Sch_Type??e.schType??e.Sch_Type_Id??e.schTypeId??e.Schedule_Sch_Type??e.Schedule_Sch_Type_Id??e.sch_type??e.sch_type_id??e.Sch_Type_Name??e.SCH_TYPE,u=p(d);if(u)return u;const A=e.Sch_Id??e.sch_id??e.schId??e.Id??e.id??e.Schedule_Sch_Id;if(A!=null&&String(A).trim()!==""&&String(A).trim()!=="-"){const b=String(A).trim();if(G.has(b)){const D=p(G.get(b));if(D)return D}}const I=e.schPlanId??e.Schedule_Sch_Plan_Id??e.Sch_Plan_Id??e.sch_plan_id;if(I!=null&&I!==""&&!isNaN(Number(I))){const b=Number(I);if(b===5)return"One Time";if(b>0&&b!==5)return"Repetitive"}if(e.planType&&typeof e.planType=="string"){const b=e.planType.toLowerCase();if(b.includes("day")||b.includes("week")||b.includes("month")||b.includes("repetitive")||b.includes("repetative"))return"Repetitive";if(b.includes("one"))return"One Time"}return"-"},X=new Map;g.forEach(e=>{const p=e.Task_Id??e.task_id??e.Id,d=e.Task_Name??e.task_name??e.Name;p!=null&&d&&X.set(String(p).trim(),String(d).trim())});const N=[],C=new Set,L=new Set;for(const e of h){const p=m(e),d=e.Sch_Time||e.Sch_Est_Start_Time||e.Start_Time||"09:30:00",u=e.EN_Time||e.Sch_Est_End_Time||e.End_Time||"18:30:00",A=e.Task_Sch_Duaration||e.Tot_Minutes,I=e.Task_Assign_dt||e.Sch_Start_Date||e.Sch_Date||"",b=I?String(I).split("T")[0]:"",D=e.Sch_Id??e.sch_id??e.schId,F=e.Project_Name||"General",W=e.Task_Name||`Task ${e.Task_Id}`;N.push({schId:D,date:b||"-",startDate:b||"-",endDate:b||"-",project:F,taskName:W,taskType:B(e),scheduleType:J(e),employee:V(e),assignedStart:U(d),assignedEnd:U(u),assignedDurationRaw:A,assignedStatus:e.Invovled_Stat===3?"Completed":e.Invovled_Stat===2?"In Progress":"New",executedStart:U(e.Start_Time||d),executedEnd:U(e.End_Time||u),executedDuration:e.Tot_Minutes?`${Math.floor(e.Tot_Minutes/60)}h ${String(e.Tot_Minutes%60).padStart(2,"0")}m`:e.Task_Sch_Duaration||"8h 00m",executedStatus:e.Invovled_Stat===3?"Completed":e.Invovled_Stat===2?"In Progress":"-",isProjectActive:p}),C.add(`${String(F).trim().toLowerCase()}|${String(W).trim().toLowerCase()}`),D!=null&&String(D).trim()!==""&&L.add(String(D).trim()),e.Id!=null&&L.add(`emp_sch_${e.Id}`)}for(const e of z){const p=m(e),d=e.Start_Time||e.Sch_Est_Start_Time||e.Sch_Time||"09:30:00",u=e.End_Time||e.Sch_Est_End_Time||e.EN_Time||"18:30:00",A=e.Tot_Minutes||e.Task_Sch_Duaration,I=e.Work_Dt||e.Sch_Start_Date||e.Sch_Date||"",b=I?String(I).split("T")[0]:"",D=e.Sch_Id??e.sch_id??e.schId,F=e.Project_Name||e.taskDetails?.Project_Name||"General",W=e.Task_Name||e.taskDetails?.Task_Name||`Task ${e.Task_Id}`;N.push({schId:D,date:b||"-",startDate:b||"-",endDate:b||"-",project:F,taskName:W,taskType:B(e),scheduleType:J(e),employee:V(e),assignedStart:U(d),assignedEnd:U(u),assignedDurationRaw:A,assignedStatus:e.Work_Status==="Completed"||e.Work_Status==="3"?"Completed":"In Progress",executedStart:U(d),executedEnd:U(u),executedDuration:e.Tot_Minutes?`${Math.floor(e.Tot_Minutes/60)}h ${String(e.Tot_Minutes%60).padStart(2,"0")}m`:e.Task_Sch_Duaration||"8h 00m",executedStatus:e.Work_Status==="Completed"||e.Work_Status==="3"?"Completed":"In Progress",isProjectActive:p}),C.add(`${String(F).trim().toLowerCase()}|${String(W).trim().toLowerCase()}`),D!=null&&String(D).trim()!==""&&L.add(String(D).trim())}for(const e of f){const p=m(e);let d=e.Project_Name??e.projectName??e.project_name??e.taskDetails?.Project_Name??e.projectDetails?.Project_Name;const u=e.Project_Id??e.project_id??e.taskDetails?.Project_Id??e.projectDetails?.Project_Id;!d&&u!==void 0&&u!==null&&(d=Y.get(String(u).trim()));let A=e.Task_Name??e.taskName??e.task_name??e.taskDetails?.Task_Name;const I=e.Task_Id??e.task_id??e.taskDetails?.Task_Id;if(!A&&I!==void 0&&I!==null&&(A=X.get(String(I).trim())),!d&&u&&(d=`Project ${u}`),!A&&I&&(A=`Task ${I}`),!d||!A)continue;const b=e.Sch_Id??e.sch_id??e.schId??e.Id??e.id,D=b!=null?String(b).trim():"",F=e.Id?`emp_sch_${e.Id}`:"";if(D&&L.has(D)||F&&L.has(F))continue;const W=e.Schedule_Sch_Start_Date||e.Sch_Start_Date||e.schStartDate||e.Task_Assign_dt||e.Sch_Date||e.schDate||e.Work_Dt||"",se=e.Schedule_Sch_End_Date||e.Sch_End_Date||e.schEndDate||e.Task_Assign_dt||e.Sch_Date||e.schDate||e.Work_Dt||"",te=W?String(W).split("T")[0]:"",le=se?String(se).split("T")[0]:te,M=e.Sch_Time||e.Sch_Est_Start_Time||e.Start_Time||"09:30:00",ae=e.EN_Time||e.Sch_Est_End_Time||e.End_Time||"18:30:00",ne=e.Schedule_Task_Sch_Duaration||e.Task_Sch_Duaration||e.schDuaration||e.Sch_Duration||e.Tot_Minutes||"8h 00m";N.push({schId:D||void 0,date:te||"-",startDate:te||"-",endDate:le||"-",project:String(d).trim(),taskName:String(A).trim(),taskType:B(e),scheduleType:J(e),employee:V(e),assignedStart:U(M),assignedEnd:U(ae),assignedDurationRaw:ne,assignedStatus:e.Invovled_Stat===3?"Completed":e.Invovled_Stat===2?"In Progress":"New",executedStart:"-",executedEnd:"-",executedDuration:"-",executedStatus:"-",isProjectActive:p}),D&&L.add(D),F&&L.add(F),C.add(`${String(d).trim().toLowerCase()}|${String(A).trim().toLowerCase()}`)}for(const e of g){const p=m(e);let d=e.Project_Name??e.project_name??e.taskDetails?.Project_Name??e.projectDetails?.Project_Name;const u=e.Project_Id??e.project_id??e.taskDetails?.Project_Id;!d&&u!==void 0&&u!==null&&(d=Y.get(String(u).trim())),!d&&u&&(d=`Project ${u}`);const A=e.Task_Name??e.task_name??e.Name;if(!d||!A)continue;const I=`${String(d).trim().toLowerCase()}|${String(A).trim().toLowerCase()}`;C.has(I)||(N.push({date:"-",project:String(d).trim(),taskName:String(A).trim(),taskType:B(e),scheduleType:J(e),employee:"Unassigned",assignedStart:"-",assignedEnd:"-",assignedDurationRaw:"0",assignedStatus:"New",executedStart:"-",executedEnd:"-",executedDuration:"-",executedStatus:"-",isProjectActive:p}),C.add(I))}return{mappedData:N,empList:o,projList:c}},Te=s=>{if(!s)return null;const l=De.get(s);if(l)return l;const o=Ze();if(o.employees.length>0&&o.projects.length>0&&o.tasks.length>0&&o.projectSchedules.length>0&&o.projectEmpSchedules.length>0&&o.workData.length>0){const c=new Map(o.employees.map(h=>[String(h.Emp_Id),h.Emp_Name])),j=new Map(o.projects.map(h=>[String(h.Project_Id),h.Project_Name])),f=o.projectEmpSchedules.map(h=>({...h,Emp_Name:h.Emp_Name||c.get(String(h.Emp_Id))||`Employee ${h.Emp_Id}`,Project_Name:h.Project_Name||j.get(String(h.Project_Id||""))||`Project ${h.Project_Id||""}`})),g=Ne(f,o.workData,o.employees,o.projects,o.taskTypes,o.projectSchedules,o.tasks);return{workData:g.mappedData,backendEmployees:g.empList,backendProjects:g.projList}}return null},it=()=>{const{token:s,user:l,currentCompany:o,isSwitchingCompany:c}=Be(),j=o?.companyId??l?.Company_Id??null,f=s?`${s}::${j??"default"}`:"",g=E.useMemo(()=>Te(f),[]),[h,z]=E.useState(()=>g?.workData??[]),[R,V]=E.useState(!g),[H,B]=E.useState(null),[O,Y]=E.useState({}),[m,G]=E.useState({projectStatus:"ACTIVE",from:me,to:fe,project:[],taskType:[],task:[],employee:[]}),[J,X]=E.useState(!0),[N,C]=E.useState({projectStatus:"ACTIVE",from:me,to:fe,project:[],taskType:[],task:[],employee:[]}),[L,e]=E.useState({show:!1,x:0,y:0,text:""}),[p,d]=E.useState(()=>g?.backendEmployees??[]),[u,A]=E.useState(()=>g?.backendProjects??[]),I=E.useRef(0),b=E.useRef(!0),D=E.useRef(!!g);E.useEffect(()=>(b.current=!0,()=>{b.current=!1}),[]);const F=E.useCallback(async(a=!1)=>{if(!s){V(!1);return}const n=++I.current;try{if(We(j),!a&&f){const v=Te(f);v&&(d(v.backendEmployees),A(v.backendProjects),z(v.workData),V(!1),a=!0)}a||V(!0);const x=Ye(j).then(v=>{if(b.current&&I.current===n){const $=q(v);$.length>0&&d($)}return v}),_=Ge(j,void 0,void 0,a).then(v=>{if(b.current&&I.current===n){const $=q(v);$.length>0&&A($)}return v}),[y,k,T,P,t,i,S]=await Promise.all([Je({},j),Ue({},j),x,_,qe({address:"masters/taskType/",method:"GET"}).catch(()=>null),Ke().catch(()=>[]),Xe(j,void 0,void 0,a).catch(()=>[])]);if(!b.current||I.current!==n)return;const w=Ne(q(y),q(k),q(T),q(P),q(t),q(i),q(S));f&&De.set(f,{workData:w.mappedData,backendEmployees:w.empList,backendProjects:w.projList}),d(w.empList),A(w.projList),z(w.mappedData)}catch(x){console.error("API fetch error in ProjectPlan",x),b.current&&I.current===n&&!a&&z([])}finally{b.current&&I.current===n&&V(!1)}},[s,j,f]);E.useEffect(()=>{c||(D.current?(D.current=!1,F(!0)):F(!1))},[F,c]);const W=()=>{C({...m}),X(!0)},se=()=>{X(!1)},te=()=>{if(N.from&&N.to&&N.from>N.to){alert("From Date cannot be greater than To Date.");return}G({...N})},le=()=>{const a={projectStatus:"ACTIVE",from:me,to:fe,project:[],taskType:[],task:[],employee:[]};C({...a}),G({...a}),B(null)},M=E.useMemo(()=>{const a=new Map;return u.forEach(n=>{const x=n.Project_Name||n.project_name||n.Name,_=ie(n)?1:0;x&&(a.set(String(x).trim(),_),a.set(String(x).trim().toLowerCase(),_));const y=n.Project_Id??n.project_id??n.Id;y!=null&&a.set(String(y),_)}),a},[u]),ae=E.useMemo(()=>{let a=[...h];const{projectStatus:n,from:x,to:_,project:y,taskType:k,task:T,employee:P}=m;if(n&&n!=="ALL"&&(a=a.filter(t=>{let i=t.isProjectActive;if(i===void 0&&t.project){const S=M.get(t.project)??M.get(String(t.project).trim().toLowerCase());S!==void 0&&(i=S!==0)}return i===void 0?!0:n==="ACTIVE"?i===!0:i===!1})),(x||_)&&(a=a.filter(t=>{if(!t.date||t.date==="-")return!0;const i=t.startDate&&t.startDate!=="-"?t.startDate:t.date,S=t.endDate&&t.endDate!=="-"?t.endDate:i;return!(x&&S<x||_&&i>_)})),y&&y.length>0){const t=new Set(y.map(i=>String(i).trim().toLowerCase()));a=a.filter(i=>i.project&&t.has(String(i.project).trim().toLowerCase()))}if(k&&k.length>0){const t=new Set(k.map(i=>String(i).trim().toLowerCase()));a=a.filter(i=>i.taskType&&t.has(String(i.taskType).trim().toLowerCase()))}if(T&&T.length>0){const t=new Set(T.map(i=>String(i).trim().toLowerCase()));a=a.filter(i=>i.taskName&&t.has(String(i.taskName).trim().toLowerCase()))}if(P&&P.length>0){const t=new Set(P.map(i=>String(i).trim().toLowerCase()));a=a.filter(i=>i.employee&&t.has(String(i.employee).trim().toLowerCase()))}return a},[h,m,M]),ne=E.useMemo(()=>{let a=[...h];const{from:n,to:x,employee:_,taskType:y,task:k,projectStatus:T}=N;T&&T!=="ALL"&&(a=a.filter(t=>{let i=t.isProjectActive;if(i===void 0&&t.project){const S=M.get(t.project)??M.get(String(t.project).trim().toLowerCase());S!==void 0&&(i=S!==0)}return i===void 0?!0:T==="ACTIVE"?i===!0:i===!1})),n&&(a=a.filter(t=>!t.date||t.date==="-"||t.date>=n)),x&&(a=a.filter(t=>!t.date||t.date==="-"||t.date<=x)),_&&_.length>0&&(a=a.filter(t=>t.employee&&_.includes(t.employee))),y&&y.length>0&&(a=a.filter(t=>t.taskType&&y.includes(t.taskType))),k&&k.length>0&&(a=a.filter(t=>t.taskName&&k.includes(t.taskName)));const P=new Set;return a.forEach(t=>{t.project&&P.add(t.project)}),u.length>0&&_.length===0&&k.length===0&&y.length===0&&u.forEach(t=>{const i=ie(t);if(T==="ACTIVE"&&!i||T==="INACTIVE"&&i)return;const S=t.Project_Name||t.project_name||t.Name;S&&P.add(String(S).trim())}),Array.from(P).sort()},[u,h,N,M]),we=E.useMemo(()=>{let a=[...h];const{from:n,to:x,project:_,employee:y,task:k,projectStatus:T}=N;T&&T!=="ALL"&&(a=a.filter(t=>{let i=t.isProjectActive;if(i===void 0&&t.project){const S=M.get(t.project)??M.get(String(t.project).trim().toLowerCase());S!==void 0&&(i=S!==0)}return i===void 0?!0:T==="ACTIVE"?i===!0:i===!1})),n&&(a=a.filter(t=>!t.date||t.date==="-"||t.date>=n)),x&&(a=a.filter(t=>!t.date||t.date==="-"||t.date<=x)),_&&_.length>0&&(a=a.filter(t=>t.project&&_.includes(t.project))),y&&y.length>0&&(a=a.filter(t=>t.employee&&y.includes(t.employee))),k&&k.length>0&&(a=a.filter(t=>t.taskName&&k.includes(t.taskName)));const P=new Set;return a.forEach(t=>{t.taskType&&t.taskType!=="-"&&P.add(t.taskType)}),Array.from(P).sort()},[h,N,M]),Ie=E.useMemo(()=>{let a=[...h];const{from:n,to:x,project:_,employee:y,taskType:k,projectStatus:T}=N;T&&T!=="ALL"&&(a=a.filter(t=>{let i=t.isProjectActive;if(i===void 0&&t.project){const S=M.get(t.project)??M.get(String(t.project).trim().toLowerCase());S!==void 0&&(i=S!==0)}return i===void 0?!0:T==="ACTIVE"?i===!0:i===!1})),n&&(a=a.filter(t=>!t.date||t.date==="-"||t.date>=n)),x&&(a=a.filter(t=>!t.date||t.date==="-"||t.date<=x)),_&&_.length>0&&(a=a.filter(t=>t.project&&_.includes(t.project))),y&&y.length>0&&(a=a.filter(t=>t.employee&&y.includes(t.employee))),k&&k.length>0&&(a=a.filter(t=>t.taskType&&k.includes(t.taskType)));const P=new Set;return a.forEach(t=>{t.taskName&&P.add(t.taskName)}),Array.from(P).sort()},[h,N,M]),Ce=E.useMemo(()=>{let a=[...h];const{from:n,to:x,project:_,taskType:y,task:k,projectStatus:T}=N;T&&T!=="ALL"&&(a=a.filter(t=>{let i=t.isProjectActive;if(i===void 0&&t.project){const S=M.get(t.project)??M.get(String(t.project).trim().toLowerCase());S!==void 0&&(i=S!==0)}return i===void 0?!0:T==="ACTIVE"?i===!0:i===!1})),n&&(a=a.filter(t=>!t.date||t.date==="-"||t.date>=n)),x&&(a=a.filter(t=>!t.date||t.date==="-"||t.date<=x)),_&&_.length>0&&(a=a.filter(t=>t.project&&_.includes(t.project))),y&&y.length>0&&(a=a.filter(t=>t.taskType&&y.includes(t.taskType))),k&&k.length>0&&(a=a.filter(t=>t.taskName&&k.includes(t.taskName)));const P=new Set;return a.forEach(t=>{t.employee&&ee(t.employee)&&P.add(t.employee)}),p.length>0&&_.length===0&&k.length===0&&y.length===0&&p.forEach(t=>{const i=t.Emp_Name||t.emp_name||t.Emp_Name_Full||t.Name;i&&ee(i)&&P.add(String(i).trim())}),Array.from(P).sort()},[p,h,N,M]),Pe=()=>{B(null)},Ee=a=>{B(a)},Ae=a=>{Y(n=>({...n,[a]:!n[a]}))},xe=(a,n)=>{const x=n.split("||").filter(Boolean).join(", ");e({show:!0,x:a.clientX+12,y:a.clientY+12,text:x||"No resources assigned"})},je=()=>{e(a=>({...a,show:!1}))},Z=(a,n)=>{C(x=>{const _={...x,[a]:n};return a==="projectStatus"&&x.projectStatus!==n&&(_.project=[],_.taskType=[],_.task=[],_.employee=[]),_})},Me=E.useMemo(()=>N.project.filter(a=>ne.includes(a)),[N.project,ne]),Se=()=>r.jsxs(pe,{display:"flex",flexDirection:"column",gap:2,sx:{pt:.5},children:[r.jsxs(pe,{display:"flex",gap:1.5,children:[r.jsx(Q,{size:"small",sx:{flex:1},children:r.jsx(_e,{type:"date",size:"small",fullWidth:!0,value:N.from,onChange:a=>Z("from",a.target.value),InputLabelProps:{shrink:!0},sx:{backgroundColor:"#fff","& .MuiOutlinedInput-notchedOutline":{borderColor:"#d1d5db"},"&:hover .MuiOutlinedInput-notchedOutline":{borderColor:"#cda363"}}})}),r.jsx(Q,{size:"small",sx:{flex:1},children:r.jsx(_e,{type:"date",size:"small",fullWidth:!0,value:N.to,onChange:a=>Z("to",a.target.value),InputLabelProps:{shrink:!0},sx:{backgroundColor:"#fff","& .MuiOutlinedInput-notchedOutline":{borderColor:"#d1d5db"},"&:hover .MuiOutlinedInput-notchedOutline":{borderColor:"#cda363"}}})})]}),r.jsx(Q,{size:"small",fullWidth:!0,children:r.jsx(oe,{multiple:!0,value:Me,onChange:a=>{const n=a.target.value,x=Array.isArray(n)?n:typeof n=="string"&&n?n.split(","):[];Z("project",x)},allOptionLabel:"All Projects",allOptionValue:"",searchPlaceholder:"Search projects...",options:ne.map(a=>({value:a,label:a}))})}),r.jsx(Q,{size:"small",fullWidth:!0,children:r.jsx(oe,{multiple:!0,value:N.taskType,onChange:a=>{const n=a.target.value,x=Array.isArray(n)?n:typeof n=="string"&&n?n.split(","):[];Z("taskType",x)},allOptionLabel:"All Task Types",allOptionValue:"",searchPlaceholder:"Search task types...",options:we.map(a=>({value:a,label:a}))})}),r.jsx(Q,{size:"small",fullWidth:!0,children:r.jsx(oe,{multiple:!0,value:N.task,onChange:a=>{const n=a.target.value,x=Array.isArray(n)?n:typeof n=="string"&&n?n.split(","):[];Z("task",x)},allOptionLabel:"All Tasks",allOptionValue:"",searchPlaceholder:"Search tasks...",options:Ie.map(a=>({value:a,label:a}))})}),r.jsx(Q,{size:"small",fullWidth:!0,children:r.jsx(oe,{multiple:!0,value:N.employee,onChange:a=>{const n=a.target.value,x=Array.isArray(n)?n:typeof n=="string"&&n?n.split(","):[];Z("employee",x)},allOptionLabel:"All Employees",allOptionValue:"",searchPlaceholder:"Search employees...",options:Ce.map(a=>({value:a,label:a}))})}),r.jsx(Q,{size:"small",fullWidth:!0,children:r.jsx(oe,{value:N.projectStatus,onChange:a=>Z("projectStatus",a.target.value),allOptionLabel:"All Status",allOptionValue:"ALL",searchPlaceholder:"Search status...",options:[{value:"ACTIVE",label:"Active Only"},{value:"INACTIVE",label:"Inactive Only"}]})})]}),Le=E.useMemo(()=>{const a=ke(ae),n={},{projectStatus:x,project:_,taskType:y,task:k,employee:T}=m,P=y&&y.length>0||k&&k.length>0||T&&T.length>0,t=_&&_.length>0?new Set(_.map(S=>String(S).trim().toLowerCase())):null;return u.forEach(S=>{const w=S.Project_Name||S.project_name||S.Name;if(!w)return;const v=String(w).trim();if(!v)return;const $=ie(S);x==="ACTIVE"&&!$||x==="INACTIVE"&&$||t&&!t.has(v.toLowerCase())||P||n[v]||(n[v]=[])}),a.forEach(S=>{if(S.project){let w=S.isProjectActive;if(w===void 0){const v=M.get(S.project)??M.get(String(S.project).trim().toLowerCase());v!==void 0&&(w=v!==0)}if(x==="ACTIVE"&&w===!1||x==="INACTIVE"&&w===!0)return;n[S.project]||(!t||t.has(String(S.project).trim().toLowerCase()))&&(n[S.project]=[]),n[S.project]&&n[S.project].push(S)}}),Object.entries(n).sort((S,w)=>S[0].localeCompare(w[0])).map(([S,w])=>{const v=new Set(w.map(re=>re.taskName).filter(re=>re&&re!=="-")).size,$=new Set(w.map(re=>re.employee).filter(ee)),ce=$.size,Ve=Array.from($).join("||"),de=ue(w);return{project:S,taskCount:v,empCount:ce,empNames:Ve,startDate:de.startDate,assignHrs:de.assignHrs,endDate:de.endDate}})},[ae,m,u,M]),Fe=[{Field_Name:"project",ColumnHeader:"Project Name",Fied_Data:"string",isVisible:1,align:"left",isCustomCell:!0,Cell:({row:a})=>r.jsx("strong",{className:"proj-title",children:a.project})},{Field_Name:"taskCount",ColumnHeader:"Tasks",Fied_Data:"number",isVisible:1,align:"center",isCustomCell:!0,Cell:({row:a})=>r.jsx("span",{className:"indicator-badge",children:a.taskCount})},{Field_Name:"empCount",ColumnHeader:"Team Size",Fied_Data:"number",isVisible:1,align:"center",isCustomCell:!0,Cell:({row:a})=>r.jsxs("span",{className:"indicator-badge team-badge",onMouseMove:n=>xe(n,a.empNames),onMouseLeave:je,children:[r.jsx("i",{className:"fa-solid fa-users-viewfinder"})," ",a.empCount]})},{Field_Name:"startDate",ColumnHeader:"Schedule Start Date",Fied_Data:"string",isVisible:1,align:"center"},{Field_Name:"assignHrs",ColumnHeader:"Assign Hours",Fied_Data:"string",isVisible:1,align:"center",isCustomCell:!0,Cell:({row:a})=>r.jsx("div",{style:{minWidth:"110px"},children:a.assignHrs})},{Field_Name:"endDate",ColumnHeader:"Schedule End Date",Fied_Data:"string",isVisible:1,align:"center"}],$e=E.useMemo(()=>{if(!H)return[];const a=ae.filter(y=>y.project===H),n=ke(a),x={};return n.forEach(y=>{x[y.taskName]||(x[y.taskName]=[]),x[y.taskName].push(y)}),Object.entries(x).map(([y,k])=>{const T=new Set(k.map(v=>v.employee).filter(ee)),P=T.size,t=Array.from(T).join("||"),i=ue(k),S=k.find(v=>v.taskType&&v.taskType!=="-")?.taskType||k[0]?.taskType||"-",w={};return k.forEach(v=>{const $=ee(v.employee)?v.employee:"Not Assigned";w[$]||(w[$]=[]),w[$].push(v)}),{taskName:y,taskType:S,empCount:P,empNames:t,startDate:i.startDate,assignHrs:i.assignHrs,endDate:i.endDate,empGroups:w}})},[H,ae]),ze=[{Field_Name:"taskName",ColumnHeader:"Task Name",Fied_Data:"string",isVisible:1,align:"left",isCustomCell:!0,Cell:({row:a})=>r.jsx("span",{className:"task-title",children:a.taskName})},{Field_Name:"taskType",ColumnHeader:"Task Type",Fied_Data:"string",isVisible:1,align:"left",isCustomCell:!0,Cell:({row:a})=>r.jsx("span",{className:"task-title",style:{color:"var(--text-light)",fontSize:"13px",fontWeight:500},children:a.taskType})},{Field_Name:"empCount",ColumnHeader:"Resources",Fied_Data:"number",isVisible:1,align:"left",isCustomCell:!0,Cell:({row:a})=>r.jsxs("span",{className:"indicator-badge team-badge",onMouseMove:n=>xe(n,a.empNames),onMouseLeave:je,children:[r.jsx("i",{className:"fa-solid fa-user-gear"})," ",a.empCount]})},{Field_Name:"startDate",ColumnHeader:"Schedule Start Date",Fied_Data:"string",isVisible:1,align:"center"},{Field_Name:"assignHrs",ColumnHeader:"Assign Hours",Fied_Data:"string",isVisible:1,align:"center",isCustomCell:!0,Cell:({row:a})=>r.jsx("div",{style:{minWidth:"110px"},children:a.assignHrs})},{Field_Name:"endDate",ColumnHeader:"Schedule End Date",Fied_Data:"string",isVisible:1,align:"center"}],Oe=({row:a})=>{const n=a.empGroups,x=a.taskName;return r.jsx("div",{className:"my-expand-wrapper",children:r.jsx("table",{children:r.jsx("tbody",{children:Object.entries(n).map(([_,y])=>{const k=ue(y),T=x+"_"+_,P=!!O[T];return r.jsxs(Re.Fragment,{children:[r.jsxs("tr",{className:"clickable-row detail-row",onClick:()=>Ae(T),children:[r.jsx("td",{style:{borderBottom:"1px solid #f1f5f9"}}),r.jsx("td",{style:{borderBottom:"1px solid #f1f5f9"}}),r.jsx("td",{style:{borderBottom:"1px solid #f1f5f9"}}),r.jsxs("td",{style:{textAlign:"left",padding:"10px 12px",fontSize:"13px",borderBottom:"1px solid #f1f5f9"},children:[r.jsx("button",{className:`expand-row-indicator ${P?"rotated":""}`,style:{marginRight:"8px"},children:r.jsx("i",{className:"fa-solid fa-chevron-right"})}),r.jsx("strong",{children:ee(_)?_:"Not Assigned"}),ee(_)&&r.jsx("span",{className:"indicator-badge",style:{marginLeft:"6px"},title:"Total Schedules",children:y.length})]}),r.jsx("td",{style:{padding:"10px",fontSize:"13px",borderBottom:"1px solid #f1f5f9",textAlign:"center"},children:k.startDate}),r.jsx("td",{style:{padding:"10px",fontSize:"13px",borderBottom:"1px solid #f1f5f9",textAlign:"center"},children:k.assignHrs}),r.jsx("td",{style:{padding:"10px",fontSize:"13px",borderBottom:"1px solid #f1f5f9",textAlign:"center"},children:k.endDate})]}),P&&y.map((t,i)=>{const S=ve(t.assignedStart,t.assignedEnd,t.assignedDurationRaw),w=t.startDate&&t.startDate!=="-"?t.startDate:t.date&&t.date!=="-"?t.date:"",v=t.endDate&&t.endDate!=="-"?t.endDate:w||"",$=w?K(w):"-",ce=v?K(v):"-";return r.jsxs("tr",{className:"detail-row",children:[r.jsx("td",{style:{borderBottom:"1px solid #e2e8f0"}}),r.jsx("td",{style:{borderBottom:"1px solid #e2e8f0"}}),r.jsx("td",{style:{borderBottom:"1px solid #e2e8f0"}}),r.jsxs("td",{style:{textAlign:"left",padding:"8px 12px 8px 36px",fontSize:"12px",borderBottom:"1px solid #e2e8f0"},children:[r.jsxs("span",{style:{color:"var(--text-light)",marginRight:"6px"},children:["#",i+1]}),t.scheduleType||"-"]}),r.jsx("td",{style:{textAlign:"center",padding:"8px",fontSize:"12px",borderBottom:"1px solid #e2e8f0"},children:$}),r.jsx("td",{style:{textAlign:"center",padding:"8px",fontSize:"12px",borderBottom:"1px solid #e2e8f0"},children:S}),r.jsx("td",{style:{textAlign:"center",padding:"8px",fontSize:"12px",borderBottom:"1px solid #e2e8f0"},children:ce})]},i)})]},T)})})})})};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:Qe}),r.jsx("div",{className:"dashboard-container",children:r.jsx("div",{className:"card-panel",id:"dashboardPanel",children:R?r.jsxs(pe,{sx:{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",minHeight:400,gap:2,backgroundColor:"#ffffff",borderRadius:"12px",p:4,boxShadow:"0 2px 8px rgba(0,0,0,0.05)",my:2},children:[r.jsx(He,{sx:{color:"#cda363"},size:48}),r.jsx("span",{style:{fontSize:"14px",fontWeight:600,color:"#1c2d45"},children:"Loading Project Plan Data..."})]}):H?r.jsx(ye,{headerTitle:r.jsxs("div",{className:"drilldown-title",children:[r.jsx("button",{className:"back-icon-btn",onClick:Pe,title:"Back",children:r.jsx("i",{className:"fa-solid fa-arrow-left"})}),r.jsx("h2",{style:{margin:0},children:H})]}),headerActions:r.jsxs("div",{className:"panel-actions-row",children:[r.jsxs("div",{className:"filter-date-badge-wrapper",id:"innerPillsBar",children:[(m.from||m.to)&&r.jsxs("div",{className:"filter-badge date-badge",children:[r.jsx("i",{className:"fa-regular fa-calendar"}),r.jsxs("span",{children:[m.from?K(m.from):"Start"," -"," ",m.to?K(m.to):"End"]})]}),m.projectStatus&&m.projectStatus!=="ALL"&&r.jsxs("div",{className:"filter-badge status-badge",children:[r.jsx("span",{className:"badge-lbl",children:"Status:"}),r.jsx("span",{children:m.projectStatus==="ACTIVE"?"Active Only":"Inactive Only"})]}),m.project&&m.project.length>0&&r.jsxs("div",{className:"filter-badge project-badge",children:[r.jsx("span",{className:"badge-lbl",children:"Proj:"}),r.jsx("span",{children:m.project.join(", ")})]}),m.taskType&&m.taskType.length>0&&r.jsxs("div",{className:"filter-badge task-badge",children:[r.jsx("span",{className:"badge-lbl",children:"Type:"}),r.jsx("span",{children:m.taskType.join(", ")})]}),m.task&&m.task.length>0&&r.jsxs("div",{className:"filter-badge task-badge",children:[r.jsx("span",{className:"badge-lbl",children:"Task:"}),r.jsx("span",{children:m.task.join(", ")})]}),m.employee&&m.employee.length>0&&r.jsxs("div",{className:"filter-badge resource-badge",children:[r.jsx("span",{className:"badge-lbl",children:"Resource:"}),r.jsx("span",{children:m.employee.join(", ")})]})]}),r.jsx(be,{showTopButton:!1,useSlider:!0,dialogOpen:J,onOpenDialog:W,onCloseDialog:se,onSearch:te,onReset:le,closeOnSearch:!1,children:Se()})]}),dataArray:$e,columns:ze,isExpendable:!0,expandableComp:Oe,disablePagination:!1,tableMaxHeight:700,CellSize:"medium",bodyFontSizePx:14,headerFontSizePx:15,PDFPrintOption:!1,ExcelPrintOption:!1,emptyMessage:"No tasks match the filters for this project.",tableProps:{sx:{width:"100%",minWidth:"100%"}}},`project-plan-detail-table-${H}`):r.jsx(ye,{headerTitle:r.jsx("div",{className:"panel-title",children:r.jsx("h2",{style:{margin:0},children:"Project Plan List"})}),headerActions:r.jsxs("div",{className:"panel-actions-row",children:[r.jsxs("div",{className:"filter-date-badge-wrapper",id:"innerPillsBar",children:[(m.from||m.to)&&r.jsxs("div",{className:"filter-badge date-badge",children:[r.jsx("i",{className:"fa-regular fa-calendar"}),r.jsxs("span",{children:[m.from?K(m.from):"Start"," -"," ",m.to?K(m.to):"End"]})]}),m.projectStatus&&m.projectStatus!=="ALL"&&r.jsxs("div",{className:"filter-badge status-badge",children:[r.jsx("span",{className:"badge-lbl",children:"Status:"}),r.jsx("span",{children:m.projectStatus==="ACTIVE"?"Active Only":"Inactive Only"})]}),m.project&&m.project.length>0&&r.jsxs("div",{className:"filter-badge project-badge",children:[r.jsx("span",{className:"badge-lbl",children:"Proj:"}),r.jsx("span",{children:m.project.join(", ")})]}),m.taskType&&m.taskType.length>0&&r.jsxs("div",{className:"filter-badge task-badge",children:[r.jsx("span",{className:"badge-lbl",children:"Type:"}),r.jsx("span",{children:m.taskType.join(", ")})]}),m.task&&m.task.length>0&&r.jsxs("div",{className:"filter-badge task-badge",children:[r.jsx("span",{className:"badge-lbl",children:"Task:"}),r.jsx("span",{children:m.task.join(", ")})]}),m.employee&&m.employee.length>0&&r.jsxs("div",{className:"filter-badge resource-badge",children:[r.jsx("span",{className:"badge-lbl",children:"Resource:"}),r.jsx("span",{children:m.employee.join(", ")})]})]}),r.jsx(be,{showTopButton:!1,useSlider:!0,dialogOpen:J,onOpenDialog:W,onCloseDialog:se,onSearch:te,onReset:le,closeOnSearch:!1,children:Se()})]}),dataArray:Le,columns:Fe,onClickFun:a=>Ee(a.project),disablePagination:!1,tableMaxHeight:700,CellSize:"medium",bodyFontSizePx:14,headerFontSizePx:15,PDFPrintOption:!1,ExcelPrintOption:!1,emptyMessage:"No matching records found. Try adjusting filters or click Reset.",tableProps:{sx:{width:"100%",minWidth:"100%"}}},"project-plan-main-table")})}),L.show&&r.jsxs("div",{className:"hover-tooltip-card",style:{display:"block",left:`${L.x}px`,top:`${L.y}px`},children:[r.jsx("div",{className:"tooltip-title",children:"Assigned Resources:"}),r.jsx("p",{children:L.text})]})]})};export{it as default};
