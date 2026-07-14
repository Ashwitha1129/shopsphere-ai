import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import AISearch from "@/components/home/AISearch";
import Categories from "@/components/home/Categories";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <AISearch />
      <Categories />
      <FeaturedProducts />
      <Footer />
    </>
  );
}