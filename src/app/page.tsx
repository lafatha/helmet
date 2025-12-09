import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Overview from "@/components/Overview";
import LiveScenarioPipeline from "@/components/LiveScenarioPipeline";
import SensorStack from "@/components/SensorStack";
import Capabilities from "@/components/Capabilities";
import Hardware from "@/components/Hardware";
import FieldConsole from "@/components/FieldConsole";
import Partners from "@/components/Partners";
import Security from "@/components/Security";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-cyan-500/30">
      <Navbar />
      <Hero />
      <Overview /> {/* Section 1 */}
      <LiveScenarioPipeline /> {/* Section 2 */}
      <SensorStack /> {/* Section 3 */}
      <Capabilities /> {/* Section 4 */}
      <Hardware /> {/* Section 5 */}
      <FieldConsole /> {/* Section 6 */}
      <Partners /> {/* Section 7 */}
      <Security /> {/* Section 8 */}
      <CTA />
      <Footer />
    </main>
  );
}
