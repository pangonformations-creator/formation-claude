(function(){
var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
if(reduce)return;
document.documentElement.classList.add("js-motion");
var h1=document.querySelector(".hero h1");
if(h1){
  var i=0,nodes=[].slice.call(h1.childNodes);
  nodes.forEach(function(n){
    if(n.nodeType===3){
      var f=document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(function(w){
        if(!w)return;
        if(/^\s+$/.test(w)){f.appendChild(document.createTextNode(" "));return}
        var s=document.createElement("span");s.className="mo-word";s.style.setProperty("--i",i++);s.textContent=w;f.appendChild(s);
      });
      h1.replaceChild(f,n);
    }
  });
  var tag=h1.querySelector("span:not(.mo-word)");
  if(tag){tag.classList.add("mo-tag");tag.style.setProperty("--i",i+3)}
  var b=document.createElement("i");b.className="mo-brush";b.setAttribute("aria-hidden","true");b.style.setProperty("--i",i);
  h1.insertBefore(b,tag||null);
}
var items=[].slice.call(document.querySelectorAll(".grid .module,.end-grid .module,.end-grid .evaluation,.download-all,.attendance"));
items.forEach(function(e,k){e.classList.add("mo-reveal");e.style.setProperty("--d",(k%2)*90+"ms")});
function show(e){e.classList.add("mo-in")}
if("IntersectionObserver" in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){show(x.target);io.unobserve(x.target)}})},{threshold:.15});
  items.forEach(function(e){io.observe(e)});
}else items.forEach(show);
})();
