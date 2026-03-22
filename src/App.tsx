import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import About from './components/About';
import Advantages from './components/Advantages';
import Partnerships from './components/Partnerships';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    document.title = 'ParOptic - Εγκαταστάσεις FTTH & Υποδομές Οπτικών Ινών';
  }, []);

  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <About />
      <Advantages />
      <Partnerships />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
