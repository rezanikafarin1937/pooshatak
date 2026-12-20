// Products
export {
  products,
  currency,
  getProducts,
  getProductById,
  getProductsByCategory,
  getProductsByAudience,
  getProductsByTag,
  searchProducts,
} from "./products";

export type {
  Product,
  ProductDiscount,
  ProductDimensions,
  ProductAttributes,
  ProductSize,
} from "./products";

// Categories
export {
  categories,
  getCategories,
  getCategoryById,
  getCategoryBySlug,
} from "./categories";

export type {
  Category,
} from "./categories";

// Audiences
export {
  audiences,
  getAudiences,
  getAudienceById,
  getAudienceBySlug,
} from "./audiences";

export type {
  Audience,
} from "./audiences";

// Tags
export {
  tags,
  getTags,
  getTagById,
  getTagBySlug,
} from "./tags";

export type {
  Tag,
} from "./tags";

// Variants
export {
  variants,
  getVariants,
  getVariantsByProductId,
  getProductSizes,
  getProductColors,
} from "./variants";

export type {
  ProductVariant,
} from "./variants";
