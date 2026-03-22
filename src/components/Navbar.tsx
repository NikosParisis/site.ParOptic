import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-900/95 backdrop-blur-lg shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0">
            <img
              src="/logo_colored.png"
              alt="ParOptic"
              className="h-12 w-auto cursor-pointer"
              onClick={() => scrollToSection('hero')}
            />
          </div>

          <div className="hidden lg:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('hero')}
              className="text-gray-300 hover:text-cyan-400 transition-colors font-medium"
            >
              Αρχική
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-gray-300 hover:text-cyan-400 transition-colors font-medium"
            >
              Υπηρεσίες
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-gray-300 hover:text-cyan-400 transition-colors font-medium"
            >
              Εταιρικό Προφίλ
            </button>
            <button
              onClick={() => scrollToSection('advantages')}
              className="text-gray-300 hover:text-cyan-400 transition-colors font-medium"
            >
              Πλεονεκτήματα
            </button>
            <button
              onClick={() => scrollToSection('partnerships')}
              className="text-gray-300 hover:text-cyan-400 transition-colors font-medium"
            >
              Συνεργασίες
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-gray-300 hover:text-cyan-400 transition-colors font-medium"
            >
              Επικοινωνία
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300"
            >
              Ζητήστε Προσφορά
            </button>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-gray-300 hover:text-white transition-colors"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-slate-900/98 backdrop-blur-lg border-t border-slate-800">
          <div className="px-4 pt-4 pb-6 space-y-4">
            <button
              onClick={() => scrollToSection('hero')}
              className="block w-full text-left text-gray-300 hover:text-cyan-400 transition-colors font-medium py-2"
            >
              Αρχική
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="block w-full text-left text-gray-300 hover:text-cyan-400 transition-colors font-medium py-2"
            >
              Υπηρεσίες
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="block w-full text-left text-gray-300 hover:text-cyan-400 transition-colors font-medium py-2"
            >
              Εταιρικό Προφίλ
            </button>
            <button
              onClick={() => scrollToSection('advantages')}
              className="block w-full text-left text-gray-300 hover:text-cyan-400 transition-colors font-medium py-2"
            >
              Πλεονεκτήματα
            </button>
            <button
              onClick={() => scrollToSection('partnerships')}
              className="block w-full text-left text-gray-300 hover:text-cyan-400 transition-colors font-medium py-2"
            >
              Συνεργασίες
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left text-gray-300 hover:text-cyan-400 transition-colors font-medium py-2"
            >
              Επικοινωνία
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 mt-4"
            >
              Ζητήστε Προσφορά
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
