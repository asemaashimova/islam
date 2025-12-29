import React, { useState } from 'react'; // <-- useState импорттолду
import { motion, AnimatePresence } from 'framer-motion'; // <-- AnimatePresence импорттолду (маалыматты жашырганда анимация үчүн)
import { Sparkles } from 'lucide-react';

export function Hero() {
    // 1. Мамлекетти (state) аныктоо: Кайсы маалымат активдүү экенин сактайт
    const [activeInfo, setActiveInfo] = useState(null); // Башында эч нерсе жок

    // 2. Баскыч басылганда чакырылуучу функция
    const handleButtonClick = (infoType) => {
        // Эгерде ошол эле кнопка кайра басылса, маалыматты жашырат
        // Болбосо, жаңы маалыматты көрсөтөт
        setActiveInfo(activeInfo === infoType ? null : infoType);
    };

    // 3. Ар бир маалымат түрү үчүн текст
    const infoContent = {
        bashtoo: {
            title: " Баштоо",
            text: "Бул бөлүм 'Ыйман Нуру' колдонмосу менен болгон руханий саякатыңыздын алгачкы кадамы болуп саналат. Сиз бул жерден программанын негизги функцияларын, колдонмонун интерфейсин жана керектүү алгачкы орнотууларды өздөштүрөсүз. Келиңиз, улуу билимге жана таза иман жолуна саякатыбызды ушул жерден баштап, руханий азык алалы.",
            style: "border-l-4 border-[#0f766e] bg-[#0f766e]/10 text-white"
        },
        tolukMaalymaat: {
            title: "Биздин максат",
            text: "Биздин максат – жаш муундарды динге кызыктырып, алардын ыйманын нуру менен байытып, акыйкат жолду, туура турмушту жана руханий байлыкты түшүнүүгө жардам берүү. Биз жаштарды билимге, ибадатка жана коомго пайдалуу иштерге шыктандырабыз.",
            style: "border-l-4 border-[#d4af37] bg-[#d4af37]/10 text-white"
        }
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
            {/* Animated background elements (Эски код) */}
            <div className="absolute inset-0">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={`bg-dot-${i}`} // key'ди уникалдуу кылуу
                        className="absolute w-2 h-2 bg-[#d4af37] rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            opacity: [0, 1, 0],
                            scale: [0, 1, 0],
                        }}
                        transition={{
                            duration: 3 + Math.random() * 2,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                        }}
                    />
                ))}
            </div>

            {/* Main content */}
            <div className="relative z-10 max-w-5xl mx-auto text-center">
                {/* ... (башка Framer Motion анимациялары) ... */}
                
                {/* Header/Title бөлүгү (Өзгөртүүсүз) */}
                <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 1, type: "spring" }}
                    className="inline-block mb-6"
                >
                    <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-[#d4af37] via-[#0f766e] to-[#1e3a8a] flex items-center justify-center glow-gold">
                        <span className="text-5xl md:text-6xl">☪</span>
                    </div>
                </motion.div>

                <motion.h1
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="mb-6 bg-gradient-to-r from-[#d4af37] via-white to-[#10b981] bg-clip-text text-transparent text-5xl md:text-7xl font-extrabold" // Стиль жакшыртылды
                >
                    Ыйман Нуру
                </motion.h1>

                <motion.p
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-xl md:text-2xl text-white/80 mb-4"
                >
                    بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
                </motion.p>

                <motion.p
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="text-lg md:text-xl text-white/70 mb-12 max-w-2xl mx-auto"
                >
                    Руханий билимге жана иман жолуна саякат. 
                    Исламдын негиздерин үйрөнүү, пайгамбарлардын тарыхын билүү жана өзүңүздүн иман деңгээлиңизди өркүндөтүү.
                </motion.p>

                {/* Баскычтар бөлүгү: onClick кошулду */}
                <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.9 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        // !!! onClick функциясы кошулду
                        onClick={() => handleButtonClick('bashtoo')}
                        className={`px-8 py-4 rounded-xl text-white flex items-center gap-2 justify-center transition-all duration-300 
                            ${activeInfo === 'bashtoo' 
                                ? 'bg-white text-[#0f766e] font-bold shadow-lg' 
                                : 'bg-gradient-to-r from-[#d4af37] to-[#0f766e] glow-gold'}`
                        }
                    >
                        <Sparkles className="w-5 h-5" />
                        <span>Баштоо</span>
                    </motion.button>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        // !!! onClick функциясы кошулду
                        onClick={() => handleButtonClick('tolukMaalymaat')}
                        className={`px-8 py-4 rounded-xl text-white border-2 transition-all duration-300 
                            ${activeInfo === 'tolukMaalymaat' 
                                ? 'bg-[#d4af37] border-[#d4af37] font-bold shadow-lg' 
                                : 'glass-card border-[#d4af37]/30 hover:border-[#d4af37]'}`
                        }
                    >
                        Биздин максат                    </motion.button>
                </motion.div>
                
                {/* Маалыматты көрсөтүүчү бөлүк (Toggle) */}
                <AnimatePresence>
                    {activeInfo && (
                        <motion.div
                            key={activeInfo} // key Framer Motion'го мазмун алмашып жатканын айтат
                            initial={{ opacity: 0, height: 0, y: -20 }}
                            animate={{ opacity: 1, height: "auto", y: 0 }}
                            exit={{ opacity: 0, height: 0, y: -20 }}
                            transition={{ duration: 0.4 }}
                            className={`mt-10 p-6 rounded-xl shadow-2xl mx-auto max-w-3xl text-left ${infoContent[activeInfo].style}`}
                        >
                            <h3 className="text-2xl font-bold mb-3">
                                {infoContent[activeInfo].title}
                            </h3>
                            <p className="text-base text-white/90">
                                {infoContent[activeInfo].text}
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>


                {/* ... (Кайталаган бөлүктөр) ... */}

                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 1.2, duration: 0.8 }}
                    className="mt-16 flex items-center justify-center gap-4"
                >
                    <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"></div>
                    <div className="text-[#d4af37] text-2xl">✦</div>
                    <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"></div>
                </motion.div>
            </div>

            {/* Scroll indicator (Өзгөртүүсүз) */}
            <motion.div
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <div className="w-6 h-10 border-2 border-[#d4af37] rounded-full flex items-start justify-center p-2">
                    <motion.div
                        className="w-1 h-2 bg-[#d4af37] rounded-full"
                        animate={{ y: [0, 12, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                </div>
            </motion.div>
        </div>
    );
}