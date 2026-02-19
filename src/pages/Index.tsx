import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CategoriesSection from "@/components/CategoriesSection";
import CollaborationsSection from "@/components/CollaborationsSection";
import AppointmentsSection from "@/components/AppointmentsSection";
import OrderSection from "@/components/OrderSection";
import AdvertisementSection from "@/components/AdvertisementSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <CategoriesSection />
      <CollaborationsSection />
      <AdvertisementSection />
      <AppointmentsSection />
      <OrderSection />
      <Footer />
    </div>
  );
};

export default Index;
