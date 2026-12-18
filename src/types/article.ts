
export type Article = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  publishedAt: string;
  readingTime: number;
  author: string;
  content: {
    heading?: string;
    paragraphs: string[];
  }[];
};
