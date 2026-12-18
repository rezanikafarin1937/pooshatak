export type RawProduct = {
  id: string;
  title: string;
  price: string | number;
  discount?: string | number | null;
  material?: string;
  model?: string;
  size?: string;
  colors?: string;
  description?: string;
  images?: string[];
  cat?: string;
  usage?: string;
};

export type Product = {
  id: string;
  title: string;
  price: number;
  discount: number;
  image: string | null;
  category: string;
  usage: string;
};