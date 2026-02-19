import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import FeaturedProperties from "@/components/home/FeaturedProperties";
import PropertyCategories from "@/components/home/PropertyCategories";
import SaaSSection from "@/components/home/SaaSSection";
import TrendingProperties from "@/components/home/TrendingProperties";
import FeedbackSection from "@/components/home/FeedbackSection";
import CTASection from "@/components/home/CTASection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturedProperties />
        <PropertyCategories />
        <SaaSSection />
        <TrendingProperties />
        <FeedbackSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
