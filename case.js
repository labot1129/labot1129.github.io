const screens = [
  [
    "Entry",
    "One project, two starting points",
    "A homeowner arrives with a rough idea. A designer arrives with a queue of projects. I used the first choice at sign-in to separate those tasks.",
    "I connected Clerk sign-in to two routes. Clients start with questions about a room. Designers go straight to their project list.",
    [7, "Choose a role"],
    [6, "Client sign-in"],
  ],
  [
    "Intake",
    "How do you ask for a feeling?",
    "“Warm minimal” is a useful answer to a question about mood. It tells us very little about how much room there is for a new island.",
    "I paired quick choices with typed answers so a client can name a mood in a tap and explain a tricky layout in their own words. Together with the room, goal, size and budget, those answers form the brief for the recommendation service.",
    [11, "Guided questions"],
    [1, "Matching preferences"],
  ],
  [
    "Directions",
    "A match is a starting point",
    "A high match score can’t tell a client whether the light or the oak cabinets matter more. Opening the first result automatically would make that choice for them.",
    "I presented the six AI-ranked directions as cards so the client can compare them side by side. The service waits for the client’s pick before assembling a material package.",
    [9, "Compare directions"],
    [10, "Explore a room"],
  ],
  [
    "Materials",
    "From a room to a single finish",
    "A client might like the stone but want different cabinetry. I connected the room view to a list of individual selections so they could make that distinction.",
    "The kitchen example uses a prepared catalog. A swap changes the shared project record, keeping the item shown on the detail screen in sync with the package.",
    [12, "Review individual finishes"],
    [13, "Track open decisions"],
  ],
  [
    "Budget",
    "What does that choice cost?",
    "Both finishes fit the $50,000 bathroom budget. A price tag alone leaves the client to work out what they can still spend on the rest of the room.",
    "I linked each swap to the estimate so the total and remaining budget change together. Try the $1,400 swap below. These illustrative prices exclude labor. The static summary stays on brass for comparison.",
    [5, "Budget review · rebuilt for clarity"],
    [2, "Brass summary · text clarified"],
  ],
  [
    "Handoff",
    "Ready to share, still open to change",
    "In this bathroom example, the client confirmed six of nine items. If the brief showed only the selected finishes, a designer could mistake the other three for approvals.",
    "I kept open decisions alongside the chosen direction and estimate so the designer can see what to ask about next. The confirmation screen illustrates the intended handoff. A local save does not send the brief to a designer.",
    [2, "Review · text clarified"],
    [4, "Handoff confirmation"],
  ],
  [
    "Designer",
    "Pick up where the client left off",
    "The designer needs to know which project needs attention, then what the homeowner chose. I separated those questions into a project list and a detailed review.",
    "The dashboard groups projects by status. Opening the kitchen example brings the budget and itemized selections into view. This is a separate demo record, so its figures differ from the bathroom example.",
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
const bounds = {
  1: [354, 729, 27, 27, 302, 674],
  2: [357, 715, 27, 16, 305, 680],
  4: [344, 725, 19, 18, 305, 680],
  6: [355, 724, 24, 26, 302, 674],
  9: [900, 1747, 52, 30, 794, 1687],
  10: [338, 698, 10, 10, 317, 678],
  11: [342, 713, 15, 23, 302, 674],
  13: [840, 1871, 20, 22, 800, 1827],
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
  12: "A selected countertop and alternatives in the kitchen material package.",
  13: "Decision tracker showing material selections still under review.",
  15: "Designer project list with status filters, budgets and progress.",
  16: "Kitchen review with furnishings, quantities and an itemized total.",
};
function phone(n) {
  let node = document.createElement("div");
  node.className = "phone";
  if (n === 5)
    node.append(document.querySelector("#cost").content.cloneNode(true));
  else {
    let img = new Image();
    img.alt = descriptions[n];
    img.src = files[n] || String(n).padStart(2, "0") + ".png";
    let [w, h, x, y, cw, ch] = bounds[n] || [100, 100, 0, 0, 100, 100];
    img.style.cssText =
      "width:" +
      (100 * w) / cw +
      "%;height:" +
      (100 * h) / ch +
      "%;left:" +
      (-100 * x) / cw +
      "%;top:" +
      (-100 * y) / ch +
      "%";
    node.append(img);
  }
  if (n === 2)
    node.insertAdjacentHTML(
      "beforeend",
      '<div class="pending"><strong>3 decisions still open</strong><div>Floor tile selection</div><div>Faucet &amp; shower system</div><div>Mirror &amp; hardware</div></div>',
    );
  return node;
}
screens.forEach(([name, title, a, b, ...pics], i) => {
  let id = name.toLowerCase();
  steps.insertAdjacentHTML(
    "beforeend",
    '<a href="#' + id + '">' + name + "</a>",
  );
  if (!a) {
    document.querySelector(".split").id = id;
    return;
  }
  let section = document.createElement("section");
  section.id = id;
  section.className = "chapter";
  section.innerHTML =
    '<div class="copy"><small>' +
    name +
    "</small><h2>" +
    title +
    "</h2><p>" +
    a +
    "</p><p>" +
    b +
    '</p></div><div class="gallery"></div>';
  for (let [n, label] of pics) {
    let btn = document.createElement("button");
    btn.className = "shot";
    btn.append(phone(n));
    btn.firstChild.setAttribute("aria-hidden", "true");
    btn.insertAdjacentHTML("beforeend", "<span>" + label + "</span>");
    btn.insertAdjacentHTML("afterbegin", '<b class="sr-only">Enlarge </b>');
    btn.onclick = () => {
      btn.focus({ preventScroll: true });
      detail.replaceChildren(phone(n));
      detail.className = "";
      viewer.querySelector("span").textContent = label;
      zoomBtn.textContent = "Zoom in";
      viewer.showModal();
      detail.scrollTop = 0;
      detail.scrollLeft = 0;
    };
    section.lastChild.append(btn);
  }
  if (id === "directions") {
    section.firstChild.insertAdjacentHTML(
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
    section.firstChild.insertAdjacentHTML(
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
    <span>Left at high estimate <b>${format(50000 - high)}</b></span>`;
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
