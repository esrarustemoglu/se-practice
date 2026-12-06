export type Lang = "kk" | "ru" | "en";

export interface Dictionary {
  meta: { title: string; description: string };
  nav: { hero: string; about: string; skills: string; projects: string; career: string; contact: string; menu: string; language: string };
  hero: { kicker: string; name: string; subtitle: string; intro: string; ctaProjects: string; ctaGithub: string };
  about: {
    title: string; lead: string; educationTitle: string;
    university: { name: string; degree: string; note: string };
    school: { name: string; note: string };
    interestsTitle: string; interests: { title: string; text: string }[];
  };
  skills: { title: string; lead: string; groups: { title: string; items: string[] }[]; courseworkTitle: string; coursework: string[] };
  projects: { title: string; lead: string; items: { name: string; type: string; description: string; tags: string[] }[] };
  career: { title: string; lead: string; goals: { title: string; text: string }[] };
  contact: {
    title: string; lead: string; githubLabel: string;
    form: { name: string; email: string; message: string; submit: string; success: string; namePlaceholder: string; emailPlaceholder: string; messagePlaceholder: string };
    errors: { nameRequired: string; nameLong: string; emailRequired: string; emailInvalid: string; messageShort: string; messageLong: string };
    privacyTitle: string; privacy: string[];
  };
  footer: string;
}
