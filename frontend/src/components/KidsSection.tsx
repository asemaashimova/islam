import React from 'react';
import { motion } from 'framer-motion';
import { Play, Baby, Star } from 'lucide-react';

const kidsVideos = [
  {
    id: 1,
    title: "Иман негиздери - Балдар үчүн",
    youtubeId: "vBEn-60jN90", // YouTube ID
    category: "Тарбия",
  },
  {
    id: 2,
    title: "Адептүүлүк сабагы",
    youtubeId: "JmD80S972Yw",
    category: "Адеп",
  },
  {
    id: 3,
    title: "Күнүмдүк дубалар",
    youtubeId: "uL0y-T0I5iE",
    category: "Дуба",
  }
];

export const KidsSection: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center items-center gap-3 mb-4">
            <Baby className="text-yellow-400" size={40} />
            <h1 className="text-5xl font-bold text-white">Балдар үчүн</h1>
          </div>
          <p className="text-slate-400">Кичинекей досторубуз үчүн пайдалуу видеолор</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {kidsVideos.map((video) => (
            <motion.div
              key={video.id}
              whileHover={{ scale: 1.02 }}
              className="bg-slate-900/50 border border-white/10 rounded-[2rem] overflow-hidden p-4"
            >
              <h3 className="text-xl font-bold text-yellow-400 mb-4 px-2">
                {video.id}. {video.title}
              </h3>
              
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${video.youtubeId}`}
                  title={video.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              
              <div className="mt-4 flex justify-between items-center px-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                  Тема: {video.category}
                </span>
                <Star className="text-yellow-500" size={16} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};