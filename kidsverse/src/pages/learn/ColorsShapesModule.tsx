import { useState, useCallback, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';

interface ColorQuestion {
  type: 'color' | 'shape';
  question: string;
  target: string;
  emoji: string;
  options: { label: string; emoji: string; value: string }[];
}

const questions: ColorQuestion[] = [
  { type: 'color', question: 'Which one is RED?', target: 'red', emoji: '🔴', options: [
    { label: 'Red', emoji: '🔴', value: 'red' }, { label: 'Blue', emoji: '🔵', value: 'blue' },
    { label: 'Green', emoji: '🟢', value: 'green' }, { label: 'Yellow', emoji: '🟡', value: 'yellow' },
  ]},
  { type: 'shape', question: 'Which one is a CIRCLE?', target: 'circle', emoji: '⭕', options: [
    { label: 'Circle', emoji: '⭕', value: 'circle' }, { label: 'Square', emoji: '⬜', value: 'square' },
    { label: 'Triangle', emoji: '🔺', value: 'triangle' }, { label: 'Star', emoji: '⭐', value: 'star' },
  ]},
  { type: 'color', question: 'Which one is BLUE?', target: 'blue', emoji: '🔵', options: [
    { label: 'Orange', emoji: '🟠', value: 'orange' }, { label: 'Blue', emoji: '🔵', value: 'blue' },
    { label: 'Purple', emoji: '🟣', value: 'purple' }, { label: 'Red', emoji: '🔴', value: 'red' },
  ]},
  { type: 'shape', question: 'Which one is a TRIANGLE?', target: 'triangle', emoji: '🔺', options: [
    { label: 'Heart', emoji: '❤️', value: 'heart' }, { label: 'Diamond', emoji: '💎', value: 'diamond' },
    { label: 'Triangle', emoji: '🔺', value: 'triangle' }, { label: 'Circle', emoji: '⭕', value: 'circle' },
  ]},
  { type: 'color', question: 'Which one is GREEN?', target: 'green', emoji: '🟢', options: [
    { label: 'Pink', emoji: '🩷', value: 'pink' }, { label: 'Yellow', emoji: '🟡', value: 'yellow' },
    { label: 'Green', emoji: '🟢', value: 'green' }, { label: 'Blue', emoji: '🔵', value: 'blue' },
  ]},
  { type: 'shape', question: 'Which one is a SQUARE?', target: 'square', emoji: '⬜', options: [
    { label: 'Square', emoji: '⬜', value: 'square' }, { label: 'Oval', emoji: '🥚', value: 'oval' },
    { label: 'Star', emoji: '⭐', value: 'star' }, { label: 'Triangle', emoji: '🔺', value: 'triangle' },
  ]},
  { type: 'color', question: 'Which one is YELLOW?', target: 'yellow', emoji: '🟡', options: [
    { label: 'Green', emoji: '🟢', value: 'green' }, { label: 'Red', emoji: '🔴', value: 'red' },
    { label: 'Yellow', emoji: '🟡', value: 'yellow' }, { label: 'Blue', emoji: '🔵', value: 'blue' },
  ]},
  { type: 'shape', question: 'Which one is a STAR?', target: 'star', emoji: '⭐', options: [
    { label: 'Circle', emoji: '⭕', value: 'circle' }, { label: 'Heart', emoji: '❤️', value: 'heart' },
    { label: 'Square', emoji: '⬜', value: 'square' }, { label: 'Star', emoji: '⭐', value: 'star' },
  ]},
];

export default function ColorsShapesModule() {
  const navigate = useNavigate();
  const { profileId } = useParams<{ profileId: string }>();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [completed, setCompleted] = useState(false);

  const shuffledQuestions = useMemo(() => questions, []);
  const question = shuffledQuestions[currentIndex];
  if (!question) return null;
  const totalQuestions = shuffledQuestions.length;
  const progress = Math.round(((currentIndex) / totalQuestions) * 100);

  const playSound = useCallback((correct: boolean) => {
    try {
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = correct ? 'sine' : 'sawtooth';
      osc.frequency.setValueAtTime(correct ? 523 : 180, ctx.currentTime);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } catch { /* no audio */ }
  }, []);

  const handleAnswer = (value: string) => {
    if (feedback) return;
    const isCorrect = value === question.target;
    setFeedback(isCorrect ? 'correct' : 'wrong');
    playSound(isCorrect);
    if (isCorrect) setScore((s) => s + 1);
    setTimeout(() => {
      setFeedback(null);
      if (currentIndex < totalQuestions - 1) setCurrentIndex((i) => i + 1);
      else setCompleted(true);
    }, 1000);
  };

  if (completed) {
    const stars = score >= 7 ? 3 : score >= 5 ? 2 : 1;
    return (
      <div className="kv-page flex flex-col items-center justify-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="kv-card text-center py-12 px-8">
          <h1 className="text-4xl font-display text-kv-orange mb-4">Colors & Shapes Complete!</h1>
          <p className="text-6xl mb-4" aria-hidden="true">{'⭐'.repeat(stars)}{'☆'.repeat(3 - stars)}</p>
          <p className="text-2xl text-kv-gray-700 mb-2">Score: <span className="font-bold text-kv-orange">{score}/{totalQuestions}</span></p>
          <div className="flex gap-4 justify-center mt-6">
            <button onClick={() => { setCurrentIndex(0); setScore(0); setFeedback(null); setCompleted(false); }} className="kv-button-base bg-kv-orange text-white px-6 py-3 font-display text-lg" aria-label="Play again">Play Again</button>
            <button onClick={() => navigate(`/kids/${profileId}`)} className="kv-button-base bg-kv-gray-200 text-kv-gray-600 px-6 py-3 font-display text-lg" aria-label="Go home">Home</button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="kv-page">
      <header className="mb-6">
        <button onClick={() => navigate(`/kids/${profileId}`)} className="kv-button-base bg-kv-gray-200 text-kv-gray-600 px-4 py-2 text-sm mb-4" aria-label="Back to home">← Home</button>
        <h1 className="text-3xl font-display text-kv-orange">Colors & Shapes</h1>
        <p className="text-kv-gray-500 mt-1">Identify the correct color or shape!</p>
        <div className="mt-4 flex items-center gap-4">
          <div className="flex-1 h-4 bg-kv-gray-100 rounded-full overflow-hidden" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
            <motion.div className="h-full rounded-full bg-kv-orange" animate={{ width: `${progress}%` }} transition={{ duration: 0.5 }} />
          </div>
          <span className="text-sm font-bold text-kv-gray-500">Score: {score}</span>
        </div>
      </header>

      <motion.div key={currentIndex} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="kv-card text-center">
        <span className="text-8xl block mb-4" aria-hidden="true">{question.emoji}</span>
        <h2 className="text-2xl md:text-3xl font-display text-kv-gray-800 mb-8">{question.question}</h2>

        <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto">
          {question.options.map((opt) => {
            const showCorrect = feedback === 'correct' && opt.value === question.target;
            const showWrong = feedback === 'wrong' && opt.value !== question.target;
            return (
              <motion.button
                key={opt.value}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleAnswer(opt.value)}
                disabled={feedback !== null}
                className={`kv-card-interactive flex flex-col items-center gap-2 py-6 ${
                  showCorrect ? 'ring-4 ring-kv-green bg-kv-green/10' : showWrong ? 'opacity-40' : ''
                }`}
                aria-label={`${opt.label}`}
              >
                <span className="text-5xl" aria-hidden="true">{opt.emoji}</span>
                <span className="font-bold text-kv-gray-700">{opt.label}</span>
              </motion.button>
            );
          })}
        </div>

        {feedback && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`text-xl font-bold mt-6 ${feedback === 'correct' ? 'text-kv-green' : 'text-kv-red'}`}>
            {feedback === 'correct' ? '🎉 Yes!' : `No, it's ${question.target}!`}
          </motion.p>
        )}
      </motion.div>
    </div>
  );
}
