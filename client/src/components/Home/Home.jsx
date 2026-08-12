import Navbar from "../components/home/Navbar";
import Hero from "../components/home/Hero";
import WhatIsStudentVault from "../components/home/WhatIsStudentVault";
import WhyStudentVault from "../components/home/WhyStudentVault";
import CoreFeatures from "../components/home/CoreFeatures";
import CTA from "../components/home/CTA";
import Footer from "../components/home/Footer";

const Home = () => {
  return (
    <div className="min-h-screen bg-[var(--bg)] transition-colors duration-300">
      <Navbar />
      <main>
        <Hero />
        <WhatIsStudentVault />
        <WhyStudentVault />
        <CoreFeatures />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
