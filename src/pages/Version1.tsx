import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedProducts from "@/components/FeaturedProducts";
import Categories from "@/components/Categories";
import Banner from "@/components/Banner";
import Footer from "@/components/Footer";

const Version1 = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <FeaturedProducts buttonText="Add to Cart" buttonLink="/cart" />
      <Categories />
      <Banner />
      <Footer />
    </main>
  );
};

export default Version1;
