import Hero from "@/components/Hero";
import VirtualFittingRoom from "@/components/VirtualFittingRoom";
import ColorAdvisor from "@/components/ColorAdvisor";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Hero />
      <VirtualFittingRoom />
      <ColorAdvisor />
      <Footer />
    </main>
  );
}
