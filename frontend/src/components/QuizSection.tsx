import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, Check, X, Award, RotateCcw } from 'lucide-react';
import { quizzes, QuizQuestion } from '../data/quizzes';

export function QuizSection() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState<number[]>([]);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const question = quizzes[currentQuestion];

  const handleAnswer = (answerIndex: number) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(answerIndex);
    setShowResult(true);

    if (answerIndex === question.correctAnswer) {
      setScore(score + 1);
    }

    setAnsweredQuestions([...answeredQuestions, currentQuestion]);
  };

  const handleNext = () => {
    if (currentQuestion < quizzes.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnsweredQuestions([]);
    setQuizCompleted(false);
  };

  if (quizCompleted) {
    const percentage = Math.round((score / quizzes.length) * 100);
    const isPassed = percentage >= 70;

    return (
      <div className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-8 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className={`w-32 h-32 mx-auto mb-6 rounded-full flex items-center justify-center glow-gold ${
                isPassed 
                  ? 'bg-gradient-to-br from-[#10b981] to-[#0f766e]'
                  : 'bg-gradient-to-br from-[#d4af37] to-[#0f766e]'
              }`}
            >
              <Award className="w-16 h-16 text-white" />
            </motion.div>

            <h2 className={`mb-4 ${isPassed ? 'text-[#10b981]' : 'text-[#d4af37]'}`}>
              {isPassed ? 'Куттуктайбыз! 🎉' : 'Жакшы аракет! 💪'}
            </h2>

            <div className="mb-6">
              <div className="text-6xl mb-2">{percentage}%</div>
              <p className="text-white/70 text-lg">
                {score} туура / {quizzes.length} суроо
              </p>
            </div>

            <p className="text-white/80 mb-8 max-w-md mx-auto">
              {isPassed 
                ? 'Абдан жакшы! Сиз Ислам жөнүндө көп билесиз. Дайыма үйрөнүп жана билимиңизди бекемдей бергиле.'
                : 'Жакшы аракет! Дагы көп окуп, кайра аракет кылыңыз. Илим-билим бизди Аллахка жакындатат.'
              }
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRestart}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#0f766e] text-white flex items-center gap-2 justify-center mx-auto glow-gold"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Кайра башта</span>
            </motion.button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring" }}
            className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#d4af37] to-[#0f766e] flex items-center justify-center glow-gold"
          >
            <Brain className="w-10 h-10 text-white" />
          </motion.div>

          <h2 className="mb-4 bg-gradient-to-r from-[#d4af37] to-[#10b981] bg-clip-text text-transparent">
            Ислам Тести
          </h2>
          <p className="text-white/70 text-lg">
            Өз билимиңизди текшерип көрүңүз
          </p>
        </motion.div>

        {/* Progress bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-4 mb-8"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-white/70">Прогресс</span>
            <span className="text-[#d4af37]">
              {currentQuestion + 1} / {quizzes.length}
            </span>
          </div>
          <div className="h-3 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#d4af37] to-[#10b981]"
              initial={{ width: 0 }}
              animate={{ width: `${((currentQuestion + 1) / quizzes.length) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </motion.div>

        {/* Question card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="glass-card p-8 mb-8"
          >
            {/* Category badge */}
            <div className="inline-block px-4 py-2 bg-[#10b981]/20 border border-[#10b981]/30 rounded-full text-[#10b981] mb-6">
              {question.category}
            </div>

            {/* Question */}
            <h3 className="text-white mb-8">{question.question}</h3>

            {/* Options */}
            <div className="space-y-3">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrect = index === question.correctAnswer;
                const showCorrect = showResult && isCorrect;
                const showIncorrect = showResult && isSelected && !isCorrect;

                return (
                  <motion.button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    disabled={selectedAnswer !== null}
                    whileHover={selectedAnswer === null ? { scale: 1.02, x: 5 } : {}}
                    whileTap={selectedAnswer === null ? { scale: 0.98 } : {}}
                    className={`w-full p-4 rounded-xl text-left transition-all ${
                      showCorrect
                        ? 'bg-[#10b981]/20 border-2 border-[#10b981]'
                        : showIncorrect
                        ? 'bg-red-500/20 border-2 border-red-500'
                        : selectedAnswer === null
                        ? 'bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#d4af37]/30'
                        : 'bg-white/5 border border-white/10 opacity-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-white/90">{option}</span>
                      {showCorrect && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-6 h-6 rounded-full bg-[#10b981] flex items-center justify-center"
                        >
                          <Check className="w-4 h-4 text-white" />
                        </motion.div>
                      )}
                      {showIncorrect && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-6 h-6 rounded-full bg-red-500 flex items-center justify-center"
                        >
                          <X className="w-4 h-4 text-white" />
                        </motion.div>
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Explanation */}
            <AnimatePresence>
              {showResult && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-4 bg-white/5 border border-[#d4af37]/20 rounded-xl"
                >
                  <p className="text-sm text-[#d4af37] mb-2">Түшүндүрмө:</p>
                  <p className="text-white/80">{question.explanation}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        {showResult && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleNext}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#0f766e] text-white glow-gold"
            >
              {currentQuestion < quizzes.length - 1 ? 'Кийинки суроо' : 'Натыйжаны көрүү'}
            </motion.button>
          </motion.div>
        )}

        {/* Current score */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-8 text-center text-white/50"
        >
          Учурдагы упай: {score} / {answeredQuestions.length}
        </motion.div>
      </div>
    </div>
  );
}
