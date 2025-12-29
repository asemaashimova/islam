import { useState } from 'react';
import { motion } from 'motion/react';
import { Sun, Moon, DollarSign, Home, Heart, Users } from 'lucide-react';

export function BasicsSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const basics = [
    {
      title: 'Намаз',
      icon: Sun,
      description: 'Күнүнө беш убак Аллах менен байланыш',
      details: 'Багымдат, Бешим, Аср, Шам, Куптан - ар бир намаз бизди Аллахка жакындатат',
      color: 'from-[#d4af37] to-[#f4d775]',
    },
    {
      title: 'Орозо',
      icon: Moon,
      description: 'Рамазан айында ороза кармоо',
      details: 'Тагдар ченемде кароо, көңүлдү тазалоо жана сабырдуулукту үйрөнүү',
      color: 'from-[#1e3a8a] to-[#3b82f6]',
    },
    {
      title: 'Зекет',
      icon: DollarSign,
      description: 'Байлыктын 2.5% кедейлерге берүү',
      details: 'Коомду тең салмактуу кылуу жана байлыкты тазалоо',
      color: 'from-[#0f766e] to-[#10b981]',
    },
    {
      title: 'Ажылык',
      icon: Home,
      description: 'Өмүрүндө бир жолу Меккеге барып, Каабаны  тавап кылуу',
      details: 'Дүйнөнүн бардык бурчтарынан мусулмандар бир жерге чогулуу',
      color: 'from-[#d4af37] to-[#0f766e]',
    },
    {
      title: 'Ахлак жана Адеп',
      icon: Heart,
      description: 'Жакшы мүнөз жана адамга мамиле',
      details: 'Чынчылдык, кечиримдүүлүк, мээримдүүлүк, сый-урмат',
      color: 'from-[#ec4899] to-[#f43f5e]',
    },
    {
      title: 'Жамаат',
      icon: Users,
      description: 'Мусулман умматы - бир туугандык',
      details: 'Бири-биринин камын көрүү, жардамдашуу жана биргелешип жакшылык кылуу',
      color: 'from-[#8b5cf6] to-[#a78bfa]',
    },
  ];

  return (
    <div className="py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="mb-4 bg-gradient-to-r from-[#d4af37] to-[#10b981] bg-clip-text text-transparent">
            Исламдын негиздери
          </h2>
          <p className="text-white/70 text-lg max-w-3xl mx-auto">
            Ислам беш багыт жана жакшы мүнөз-адептин үстүнө курулган
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {basics.map((basic, index) => {
            const Icon = basic.icon;
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={index}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="glass-card p-6 cursor-pointer group"
              >
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${basic.color} flex items-center justify-center mb-4`}
                >
                  <Icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-[#d4af37] mb-2">{basic.title}</h3>
                <p className="text-white/90">{basic.description}</p>

                {/* АЧЫЛУУЧУ БЛОК */}
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-3 bg-white/10 border border-white/20 rounded-xl"
                  >
                    <p className="text-white/70 text-sm leading-relaxed">
                      {basic.details}
                    </p>
                  </motion.div>
                )}

                <motion.div
                  className={`h-1 rounded-full bg-gradient-to-r ${basic.color} mt-4`}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

