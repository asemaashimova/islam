import { motion } from 'motion/react';
import { BookOpen, Heart, Star } from 'lucide-react';

export function StoriesSection() {
  const stories = [
    {
      title: 'Кедейге садака',
      category: 'Мээримдүүлүк',
      story: 'Бир күнү Пайгамбарыбыз ﷺ мечитте олтурганда, бир кедей киши келип жардам сурады. Ал кишиде берерлик эч нерсе жок болгон. Ошондо ал асабалары бир-биринен сурашты. Жигит туруп: "Эй Аллахтын элчиси, менде эки лепешка бар эле, бирин берейин" - деди. Пайгамбар ﷺ ага жылмайып: "Сен өзүңдүн тамагыңдан кыйындыңбы?" - деп сурады. "Жок, Я Расулаллах" - деди ал. Пайгамбар ﷺ: "Анда сен чыныгы садака бердиң"',
      lesson: 'Чыныгы садака - өзүңдү кыйынга салып башкага жардам берүү',
      icon: Heart,
    },
    {
      title: 'Үч кишинин дубасы',
      category: 'Ыкластуулук',
      story: 'Үч жол жүрүүчү үңкүргө кирип, тоо кулап, аларды камап калды. Алар бири-бирине: "Биз өлөбүз, эгер чыныгы ихлас менен дуба кылбасак" - дешти. Биринчиси ата-энесине кылган жакшылыгын, экинчиси адилеттүүлүгүн, үчүнчүсү тазалыгын эстеп дуба кылды. Ар бир дубадан кийин таш бир аз жылды. Акыры үчөө тең бошонуп чыкты.',
      lesson: 'Ыкластуу амалдар Аллахтын алдында кабыл болот',
      icon: Star,
    },
    {
      title: 'Жөнөкөй мусулман',
      category: 'Мүнөз',
      story: 'Асабалары Пайгамбардан ﷺ сурашты: "Бизге ким жардам берет жаннатка кирүүдө?" Пайгамбар ﷺ: "Жакшы мүнөзүү киши" - деди. Алар сурашты: "Көп намаз окуучу, көп ороза кармоочу?" Ал айтты: "Жок, жөнөкөй мусулман, бирок адамдарга жакшы мамиле кылуучу, эч кимге жамандык кылбаган киши - ушул жаннатка жакын"',
      lesson: 'Мүнөз - дининин негизи',
      icon: Heart,
    },
    {
      title: 'Айтылуу дуба',
      category: 'Таваккул',
      story: 'Бир сахабанын төөсү качып кеткен. Башкалар: "Байла төөңдү!" - дешти. Ал: "Мен таваккул кылам Аллахка" - деп жооп берди. Пайгамбар ﷺ угуп: "Эки нерсени кош - таваккулду да кыл, төөңдү да байла" - деди.',
      lesson: 'Таваккул - Аллахка ишенүү, бирок себептерди колдонуу',
      icon: BookOpen,
    },
    {
      title: 'Кууттуу аял',
      category: 'Сабырдуулук',
      story: 'Пайгамбар ﷺ тамактануудан кийин сыйга барып, бир кедей айымдын үйүнөн өткөн. Аял дайыма таштарды жыйып, жолго төшөп турчу. Пайгамбар ﷺ ар күнү ошол жолдон өтүп турчу. Бир күнү ташты көрбөй, ал айыл эмне болгонун сурады. Айткандай, аял өлүп кеткен экен. Пайгамбар ﷺ аял үчүн дуба кылды жана анын сабырдуулугун мактады.',
      lesson: 'Сабырдуулук - Аллахтын сыйлыгы',
      icon: Star,
    },
    {
      title: 'Энелердин аяктары',
      category: 'Ата-эне',
      story: 'Бир сахаба Пайгамбардан ﷺ: "Кимге жакшылык кылайын?" - деп сурады. "Энеңе" - деди. "Андан кийин кимге?" "Энеңе". "Андан кийин?" "Энеңе". "Андан кийин?" "Атаңа"',
      lesson: 'Энелер үч жолу аталды - алардын хакы чоң',
      icon: Heart,
    },
  ];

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
          <h2 className="mb-4 bg-gradient-to-r from-[#d4af37] to-[#10b981] bg-clip-text text-transparent">
            Пайгамбардын ﷺ жашоосунан окуялар
          </h2>
          <p className="text-white/70 text-lg max-w-3xl mx-auto">
            Сахих риваяттар, терең сабактар жана өмүргө үлгү
          </p>
        </motion.div>

        {/* Stories grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {stories.map((story, index) => {
            const Icon = story.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <motion.div
                  whileHover={{ scale: 1.03, y: -5 }}
                  className="glass-card p-6 h-full cursor-pointer group"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-[#d4af37] mb-2">{story.title}</h3>
                      <div className="inline-block px-3 py-1 bg-[#10b981]/20 border border-[#10b981]/30 rounded-full text-[#10b981] text-sm">
                        {story.category}
                      </div>
                    </div>
                    <motion.div
                      className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#d4af37] to-[#0f766e] flex items-center justify-center glow-gold flex-shrink-0"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </motion.div>
                  </div>

                  {/* Story text */}
                  <div className="mb-4 text-white/80 leading-relaxed text-sm">
                    {story.story}
                  </div>

                  {/* Lesson */}
                  <div className="border-t border-[#d4af37]/20 pt-4">
                    <p className="text-xs text-[#10b981] mb-1">Сабак:</p>
                    <p className="text-white/90 italic">{story.lesson}</p>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 glass-card p-8 border-2 border-[#d4af37]/30"
        >
          <div className="text-center">
            <p className="text-[#d4af37] text-xl mb-4">
              صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ
            </p>
            <p className="text-white/80 text-lg mb-2">
              Аллахтын салаваты жана салaмы болсун Пайгамбарыбызга
            </p>
            <p className="text-white/60">
              Анын жашоосу - бизге үлгү, анын сөздөрү - бизге нур
            </p>
          </div>
        </motion.div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#0f766e] text-white glow-gold"
          >
            Дагы көп окуялар
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
