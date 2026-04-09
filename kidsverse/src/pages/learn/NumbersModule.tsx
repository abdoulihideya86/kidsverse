import { useState, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';

interface CountChallenge {
  id: number;
  emoji: string;
  label: string;
  count: number;
  options: number[];
}

const challenges: CountChallenge[] = [
  { id: 1, emoji: '🍎', label: 'Apples', count: 3, options: [2, 3, 4, 5] },
  { id: 2, emoji: '🌟', label: 'Stars', count: 5, options: [3, 4, 5, 6] },
  { id: 3, emoji: '🐠', label: 'Fish', count: 7, options: [6, 7, 8, 9] },
  { id: 4, emoji: '🦋', label: 'Butterflies', count: 4, options: [2, 3, 4, 6] },
  { id: 5, emoji: '🎈', label: 'Balloons', count: 8, options: [7, 8, 9, 10] },
  { id: 6, emoji: '🌺', label: 'Flowers', count: 6, options: [4, 5, 6, 8] },
  { id: 7, emoji: '🐶', label: 'Dogs', count: 2, options: [1, 2, 3, 4] },
  { id: 8, emoji: '🍪', label: 'Cookies', count: 9, options: [8, 9, 10, 11] },
  { id: 9, emoji: '🐝', label: 'Bees', count: 10, options: [8, 9, 10, 12] },
  { id: 10, emoji: '🌈', label: 'Rainbows', count: 1, options: [1, 2, 3, 4] },
];

export default function NumbersModule() {
  const navigate = useNavigate();
  const { profileId } = useParams<{ profileId: string }>();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [completed, setCompleted] = useState(false);

  const challenge = challenges[currentIndex];
  if (!challenge) return null;
  const totalQuestions = challenges.length;
  const progress = Math.round(((currentIndex) / totalQuestions) * 100);

  const playFeedbackSound = useCallback((correct: boolean) => {
    try {
      const ctx = new AudioContext();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(correct ? 523 : 200, ctx.currentTime);
      oscillator.frequency.linearRampToValueAtTime(correct ? 659 : 150, ctx.currentTime + 0.15);
      gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);
      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);
      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + 0.3);
    } catch { /* no audio */ }
  }, []);

  const handleAnswer = (answer: number) => {
    if (feedback) return;
    const isCorrect = answer === challenge.count;
    setFeedback(isCorrect ? 'correct' : 'wrong');
    playFeedbackSound(isCorrect);
    if (isCorrect) setScore((s) => s + 1);

    setTimeout(() => {
      setFeedback(null);
      if (currentIndex < totalQuestions - 1) {
        setCurrentIndex((i) => i + 1);
      } else {
        setCompleted(true);
      }
    }, 1200);
  };

  const resetGame = () => {
    setCurrentIndex(0);
    setScore(0);
    setFeedback(null);
    setCompleted(false);
  };

  if (completed) {
    const stars = score >= 9 ? 3 : score >= 7 ? 2 : score >= 5 ? 1 : 0;
    return (
      <div className="kv-page flex flex-col items-center justify-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="kv-card text-center py-12 px-8">
          <h1 className="text-4xl font-display text-kv-green mb-4">Great Job!</h1>
          <p className="text-6xl mb-4" aria-hidden="true">
            {'⭐'.repeat(stars)}{'☆'.repeat(3 - stars)}
          </p>
          <p className="text-2xl text-kv-gray-700 mb-2">
            You got <span className="font-bold text-kv-blue">{score}</span> out of <span className="font-bold">{totalQuestions}</span> correct!
          </p>
          <p className="text-lg text-kv-gray-500 mb-8">{stars === 3 ? 'Perfect score! Amazing!' : stars >= 2 ? 'Well done! Keep practicing!' : 'Good try! Let\'s practice more!'}</p>
          <div className="flex gap-4 justify-center">
            <button onClick={resetGame} className="kv-button-base bg-kv-blue text-white px-6 py-3 font-display text-lg" aria-label="Play again">
              Play Again
            </button>
            <button onClick={() => navigate(`/kids/${profileId}`)} className="kv-button-base bg-kv-gray-200 text-kv-gray-600 px-6 py-3 font-display text-lg" aria-label="Go back home">
              Home
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="kv-page">
      <header className="mb-6">
        <button onClick={() => navigate(`/kids/${profileId}`)} className="kv-button-base bg-kv-gray-200 text-kv-gray-600 px-4 py-2 text-sm mb-4" aria-label="Back to home">← Home</button>
        <h1 className="text-3xl font-display text-kv-green">Numbers & Counting</h1>
        <p className="text-kv-gray-500 mt-1">Count the objects and pick the right number!</p>
        <div className="mt-4 flex items-center gap-4">
          <div className="flex-1 h-4 bg-kv-gray-100 rounded-full overflow-hidden" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
            <motion.div className="h-full rounded-full bg-kv-green" animate={{ width: `${progress}%` }} transition={{ duration: 0.5 }} />
          </div>
          <span className="text-sm font-bold text-kv-gray-500">Score: {score}</span>
        </div>
      </header>

      {/* Counting Area */}
      <motion.div key={challenge.id} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} className="kv-card mb-6">
        <p className="text-center text-lg text-kv-gray-600 mb-4">How many {challenge.label} do you see?</p>
        <div className="flex flex-wrap justify-center gap-2 mb-6" aria-label={`${challenge.count} ${challenge.label}`}>
          {Array.from({ length: challenge.count }, (_, i) => (
            <motion.span
              key={i}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: i * 0.05 }}
              className="text-5xl md:text-6xl"
              aria-hidden="true"
            >
              {challenge.emoji}
            </motion.span>
          ))}
        </div>

        {/* Answer Options */}
        <div className="grid grid-cols-4 gap-4">
          {challenge.options.map((opt) => {
            const isSelected = feedback !== null;
            const isCorrect = opt === challenge.count;
            const showCorrect = isSelected && isCorrect;
            const showWrong = isSelected && feedback === 'wrong' && opt !== challenge.count;
            return (
              <motion.button
                key={opt}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleAnswer(opt)}
                disabled={feedback !== null}
                className={`kv-button-base py-6 text-3xl font-display text-center transition-colors ${
                  showCorrect
                    ? 'bg-kv-green text-white ring-4 ring-kv-green/30'
                    : showWrong
                    ? 'bg-kv-gray-200 text-kv-gray-400'
                    : 'bg-white text-kv-gray-800 border-2 border-kv-gray-200 hover:border-kv-green'
                }`}
                aria-label={`Answer: ${opt}${showCorrect ? ', correct!' : showWrong ? ', wrong' : ''}`}
              >
                {opt}
              </motion.button>
            );
          })}
        </div>

        {/* Feedback */}
        {feedback && (
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`text-center text-xl font-bold mt-4 ${feedback === 'correct' ? 'text-kv-green' : 'text-kv-red'}`}>
            {feedback === 'correct' ? '🎉 Correct!' : `Oops! It was ${challenge.count}`}
          </motion.p>
        )}
      </motion.div>
    </div>
  );
}
