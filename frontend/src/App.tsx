import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; 

// Компоненттерди импорттоо
import { IslamicPattern } from './components/IslamicPattern.jsx';
import { Navigation } from './components/Navigation.jsx';
import { Hero } from './components/Hero.jsx';
import { IslamSection } from './components/IslamSection.jsx';
import { ProphetsSection } from './components/ProphetsSection.jsx';
import { ProphetDetail } from './components/ProphetDetail.jsx';
import { BasicsSection } from './components/BasicsSection.jsx';
import { JourneySection } from './components/JourneySection.jsx';
import { StoriesSection } from './components/StoriesSection.jsx';
import { ProfileSection } from './components/ProfileSection.jsx';
import { QuizSection } from './components/QuizSection.jsx';
import { MotivationSection } from './components/MotivationSection.jsx';
import { SurahsSection } from "./components/SurahsSection.jsx";
import { SurahDetail } from "./components/SurahDetail.jsx";
import AalymdarSabagy from './components/AalymdarSabagy.jsx'; 
import { AllahNamesSection } from './components/AllahNamesSection.jsx';
import { PrayerTimesSection } from './components/PrayerTrackerSection.jsx'; 

// Жаңы беттер - API менен иштөө
import PrayerTimesPage from './components/PrayerTimesPage';
import AllahNamesPage from './components/AllahNamesPage';
import VideosPage from './components/VideosPage';
import GalleryPage from './components/GalleryPage';
import HadithsPage from './components/HadithsPage';

// Маалыматтар
import { surahs } from "./data/surahs.js";
import { prophets } from './data/prophets.js';

export default function App() {
  const [currentSection, setCurrentSection] = useState('home');
  const [selectedProphetId, setSelectedProphetId] = useState(null);
  const [selectedSurahId, setSelectedSurahId] = useState(null);

  // Функциялар
  const handleProphetSelect = (prophetId: any) => {
    setSelectedProphetId(prophetId);
    setCurrentSection('prophet-detail');
  };

  const handleBackFromProphet = () => {
    setSelectedProphetId(null);
    setCurrentSection('prophets');
  };

  const handleSurahSelect = (id: any) => {
    setSelectedSurahId(id);
    setCurrentSection("surah-detail");
  };

  const handleBackFromSurah = () => {
    setSelectedSurahId(null);
    setCurrentSection("114"); 
  };

  const renderSection = () => {
    // 1. Деталдуу баракчалар (Prophet же Surah)
    if (currentSection === 'prophet-detail' && selectedProphetId) {
      const prophet = prophets.find(p => p.id === selectedProphetId);
      return prophet ? <ProphetDetail prophet={prophet} onBack={handleBackFromProphet} /> : <Hero />;
    }

    if (currentSection === "surah-detail" && selectedSurahId !== null) {
      const surah = surahs.find(s => s.id === selectedSurahId);
      return surah ? <SurahDetail surah={surah} onBack={handleBackFromSurah} /> : <Hero />;
    }

    // 2. Негизги бөлүмдөр
    switch (currentSection) {
      case 'home':
        return (
          <>
            <Hero />
            <div id="islam-section">
              <IslamSection />
            </div>
          </>
        );
      case 'prophets': return <ProphetsSection onSelectProphet={handleProphetSelect} />;
      case 'basics': return <BasicsSection />;
      case 'journey': return <JourneySection userLevel={3} />;
      case 'scholars': return <AalymdarSabagy />;
      case 'quiz': return <QuizSection />;
      case 'motivation': return <MotivationSection />;
      case 'stories': return <AllahNamesSection />;
      case '114': return <SurahsSection onSelectSurah={handleSurahSelect} />;
      case 'profile': return <ProfileSection />;
      case 'prayer-times': return <PrayerTimesSection />;
      
      // Жаңы API беттер
      case 'api-prayers': return <PrayerTimesPage />;
      case 'api-allah-names': return <AllahNamesPage />;
      case 'api-videos': return <VideosPage />;
      case 'api-gallery': return <GalleryPage />;
      case 'api-hadiths': return <HadithsPage />;
      
      default: return <Hero />;
    }
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-[#050b1a] text-white">
      <IslamicPattern />
      
      {/* Навигация */}
      <Navigation currentSection={currentSection} onNavigate={(section) => {
          setCurrentSection(section);
          window.scrollTo(0, 0); // Бөлүм алмашса башына чыгат
      }} />

      <main className="pt-20 md:pt-24 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSection + (selectedProphetId || selectedSurahId || "")}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {renderSection()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-12 px-4 border-t border-white/5 bg-[#050b1a]">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white/5 backdrop-blur-md p-8 border border-white/10 rounded-3xl">
            <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
              
              {/* Logo & Slogan */}
              <div className="space-y-4">
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#d4af37] to-[#0f766e] flex items-center justify-center shadow-lg">
                    <span className="text-2xl">☪</span>
                  </div>
                  <h3 className="text-[#d4af37] font-bold text-xl">Ыйман Нуру</h3>
                </div>
                <p className="text-white/60 text-sm italic leading-relaxed">
                  "Руханий билимге жана ыйман жолуна саякат"
                </p>
              </div>

              {/* Sections Links */}
              <div>
                <h4 className="text-[#d4af37] font-semibold mb-6 underline decoration-[#d4af37]/20 underline-offset-8">Бөлүмдөр</h4>
                <div className="grid grid-cols-2 gap-3 text-white/60 text-sm">
                  <p onClick={() => setCurrentSection('home')} className="hover:text-[#d4af37] cursor-pointer transition-colors">Башкы бет</p>
                  <p onClick={() => setCurrentSection('prophets')} className="hover:text-[#d4af37] cursor-pointer transition-colors">Пайгамбарлар</p>
                  <p onClick={() => setCurrentSection('api-prayers')} className="hover:text-[#d4af37] cursor-pointer transition-colors">Намаз убактылары</p>
                  <p onClick={() => setCurrentSection('basics')} className="hover:text-[#d4af37] cursor-pointer transition-colors">Негиздер</p>
                  <p onClick={() => setCurrentSection('journey')} className="hover:text-[#d4af37] cursor-pointer transition-colors">Иман жолу</p>
                  <p onClick={() => setCurrentSection('quiz')} className="hover:text-[#d4af37] cursor-pointer transition-colors">Тест</p>
                  <p onClick={() => setCurrentSection('114')} className="hover:text-[#d4af37] cursor-pointer transition-colors">114 сүрөө</p>
                  <p onClick={() => setCurrentSection('api-allah-names')} className="hover:text-[#d4af37] cursor-pointer transition-colors">99 Ысым</p>
                  <p onClick={() => setCurrentSection('api-videos')} className="hover:text-[#d4af37] cursor-pointer transition-colors">Видеолор</p>
                  <p onClick={() => setCurrentSection('api-gallery')} className="hover:text-[#d4af37] cursor-pointer transition-colors">Галерея</p>
                  <p onClick={() => setCurrentSection('api-hadiths')} className="hover:text-[#d4af37] cursor-pointer transition-colors">Хадистер</p>
                </div>
              </div>

              {/* Contact Info */}
              <div>
                <h4 className="text-[#d4af37] font-semibold mb-6 underline decoration-[#d4af37]/20 underline-offset-8">Байланыш</h4>
                <div className="space-y-4 text-sm">
                  <div>
                    <p className="text-white/40 text-[10px] uppercase">Электрондук почта</p>
                    <p className="text-[#d4af37]">info@yimannuru.kg</p>
                  </div>
                  <div>
                    <p className="text-white/40 text-[10px] uppercase">Instagram</p>
                    <p className="text-[#d4af37]">iman_nuru__kg</p>
                  </div>
                </div>
              </div>

            </div>

            <div className="mt-12 pt-8 border-t border-white/10 text-center">
              <p className="text-white/30 text-[10px] tracking-widest uppercase">© 2025 ЫЙМАН НУРУ МЕДИА ПОРТАЛЫ</p>
              <p className="mt-4 text-[#d4af37] text-2xl opacity-60 font-serif">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
