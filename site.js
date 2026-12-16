const menu = document.querySelector(".menu");
const header = menu.closest("header");
function showMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.textContent = open ? "Close" : "Menu";
}
function closeMenu() {
  showMenu(false);
}
menu.onclick = () => showMenu(menu.getAttribute("aria-expanded") !== "true");
window.matchMedia("(max-width:760px)").addEventListener("change", closeMenu);
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) closeMenu();
});
header.addEventListener("focusout", (event) => {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menu.focus();
  }
});
const tabs = [...document.querySelectorAll("[role=tab]")];
function selectStep(selected) {
  for (const tab of tabs) {
    const active = tab === selected;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
  }
}
tabs.forEach((tab, i) => {
  tab.onclick = () => selectStep(tab);
  tab.onkeydown = (e) => {
    const count = tabs.length;
    const target = {
      ArrowLeft: (i + count - 1) % count,
      ArrowRight: (i + 1) % count,
      Home: 0,
      End: count - 1,
    }[e.key];
    if (target === undefined) return;
    e.preventDefault();
    selectStep(tabs[target]);
    tabs[target].focus();
  };
});
if (document.body.classList.contains("index")) {
  const sections = [...document.querySelectorAll(".hero,#work,#about,footer")];
  const items = document.querySelectorAll("#primary a");
  function indicate() {
    let index = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top < innerHeight * 0.35) index = i;
    });
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 1)
      index = 3;
    items.forEach((item, i) =>
      i === index
        ? item.setAttribute("aria-current", "location")
        : item.removeAttribute("aria-current"),
    );
  }
  indicate();
  window.addEventListener("scroll", indicate, { passive: true });
}
if ("IntersectionObserver" in window) {
  const enter = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          entry.target.classList.add("entered");
          enter.unobserve(entry.target);
        }
    },
    { threshold: 0.06 },
  );
  document
    .querySelectorAll(".art,.caption,#about h2,.gallery")
    .forEach((el) => enter.observe(el));
}
