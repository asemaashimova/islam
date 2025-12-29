import { motion } from 'motion/react';
import { ArrowLeft, MapPin, Calendar, BookOpen, Sparkles, Star, Award } from 'lucide-react';
import { Prophet } from '../data/prophets';

interface ProphetDetailProps {
  prophet: Prophet;
  onBack: () => void;
}

export function ProphetDetail({ prophet, onBack }: ProphetDetailProps) {
  return (
    <div className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Back button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-[#d4af37] hover:text-[#f4d775] transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Артка</span>
        </motion.button>

        {/* Header card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 mb-8 border-2 border-[#d4af37]/30"
        >
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-[#d4af37] to-[#0f766e] flex items-center justify-center glow-gold flex-shrink-0"
            >
              <span className="text-5xl md:text-6xl">☪</span>
            </motion.div>

            <div className="flex-1">
              <h1 className="mb-3 bg-gradient-to-r from-[#d4af37] to-[#10b981] bg-clip-text text-transparent">
                {prophet.name}
              </h1>
              <p className="text-2xl text-[#d4af37] mb-4 arabic-text">{prophet.arabicName}</p>
              <p className="text-xl text-white/90 mb-4">{prophet.title}</p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 text-white/70">
                  <Calendar className="w-5 h-5 text-[#10b981]" />
                  <div>
                    <p className="text-xs text-white/50">Доору</p>
                    <p className="text-sm">{prophet.period}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-white/70">
                  <MapPin className="w-5 h-5 text-[#10b981]" />
                  <div>
                    <p className="text-xs text-white/50">Жер</p>
                    <p className="text-sm">{prophet.location}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Full biography */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-8 mb-8"
        >
          <h2 className="text-[#d4af37] mb-4 flex items-center gap-2">
            <BookOpen className="w-6 h-6" />
            <span>Өмүр баяны</span>
          </h2>
          <p className="text-white/80 leading-relaxed mb-6">{prophet.fullBiography}</p>
          
          <div className="bg-white/5 border border-[#10b981]/20 rounded-xl p-4">
            <p className="text-sm text-[#10b981]">Жиберилген элдер:</p>
            <p className="text-white/80">{prophet.peopleToWhomSent}</p>
          </div>

          {prophet.lifespan && (
            <div className="mt-4 bg-white/5 border border-[#d4af37]/20 rounded-xl p-4">
              <p className="text-sm text-[#d4af37]">Өмүр узактыгы:</p>
              <p className="text-white/80">{prophet.lifespan}</p>
            </div>
          )}
        </motion.div>

        {/* Major events */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-8 mb-8"
        >
          <h2 className="text-[#d4af37] mb-6 flex items-center gap-2">
            <Star className="w-6 h-6" />
            <span>Негизги окуялар</span>
          </h2>
          <div className="space-y-3">
            {prophet.majorEvents.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.05 }}
                className="flex items-start gap-3 p-4 bg-white/5 rounded-lg border border-[#d4af37]/10 hover:border-[#d4af37]/30 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#d4af37] to-[#0f766e] flex items-center justify-center flex-shrink-0">
                  <span className="text-sm">{index + 1}</span>
                </div>
                <p className="text-white/90 pt-1">{event}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Miracles */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-8 mb-8"
        >
          <h2 className="text-[#d4af37] mb-6 flex items-center gap-2">
            <Sparkles className="w-6 h-6" />
            <span>Мөөжүзөттөр</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {prophet.miracles.map((miracle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.05 }}
                whileHover={{ scale: 1.03 }}
                className="p-4 bg-gradient-to-br from-[#10b981]/10 to-[#0f766e]/10 border border-[#10b981]/20 rounded-xl hover:border-[#10b981] transition-colors"
              >
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-[#10b981] flex-shrink-0 mt-1" />
                  <p className="text-white/90">{miracle}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Teachings */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-8 mb-8"
        >
          <h2 className="text-[#d4af37] mb-6 flex items-center gap-2">
            <Award className="w-6 h-6" />
            <span>Үйрөткөн сабактары</span>
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {prophet.teachings.map((teaching, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                className="p-4 bg-white/5 border border-[#d4af37]/20 rounded-xl hover:border-[#d4af37] transition-colors text-center"
              >
                <p className="text-white/90">{teaching}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Lesson highlight */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card p-8 border-2 border-[#10b981]/30 text-center"
        >
          <h3 className="text-[#10b981] mb-4">Негизги сабак:</h3>
          <p className="text-xl text-white/90 italic">{prophet.lesson}</p>
        </motion.div>
      </div>
    </div>
  );
}
