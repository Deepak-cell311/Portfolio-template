"use strict";
const form = document.querySelector("#filters");
const search = document.querySelector("#search");
const category = document.querySelector("#category");
const cards = [...document.querySelectorAll("[data-project]")];
const count = document.querySelector("#result-count");
const empty = document.querySelector("#empty");

function filterProjects() {
  const terms = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  let visible = 0;
  for (const card of cards) {
    const categoryMatches = category.value === "all" || card.dataset.category.split(" ").includes(category.value);
    const text = card.textContent.toLowerCase();
    const matches = categoryMatches && terms.every(term => text.includes(term));
    card.hidden = !matches;
    if (matches) visible++;
  }
  count.textContent = `Showing ${visible} of ${cards.length} projects`;
  empty.hidden = visible !== 0;
}
form.hidden = false;
form.addEventListener("submit", event => event.preventDefault());
search.addEventListener("input", filterProjects);
category.addEventListener("change", filterProjects);
form.addEventListener("reset", event => {
  event.preventDefault();
  search.value = "";
  category.value = "all";
  filterProjects();
});
filterProjects();
