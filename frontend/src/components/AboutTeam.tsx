import React from 'react';

const team = [
  { name: "Сиздин Атыңыз", role: "Долбоор Лидери", bio: "Идеянын автору жана команда башчысы.", color: "#d4af37" },
  { name: "Аты Жөнү", role: "Программист", bio: "Сайттын техникалык түзүлүшүнө жооптуу.", color: "#d4af37" },
  { name: "Аты Жөнү", role: "Дизайнер", bio: "Интерфейс жана эстетика чебери.", color: "#d4af37" },
  { name: "Аты Жөнү", role: "Контентчи", bio: "Маалыматтардын тактыгын көзөмөлдөйт.", color: "#d4af37" },
  { name: "Аты Жөнү", role: "Маркетолог", bio: "Долбоорду элге жайылтуу адиси.", color: "#d4af37" },
];

export const AboutTeam = () => {
  return (
    <div className="min-h-screen bg-[#050b1a] p-8 text-white">
      {/* Максат бөлүмү */}
      <div className="max-w-4xl mx-auto text-center mb-16 p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md">
        <h1 className="text-4xl font-bold text-[#d4af37] mb-6">Биздин максат</h1>
        <p className="text-lg text-white/70 leading-relaxed">
          Биз — заманбап технологиялар аркылуу ар бир адамдын жүрөгүнө ыйман нурун жеткирүүнү көздөйбүз. 
          Бул сайт — жүрөктөргө нур чачуу максатында бириккен 5 адистин эмгеги.
        </p>
      </div>

      {/* Команда мүчөлөрү */}
      <div className="flex flex-wrap justify-center gap-8 max-w-6xl mx-auto">
        {team.map((member, index) => (
          <div key={index} className="w-64 p-6 rounded-2xl border border-white/10 bg-white/5 hover:border-[#d4af37] transition-all group text-center">
            <div className="w-24 h-24 mx-auto mb-4 rounded-full border-2 border-[#d4af37] p-1 overflow-hidden">
               <div className="w-full h-full rounded-full bg-slate-700 flex items-center justify-center text-2xl font-bold">
                 {member.name[0]}
               </div>
            </div>
            <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
            <span className="text-[#d4af37] text-xs font-bold uppercase tracking-widest block mb-3">
              {member.role}
            </span>
            <p className="text-white/50 text-sm leading-snug">
              {member.bio}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};