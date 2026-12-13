const subjects=document.getElementById("subjects"),lesson=document.getElementById("lesson");
let done=JSON.parse(localStorage.getItem("studying-progress")||"{}");
function save(){localStorage.setItem("studying-progress",JSON.stringify(done))}
function home(){
 lesson.hidden=true;subjects.hidden=false;
 subjects.innerHTML=`<div class="grid">${Object.entries(DATA).map(([name,s])=>`
 <article class="card" style="background:${s.color}"><div class="emoji">${s.emoji}</div><h2>${name}</h2>
 <p>${s.chapters.length} bab • ${s.chapters.filter((_,i)=>done[name+"-"+i]).length} selesai</p>
 <button onclick="openSubject('${name}')">Mulai Belajar</button></article>`).join("")}</div>`;
}
function openSubject(name){
 const s=DATA[name];subjects.hidden=true;lesson.hidden=false;
 lesson.innerHTML=`<div class="lesson"><button onclick="home()">← Semua Mapel</button><h2>${s.emoji} ${name}</h2>
 ${s.chapters.map((c,i)=>`<p><button class="primary" onclick="openChapter('${name}',${i})">${done[name+"-"+i]?"✅":"▶️"} Bab ${i+1}: ${c.title}</button></p>`).join("")}</div>`;
 window.scrollTo(0,0);
}
function openChapter(name,i){
 const c=DATA[name].chapters[i];
 lesson.innerHTML=`<div class="lesson"><button onclick="openSubject('${name}')">← ${name}</button>
 <h2>Bab ${i+1}: ${c.title}</h2><div class="visual">${c.visual}</div>
 <h3>Materi</h3><p>${c.material}</p><h3>Contoh</h3><p>${c.example}</p>
 <h3>Latihan</h3><p><strong>${c.question}</strong></p>
 <div class="options">${c.options.map((o,j)=>`<button onclick="answer('${name}',${i},${j},this)">${String.fromCharCode(65+j)}. ${o}</button>`).join("")}</div>
 <p id="feedback"></p></div>`;window.scrollTo(0,0);
}
function answer(name,i,j,btn){
 const c=DATA[name].chapters[i],fb=document.getElementById("feedback");
 if(j===c.answer){btn.classList.add("correct");fb.textContent="🎉 Benar! Hebat!";done[name+"-"+i]=true;save()}
 else{btn.classList.add("wrong");fb.textContent="Belum tepat, coba lagi ya."}
}
home();

if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js");
let installPrompt;const installBtn=document.getElementById("install");
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;installBtn.hidden=false});
installBtn.addEventListener("click",async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;installBtn.hidden=true});
