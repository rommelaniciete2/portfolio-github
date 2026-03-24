export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  description: string;
  external?: boolean;
}

export interface CTA {
  label: string;
  href: string;
  variant: "primary" | "secondary" | "ghost";
  external?: boolean;
}

export interface HeroStat {
  value: string;
  label: string;
}

export interface ExperienceItem {
  title: string;
  context: string;
  period: string;
  summary: string;
}

export interface SkillHighlight {
  title: string;
  description: string;
}

export interface SiteProfile {
  name: string;
  shortName: string;
  title: string;
  location: string;
  availability: string;
  email: string;
  siteUrl: string;
  resumeUrl: string;
  nav: NavItem[];
  socialLinks: SocialLink[];
  hero: {
    eyebrow: string;
    headline: string;
    intro: string;
    availabilityNote: string;
    primaryCta: CTA;
    secondaryCta: CTA;
    stats: HeroStat[];
  };
  home: {
    featuredHeading: string;
    featuredIntro: string;
    experienceHeading: string;
    experienceIntro: string;
    experiences: ExperienceItem[];
    skillsHeading: string;
    skillsIntro: string;
    skills: SkillHighlight[];
  };
  about: {
    introHeading: string;
    paragraphs: string[];
    strengths: SkillHighlight[];
    principles: string[];
  };
  contact: {
    heading: string;
    intro: string;
    availability: string;
    responseTime: string;
  };
  seo: {
    defaultDescription: string;
    homeDescription: string;
    aboutDescription: string;
    projectsDescription: string;
    contactDescription: string;
  };
  footerNote: string;
}
