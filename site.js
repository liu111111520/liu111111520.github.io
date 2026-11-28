"use strict";

const main = document.querySelector("#main");
const navigation = document.querySelector("#navigation");
const languageButton = document.querySelector("#language");
let language = "en";

function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value) node.textContent = value;
  return node;
}

function link(label, url) {
  const anchor = element("a", "", label);
  anchor.href = url;
  return anchor;
}

function section(id, copy, ...children) {
  const node = element("section", "section");
  node.id = id;
  node.append(element("h2", "section-title", copy.sections[id].title), ...children);
  return node;
}

function intro(copy) {
  const node = element("section", "intro");
  node.id = "about";
  const identity = element("div", "identity");
  identity.append(
    element("h1", "", copy.name),
    element("p", "affiliation", copy.affiliation),
    element("p", "role", copy.role)
  );
  const about = element("div", "about");
  about.append(
    element("h2", "", copy.sections.about.title),
    ...copy.about.map((paragraph) => element("p", "", paragraph))
  );
  node.append(identity, about);
  return node;
}

function educationEntry(entry) {
  const item = element("div", "education-entry");
  const heading = element("div", "entry-heading");
  heading.append(
    element("h3", "", entry.institution),
    element("span", "status", entry.status)
  );
  item.append(
    heading,
    element("p", "details", entry.school),
    element("p", "details", entry.program),
    element("p", "details", entry.dates)
  );
  if (entry.note) item.append(element("p", "note", entry.note));
  return item;
}

function outputEntry(entry) {
  const item = element("article", "entry");
  item.append(
    element("span", "status", entry.status),
    element("h3", "", entry.title)
  );
  if (entry.originalTitle) {
    const original = element("p", "details", entry.originalTitle);
    original.lang = "zh-CN";
    item.append(original, element("p", "note", entry.titleNote));
  }
  const reference = link(entry.link, entry.url);
  reference.className = "reference";
  item.append(element("p", "details", entry.details), reference);
  return item;
}

function list(className, items) {
  const node = element("ul", className);
  node.append(...items.map((item) => element("li", "", item)));
  return node;
}

function projectEntry(project) {
  const item = element("article", "entry");
  const heading = element("div", "entry-heading");
  heading.append(
    element("h3", "", project.title),
    element("span", "status", project.status)
  );
  item.append(
    heading,
    element("p", "details", project.type),
    list("topics", project.topics)
  );
  return item;
}

function honorsList(honors) {
  const node = element("ul", "honors");
  for (const [prize, contest] of honors) {
    const item = element("li");
    item.append(element("strong", "", prize), element("p", "details", contest));
    node.append(item);
  }
  return node;
}

function render() {
  const copy = profile[language];
  const nextLanguage = language === "en" ? "zh-CN" : "en";
  document.documentElement.lang = language;
  document.title = copy.title;
  document.querySelector("#wordmark").textContent = copy.name;
  document.querySelector("#skip-link").textContent = copy.skip;
  navigation.setAttribute("aria-label", copy.navigation);
  navigation.replaceChildren(...Object.entries(copy.sections).map(
    ([id, { nav }]) => link(nav, `#${id}`)
  ));
  languageButton.lang = nextLanguage;
  languageButton.textContent = profile[nextLanguage].language;
  languageButton.hidden = false;

  const grid = element("div", "sections");
  grid.append(
    section("education", copy, ...copy.education.map(educationEntry)),
    section("interests", copy, list("interests", copy.interests)),
    section("publications", copy, ...copy.publications.map(outputEntry)),
    section("patents", copy, ...copy.patents.map(outputEntry)),
    section("projects", copy, ...copy.projects.map(projectEntry)),
    section("honors", copy, element("p", "honors-summary", copy.honorsSummary), honorsList(copy.honors))
  );
  main.replaceChildren(intro(copy), grid);
}

languageButton.addEventListener("click", () => {
  language = language === "en" ? "zh-CN" : "en";
  render();
});

render();
if (location.hash) {
  document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
