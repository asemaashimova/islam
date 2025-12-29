import { useEffect, useState } from 'react';

interface Question {
  id: number;
  text: string;
}

const questions: Question[] = [
  { id: 1, text: "Аль-Фатиха" },
  { id: 2, text: "Аль-Бакара" },
  { id: 3, text: "Аль-Имран" },
  { id: 4, text: "Ан-Ниса" },
  { id: 5, text: "Аль-Маида" },
  { id: 6, text: "Аль-Ан'ам" },
  { id: 7, text: "Аль-А'раф" },
  { id: 8, text: "Аль-Анфаль" },
  { id: 9, text: "Ат-Тауба" },
  { id: 10, text: "Юнус" },
  { id: 11, text: "Худ" },
  { id: 12, text: "Юсуф" },
  { id: 13, text: "Ар-Раад" },
  { id: 14, text: "Ибрахим" },
  { id: 15, text: "Аль-Хиджр" },
  { id: 16, text: "Ан-Нахл" },
  { id: 17, text: "Аль-Исра" },
  { id: 18, text: "Аль-Кахф" },
  { id: 19, text: "Марьям" },
  { id: 20, text: "Таа-Ха" },
  { id: 21, text: "Аль-Анбийа" },
  { id: 22, text: "Аль-Хадж" },
  { id: 23, text: "Аль-Муминун" },
  { id: 24, text: "Ан-Нур" },
  { id: 25, text: "Аль-Фуркан" },
  { id: 26, text: "Аш-Шуара" },
  { id: 27, text: "Ан-Намль" },
  { id: 28, text: "Аль-Касас" },
  { id: 29, text: "Аль-Анкбут" },
  { id: 30, text: "Ар-Рум" },
  { id: 31, text: "Лукман" },
  { id: 32, text: "Ас-Саджда" },
  { id: 33, text: "Аль-Ахзаб" },
  { id: 34, text: "Саба" },
  { id: 35, text: "Фатир" },
  { id: 36, text: "Ясин" },
  { id: 37, text: "Ас-Саффат" },
  { id: 38, text: "Сад" },
  { id: 39, text: "Аз-Зумар" },
  { id: 40, text: "Гафир" },
  { id: 41, text: "Фуссилат" },
  { id: 42, text: "Аш-Шура" },
  { id: 43, text: "Аз-Зухруф" },
  { id: 44, text: "Ад-Духан" },
  { id: 45, text: "Аль-Джасия" },
  { id: 46, text: "Аль-Ахкаф" },
  { id: 47, text: "Мухаммед" },
  { id: 48, text: "Аль-Фатх" },
  { id: 49, text: "Аль-Худжурат" },
  { id: 50, text: "Каф" },
  { id: 51, text: "Аз-Зарият" },
  { id: 52, text: "Ат-Тур" },
  { id: 53, text: "Ан-Наджм" },
  { id: 54, text: "Аль-Камар" },
  { id: 55, text: "Ар-Рахман" },
  { id: 56, text: "Аль-Вакиа" },
  { id: 57, text: "Аль-Хадид" },
  { id: 58, text: "Аль-Муджадила" },
  { id: 59, text: "Аль-Хашр" },
  { id: 60, text: "Аль-Мумтахина" },
  { id: 61, text: "Ас-Сафф" },
  { id: 62, text: "Аль-Джумуа" },
  { id: 63, text: "Аль-Мунафикун" },
  { id: 64, text: "Ат-Тагабун" },
  { id: 65, text: "Ат-Талак" },
  { id: 66, text: "Ат-Тахрим" },
  { id: 67, text: "Аль-Мульк" },
  { id: 68, text: "Аль-Калям" },
  { id: 69, text: "Аль-Хакка" },
  { id: 70, text: "Аль-Мааридж" },
  { id: 71, text: "Нух" },
  { id: 72, text: "Аль-Джинн" },
  { id: 73, text: "Аль-Муззаммиль" },
  { id: 74, text: "Аль-Муддассир" },
  { id: 75, text: "Аль-Кийама" },
  { id: 76, text: "Аль-Инсан" },
  { id: 77, text: "Аль-Мурсалят" },
  { id: 78, text: "Ан-Наба" },
  { id: 79, text: "Ан-Назиат" },
  { id: 80, text: "Абаса" },
  { id: 81, text: "Ат-Таквир" },
  { id: 82, text: "Аль-Инфитар" },
  { id: 83, text: "Аль-Мутаффифин" },
  { id: 84, text: "Аль-Иншикак" },
  { id: 85, text: "Аль-Бурудж" },
  { id: 86, text: "Ат-Тарик" },
  { id: 87, text: "Аль-Алаа" },
  { id: 88, text: "Аль-Гашия" },
  { id: 89, text: "Аль-Фаджр" },
  { id: 90, text: "Аль-Балаад" },
  { id: 91, text: "Аш-Шамс" },
  { id: 92, text: "Аль-Лейль" },
  { id: 93, text: "Ад-Духа" },
  { id: 94, text: "Аш-Шарh" },
  { id: 95, text: "Ат-Тин" },
  { id: 96, text: "Аль-Алак" },
  { id: 97, text: "Аль-Кадр" },
  { id: 98, text: "Аль-Баййина" },
  { id: 99, text: "Аз-Залзала" },
  { id: 100, text: "Аль-Адийят" },
  { id: 101, text: "Аль-Карийа" },
  { id: 102, text: "Ат-Такатур" },
  { id: 103, text: "Аль-Аср" },
  { id: 104, text: "Аль-Хумаза" },
  { id: 105, text: "Аль-Филак" },
  { id: 106, text: "Ан-Наср" },
  { id: 107, text: "Аль-Масад" },
  { id: 108, text: "Аль-Ихлас" },
  { id: 109, text: "Аль-Фалак" },
  { id: 110, text: "Ан-Нас" },
  { id: 111, text: "Аль-Каф" },
  { id: 112, text: "Аль-Малак" },
  { id: 113, text: "Аль-Кийам" },
  { id: 114, text: "Аль-Мурсу" },
];

export function Questions114() {
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);

  useEffect(() => {
    if (questions.length > 0) setCurrentQuestion(questions[0]);
  }, []);

  const playAudio = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar-SA'; // араб тилинде окуу
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold text-[#d4af37]">Курандагы 114 сүрөлөр</h1>
      <div className="space-y-2">
        {questions.map((q) => (
          <button
            key={q.id}
            onClick={() => {
              setCurrentQuestion(q);
              playAudio(q.text);
            }}
            className="w-full text-left px-4 py-3 rounded-xl bg-white/10 text-white hover:bg-gradient-to-r from-[#d4af37] to-[#0f766e]"
          >
            {q.text}
          </button>
        ))}
      </div>

      {currentQuestion && (
        <div className="mt-6 p-4 rounded-xl bg-white/10 text-white">
          <h2 className="text-lg font-semibold">{currentQuestion.text}</h2>
          <button
            onClick={() => playAudio(currentQuestion.text)}
            className="mt-2 px-4 py-2 bg-gradient-to-r from-[#d4af37] to-[#0f766e] rounded-xl text-white"
          >
            Окууну кайра жаңыртуу
          </button>
        </div>
      )}
    </div>
  );
}
