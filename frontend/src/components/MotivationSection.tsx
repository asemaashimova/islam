import { motion } from 'motion/react';
import { Heart, BookOpen, Sparkles } from 'lucide-react';
import { useAPI } from '../api/hooks';
import { contentAPI } from '../api/services';
import { useState } from 'react';

export function MotivationSection() {
  const [selectedCategory, setSelectedCategory] = useState('Бардыгы');
  const { data: hadiths, loading, error } = useAPI(
    () => contentAPI.getHadiths(),
    []
  );
  
  const categories = ['Бардыгы', 'faith', 'worship', 'knowledge', 'character', 'charity', 'patience'];
  const categoryLabels: { [key: string]: string } = {
    'Бардыгы': 'Бардыгы',
    'faith': 'Ыйман',
    'worship': 'Ибадат',
    'knowledge': 'Илим',
    'character': 'Мүнөз',
    'charity': 'Садака',
    'patience': 'Сабыр'
  };
  
  const filteredHadiths = selectedCategory === 'Бардыгы' 
    ? hadiths 
    : hadiths?.filter((h: any) => h.category === selectedCategory);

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
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-red-400">Ката: {error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring" }}
            className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#d4af37] to-[#0f766e] flex items-center justify-center glow-gold"
          >
            <Heart className="w-10 h-10 text-white" />
          </motion.div>
          
          <h2 className="mb-4 bg-gradient-to-r from-[#d4af37] to-[#10b981] bg-clip-text text-transparent">
            Мотивация жана Хадистер
          </h2>
          <p className="text-white/70 text-lg max-w-3xl mx-auto">
            Пайгамбарыбыз Мухаммад ﷺ дан чыккан даналык сөздөр - 
            күндөлүк жашоону жарыктандыруучу нур
          </p>
        </motion.div>

        {/* Category filters */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="glass-card p-4">
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((category, index) => (
                <motion.button
                  key={category}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-xl transition-all ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-[#d4af37] to-[#0f766e] text-white glow-gold'
                      : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
                  }`}
                >
                  {categoryLabels[category] || category}
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Hadiths grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredHadiths?.map((hadith: any, index: number) => (
            <motion.div
              key={hadith.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              layout
            >
              <motion.div
                whileHover={{ scale: 1.03, y: -5 }}
                className="glass-card p-6 h-full cursor-pointer group"
              >
                {/* Category badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="px-3 py-1 bg-[#10b981]/20 border border-[#10b981]/30 rounded-full text-[#10b981] text-sm">
                    {categoryLabels[hadith.category] || hadith.category}
                  </div>
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <BookOpen className="w-5 h-5 text-[#d4af37]" />
                  </motion.div>
                </div>

                {/* Arabic text */}
                <div className="mb-4 p-4 bg-white/5 rounded-xl border border-[#d4af37]/20">
                  <p className="text-xl text-[#d4af37] text-right leading-relaxed arabic-text">
                    {hadith.arabic_text}
                  </p>
                </div>

                {/* Translation */}
                <p className="text-white/90 mb-4 leading-relaxed">
                  {hadith.translation}
                </p>

                {/* Explanation */}
                {hadith.explanation && (
                  <div className="mb-4 p-4 bg-gradient-to-br from-[#10b981]/10 to-[#0f766e]/10 rounded-xl border border-[#10b981]/20">
                    <div className="flex items-start gap-2">
                      <Sparkles className="w-5 h-5 text-[#10b981] flex-shrink-0 mt-0.5" />
                      <p className="text-white/80 text-sm italic">
                        {hadith.explanation}
                      </p>
                    </div>
                  </div>
                )}

                {/* Source */}
                <p className="text-xs text-white/50 text-right">
                  {hadith.source} {hadith.reference && `(${hadith.reference})`}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom quote */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 glass-card p-8 border-2 border-[#d4af37]/30 text-center"
        >
          <div className="max-w-3xl mx-auto">
            <p className="text-2xl text-[#d4af37] mb-4">
              "Эң жакшы сөз - Аллахтын китеби, эң жакшы жол - Мухаммад ﷺ дин жолу"
            </p>
            <p className="text-white/70">
              Күн сайын бир хадис окуп, аны жашооңдо колдонгон. Бул сенин иманыңды бекемдейт.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
