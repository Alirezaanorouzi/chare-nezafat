export type SeoFaq = { q: string; a: string };

export type ServiceLanding = {
  slug: string;
  path: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  sections: { heading: string; paragraphs: string[] }[];
  includes: string[];
  steps: { title: string; text: string }[];
  pricingNote: string;
  coverage: string[];
  benefits: string[];
  guarantee: string;
  faqs: SeoFaq[];
  relatedLandings: { href: string; label: string }[];
  catalogLinks: { slug: string; label: string }[];
  defaultServiceInterest: string;
};

export type AreaLanding = {
  slug: string;
  path: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  neighborhoods: string[];
  paragraphs: string[];
  typicalJobs: string[];
  scheduling: string;
  faqs: SeoFaq[];
};

export type BlogPost = {
  slug: string;
  title: string;
  metaDescription: string;
  publishedAt: string;
  excerpt: string;
  sections: { heading?: string; paragraphs: string[] }[];
  relatedLanding?: { href: string; label: string };
};