import Hero from "@/components/home/Hero/Hero";
import Categories from "@/components/home/Categories/Categories"
import FeaturedProducts from "@/components/home/FeaturedProducts/FeaturedProducts";
import ShoppingBenefits from "@/components/home/ShoppingBenefits/ShoppingBenefits";
// import LatestArticles from "@/components/home/LatestArticles";
import LatestArticles from "@/components/home/LatestArticles/LatestArticles";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <ShoppingBenefits />
      <LatestArticles />
    </>
  );
}