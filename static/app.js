document.addEventListener("click", e => {
  const t = e.target;
  if (t.dataset.copy) navigator.clipboard.writeText(t.dataset.copy).then(() => t.textContent = "Copied", () => t.textContent = "Select and copy the ID above");
  if (t.matches(".filters button")) document.querySelectorAll("#gallery figure").forEach(f => f.hidden = !!t.dataset.cat && f.dataset.cat !== t.dataset.cat);
  const d = document.querySelector("dialog");
  if (d && t.matches("#gallery figure img")) { d.querySelector("img").src = t.src; d.querySelector("img").alt = t.alt; d.showModal(); }
  if (t.closest("nav a")) document.querySelector("nav").classList.remove("open");
});
document.addEventListener("submit", e => {
  if (e.target.matches("[data-confirm]") && !window.confirm("Delete this permanently?")) return e.preventDefault();
  if (e.target.matches("[data-once]")) e.target.querySelector("button").disabled = true;
});
