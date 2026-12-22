const $ = (s) => document.querySelector(s),
  ic = (k) => icons[k],
  tick = ic("check"),
  arrow = ic("arrow-right");
const sections = [
  [
    "Summary",
    "user-round",
    "I’m a content designer who works on product copy, help articles and onboarding for digital products.",
    "Content designer focused on <mark>onboarding and in-product guidance</mark>. I write interface copy and help articles.",
    "Lead with the work that matches the role and name the formats you write in.",
  ],
  [
    "Experience",
    "briefcase-business",
    "Wrote guides to help people get started with the app. Worked with designers to update the text on screens where people create an account.",
    "Wrote <mark>getting-started guides</mark> for the app. Partnered with designers to refine <mark>account setup copy</mark>.",
    "The edit names two specific deliverables. It keeps the collaboration visible and makes the paragraph easier to scan.",
  ],
  [
    "Projects",
    "layers-2",
    "Looked at the help center articles and grouped them based on the different tasks people needed to do.",
    "Organized help center articles <mark>by task</mark>, from setting up a profile to changing account settings.",
    "The edit gives examples of the tasks. Keep the original if those examples don’t match your project.",
  ],
  [
    "Skills",
    "code-xml",
    "Writing, editing and planning content. Figma, Notion and FigJam.",
    "<mark>Content planning</mark>, writing and editing. Tools include Figma, Notion and FigJam.",
    "The edit leads with content planning and separates the skills from the tools used to apply them.",
  ],
];
const roles = ["Content Designer", "UX Writer"];
let role = roles[0],
  stage = 0,
  idx = 0,
  chosen = [null, null, null, null];
const count = () => chosen.filter((x) => x !== null).length;
const plain = (s) => s.replace(/<\/?mark>/g, "");
function paper() {
  return (
    '<article class="sheet"><div class="papername">Avery Park</div><div class="meta">Toronto, ON &nbsp; · &nbsp; avery@example.com</div>' +
    sections
      .map(
        ([title], i) =>
          "<section><b>" +
          title +
          "</b>" +
          (i === 1
            ? "<strong>Content Designer &nbsp; / &nbsp; Fieldnotes Studio</strong>"
            : i === 2
              ? "<strong>Help center audit</strong>"
              : "") +
          "<p>" +
          plain(sections[i][2 + (chosen[i] ?? 0)]) +
          "</p></section>",
      )
      .join("") +
    "</article>"
  );
}
function setup() {
  return (
    '<div class="setup"><div class="art" aria-hidden="true"><div class="backpaper"></div>' +
    paper() +
    '<div class="swatch">' +
    ic("pen-line") +
    '<div><del>help people get started</del><br><mark>getting-started guides</mark></div></div></div><section class="start"><small>01 &nbsp; / &nbsp; Set up</small><h1>Tailor your<br>résumé.</h1><p>Compare edits one section at a time. You decide which words make the final cut.</p><label>Résumé</label><div class="file">' +
    ic("file-text") +
    "<div>Avery_Park.pdf<span>Sample résumé · 1 page</span></div>" +
    tick +
    '</div><label for="job">Target role</label><select id="job">' +
    roles
      .map(
        (r) =>
          "<option " + (role === r ? "selected" : "") + ">" + r + "</option>",
      )
      .join("") +
    '</select><button class="solid" data-go="1">Review suggestions ' +
    arrow +
    "</button></section></div>"
  );
}
function aside() {
  return (
    '<aside><small>Workspace</small><div class="doc">' +
    ic("file-text") +
    ' Avery_Park.pdf</div><button class="job" data-go="0">' +
    ic("briefcase-business") +
    role +
    ic("pen-line") +
    '</button><div class="counter"><small>Sections</small><span id="count">' +
    count() +
    ' / 4</span></div><progress max="4" value="' +
    count() +
    '" aria-label="Sections reviewed"></progress><div class="links">' +
    sections
      .map(
        ([title, icon], i) =>
          '<button data-idx="' +
          i +
          '" ' +
          (idx === i ? 'aria-current="step"' : "") +
          ">" +
          ic(icon) +
          title +
          '<span class="state ' +
          (chosen[i] !== null ? "done" : "") +
          '">' +
          (chosen[i] !== null ? tick : "") +
          "</span></button>",
      )
      .join("") +
    "</div></aside>"
  );
}
function review() {
  const [title, icon, original, edit, note] = sections[idx];
  return (
    '<div class="workspace">' +
    aside() +
    '<section class="review"><small>Section 0' +
    (idx + 1) +
    " &nbsp; / &nbsp; 04</small><h1>" +
    title +
    '</h1><p>Choose the version you want to keep.</p><div class="cards" role="group" aria-label="Versions">' +
    [original, edit]
      .map(
        (text, i) =>
          '<button class="choice" aria-pressed="' +
          (chosen[idx] === i) +
          '" data-v="' +
          i +
          '"><span class="top">' +
          (i
            ? ic("feather") + "Suggested edit"
            : ic("file-text") + "Original") +
          '<span class="radio">' +
          (chosen[idx] === i ? tick : "") +
          '</span></span><span class="copy">' +
          text +
          "</span></button>",
      )
      .join("") +
    '</div><div class="note">' +
    ic("book-open") +
    "<div><b>Why this edit?</b><p>" +
    note +
    '</p></div></div><div class="foot"><button id="back">' +
    ic("arrow-left") +
    ' Back</button><button class="solid" id="next" ' +
    (chosen[idx] === null ? "disabled" : "") +
    ">" +
    (count() === 4 ? "Preview résumé" : "Next section") +
    arrow +
    "</button></div></section></div>"
  );
}
function preview() {
  return (
    '<div class="preview"><section><small>03 &nbsp; / &nbsp; Preview</small><h1>Your résumé.</h1><p>All four sections reviewed. Check your choices before saving a copy.</p><div class="summary">' +
    sections
      .map(
        ([t], i) =>
          '<button data-idx="' +
          i +
          '">' +
          tick +
          t +
          "<span>" +
          (chosen[i] ? "Edited" : "Original") +
          "</span>" +
          ic("chevron-right") +
          "</button>",
      )
      .join("") +
    '</div><button id="print" class="solid">' +
    ic("printer") +
    ' Print or save PDF</button></section><div class="page">' +
    paper() +
    "</div></div>"
  );
}
function render(focus = true) {
  $("nav").innerHTML = ["Set up", "Review", "Preview"]
    .map(
      (s, i) =>
        '<button data-go="' +
        i +
        '" ' +
        (stage === i ? 'aria-current="step"' : "") +
        (i === 2 && count() < 4 ? " disabled" : "") +
        "><span>" +
        (i < stage ? tick : i + 1) +
        "</span>" +
        s +
        "</button>",
    )
    .join("<i></i>");
  $("main").innerHTML = [setup, review, preview][stage]();
  $("h1").tabIndex = -1;
  if (focus) {
    $("h1").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  if ($("#job"))
    $("#job").onchange = (e) => {
      role = e.target.value;
      sections[0][3] =
        role === roles[0]
          ? "Content designer focused on <mark>onboarding and in-product guidance</mark>. I write interface copy and help articles."
          : "Content designer who writes <mark>interface copy and help articles</mark> for onboarding.";
      sections[3][3] =
        (role === roles[0]
          ? "<mark>Content planning</mark>, writing and editing."
          : "<mark>Writing and editing</mark>, content planning.") +
        " Tools include Figma, Notion and FigJam.";
      sections[3][4] =
        "The edit puts the skills most relevant to a " +
        role +
        " first and separates them from the tools you use.";
      chosen[0] = chosen[3] = null;
      render(false);
      $("#job").focus();
    };
}
$("#reset").innerHTML = ic("rotate-ccw") + " Start over";
$("dialog").onclose = (e) => {
  if (e.target.returnValue === "reset") location.reload();
};
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b || b.closest("dialog")) return;
  if (b.id === "print") return window.print();
  if (b.id === "reset") {
    $("dialog").returnValue = "";
    return $("dialog").showModal();
  }
  const d = b.dataset;
  if (d.go !== undefined) stage = +d.go;
  else if (d.idx !== undefined) {
    idx = +d.idx;
    stage = 1;
  } else if (d.v !== undefined) {
    chosen[idx] = +d.v;
    render(false);
    $('[data-v="' + d.v + '"]').focus({ preventScroll: true });
    $("#status").textContent = count() + " of 4 reviewed";
    return;
  } else if (b.id === "back") {
    if (idx) idx--;
    else stage = 0;
  } else if (b.id === "next") {
    if (count() === 4) stage = 2;
    else {
      do {
        idx = (idx + 1) % 4;
      } while (chosen[idx] !== null);
    }
  } else return;
  render();
});
render(false);
