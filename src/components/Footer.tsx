import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <img
              src="/logo_colored.png"
              alt="ParOptic"
              className="h-12 w-auto mb-4"
            />
            <p className="text-gray-400 leading-relaxed">
              Αξιόπιστος συνεργάτης για τηλεπικοινωνιακά έργα μεγάλης κλίμακας με εξειδίκευση σε FTTH εγκαταστάσεις και οπτικές ίνες.
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">Πλοήγηση</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection('hero')}
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  Αρχική
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  Υπηρεσίες
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  Εταιρικό Προφίλ
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  Επικοινωνία
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">Υπηρεσίες</h3>
            <ul className="space-y-3 text-gray-400">
              <li>Εγκαταστάσεις FTTH</li>
              <li>Συγκολλήσεις Οπτικών Ινών</li>
              <li>Ενεργοποίηση Δικτύων</li>
              <li>Συντήρηση & Αποκατάσταση</li>
              <li>Υπεργολαβίες Έργων</li>
              <li>Συνεργεία Γ' Φάσης</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">Επικοινωνία</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <Phone className="text-cyan-400 flex-shrink-0 mt-1" size={20} />
                <a href="tel:+306951957347" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  +30 6951957347
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="text-cyan-400 flex-shrink-0 mt-1" size={20} />
                <a href="mailto:info@paroptic.gr" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  info@paroptic.gr
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="text-cyan-400 flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-400">
                  Αττική, Γλυκά Νερά, Ελλάδα
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} ParOptic. Με την επιφύλαξη παντός δικαιώματος.
            </p>
            <p className="text-gray-500 text-sm">
              Τηλεπικοινωνιακές Υποδομές & Υπηρεσίες FTTH
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
