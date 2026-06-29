// The spec content. Edit this file to define the specification this site
// documents. The UI in `main.ts` renders whatever is described here.

export interface SpecSection {
  id: string;
  title: string;
  body: string;
}

export interface Spec {
  title: string;
  tagline: string;
  version: string;
  updated: string;
  sections: SpecSection[];
}

export const spec: Spec = {
  title: "New Spec Site",
  tagline: "A starter specification, ready to be filled in.",
  version: "0.1.0",
  updated: "2026-06-29",
  sections: [
    {
      id: "overview",
      title: "Overview",
      body: "Describe what this specification covers and who it is for. Replace this placeholder text in src/spec.ts.",
    },
    {
      id: "goals",
      title: "Goals",
      body: "List the goals and non-goals of the spec so readers know its scope.",
    },
    {
      id: "details",
      title: "Details",
      body: "Spell out the requirements, behaviors, and constraints in as much detail as needed. Add as many sections as you like.",
    },
  ],
};
