import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Book } from 'lucide-react';

export default function HomePage() {
  const [surahs, setSurahs] = useState([]);
  const [openIndex, setOpenIndex] = useState(null);

  // JSON файлын жүктөө (мисал үчүн 3 сүрө)
  useEffect(() => {
    // Сиз бул файлын public/quran/surahs.json кылып толуктап аласыз
    const sampleData = [
      { number: 1, name: "Al-Fatihah", translation: "Баштоо сүрөсү", audio: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3" },
      { number: 2, name: "Al-Baqarah", translation: "Сыйынуу сүрөсү", audio: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/2.mp3" },
      { number: 3, name: "Al-Imran", translation: "Ибрахим сүрөсү", audio: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/3.mp3" }
    ];
    setSurahs(sampleData);
  }, []);

  if (surahs.length === 0) return <p className="text-white text-center mt-10">Жүктөлүүдө...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1e3a8a] to-[#3b82f6] text-white">
      
      {/* Башкы бет шапкасы */}
      <header className="py-16 text-center">
        <h1 className="text-5xl font-bold mb-4">Исламдын негиздери</h1>
        <p className="text-white/70 text-lg max-w-3xl mx-auto">
          Бул жерде 114 сүрө жана алардын аудио жана тексттик мазмуну бар
        </p>
      </header>

      {/* 114 Сүрөлөр секциясы */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <h2 className="text-3xl font-semibold mb-8 text-center text-yellow-400">
          114 Сүрөлөр
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {surahs.map((s, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={index}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                whileHover={{ scale: 1.03 }}
                className="glass-card p-6 cursor-pointer group rounded-2xl bg-white/10 border border-white/20 shadow-lg"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Book className="w-8 h-8 text-yellow-400" />
                  <h3 className="text-white font-semibold">{s.number}. {s.name}</h3>
                </div>
                <p className="text-white/70">{s.translation}</p>

                {/* Ачылуучу блок */}
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-4 bg-white/10 border border-white/20 rounded-xl"
                  >
                    <p className="text-white/80 mb-3">{s.translation}</p>
                    <audio controls className="w-full rounded-lg">
                      <source src={s.audio} type="audio/mpeg" />
                    </audio>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
