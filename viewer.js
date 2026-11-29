"use strict";
const moduleId = new URLSearchParams(location.search).get("module");
const support = window.TRAINING_MODULES.find(item => String(item.number) === moduleId);
if (!support) {
  document.querySelector("#viewer-message").textContent = "Ce module est introuvable.";
} else {
  const title = document.querySelector("#title");
  const slide = document.querySelector("#slide");
  const previous = document.querySelector("#previous");
  const next = document.querySelector("#next");
  const position = document.querySelector("#position");
  const download = document.querySelector("#download");
  const message = document.querySelector("#viewer-message");
  let page = Number(location.hash.slice(1));
  if (!Number.isInteger(page) || page < 1 || page > support.count) page = 1;
  document.documentElement.style.setProperty("--paper", {1:"#e3eff9",2:"#f9efce",3:"#e5f0e3",4:"#eee5f7"}[support.number] || "#fff");
  title.textContent = "Module " + support.number + " · " + support.title;
  document.title = title.textContent + " · Mg+";
  download.href = "supports/module-" + support.number + ".pptx";
  download.hidden = false;
  document.querySelector("#viewer").hidden = false;
  function show() {
    message.textContent = "";
    slide.alt = "Diapositive " + page + " sur " + support.count + " · " + support.title;
    slide.src = "supports/module-" + support.number + "/" + page + ".webp";
    position.value = page + " / " + support.count;
    previous.disabled = page === 1;
    next.disabled = page === support.count;
    history.replaceState(null, "", "#" + page);
    if (page < support.count) {
      const preload = new Image();
      preload.src = "supports/module-" + support.number + "/" + (page + 1) + ".webp";
    }
  }
  function move(step) {
    const destination = page + step;
    if (destination >= 1 && destination <= support.count) { page = destination; show(); }
  }
  previous.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  slide.addEventListener("error", () => { message.textContent = "Cette diapositive ne s’affiche pas. Le PowerPoint reste disponible au téléchargement."; });
  document.addEventListener("keydown", event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
    if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
  });
  show();
}
