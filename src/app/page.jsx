import Banner from "@/components/home/Banner";
import BlogPreviewSection from "@/components/home/BlogPreviewSection";
import FeatureProducts from "@/components/home/FeatureProducts";
import FlashSaleSection from "@/components/home/FlashSaleSection";
import NewsletterSection from "@/components/home/NewsletterSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import SmoothScroll from "@/components/SmoothScroll/SmoothScroll";


export default function Home() {
  return (
    <SmoothScroll>
      <div className="overflow-hidden">

      {/* Hero Banner */}
      <section>
        <Banner />
      </section>


      {/* Featured Products */}
      <section>
        <FeatureProducts />
      </section>

      {/*Why Choose Us */}
      <section>
        <WhyChooseUs />
      </section>

      {/* Flash Sale Section */}
      <section>
        <FlashSaleSection />
      </section>

      {/*Testimonials Section */}
      <section>
        <TestimonialsSection />
      </section>

      {/* Blog Preview Section */}
      <section>
        <BlogPreviewSection />
      </section>

      {/*Newsletter Section */}
      <section>
        <NewsletterSection />
      </section>

      </div>
    </SmoothScroll>
  );
}