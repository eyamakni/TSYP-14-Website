import HeroSection from "@/components/home/HeroSection";
import Tsyp15Banner from "@/components/home/Tsyp15Banner";
import AboutSection from "@/components/home/AboutSection";
import ThemeSection from "@/components/home/ThemeSection";
import WhoWeAreSection from "@/components/home/WhoWeAreSection";
import MemoriesSection from "@/components/home/MemoriesSection";
import EditionsSection from "@/components/home/EditionsSection";
import HostsSection from "@/components/home/HostsSection";
export default function Home() {
  return (
    <>
      <main>
        <HeroSection />
        <section style={{ padding: "72px 0 96px", background: "#000" }}>
          <Tsyp15Banner />
        </section>
        <AboutSection />
        <HostsSection />
        <WhoWeAreSection />
        <ThemeSection />
        <EditionsSection />
        <MemoriesSection />
      </main>

    </>
  );
}
