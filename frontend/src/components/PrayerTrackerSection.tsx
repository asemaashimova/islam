// import React, { useState, useEffect } from 'react';
// import { motion } from 'framer-motion';
// import { Clock, MapPin, Calendar, ChevronDown } from 'lucide-react';
// import { DailyPrayerTimes } from '../types/prayer';
// import { 
//   getPrayerTimesByCity, 
//   getPrayerTimesByCoordinates,
//   getUserLocation,
//   formatTime,
//   getNextPrayer,
//   getTimeUntilNextPrayer
// } from '../utils/prayerUtils';
// import { kyrgyzstanCities, prayerNames } from '../data/prayerData';

// export const PrayerTimesSection: React.FC = () => {
//   const [prayerTimes, setPrayerTimes] = useState<DailyPrayerTimes | null>(null);
//   const [selectedCity, setSelectedCity] = useState('Bishkek');
//   const [loading, setLoading] = useState(true);
//   const [showCitySelector, setShowCitySelector] = useState(false);
//   const [nextPrayer, setNextPrayer] = useState<string | null>(null);

//   useEffect(() => {
//     loadPrayerTimes();
//     const interval = setInterval(() => {
//       if (prayerTimes) {
//         setNextPrayer(getNextPrayer(prayerTimes.timings));
//       }
//     }, 60000);

//     return () => clearInterval(interval);
//   }, [selectedCity]);

//   const loadPrayerTimes = async () => {
//     setLoading(true);
//     try {
//       const savedCity = localStorage.getItem('selectedCity');
//       const cityToUse = savedCity || selectedCity;

//       const times = await getPrayerTimesByCity(cityToUse, 'Kyrgyzstan');
//       if (times) {
//         setPrayerTimes(times);
//         setNextPrayer(getNextPrayer(times.timings));
//       }
//     } catch (error) {
//       console.error('Намаз убактыларын жүктөөдө ката:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCityChange = (cityNameEn: string) => {
//     setSelectedCity(cityNameEn);
//     localStorage.setItem('selectedCity', cityNameEn);
//     setShowCitySelector(false);
//   };

//   const handleUseCurrentLocation = async () => {
//     try {
//       const location = await getUserLocation();
//       const times = await getPrayerTimesByCoordinates(
//         location.latitude,
//         location.longitude
//       );
//       if (times) {
//         setPrayerTimes(times);
//         setNextPrayer(getNextPrayer(times.timings));
//         setShowCitySelector(false);
//       }
//     } catch (error) {
//       console.error('Геолокацияны алууда ката:', error);
//       alert('Сиздин жайгашкан жериңизди аныктоого болбоду. Шаарды кол менен тандаңыз.');
//     }
//   };

//   if (loading) {
//     // Жүктөө экраны да кочкул фондо
//     return (
//       <div className="min-h-screen bg-[#020617] flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-emerald-500 mx-auto mb-4"></div>
//           <p className="text-gray-400">Намаз убактылары жүктөлүүдө...</p>
//         </div>
//       </div>
//     );
//   }

//   const getCityNameKg = (cityNameEn: string) => {
//     const city = kyrgyzstanCities.find(c => c.nameEn === cityNameEn);
//     return city?.name || cityNameEn;
//   };

//   return (
//     // ФОН ӨЗГӨРТҮЛДҮ: Кочкул градиент жана тексттер ак түстө
//     <div className="min-h-screen bg-slate-950 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black py-12 px-4 text-white">
//       <div className="max-w-4xl mx-auto">
//         <motion.div
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-center mb-10"
//         >
//           <h1 className="text-5xl font-bold text-white mb-3 drop-shadow-md">
//             🕌 Намаз Убактылары
//           </h1>
//           <p className="text-slate-400 text-lg">
//             Күн сайын так убактыда намаз окуңуз
//           </p>
//         </motion.div>

//         {/* Дата жана Шаар тандоо блогу */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.1 }}
//           className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 mb-8 shadow-2xl"
//         >
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
//             <div className="flex items-center gap-4 bg-slate-800/40 p-4 rounded-2xl">
//               <Calendar className="text-emerald-400" size={28} />
//               <div>
//                 <p className="text-xs uppercase tracking-wider text-slate-500">Милади календары</p>
//                 <p className="font-bold text-xl text-slate-200">{prayerTimes?.date}</p>
//               </div>
//             </div>
//             <div className="flex items-center gap-4 bg-slate-800/40 p-4 rounded-2xl justify-end text-right">
//               <div>
//                 <p className="text-xs uppercase tracking-wider text-slate-500">Хижри календары</p>
//                 <p className="font-bold text-xl text-emerald-400" dir="rtl">
//                   {prayerTimes?.hijriDate}
//                 </p>
//               </div>
//               <Calendar className="text-emerald-400" size={28} />
//             </div>
//           </div>

//           <div className="pt-2">
//             <button
//               onClick={() => setShowCitySelector(!showCitySelector)}
//               className="flex items-center justify-between w-full bg-slate-800/60 hover:bg-slate-700/60 rounded-2xl p-4 transition-all border border-slate-700"
//             >
//               <div className="flex items-center gap-3">
//                 <MapPin className="text-emerald-400" size={24} />
//                 <span className="text-xl font-semibold">
//                   {getCityNameKg(selectedCity)}
//                 </span>
//               </div>
//               <ChevronDown 
//                 className={`text-slate-400 transition-transform duration-300 ${showCitySelector ? 'rotate-180' : ''}`} 
//                 size={24} 
//               />
//             </button>

//             {showCitySelector && (
//               <motion.div
//                 initial={{ opacity: 0, height: 0 }}
//                 animate={{ opacity: 1, height: 'auto' }}
//                 className="mt-4 p-4 bg-slate-800/40 rounded-2xl border border-slate-700"
//               >
//                 <button
//                   onClick={handleUseCurrentLocation}
//                   className="w-full mb-4 px-4 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-emerald-900/20"
//                 >
//                   📍 Менин жайгашуумду аныкта
//                 </button>
//                 <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
//                   {kyrgyzstanCities.map((city) => (
//                     <button
//                       key={city.nameEn}
//                       onClick={() => handleCityChange(city.nameEn)}
//                       className={`px-3 py-2 rounded-xl text-sm transition-all ${
//                         selectedCity === city.nameEn
//                           ? 'bg-emerald-600 text-white font-bold'
//                           : 'bg-slate-700/40 hover:bg-slate-600 text-slate-300'
//                       }`}
//                     >
//                       {city.name}
//                     </button>
//                   ))}
//                 </div>
//               </motion.div>
//             )}
//           </div>
//         </motion.div>

//         {/* Кийинки намаз (Ачык жашыл карточка) */}
//         {nextPrayer && prayerTimes && (
//           <motion.div
//             initial={{ opacity: 0, scale: 0.95 }}
//             animate={{ opacity: 1, scale: 1 }}
//             className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-3xl shadow-2xl p-8 mb-8 text-white relative overflow-hidden"
//           >
//             <div className="absolute top-0 right-0 p-4 opacity-10">
//                <Clock size={120} />
//             </div>
//             <div className="flex flex-col md:flex-row items-center justify-between relative z-10 gap-6">
//               <div className="text-center md:text-left">
//                 <p className="text-emerald-100 text-sm uppercase tracking-[0.2em] mb-2 font-medium">Кийинки намаз</p>
//                 <h2 className="text-5xl font-black">
//                   {prayerNames[nextPrayer as keyof typeof prayerNames]?.kg}
//                 </h2>
//               </div>
//               <div className="text-center md:text-right">
//                 <p className="text-4xl font-mono font-bold mb-1">
//                   {formatTime(prayerTimes.timings[nextPrayer as keyof typeof prayerTimes.timings])}
//                 </p>
//                 <div className="bg-white/20 backdrop-blur-sm px-4 py-1 rounded-full inline-block">
//                   <p className="text-sm font-medium">
//                     {getTimeUntilNextPrayer(prayerTimes.timings[nextPrayer as keyof typeof prayerTimes.timings])} калды
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </motion.div>
//         )}

//         {/* Намаз убактыларынын тизмеси */}
//         <div className="grid gap-4">
//           {prayerTimes && Object.entries(prayerNames).map(([key, names], index) => {
//             if (key === 'Sunrise') return null;
            
//             const isNext = nextPrayer === key;
//             const time = formatTime(prayerTimes.timings[key as keyof typeof prayerTimes.timings]);

//             return (
//               <motion.div
//                 key={key}
//                 initial={{ opacity: 0, x: -20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ delay: 0.05 * index }}
//                 className={`group relative rounded-2xl p-5 transition-all duration-300 ${
//                   isNext 
//                   ? 'bg-slate-800 border-2 border-emerald-500 shadow-emerald-900/20' 
//                   : 'bg-slate-900/40 border border-slate-800 hover:border-slate-700 hover:bg-slate-800/60'
//                 }`}
//               >
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center gap-5">
//                     <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${
//                       isNext ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-400 group-hover:text-emerald-400'
//                     }`}>
//                       <Clock size={28} />
//                     </div>
//                     <div>
//                       <h3 className={`text-2xl font-bold ${isNext ? 'text-emerald-400' : 'text-slate-200'}`}>
//                         {names.kg}
//                       </h3>
//                       <p className="text-sm text-slate-500 font-medium uppercase tracking-widest">{names.en}</p>
//                     </div>
//                   </div>
//                   <div className="text-right">
//                     <p className={`text-3xl font-mono font-bold ${isNext ? 'text-emerald-400' : 'text-slate-200'}`}>
//                       {time}
//                     </p>
//                     {isNext && (
//                       <span className="text-xs bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full font-bold uppercase tracking-tighter">
//                         Учурда
//                       </span>
//                     )}
//                   </div>
//                 </div>
//               </motion.div>
//             );
//           })}
//         </div>

//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.5 }}
//           className="mt-12 text-center text-slate-500 text-sm border-t border-slate-900 pt-8"
//         >
//           <p>Маалыматтар <a href="https://aladhan.com" target="_blank" rel="noopener noreferrer" className="text-emerald-500 hover:text-emerald-400 underline-offset-4 hover:underline">Aladhan API</a> аркылуу алынган</p>
//           <p className="mt-2 font-medium">© {new Date().getFullYear()} Ийман Нуру — Руханий жол</p>
//         </motion.div>
//       </div>
//     </div>
//   );
// };




import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, MapPin, Calendar, ChevronDown, Sun, Sunset, Moon, Sunrise, CloudSun } from 'lucide-react';
import { DailyPrayerTimes } from '../types/prayer';
import { 
  getPrayerTimesByCity, 
  getPrayerTimesByCoordinates,
  getUserLocation,
  formatTime,
  getNextPrayer,
  getTimeUntilNextPrayer
} from '../utils/prayerUtils';
import { kyrgyzstanCities, prayerNames } from '../data/prayerData';

export const PrayerTimesSection: React.FC = () => {
  const [prayerTimes, setPrayerTimes] = useState<DailyPrayerTimes | null>(null);
  const [selectedCity, setSelectedCity] = useState('Bishkek');
  const [loading, setLoading] = useState(true);
  const [showCitySelector, setShowCitySelector] = useState(false);
  const [nextPrayer, setNextPrayer] = useState<string | null>(null);

  useEffect(() => {
    loadPrayerTimes();
    const interval = setInterval(() => {
      if (prayerTimes) {
        setNextPrayer(getNextPrayer(prayerTimes.timings));
      }
    }, 60000);
    return () => clearInterval(interval);
  }, [selectedCity]);

  const loadPrayerTimes = async () => {
    setLoading(true);
    try {
      const savedCity = localStorage.getItem('selectedCity');
      const cityToUse = savedCity || selectedCity;
      const times = await getPrayerTimesByCity(cityToUse, 'Kyrgyzstan');
      if (times) {
        setPrayerTimes(times);
        setNextPrayer(getNextPrayer(times.timings));
      }
    } catch (error) {
      console.error('Намаз убактыларын жүктөөдө ката:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCityChange = (cityNameEn: string) => {
    setSelectedCity(cityNameEn);
    localStorage.setItem('selectedCity', cityNameEn);
    setShowCitySelector(false);
  };

  const handleUseCurrentLocation = async () => {
    try {
      const location = await getUserLocation();
      const times = await getPrayerTimesByCoordinates(location.latitude, location.longitude);
      if (times) {
        setPrayerTimes(times);
        setNextPrayer(getNextPrayer(times.timings));
        setShowCitySelector(false);
      }
    } catch (error) {
      alert('Жайгашкан жерди аныктоого болбоду.');
    }
  };

  // Намазга жараша иконкаларды тандоо функциясы
  const getPrayerIcon = (key: string) => {
    switch (key) {
      case 'Fajr': return <Sunrise size={28} />;
      case 'Dhuhr': return <Sun size={28} />;
      case 'Asr': return <CloudSun size={28} />;
      case 'Maghrib': return <Sunset size={28} />;
      case 'Isha': return <Moon size={28} />;
      default: return <Clock size={28} />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-emerald-500 mx-auto mb-4"></div>
          <p className="text-gray-400">Жүктөлүүдө...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-black py-12 px-4 text-white">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-teal-200 mb-3">
            Намаз Убактылары
          </h1>
          <p className="text-slate-400 italic">Ар бир көз ирмемди ибадат менен өткөрүңүз</p>
        </motion.div>

        {/* Info Bar: City and Date */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="md:col-span-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex flex-wrap justify-around items-center gap-4">
            <div className="flex items-center gap-3">
              <Calendar className="text-emerald-500" size={20} />
              <span className="text-sm font-medium">{prayerTimes?.date}</span>
            </div>
            <div className="h-4 w-[1px] bg-white/20 hidden md:block"></div>
            <div className="flex items-center gap-3" dir="rtl">
              <span className="text-emerald-400 font-bold tracking-wide">{prayerTimes?.hijriDate}</span>
            </div>
          </div>
          
          <button 
            onClick={() => setShowCitySelector(!showCitySelector)}
            className="bg-emerald-600/20 border border-emerald-500/30 rounded-2xl p-4 flex items-center justify-between hover:bg-emerald-600/30 transition-all"
          >
            <div className="flex items-center gap-2">
              <MapPin size={20} className="text-emerald-400" />
              <span className="font-bold">{kyrgyzstanCities.find(c => c.nameEn === selectedCity)?.name}</span>
            </div>
            <ChevronDown size={18} />
          </button>
        </div>

        {/* City Selection Dropdown */}
        <AnimatePresence>
          {showCitySelector && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -10 }}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8"
            >
              <button onClick={handleUseCurrentLocation} className="w-full mb-4 p-3 bg-emerald-600 rounded-xl font-bold">📍 Менин жайгашууум</button>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {kyrgyzstanCities.map(city => (
                  <button 
                    key={city.nameEn} 
                    onClick={() => handleCityChange(city.nameEn)}
                    className={`p-2 rounded-lg text-sm ${selectedCity === city.nameEn ? 'bg-emerald-500' : 'bg-white/5 hover:bg-white/10'}`}
                  >
                    {city.name}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Next Prayer Card */}
        {nextPrayer && prayerTimes && (
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="relative overflow-hidden bg-gradient-to-br from-emerald-600 to-teal-800 rounded-[2rem] p-8 mb-10 shadow-[0_20px_50px_rgba(16,185,129,0.3)]"
          >
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="text-center md:text-left">
                <span className="bg-white/20 py-1 px-4 rounded-full text-xs font-bold uppercase tracking-widest">Кийинки намаз</span>
                <h2 className="text-6xl font-black mt-4">{prayerNames[nextPrayer as keyof typeof prayerNames]?.kg}</h2>
              </div>
              <div className="text-center md:text-right">
                <div className="text-5xl font-mono font-black mb-2">
                  {formatTime(prayerTimes.timings[nextPrayer as keyof typeof prayerTimes.timings])}
                </div>
                <div className="flex items-center gap-2 justify-center md:justify-end text-emerald-100">
                  <Clock size={18} />
                  <span className="font-medium">{getTimeUntilNextPrayer(prayerTimes.timings[nextPrayer as keyof typeof prayerTimes.timings])} калды</span>
                </div>
              </div>
            </div>
            <div className="absolute -right-10 -bottom-10 opacity-10 rotate-12">
              <Moon size={240} />
            </div>
          </motion.div>
        )}

        {/* Prayer Times List */}
        <div className="grid gap-4">
          {prayerTimes && Object.entries(prayerNames).map(([key, names], index) => {
            if (key === 'Sunrise') return null;
            const isNext = nextPrayer === key;
            const time = formatTime(prayerTimes.timings[key as keyof typeof prayerTimes.timings]);

            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`group flex items-center justify-between p-5 rounded-2xl transition-all duration-300 ${
                  isNext 
                    ? 'bg-emerald-500/10 border-2 border-emerald-500/50 shadow-lg shadow-emerald-500/10' 
                    : 'bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-center gap-6">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all ${
                    isNext ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/40' : 'bg-slate-800 text-slate-500 group-hover:bg-emerald-500/20 group-hover:text-emerald-400'
                  }`}>
                    {getPrayerIcon(key)}
                  </div>
                  <div>
                    <h3 className={`text-xl font-bold ${isNext ? 'text-emerald-400' : 'text-slate-200'}`}>{names.kg}</h3>
                    <p className="text-xs text-slate-500 font-semibold tracking-wider uppercase">{names.en}</p>
                  </div>
                </div>
                <div className="text-right font-mono font-bold text-2xl tracking-tighter">
                  {time}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-slate-600 text-xs border-t border-white/5 pt-8">
          <p>© {new Date().getFullYear()} Ийман Нуру — Бардык укуктар корголгон</p>
          <p className="mt-1 uppercase tracking-widest opacity-50">Руханий Жол</p>
        </footer>
      </div>
    </div>
  );
};