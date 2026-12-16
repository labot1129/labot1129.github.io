const form = document.querySelector("#example");
const preview = document.querySelector("#preview");
const result = document.querySelector("#final-copy");
const groups = [...form.querySelectorAll("fieldset")];

function updateReview() {
  const missing = groups.filter((group) => !group.querySelector(":checked"));
  const count = groups.length - missing.length;
  const names = missing.map((group) => group.querySelector("input").name);
  form.querySelector("progress").value = count;
  form.querySelector("#remaining").textContent =
    count +
    " of 2 complete · " +
    (names.length ? "Choose " + names.join(" and ") : "Ready to preview");
  preview.disabled = missing.length > 0;
}
form.addEventListener("change", updateReview);
form.addEventListener("reset", () => requestAnimationFrame(updateReview));
window.addEventListener("pageshow", updateReview);
preview.onclick = () => {
  result.querySelectorAll("p").forEach((line, i) => {
    line.textContent = groups[i].querySelector(
      "input:checked ~ strong",
    ).textContent;
  });
  result.showModal();
};
