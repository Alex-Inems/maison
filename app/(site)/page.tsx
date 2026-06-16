import Hero from "@/components/Hero";
import FeaturedCollection from "@/components/FeaturedCollection";
import Editorial from "@/components/Editorial";
import TrendingNow from "@/components/TrendingNow";
import Categories from "@/components/Categories";
import BrandStory from "@/components/BrandStory";
import Lookbook from "@/components/Lookbook";
import Newsletter from "@/components/Newsletter";
import Events from "@/components/Events";
import VideoCampaign from "@/components/VideoCampaign";
import Testimonial from "@/components/Testimonial";
import InstagramFeed from "@/components/InstagramFeed";
import Philosophy from "@/components/Philosophy";
import Values from "@/components/Values";
import Campaign from "@/components/Campaign";
import BookingSection from "@/components/BookingSection";
import ExperienceShowcase from "@/components/ExperienceShowcase";

export default function LuxuryFashionTemplate() {
  return (
    <div className="font-sans antialiased bg-white text-gray-900">
      <Hero />
      <Philosophy />
      <ExperienceShowcase />
      <FeaturedCollection />
      <Editorial />
      <TrendingNow />
      <Categories />
      <BrandStory />
      <Lookbook />
      <Campaign />
      <Events />
      <BookingSection />
      <VideoCampaign />
      <Testimonial />
      <Values />
      <InstagramFeed />
      <Newsletter />
    </div>
  );
}
