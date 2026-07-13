// The spec content. This site documents the Montessori School of Rochester
// (msrchild.org) — its mission, programs, admissions, and contact details.
// The UI in `main.ts` renders whatever is described here, so editing this
// file is enough to update the page.

export interface SpecSection {
  id: string;
  title: string;
  // Each entry becomes its own paragraph in the rendered section.
  body: string[];
}

export interface ContactInfo {
  address: string;
  phone: string;
  website: string;
}

export interface Spec {
  title: string;
  tagline: string;
  version: string;
  updated: string;
  contact: ContactInfo;
  sections: SpecSection[];
}

export const spec: Spec = {
  title: "Montessori School of Rochester",
  tagline:
    "Nourishing the child's spirit while fostering exploration, independence, and confidence.",
  version: "1.0.0",
  updated: "2026-07-13",
  contact: {
    address: "1880 S Winton Rd, Rochester, NY",
    phone: "(585) 256-2520",
    website: "https://msrchild.org",
  },
  sections: [
    {
      id: "mission",
      title: "Mission",
      body: [
        "The Montessori School of Rochester nourishes the child's spirit while fostering exploration, independence, and confidence.",
        "The school strives to inspire a lifelong love of learning while modeling grace, courtesy, and respect for self, others, and the earth.",
      ],
    },
    {
      id: "about",
      title: "About the School",
      body: [
        "Montessori School of Rochester is a 501(c)(3) nonprofit school in Rochester, New York, serving young children in a prepared Montessori environment.",
        "Across its programs the school welcomes children from as young as six weeks through the early elementary years, guiding each child through the plane of development they are in.",
      ],
    },
    {
      id: "programs",
      title: "Programs",
      body: [
        "Nido (6 weeks–18 months): the school's infant community, a gentle, carefully prepared space where the youngest children are supported in movement, connection, and early independence.",
        "Toddler (18 months–3 years): a purposeful environment for toddlers that encourages language, coordination, and self-care as children begin to do things for themselves.",
        "Children's House (3–6 years): the classic Montessori mixed-age classroom. Children choose their work from materials arranged on shelves in defined work areas, using materials developed through scientific research to maximize each child's potential for learning.",
      ],
    },
    {
      id: "day-house",
      title: "Day House & Enrichment",
      body: [
        "Day House is the school's wrap-around care program, providing care from 7:30 am through 5:30 pm. With both morning and afternoon care, Day House leaders continue to nurture and engage children beyond the core school day.",
        "Enrichment offers optional, specialized classes to Children's House students after their classroom day concludes at 3:00 pm. Sessions run throughout the year, are shaped by student interest, and span art, music, movement, and more.",
        "Enrichment classes are taught by highly qualified instructors with expertise in diverse content areas; tuition, class size, and duration vary by instructor and offering.",
      ],
    },
    {
      id: "admissions",
      title: "Admissions",
      body: [
        "Families begin by submitting an Application for Admission along with a $100 application fee.",
        "To learn more, tour the school, or ask about current openings, call (585) 256-2520.",
      ],
    },
    {
      id: "support",
      title: "Supporting the School",
      body: [
        "As a nonprofit organization, the Montessori School of Rochester relies on the support of its community.",
        "Donations help sustain the prepared environments, materials, and programs that make an authentic Montessori education possible for its children.",
      ],
    },
  ],
};
