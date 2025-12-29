// import { motion } from 'motion/react';
// import { Heart, Star, Shield, Sparkles } from 'lucide-react';

// export function IslamSection() {
//   const pillars = [
//     {
//       title: 'Таухид',
//       description: 'Аллахтын бирдигине ишенүү - бул Исламдын негизи',
//       icon: Star,
//     },
//     {
//       title: 'Ыйман',
//       description: 'Аллахка, периштелерге, китептерге, пайгамбарларга, акыркы күнгө жана тагдирге ишенүү',
//       icon: Heart,
//     },
//     {
//       title: 'Ибадат',
//       description: 'Намаз, орозо, зекет, ажылык - бардык амалдар Аллахты разы кылуу үчүн',
//       icon: Shield,
//     },
//     {
//       title: 'Ахлак',
//       description: 'Адептүүлүк, чынчылдык, мээримдүүлүк жана башкаларга жакшылык кылуу',
//       icon: Sparkles,
//     },
//   ];

//   const imanConditions = [
//     'Аллахка ишенүү',
//     'Анын периштелерине ишенүү',
//     'Анын китептерине ишенүү',
//     'Анын пайгамбарларына ишенүү',
//     'Акыркы күнгө ишенүү',
//     'Тагдирге ишенүү',
//   ];

//   return (
//     <div className="py-20 px-4">
//       <div className="max-w-6xl mx-auto">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="text-center mb-16"
//         >
//           <h2 className="mb-4 bg-gradient-to-r from-[#d4af37] to-[#10b981] bg-clip-text text-transparent">
//             Ислам деген эмне?
//           </h2>
//           <p className="text-white/70 text-lg max-w-3xl mx-auto">
//             Ислам - бул Аллахка берилгендик, баш ийүү жана тынчтыкты билдирет. 
//             Бул акыркы жана толук дин, ал ар бир инсанды дүйнөлүк жана ахираттык бактыга жетелейт.
//           </p>
//         </motion.div>

//         {/* Main pillars grid */}
//         <div className="grid md:grid-cols-2 gap-6 mb-16">
//           {pillars.map((pillar, index) => {
//             const Icon = pillar.icon;
//             return (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 50 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: index * 0.1 }}
//                 whileHover={{ scale: 1.03, y: -5 }}
//                 className="glass-card p-6 group cursor-pointer"
//               >
//                 <div className="flex items-start gap-4">
//                   <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#d4af37] to-[#0f766e] flex items-center justify-center glow-gold group-hover:scale-110 transition-transform">
//                     <Icon className="w-6 h-6 text-white" />
//                   </div>
//                   <div className="flex-1">
//                     <h3 className="text-[#d4af37] mb-2">{pillar.title}</h3>
//                     <p className="text-white/70">{pillar.description}</p>
//                   </div>
//                 </div>
//               </motion.div>
//             );
//           })}
//         </div>

//         {/* Iman conditions */}
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="glass-card p-8"
//         >
//           <h3 className="text-center mb-8 text-[#d4af37]">Ыймандын алты шарты</h3>
          
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
//             {imanConditions.map((condition, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, scale: 0.8 }}
//                 whileInView={{ opacity: 1, scale: 1 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: index * 0.1 }}
//                 whileHover={{ scale: 1.05 }}
//                 className="bg-white/5 border border-[#d4af37]/20 rounded-xl p-4 flex items-center gap-3 cursor-pointer hover:border-[#d4af37] transition-colors"
//               >
//                 <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#d4af37] to-[#0f766e] flex items-center justify-center flex-shrink-0">
//                   <span className="text-sm">{index + 1}</span>
//                 </div>
//                 <span className="text-white/90">{condition}</span>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>

//         {/* Quote section */}
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="mt-12 text-center"
//         >
//           <div className="glass-card p-8 max-w-3xl mx-auto border-2 border-[#d4af37]/30">
//             <p className="text-2xl text-[#d4af37] mb-4 arabic-text">
//               إِنَّ الدِّينَ عِندَ اللَّهِ الْإِسْلَامُ
//             </p>
//             <p className="text-white/80 text-lg">
//               "Албетте, Аллахтын алдындагы дин - Ислам гана"
//             </p>
//             <p className="text-white/50 mt-2">Али Имран сүрөсү, 19-аят</p>
//           </div>
//         </motion.div>
//       </div>
//     </div>
//   );
// }



import { motion } from 'framer-motion'; // motion/react ордуна framer-motion колдонулушу мүмкүн
import { Heart, Star, Shield, Sparkles, BookOpen, Scroll, Sun, Moon, Link, Zap, Layout } from 'lucide-react';
import React, { useState } from 'react';

// Негизги түркүктөр жана Ыйман шарттары үчүн толук маалымат
const allDetails = {
    'tawheed': {
        title: 'Таухид (Аллахтын бирдиги)',
        content: 'Таухид – бул Аллахтын Жалгыз, Өзгөчө жана Эч нерсеге муктаж эмес, Жаратуучу, Башкаруучу жана Сыйлыкка татыктуу Эгедер экенине толук ишенүү. Бул Исламдын негизи.',
        icon: Star,
        type: 'pillar',
    },
    'iman_pillar': {
        title: 'Ыйман (Ишеним)',
        content: 'Ыйман – бул Исламдагы алты негизги шартка (Аллахка, периштелерге, китептерге, пайгамбарларга, акыркы күнгө жана тагдырга) жүрөк менен толук ынануу жана тил менен айтуу.',
        icon: Heart,
        type: 'pillar',
    },
    'ibadat': {
        title: 'Ибадат (Кулчулук)',
        content: 'Ибадат – бул Аллахты ыраазы кылуу үчүн жасалган бардык амалдар, анын ичинде Исламдын беш түркүгү (намаз, орозо, зекет, ажылык) жана башка жакшы иштер кирет.',
        icon: Shield,
        type: 'pillar',
    },
    'akhlak': {
        title: 'Ахлак (Адеп)',
        content: 'Ахлак – бул мусулмандын адамдарга, жаратылышка жана өзүнө карата болгон жакшы мүнөзү, адептүүлүгү, чынчылдыгы жана мээримдүүлүгү. Исламда адепке чоң маани берилет.',
        icon: Sparkles,
        type: 'pillar',
    },
    // Ыймандын алты шарты
    1: {
        title: '1. Аллахка ишенүү',
        content: 'Аллахтын бар экендигине, Жалгыздыгына, Анын ысымдарына жана сыпаттарына ишенүү. Бул – Таухиддин практикалык негизи.',
        icon: Star,
        type: 'condition',
    },
    2: {
        title: '2. Анын периштелерине ишенүү',
        content: 'Аллахтын нурдан жараткан, Анын буйруктарын аткарган, көзгө көрүнбөгөн кызматчыларынын бар экендигине ишенүү.',
        icon: Heart,
        type: 'condition',
    },
    3: {
        title: '3. Анын китептерине ишенүү',
        content: 'Аллахтын пайгамбарларга түшүргөн бардык китептерине, өзгөчө Курандын толуктугуна жана акыркы китеп экендигине ишенүү.',
        icon: BookOpen,
        type: 'condition',
    },
    4: {
        title: '4. Анын пайгамбарларына ишенүү',
        content: 'Аллахтын адамзатка жиберген бардык элчилерине, алардын чынчылдыгына жана акыркы пайгамбар Мухаммад (САВ) экендигине ишенүү.',
        icon: Scroll,
        type: 'condition',
    },
    5: {
        title: '5. Акыркы күнгө ишенүү',
        content: 'Тирилүүгө, суракка, Кыямат Күнүнүн болоруна, бейиш жана тозоктун чындыгына толук ишенүү.',
        icon: Sun,
        type: 'condition',
    },
    6: {
        title: '6. Тагдырга ишенүү',
        content: 'Жакшылык да, жамандык да Аллахтын алдын ала белгиленген чечими менен болоруна ишенүү, бирок адамдын тандоо эркиндиги бар экенин таануу.',
        icon: Shield,
        type: 'condition',
    },
};

export function IslamSection() {
    // Тандалган шарттын ID'син (сап же сан) сактоо
    const [selectedId, setSelectedId] = useState(null);

    const pillars = [
        { title: 'Таухид', id: 'tawheed', description: allDetails.tawheed.content, icon: Star },
        { title: 'Ыйман', id: 'iman_pillar', description: allDetails.iman_pillar.content, icon: Heart },
        { title: 'Ибадат', id: 'ibadat', description: allDetails.ibadat.content, icon: Shield },
        { title: 'Ахлак', id: 'akhlak', description: allDetails.akhlak.content, icon: Sparkles },
    ];

    const imanConditions = [
        'Аллахка ишенүү', 'Анын периштелерине ишенүү', 'Анын китептерине ишенүү',
        'Анын пайгамбарларына ишенүү', 'Акыркы күнгө ишенүү', 'Тагдирге ишенүү',
    ];

    const selectedDetail = selectedId ? allDetails[selectedId] : null;

    // Баскычты басканда ишке аша турган функция
    const handleItemClick = (id) => {
        setSelectedId(id);
        // Маалымат кутучасына автоматтык түрдө жылдыруу
        document.getElementById('details-info-box').scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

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
                    <h2 className="mb-4 bg-gradient-to-r from-[#d4af37] to-[#10b981] bg-clip-text text-transparent text-4xl font-extrabold">
                        Ислам деген эмне?
                    </h2>
                    <p className="text-white/70 text-lg max-w-3xl mx-auto">
                        Ислам - бул Аллахка берилгендик, баш ийүү жана тынчтыкты билдирет. 
                        Бул акыркы жана толук дин, ал ар бир инсанды дүйнөлүк жана акыреттик бактыга жетелейт.
                    </p>
                </motion.div>

                {/* Main pillars grid (Таухид, Ыйман, Ибадат, Ахлак) */}
                <div className="grid md:grid-cols-2 gap-6 mb-16">
                    {pillars.map((pillar, index) => {
                        const Icon = pillar.icon;
                        const isSelected = selectedId === pillar.id;
                        return (
                            <motion.div
                                key={index}
                                onClick={() => handleItemClick(pillar.id)} // ❗ onClick кошулду
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ scale: 1.03, y: -5 }}
                                className={`
                                    glass-card p-6 group cursor-pointer bg-white/5 backdrop-blur-sm shadow-lg transition-all duration-300
                                    ${isSelected ? 'border-2 border-[#10b981] bg-[#10b981]/10' : 'border border-white/10'}
                                `}
                            >
                                <div className="flex items-start gap-4">
                                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-[#d4af37] to-[#0f766e] flex items-center justify-center glow-gold group-hover:scale-110 transition-transform ${isSelected ? 'shadow-xl shadow-[#10b981]/50' : ''}`}>
                                        <Icon className="w-6 h-6 text-white" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-[#d4af37] mb-2 text-xl font-semibold">{pillar.title}</h3>
                                        {/* Кыскача маалыматты көрсөтүү */}
                                        <p className="text-white/70 text-sm">{pillar.description.substring(0, 70)}...</p> 
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Iman conditions (6 шарт) */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="glass-card p-8 bg-white/5 backdrop-blur-sm border border-white/10 shadow-lg"
                >
                    <h3 className="text-center mb-8 text-[#d4af37] text-2xl font-semibold">Ыймандын алты шарты</h3>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {imanConditions.map((condition, index) => {
                            const id = index + 1;
                            const isSelected = selectedId === id;
                            return (
                                <motion.div
                                    key={index}
                                    onClick={() => handleItemClick(id)} // ❗ Функция бул жерге кошулду
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                                    className={`
                                        bg-white/5 border border-[#d4af37]/20 rounded-xl p-4 flex items-center gap-3 cursor-pointer transition-all duration-300
                                        ${isSelected ? 'border-2 border-[#d4af37] bg-[#d4af37]/10 shadow-lg' : 'hover:border-[#d4af37]'}
                                    `}
                                >
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#d4af37] to-[#0f766e] flex items-center justify-center flex-shrink-0">
                                        <span className="text-sm font-bold text-white">{id}</span>
                                    </div>
                                    <span className="text-white/90 font-medium">{condition}</span>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>

                {/* ❗ Маалыматты көрсөтүүчү жалпы бөлүк */}
                <motion.div
                    id="details-info-box" // Жалпы ID
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ 
                        opacity: selectedDetail ? 1 : 0, 
                        height: selectedDetail ? 'auto' : 0,
                        marginTop: selectedDetail ? 32 : 0
                    }}
                    transition={{ duration: 0.4 }}
                    className="overflow-hidden"
                >
                    {selectedDetail && (
                        <div className="glass-card p-8 max-w-4xl mx-auto border-l-4 border-white/30 bg-white/5 backdrop-blur-sm shadow-2xl">
                            <div className="flex items-center gap-4 mb-4">
                                {React.createElement(selectedDetail.icon, { className: "w-8 h-8 text-[#d4af37] flex-shrink-0" })}
                                <h4 className="text-[#d4af37] text-2xl font-bold">{selectedDetail.title}</h4>
                            </div>
                            <p className="text-white/80 text-lg leading-relaxed">
                                {selectedDetail.content}
                            </p>
                            <p className={`text-sm mt-3 ${selectedDetail.type === 'pillar' ? 'text-[#10b981]' : 'text-white/50'}`}>
                                * Бул {selectedDetail.type === 'pillar' ? 'Исламдын негизги түркүгү' : 'Ыймандын шарты'} жөнүндө кыскача маалымат.
                            </p>
                        </div>
                    )}
                </motion.div>


                {/* Quote section */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-12 text-center"
                >
                    <div className="glass-card p-8 max-w-3xl mx-auto border-2 border-[#d4af37]/30 bg-white/5 backdrop-blur-sm shadow-lg">
                        <p className="text-2xl text-[#d4af37] mb-4 font-serif">
                            إِنَّ الدِّينَ عِندَ اللَّهِ الْإِسْلَامُ
                        </p>
                        <p className="text-white/80 text-lg">
                            "Албетте, Аллахтын алдындагы дин - Ислам гана"
                        </p>
                        <p className="text-white/50 mt-2">Али Имран сүрөсү, 19-аят</p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}