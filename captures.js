// Touche une capture d'écran : elle s'ouvre en grand. Sans JavaScript, le lien ouvre simplement l'image.
const fr = document.documentElement.lang === "fr";
const vue = document.createElement("dialog");
vue.className = "vue";
vue.innerHTML = `<img alt=""><button type="button">${fr ? "Fermer" : "Close"}</button>`;
document.body.append(vue);
const grande = vue.querySelector("img");
vue.addEventListener("click", () => vue.close());
document.querySelectorAll(".shots a").forEach(lien => lien.addEventListener("click", e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  grande.src = lien.href;
  grande.alt = lien.firstElementChild.alt;
  vue.showModal();
}));
