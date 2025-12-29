import { motion } from 'motion/react';
import { Check, Lock, Star } from 'lucide-react';

interface JourneySectionProps {
  userLevel?: number;
}

export function JourneySection({ userLevel = 1 }: JourneySectionProps) {
  const levels = [
    {
      level: 1,
      title: 'Таанышуу',
      description: 'Исламдын негиздери менен таанышуу',
      tasks: ['Шахададын маанисин түшүнүү', 'Таухид тууралуу билүү', 'Беш багананы билүү'],
      icon: '🌱',
    },
    {
      level: 2,
      title: 'Үйрөнүү',
      description: 'Намаз жана ибадаттар',
      tasks: ['Намаз окууну үйрөнүү', 'Абдест алуу', 'Дуба үйрөнүү'],
      icon: '📖',
    },
    {
      level: 3,
      title: 'Амалга ашыруу',
      description: 'Күндөлүк амалдарды аткаруу',
      tasks: ['Беш убак намаз', 'Куран окуу', 'Зикр кылуу'],
      icon: '🕌',
    },
    {
      level: 4,
      title: 'Терең билим',
      description: 'Пайгамбарлар тарыхы жана сабактары',
      tasks: ['Пайгамбарлардын өмүрү', 'Сахих хадистер', 'Сиира окуу'],
      icon: '📚',
    },
    {
      level: 5,
      title: 'Коомчулук',
      description: 'Коом үчүн кызмат кылуу',
      tasks: ['Садака берүү', 'Жардамдашуу', 'Даават кылуу'],
      icon: '🤲',
    },
    {
      level: 6,
      title: 'Руханий өсүү',
      description: 'Ахлак жана нафс тарбиясы',
      tasks: ['Мүнөздү жакшыртуу', 'Сабырдуулук', 'Кечиримдүүлүк'],
      icon: '✨',
    },
    {
      level: 7,
      title: 'Жетилүү',
      description: 'Камил иман',
      tasks: ['Ихлас', 'Таваккул', 'Ризада болуу'],
      icon: '🌟',
    },
  ];

  return (
    <div className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="mb-4 bg-gradient-to-r from-[#d4af37] to-[#10b981] bg-clip-text text-transparent">
            Ыйман Жолунда
          </h2>
          <p className="text-white/70 text-lg">
            Руханий деңгээлиңизди өркүндөтүү - 7 этап
          </p>
          
          {/* Progress overview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-6 mt-8"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-white/70">Сиздин деңгээлиңиз:</span>
              <span className="text-2xl text-[#d4af37]">
                {userLevel} / {levels.length}
              </span>
            </div>
            <div className="h-3 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#d4af37] to-[#10b981] glow-gold"
                initial={{ width: 0 }}
                whileInView={{ width: `${(userLevel / levels.length) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Levels */}
        <div className="space-y-6">
          {levels.map((level, index) => {
            const isUnlocked = level.level <= userLevel;
            const isCurrent = level.level === userLevel;
            
            return (
              <motion.div
                key={level.level}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <motion.div
                  className={`glass-card p-6 ${
                    isCurrent ? 'border-2 border-[#d4af37] glow-gold' : 
                    isUnlocked ? 'border border-[#10b981]/30' : 
                    'border border-white/10 opacity-60'
                  }`}
                  whileHover={isUnlocked ? { scale: 1.02 } : {}}
                >
                  <div className="flex gap-6">
                    {/* Level indicator */}
                    <div className="flex flex-col items-center gap-2">
                      <motion.div
                        className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl ${
                          isUnlocked
                            ? 'bg-gradient-to-br from-[#d4af37] to-[#0f766e] glow-gold'
                            : 'bg-white/10'
                        }`}
                        whileHover={isUnlocked ? { scale: 1.1, rotate: 10 } : {}}
                      >
                        {isUnlocked ? level.icon : <Lock className="w-6 h-6 text-white/40" />}
                      </motion.div>
                      <span className={`text-sm ${isUnlocked ? 'text-[#d4af37]' : 'text-white/40'}`}>
                        {level.level}-деңгээл
                      </span>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className={isUnlocked ? 'text-[#d4af37]' : 'text-white/40'}>
                          {level.title}
                        </h3>
                        {isCurrent && (
                          <motion.span
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="px-3 py-1 text-xs bg-[#d4af37] text-white rounded-full"
                          >
                            Учурдагы
                          </motion.span>
                        )}
                        {isUnlocked && !isCurrent && (
                          <Star className="w-5 h-5 text-[#10b981]" />
                        )}
                      </div>
                      
                      <p className={`mb-4 ${isUnlocked ? 'text-white/70' : 'text-white/40'}`}>
                        {level.description}
                      </p>

                      {/* Tasks */}
                      <div className="space-y-2">
                        {level.tasks.map((task, taskIndex) => (
                          <motion.div
                            key={taskIndex}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 + taskIndex * 0.05 }}
                            className={`flex items-center gap-2 text-sm ${
                              isUnlocked ? 'text-white/80' : 'text-white/30'
                            }`}
                          >
                            {isUnlocked ? (
                              <Check className="w-4 h-4 text-[#10b981] flex-shrink-0" />
                            ) : (
                              <div className="w-4 h-4 rounded-full border border-white/20 flex-shrink-0" />
                            )}
                            <span>{task}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Motivational quote */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 glass-card p-8 border-2 border-[#10b981]/30 text-center"
        >
          <p className="text-[#10b981] text-xl mb-2">
            "Алла тааланын жолунда бир кадам басышың - миң рет табынуудан артык"
          </p>
          <p className="text-white/60">
            Ар бир деңгээл сизди Аллахка жакындатат
          </p>
        </motion.div>
      </div>
    </div>
  );
}
