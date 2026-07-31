import Hero from "./components/sections/Hero";
import Incentives from "./components/sections/Incentives";
import CategoryGrid from "./components/sections/CategoryGrid";
import Promo from "./components/sections/Promo";
import PopularProducts from "./components/sections/PopularProducts";

export default function Home() {
  return (
    <main>
      <Hero />
      <Incentives />
      <CategoryGrid />
      <Promo />
      <PopularProducts />
    </main>
  );
}