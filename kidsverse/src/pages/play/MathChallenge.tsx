import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { DifficultyLevel } from '@/types';

function generateProblem(difficulty: DifficultyLevel) {
  let num1: number, num2: number, operator: string, answer: number;

  switch (difficulty) {
    case 'easy':
      operator = Math.random() > 0.5 ? '+' : '-';
      num1 = Math.floor(Math.random() * 10) + 1;
      num2 = Math.floor(Math.random() * 10) + 1;
      if (operator === '-' && num2 > num1) [num1, num2] = [num2, num1];
      answer = operator === '+' ? num1 + num2 : num1 - num2;
      break;
    case 'medium':
      const ops = ['+', '-', '×'];
      operator = ops[Math.floor(Math.random() * ops.length)]!;
      if (operator === '×') {
        num1 = Math.floor(Math.random() * 10) + 2;
        num2 = Math.floor(Math.random() * 10) + 2;
        answer = num1 * num2;
      } else {
        num1 = Math.floor(Math.random() * 50) + 10;
        num2 = Math.floor(Math.random() * 20) + 1;
        if (operator === '-' && num2 > num1) [num1, num2] = [num2, num1];
        answer = operator === '+' ? num1 + num2 : num1 - num2;
      }
      break;
    case 'hard':
      const hardOps = ['+', '-', '×', '÷'];
      operator = hardOps[Math.floor(Math.random() * hardOps.length)]!;
      if (operator === '÷') {
        num2 = Math.floor(Math.random() * 12) + 2;
        answer = Math.floor(Math.random() * 12) + 2;
        num1 = num2 * answer;
      } else if (operator === '×') {
        num1 = Math.floor(Math.random() * 12) + 2;
        num2 = Math.floor(Math.random() * 12) + 2;
        answer = num1 * num2;
      } else {
        num1 = Math.floor(Math.random() * 100) + 20;
        num2 = Math.floor(Math.random() * 50) + 10;
        if (operator === '-' && num2 > num1) [num1, num2] = [num2, num1];
        answer = operator === '+' ? num1 + num2 : num1 - num2;
      }
      break;
  }

  // Generate wrong answers
  const options = new Set<number>([answer]);
  while (options.size < 4) {
    const offset = Math.floor(Math.random() * 10) + 1;
    const wrong = Math.random() > 0.5 ? answer + offset : answer - offset;
    if (wrong >= 0 && wrong !== answer) options.add(wrong);
  }

  return {
    num1, num2, operator, answer,
    question: `${num1} ${operator} ${num2}`,
    options: Array.from(options).sort(() => Math.random() - 0.5),
  };
}

const TOTAL_QUESTIONS = 15;
const TIME_LIMITS: Record<DifficultyLevel, number> = { easy: 60, medium: 45, hard: 30 };

export default function MathChallenge() {
  const navigate = useNavigate();
  const { profileId } = useParams<{ profileId: string }>();
  const [difficulty, setDifficulty] = useState<DifficultyLevel | null>(null);
  const [problem, setProblem] = useState<ReturnType<typeof generateProblem> | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [completed, setCompleted] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const nextProblem = useCallback(() => {
    if (!difficulty) return;
    const p = generateProblem(difficulty);
    setProblem(p);
    setFeedback(null);
    setTimeLeft(TIME_LIMITS[difficulty]);
  }, [difficulty]);

  useEffect(() => {
    if (difficulty && currentIndex < TOTAL_QUESTIONS && !completed) {
      nextProblem();
    }
  }, [difficulty, currentIndex, completed, nextProblem]);

  useEffect(() => {
    if (timeLeft > 0 && !feedback && !completed) {
      timerRef.current = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    } else if (timeLeft === 0 && !feedback && !completed && problem) {
      // Time's up
      setFeedback('wrong');
      setTimeout(() => {
        if (currentIndex < TOTAL_QUESTIONS - 1) setCurrentIndex((i) => i + 1);
        else setCompleted(true);
      }, 1000);
    }
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [timeLeft, feedback, completed, currentIndex, problem]);

  const handleAnswer = (answer: number) => {
    if (feedback || !problem) return;
    const isCorrect = answer === problem.answer;
    setFeedback(isCorrect ? 'correct' : 'wrong');
    if (isCorrect) setScore((s) => s + 1);
    setTimeout(() => {
      if (currentIndex < TOTAL_QUESTIONS - 1) setCurrentIndex((i) => i + 1);
      else setCompleted(true);
    }, 1000);
  };

  const startGame = (level: DifficultyLevel) => {
    setDifficulty(level);
    setCurrentIndex(0);
    setScore(0);
    setCompleted(false);
  };

  // Difficulty selection
  if (!difficulty) {
    return (
      <div className="kv-page flex flex-col items-center justify-center">
        <button onClick={() => navigate(`/kids/${profileId}`)} className="kv-button-base bg-kv-gray-200 text-kv-gray-600 px-4 py-2 text-sm mb-8 self-start" aria-label="Back to home">← Home</button>
        <h1 className="text-4xl font-display text-kv-red mb-2">Math Challenge</h1>
        <p className="text-kv-gray-500 text-lg mb-8 text-center">Solve math problems before time runs out!</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-lg">
          {([
            { level: 'easy' as DifficultyLevel, emoji: '😊', label: 'Easy', desc: '+ and -, numbers 1-20' },
            { level: 'medium' as DifficultyLevel, emoji: '🤔', label: 'Medium', desc: '+, -, ×, numbers 1-50' },
            { level: 'hard' as DifficultyLevel, emoji: '🧠', label: 'Hard', desc: 'All operations, numbers 1-100' },
          ]).map(({ level, emoji, label, desc }) => (
            <motion.button key={level} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => startGame(level)} className="kv-card-interactive flex flex-col items-center gap-2 py-8" aria-label={`Start ${label} difficulty`}>
              <span className="text-4xl" aria-hidden="true">{emoji}</span>
              <span className="font-display font-bold text-kv-gray-700">{label}</span>
              <span className="text-sm text-kv-gray-400">{desc}</span>
            </motion.button>
          ))}
        </div>
      </div>
    );
  }

  // Completion screen
  if (completed) {
    const percent = Math.round((score / TOTAL_QUESTIONS) * 100);
    const stars = percent >= 90 ? 3 : percent >= 70 ? 2 : percent >= 50 ? 1 : 0;
    return (
      <div className="kv-page flex flex-col items-center justify-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="kv-card text-center py-12 px-8">
          <h1 className="text-4xl font-display text-kv-red mb-4">🧮 Challenge Complete!</h1>
          <p className="text-6xl mb-4" aria-hidden="true">{'⭐'.repeat(stars)}{'☆'.repeat(3 - stars)}</p>
          <p className="text-2xl text-kv-gray-700 mb-6">Score: <span className="font-bold text-kv-red">{score}/{TOTAL_QUESTIONS}</span> ({percent}%)</p>
          <div className="flex gap-4 justify-center">
            <button onClick={() => startGame(difficulty)} className="kv-button-base bg-kv-red text-white px-6 py-3 font-display text-lg" aria-label="Play again">Play Again</button>
            <button onClick={() => setDifficulty(null)} className="kv-button-base bg-kv-gray-200 text-kv-gray-600 px-6 py-3 font-display text-lg" aria-label="Change difficulty">Change Level</button>
            <button onClick={() => navigate(`/kids/${profileId}`)} className="kv-button-base bg-kv-gray-200 text-kv-gray-600 px-6 py-3 font-display text-lg" aria-label="Go home">Home</button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (!problem) return null;

  return (
    <div className="kv-page">
      <header className="mb-6">
        <button onClick={() => { setDifficulty(null); }} className="kv-button-base bg-kv-gray-200 text-kv-gray-600 px-4 py-2 text-sm mb-4" aria-label="Back to difficulty selection">← Back</button>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-display text-kv-red">Math Challenge</h1>
            <p className="text-sm text-kv-gray-400">Question {currentIndex + 1} of {TOTAL_QUESTIONS}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className={`text-2xl font-display font-bold ${timeLeft <= 10 ? 'text-kv-red animate-pulse' : 'text-kv-gray-700'}`}>
              ⏱️ {timeLeft}s
            </span>
            <span className="text-sm font-bold text-kv-gray-500">Score: {score}</span>
          </div>
        </div>
        <div className="mt-3 w-full h-3 bg-kv-gray-100 rounded-full overflow-hidden">
          <motion.div className="h-full rounded-full bg-kv-red" animate={{ width: `${(currentIndex / TOTAL_QUESTIONS) * 100}%` }} />
        </div>
      </header>

      <motion.div key={currentIndex} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="kv-card text-center max-w-lg mx-auto py-10">
        <p className="text-5xl md:text-6xl font-display font-bold text-kv-gray-800 mb-10 tracking-wider">{problem.question} = ?</p>

        <div className="grid grid-cols-2 gap-4">
          {problem.options.map((opt) => {
            const isCorrect = opt === problem.answer;
            const showCorrect = feedback === 'correct' && isCorrect;
            const showWrong = feedback === 'wrong' && !isCorrect;
            return (
              <motion.button
                key={opt}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleAnswer(opt)}
                disabled={feedback !== null}
                className={`kv-button-base py-5 text-3xl font-display ${
                  showCorrect ? 'bg-kv-green text-white ring-4 ring-kv-green/30' : showWrong ? 'bg-kv-gray-200 text-kv-gray-400' : 'bg-white text-kv-gray-800 border-2 border-kv-gray-200 hover:border-kv-red'
                }`}
                aria-label={`Answer: ${opt}`}
              >
                {opt}
              </motion.button>
            );
          })}
        </div>

        {feedback && (
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`text-xl font-bold mt-6 ${feedback === 'correct' ? 'text-kv-green' : 'text-kv-red'}`}>
            {feedback === 'correct' ? '🎉 Correct!' : `The answer was ${problem.answer}`}
          </motion.p>
        )}
      </motion.div>
    </div>
  );
}
