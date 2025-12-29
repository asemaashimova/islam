import { Surah } from "../data/surahs";
import { motion } from "motion/react";

interface Props {
  surah: Surah;
  onBack: () => void;
}

export function SurahDetail({ surah, onBack }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto px-4 py-10"
    >
      <button
        onClick={onBack}
        className="mb-4 text-white/60 hover:text-white"
      >
        ← Артка кайтуу
      </button>

      <div className="glass-card p-6 rounded-2xl">
        <h1 className="text-3xl text-[#d4af37] mb-2">
          {surah.id}. {surah.name}
        </h1>

        <p className="text-white/70 mb-3">
          {surah.englishName} • {surah.verses} аят  
        </p>

        <p className="text-white/80 mb-6">{surah.summary}</p>

        <div className="space-y-4">
          <a
            href={surah.audio}
            target="_blank"
            className="block w-full text-center bg-[#0f766e] hover:bg-[#0d5f5a] py-3 rounded-xl text-white"
          >
            🔊 Угуу (Аудио)
          </a>

          <a
            href={surah.link}
            target="_blank"
            className="block w-full text-center bg-[#d4af37] hover:bg-[#b3902d] py-3 rounded-xl text-black"
          >
            📖 Толук окуу (quran.com)
          </a>
        </div>
      </div>
    </motion.div>
  );
}
