export interface BlogSection {
  heading: string;
  body: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: "Roofing" | "Remodeling" | "Budgeting" | "DIY vs. Pro";
  publishedAt: string;
  readTime: string;
  coverImage?: string;
  relatedCalculatorSlug: string;
  sections: BlogSection[];
}
