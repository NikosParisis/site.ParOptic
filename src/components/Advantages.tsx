import { Users, Gauge, Rocket, Shield, Flame } from 'lucide-react';

export default function Advantages() {
  const advantages = [
    {
      icon: Users,
      title: 'Έμπειρες Ομάδες Πεδίου',
      description: 'Πιστοποιημένοι τεχνικοί με εξειδίκευση σε FTTH και οπτικές ίνες. Συνεχής εκπαίδευση και ενημέρωση στις νέες τεχνολογίες και πρακτικές του κλάδου.',
    },
    {
      icon: Gauge,
      title: 'Υψηλή Αποδοτικότητα & Αξιοπιστία',
      description: 'Ποσοστό επιτυχίας 98% σε όλα τα έργα μας. Συστηματική προσέγγιση και αυστηροί έλεγχοι ποιότητας για κάθε εγκατάσταση που υλοποιούμε.',
    },
    {
      icon: Rocket,
      title: 'Άμεση Ανάπτυξη',
      description: 'Ικανότητα γρήγορης κινητοποίησης συνεργείων σε όλη την Ελλάδα. Ευέλικτη οργάνωση που επιτρέπει την άμεση ανταπόκριση σε επείγουσες ανάγκες.',
    },
    {
      icon: Shield,
      title: 'Ποιοτικός Έλεγχος',
      description: 'Συστηματικός έλεγχος σε κάθε φάση του έργου. Χρήση σύγχρονου εξοπλισμού μέτρησης και τεκμηρίωση όλων των παραδοτέων για διασφάλιση αριστείας.',
    },
    {
      icon: Flame,
      title: 'Ευελιξία σε Απαιτητικά Έργα',
      description: 'Εμπειρία σε σύνθετα projects με δύσκολες συνθήκες. Ειδικά συνεργεία Γ\' φάσης για μεγάλες οδεύσεις και παρεμβάσεις υψηλής τεχνικής δυσκολίας.',
    },
  ];

  return (
    <section id="advantages" className="relative py-24 bg-slate-900">
      <div className="absolute inset-0 bg-[url('/black_bg.png')] bg-cover bg-center opacity-5"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Γιατί να Επιλέξετε την ParOptic
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Συνδυάζουμε εμπειρία, τεχνογνωσία και αφοσίωση για να προσφέρουμε λύσεις υψηλών προδιαγραφών
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.slice(0, 3).map((advantage, index) => (
            <div
              key={index}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
              <div className="relative bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 hover:border-cyan-500/50 hover:bg-slate-800/80 transition-all duration-300 h-full">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <advantage.icon className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{advantage.title}</h3>
                <p className="text-gray-400 leading-relaxed">{advantage.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 max-w-5xl mx-auto">
          {advantages.slice(3).map((advantage, index) => (
            <div
              key={index + 3}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
              <div className="relative bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 hover:border-cyan-500/50 hover:bg-slate-800/80 transition-all duration-300 h-full">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <advantage.icon className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{advantage.title}</h3>
                <p className="text-gray-400 leading-relaxed">{advantage.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
