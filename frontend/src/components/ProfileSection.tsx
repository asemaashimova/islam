// import { motion } from 'motion/react';
// import { User, Award, BookOpen, TrendingUp, Calendar, Target } from 'lucide-react';

// interface ProfileSectionProps {
//   isLoggedIn?: boolean;
// }

// export function ProfileSection({ isLoggedIn = false }: ProfileSectionProps) {
//   // Mock user data
//   const userData = {
//     name: 'Нурбек Исламов',
//     level: 3,
//     points: 2450,
//     joinDate: '15 январь, 2025',
//     completedLessons: 24,
//     currentStreak: 12,
//     achievements: [
//       { title: 'Биринчи кадам', description: '1-деңгээлди аяктадыңыз', icon: '🌱' },
//       { title: 'Окурман', description: '10 окууну бүтүрдүңүз', icon: '📚' },
//       { title: 'Туруктуу', description: '7 күн иш-аракет', icon: '🔥' },
//       { title: 'Үйрөнүүчү', description: 'Бардык пайгамбарларды үйрөндүңүз', icon: '⭐' },
//     ],
//     recentActivity: [
//       { activity: 'Намаз бөлүмүн окуду', time: '2 саат мурун' },
//       { activity: '3-деңгээлге жетти', time: '1 күн мурун' },
//       { activity: 'Пайгамбар Ибрахим (а.с.) жөнүндө окуду', time: '3 күн мурун' },
//     ],
//   };

//   if (!isLoggedIn) {
//     return (
//       <div className="py-20 px-4">
//         <div className="max-w-2xl mx-auto">
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             className="glass-card p-12 text-center"
//           >
//             <motion.div
//               initial={{ scale: 0 }}
//               whileInView={{ scale: 1 }}
//               viewport={{ once: true }}
//               transition={{ delay: 0.2, type: "spring" }}
//               className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#d4af37] to-[#0f766e] flex items-center justify-center glow-gold"
//             >
//               <User className="w-12 h-12 text-white" />
//             </motion.div>
            
//             <h2 className="mb-4 text-[#d4af37]">Кирүү керек</h2>
//             <p className="text-white/70 mb-8">
//               Өзүңүздүн прогрессиңизди көрүү жана сактоо үчүн аккаунтка кириңиз
//             </p>
            
//             <div className="flex flex-col sm:flex-row gap-4 justify-center">
//               <motion.button
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="px-8 py-3 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#0f766e] text-white glow-gold"
//               >
//                 Кирүү
//               </motion.button>
//               <motion.button
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="px-8 py-3 rounded-xl glass-card text-white border border-[#d4af37]/30 hover:border-[#d4af37]"
//               >
//                 Катталуу
//               </motion.button>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="py-20 px-4">
//       <div className="max-w-6xl mx-auto">
//         {/* Profile header */}
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="glass-card p-8 mb-8"
//         >
//           <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
//             {/* Avatar */}
//             <motion.div
//               whileHover={{ scale: 1.1, rotate: 5 }}
//               className="w-24 h-24 rounded-full bg-gradient-to-br from-[#d4af37] to-[#0f766e] flex items-center justify-center glow-gold"
//             >
//               <User className="w-12 h-12 text-white" />
//             </motion.div>

//             {/* User info */}
//             <div className="flex-1 text-center md:text-left">
//               <h2 className="text-[#d4af37] mb-2">{userData.name}</h2>
//               <div className="flex flex-wrap gap-4 justify-center md:justify-start text-white/70">
//                 <div className="flex items-center gap-2">
//                   <Calendar className="w-4 h-4" />
//                   <span className="text-sm">{userData.joinDate}</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <TrendingUp className="w-4 h-4 text-[#10b981]" />
//                   <span className="text-sm">{userData.currentStreak} күн түрдүү</span>
//                 </div>
//               </div>
//             </div>

//             {/* Stats */}
//             <div className="flex gap-4">
//               <div className="text-center">
//                 <div className="text-2xl text-[#d4af37] mb-1">{userData.level}</div>
//                 <div className="text-sm text-white/60">Деңгээл</div>
//               </div>
//               <div className="text-center">
//                 <div className="text-2xl text-[#10b981] mb-1">{userData.points}</div>
//                 <div className="text-sm text-white/60">Упай</div>
//               </div>
//               <div className="text-center">
//                 <div className="text-2xl text-[#f4d775] mb-1">{userData.completedLessons}</div>
//                 <div className="text-sm text-white/60">Сабак</div>
//               </div>
//             </div>
//           </div>
//         </motion.div>

//         <div className="grid md:grid-cols-3 gap-8">
//           {/* Left column - Stats */}
//           <div className="md:col-span-2 space-y-8">
//             {/* Progress */}
//             <motion.div
//               initial={{ opacity: 0, x: -50 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               className="glass-card p-6"
//             >
//               <h3 className="text-[#d4af37] mb-4 flex items-center gap-2">
//                 <Target className="w-5 h-5" />
//                 <span>Прогресс</span>
//               </h3>
              
//               <div className="space-y-4">
//                 <div>
//                   <div className="flex justify-between mb-2 text-sm">
//                     <span className="text-white/70">Текущий деңгээл</span>
//                     <span className="text-[#d4af37]">{userData.level}/7</span>
//                   </div>
//                   <div className="h-3 bg-white/10 rounded-full overflow-hidden">
//                     <motion.div
//                       className="h-full bg-gradient-to-r from-[#d4af37] to-[#10b981]"
//                       initial={{ width: 0 }}
//                       whileInView={{ width: `${(userData.level / 7) * 100}%` }}
//                       viewport={{ once: true }}
//                       transition={{ duration: 1 }}
//                     />
//                   </div>
//                 </div>
                
//                 <div>
//                   <div className="flex justify-between mb-2 text-sm">
//                     <span className="text-white/70">Бүтүрүлгөн сабактар</span>
//                     <span className="text-[#10b981]">{userData.completedLessons}/50</span>
//                   </div>
//                   <div className="h-3 bg-white/10 rounded-full overflow-hidden">
//                     <motion.div
//                       className="h-full bg-gradient-to-r from-[#10b981] to-[#0f766e]"
//                       initial={{ width: 0 }}
//                       whileInView={{ width: `${(userData.completedLessons / 50) * 100}%` }}
//                       viewport={{ once: true }}
//                       transition={{ duration: 1, delay: 0.2 }}
//                     />
//                   </div>
//                 </div>
//               </div>
//             </motion.div>

//             {/* Recent activity */}
//             <motion.div
//               initial={{ opacity: 0, x: -50 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               className="glass-card p-6"
//             >
//               <h3 className="text-[#d4af37] mb-4 flex items-center gap-2">
//                 <BookOpen className="w-5 h-5" />
//                 <span>Акыркы иш-аракеттер</span>
//               </h3>
              
//               <div className="space-y-3">
//                 {userData.recentActivity.map((item, index) => (
//                   <motion.div
//                     key={index}
//                     initial={{ opacity: 0, x: -20 }}
//                     whileInView={{ opacity: 1, x: 0 }}
//                     viewport={{ once: true }}
//                     transition={{ delay: index * 0.1 }}
//                     className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-[#d4af37]/10"
//                   >
//                     <div className="w-2 h-2 bg-[#10b981] rounded-full"></div>
//                     <div className="flex-1">
//                       <p className="text-white/90 text-sm">{item.activity}</p>
//                       <p className="text-white/50 text-xs">{item.time}</p>
//                     </div>
//                   </motion.div>
//                 ))}
//               </div>
//             </motion.div>
//           </div>

//           {/* Right column - Achievements */}
//           <div>
//             <motion.div
//               initial={{ opacity: 0, x: 50 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               className="glass-card p-6"
//             >
//               <h3 className="text-[#d4af37] mb-4 flex items-center gap-2">
//                 <Award className="w-5 h-5" />
//                 <span>Жетишкендиктер</span>
//               </h3>
              
//               <div className="space-y-3">
//                 {userData.achievements.map((achievement, index) => (
//                   <motion.div
//                     key={index}
//                     initial={{ opacity: 0, scale: 0.8 }}
//                     whileInView={{ opacity: 1, scale: 1 }}
//                     viewport={{ once: true }}
//                     transition={{ delay: index * 0.1 }}
//                     whileHover={{ scale: 1.05 }}
//                     className="p-4 bg-white/5 border border-[#d4af37]/20 rounded-xl cursor-pointer hover:border-[#d4af37] transition-colors"
//                   >
//                     <div className="flex items-start gap-3">
//                       <div className="text-3xl">{achievement.icon}</div>
//                       <div className="flex-1">
//                         <h4 className="text-white/90 mb-1">{achievement.title}</h4>
//                         <p className="text-white/60 text-xs">{achievement.description}</p>
//                       </div>
//                     </div>
//                   </motion.div>
//                 ))}
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ArrowLeft, Users, Instagram, Send, Mail, ShieldCheck, MapPin, Target, Sparkles } from 'lucide-react';

interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  birthPlace: string; // Жаңы талаа
  mission: string;    // Жаңы талаа
  image: string;
  isLeader?: boolean;
}

export function ProfileSection() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const teamData: TeamMember[] = [
    {
      id: 1,
      name: "Ашимова Асема Дамировна",
      role: "Долбоордун Лидери / Негиздөөчүсү",
      isLeader: true,
      birthPlace: "Ош облусу,  Кара-Кулжа району",
      mission: "Менин башкы максатым — бийик маданияттуу, өз укугун билген жана милдетин так аткарган тартиптүү коомду калыптандырууга салым кошуу. Биз бүгүн сепкен тарбиянын үрөнү эртеңки муундун тагдырын чечет. Ошондуктан, артымда келе жаткан ини-сиңдилериме жөн гана жол көрсөтпөстөн, ошол жолдо өздөрү ишенимдүү баса турган таза багыт жана бекем баалуулуктарды калтыргым келет. Ар бир кадамым — келечек муун үчүн үлгү, ар бир сөзүм — алар үчүн шам чырак болушун каалайм.",
      bio: "Асема — коомду адеп-ахлактын негизинде бириктирүүнү көздөгөн «Ыйман Нуру» долбоорунун негиздөөчүсү.    Бүгүн ал өзүнүн тайбас эрки, таза ниети жана ар бир кадамда колдоп турган ишенимдүү командасы менен биргеликте бул долбоорду жаңы бийиктиктерге багыттап жаткан учуру. Асема жана анын пикирлеш командасы — асыл баалуулуктарды жайылтууда бирдиктүү күч.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    },
    {
      id: 2,
      name: "Айгүл",
      role: "Техникалык Директор",
      birthPlace: "Бишкек шаары",
      mission: "Колдонуучулар үчүн эң коопсуз жана ыңгайлуу платформаны иштеп чыгуу.",
      bio: "Технология дүйнөсүндөгү тажрыйбасын руханий долбоорлорго жумшап, техникалык жактан кемчиликсиз иштөөнү камсыз кылат.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    },
    {
      id: 3,
      name: "Адилет",
      role: "Контент Менеджер",
      birthPlace: "Ош облусу, Өзгөн району",
      mission: "Сапаттуу жана туура маалыматты элге жеткиликтүү тил менен түшүндүрүү.",
      bio: "Ар бир видео, ар бир текст Адилеттин кылдат текшерүүсүнөн өтөт. Ал маалыматтын тактыгына жооп берет.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    },
    {
      id: 4,
      name: "Айгүл",
      role: "Дизайнер",
      birthPlace: "Ысык-Көл облусу",
      mission: "Визуалдык эстетика аркылуу адамдардын маанайын көтөрүү жана маалыматты жеңил кабыл алууга жардам берүү.",
      bio: "Түстөр жана формалар аркылуу 'Ыйман Нурунун' өзгөчө стилин жараткан адис.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
    }
  ];

  return (
    <div className="py-12 px-4 max-w-6xl mx-auto min-h-screen font-sans selection:bg-[#d4af37]/30 text-white">
      <AnimatePresence mode="wait">
        {!selectedMember ? (
          <motion.div
            key="team-list"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <div className="flex flex-col gap-2 mb-16 items-center sm:items-start text-center sm:text-left">
              <div className="flex items-center gap-3">
                <div className="h-10 w-1.5 bg-[#d4af37] rounded-full shadow-[0_0_20px_rgba(212,175,55,0.6)]"></div>
                <h3 className="text-4xl font-black tracking-tight uppercase">Биздин Команда</h3>
              </div>
              <p className="text-white/40 ml-4 max-w-md italic">Ар бир ийгиликтин артында бирдиктүү жана күчтүү команда турат.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamData.map((member) => (
                <motion.div
                  key={member.id}
                  whileHover={{ y: -10 }}
                  onClick={() => setSelectedMember(member)}
                  className={`group relative p-8 rounded-[40px] cursor-pointer border backdrop-blur-xl transition-all duration-500
                    ${member.isLeader 
                      ? "bg-[#d4af37]/10 border-[#d4af37]/30 shadow-[0_20px_50px_rgba(212,175,55,0.1)]" 
                      : "bg-white/5 border-white/10 hover:border-[#d4af37]/40 shadow-2xl"}`}
                >
                  {member.isLeader && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#d4af37] to-[#f4d775] text-black text-[11px] font-black px-5 py-2 rounded-2xl shadow-xl flex items-center gap-2">
                      <ShieldCheck size={14} /> LEADER
                    </div>
                  )}

                  <div className="relative mx-auto w-28 h-28 mb-8">
                    <div className={`absolute inset-0 rounded-full blur-md opacity-0 group-hover:opacity-40 transition-opacity duration-500 ${member.isLeader ? "bg-[#d4af37]" : "bg-blue-400"}`}></div>
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className={`w-full h-full rounded-full object-cover border-2 p-1 relative z-10 transition-transform duration-500 group-hover:scale-105 ${member.isLeader ? "border-[#d4af37]" : "border-white/20"}`}
                    />
                  </div>

                  <h4 className={`text-xl font-bold mb-2 ${member.isLeader ? "text-[#d4af37]" : "text-white"}`}>{member.name}</h4>
                  <p className="text-white/40 text-[10px] uppercase tracking-widest mb-6 font-bold">{member.role}</p>
                  
                  <div className="flex justify-center items-center gap-1 text-[#d4af37] opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="text-[10px] font-bold uppercase tracking-tighter">Профилди көрүү</span>
                    <Sparkles size={12} />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="member-profile"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="max-w-5xl mx-auto"
          >
            <button 
              onClick={() => setSelectedMember(null)}
              className="flex items-center gap-4 text-white/40 hover:text-[#d4af37] mb-12 transition-all group group font-bold uppercase text-xs tracking-widest"
            >
              <div className="p-3 rounded-2xl bg-white/5 group-hover:bg-[#d4af37]/20 transition-colors">
                <ArrowLeft size={20} />
              </div>
              Артка кайтуу
            </button>

            <div className="relative rounded-[60px] border border-white/10 bg-[#0a0f1a]/80 backdrop-blur-3xl overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.5)]">
              <div className="flex flex-col lg:flex-row items-stretch min-h-[500px]">
                {/* Сүрөт бөлүмү */}
                <div className="lg:w-2/5 relative p-8 lg:p-12 flex items-center justify-center bg-gradient-to-br from-[#d4af37]/5 to-transparent">
                  <img 
                    src={selectedMember.image} 
                    className="w-full aspect-square max-w-[320px] rounded-[50px] object-cover border-2 border-white/10 shadow-3xl transform -rotate-2 hover:rotate-0 transition-transform duration-700"
                    alt={selectedMember.name}
                  />
                  {selectedMember.isLeader && (
                    <div className="absolute top-10 right-10 bg-[#d4af37] p-4 rounded-3xl shadow-2xl rotate-12">
                       <Award size={28} className="text-black" />
                    </div>
                  )}
                </div>

                {/* Маалымат бөлүмү */}
                <div className="lg:w-3/5 p-8 lg:p-16 flex flex-col justify-center">
                  <div className="mb-8">
                    <h2 className="text-5xl font-black text-white mb-2 leading-tight">{selectedMember.name}</h2>
                    <p className="text-[#d4af37] text-lg font-bold tracking-[0.3em] uppercase">{selectedMember.role}</p>
                  </div>

                  <div className="grid gap-8 mb-12">
                    {/* Туулган жери */}
                    <div className="flex gap-4">
                      <div className="p-3 h-fit rounded-xl bg-white/5 text-[#d4af37]"><MapPin size={20}/></div>
                      <div>
                        <p className="text-white/30 text-xs font-bold uppercase tracking-widest mb-1">Туулган жери</p>
                        <p className="text-white/90 font-medium">{selectedMember.birthPlace}</p>
                      </div>
                    </div>

                    {/* Миссиясы */}
                    <div className="flex gap-4 text-left">
                      <div className="p-3 h-fit rounded-xl bg-[#d4af37]/10 text-[#d4af37]"><Target size={20}/></div>
                      <div>
                        <p className="text-white/30 text-xs font-bold uppercase tracking-widest mb-1">Максаты</p>
                        <p className="text-white/90 font-medium italic">"{selectedMember.mission}"</p>
                      </div>
                    </div>

                    {/* Өмүр баяны */}
                    <div className="flex gap-4">
                      <div className="p-3 h-fit rounded-xl bg-white/5 text-[#d4af37]"><Users size={20}/></div>
                      <div>
                        <p className="text-white/30 text-xs font-bold uppercase tracking-widest mb-1">Команда жөнүндө</p>
                        <p className="text-white/70 leading-relaxed">{selectedMember.bio}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    {[Instagram, Send, Mail].map((Icon, i) => (
                      <button key={i} className="p-5 bg-white/5 rounded-[24px] border border-white/5 hover:border-[#d4af37] text-white hover:text-[#d4af37] transition-all hover:-translate-y-2">
                        <Icon size={24} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}