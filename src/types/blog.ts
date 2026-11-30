export type PostCategory =
  | "1st Year"
  | "2nd Year"
  | "3rd Year"
  | "4th Year"
  | "OJT"
  | "Final Reflection";

export type ContentBlock =
  | { type: "heading"; id: string; text: string }
  | { type: "paragraph"; text: string }
  | { type: "code"; language: string; code: string }
  | { type: "callout"; title: string; text: string }
  | { type: "image"; src: string; alt: string; caption?: string };

export interface BlogPost {
  id: string;
  category: PostCategory;
  orderLabel: string;
  semester: string;
  date: string;
  readTime: string;
  title: string;
  subtitle: string;
  tags: string[];
  images?: string[];
  featured: boolean;
  content: ContentBlock[];
}
