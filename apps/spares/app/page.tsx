import Hero from "./components/sections/Hero";
import Incentives from "./components/sections/Incentives";
import CategoryGrid from "./components/sections/CategoryGrid";

export default function Home() {
  return (
    <main>
      <Hero />
      <Incentives />
      <CategoryGrid />
    </main>
  );
}