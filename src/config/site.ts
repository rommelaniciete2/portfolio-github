import type { SiteProfile } from "../types/site";

export const siteProfile: SiteProfile = {
  name: "Your Name",
  shortName: "YN",
  title: "Frontend Engineer and Product Builder",
  location: "Based in Manila and open to remote product teams",
  availability:
    "Available for full-time frontend or product engineering roles, with room for select freelance builds.",
  email: "hello@example.com",
  siteUrl: "https://rommelaniciete2.github.io/portfolio-github/",
  resumeUrl:
    "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" }
  ],
  socialLinks: [
    {
      label: "Email",
      href: "mailto:hello@example.com",
      description: "Best for opportunities, intros, and fast follow-up.",
      external: false
    },
    {
      label: "GitHub",
      href: "https://github.com/",
      description: "Code samples, experiments, and build notes.",
      external: true
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/",
      description: "Career history, endorsements, and recruiter-friendly context.",
      external: true
    },
    {
      label: "Resume PDF",
      href: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      description: "A downloadable resume placeholder that can be swapped later.",
      external: true
    }
  ],
  hero: {
    eyebrow: "Recruiter-ready static portfolio",
    headline: "Shipping calm, conversion-ready interfaces for ambitious teams.",
    intro:
      "Your Name turns messy briefs into fast, accessible, maintainable web experiences. The focus is equal parts product judgment, visual polish, and engineering follow-through.",
    availabilityNote:
      "Currently open to roles where product thinking and frontend craft both matter.",
    primaryCta: {
      label: "Browse projects",
      href: "/projects",
      variant: "primary"
    },
    secondaryCta: {
      label: "Start a conversation",
      href: "/contact",
      variant: "secondary"
    },
    stats: [
      { value: "5+", label: "Years helping teams ship customer-facing product work" },
      { value: "3", label: "Case-study projects ready for recruiter review" },
      { value: "100%", label: "Static, accessible, and GitHub Pages friendly" }
    ]
  },
  home: {
    featuredHeading: "Selected work",
    featuredIntro:
      "A few recent build stories that show product thinking, frontend execution, and the way implementation choices map back to outcomes.",
    experienceHeading: "Experience snapshot",
    experienceIntro:
      "The through-line is simple: make the interface clearer, the system easier to scale, and the handoff calmer for everyone involved.",
    experiences: [
      {
        title: "Senior Frontend Engineer",
        context: "Independent product and marketing teams",
        period: "2023 - Present",
        summary:
          "Leads UI architecture, landing-page launches, and design-system cleanup while keeping delivery speed high."
      },
      {
        title: "Product Engineer",
        context: "Growth-focused SaaS environments",
        period: "2020 - 2023",
        summary:
          "Worked across experimentation, onboarding, and internal tooling with a strong bias toward measurable clarity."
      },
      {
        title: "Designer-to-developer bridge",
        context: "Cross-functional squads",
        period: "2018 - 2020",
        summary:
          "Translated visual intent into maintainable components, stronger QA habits, and more predictable launch cycles."
      }
    ],
    skillsHeading: "What I bring to a team",
    skillsIntro:
      "The strongest work usually happens where visual decisions, product constraints, and implementation details are treated as one system.",
    skills: [
      {
        title: "Product-minded UI",
        description:
          "Interfaces are shaped around decision-making, not just screen decoration."
      },
      {
        title: "Systematic frontend",
        description:
          "Reusable patterns, typed content, and maintainable structure win over one-off page hacks."
      },
      {
        title: "Accessibility by default",
        description:
          "Clear hierarchy, keyboard-friendly flows, and durable contrast are part of the first pass."
      },
      {
        title: "Fast collaboration",
        description:
          "Works comfortably with design, content, product, and QA without slowing momentum."
      }
    ]
  },
  about: {
    introHeading: "A frontend engineer who likes reducing friction everywhere.",
    paragraphs: [
      "The most useful portfolio work does more than look polished. It helps someone scan fast, understand value quickly, and trust that the execution behind the screen is solid.",
      "That same instinct shows up in product work. I like shaping rough ideas into interfaces that feel calm, obvious, and durable under real usage.",
      "The sweet spot is where brand, usability, and implementation quality support each other instead of competing for attention."
    ],
    strengths: [
      {
        title: "Shape ambiguity early",
        description:
          "I enjoy turning a fuzzy brief into a clear structure, an opinionated first draft, and a practical path to ship."
      },
      {
        title: "Keep polish tied to outcomes",
        description:
          "Visual details matter most when they improve comprehension, trust, and momentum for the user."
      },
      {
        title: "Build for the next iteration",
        description:
          "The first version should launch fast, but it should also be easy to extend without a rewrite."
      }
    ],
    principles: [
      "Accessibility is a product decision, not a QA step.",
      "Good systems make teams faster and calmer at the same time.",
      "The clearest interface usually wins over the cleverest one.",
      "Strong handoff starts with readable code and predictable patterns."
    ]
  },
  contact: {
    heading: "Let's build something sharp, fast, and human-centered.",
    intro:
      "This portfolio is set up for static outreach, so the easiest next step is an email or a quick message through LinkedIn.",
    availability:
      "Open to conversations about frontend engineering, product-minded UI work, and contract builds that need a clear owner.",
    responseTime: "Typical response window: within two business days."
  },
  seo: {
    defaultDescription:
      "Static Astro portfolio for a frontend engineer focused on product thinking, accessible UI, and polished web delivery.",
    homeDescription:
      "A recruiter-friendly portfolio built with Astro, featuring selected projects, experience highlights, and a bold editorial visual system.",
    aboutDescription:
      "Background, strengths, and working principles for a frontend engineer who blends product judgment with polished implementation.",
    projectsDescription:
      "Selected case-study projects covering landing pages, dashboards, and ecommerce experiences.",
    contactDescription:
      "Outbound contact links for opportunities, intros, and project conversations."
  },
  footerNote:
    "Built as a static Astro site with typed content, responsive layouts, and a visual voice that stays memorable without getting noisy."
};
