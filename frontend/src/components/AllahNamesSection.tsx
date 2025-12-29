import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAPI } from '../api/hooks';
import { contentAPI } from '../api/services';

interface AllahName {
  id: number;
  arabic: string;
  transliteration: string;
  translation: string;
  meaning: string;
  explanation: string;
  number: number;
}

export const AllahNamesSection = () => {
  const [selectedName, setSelectedName] = useState<AllahName | null>(null);
  const { data: allahNames, loading, error } = useAPI(
    () => contentAPI.getAllahNames(),
    []
  );

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-6">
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
      <div className="max-w-7xl mx-auto p-6">
        <div className="text-center">
          <p className="text-red-400">Ката: {error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 relative z-10">
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl md:text-4xl font-bold text-center text-[#d4af37] mb-12 drop-shadow-lg"
      >
        Аллахтын 99 ысым сыпаттары 
      </motion.h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
        {allahNames && allahNames.map((item: any) => (
          <motion.div
            key={item.id}
            whileHover={{ scale: 1.03, translateY: -5 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setSelectedName(item)}
            className="glass-card p-6 cursor-pointer text-center border border-white/10 hover:border-[#d4af37]/50 transition-all duration-300"
          >
            <div className="text-3xl text-[#d4af37] mb-2 font-serif font-medium">{item.arabic}</div>
            <div className="text-[10px] text-white/60 font-bold uppercase tracking-widest leading-tight">
              {item.transliteration}
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedName && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
            onClick={() => setSelectedName(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              className="glass-card max-w-md w-full p-8 relative border border-[#d4af37]/40 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="absolute top-4 right-5 text-white/40 hover:text-[#d4af37] text-3xl transition-colors"
                onClick={() => setSelectedName(null)}
              >
                &times;
              </button>
              
              <div className="text-center">
                <div className="text-2xl text-[#d4af37]/70 font-bold mb-2">№{selectedName.number}</div>
                <div className="text-7xl text-[#d4af37] mb-6 font-serif leading-tight">
                  {selectedName.arabic}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2 tracking-wide">
                  {selectedName.transliteration}
                </h3>
                <p className="text-[#10b981] text-xl italic mb-6 font-medium">
                  "{selectedName.translation}"
                </p>
                
                <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent mx-auto mb-6"></div>
                
                <p className="text-white/90 leading-relaxed text-base text-left bg-white/5 p-5 rounded-2xl border-l-2 border-[#d4af37]/50 mb-4">
                  <span className="font-semibold text-[#d4af37]">Маани:</span> {selectedName.meaning}
                </p>
                
                <p className="text-white/80 leading-relaxed text-sm text-left bg-white/5 p-5 rounded-2xl border-l-2 border-[#10b981]/50 italic">
                  {selectedName.explanation}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};










