import { CheckCircle, Users, Award } from 'lucide-react';

export default function Stats() {
  const stats = [
    {
      icon: CheckCircle,
      value: '5000+',
      label: 'Ολοκληρωμένες Εγκαταστάσεις',
    },
    {
      icon: Users,
      value: '50+',
      label: 'Τεχνικοί Πεδίου',
    },
    {
      icon: Award,
      value: '98%',
      label: 'Ποσοστό Επιτυχίας',
    },
  ];

  return (
    <section className="relative py-16 -mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
              <div className="relative bg-slate-800/80 backdrop-blur-lg border border-slate-700/50 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-300">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center">
                      <stat.icon className="text-white" size={32} />
                    </div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-gray-400 font-medium">{stat.label}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
