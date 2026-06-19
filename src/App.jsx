import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import LifeEvents from './components/LifeEvents';
import Services from './components/Services';
import Approach from './components/Approach';
import Resources from './components/Resources';
import CTABanner from './components/CTABanner';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <LifeEvents />
        <Services />
        <Approach />
        <Resources />
        <CTABanner />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
