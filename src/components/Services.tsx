import { Cable, Wifi, Wrench, HeartHandshake, HardHat, Zap } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Cable,
      title: 'Εγκαταστάσεις FTTH',
      description: 'Ολοκληρωμένες εγκαταστάσεις οπτικών ινών από την κατανομή μέχρι το τελικό σημείο. Εξειδίκευση σε μεγάλης κλίμακας αναπτύξεις με υψηλή ποιότητα και ταχύτητα εκτέλεσης.',
    },
    {
      icon: Zap,
      title: 'Συγκολλήσεις Οπτικών Ινών',
      description: 'Εξειδικευμένες υπηρεσίες συγκόλλησης οπτικών ινών με πιστοποιημένους τεχνικούς και σύγχρονο εξοπλισμό. Εγγύηση χαμηλών απωλειών και μέγιστης αξιοπιστίας.',
    },
    {
      icon: Wifi,
      title: 'Ενεργοποίηση Δικτύων',
      description: 'Πλήρης ενεργοποίηση και παραμετροποίηση δικτυακών υποδομών. Έλεγχος λειτουργικότητας και διασφάλιση βέλτιστης απόδοσης σε κάθε εγκατάσταση.',
    },
    {
      icon: Wrench,
      title: 'Συντήρηση & Αποκατάσταση',
      description: 'Υπηρεσίες συντήρησης και άμεσης αποκατάστασης βλαβών σε υφιστάμενα δίκτυα. Διαθεσιμότητα 24/7 για κρίσιμες παρεμβάσεις και τεχνική υποστήριξη.',
    },
    {
      icon: HeartHandshake,
      title: 'Υπεργολαβίες Τηλεπικοινωνιακών Έργων',
      description: 'Ανάληψη ολοκληρωμένων τηλεπικοινωνιακών έργων ως υπεργολάβος. Συνεργασίες με μεγάλους παρόχους και ανάδοχους για την υλοποίηση απαιτητικών projects.',
    },
    {
      icon: HardHat,
      title: 'Ειδικά Συνεργεία Γ\' Φάσης',
      description: 'Εξειδικευμένα συνεργεία Γ\' φάσης ικανά να αναλάβουν απαιτητικές εργασίες πεδίου, μεγάλες οδεύσεις και σύνθετες παρεμβάσεις σε έργα FTTH, καλύπτοντας ακόμη και έργα υψηλής δυσκολίας και μεγάλων αποστάσεων.',
    },
  ];

  return (
    <section id="services" className="relative py-24 bg-slate-900">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Υπηρεσίες
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Ολοκληρωμένες λύσεις για κάθε τηλεπικοινωνιακή ανάγκη, από την εγκατάσταση μέχρι τη συντήρηση
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-600/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
              <div className="relative bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 hover:border-cyan-500/50 hover:bg-slate-800/80 transition-all duration-300 h-full">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
