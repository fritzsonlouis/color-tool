"use strict";

const byId = id => document.getElementById(id);

function paint(id, background, ink) {
  const card = byId(id);
  const sample = card.querySelector(".sample");
  sample.style.backgroundColor = background;
  sample.style.color = ink;
  card.querySelector("strong").textContent = background;
  const {ratio, passes} = contrast(background, ink);
  const label = passes ? "Pass" : "Below minimum";
  // Avoid displaying a failing value as 4.50 after rounding.
  const display = !passes && ratio.toFixed(2) === "4.50" ? "<4.50" : ratio.toFixed(2);
  card.querySelector("p").textContent = display + ":1 · " + label;
}

function render() {
  const hex = normalize(byId("hex").value);
  const amount = Number(byId("amount").value);
  byId("percent").textContent = amount + "%";
  byId("hex").setAttribute("aria-invalid", String(!hex));
  byId("results").hidden = !hex;
  const message = hex ? "" : "Use 3 or 6 digits from 0–9 and A–F, such as #336699.";
  if (byId("error").textContent !== message) byId("error").textContent = message;
  if (!hex) return;
  const direction = Number(document.querySelector('input[name="mode"]:checked').value);
  const ink = byId("ink").value;
  paint("before", hex, ink);
  paint("after", adjust(hex, amount * direction), ink);
}

document.querySelector("section").addEventListener("input", render);
byId("reset").addEventListener("click", () => {
  byId("hex").value = byId("hex").defaultValue;
  byId("amount").value = byId("amount").defaultValue;
  byId("ink").selectedIndex = 0;
  document.querySelector('input[value="1"]').checked = true;
  render();
});
render();
