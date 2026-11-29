(function(){
var S=[
{tab:"Relancer des devis",p:"Relance les devis impayés de ce mois",s:["Ouvre le tableau des devis","Repère les devis sans réponse","Rédige une relance par client"],r:["12 relances prêtes à envoyer","Chaque message reprend le nom du client et le montant."]},
{tab:"Renommer des photos",p:"Renomme les 300 photos selon leur date",s:["Lit le contenu du dossier Photos","Relève la date de chaque image","Renomme les fichiers un par un"],r:["300 photos renommées","Un nom par date, rangées dans le dossier."]},
{tab:"Compte rendu",p:"Fais le compte rendu de la réunion",s:["Lit la transcription","Extrait décisions et actions","Met en forme le compte rendu"],r:["Compte rendu prêt","5 actions, chacune avec son responsable."]}
];
var root=document.getElementById("demo"); if(!root) return;
var tabs=root.querySelector(".demo-tabs"),typed=root.querySelector(".demo-typed"),steps=root.querySelector(".demo-steps"),res=root.querySelector(".demo-result");
var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var path=root.querySelectorAll(".st-path li"),mb=root.querySelector(".st-meter b"),mt=root.querySelector(".st-meter em"),win=root.querySelector(".demo-window"),burst=root.querySelector(".st-burst");
var cols=["#ac3700","#f2b27f","#e5f0e3","#e3eff9","#eee5f7","#f9efce"];
for(var q=0;q<22;q++){var sp=document.createElement("span"),an=Math.random()*Math.PI*2,di=60+Math.random()*130;sp.style.setProperty("--c",cols[q%6]);sp.style.setProperty("--x",Math.round(Math.cos(an)*di*1.3)+"px");sp.style.setProperty("--y",Math.round(Math.sin(an)*di-40)+"px");sp.style.setProperty("--r",Math.round(Math.random()*540-270)+"deg");burst.appendChild(sp)}
function lit(k){[].forEach.call(path,function(p,n){p.classList.toggle("on",n<=k&&k>=0)});var v=k<0?0:(k+1)*25;mb.style.width=v+"%";mt.textContent=v+" %"}
var cur=0,run=0,timers=[],auto=true;
function later(f,ms){timers.push(setTimeout(f,ms))}
function clear(){timers.forEach(clearTimeout);timers=[]}
S.forEach(function(x,i){var b=document.createElement("button");b.type="button";b.setAttribute("role","tab");b.textContent=x.tab;b.onclick=function(){auto=false;play(i)};tabs.appendChild(b)});
function mark(){[].forEach.call(tabs.children,function(b,i){b.setAttribute("aria-selected",i===cur)})}
function play(i){
  clear();cur=i;mark();var d=S[i];typed.textContent="";steps.innerHTML="";res.classList.remove("on");lit(-1);win.classList.remove("boom");
  res.querySelector("strong").textContent=d.r[0];res.querySelector("small").textContent=d.r[1];
  var li=d.s.map(function(t){var e=document.createElement("li");e.textContent=t;steps.appendChild(e);return e});
  if(reduce){typed.textContent=d.p;li.forEach(function(e){e.className="on done"});res.classList.add("on");lit(3);return}
  var t=0;
  for(var k=1;k<=d.p.length;k++)(function(k){later(function(){typed.textContent=d.p.slice(0,k)},t+k*38)})(k);
  t+=d.p.length*38+500;later(function(){lit(0)},t-400);
  li.forEach(function(e,n){later(function(){e.classList.add("on");lit(n>=1?2:1)},t+n*900);later(function(){e.classList.add("done")},t+n*900+700)});
  t+=li.length*900+300;
  later(function(){res.classList.add("on");lit(3);win.classList.remove("boom");void win.offsetWidth;win.classList.add("boom")},t);
  if(auto)later(function(){play((cur+1)%S.length)},t+3200);
}
var started=false;
function go(){if(started)return;started=true;play(0)}
if("IntersectionObserver" in window){new IntersectionObserver(function(e,o){if(e[0].isIntersecting){go();o.disconnect()}},{threshold:.35}).observe(root)}else go();
})();
