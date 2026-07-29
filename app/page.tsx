import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoryStrip from "@/components/CategoryStrip";
import RealTasteVideo from "@/components/RealTasteVideo";
import PopularProducts from "@/components/PopularProducts";
import DeliverAnywhere from "@/components/DeliverAnywhere";
import Articles from "@/components/Articles";
import Testimonial from "@/components/Testimonial";
import FeatureBar from "@/components/FeatureBar";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <TopBar />
      <Navbar />
      <Hero />
      <CategoryStrip />
      <RealTasteVideo />
      <PopularProducts />
      <DeliverAnywhere />
      <Articles />
      <Testimonial />
      <FeatureBar />
      <Newsletter />
      <Footer />
    </main>
  );
}
