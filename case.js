const screens = [
  [
    "Entry",
    "One project, two starting points",
    "A homeowner starts with a room to describe. A designer needs to see which projects need attention first.",
    "I connected role selection to two routes through Clerk. Homeowners enter guided intake and designers open their project queue. A vendor portal is outside this prototype.",
    [7, "Choose a role"],
    [6, "Client sign-in"],
  ],
  [
    "Intake",
    "How do you ask for a feeling?",
    "A quick selection like “warm minimal” captures a feeling without asking the homeowner to know trade vocabulary. Keeping an existing island takes more explanation.",
    "I paired presets with free text so the service could reuse structured preferences alongside room size, goals and budget without losing individual constraints.",
    [11, "Guided questions"],
    [1, "Matching preferences"],
  ],
  [
    "Directions",
    "A match is a starting point",
    "A match score can rank rooms, but it can’t tell us which detail caught someone’s eye.",
    "I showed six ranked directions and waited for the homeowner to choose one before requesting a material package. That leaves room to compare the lighting in one kitchen with the cabinetry in another.",
    [9, "Compare directions"],
    [10, "Explore a room"],
  ],
  [
    "Materials",
    "A first draft the client can change",
    "Choosing a room gives the system a starting point. In the bathroom prototype, the service matches products from a sample catalog to the client’s preferences and budget, estimates quantities from room size and flags items for review. The client can keep the overall direction and change a single finish.",
    "<em>These kitchen screens use fixed data, separate from the bathroom service.</em>",
    [12, "Review individual finishes"],
    [13, "Track open decisions"],
  ],
  [
    "Budget",
    "What does that choice cost?",
    "Both finishes fit a $50,000 bathroom budget. I paired the estimate with the amount left so a homeowner can see what a fixture change frees up for the rest of the room.",
    "<em>I rebuilt this comparison for the case study. The $1,400 difference is illustrative, covers materials only and excludes labor. The brass summary stays fixed.</em>",
    [5, "Budget review · rebuilt for clarity"],
    [2, "Fixed brass summary · text clarified"],
  ],
  [
    "Handoff",
    "Which choices are actually approved?",
    "The homeowner confirmed six of nine bathroom items. The floor tile, faucet and shower system, and mirror and hardware still need a decision. I kept those questions beside the estimate so a designer could see what to discuss before quoting.",
    "<em>The confirmation screen illustrates the intended handoff. Saving a local snapshot does not deliver the brief to a designer.</em>",
    [2, "Review · text clarified"],
    [4, "Handoff confirmation"],
  ],
  [
    "Designer",
    "Start with the open questions",
    "A designer can scan the queue by status, then open a project to review selections, quantities and costs together. I separated those views so the designer could identify which items to check before the consultation.",
    "<em>This kitchen review uses a separate demo record. It does not load the homeowner’s bathroom estimate.</em>",
    [15, "Designer project list"],
    [16, "Kitchen selection review"],
  ],
  ["Reflection", "What I built"],
];
const files = {
  7: "hd000.webp",
  9: "hd003.webp",
  12: "hd005.webp",
  13: "hd009.webp",
  15: "hd011.webp",
  16: "hd007.webp",
};
// Source dimensions and visible device bounds in original pixels.
const bounds = {
  1: [354, 729, 18, 18, 320, 692],
  2: [357, 715, 18, 7, 323, 698],
  4: [344, 725, 10, 9, 323, 699],
  6: [355, 724, 15, 17, 320, 692],
  7: [853, 1844, 0, 0, 853, 1844],
  9: [900, 1747, 45, 0, 810, 1747],
  10: [338, 698, 7, 0, 324, 698],
  11: [342, 713, 6, 14, 320, 692],
  12: [853, 1844, 0, 0, 853, 1844],
  13: [840, 1871, 0, 22, 840, 1827],
  15: [854, 1844, 0, 0, 854, 1844],
  16: [853, 1845, 0, 0, 853, 1845],
};
const chapters = document.querySelector("#chapters"),
  steps = document.querySelector("#steps"),
  viewer = document.querySelector("#viewer"),
  detail = document.querySelector("#detail");
const descriptions = {
  1: "A loading screen shows preference matching in progress.",
  2: "Warm Minimal bathroom. Six of nine items confirmed. Estimated cost $31,400 to $38,200 against a $50,000 target.",
  4: "Illustrative confirmation screen for designer review.",
  6: "Client sign-in with email and password fields.",
  7: "Choose the client or designer sign-in route.",
  9: "A grid of room directions with one selected for exploration.",
  10: "Kitchen view with fixtures and finishes labeled in place.",
  11: "Guided conversation about a warm minimal kitchen with budget options.",
  12: "Calacatta Quartz marked “In your plan” above individual kitchen finishes.",
  13: "Decision tracker showing material selections still under review.",
  15: "Designer project list with status filters, budgets and progress.",
  16: "Kitchen review with furnishings, quantities and an itemized total.",
};
function screenImage(n) {
  const img = new Image();
  [img.width, img.height] = bounds[n];
  img.alt = descriptions[n];
  img.loading = "lazy";
  img.src = files[n] || String(n).padStart(2, "0") + ".png";
  return img;
}
function phone(n) {
  const node = document.createElement("div");
  node.className = "phone";
  if (n === 5)
    node.append(document.querySelector("#cost").content.cloneNode(true));
  else {
    const img = screenImage(n);
    const [w, h, x, y, cw, ch] = bounds[n];
    // Center the visible device at its native ratio within a shared frame.
    const scale = Math.min(1 / cw, 2.157 / ch);
    img.style.width = 100 * w * scale + "%";
    img.style.left = 100 * (0.5 - (x + cw / 2) * scale) + "%";
    img.style.top = 100 * (0.5 - ((y + ch / 2) * scale) / 2.157) + "%";
    node.append(img);
  }
  if (n === 2)
    node.insertAdjacentHTML(
      "beforeend",
      '<div class="pending"><strong>3 decisions still open</strong><div>Floor tile selection</div><div>Faucet &amp; shower system</div><div>Mirror &amp; hardware</div></div>',
    );
  return node;
}
function shot(n, label) {
  const btn = document.createElement("button");
  btn.className = "shot";
  btn.insertAdjacentHTML("afterbegin", '<b class="sr-only">Enlarge </b>');
  btn.setAttribute("aria-haspopup", "dialog");
  const frame = phone(n);
  frame.setAttribute("aria-hidden", "true");
  const caption = document.createElement("span");
  caption.textContent = label;
  btn.append(frame, caption);
  btn.onclick = () => {
    btn.focus({ preventScroll: true });
    const full = n === 5 ? phone(n) : screenImage(n);
    if (n !== 5) {
      full.loading = "eager";
      full.style.setProperty("--native", full.width + "px");
    }
    detail.replaceChildren(full);
    detail.className = "";
    viewer.querySelector("span").textContent = label;
    zoomBtn.textContent = "Zoom in";
    viewer.showModal();
    detail.scrollTo(0, 0);
  };
  return btn;
}
document
  .querySelector(".roles .pair")
  .append(shot(12, "Homeowner"), shot(16, "Designer"));
screens.forEach(([name, title, a, b, ...pics], i) => {
  let id = name.toLowerCase();
  steps.insertAdjacentHTML(
    "beforeend",
    '<a href="#' + id + '">' + name + "</a>",
  );
  if (!a) {
    return;
  }
  let section = document.createElement("section");
  section.id = id;
  section.className = "chapter";
  section.innerHTML =
    '<div class="copy"><small>' +
    String(i + 1).padStart(2, "0") +
    " / " +
    name +
    "</small><h2>" +
    title +
    "</h2><p>" +
    a +
    "</p><p>" +
    b +
    '</p></div><div class="gallery"></div>';
  const copy = section.querySelector(".copy");
  const gallery = section.querySelector(".gallery");
  for (const [n, label] of pics) gallery.append(shot(n, label));
  if (id === "handoff") {
    // Keep the caveat beside the confirmation even when the pair stacks.
    const note = copy.querySelector("em").parentElement;
    const stacked = matchMedia("(max-width: 570px)");
    const placeNote = () => {
      if (stacked.matches) gallery.lastElementChild.before(note);
      else copy.append(note);
    };
    placeNote();
    stacked.addEventListener("change", placeNote);
  }
  if (id === "materials") {
    section.append(document.querySelector("#study").content.cloneNode(true));
    const grid = section.querySelector(".details-grid");
    // Offsets in source pixels. The dialog always opens the full asset.
    for (const [n, label, y, caption] of [
      [
        9,
        "Explore 1 selected",
        1220,
        "The count on the action tells the homeowner exactly how many directions they’re taking forward.",
      ],
      [
        12,
        "In your plan",
        593,
        "The checkmark and label tie the chosen finish to its photo and name, so the homeowner can verify the countertop at a glance.",
      ],
      [
        13,
        "Needs review",
        203,
        "The tracker pairs a percentage with a review label. A finish can appear in the plan while confirmation is still pending.",
      ],
    ]) {
      const figure = document.createElement("figure");
      const btn = shot(n, label);
      const crop = document.createElement("div");
      crop.className = "crop";
      const img = screenImage(n);
      img.style.transform = "translateY(" + (-100 * y) / img.height + "%)";
      crop.append(img);
      btn.querySelector(".phone").replaceWith(crop);
      const note = document.createElement("figcaption");
      note.textContent = caption;
      figure.append(btn, note);
      grid.append(figure);
    }
  }
  if (id === "directions") {
    copy.insertAdjacentHTML(
      "beforeend",
      `
  <details class="technical">
    <summary>How I connected the selection to the API</summary>
    <p>The same card could come from two services. The project backend returned a direction ID. The fallback pipeline only returned a key.</p>
    <p>I kept the ID on the card when available. If the project request failed or the ID was missing, I sent the brief and key directly to the pipeline. That could produce a package without confirming the project was saved.</p>
    <a class="source" href="https://github.com/labot1129/AlignSpace_SPARC2026/commit/ca46bad946082aec495c1b7cc0a85bfba848454a">See the two request paths</a>
  </details>`,
    );
  }
  if (id === "budget")
    copy.insertAdjacentHTML(
      "beforeend",
      '<div class="try"><div role="group" aria-label="Fixture finish"><button aria-pressed="true">Brass</button><button aria-pressed="false">Brushed nickel</button></div><output aria-live="polite"></output><small><a href="05.png" target="_blank">View the source screen <i class="arrow" aria-hidden="true"></i></a></small></div>',
    );
  chapters.append(section);
});
const zoomBtn = document.querySelector("#zoom");
zoomBtn.onclick = () => {
  zoomBtn.textContent = detail.classList.toggle("big")
    ? "Fit screen"
    : "Zoom in";
  detail.scrollTop = 0;
  detail.scrollLeft = 0;
};
document.querySelector("#close").onclick = () => viewer.close();
viewer.onclick = (e) => {
  if (e.target === viewer || e.target === detail) viewer.close();
};
const toggles = document.querySelectorAll(".try button");
// Illustrative bathroom figures from 05.png. Only the fixtures vary.
const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
function applyFinish(nickel) {
  const fixtures = nickel ? 5600 : 7000;
  const materials = 19200,
    lighting = 5200;
  const base = materials + fixtures + lighting;
  const high = base + 6800;
  const format = (n) => dollars.format(n);
  const range = format(base) + " – " + format(high);
  document.querySelector(".try output").innerHTML = `
    <strong>${range}</strong>
    <span>Materials <b>${format(materials)}</b></span>
    <span>Fixtures <b>${format(fixtures)}</b></span>
    <span>Lighting <b>${format(lighting)}</b></span>
    <span>Left at high estimate <b>${format(50000 - high)}</b></span>
    <span>Material cost vs. brass <b>${nickel ? "−$1,400" : "$0"}</b></span>`;
  document.querySelectorAll(".cost").forEach((card) => {
    card.querySelector(".allocation b").textContent = format(base);
    card.querySelector(".allocation div:nth-of-type(3) b").textContent =
      format(fixtures);
    card.querySelector(".estimate em").textContent = range;
    const first = (materials * 100) / base;
    const second = ((materials + fixtures) * 100) / base;
    card.querySelector(".meter").style.background =
      `linear-gradient(to right,#aa7645 ${first}%,#dbc08d ${first}% ${second}%,#898b71 ${second}%)`;
    card.querySelector(".tip").innerHTML = nickel
      ? "<b>Brushed nickel selected</b><br>Estimated savings of $1,400 compared with brass."
      : "<b>Compare finishes</b><br>Switching from brass to brushed nickel could save about $1,400.";
  });
}
function chooseFinish(i) {
  toggles.forEach((button, j) =>
    button.setAttribute("aria-pressed", String(i === j)),
  );
  applyFinish(i);
}
toggles.forEach((button, i) => (button.onclick = () => chooseFinish(i)));
chooseFinish(0);
document
  .querySelector("#budget .shot")
  .addEventListener("click", () =>
    applyFinish(Number(toggles[1].ariaPressed === "true")),
  );
