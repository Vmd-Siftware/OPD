// V54 Database layer: browser cache + MySQL backend API
const DB_API = "/api/state";
let dbReady = false;
let dbSyncTimer = null;
function storageGet(key){
  return localStorage.getItem(key);
}
function storageSet(key,value){
  localStorage.setItem(key,value);
  if(dbReady) scheduleDatabaseSync();
}
function scheduleDatabaseSync(){
  clearTimeout(dbSyncTimer);
  dbSyncTimer=setTimeout(syncDatabaseState,250);
}
async function syncDatabaseState(){
  if(!dbReady) return;
  try{
    await fetch(DB_API,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
      data, deletedData:getDeletedData(), departments, settings, prescriptions:getPrescriptionStoreSafe()
    })});
  }catch(err){ console.warn("Database sync failed; browser cache retained.",err); }
}
function getPrescriptionStoreSafe(){
  try{ const x=JSON.parse(storageGet("opdPrescriptions")||"{}"); return (x&&typeof x==="object"&&!Array.isArray(x))?x:{}; }catch(e){return {};}
}
async function loadDatabaseState(){
  if(location.protocol === "file:"){
    dbReady=false;
    console.warn("file:// mode: MySQL API disabled. Using browser cache.");
    return;
  }
  try{
    const res=await fetch(DB_API,{cache:"no-store"});
    if(!res.ok) throw new Error("Database API HTTP "+res.status);
    const state=await res.json();
    if(state && state.exists){
      storageSet("opdData",JSON.stringify(Array.isArray(state.data)?state.data:[]));
      storageSet("opdDeletedData",JSON.stringify(Array.isArray(state.deletedData)?state.deletedData:[]));
      storageSet("opdDepartments",JSON.stringify(state.departments||departments));
      storageSet("opdSettings",JSON.stringify(state.settings||settings));
      storageSet("opdPrescriptions",JSON.stringify(state.prescriptions||{}));
      data=Array.isArray(state.data)?state.data:[];
      settings=(state.settings&&typeof state.settings==="object")?state.settings:{};
      departments=(state.departments&&typeof state.departments==="object")?state.departments:departments;
      dbReady=true;
      fillDepartments(); fillReportDoctors(); loadSettings(); updateDashboard(); renderPatients(); renderReport();
      if(typeof loadPrescriptionByUHID === "function" && $("prescriptionUhid")?.value) loadPrescriptionByUHID();
    }else{
      dbReady=true;
      await syncDatabaseState();
    }
  }catch(err){
    dbReady=false;
    console.warn("Database unavailable. Working with browser cache only.",err);
    const n=document.createElement("div");
    n.className="db-status offline"; n.textContent="Database unavailable - local browser mode"; document.body.appendChild(n);
  }
}

const defaultDepartments = {
  "General Medicine":["Dr. Amit Sharma","Dr. Neha Verma"],
  "Pediatrics":["Dr. Rahul Singh","Dr. Priya Gupta"],
  "Gynecology":["Dr. Pooja Sharma","Dr. Anjali Singh"],
  "Orthopedics":["Dr. Raj Verma","Dr. Mohit Jain"],
  "ENT":["Dr. Suresh Kumar","Dr. Nisha Gupta"],
  "Dental":["Dr. Vivek Sharma","Dr. Ritu Singh"],
  "Cardiology":["Dr. Arjun Verma","Dr. Meena Gupta"]
};

const $ = id => document.getElementById(id);

// Escape text before placing it inside report table HTML.
// This fixes the ReferenceError: escapeHtml is not defined.
function escapeHtml(value){
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
function safeJSON(key, fallback){
  try{
    const raw=storageGet(key);
    if(raw===null || raw==="") return fallback;
    const value=JSON.parse(raw);
    return value ?? fallback;
  }catch(e){
    console.warn("Invalid localStorage data for", key, e);
    return fallback;
  }
}
let data = safeJSON("opdData", []);
if(!Array.isArray(data)) data=[];
let settings = safeJSON("opdSettings", {});
if(!settings || typeof settings!=="object" || Array.isArray(settings)) settings={};
let departments = safeJSON("opdDepartments", null);
if(!departments || typeof departments!=="object" || Array.isArray(departments) || Object.keys(departments).length===0){
  departments=JSON.parse(JSON.stringify(defaultDepartments));
  storageSet("opdDepartments", JSON.stringify(departments));
}
function saveDepartments(){ storageSet("opdDepartments", JSON.stringify(departments)); }

function today(){
  const d=new Date();
  const y=d.getFullYear();
  const m=String(d.getMonth()+1).padStart(2,"0");
  const day=String(d.getDate()).padStart(2,"0");
  return `${y}-${m}-${day}`;
}
function currentMonthStart(){
  const d=new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-01`;
}
function setPatientDateDefaults(){
  if($("patientFromDate")) $("patientFromDate").value=currentMonthStart();
  if($("patientToDate")) $("patientToDate").value=today();
}
function currentTime(){
  const d=new Date();
  return String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0");
}
function setAutoDateTime(){
  const dateEl=$("date"), timeEl=$("time");
  if(dateEl) dateEl.value=today();
  if(timeEl) timeEl.value=currentTime();
}
function getFinancialYear(dateValue){
  const d=dateValue ? new Date(dateValue+"T00:00:00") : new Date();
  const y=d.getFullYear();
  const m=d.getMonth()+1;
  const start=(m>=4)?y:y-1;
  return String(start).slice(-2)+String(start+1).slice(-2);
}
function nextUHID(dateValue){
  // Settings me selected Financial Year diya ho to UHID usi FY ke hisab se banega.
  // Blank hone par registration date ka normal 1-April to 31-March FY use hoga.
  const fy=String(settings.financialYear||getFinancialYear(dateValue)).trim();
  const all=[...data,...getDeletedData()];
  let max=0;
  all.forEach(x=>{
    const u=String(x.uhid||"");
    const match=u.match(new RegExp("^UHID"+fy+"(\\d{6})$","i"));
    if(match) max=Math.max(max,parseInt(match[1],10)||0);
  });
  return "UHID"+fy+String(max+1).padStart(6,"0");
}
function nextDailyAppointment(dateValue, departmentValue, doctorValue){
  const date=dateValue||today();
  const department=String(departmentValue||$("department")?.value||"").trim();
  const doctor=String(doctorValue||$("doctor")?.value||"").trim();
  const all=[...data,...getDeletedData()];
  let max=0;
  all.forEach(x=>{
    // Appointment number is maintained separately for each Date + Department + Doctor.
    if(String(x.date||"")===date &&
       String(x.department||"").trim()===department &&
       String(x.doctor||"").trim()===doctor){
      const n=parseInt(String(x.appointmentNo||"").replace(/\D/g,""),10)||0;
      max=Math.max(max,n);
    }
  });
  return String(max+1);
}
function nextNumber(prefix, field){
  if(field==="uhid") return nextUHID($("date")?.value||today());
  if(field==="appointmentNo") return nextDailyAppointment($("date")?.value||today(), $("department")?.value||"", $("doctor")?.value||"");
  const active=data.map(x=>parseInt(String(x[field]||"").replace(/\D/g,""))||0);
  const deleted=getDeletedData().map(x=>parseInt(String(x[field]||"").replace(/\D/g,""))||0);
  const max=Math.max(0,...active,...deleted);
  return prefix + String(max+1).padStart(5,"0");
}
function loadOldPatientByUHID(oldUhid){
  const key=String(oldUhid||"").trim().toLowerCase();
  if(!key) return false;
  const matches=data.filter(x=>String(x.uhid||"").trim().toLowerCase()===key);
  if(!matches.length){
    alert("Old UHID record nahi mila.");
    return false;
  }
  const r=matches[matches.length-1];
  ["title","patientName","relation","relativeName","age","ageUnit","gender","agency","address","mobile","department","doctor","fees","discount","payment","remark"].forEach(k=>{
    if($(k)) $(k).value=r[k]??"";
  });
  if($("department")){ fillDoctors(); $("department").value=r.department||$("department").value; fillDoctors(); }
  if($("doctor")) $("doctor").value=r.doctor||$("doctor").value;
  calc();
  if($("oldUhidStatus")) $("oldUhidStatus").textContent="Old patient found: "+(r.patientName||"");
  focusField($("patientName"));
  return true;
}
function refreshDepartmentLists(){
  const opts=Object.keys(departments).map(x=>`<option>${x}</option>`).join("");
  $("department").innerHTML=opts;
  $("reportDepartment").innerHTML=`<option value="">All Departments</option>`+opts;
  fillDoctors();
  fillReportDoctors();
}
function newDepartment(){
  const name=prompt("New Department name:");
  if(name===null)return;
  const n=name.trim();
  if(!n)return;
  if(departments[n]){alert("Department already exists."); return;}
  departments[n]=[];
  saveDepartments();
  refreshDepartmentLists();
  $("department").value=n;
  fillDoctors();
  alert("Department created successfully.");
}
function modifyDepartment(){
  const oldName=$("department").value;
  if(!oldName)return;
  const name=prompt("Modify Department name:",oldName);
  if(name===null)return;
  const n=name.trim();
  if(!n || n===oldName)return;
  if(departments[n]){alert("Department already exists."); return;}
  departments[n]=departments[oldName]||[];
  delete departments[oldName];
  saveDepartments();
  refreshDepartmentLists();
  $("department").value=n;
  fillDoctors();
  alert("Department modified successfully.");
}
function deleteDepartment(){
  const dep=$("department").value;
  if(!dep){alert("Please select Department first.");return;}
  if(Object.keys(departments).length<=1){alert("At least one Department is required.");return;}
  pendingDeleteDepartment=dep;
  $("departmentDeletePasswordModal").hidden=false;
  $("departmentDeletePassword").value="";
  $("departmentDeletePasswordError").textContent="";
  setTimeout(()=>$("departmentDeletePassword").focus(),50);
}
function deleteDepartmentAfterPassword(){
  const dep=pendingDeleteDepartment;
  if(!dep || !departments[dep])return;
  delete departments[dep];
  saveDepartments();
  pendingDeleteDepartment=null;
  $("departmentDeletePasswordModal").hidden=true;
  $("departmentDeletePassword").value="";
  $("departmentDeletePasswordError").textContent="";
  refreshDepartmentLists();
  $("department").selectedIndex=0;
  fillDoctors();
  renderReport();
  alert("Department deleted successfully.");
}

function newDoctor(){
  const dep=$("department").value;
  if(!dep){alert("Please select Department first.");return;}
  const name=prompt(`New Doctor name for ${dep}:`);
  if(name===null)return;
  const n=name.trim();
  if(!n)return;
  departments[dep]=departments[dep]||[];
  if(departments[dep].includes(n)){alert("Doctor already exists.");return;}
  departments[dep].push(n);
  saveDepartments();
  fillDoctors();
  fillReportDoctors();
  $("doctor").value=n;
  alert("Doctor created successfully.");
}
function modifyDoctor(){
  const dep=$("department").value, oldName=$("doctor").value;
  if(!dep || !oldName){alert("Please select Department and Doctor first.");return;}
  const name=prompt("Modify Doctor name:",oldName);
  if(name===null)return;
  const n=name.trim();
  if(!n || n===oldName)return;
  if((departments[dep]||[]).includes(n)){alert("Doctor already exists.");return;}
  const idx=(departments[dep]||[]).indexOf(oldName);
  if(idx<0)return;
  departments[dep][idx]=n;
  saveDepartments();
  fillDoctors();
  fillReportDoctors();
  $("doctor").value=n;
  alert("Doctor modified successfully.");
}
function fillDepartments(){
  refreshDepartmentLists();
}
function fillDoctors(){
  const d=$("department").value;
  $("doctor").innerHTML=(departments[d]||[]).map(x=>`<option>${x}</option>`).join("");
}
function fillReportDoctors(){
  const all=[...new Set(Object.values(departments).flat())];
  $("reportDoctor").innerHTML='<option value="">All Doctors</option>'+all.map(x=>`<option>${x}</option>`).join("");
}
function showSection(id){
  document.querySelectorAll(".section").forEach(s=>s.classList.remove("active"));
  $(id).classList.add("active");
}
function loadLastFee(){
  const saved=storageGet("opdLastFees");
  if(saved!==null && $("fees")) $("fees").value=saved;
}
function saveLastFee(){
  if($("fees")) storageSet("opdLastFees", $("fees").value || "0");
}

function resetForm(){
  $("recordId").value="";
  $("opdHeading").textContent="New OPD Registration";

  // New OPD par Date, Time, UHID aur Appointment No. automatically fill honge.
  $("date").value=today();
  $("time").value=currentTime();
  $("uhid").value=nextNumber("UHID","uhid");
  $("appointmentNo").value=nextDailyAppointment($("date")?.value||today(), $("department")?.value||"", $("doctor")?.value||"");
  if($("oldUhid")) $("oldUhid").value="";
  if($("oldUhidStatus")) $("oldUhidStatus").textContent="";
  $("department").selectedIndex=0; fillDoctors();
  $("title").selectedIndex=0; $("relation").selectedIndex=0; $("gender").selectedIndex=0;
  if($("ageUnit")) $("ageUnit").value="Year";
  ["patientName","relativeName","age","address","mobile","remark"].forEach(id=>$(id).value="");
  if($("agency")) $("agency").selectedIndex=0;
  // Fees ko New OPD par clear nahi karna hai; last entered fee same rahegi.
  loadLastFee();
  if($("fees").value === "") $("fees").value="0";
  $("discount").value="0"; $("payment").value="Cash"; $("netFees").value="0.00";
  focusField($("date"));
}
function calc(){
  const fees=parseFloat($("fees").value)||0, dis=parseFloat($("discount").value)||0;
  $("netFees").value=Math.max(0,fees-dis).toFixed(2);
}
function getForm(){
  calc();
  return {
    id:$("recordId").value || Date.now().toString(),
    date:$("date").value,time:$("time").value,uhid:$("uhid").value,
    appointmentNo:$("appointmentNo").value,department:$("department").value,doctor:$("doctor").value,
    title:$("title").value,patientName:$("patientName").value.trim(),relation:$("relation").value,
    relativeName:$("relativeName").value.trim(),age:$("age").value,gender:$("gender").value,
    agency:$("agency") ? $("agency").value : "General",
    address:$("address").value.trim(),mobile:$("mobile").value.trim(),fees:parseFloat($("fees").value)||0,
    discount:parseFloat($("discount").value)||0,netFees:parseFloat($("netFees").value)||0,
    remark:$("remark").value.trim(),payment:$("payment").value
  };
}
let opdSaveLock=false;
function saveOPD(doPrint=false){
  if(opdSaveLock)return;
  const r=getForm();
  if(!r.patientName){alert("Patient Name required");focusField($("patientName"));return}

  // Mobile Number must be exactly 10 digits.
  if(!/^\d{10}$/.test(r.mobile)){
    alert("Mobile Number not correct");
    focusField($("mobile"));
    return;
  }

  const idx=data.findIndex(x=>x.id===r.id);
  const duplicateIndex=data.findIndex(x=>
    x.id!==r.id && x.uhid===r.uhid && x.appointmentNo===r.appointmentNo
  );
  if(idx<0 && duplicateIndex>=0){
    alert("Ye OPD record already saved hai.");
    return;
  }

  opdSaveLock=true;
  try{
    if(idx>=0)data[idx]=r; else data.push(r);
    storageSet("opdData",JSON.stringify(data));
    updateDashboard();renderPatients();renderReport();

    // SMS ko save ke turant baad trigger karein. SMS failure se OPD save/print block nahi hoga.
    if(settings.smsEnabled===true){
      sendOPDSMS(r).then(result=>{
        if(result && result.ok) console.log("OPD SMS sent successfully");
        else if(result && !result.skipped) console.warn("OPD SMS could not be sent",result.error||"");
      });
    }

    // Save ke baad form fresh karein. Save & Print button ko disabled na karein,
    // taaki browser print/preview ko block na kare.
    if(doPrint){
      resetForm();
      setAutoDateTime();
      printReceipt(r);
    }else{
      resetForm();
      setAutoDateTime();
      alert("OPD saved successfully.");
    }
  }catch(err){
    console.error("Save & Print error:",err);
    alert("Print Preview open nahi ho saka. Browser Console me error check karein.");
  }finally{
    opdSaveLock=false;
    document.querySelectorAll("#saveActions button").forEach(b=>b.disabled=false);
  }
}

function editOPD(id){
  const r=data.find(x=>x.id===id); if(!r)return;
  $("recordId").value=r.id;$("opdHeading").textContent="Edit OPD Registration";
  ["date","time","uhid","appointmentNo","department","doctor","title","patientName","relation","relativeName","age","ageUnit","gender","agency","address","mobile","fees","discount","remark","payment"].forEach(k=>{if($(k))$(k).value=r[k]??""});
  fillDoctors(); $("doctor").value=r.doctor; calc(); showSection("opd"); focusField($("patientName"));
}
function printPatient(id){
  const r=data.find(x=>x.id===id);
  if(r) printReceipt(r);
}
window.printPatient=printPatient;
function deleteOPD(id){
  const r=data.find(x=>x.id===id); if(!r)return;
  pendingDeleteId=id;
  $("deletePasswordModal").hidden=false;
  $("deletePassword").value="";
  $("deletePasswordError").textContent="";
  setTimeout(()=>$("deletePassword").focus(),50);
}
function saveData(){storageSet("opdData",JSON.stringify(data))}
function getDeletedData(){const rows=safeJSON("opdDeletedData",[]); return Array.isArray(rows)?rows:[]}
function saveDeletedData(rows){storageSet("opdDeletedData",JSON.stringify(rows))}
function deletePatientAfterPassword(){
  const id=pendingDeleteId, r=data.find(x=>x.id===id); if(!r)return;
  const deleted={...r,deletedAt:new Date().toISOString(),deletedBy:"Admin"};
  const rows=getDeletedData(); rows.push(deleted); saveDeletedData(rows);
  data=data.filter(x=>x.id!==id); storageSet("opdData",JSON.stringify(data));
  pendingDeleteId=null; $("deletePasswordModal").hidden=true;
  renderPatients(); updateDashboard(); renderReport();
}

function renderPatients(){
  const q=($('patientSearch').value||"").toLowerCase().trim();
  const from=$("patientFromDate")?.value||currentMonthStart();
  const to=$("patientToDate")?.value||today();
  const rows=data.filter(r=>{
    const text=(String(r.uhid||"")+" "+String(r.mobile||"")+" "+String(r.patientName||"")).toLowerCase();
    return text.includes(q) && (!from||String(r.date||"")>=from) && (!to||String(r.date||"")<=to);
  }).sort((a,b)=>(String(b.date||"")+String(b.time||"")).localeCompare(String(a.date||"")+String(a.time||"")));
  $("patientTable").innerHTML=rows.map(r=>`<tr>
    <td>${escapeHtml(r.uhid)}</td><td>${escapeHtml(r.date)}</td><td>${escapeHtml(r.time)}</td><td>${escapeHtml((r.title||"")+" "+(r.patientName||""))}</td>
    <td>${escapeHtml(r.department)}</td><td>${escapeHtml(r.doctor)}</td><td>₹${Number(r.netFees||0).toFixed(2)}</td>
    <td><button onclick="editOPD('${String(r.id).replace(/\\/g,"\\\\").replace(/'/g,"\\'")}')">Edit</button> <button onclick="printPatient('${String(r.id).replace(/\\/g,"\\\\").replace(/'/g,"\\'")}')">Print</button> <button onclick="deleteOPD('${String(r.id).replace(/\\/g,"\\\\").replace(/'/g,"\\'")}')">Delete</button></td>
  </tr>`).join("");
}let pendingDeleteId=null;
let pendingRestoreId=null;
let pendingDeleteDepartment=null;



function reportRows(rows, headers, includeAction=false){
  const head=$("reportHead"), body=$("reportBody");
  if(!head || !body) return;

  head.innerHTML=headers.map(h=>`<th>${escapeHtml(h)}</th>`).join("");
  body.innerHTML=rows.map(row=>{
    return `<tr>${row.map((cell,idx)=>{
      // Action column may contain the Restore button HTML.
      if(includeAction && idx===row.length-1) return `<td>${cell||""}</td>`;
      return `<td>${escapeHtml(cell)}</td>`;
    }).join("")}</tr>`;
  }).join("");

  if(rows.length===0){
    const colspan=Math.max(headers.length,1);
    body.innerHTML=`<tr><td colspan="${colspan}" style="text-align:center">No record found</td></tr>`;
  }
}

function renderReport(){
  const type=$("reportType").value, from=$("reportFromDate").value, to=$("reportToDate").value,
        doc=$("reportDoctor").value, dep=$("reportDepartment").value;
  let rows=[], total=0;

  const inRange = r => (!from||r.date>=from)&&(!to||r.date<=to);

  if(type==="deletedwise"){
    const deleted=getDeletedData().filter(r=>inRange(r));
    rows=deleted.map((r,i)=>[
      r.uhid,r.date,r.time,r.patientName,r.address,r.department,r.doctor,
      "₹"+Number(r.netFees||0).toFixed(2),
      `<button type="button" class="restore-btn" onclick="openRestore('${String(r.id).replace(/\\/g,"\\\\").replace(/'/g,"\\'")}')">Restore</button>`
    ]);
    total=deleted.reduce((s,r)=>s+Number(r.netFees||0),0);
    reportRows(rows,["UHID","Date","Time","Patient Name","Address","Department","Doctor","Fees","Action"],true);
  } else {
    let filtered=data.filter(r=>inRange(r)&&(!doc||r.doctor===doc)&&(!dep||r.department===dep));

    if(type==="dayfees"){
      const groups={};
      filtered.forEach(r=>groups[r.date]=(groups[r.date]||0)+Number(r.netFees||0));
      Object.keys(groups).sort().forEach(d=>rows.push([d,"₹"+groups[d].toFixed(2)]));
      total=filtered.reduce((s,r)=>s+Number(r.netFees||0),0);
      reportRows(rows,["Date","Fees"]);
    } else if(type==="monthfees"){
      const groups={};
      filtered.forEach(r=>{const m=r.date.slice(0,7);groups[m]=(groups[m]||0)+Number(r.netFees||0)});
      Object.keys(groups).sort().forEach(m=>rows.push([m,"₹"+groups[m].toFixed(2)]));
      total=filtered.reduce((s,r)=>s+Number(r.netFees||0),0);
      reportRows(rows,["Month","Fees"]);
    } else if(type==="paymentwise"){
      const groups={};
      filtered.forEach(r=>groups[r.payment]=(groups[r.payment]||0)+Number(r.netFees||0));
      Object.keys(groups).sort().forEach(p=>rows.push([p,"₹"+groups[p].toFixed(2)]));
      total=filtered.reduce((s,r)=>s+Number(r.netFees||0),0);
      reportRows(rows,["Payment","Fees"]);
    } else {
      rows=filtered.map(r=>[r.uhid,r.date,r.time,r.patientName,r.address,r.department,r.doctor,"₹"+Number(r.netFees||0).toFixed(2)]);
      total=filtered.reduce((s,r)=>s+Number(r.netFees||0),0);
      reportRows(rows,["UHID","Date","Time","Patient Name","Address","Department","Doctor","Fees"]);
    }
  }

  const headCount=$("reportHead").querySelectorAll("th").length;
  $("reportFoot").innerHTML=`<tr><th colspan="${Math.max(1,headCount-1)}">Total Fees</th><th>₹${total.toFixed(2)}</th></tr>`;
}
function printReport(){
  const table=document.querySelector("#reports table").outerHTML;
  const title=$("reportType").selectedOptions[0].textContent;
  $("printArea").innerHTML=`<div class="print-receipt"><h1>${settings.hospitalName||"Hospital"}</h1><p style="text-align:center">${settings.address||""}<br>${settings.contactNumber||""}</p><h2>${title}</h2>${table}</div>`;
  window.print();
}
function applyPrintSize(size){
  const area=$("printArea");
  const content=$("printPreviewContent");
  if(!area)return;
  area.classList.remove("print-a4","print-a5","print-a6","print-thermal");
  const cls={a4:"print-a4",a5:"print-a5",a6:"print-a6",thermal:"print-thermal"}[size]||"print-a4";
  area.classList.add(cls);
  if(content){
    content.classList.remove("print-a4","print-a5","print-a6","print-thermal");
    content.classList.add(cls);
  }
}
function showPrintPreview(){
  const area=$("printArea"), content=$("printPreviewContent"), modal=$("printPreviewModal"), select=$("printSize");
  if(content && area && modal){
    content.innerHTML=area.innerHTML;
    if(select)select.value=select.value||"a4";
    applyPrintSize(select?select.value:"a4");
    modal.hidden=false;
  }
}
function closePrintPreview(){
  const modal=$("printPreviewModal");
  if(modal)modal.hidden=true;
}
function setPrintPageSize(size){
  let css="@page{size:A4 portrait;margin:8mm}";
  if(size==="a5") css="@page{size:A5 portrait;margin:6mm}";
  if(size==="a6") css="@page{size:A6 portrait;margin:4mm}";
  if(size==="thermal") css="@page{size:80mm auto;margin:3mm}";
  let style=$("dynamicPrintPageStyle");
  if(!style){style=document.createElement("style");style.id="dynamicPrintPageStyle";document.head.appendChild(style)}
  style.textContent=css;
}
function printNow(){
  const select=$("printSize");
  const size=select ? select.value : "a4";
  applyPrintSize(size);
  setPrintPageSize(size);

  // IMPORTANT: window.print() ko isi user click ke andar directly call karein.
  // setTimeout/requestAnimationFrame use karne se kuch browsers print dialog ko block kar dete hain.
  closePrintPreview();
  try {
    window.print();
  } catch(err) {
    console.error("Print error:", err);
    alert("Print start nahi ho saka. Browser ka Ctrl+P try karein.");
  }
}


function getLogoMarkup(){
  return '<div class="print-logo-wrap"><img src="assets/logo.png" alt="Hospital Logo" onerror="this.parentElement.style.display=\'none\'" /></div>';
}

function printReceipt(r){
  if(!r)return;
  $("printArea").innerHTML=`<div class="print-receipt">
    ${getLogoMarkup()}
    <h1>${settings.hospitalName||"Hospital"}</h1>
    <div style="text-align:center">${settings.specialties||""}<br>${settings.address||""}<br>Reg. No.: ${settings.registrationNumber||""}<br>Contact: ${settings.contactNumber||""}</div>
    <div class="line"></div><h2>OPD REGISTRATION</h2>
    <table><tr><td>UHID</td><td>${r.uhid}</td><td>OPD No.</td><td>${r.appointmentNo}</td></tr>
    <tr><td>Date</td><td>${r.date}</td><td>Time</td><td>${r.time}</td></tr>
    <tr><td>Patient</td><td colspan="3">${r.title} ${r.patientName}</td></tr>
    <tr><td>Relation</td><td colspan="3">${r.relation} ${r.relativeName}</td></tr>
    <tr><td>Age</td><td>${r.age||""} ${r.ageUnit||"Year"}</td><td>Gender</td><td>${r.gender}</td></tr>
    <tr><td>Agency</td><td colspan="3">${r.agency||"General"}</td></tr>
    <tr><td>Mobile</td><td colspan="3">${r.mobile}</td></tr>
    <tr><td>Department</td><td>${r.department}</td><td>Doctor</td><td>${r.doctor}</td></tr>
    <tr><td>Address</td><td colspan="3">${r.address}</td></tr>
    <tr><td>Fees</td><td>₹${r.fees.toFixed(2)}</td><td>Discount</td><td>₹${r.discount.toFixed(2)}</td></tr>
    <tr><td><b>Net Fees</b></td><td><b>₹${r.netFees.toFixed(2)}</b></td><td>Payment</td><td>${r.payment}</td></tr>
    <tr><td>Remark</td><td colspan="3">${r.remark}</td></tr></table>
    <div class="line"></div><p>Reception Signature: __________________</p><p style="text-align:center">Thank you</p>
  </div>`;
  // Save ke baad pehle Print Preview + Print Size dropdown dikhayen.
  // User A4 / 1/2 / 1/4 / Thermal select karke Print dabayega.
  showPrintPreview();
}
function updateDashboard(){
  const t=today(), todays=data.filter(r=>r.date===t);
  $("todayCount").textContent=todays.length;
  $("todayFees").textContent="₹"+todays.reduce((s,r)=>s+r.netFees,0).toFixed(2);
  $("totalPatients").textContent=data.length;
}
function getAvailableFinancialYears(){
  const years=new Set();
  const nowFY=getFinancialYear(today());
  years.add(nowFY);
  // Existing records ke FY bhi dropdown me available rahenge.
  [...data,...getDeletedData()].forEach(r=>{
    const u=String(r.uhid||"").match(/^UHID(\d{4})\d{6}$/i);
    if(u) years.add(u[1]);
  });
  if(settings.financialYear) years.add(String(settings.financialYear));
  return [...years].filter(x=>/^\d{4}$/.test(x)).sort();
}
function refreshFinancialYearOptions(){
  const el=$("setFinancialYear");
  if(!el) return;
  const years=getAvailableFinancialYears();
  el.innerHTML=years.map(y=>`<option value="${y}">${y}</option>`).join("");
  const selected=String(settings.financialYear||getFinancialYear(today()));
  if(!years.includes(selected)){
    const o=document.createElement("option"); o.value=selected; o.textContent=selected; el.appendChild(o);
  }
  el.value=selected;
}
async function loadDatabaseConfig(){
  if(location.protocol === "file:"){
    setDatabaseStatus('Open the app through Node.js server to use MySQL.',false);
    return;
  }
  try{
    const res=await fetch('/api/db/config',{cache:'no-store'});
    if(!res.ok) throw new Error('HTTP '+res.status);
    const cfg=await res.json();
    if($('dbHost')) $('dbHost').value=cfg.host||'';
    if($('dbPort')) $('dbPort').value=cfg.port||3306;
    if($('dbUser')) $('dbUser').value=cfg.user||'';
    if($('dbName')) $('dbName').value=cfg.database||'';
    if($('dbPassword')) $('dbPassword').value='';
    setDatabaseStatus(cfg.databaseConfigured ? 'MySQL configuration loaded.' : 'MySQL password is not configured.', cfg.databaseConfigured);
  }catch(err){
    setDatabaseStatus('Database settings API unavailable.',false);
  }
}
function setDatabaseStatus(message,ok){
  const el=$('dbSettingsStatus');
  if(!el)return;
  el.textContent=message;
  el.className='db-settings-status '+(ok?'ok':'error');
}
function getDatabaseForm(){
  return {host:($('dbHost')?.value||'').trim(),port:Number($('dbPort')?.value||3306),user:($('dbUser')?.value||'').trim(),password:$('dbPassword')?.value||'',database:($('dbName')?.value||'').trim()};
}
async function testDatabaseConnection(apply){
  const cfg=getDatabaseForm();
  if(!cfg.host || !cfg.user || !cfg.database || !Number.isInteger(cfg.port) || cfg.port<1 || cfg.port>65535){
    setDatabaseStatus('Host, Port, User और Database Name सही भरें.',false); return;
  }
  setDatabaseStatus(apply?'Testing and applying...':'Testing connection...',true);
  try{
    const res=await fetch('/api/db/test',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...cfg,apply:!!apply})});
    const out=await res.json();
    if(!res.ok || !out.ok) throw new Error(out.error||out.detail||('HTTP '+res.status));
    dbReady=true;
    setDatabaseStatus(apply?'MySQL connected and applied successfully.':'MySQL connection successful.',true);
    if(apply){
      await loadDatabaseState();
    }
  }catch(err){
    setDatabaseStatus('Connection failed: '+err.message,false);
  }
}
function loadSettings(){
  $("setHospitalName").value=settings.hospitalName||"";
  $("setSpecialties").value=settings.specialties||"";
  $("setRegistrationNumber").value=settings.registrationNumber||"";
  refreshFinancialYearOptions();
  if($("newFinancialYear")) $("newFinancialYear").value="";
  $("setAddress").value=settings.address||"";
  $("setContactNumber").value=settings.contactNumber||"";
  if($("setSmsEnabled")) $("setSmsEnabled").value=String(settings.smsEnabled===true);
  if($("setSmsApiUrl")) $("setSmsApiUrl").value=settings.smsApiUrl||"";
  if($("setSmsSender")) $("setSmsSender").value=settings.smsSender||"";
  if($("setSmsTemplate")) $("setSmsTemplate").value=settings.smsTemplate||"Dear {patientName}, your OPD registration is successful. UHID: {uhid}, Appointment No: {appointmentNo}. {hospitalName}";
  $("hospitalTitle").textContent=settings.hospitalName||"Hospital OPD Management";
  $("hospitalSubTitle").textContent=settings.specialties||"OPD Registration System";
}
function saveSettings(){
  const fy=$("setFinancialYear") ? $("setFinancialYear").value.trim() : getFinancialYear(today());
  if(!/^\d{4}$/.test(fy)){ alert("Financial Year 4 digits me hona chahiye, jaise 2627."); return; }
  settings={hospitalName:$("setHospitalName").value.trim(),specialties:$("setSpecialties").value.trim(),
    registrationNumber:$("setRegistrationNumber").value.trim(),financialYear:fy,address:$("setAddress").value.trim(),
    contactNumber:$("setContactNumber").value.trim(),
    smsEnabled:$("setSmsEnabled") ? $("setSmsEnabled").value==="true" : false,
    smsApiUrl:$("setSmsApiUrl") ? $("setSmsApiUrl").value.trim() : "",
    smsSender:$("setSmsSender") ? $("setSmsSender").value.trim() : "",
    smsTemplate:$("setSmsTemplate") ? $("setSmsTemplate").value.trim() : ""
  };
  storageSet("opdSettings",JSON.stringify(settings));loadSettings();alert("Settings saved successfully.");
}
function buildSmsMessage(r){
  const template=settings.smsTemplate || "Dear {patientName}, your OPD registration is successful. UHID: {uhid}, Appointment No: {appointmentNo}. {hospitalName}";
  const values={patientName:r.patientName||"",uhid:r.uhid||"",appointmentNo:r.appointmentNo||"",date:r.date||"",time:r.time||"",hospitalName:settings.hospitalName||"Hospital"};
  return template.replace(/\{(patientName|uhid|appointmentNo|date|time|hospitalName)\}/g,(_,k)=>values[k]);
}
async function sendOPDSMS(r){
  if(settings.smsEnabled!==true) return {ok:false,skipped:true,reason:"SMS OFF"};
  const url=String(settings.smsApiUrl||"").trim();
  const mobile=String(r.mobile||"").replace(/\D/g,"");
  if(!url) return {ok:false,skipped:true,reason:"SMS API URL not configured"};
  if(mobile.length!==10) return {ok:false,skipped:true,reason:"Invalid mobile number"};
  const payload={to:mobile,message:buildSmsMessage(r),senderId:settings.smsSender||"",uhid:r.uhid||"",appointmentNo:r.appointmentNo||""};
  try{
    const response=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
    const text=await response.text();
    if(!response.ok) throw new Error(`HTTP ${response.status}: ${text.slice(0,200)}`);
    return {ok:true};
  }catch(err){
    console.error("SMS send error:",err);
    return {ok:false,skipped:false,error:err};
  }
}
function focusField(el){if(el){el.focus(); if(el.select) el.select()}}
function focusableFields(){
  return [...$("opdForm").querySelectorAll("input:not([type=hidden]),select,textarea,button")]
    .filter(x=>!x.readOnly && !x.disabled && x.offsetParent!==null);
}
/* Enter = next field, Esc = previous field. Save & Print par Enter = Save & Print. */
$("opdForm").addEventListener("keydown",e=>{
  if(e.key!=="Enter" && e.key!=="Escape")return;
  if(e.key==="Enter" && e.target && e.target.id==="savePrintBtn"){
    e.preventDefault();
    e.stopPropagation();
    saveOPD(true);
    return;
  }
  const fields=focusableFields(), idx=fields.indexOf(e.target);
  if(idx<0)return;
  e.preventDefault();
  const next=e.key==="Enter"?idx+1:idx-1;
  if(next>=0 && next<fields.length)focusField(fields[next]);
});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape" && !e.target.closest("#opdForm")){showSection("dashboard");}
});
document.addEventListener("keydown",e=>{
  if(e.key!=="F2" && e.key!=="F3")return;
  const active=document.activeElement;
  if(active && (active.id==="department" || active.id==="doctor")){
    e.preventDefault();
    if(active.id==="department"){
      if(e.key==="F2") newDepartment(); else modifyDepartment();
    }else{
      if(e.key==="F2") newDoctor(); else modifyDoctor();
    }
  }
});
document.addEventListener("keydown",e=>{
  if(e.key!=="Delete")return;
  const active=document.activeElement;
  if(active && active.id==="department"){
    e.preventDefault();
    deleteDepartment();
  }
});
$("newBtn").onclick=()=>{showSection("opd");resetForm();setAutoDateTime();};
$("department").onchange=()=>{
  fillDoctors();
  if(!$("recordId")?.value){
    $("appointmentNo").value=nextDailyAppointment($("date")?.value||today(), $("department")?.value||"", $("doctor")?.value||"");
  }
};
$("doctor").onchange=()=>{
  if(!$("recordId")?.value){
    $("appointmentNo").value=nextDailyAppointment($("date")?.value||today(), $("department")?.value||"", $("doctor")?.value||"");
  }
};
$("fees").oninput=calc;$("discount").oninput=calc;
$("savePrintBtn").onclick=()=>saveOPD(true);
$("printNowBtn").onclick=printNow;
$("printSize").onchange=()=>applyPrintSize($("printSize").value);
$("closePrintPreview").onclick=closePrintPreview;
$("closePrintPreview2").onclick=closePrintPreview;
$("patientSearch").oninput=renderPatients;
$("patientDateFilter").onclick=()=>{
  const from=$("patientFromDate").value, to=$("patientToDate").value;
  if(from && to && from>to){ alert("From Date cannot be greater than To Date."); return; }
  renderPatients();
};
$("patientDateClear").onclick=()=>{ setPatientDateDefaults(); renderPatients(); };
$("patientFromDate").onchange=renderPatients;
$("patientToDate").onchange=renderPatients;
$("runReport").onclick=renderReport;$("printReport").onclick=printReport;
$("addFinancialYear").onclick=()=>{
  const fy=$("newFinancialYear").value.trim();
  if(!/^\d{4}$/.test(fy)){ alert("New Financial Year 4 digits me enter karein, jaise 2829."); $("newFinancialYear").focus(); return; }
  const el=$("setFinancialYear");
  if(![...el.options].some(o=>o.value===fy)){
    const o=document.createElement("option"); o.value=fy; o.textContent=fy; el.appendChild(o);
  }
  el.value=fy;
  $("newFinancialYear").value="";
  settings.financialYear=fy;
  storageSet("opdSettings",JSON.stringify(settings));
  // New FY select karte hi current form ka UHID bhi selected FY par update ho jayega.
  if($("recordId") && !$("recordId").value) $("uhid").value=nextUHID($("date").value||today());
  alert("Financial Year "+fy+" add/select ho gaya.");
};
$("setFinancialYear").onchange=()=>{
  settings.financialYear=$("setFinancialYear").value;
  storageSet("opdSettings",JSON.stringify(settings));
  if($("recordId") && !$("recordId").value) $("uhid").value=nextUHID($("date").value||today());
};
$("saveSettings").onclick=saveSettings;
document.querySelectorAll("nav button").forEach(b=>{
  b.onclick=()=>{
    if(b.dataset.section==="settings"){
      $("settingsPasswordModal").hidden=false;
      $("settingsPassword").value="";
      $("settingsPasswordError").textContent="";
      setTimeout(()=>$("settingsPassword").focus(),50);
      return;
    }
    showSection(b.dataset.section);
    if(b.dataset.section==="opd"){
      // Opening New OPD always refreshes automatic Date/Time and numbers.
      if(!$("recordId").value) resetForm();
      setAutoDateTime();
    }
    if(b.dataset.section==="patients")renderPatients();
    if(b.dataset.section==="reports")renderReport();
    if(b.dataset.section==="prescription"){
      $("prescriptionStatus").textContent="";
    }
  };
});

$("settingsPasswordOk").onclick=()=>{
  if($("settingsPassword").value==="9758555388Abc"){
    $("settingsPasswordModal").hidden=true;
    showSection("settings");
    loadSettings();
    loadDatabaseConfig();
  }else{
    $("settingsPasswordError").textContent="Incorrect password.";
    $("settingsPassword").select();
  }
};

$("settingsPasswordCancel").onclick=()=>{
  $("settingsPasswordModal").hidden=true;
  $("settingsPassword").value="";
  $("settingsPasswordError").textContent="";
};

$("settingsPassword").addEventListener("keydown",e=>{
  if(e.key==="Enter"){
    e.preventDefault();
    $("settingsPasswordOk").click();
  }else if(e.key==="Escape"){
    e.preventDefault();
    $("settingsPasswordCancel").click();
  }
});
$("deletePasswordOk").onclick=()=>{
  if($("deletePassword").value==="Admin"){deletePatientAfterPassword()}
  else{$("deletePasswordError").textContent="Incorrect password.";$("deletePassword").select()}
};
$("deletePasswordCancel").onclick=()=>{
  pendingDeleteId=null; $("deletePasswordModal").hidden=true;
  $("deletePassword").value=""; $("deletePasswordError").textContent="";
};
$("deletePassword").addEventListener("keydown",e=>{
  if(e.key==="Enter"){e.preventDefault();$("deletePasswordOk").click()}
  else if(e.key==="Escape"){e.preventDefault();$("deletePasswordCancel").click()}
});

$("departmentDeletePasswordOk").onclick=()=>{
  if($("departmentDeletePassword").value==="Admin"){
    deleteDepartmentAfterPassword();
  }else{
    $("departmentDeletePasswordError").textContent="Incorrect password.";
    $("departmentDeletePassword").select();
  }
};
$("departmentDeletePasswordCancel").onclick=()=>{
  pendingDeleteDepartment=null;
  $("departmentDeletePasswordModal").hidden=true;
  $("departmentDeletePassword").value="";
  $("departmentDeletePasswordError").textContent="";
};
$("departmentDeletePassword").addEventListener("keydown",e=>{
  if(e.key==="Enter"){e.preventDefault();$("departmentDeletePasswordOk").click()}
  else if(e.key==="Escape"){e.preventDefault();$("departmentDeletePasswordCancel").click()}
});

function restorePatientAfterPassword(){
  const deleted=getDeletedData();
  const i=deleted.findIndex(r=>String(r.id)===String(pendingRestoreId));
  if(i<0)return;

  const restored={...deleted[i]};
  delete restored.deletedAt;
  delete restored.deletedBy;

  // Put the restored patient back into the active patient list.
  data.push(restored);
  saveData();

  deleted.splice(i,1);
  saveDeletedData(deleted);

  pendingRestoreId=null;
  $("restorePasswordModal").hidden=true;
  $("restorePassword").value="";
  $("restorePasswordError").textContent="";

  renderPatients();
  updateDashboard();
  renderReport();
}

function openRestore(id){
  pendingRestoreId=String(id);
  $("restorePasswordModal").hidden=false;
  $("restorePassword").value="";
  $("restorePasswordError").textContent="";
  setTimeout(()=>$("restorePassword").focus(),50);
}

// Restore button also uses inline onclick, so it works reliably after report table refresh.
$("reportBody").addEventListener("click",e=>{
  const btn=e.target.closest(".restore-btn");
  if(!btn)return;
  if(btn.dataset.deletedId) openRestore(btn.dataset.deletedId);
});

$("restorePasswordOk").onclick=()=>{
  if($("restorePassword").value==="Admin"){
    restorePatientAfterPassword();
  }else{
    $("restorePasswordError").textContent="Incorrect password.";
    $("restorePassword").select();
  }
};
$("restorePasswordCancel").onclick=()=>{
  pendingRestoreId=null;
  $("restorePasswordModal").hidden=true;
  $("restorePassword").value="";
  $("restorePasswordError").textContent="";
};
$("restorePassword").addEventListener("keydown",e=>{
  if(e.key==="Enter"){e.preventDefault();$("restorePasswordOk").click()}
  else if(e.key==="Escape"){e.preventDefault();$("restorePasswordCancel").click()}
});

// Re-OPD: enter an old UHID to auto-fill the latest patient information.
if($("oldUhid")){
  $("oldUhid").addEventListener("change",()=>loadOldPatientByUHID($("oldUhid").value));
  $("oldUhid").addEventListener("keydown",e=>{
    if(e.key==="Enter"){e.preventDefault();loadOldPatientByUHID($("oldUhid").value);}
  });
}
if($("mobile")){
  $("mobile").addEventListener("input",function(){
    this.value=this.value.replace(/\D/g,"").slice(0,10);
  });
  $("mobile").addEventListener("keydown",function(e){
    if(e.ctrlKey||e.metaKey||["Backspace","Delete","ArrowLeft","ArrowRight","Tab","Home","End"].includes(e.key)) return;
    if(!/^[0-9]$/.test(e.key)) e.preventDefault();
  });
}
if($("title")){
  $("title").addEventListener("change",function(){
    const t=this.value;
    if(t==="Mr."||t==="Mast") $("relation").value="S/o.";
    else if(t==="Miss") $("relation").value="D/o.";
    else if(t==="Mrs"||t==="B/o.") $("relation").value="W/o.";
  });
}

if($("date")){
  $("date").addEventListener("change",()=>{
    if(!$('recordId') || !$('recordId').value){
      $("uhid").value=nextUHID($("date").value);
      $("appointmentNo").value=nextDailyAppointment($("date").value, $("department")?.value||"", $("doctor")?.value||"");
    }
  });
}

async function initializeApp(){
  try{
    fillDepartments();
    fillReportDoctors();
    loadSettings();
    updateDashboard();
    setPatientDateDefaults();
    renderPatients();
    $("reportFromDate").value=currentMonthStart();
    $("reportToDate").value=today();
    renderReport();
    // Fresh New OPD: Date, Time, UHID and Appointment No. are automatic.
    resetForm();
    setAutoDateTime();
    await loadDatabaseState();
  }catch(err){
    console.error("Hospital OPD initialization error:",err);
    // Even if an old/corrupt browser record exists, the four automatic fields must still work.
    setAutoDateTime();
    try{
      if($("uhid")) $("uhid").value=nextUHID($("date")?.value||today());
      if($("appointmentNo")) $("appointmentNo").value=nextDailyAppointment($("date")?.value||today(), $("department")?.value||"", $("doctor")?.value||"");
    }catch(e){ console.error(e); }
  }
}
if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", initializeApp);
else initializeApp();





/* V51: Prescription image + Settings delete entry */
let pendingDeleteEntryUhid = "";
let prescriptionImageData = "";

function getPrescriptionStore(){
  const x=safeJSON("opdPrescriptions",{});
  return (x && typeof x === "object" && !Array.isArray(x)) ? x : {};
}
function savePrescriptionStore(x){
  storageSet("opdPrescriptions",JSON.stringify(x));
}
function findPatientByUHID(uhid){
  const key=String(uhid||"").trim().toLowerCase();
  if(!key)return null;
  const matches=data.filter(r=>String(r.uhid||"").trim().toLowerCase()===key);
  return matches.length ? matches[matches.length-1] : null;
}
function showPrescriptionPreview(imageData){
  const box=$("prescriptionPreview");
  if(!box)return;
  box.innerHTML=imageData ? `<img src="${imageData}" alt="Prescription Preview">` : "";
}
function loadPrescriptionByUHID(){
  const u=String($("prescriptionUhid")?.value||"").trim();
  if(!u){alert("UHID No. required");$("prescriptionUhid")?.focus();return;}
  const patient=findPatientByUHID(u);
  const store=getPrescriptionStore();
  const rec=store[u.toUpperCase()] || store[u];
  if(!patient){
    alert("UHID record nahi mila.");
    prescriptionImageData="";showPrescriptionPreview("");return;
  }
  if(rec && rec.image){
    prescriptionImageData=rec.image;
    showPrescriptionPreview(rec.image);
    $("prescriptionStatus").textContent=`Prescription found: ${patient.title||""} ${patient.patientName||""}`;
  }else{
    prescriptionImageData="";showPrescriptionPreview("");
    $("prescriptionStatus").textContent=`Patient found: ${patient.title||""} ${patient.patientName||""}. New prescription image select karein.`;
  }
}
function resizePrescriptionImage(file){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onerror=()=>reject(new Error("File read failed"));
    reader.onload=()=>{
      const img=new Image();
      img.onload=()=>{
        const max=1600;
        const scale=Math.min(1,max/Math.max(img.width,img.height));
        const w=Math.max(1,Math.round(img.width*scale)), h=Math.max(1,Math.round(img.height*scale));
        const c=document.createElement("canvas"); c.width=w;c.height=h;
        const ctx=c.getContext("2d");ctx.drawImage(img,0,0,w,h);
        resolve(c.toDataURL("image/jpeg",0.82));
      };
      img.onerror=()=>reject(new Error("Image load failed"));
      img.src=reader.result;
    };
    reader.readAsDataURL(file);
  });
}
async function savePrescription(){
  const u=String($("prescriptionUhid")?.value||"").trim();
  if(!u){alert("UHID No. required");$("prescriptionUhid")?.focus();return;}
  const patient=findPatientByUHID(u);
  if(!patient){alert("UHID record nahi mila.");return;}
  const file=$("prescriptionFile")?.files?.[0];
  if(file){
    if(!file.type.startsWith("image/")){alert("Please select an image file.");return;}
    try{prescriptionImageData=await resizePrescriptionImage(file);}
    catch(e){console.error(e);alert("Prescription image save nahi ho saki.");return;}
  }
  if(!prescriptionImageData){
    const existing=getPrescriptionStore()[u.toUpperCase()];
    if(existing?.image) prescriptionImageData=existing.image;
  }
  if(!prescriptionImageData){alert("Please Browse karke prescription image select karein.");return;}
  const store=getPrescriptionStore();
  store[u.toUpperCase()]={uhid:patient.uhid,patientName:patient.patientName||"",image:prescriptionImageData,fileName:file?.name||"",updatedAt:new Date().toISOString()};
  try{
    savePrescriptionStore(store);
    showPrescriptionPreview(prescriptionImageData);
    $("prescriptionStatus").textContent=`Prescription saved for ${patient.uhid} - ${patient.patientName||""}`;
    alert("Prescription saved successfully.");
  }catch(e){
    console.error(e);
    alert("Prescription save nahi ho saki. Image chhoti size me select karein.");
  }
}
function printPrescription(){
  const u=String($("prescriptionUhid")?.value||"").trim();
  if(!u){alert("UHID No. required");$("prescriptionUhid")?.focus();return;}
  const patient=findPatientByUHID(u);
  const rec=getPrescriptionStore()[u.toUpperCase()];
  if(!patient){alert("UHID record nahi mila.");return;}
  if(!rec?.image){alert("Is UHID ki prescription saved nahi hai.");return;}
  $("printArea").innerHTML=`<div class="print-prescription">${getLogoMarkup()}<h1>${escapeHtml(settings.hospitalName||"Hospital")}</h1><div>${escapeHtml(settings.specialties||"")}<br>${escapeHtml(settings.address||"")}<br>${escapeHtml(settings.contactNumber||"")}</div><div class="rx-meta"><b>UHID:</b> ${escapeHtml(patient.uhid)} &nbsp;&nbsp; <b>Patient:</b> ${escapeHtml((patient.title||"")+" "+(patient.patientName||""))} &nbsp;&nbsp; <b>Doctor:</b> ${escapeHtml(patient.doctor||"")}<br><b>Date:</b> ${escapeHtml(patient.date||"")} &nbsp;&nbsp; <b>Department:</b> ${escapeHtml(patient.department||"")}</div><img src="${rec.image}" alt="Doctor Prescription"></div>`;
  document.body.classList.add("printing-prescription");
  const cleanup=()=>{document.body.classList.remove("printing-prescription");window.removeEventListener("afterprint",cleanup);};
  window.addEventListener("afterprint",cleanup);
  try{window.print();}catch(e){cleanup();alert("Print start nahi ho saka. Browser Ctrl+P try karein.");}
}

let pendingBulkDeleteAction="";
function openBulkDeletePassword(action){
  pendingBulkDeleteAction=action;
  const permanent=action==="clearDeleted";
  $("bulkDeleteModalTitle").textContent=permanent?"Clear All Deleted Records":"Delete All Entries";
  $("bulkDeleteModalText").textContent=permanent
    ? "Enter Admin password to permanently clear ALL Deleted Records."
    : "Enter Admin password to move ALL active patient entries to Deleted Records.";
  $("bulkDeletePasswordOk").textContent=permanent?"Clear Permanently":"Delete All";
  $("bulkDeletePasswordModal").hidden=false;
  $("bulkDeletePassword").value="";
  $("bulkDeletePasswordError").textContent="";
  setTimeout(()=>$('bulkDeletePassword')?.focus(),50);
}
function closeBulkDeletePassword(){
  pendingBulkDeleteAction="";
  $("bulkDeletePasswordModal").hidden=true;
  $("bulkDeletePassword").value="";
  $("bulkDeletePasswordError").textContent="";
}
function confirmBulkDelete(){
  if($("bulkDeletePassword").value!=="Admin"){
    $("bulkDeletePasswordError").textContent="Incorrect password.";
    $("bulkDeletePassword").select();
    return;
  }
  const action=pendingBulkDeleteAction;
  closeBulkDeletePassword();
  if(action==="deleteAll") deleteAllEntries();
  else if(action==="clearDeleted") clearAllDeletedRecords();
}
function deleteAllEntries(){
  if(!Array.isArray(data) || data.length===0){alert("No active patient entries found.");return;}
  const count=data.length;
  const ok=confirm(`Are you sure you want to delete ALL patient entries?\n\n${count} active entries will be moved to Deleted Records and can be restored.`);
  if(!ok)return;
  const deleted=getDeletedData();
  const now=new Date().toISOString();
  data.forEach(r=>deleted.push({...r,deletedAt:now,deletedBy:"Admin"}));
  saveDeletedData(deleted);
  data=[];
  saveData();
  updateDashboard(); renderPatients(); renderReport();
  alert(`${count} patient entries moved to Deleted Records successfully.`);
}
function clearAllDeletedRecords(){
  const deleted=getDeletedData();
  if(deleted.length===0){alert("No Deleted Records found.");return;}
  const count=deleted.length;
  const ok=confirm(`Are you sure you want to permanently clear ALL Deleted Records?\n\n${count} records will be permanently removed and cannot be restored.`);
  if(!ok)return;
  saveDeletedData([]);
  renderReport(); updateDashboard();
  alert(`${count} Deleted Records permanently cleared.`);
}

function requestDeleteEntry(){
  const u=String($("deleteEntryUhid")?.value||"").trim();
  if(!u){alert("UHID No. enter karein.");$("deleteEntryUhid")?.focus();return;}
  const r=findPatientByUHID(u);
  if(!r){alert("UHID record nahi mila.");return;}
  pendingDeleteEntryUhid=r.uhid;
  $("deleteEntryPasswordModal").hidden=false;
  $("deleteEntryPassword").value="";
  $("deleteEntryPasswordError").textContent="";
  setTimeout(()=>$("deleteEntryPassword")?.focus(),50);
}
function confirmDeleteEntry(){
  if($("deleteEntryPassword").value!=="Admin"){
    $("deleteEntryPasswordError").textContent="Incorrect password.";$("deleteEntryPassword").select();return;
  }
  const idx=data.findIndex(r=>String(r.uhid||"").toLowerCase()===pendingDeleteEntryUhid.toLowerCase());
  if(idx<0){alert("UHID record nahi mila.");return;}
  const r=data[idx];
  const rows=getDeletedData();
  rows.push({...r,deletedAt:new Date().toISOString(),deletedBy:"Admin"});
  saveDeletedData(rows);data.splice(idx,1);storageSet("opdData",JSON.stringify(data));
  pendingDeleteEntryUhid="";$("deleteEntryPasswordModal").hidden=true;$("deleteEntryUhid").value="";
  updateDashboard();renderPatients();renderReport();
  alert("Entry deleted successfully.");
}

if($("prescriptionUhid")){
  $("prescriptionUhid").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();loadPrescriptionByUHID();}});
  $("prescriptionUhid").addEventListener("input",()=>{
    const u=$("prescriptionUhid").value.trim();
    const rec=getPrescriptionStore()[u.toUpperCase()];
    if(rec?.image){prescriptionImageData=rec.image;showPrescriptionPreview(rec.image);} else {prescriptionImageData="";showPrescriptionPreview("");}
  });
}
if($("prescriptionFile")) $("prescriptionFile").addEventListener("change",async()=>{
  const file=$("prescriptionFile").files?.[0]; if(!file)return;
  try{prescriptionImageData=await resizePrescriptionImage(file);showPrescriptionPreview(prescriptionImageData);$("prescriptionStatus").textContent="Image selected. Save Prescription par click karein.";}
  catch(e){console.error(e);alert("Image read nahi ho saki.");}
});
if($("savePrescription")) $("savePrescription").onclick=savePrescription;
if($("printPrescription")) $("printPrescription").onclick=printPrescription;
if($("deleteEntryBtn")) $("deleteEntryBtn").onclick=requestDeleteEntry;
if($("deleteAllEntriesBtn")) $("deleteAllEntriesBtn").onclick=()=>openBulkDeletePassword("deleteAll");
if($("clearAllDeletedBtn")) $("clearAllDeletedBtn").onclick=()=>openBulkDeletePassword("clearDeleted");
if($("bulkDeletePasswordOk")) $("bulkDeletePasswordOk").onclick=confirmBulkDelete;
if($("bulkDeletePasswordCancel")) $("bulkDeletePasswordCancel").onclick=closeBulkDeletePassword;
if($("bulkDeletePassword")) $("bulkDeletePassword").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();confirmBulkDelete();}else if(e.key==="Escape"){e.preventDefault();closeBulkDeletePassword();}});

if($("deleteEntryPasswordOk")) $("deleteEntryPasswordOk").onclick=confirmDeleteEntry;
if($("deleteEntryPasswordCancel")) $("deleteEntryPasswordCancel").onclick=()=>{$("deleteEntryPasswordModal").hidden=true;pendingDeleteEntryUhid="";};
if($("deleteEntryPassword")) $("deleteEntryPassword").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();confirmDeleteEntry();}else if(e.key==="Escape"){e.preventDefault();$("deleteEntryPasswordCancel").click();}});
