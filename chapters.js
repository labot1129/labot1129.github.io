(() => {
  const steps = document.querySelector("#steps");
  let links = [...steps.children],
    active = -1;
  const picker = document.createElement("select");
  function update() {
    let current = 0;
    links.forEach((a, i) => {
      if (
        document.querySelector(a.hash).getBoundingClientRect().top <
        Math.min(innerHeight * 0.4, 220)
      )
        current = i;
    });
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2)
      current = links.length - 1;
    if (current === active) return;
    active = current;
    picker.selectedIndex = current;
    links.forEach((a, i) =>
      i === active
        ? a.setAttribute("aria-current", "location")
        : a.removeAttribute("aria-current"),
    );
    let a = links[active];
    steps.scrollLeft +=
      a.getBoundingClientRect().left -
      steps.getBoundingClientRect().left -
      (steps.clientWidth - a.offsetWidth) / 2;
  }
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
  window.addEventListener("load", () => {
    active = -1;
    update();
  });

  // A native picker keeps the whole chapter list reachable on narrow screens.
  picker.setAttribute("aria-label", "Jump to a case study section");
  links.forEach((link, i) =>
    picker.add(
      new Option(
        i + 1 + " / " + links.length + "   " + link.textContent,
        link.hash,
      ),
    ),
  );
  picker.selectedIndex = active;
  steps.after(picker);
  picker.addEventListener("change", () => {
    const target = document.querySelector(picker.value);
    if (location.hash === picker.value) target.scrollIntoView();
    else location.hash = picker.value;
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  });
})();
