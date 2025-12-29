import { motion } from 'motion/react';
import { User, Calendar, MapPin, Book, ChevronRight } from 'lucide-react';
import { useAPI } from '../api/hooks';
import { contentAPI } from '../api/services';

interface ProphetsSectionProps {
  onSelectProphet?: (prophetId: number) => void;
}

export function ProphetsSection({ onSelectProphet }: ProphetsSectionProps) {
  const { data: prophets, loading, error } = useAPI(
    () => contentAPI.getProphets(),
    []
  );

  if (loading) {
    return (
      <div className="py-20 px-4">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-emerald-600 mx-auto"></div>
            <p className="mt-4 text-gray-300">Жүктөлүүдө...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-red-400">Ката: {error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="mb-4 bg-gradient-to-r from-[#d4af37] to-[#10b981] bg-clip-text text-transparent">
            Пайгамбарлардын тарыхы
          </h2>
          <p className="text-white/70 text-lg max-w-3xl mx-auto">
            Адам алейхиссаламдан баштап, Мухаммад саллаллаху алейхи васалламга чейин - 
            бардык пайгамбарлар бир үндөштүктү жеткирген: Ла илаха иллаллах
          </p>
        </motion.div>

        {/* Prophets grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {prophets?.map((prophet: any, index: number) => (
            <motion.div
              key={prophet.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <motion.div
                whileHover={{ scale: 1.03, y: -5 }}
                onClick={() => onSelectProphet?.(prophet.id)}
                className="glass-card p-6 cursor-pointer group h-full"
              >
                <div className="flex items-start gap-4 mb-4">
                  {/* Icon and number */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#d4af37] to-[#0f766e] flex items-center justify-center glow-gold group-hover:scale-110 transition-transform flex-shrink-0">
                      <User className="w-8 h-8 text-white" />
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-[#d4af37] text-sm">
                      {prophet.id}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-[#d4af37] mb-1">{prophet.name}</h3>
                    <p className="text-white/90 text-sm mb-2">{prophet.title}</p>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-white/70 text-sm">
                    <Calendar className="w-4 h-4 text-[#10b981]" />
                    <span>{prophet.period}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/70 text-sm">
                    <MapPin className="w-4 h-4 text-[#10b981]" />
                    <span>{prophet.location}</span>
                  </div>
                </div>

                <p className="text-white/70 text-sm mb-4 line-clamp-2">{prophet.description}</p>

                <div className="flex items-start gap-2 bg-white/5 border border-[#d4af37]/20 rounded-lg p-3 mb-4">
                  <Book className="w-4 h-4 text-[#d4af37] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-[#d4af37]">Сабак:</p>
                    <p className="text-white/80 text-sm">{prophet.lesson}</p>
                  </div>
                </div>

                {/* Read more button */}
                <div className="flex items-center justify-between text-[#10b981] group-hover:text-[#d4af37] transition-colors">
                  <span className="text-sm">Толук окуу</span>
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom info */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 glass-card p-8 text-center border-2 border-[#10b981]/30"
        >
          <p className="text-[#10b981] text-xl mb-2">
            Баарына салават айтабыз
          </p>
          <p className="text-white/70">
            Аллах бардык пайгамбарларга жана расулдарга салават жана салам айтсын. 
            Алар бизге Туура жолду көрсөткөн - ал Аллахка берилгендик жолу.
          </p>
        </motion.div>
      </div>
    </div>
  );
}