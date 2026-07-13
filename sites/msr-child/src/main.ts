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
  for (const paragraph of section.body) {
    wrapper.appendChild(el("p", undefined, paragraph));
  }
  return wrapper;
}

function renderContact(): HTMLElement {
  const wrapper = el("footer", "spec-contact");
  wrapper.appendChild(el("h2", undefined, "Contact"));

  const dl = el("dl");

  dl.appendChild(el("dt", undefined, "Address"));
  dl.appendChild(el("dd", undefined, spec.contact.address));

  dl.appendChild(el("dt", undefined, "Phone"));
  const phoneDd = el("dd");
  const phoneLink = el("a", undefined, spec.contact.phone) as HTMLAnchorElement;
  phoneLink.href = `tel:${spec.contact.phone.replace(/[^\d+]/g, "")}`;
  phoneDd.appendChild(phoneLink);
  dl.appendChild(phoneDd);

  dl.appendChild(el("dt", undefined, "Website"));
  const siteDd = el("dd");
  const siteLink = el(
    "a",
    undefined,
    spec.contact.website.replace(/^https?:\/\//, ""),
  ) as HTMLAnchorElement;
  siteLink.href = spec.contact.website;
  siteLink.rel = "noopener";
  siteDd.appendChild(siteLink);
  dl.appendChild(siteDd);

  wrapper.appendChild(dl);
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

  root.appendChild(renderContact());
}

const app = document.getElementById("app");
if (app) {
  render(app);
} else {
  throw new Error('Missing #app mount point in index.html');
}
