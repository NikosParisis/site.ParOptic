import { Shield, Target, TrendingUp, Clock } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: Shield,
      title: 'Αξιοπιστία',
      description: 'Υψηλά standards ποιότητας σε κάθε έργο',
    },
    {
      icon: Target,
      title: 'Εξειδίκευση',
      description: 'Ειδικότητα σε FTTH και οπτικές ίνες',
    },
    {
      icon: TrendingUp,
      title: 'Κλιμακωσιμότητα',
      description: 'Ικανότητα ανάληψης μεγάλων projects',
    },
    {
      icon: Clock,
      title: 'Ταχύτητα',
      description: 'Άμεση ανταπόκριση και εκτέλεση',
    },
  ];

  return (
    <section id="about" className="relative py-24 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <div className="inline-flex items-center space-x-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full px-4 py-2 mb-6">
                <span className="text-cyan-400 font-semibold text-sm">ΕΤΑΙΡΙΚΟ ΠΡΟΦΙΛ</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
                Ο Συνεργάτης που Εμπιστεύονται<br />οι Μεγάλοι Πάροχοι
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mb-8"></div>
            </div>

            <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
              <p>
                Η ParOptic αποτελεί μια από τις κορυφαίες εταιρείες στον τομέα των τηλεπικοινωνιακών υποδομών στην Ελλάδα, με ισχυρή παρουσία σε έργα FTTH και οπτικών ινών. Διαθέτουμε την τεχνογνωσία, την εμπειρία και τη λειτουργική ικανότητα για να υποστηρίξουμε απαιτητικά projects μεγάλης κλίμακας.
              </p>
              <p>
                Η ParOptic διαθέτει εξειδικευμένα συνεργεία Γ' φάσης, ικανά να αναλάβουν απαιτητικές εργασίες πεδίου, μεγάλες οδεύσεις και σύνθετες παρεμβάσεις σε έργα FTTH, καλύπτοντας ακόμη και έργα υψηλής δυσκολίας και μεγάλων αποστάσεων.
              </p>
              <p>
                Με περισσότερους από 50 εξειδικευμένους τεχνικούς πεδίου και πάνω από 5000 ολοκληρωμένες εγκαταστάσεις, έχουμε αποδείξει την ικανότητά μας να παραδίδουμε έργα υψηλής ποιότητας, εντός χρονοδιαγραμμάτων και με ποσοστό επιτυχίας 98%.
              </p>
            </div>

            <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 rounded-xl px-6 py-4">
              <Shield className="text-cyan-400" size={32} />
              <div>
                <div className="text-3xl font-bold text-white">20+</div>
                <div className="text-cyan-400 font-semibold">Χρόνια Εμπειρίας</div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-3xl p-8 overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl flex items-center justify-center">
                  <img
                    src="/logo_colored.png"
                    alt="ParOptic"
                    className="w-48 h-auto opacity-80"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 hover:border-cyan-500/50 transition-all duration-300"
                >
                  <item.icon className="text-cyan-400 mb-3" size={28} />
                  <h4 className="text-white font-bold text-lg mb-2">{item.title}</h4>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
