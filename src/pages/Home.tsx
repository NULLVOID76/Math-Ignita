import Hero from "../components/Hero";
import Programs from "../components/Programs";
import ConsultationCTA from "../components/ConsultationCTA";
import AboutMuskan from "../components/AboutMuskan";
import Testimonials from "../components/Testimonials";
import ImpactStats from "../components/ImpactStats";
import DemoSection from "../components/DemoSection";

function Home() {
  return (
    <div>
      <Hero />
      <Programs />
      <ConsultationCTA />
      <AboutMuskan />
      <Testimonials />
      <ImpactStats />
      <DemoSection />
    </div>
  );
}

export default Home;