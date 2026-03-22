import { Handshake, Building2, Network, Users } from 'lucide-react';

export default function Partnerships() {
  const partnershipTypes = [
    {
      icon: Building2,
      title: 'Τηλεπικοινωνιακοί Πάροχοι',
      description: 'Υποστηρίζουμε μεγάλης κλίμακας αναπτύξεις δικτύων για τους κύριους παρόχους της χώρας.',
    },
    {
      icon: Network,
      title: 'System Integrators',
      description: 'Αναλαμβάνουμε την υλοποίηση τεχνικών έργων ως στρατηγικός συνεργάτης.',
    },
    {
      icon: Handshake,
      title: 'Ανάδοχοι & Υπεργολάβοι',
      description: 'Είμαστε διαθέσιμοι για συνεργασίες και υπεργολαβίες σε απαιτητικά projects.',
    },
    {
      icon: Users,
      title: 'Εταιρικές Συνεργασίες',
      description: 'Αναπτύσσουμε μακροχρόνιες συνεργασίες βασισμένες στην εμπιστοσύνη και την αξιοπιστία.',
    },
  ];

  return (
    <section id="partnerships" className="relative py-24 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Στρατηγικές Συνεργασίες
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Αναζητούμε συνεργασίες με παρόχους, αναδόχους και εταιρείες που επιθυμούν έναν αξιόπιστο συνεργάτη για την υλοποίηση τηλεπικοινωνιακών έργων
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {partnershipTypes.map((type, index) => (
            <div
              key={index}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 rounded-xl blur-lg group-hover:blur-xl transition-all duration-300"></div>
              <div className="relative bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 hover:border-cyan-500/50 transition-all duration-300 h-full">
                <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <type.icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{type.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{type.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 rounded-3xl blur-2xl"></div>
          <div className="relative bg-slate-800/80 backdrop-blur-lg border border-slate-700/50 rounded-3xl p-12">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Handshake className="text-white" size={40} />
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">
                Ανοιχτοί σε Νέες Συνεργασίες
              </h3>
              <p className="text-xl text-gray-300 leading-relaxed">
                Αναλαμβάνουμε έργα FTTH μεγάλης κλίμακας και υποστηρίζουμε απαιτητικές αναπτύξεις τηλεπικοινωνιακών υποδομών σε όλη την Ελλάδα. Η εξειδίκευσή μας, η επιχειρησιακή μας ικανότητα και η αξιοπιστία μας, μας καθιστούν ιδανικό συνεργάτη για μακροχρόνιες επαγγελματικές σχέσεις.
              </p>
              <p className="text-lg text-cyan-400 font-semibold">
                Επικοινωνήστε μαζί μας για να συζητήσουμε τις ανάγκες του επόμενου έργου σας
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
