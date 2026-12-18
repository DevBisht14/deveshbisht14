// ─────────────────────────────────────────────────────────────
// SITE CONTENT — edit anything here and the whole site updates.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Devesh Bisht",
  firstName: "Devesh",
  titles: ["Graphic Designer", "UI/UX Designer", "Web Designer"],
  location: "Dehradun, Uttarakhand, India",
  shortLocation: "Dehradun, India",
  // Dehradun's coordinates, used as a small typographic detail.
  coordinates: "30.3165° N, 78.0322° E",
  identity: "Visual Logic: Designing with Intention.",
  availability: "Open to new opportunities",

  // Contact details (taken from your résumé — change them here any time).
  email: "devbisht428@gmail.com",
  phone: "+91 95480 23041",
  phoneHref: "tel:+919548023041",
  resume: "/Resume.png",
};

export const nav = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

// Set `placeholder: true` for any link you haven't created yet; it is shown as "coming soon".
export const socials = [
  { label: "Behance", href: "https://www.behance.net/deveshbisht3", placeholder: false },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/devesh-bisht-873a5a348", placeholder: false },
  { label: "Instagram", href: "https://www.instagram.com/devbisht2611", placeholder: false },
  { label: "Dribbble", href: "#", placeholder: true },
];

export const hero = {
  label: "Hello, I'm Devesh Bisht",
  lines: ["Designing", "Experiences.", "Creating", "Visual Stories."],
  supporting:
    "Graphic Designer & UI/UX Designer crafting meaningful digital experiences through creativity, strategy, and thoughtful design.",
};

export const about = {
  eyebrow: "A little about me",
  title: "Creativity Meets Purpose.",
  lead: "Hi, I'm Devesh Bisht, a passionate Graphic Designer, UI/UX Designer, and Web Designer based in Dehradun, India.",
  paragraphs: [
    "I believe every design has a story to tell and every detail has a purpose.",
    "My journey revolves around exploring creativity, understanding user needs, and transforming ideas into visually engaging experiences.",
    "With skills in Photoshop, Illustrator, and Figma, I work across different creative disciplines, including graphic design, branding, website design, and mobile application interfaces.",
    "I enjoy experimenting with layouts, typography, colors, and visual concepts to create designs that are both beautiful and functional.",
    "I am always curious to learn, explore new ideas, and push my creative boundaries.",
  ],
  closing: ["I design with purpose.", "I create with passion."],
  interests: ["Visual branding", "Graphic design", "Website design", "Mobile interfaces", "User experience"],
};

export const skills = [
  {
    title: "Graphic Design",
    icon: "pen",
    items: [
      "Brand Identity",
      "Logo Design",
      "Visual Communication",
      "Social Media Design",
      "Poster Design",
      "Brochure Design",
      "Catalog Design",
      "Typography",
      "Layout & Composition",
    ],
  },
  {
    title: "UI/UX Design",
    icon: "phone",
    items: [
      "User Interface Design",
      "User Experience Design",
      "Wireframing",
      "Prototyping",
      "Mobile App Design",
      "Website UI",
      "User Flow Design",
      "Dashboard Design",
      "Responsive Design",
    ],
  },
  {
    title: "Web Design",
    icon: "code",
    items: ["Website Layout Design", "Landing Page Design", "HTML", "CSS", "Bootstrap", "Basic JavaScript"],
  },
] as const;

export const tools = [
  { name: "Adobe Photoshop", mark: "Ps", purpose: "Image Editing & Graphic Design" },
  { name: "Adobe Illustrator", mark: "Ai", purpose: "Vector Graphics & Branding" },
  { name: "Figma", mark: "Fg", purpose: "UI/UX Design & Prototyping" },
  { name: "HTML", mark: "</>", purpose: "Web Structure" },
  { name: "CSS", mark: "{ }", purpose: "Website Styling" },
  { name: "Bootstrap", mark: "Bs", purpose: "Responsive Web Development" },
];

export const designProcess = [
  { title: "Discover", text: "Understanding the problem, goals, audience, and project requirements." },
  { title: "Explore", text: "Researching ideas, collecting inspiration, and exploring creative directions." },
  { title: "Design", text: "Transforming ideas into meaningful visuals and user-friendly experiences." },
  { title: "Refine", text: "Improving details, testing usability, and polishing the final design." },
];

export const education = [
  {
    level: "Diploma",
    title: "Diploma in Graphic and Web Design",
    institution: "Arena Animation, Dehradun",
    year: "2025–26",
    details: [{ label: "Status", value: "In progress" }],
    current: true,
  },
  {
    level: "Graduation",
    title: "Bachelor of Arts",
    institution: "Uttarakhand Open University",
    year: "2022",
    details: [{ label: "Percentage", value: "61%" }],
  },
  {
    level: "Intermediate",
    title: "Intermediate (PCM)",
    institution: "G.I.C. Naugaonkhal, Pauri Garhwal",
    year: "2018",
    details: [
      { label: "Stream", value: "PCM" },
      { label: "Board", value: "Uttarakhand Board" },
      { label: "Percentage", value: "66%" },
    ],
  },
  {
    level: "High School",
    title: "High School",
    institution: "G.H.S.S. Simarkhal, Pauri Garhwal",
    year: "2016",
    details: [
      { label: "Board", value: "Uttarakhand Board" },
      { label: "Percentage", value: "71%" },
    ],
  },
];

export const philosophy = {
  eyebrow: "Design philosophy",
  headline: ["Visual Logic.", "Designing with intention."],
  intro: "I believe every design should have a purpose.",
  body: "Great design is not just about colors, shapes, and typography. It is about creating a connection between an idea and the people experiencing it. My approach combines creativity with simplicity, functionality with aesthetics, and imagination with strategy. I focus on understanding the problem first, exploring creative possibilities, and developing designs that deliver meaningful results.",
  closing: "For me, every pixel has a purpose, every detail matters, and every project is an opportunity to create something better.",
};

export const contact = {
  heading: ["Have an idea?", "Let's make it happen."],
  supporting:
    "Have a project in mind, an exciting opportunity, or simply want to connect? I'd love to hear from you. Let's collaborate and create something meaningful.",
};
