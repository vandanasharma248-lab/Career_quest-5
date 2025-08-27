// Quiz, Skill Tree & Achievements
let answers = [];
let skills = [];
let achievements = [];

const questions = [
  { q: "Do you enjoy working with numbers?", career: "Data Analyst" },
  { q: "Do you like creating things?", career: "Software Developer" },
  { q: "Do you enjoy helping people?", career: "Teacher" },
  { q: "Do you like solving problems?", career: "Engineer" },
];

// --- Section Navigation ---
function hideAllSections(){ ["welcome","quiz","profile","achievements"].forEach(id=>document.getElementById(id).classList.add("hidden")); }
function goHome(){ hideAllSections(); document.getElementById("welcome").classList.remove("hidden"); }
function showQuiz(){ hideAllSections(); document.getElementById("quiz").classList.remove("hidden"); renderQuiz(); }
function showProfile(){ hideAllSections(); document.getElementById("profile").classList.remove("hidden"); drawSkillTree(); }
function showAchievements(){ hideAllSections(); document.getElementById("achievements").classList.remove("hidden"); renderAchievements(); }

// --- Quiz ---
function renderQuiz(){
  const container = document.getElementById("quiz-questions"); container.innerHTML="";
  questions.forEach((item,index)=>{
    container.innerHTML += `<div><p>${item.q}</p>
      <label><input type="radio" name="q${index}" value="yes"> Yes</label>
      <label><input type="radio" name="q${index}" value="no"> No</label></div>`;
  });
}
function submitQuiz(){
  answers=[]; questions.forEach((item,index)=>{
    const choice=document.querySelector(`input[name="q${index}"]:checked`);
    if(choice && choice.value==="yes") answers.push(item.career);
  });
  document.getElementById("quiz-result").textContent=answers.length>0?`Recommended: ${answers.join(", ")}`:"No career matched.";
  if(answers.length>0) achievements.push("Completed Career Quiz!"); renderAchievements();
}

// --- Skill Tree ---
function addSkill(){
  const input=document.getElementById("skill-input");
  const skill=input.value.trim();
  if(skill && !skills.includes(skill)){
    skills.push(skill); achievements.push(`Learned skill: ${skill}`); input.value="";
    drawSkillTree(); renderAchievements();
  }
}
function drawSkillTree(){
  const canvas=document.getElementById("treeCanvas"); const ctx=canvas.getContext("2d");
  ctx.clearRect(0,0,canvas.width,canvas.height);
  const centerX=canvas.width/2, centerY=canvas.height/2, radius=30;
  const angleStep=(2*Math.PI)/(skills.length||1);

  skills.forEach((skill,i)=>{
    const x=centerX+180*Math.cos(i*angleStep);
    const y=centerY+120*Math.sin(i*angleStep);
    // Line from center
    ctx.beginPath(); ctx.moveTo(centerX,centerY); ctx.lineTo(x,y); ctx.strokeStyle="#2980b9"; ctx.lineWidth=2; ctx.stroke();
    // Node
    ctx.beginPath(); ctx.arc(x,y,radius,0,2*Math.PI); ctx.fillStyle="#3498db"; ctx.fill(); ctx.strokeStyle="#2980b9"; ctx.stroke();
    ctx.fillStyle="#fff"; ctx.font="12px Arial"; ctx.textAlign="center"; ctx.fillText(skill,x,y+4);
  });

  // Center Node
  ctx.beginPath(); ctx.arc(centerX,centerY,radius,0,2*Math.PI); ctx.fillStyle="#2c3e50"; ctx.fill();
  ctx.strokeStyle="#2980b9"; ctx.stroke(); ctx.fillStyle="#fff"; ctx.fillText("You",centerX,centerY+4);
}

// --- Achievements ---
function renderAchievements(){
  const container=document.getElementById("achievement-list"); container.innerHTML="";
  if(achievements.length===0){ container.innerHTML="<p>No achievements yet. Complete tasks to unlock badges!</p>"; }
  else achievements.forEach(a=>{
    const div=document.createElement("div"); div.className="achievement-card"; div.textContent=a;
    container.appendChild(div);
  });
}

