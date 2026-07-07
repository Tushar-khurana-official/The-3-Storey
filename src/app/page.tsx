import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Restaurants from "@/components/Restaurants";
import FeaturedMenu from "@/components/FeaturedMenu";
import WhyChooseUs from "@/components/WhyChooseUs";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Events from "@/components/Events";
import Reservation from "@/components/Reservation";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";

export default function Home() {
  return (
    <>
      {/* Premium Loader Screen */}
      <Loader />

      {/* Sticky Glassmorphic Navbar */}
      <Navbar />

      {/* Main Layout Sections */}
      <main className="flex-grow">
        {/* Fullscreen Hero Banner */}
        <Hero />

        {/* Narrative & Statistics */}
        <About />

        {/* Dining Brands Card Grid */}
        <Restaurants />

        {/* Category-Filtered Gourmet Menu */}
        <FeaturedMenu />

        {/* Core Brand Value Props */}
        <WhyChooseUs />

        {/* Masonry Layout and Custom Lightbox Gallery */}
        <Gallery />

        {/* Testimonials Slider Carousel */}
        <Reviews />

        {/* Special Celebrations CTA List */}
        <Events />

        {/* Reservation Validation Form */}
        <Reservation />

        {/* Location Hours Map Card */}
        <Contact />
      </main>

      {/* Corporate Info Footer */}
      <Footer />

      {/* Scroll trackers & Floating action widgets */}
      <FloatingActions />
    </>
  );
}
