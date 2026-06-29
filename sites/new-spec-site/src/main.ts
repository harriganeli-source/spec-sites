import { spec, type SpecSection } from "./spec";

function el(tag: string, className?: string, text?: string): HTMLElement {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderSection(section: SpecSection): HTMLElement {
  const wrapper = el("section", "spec-section");
  wrapper.id = section.id;

  const heading = el("h2") as HTMLHeadingElement;
  const anchor = el("a", undefined, section.title) as HTMLAnchorElement;
  anchor.href = `#${section.id}`;
  heading.appendChild(anchor);

  wrapper.appendChild(heading);
  wrapper.appendChild(el("p", undefined, section.body));
  return wrapper;
}

function render(root: HTMLElement): void {
  root.innerHTML = "";

  const header = el("header", "spec-header");
  header.appendChild(el("h1", undefined, spec.title));
  header.appendChild(el("p", "tagline", spec.tagline));
  header.appendChild(
    el("p", "meta", `Version ${spec.version} · Updated ${spec.updated}`),
  );
  root.appendChild(header);

  const nav = el("nav", "spec-nav");
  const navList = el("ul");
  for (const section of spec.sections) {
    const li = el("li");
    const link = el("a", undefined, section.title) as HTMLAnchorElement;
    link.href = `#${section.id}`;
    li.appendChild(link);
    navList.appendChild(li);
  }
  nav.appendChild(navList);
  root.appendChild(nav);

  for (const section of spec.sections) {
    root.appendChild(renderSection(section));
  }
}

const app = document.getElementById("app");
if (app) {
  render(app);
} else {
  throw new Error('Missing #app mount point in index.html');
}
