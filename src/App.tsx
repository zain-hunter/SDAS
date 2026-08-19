import { ThemeProvider } from '@/components/ui/ThemeProvider';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { VisionMission } from '@/components/sections/VisionMission';
import { Stats } from '@/components/sections/Stats';
import { WhySdas } from '@/components/sections/WhySdas';
import { SdasMethod } from '@/components/sections/SdasMethod';
import { CurriculumJourney } from '@/components/sections/CurriculumJourney';
import { Programs } from '@/components/sections/Programs';
import { Careers } from '@/components/sections/Careers';
import { Research } from '@/components/sections/Research';
import { People } from '@/components/sections/People';
import { Events } from '@/components/sections/Events';
import { Gallery } from '@/components/sections/Gallery';
import { Admissions } from '@/components/sections/Admissions';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/Footer';

function App() {
  return (
    <ThemeProvider>
      <div className="relative min-h-screen bg-[rgb(var(--bg))] text-[rgb(var(--text))]">
        <CustomCursor />
        <Navbar />
        <main>
          <Hero />
          <About />
          <VisionMission />
          <Stats />
          <WhySdas />
          <SdasMethod />
          <CurriculumJourney />
          <Programs />
          <Careers />
          <Research />
          <People />
          <Events />
          <Gallery />
          <Admissions />
          <Contact />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </ThemeProvider>
  );
}

export default App;
