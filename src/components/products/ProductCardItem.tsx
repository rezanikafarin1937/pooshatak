
import type { Product } from "@/types/product";

import ProductCard from "@/components/home/FeaturedProducts/ProductCard/ProductCard";

type ProductCardItemProps = {
  product: Product;
};

export default function ProductCardItem({
  product,
}: ProductCardItemProps) {
  return <ProductCard product={product} />;
}
