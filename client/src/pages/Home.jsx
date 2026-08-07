import Hero from "../components/home/Hero";
import Stats from "../components/home/Stats";
import Features from "../components/home/Features";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Modules from "../components/home/Modules";
import Testimonials from "../components/home/Testimonials";
import FAQ from "../components/home/FAQ";
import CTA from "../components/home/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Features />
      <WhyChooseUs />
      <Modules />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  );
}