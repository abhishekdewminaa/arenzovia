export interface BlogSection {
  heading: string;
  /** Paragraphs separated by a blank line ("\n\n"). */
  body: string;
  bullets?: string[];
  table?: {
    columns: string[];
    rows: string[][];
    caption?: string;
  };
}

export interface BlogFaq {
  q: string;
  a: string;
}

export interface BlogSource {
  label: string;
  url: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: "Roofing" | "Remodeling" | "Budgeting" | "DIY vs. Pro" | "HVAC" | "Exterior";
  publishedAt: string;
  updatedAt?: string;
  author?: string;
  readTime: string;
  coverImage?: string;
  relatedCalculatorSlug: string;
  /** 40-60 word direct answer shown under the H1 (AEO / AI Overviews). */
  answer?: string;
  keyTakeaways?: string[];
  sections: BlogSection[];
  faqs?: BlogFaq[];
  sources?: BlogSource[];
}
