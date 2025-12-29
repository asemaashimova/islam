import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Users, Compass, BookMarked, User, Menu, X, Brain, Heart, Hash, Clock, Star, Video, Image as ImageIcon, BookText } from 'lucide-react';

interface NavProps {
  currentSection: string;
  onNavigate: (section: string) => void;
}

export function Navigation({ currentSection, onNavigate }: NavProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Башкы', icon: BookOpen },
    { id: 'prophets', label: 'Пайгамбарлар', icon: Users },
    { id: 'basics', label: 'Негиздер', icon: Compass },
    { id: 'journey', label: 'Ыйман Жолу', icon: BookMarked },
    { id: 'quiz', label: 'Тест', icon: Brain },
    { id: 'motivation', label: 'Мотивация', icon: Heart },
    { id: 'profile', label: 'Профиль', icon: User },
    { id: '114', label: '114 сүрөөлөр', icon: Hash },
    { id: 'api-prayers', label: 'Намаз убактылары', icon: Clock },
    { id: 'api-allah-names', label: '99 Ысым', icon: Star },
    { id: 'api-videos', label: 'Видеолор', icon: Video },
    { id: 'api-gallery', label: 'Галерея', icon: ImageIcon },
    { id: 'api-hadiths', label: 'Хадистер', icon: BookText },
  ];

  return (
    <>
      {/* Desktop Navigation */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-0 left-0 right-0 z-50 hidden lg:block"
      >
        <div className="max-w-[1400px] mx-auto px-6 py-6">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 px-8 py-3 rounded-[40px] shadow-2xl">
            <div className="flex items-center justify-between">
              
              <motion.div 
                className="flex items-center gap-4 cursor-pointer" 
                whileHover={{ scale: 1.02 }}
                onClick={() => onNavigate('home')}
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#facc15] to-[#10b981] flex items-center justify-center shadow-[0_0_20px_rgba(250,204,21,0.4)]">
                  <span className="text-2xl text-white">☪</span>
                </div>
                <div>
                  <h3 className="text-[#facc15] font-bold text-xl leading-tight">Ыйман Нуру</h3>
                  <p className="text-[10px] text-white/50 uppercase tracking-widest">Руханий жол</p>
                </div>
              </motion.div>

              <div className="flex items-center gap-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentSection === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      onClick={() => onNavigate(item.id)}
                      className={`px-4 py-2.5 rounded-2xl flex items-center gap-2 transition-all duration-300 text-[13px] font-medium ${
                        isActive
                          ? 'bg-gradient-to-r from-[#d4af37] to-[#5a8a5a] text-white shadow-lg'
                          : 'text-white/70 hover:text-white hover:bg-white/5'
                      }`}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-white/60'}`} />
                      <span>{item.label}</span>
                    </motion.button>
                  );
                })}
              </div>

            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Navigation */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-0 left-0 right-0 z-50 lg:hidden px-4 py-4"
      >
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 px-5 py-3 flex items-center justify-between rounded-3xl shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#facc15] to-[#10b981] flex items-center justify-center">
              <span className="text-xl text-white">☪</span>
            </div>
            <h3 className="text-[#facc15] font-bold">Ыйман Нуру</h3>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-white bg-white/5 rounded-xl border border-white/10"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              className="mt-3"
            >
              <div className="bg-[#0f172a]/90 backdrop-blur-2xl border border-white/10 p-4 grid grid-cols-2 gap-2 rounded-3xl shadow-2xl">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        onNavigate(item.id);
                        setIsOpen(false);
                      }}
                      className={`flex flex-col items-center justify-center p-4 rounded-2xl transition-all ${
                        isActive
                          ? 'bg-gradient-to-br from-[#d4af37] to-[#0f766e] text-white'
                          : 'bg-white/5 text-white/60 hover:bg-white/10'
                      }`}
                    >
                      <Icon className="w-6 h-6 mb-2" />
                      <span className="text-[11px] text-center leading-tight">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
