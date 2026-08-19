import TopBar from "./components/TopBar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Dictionary from "./components/Dictionary";
import Timeline from "./components/Timeline";
import Etiquette from "./components/Etiquette";
import Trainer from "./components/Trainer";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen bg-pine-900 font-body text-paper antialiased">
      <div className="noise-layer" aria-hidden />
      <TopBar />
      <main>
        <Hero />
        <Marquee />
        <Dictionary />
        <Timeline />
        <Etiquette />
        <Trainer />
      </main>
      <Footer />
    </div>
  );
}
