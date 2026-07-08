// ==============================
// LabPilot AI
// AMD Developer Hackathon
// ==============================

// Smooth Scroll

function scrollToSection(id){

document.getElementById(id).scrollIntoView({

behavior:"smooth"

});

}

// ==============================
// CHEMISTRY DATABASE
// ==============================

const chemistryDatabase=[

{

name:"Hydrochloric Acid",

category:"Strong Acid",

use:"Laboratory Reagent",

hazard:"Corrosive",

healthRisk:"Skin burns and eye damage",

precautions:"Avoid skin contact. Use inside fume hood.",

ppe:"Gloves, Goggles, Lab Coat",

storage:"Corrosive Cabinet",

emergency:"Flush affected area with water for 15 minutes.",

risk:"High"

},

{

name:"Sulfuric Acid",

category:"Strong Acid",

use:"Chemical Analysis",

hazard:"Highly Corrosive",

healthRisk:"Severe burns",

precautions:"Always add acid to water.",

ppe:"Face Shield, Gloves, Lab Coat",

storage:"Corrosive Cabinet",

emergency:"Flush with water immediately.",

risk:"High"

},

{

name:"Nitric Acid",

category:"Strong Acid",

use:"Chemical Testing",

hazard:"Oxidizing Corrosive",

healthRisk:"Severe burns",

precautions:"Keep away from metals.",

ppe:"Gloves, Goggles, Face Shield",

storage:"Acid Cabinet",

emergency:"Flush skin with water.",

risk:"High"

},

{

name:"Acetic Acid",

category:"Weak Acid",

use:"Buffer Preparation",

hazard:"Corrosive",

healthRisk:"Eye irritation",

precautions:"Avoid inhalation.",

ppe:"Gloves, Goggles",

storage:"Chemical Cabinet",

emergency:"Wash with water.",

risk:"Medium"

},

{

name:"Sodium Hydroxide",

category:"Strong Base",

use:"Titration",

hazard:"Corrosive",

healthRisk:"Skin burns",

precautions:"Avoid eye contact.",

ppe:"Gloves, Goggles",

storage:"Base Cabinet",

emergency:"Flush immediately.",

risk:"High"

},

{

name:"Potassium Hydroxide",

category:"Strong Base",

use:"Laboratory Reagent",

hazard:"Corrosive",

healthRisk:"Severe burns",

precautions:"Wear complete PPE.",

ppe:"Lab Coat, Gloves, Goggles",

storage:"Dry Cabinet",

emergency:"Wash with water.",

risk:"High"

},

{

name:"Ammonia",

category:"Gas",

use:"Cleaning",

hazard:"Toxic",

healthRisk:"Respiratory irritation",

precautions:"Use in ventilated area.",

ppe:"Respirator, Gloves",

storage:"Cool Area",

emergency:"Move to fresh air.",

risk:"High"

},

{

name:"Hydrogen Peroxide",

category:"Oxidizer",

use:"Disinfection",

hazard:"Oxidizing",

healthRisk:"Eye irritation",

precautions:"Keep away from heat.",

ppe:"Gloves, Goggles",

storage:"Dark Bottle",

emergency:"Wash with water.",

risk:"Medium"

},

{

name:"Ethanol",

category:"Alcohol",

use:"Disinfection",

hazard:"Flammable",

healthRisk:"Eye irritation",

precautions:"Keep away from flames.",

ppe:"Gloves",

storage:"Flammable Cabinet",

emergency:"Move away from ignition source.",

risk:"Medium"

},

{

name:"Methanol",

category:"Alcohol",

use:"Laboratory Solvent",

hazard:"Highly Flammable",

healthRisk:"Toxic",

precautions:"Use inside fume hood.",

ppe:"Gloves, Goggles",

storage:"Flammable Cabinet",

emergency:"Seek medical attention.",

risk:"High"

},

{
name:"Acetone",

category:"Solvent",

use:"Cleaning",

hazard:"Highly Flammable",

healthRisk:"Eye irritation",

precautions:"Keep away from sparks.",

ppe:"Gloves",

storage:"Flammable Cabinet",

emergency:"Fresh air and wash skin.",

risk:"Medium"

},

{
name:"Chloroform",

category:"Organic Solvent",

use:"Extraction",

hazard:"Toxic",

healthRisk:"Liver damage",

precautions:"Use fume hood.",

ppe:"Gloves, Goggles",

storage:"Cool Dry Place",

emergency:"Fresh air immediately.",

risk:"High"

}

// More chemicals will continue...

];// ===================================
// Remaining Chemistry Database
// ===================================

chemistryDatabase.push(

{
name:"Benzene",
category:"Organic Solvent",
use:"Research",
hazard:"Highly Flammable",
healthRisk:"Carcinogenic",
precautions:"Use inside fume hood.",
ppe:"Gloves, Goggles, Lab Coat",
storage:"Flammable Cabinet",
emergency:"Move to fresh air immediately.",
risk:"High"
},

{
name:"Phenol",
category:"Organic Compound",
use:"Laboratory Research",
hazard:"Corrosive",
healthRisk:"Severe skin burns",
precautions:"Avoid direct contact.",
ppe:"Gloves, Face Shield",
storage:"Chemical Cabinet",
emergency:"Flush with water immediately.",
risk:"High"
},

{
name:"Sodium Chloride",
category:"Salt",
use:"Laboratory Reagent",
hazard:"Low Hazard",
healthRisk:"Minor irritation",
precautions:"Avoid inhalation.",
ppe:"Gloves",
storage:"Dry Cabinet",
emergency:"Wash with water.",
risk:"Low"
},

{
name:"Potassium Permanganate",
category:"Oxidizer",
use:"Chemical Analysis",
hazard:"Strong Oxidizer",
healthRisk:"Eye irritation",
precautions:"Keep away from combustible materials.",
ppe:"Gloves, Goggles",
storage:"Cool Dry Place",
emergency:"Wash exposed area.",
risk:"Medium"
},

{
name:"Silver Nitrate",
category:"Oxidizer",
use:"Analytical Chemistry",
hazard:"Oxidizing",
healthRisk:"Skin burns",
precautions:"Avoid skin contact.",
ppe:"Gloves, Goggles",
storage:"Dark Bottle",
emergency:"Flush with water.",
risk:"Medium"
}

);

// ===================================
// Physics Laboratory Database
// ===================================

const physicsDatabase=[

{
name:"Centrifuge",
hazard:"Mechanical Hazard",
ppe:"Safety Goggles, Lab Coat",
inspection:"Check rotor before use",
maintenance:"Clean after every use",
operation:"Balance samples before starting",
risk:"Medium"
},

{
name:"Autoclave",
hazard:"High Temperature and Pressure",
ppe:"Heat Resistant Gloves, Face Shield",
inspection:"Check pressure gauge",
maintenance:"Weekly inspection",
operation:"Allow pressure to release completely",
risk:"High"
},

{
name:"Hot Plate",
hazard:"Burn Hazard",
ppe:"Heat Resistant Gloves",
inspection:"Check electrical cable",
maintenance:"Clean surface after use",
operation:"Do not touch hot surface",
risk:"Medium"
},

{
name:"Microscope",
hazard:"Electrical Hazard",
ppe:"None Required",
inspection:"Check lenses",
maintenance:"Cover after use",
operation:"Carry with both hands",
risk:"Low"
},

{
name:"Bunsen Burner",
hazard:"Fire Hazard",
ppe:"Lab Coat, Goggles",
inspection:"Check gas leakage",
maintenance:"Clean burner regularly",
operation:"Turn off gas after use",
risk:"High"
}

];

// ===================================
// Biology Laboratory Database
// ===================================

const biologyDatabase=[

{
name:"E. coli",
biosafety:"BSL 1",
riskGroup:"RG1",
ppe:"Gloves, Lab Coat",
waste:"Biohazard Bag",
handling:"Wash hands after handling",
risk:"Low"
},

{
name:"Salmonella",
biosafety:"BSL 2",
riskGroup:"RG2",
ppe:"Gloves, Goggles, Lab Coat",
waste:"Autoclave Before Disposal",
handling:"Use Biosafety Cabinet",
risk:"High"
},

{
name:"Staphylococcus aureus",
biosafety:"BSL 2",
riskGroup:"RG2",
ppe:"Lab Coat, Gloves",
waste:"Autoclave Waste",
handling:"Avoid Aerosols",
risk:"High"
},

{
name:"Yeast",
biosafety:"BSL 1",
riskGroup:"RG1",
ppe:"Gloves",
waste:"Standard Biological Waste",
handling:"Avoid contamination",
risk:"Low"
}

];// ===================================
// CHEMISTRY SEARCH
// ===================================

function searchChemistry(){

let input=document.getElementById("chemical").value.trim().toLowerCase();

let result=document.getElementById("result");

let chemical=chemistryDatabase.find(c=>c.name.toLowerCase()===input);

if(!chemical){

result.innerHTML=`
<h2>❌ Chemical Not Found</h2>
<p>Please enter a valid chemical name.</p>
`;

return;

}

let color="green";

if(chemical.risk.toLowerCase()=="medium"){

color="orange";

}

if(chemical.risk.toLowerCase()=="high"){

color="red";

}

result.innerHTML=`

<h2>${chemical.name}</h2>

<p><strong>Category:</strong> ${chemical.category}</p>

<p><strong>Use:</strong> ${chemical.use}</p>

<p><strong>Hazard:</strong> ${chemical.hazard}</p>

<p><strong>Health Risk:</strong> ${chemical.healthRisk}</p>

<p><strong>Safety Precautions:</strong> ${chemical.precautions}</p>

<p><strong>PPE:</strong> ${chemical.ppe}</p>

<p><strong>Storage:</strong> ${chemical.storage}</p>

<p><strong>Emergency:</strong> ${chemical.emergency}</p>

<p>

<strong>Risk Level:</strong>

<span style="color:${color};font-weight:bold;">

${chemical.risk}

</span>

</p>

`;

}

// ===================================
// PPE RECOMMENDATION
// ===================================

function recommendPPE(){

let input=document.getElementById("chemical").value.trim().toLowerCase();

let result=document.getElementById("result");

let chemical=chemistryDatabase.find(c=>c.name.toLowerCase()==input);

if(!chemical){

result.innerHTML="<h2>Chemical Not Found</h2>";

return;

}

result.innerHTML=`

<h2>PPE Recommendation</h2>

<h3>${chemical.name}</h3>

<p>${chemical.ppe}</p>

`;

}

// ===================================
// EMERGENCY RESPONSE
// ===================================

function emergencyGuide(){

let input=document.getElementById("chemical").value.trim().toLowerCase();

let result=document.getElementById("result");

let chemical=chemistryDatabase.find(c=>c.name.toLowerCase()==input);

if(!chemical){

result.innerHTML="<h2>Chemical Not Found</h2>";

return;

}

result.innerHTML=`

<h2>Emergency Response</h2>

<h3>${chemical.name}</h3>

<p>${chemical.emergency}</p>

`;

}// ===================================
// PHYSICS SEARCH
// ===================================

function searchPhysics(){

let input=document.getElementById("physicsInput").value.trim().toLowerCase();

let result=document.getElementById("physicsResult");

let item=physicsDatabase.find(p=>p.name.toLowerCase()==input);

if(!item){

result.innerHTML=`
<h2>Equipment Not Found</h2>
`;

return;

}

let color="green";

if(item.risk.toLowerCase()=="medium") color="orange";

if(item.risk.toLowerCase()=="high") color="red";

result.innerHTML=`

<h2>${item.name}</h2>

<p><strong>Hazard:</strong> ${item.hazard}</p>

<p><strong>PPE:</strong> ${item.ppe}</p>

<p><strong>Inspection:</strong> ${item.inspection}</p>

<p><strong>Maintenance:</strong> ${item.maintenance}</p>

<p><strong>Operation:</strong> ${item.operation}</p>

<p>

<strong>Risk:</strong>

<span style="color:${color};font-weight:bold;">

${item.risk}

</span>

</p>

`;

}

// ===================================
// BIOLOGY SEARCH
// ===================================

function searchBiology(){

let input=document.getElementById("biologyInput").value.trim().toLowerCase();

let result=document.getElementById("biologyResult");

let item=biologyDatabase.find(b=>b.name.toLowerCase()==input);

if(!item){

result.innerHTML=`
<h2>Record Not Found</h2>
`;

return;

}

let color="green";

if(item.risk.toLowerCase()=="medium") color="orange";

if(item.risk.toLowerCase()=="high") color="red";

result.innerHTML=`

<h2>${item.name}</h2>

<p><strong>Biosafety Level:</strong> ${item.biosafety}</p>

<p><strong>Risk Group:</strong> ${item.riskGroup}</p>

<p><strong>PPE:</strong> ${item.ppe}</p>

<p><strong>Waste Disposal:</strong> ${item.waste}</p>

<p><strong>Handling:</strong> ${item.handling}</p>

<p>

<strong>Risk:</strong>

<span style="color:${color};font-weight:bold;">

${item.risk}

</span>

</p>

`;

}

// ===================================
// AI SAFETY SCORE
// ===================================

function calculateSafetyScore(){

let score=100;

if(!document.getElementById("gloves").checked){

score-=20;

}

if(!document.getElementById("goggles").checked){

score-=20;

}

if(!document.getElementById("labcoat").checked){

score-=20;

}

if(!document.getElementById("shoes").checked){

score-=20;

}

if(!document.getElementById("fumehood").checked){

score-=20;

}

let risk="Low";

if(score<=80) risk="Medium";

if(score<=40) risk="High";

document.getElementById("scoreResult").innerHTML=`

<h2>Laboratory Safety Score</h2>

<h1>${score}%</h1>

<p><strong>Risk Level:</strong> ${risk}</p>

`;

}

// ===================================
// RESET BUTTON
// ===================================

function clearResults(){

if(document.getElementById("result"))

document.getElementById("result").innerHTML="";

if(document.getElementById("physicsResult"))

document.getElementById("physicsResult").innerHTML="";

if(document.getElementById("biologyResult"))

document.getElementById("biologyResult").innerHTML="";

if(document.getElementById("scoreResult"))

document.getElementById("scoreResult").innerHTML="";

}// ==========================================
// LABORATORY SAFETY REPORT GENERATOR
// ==========================================

function generateReport(){

let researcher=document.getElementById("researcher").value;

let experiment=document.getElementById("experiment").value;

let chemical=document.getElementById("chemical").value;

let report=document.getElementById("reportResult");

let date=new Date().toLocaleDateString();

report.innerHTML=`

<div style="padding:20px;border:2px solid #0066cc;border-radius:10px;background:#f8f9fa;">

<h2>🧪 Laboratory Safety Report</h2>

<hr>

<p><strong>Date:</strong> ${date}</p>

<p><strong>Researcher:</strong> ${researcher}</p>

<p><strong>Experiment:</strong> ${experiment}</p>

<p><strong>Chemical Used:</strong> ${chemical}</p>

<p><strong>Status:</strong> Safety Check Completed</p>

<p><strong>Generated By:</strong> LabPilot AI</p>

</div>

`;

}

// ==========================================
// AI LAB ASSISTANT
// ==========================================

function askAI(){

let question=document.getElementById("aiQuestion").value.toLowerCase();

let answer=document.getElementById("aiAnswer");

if(question.includes("ppe")){

answer.innerHTML="🥽 Always wear the recommended PPE including gloves, lab coat and safety goggles.";

}

else if(question.includes("fire")){

answer.innerHTML="🔥 Turn off gas supply immediately. Use the correct fire extinguisher and evacuate if necessary.";

}

else if(question.includes("acid")){

answer.innerHTML="⚠ Always add acid into water. Never add water into concentrated acid.";

}

else if(question.includes("spill")){

answer.innerHTML="☣ Wear PPE, isolate the area, use a spill kit and dispose of waste safely.";

}

else if(question.includes("biosafety")){

answer.innerHTML="🧬 Follow the required Biosafety Level protocol and dispose of biohazard waste correctly.";

}

else{

answer.innerHTML="🤖 Sorry. I don't know that yet. This feature will use a real AI model in future versions.";

}

}

// ==========================================
// SEARCH SUGGESTIONS
// ==========================================

function showSuggestions(){

let input=document.getElementById("chemical").value.toLowerCase();

let list=document.getElementById("suggestions");

if(input==""){

list.innerHTML="";

return;

}

let matches=chemistryDatabase.filter(c=>c.name.toLowerCase().includes(input));

list.innerHTML="";

matches.forEach(item=>{

list.innerHTML+=`

<div onclick="selectChemical('${item.name}')"

style="padding:8px;border-bottom:1px solid #ddd;cursor:pointer;">

${item.name}

</div>

`;

});

}

function selectChemical(name){

document.getElementById("chemical").value=name;

document.getElementById("suggestions").innerHTML="";

}

// ==========================================
// DASHBOARD STATISTICS
// ==========================================

function loadDashboard(){

document.getElementById("chemCount").innerHTML=chemistryDatabase.length;

document.getElementById("physicsCount").innerHTML=physicsDatabase.length;

document.getElementById("biologyCount").innerHTML=biologyDatabase.length;

document.getElementById("systemStatus").innerHTML="Online ✅";

}

window.onload=loadDashboard;
// ==========================================
// DARK MODE
// ==========================================

function toggleDarkMode(){

document.body.classList.toggle("dark-mode");

}

// ==========================================
// PRINT REPORT
// ==========================================

function printReport(){

window.print();

}

// ==========================================
// DOWNLOAD REPORT
// ==========================================

function downloadReport(){

let report=document.getElementById("reportResult").innerText;

let blob=new Blob([report],{type:"text/plain"});

let link=document.createElement("a");

link.href=URL.createObjectURL(blob);

link.download="LabPilot_Report.txt";

link.click();

}

// ==========================================
// VOICE SEARCH (Prototype)
// ==========================================

function startVoiceSearch(){

if(!('webkitSpeechRecognition' in window)){

alert("Voice Search is not supported in your browser.");

return;

}

const recognition=new webkitSpeechRecognition();

recognition.lang="en-US";

recognition.start();

recognition.onresult=function(event){

let text=event.results[0][0].transcript;

document.getElementById("chemical").value=text;

searchChemistry();

};

}

// ==========================================
// LOADING ANIMATION
// ==========================================

function showLoading(){

let result=document.getElementById("result");

result.innerHTML="<h2>⏳ Loading...</h2>";

setTimeout(function(){

searchChemistry();

},800);

}

// ==========================================
// SUCCESS MESSAGE
// ==========================================

function showSuccess(message){

let success=document.getElementById("successMessage");

if(!success){

success=document.createElement("div");

success.id="successMessage";

success.style.position="fixed";

success.style.bottom="20px";

success.style.right="20px";

success.style.background="#28a745";

success.style.color="white";

success.style.padding="15px 20px";

success.style.borderRadius="10px";

success.style.boxShadow="0 5px 15px rgba(0,0,0,.3)";

document.body.appendChild(success);

}

success.innerHTML=message;

success.style.display="block";

setTimeout(function(){

success.style.display="none";

},3000);

}

// ==========================================
// COPY REPORT
// ==========================================

function copyReport(){

let report=document.getElementById("reportResult").innerText;

navigator.clipboard.writeText(report);

showSuccess("✅ Report copied successfully.");

}

// ==========================================
// RESET FORM
// ==========================================

function resetForm(){

let ids=[

"chemical",

"physicsInput",

"biologyInput",

"researcher",

"experiment",

"aiQuestion"

];

ids.forEach(function(id){

let element=document.getElementById(id);

if(element){

element.value="";

}

});

clearResults();

}

// ==========================================
// RISK BADGE
// ==========================================

function getRiskBadge(risk){

risk=risk.toLowerCase();

if(risk=="low"){

return "<span style='background:#28a745;color:white;padding:4px 10px;border-radius:20px;'>🟢 LOW</span>";

}

if(risk=="medium"){

return "<span style='background:#ffc107;color:black;padding:4px 10px;border-radius:20px;'>🟡 MEDIUM</span>";

}

return "<span style='background:#dc3545;color:white;padding:4px 10px;border-radius:20px;'>🔴 HIGH</span>";

}// ==========================================
// SMART AI SAFETY ASSISTANT
// ==========================================

function smartSafetyAssistant(){

let gloves=document.getElementById("gloves")?.checked;
let goggles=document.getElementById("goggles")?.checked;
let labcoat=document.getElementById("labcoat")?.checked;
let fumehood=document.getElementById("fumehood")?.checked;
let shoes=document.getElementById("shoes")?.checked;

let advice=[];

if(!gloves){
advice.push("🧤 Wear chemical resistant gloves.");
}

if(!goggles){
advice.push("🥽 Wear safety goggles.");
}

if(!labcoat){
advice.push("🥼 Wear a laboratory coat.");
}

if(!fumehood){
advice.push("🌬 Use a fume hood when handling hazardous chemicals.");
}

if(!shoes){
advice.push("👟 Wear closed toe safety shoes.");
}

if(advice.length===0){

advice.push("✅ Excellent. Your laboratory safety checklist is complete.");

}

document.getElementById("aiAdvice").innerHTML=advice.join("<br>");

}

// ==========================================
// DASHBOARD ANALYTICS
// ==========================================

function updateDashboard(){

let totalChemicals=chemistryDatabase.length;

let totalPhysics=physicsDatabase.length;

let totalBiology=biologyDatabase.length;

let totalDatabase=totalChemicals+totalPhysics+totalBiology;

document.getElementById("chemCount").innerHTML=totalChemicals;

document.getElementById("physicsCount").innerHTML=totalPhysics;

document.getElementById("biologyCount").innerHTML=totalBiology;

document.getElementById("totalCount").innerHTML=totalDatabase;

}

// ==========================================
// SAFETY COMPLIANCE
// ==========================================

function complianceScore(){

let score=0;

let checks=document.querySelectorAll(".checkItem");

checks.forEach(function(item){

if(item.checked){

score+=20;

}

});

let status="Excellent";

if(score<100){

status="Good";

}

if(score<80){

status="Needs Improvement";

}

if(score<60){

status="Unsafe";

}

document.getElementById("complianceResult").innerHTML=`

<h2>Safety Compliance</h2>

<h1>${score}%</h1>

<h3>${status}</h3>

`;

}

// ==========================================
// LIVE DATE & TIME
// ==========================================

function updateClock(){

let now=new Date();

let date=now.toLocaleDateString();

let time=now.toLocaleTimeString();

if(document.getElementById("clock")){

document.getElementById("clock").innerHTML=date+" | "+time;

}

}

setInterval(updateClock,1000);

// ==========================================
// RANDOM SAFETY TIP
// ==========================================

const safetyTips=[

"Always wear proper PPE before entering the laboratory.",

"Never eat or drink inside the laboratory.",

"Label every chemical container clearly.",

"Dispose of chemical waste properly.",

"Know the location of emergency exits.",

"Read Safety Data Sheets before using chemicals.",

"Never pipette by mouth.",

"Always tie back long hair while working."

];

function showSafetyTip(){

let random=Math.floor(Math.random()*safetyTips.length);

document.getElementById("tip").innerHTML=safetyTips[random];

}

// ==========================================
// INITIALIZE APP
// ==========================================

window.onload=function(){

loadDashboard();

updateDashboard();

updateClock();

showSafetyTip();

};// ==========================================
// PART 8
// FINAL UTILITIES
// ==========================================

// Search on Enter Key
document.addEventListener("keydown",function(event){

if(event.key==="Enter"){

let chemical=document.getElementById("chemical");

if(chemical && chemical.value!=""){

searchChemistry();

}

}

});

// ==========================================
// CLEAR ALL RESULTS
// ==========================================

function clearAll(){

const ids=[

"result",

"physicsResult",

"biologyResult",

"reportResult",

"scoreResult",

"aiAnswer",

"aiAdvice",

"complianceResult"

];

ids.forEach(function(id){

let element=document.getElementById(id);

if(element){

element.innerHTML="";

}

});

}

// ==========================================
// SAVE THEME
// ==========================================

function toggleDarkMode(){

document.body.classList.toggle("dark-mode");

if(document.body.classList.contains("dark-mode")){

localStorage.setItem("theme","dark");

}

else{

localStorage.setItem("theme","light");

}

}

window.addEventListener("load",function(){

if(localStorage.getItem("theme")=="dark"){

document.body.classList.add("dark-mode");

}

});

// ==========================================
// PROJECT INFORMATION
// ==========================================

const projectInfo={

project:"LabPilot AI",

version:"2.0",

hackathon:"AMD Developer Hackathon",

team:"Your Team",

year:"2026"

};

console.log(projectInfo);

// ==========================================
// SIMPLE AI RISK ANALYSIS
// ==========================================

function analyzeRisk(){

let chemical=document.getElementById("chemical");

if(!chemical){

return;

}

let value=chemical.value.toLowerCase();

let message="";

if(value.includes("acid")){

message="🔴 High Risk. Wear complete PPE and use a fume hood.";

}

else if(value.includes("alcohol")){

message="🟡 Medium Risk. Keep away from flames.";

}

else if(value.includes("water")){

message="🟢 Low Risk.";

}

else{

message="⚪ Search the database for complete information.";

}

let box=document.getElementById("riskAnalysis");

if(box){

box.innerHTML=message;

}

}

// ==========================================
// PROJECT SUMMARY
// ==========================================

console.log("================================");

console.log("LabPilot AI Loaded Successfully");

console.log("Modules:");

console.log("✔ Chemistry");

console.log("✔ Physics");

console.log("✔ Biology");

console.log("✔ AI Safety Assistant");

console.log("✔ Report Generator");

console.log("✔ Dashboard");

console.log("✔ Voice Search");

console.log("✔ Dark Mode");

console.log("================================");