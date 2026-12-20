export type ProductDiscount = {
  type: "percentage" | "fixed";
  value: number;
};

export type RawProduct = {
  id: string;
  title: string;
  price: number;
  discount: ProductDiscount | null;
  audienceId: string | null;
  categoryId: string | null;
  productType: string | null;
  attributes: {
    material: string | null;
    model: string | null;
    dimensions: {
      values: number[];
      unit: string;
    } | null;
  };
  size: {
    type: "multiple" | "one_size" | "not_applicable";
    options: string[];
    sourceValue: string | null;
    note: string | null;
  };
  colors: string[];
  tags: string[];
  description: string | null;
  images: string[];
};

export type Product = {
  id: string;
  title: string;
  price: number;
  discount: ProductDiscount | null;
  image: string | null;
  category: string;
  usage: string;
};