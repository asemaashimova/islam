import { motion } from "motion/react";
import { useAPI } from '../api/hooks';
import { contentAPI } from '../api/services';

interface Props {
  onSelectSurah: (id: number) => void;
}

export function SurahsSection({ onSelectSurah }: Props) {
  const { data: surahs, loading, error } = useAPI(
    () => contentAPI.getSurahs(),
    []
  );

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-10">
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
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-center">
          <p className="text-red-400">Ката: {error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl text-center text-[#d4af37] mb-6">
         114 Сүрө
      </h1>

      <div className="grid md:grid-cols-2 gap-4">
        {surahs?.map((s: any) => (
          <motion.button
            key={s.id}
            onClick={() => onSelectSurah(s.id)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="glass-card p-4 flex justify-between items-center rounded-xl text-white"
          >
            <div>
              <h2 className="text-lg text-[#d4af37]">{s.number}. {s.name}</h2>
              <p className="text-sm text-white/60">
                {s.english_name} • {s.verses} аят
              </p>
            </div>

            <span className="text-xl">➡</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
