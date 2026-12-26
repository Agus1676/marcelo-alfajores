import { useLenis } from './hooks/useLenis';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandBand } from './components/BrandBand';
import { Products } from './components/Products';
import { Classics } from './components/Classics';
import { About } from './components/About';
import { Wholesale } from './components/Wholesale';
import { ContactChapter } from './components/ContactChapter';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { Footer } from './components/Footer';

export function App() {
  const { scrollTo } = useLenis();
  const go = (target) => scrollTo(target);

  return (
    <div className="min-h-screen bg-ink text-cream">
      <Navbar onNavigate={go} />
      <main>
        <Hero onNavigate={go} />
        <BrandBand />
        <Products onNavigate={go} />
        <Classics />
        <About />
        <Wholesale />
        <ContactChapter />
      </main>
      <WhatsAppFloat />
      <Footer onNavigate={go} />
    </div>
  );
}

export default App;
