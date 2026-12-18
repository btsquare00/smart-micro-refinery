/* Smart Micro-Refinery — interactive page features.
   Replace demonstration content with verified project data before publication. */
const teamMembers = [
  {name:"Dagmawi Feyissa", initials:"DF", reg:"0367/16"},
  {name:"Lelise Ararsa", initials:"LA", reg:"0850/16"},
  {name:"Betsegaw Tesfaye", initials:"BT", reg:"0285/16"},
  {name:"Biruk Desta", initials:"BD", reg:"0315/16"},
  {name:"Danawit Mesfin", initials:"DM", reg:"00381/16"},
  {name:"Natan Tesfaye", initials:"NT", reg:"1083/16"},
  {name:"Bethlhem Mekonin", initials:"BM", reg:"0267/16"},
  {name:"Befekadu Getie", initials:"BG", reg:"0235/16"},
  {name:"Amanuel Melkamu", initials:"AM", reg:"0129/15"}
];
// Add each member's real department, project role, biography and evidence here.
// Registration numbers are retained in this editable data but are not displayed publicly.
const budgetItems = [
  ["Reused collection and final storage containers (2)","Containers",900],
  ["Settling and biofilter containers (2)","Containers",500],
  ["PVC pipe, fittings, elbows, tees, hose and connectors","Piping",750],
  ["Valves, taps, drain fittings and overflow components","Piping",400],
  ["Screen mesh and removable inlet screen","Treatment",200],
  ["Washed sand and support gravel","Treatment",400],
  ["Granular activated carbon (small quantity)","Treatment",550],
  ["Biofilter media (reused plastic or inert media)","Treatment",350],
  ["Small air pump, diffuser and tubing","Pumps",650],
  ["Low-voltage transfer pump","Pumps",650],
  ["ESP32 board","Control",500],
  ["Relay, level switch/sensor, wiring and connectors","Control",500],
  ["Electrical protection, enclosure and low-voltage supply accessories","Electrical",350],
  ["Composting bin and bulking material","Compost",250],
  ["Basic testing supplies (pH strips or shared meter, sample bottles)","Testing",300],
  ["Assembly tools, sealant, drilling and fabrication allowance","Fabrication",300],
  ["Transport and procurement allowance","Logistics",250],
  ["Inline flow sensor","Control",300],
  ["Safety gear: gloves, eye protection, masks","Safety",250],
  ["Labels, signage and cable ties (non-potable marking)","Safety",100],
  ["Turbidity tube / clarity test and extra sample containers","Testing",100],
  ["Contingency / price variation reserve","Reserve",1450]
];

const teamGrid = document.getElementById("teamGrid");
const profileCard = document.getElementById("profileCard");
let selectedMember = 0;

function renderTeam(){
  teamGrid.innerHTML = teamMembers.map((m,i)=>`
    <button class="member-card ${i===selectedMember?"selected":""}" type="button" data-member="${i}" aria-pressed="${i===selectedMember}">
      <span class="member-avatar">${m.initials}</span>
      <strong>${m.name}</strong><small>Department to be added</small>
    </button>`).join("");
  teamGrid.querySelectorAll("[data-member]").forEach(btn=>{
    btn.addEventListener("click",()=>{selectedMember=Number(btn.dataset.member);renderTeam();renderProfile();});
  });
}
function renderProfile(){
  const m=teamMembers[selectedMember];
  profileCard.innerHTML=`
    <div class="profile-head"><span class="member-avatar">${m.initials}</span><div><span class="panel-kicker">TEAM MEMBER PORTFOLIO</span><h3>${m.name}</h3><p>[Add department] · [Add project role]</p></div></div>
    <p class="small-note" style="margin-top:15px">[Write 3–4 sentences introducing this member, their academic interests and role in the project.]</p>
    <div class="profile-columns">
      <div><h4>My contribution</h4><ul><li>[Subsystem designed, built or tested]</li><li>[Project stage and tasks]</li><li>[Hours, trials or components handled]</li></ul></div>
      <div><h4>Skills applied and learned</h4><p>[Add technical skills, teamwork, communication and time management skills.]</p></div>
    </div>
    <h4 style="font-size:13px;color:var(--teal);margin:15px 0 0">Evidence of my work</h4>
    <div class="evidence-boxes"><div class="evidence-box">Photo or diagram<br>[Add evidence]</div><div class="evidence-box">Circuit or code<br>[Add evidence]</div><div class="evidence-box">Test result<br>[Add evidence]</div></div>
    <div style="margin-top:17px;padding:15px;background:#0e5b5e;border-radius:10px;color:white"><strong style="font-size:12px">Personal reflection</strong><p style="font-size:10px;color:#d3e8e3;margin:7px 0 0">[Write a 150–250 word reflection about a learning moment, a challenge and what was learned from a teammate in another department.]</p></div>`;
}
renderTeam(); renderProfile();

const budgetBody=document.getElementById("budgetBody");
budgetBody.innerHTML=budgetItems.map((item,i)=>`
  <tr><td>${i+1}</td><td>${item[0]}</td><td>${item[1]}</td>
  <td><input type="number" min="0" step="1" inputmode="decimal" class="budget-input" data-index="${i}" value="${item[2]}" aria-label="Estimated cost for ${item[0]}"></td></tr>`).join("");
function calculateBudget(){
  const values=[...document.querySelectorAll(".budget-input")].map(el=>el.value.trim()===""?0:Number(el.value));
  const total=values.reduce((sum,value)=>sum+(Number.isFinite(value)&&value>0?value:0),0);
  const entered=[...document.querySelectorAll(".budget-input")].filter(el=>el.value.trim()!=="").length;
  document.getElementById("budgetTotal").textContent=`ETB ${total.toLocaleString(undefined,{maximumFractionDigits:2})}`;
  document.getElementById("budgetMessage").textContent=`${entered} of ${budgetItems.length} budget lines included. Original proposal estimate: ETB 10,000.`;
}
calculateBudget();
document.getElementById("calculateBudget").addEventListener("click",calculateBudget);
document.getElementById("budgetBody").addEventListener("input",e=>{if(e.target.classList.contains("budget-input"))calculateBudget();});
document.getElementById("exportBudget").addEventListener("click",()=>{
  const inputs=[...document.querySelectorAll(".budget-input")];
  const rows=[["No.","Item / material","Category","Estimated cost (ETB)"],...budgetItems.map((item,i)=>[i+1,item[0],item[1],inputs[i].value])];
  const csv=rows.map(row=>row.map(value=>`"${String(value??"").replaceAll('"','""')}"`).join(",")).join("\n");
  const blob=new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8;"});
  const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="IETP_Group58_Budget.csv";a.click();URL.revokeObjectURL(url);
});

const demoValues=[
  {ph:"7.1",turbidity:"18",ec:"420",temp:"24.5",level:"68",flow:"1.2"},
  {ph:"7.3",turbidity:"21",ec:"405",temp:"23.8",level:"72",flow:"1.0"},
  {ph:"6.9",turbidity:"16",ec:"438",temp:"25.1",level:"64",flow:"1.4"}
];
let demoIndex=0;
document.getElementById("demoRefresh").addEventListener("click",()=>{
  demoIndex=(demoIndex+1)%demoValues.length;const d=demoValues[demoIndex];
  document.getElementById("phValue").textContent=d.ph;
  document.getElementById("turbidityValue").innerHTML=`${d.turbidity} <em>NTU</em>`;
  document.getElementById("ecValue").innerHTML=`${d.ec} <em>µS/cm</em>`;
  document.getElementById("tempValue").innerHTML=`${d.temp} <em>°C</em>`;
  document.getElementById("levelValue").innerHTML=`${d.level} <em>%</em>`;
  document.getElementById("flowValue").innerHTML=`${d.flow} <em>L/min</em>`;
  document.getElementById("demoMessage").textContent="Illustrative values changed. This remains a visual demo and is not connected to a sensor.";
});

const resultsBody=document.getElementById("resultsBody");let trialCount=0;
document.getElementById("addResult").addEventListener("click",()=>{
  trialCount++;const empty=resultsBody.querySelector(".empty-row");if(empty)empty.remove();
  const row=document.createElement("tr");
  row.innerHTML=`<td>Trial ${trialCount}</td>
    <td><select class="editable-cell" aria-label="Greywater source"><option value="">Select source</option><option>Washbasin</option><option>Shower</option><option>Laundry</option></select></td>
    <td><input class="editable-cell" aria-label="Influent pH" placeholder="—"></td>
    <td><input class="editable-cell" aria-label="Effluent pH" placeholder="—"></td>
    <td><input class="editable-cell" aria-label="Influent turbidity" placeholder="—"></td>
    <td><input class="editable-cell" aria-label="Effluent turbidity" placeholder="—"></td>
    <td><input class="editable-cell" aria-label="Trial notes" placeholder="Notes"></td>`;
  resultsBody.appendChild(row);
});

const menuToggle=document.getElementById("menuToggle"),mainNav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>{
  const open=mainNav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));menuToggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");menuToggle.textContent=open?"×":"☰";
});
mainNav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{mainNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");menuToggle.textContent="☰";}));
const sections=[...document.querySelectorAll("main section[id]")];
const navLinks=[...document.querySelectorAll(".nav-link")];
if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){navLinks.forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+entry.target.id));}});
  },{rootMargin:"-25% 0px -65% 0px"});
  sections.forEach(section=>observer.observe(section));
}
document.getElementById("year").textContent=new Date().getFullYear();
