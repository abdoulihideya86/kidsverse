import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';

interface Word {
  word: string;
  emoji: string;
  hint: string;
  category: string;
}

const words: Word[] = [
  { word: 'apple', emoji: '🍎', hint: 'A red or green fruit', category: 'food' },
  { word: 'cat', emoji: '🐱', hint: 'A small furry pet that purrs', category: 'animals' },
  { word: 'sun', emoji: '☀️', hint: 'It shines in the sky during the day', category: 'nature' },
  { word: 'book', emoji: '📖', hint: 'You read stories in this', category: 'objects' },
  { word: 'tree', emoji: '🌳', hint: 'It has leaves and grows tall', category: 'nature' },
  { word: 'fish', emoji: '🐟', hint: 'It swims in water', category: 'animals' },
  { word: 'moon', emoji: '🌙', hint: 'You see it at night in the sky', category: 'nature' },
  { word: 'cake', emoji: '🎂', hint: 'Sweet treat for birthdays', category: 'food' },
  { word: 'bird', emoji: '🐦', hint: 'It has wings and can fly', category: 'animals' },
  { word: 'rain', emoji: '🌧️', hint: 'Water falling from clouds', category: 'nature' },
  { word: 'star', emoji: '⭐', hint: 'It twinkles in the night sky', category: 'nature' },
  { word: 'frog', emoji: '🐸', hint: 'Green animal that jumps and says ribbit', category: 'animals' },
  { word: 'blue', emoji: '🔵', hint: 'Color of the ocean and sky', category: 'colors' },
  { word: 'drum', emoji: '🥁', hint: 'A musical instrument you hit', category: 'objects' },
  { word: 'ship', emoji: '🚢', hint: 'It sails on the ocean', category: 'objects' },
];

export default function SpellingBee() {
  const navigate = useNavigate();
  const { profileId } = useParams<{ profileId: string }>();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [completed, setCompleted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const word = words[currentIndex];
  if (!word) return null;
  const totalQuestions = words.length;

  const speakWord = useCallback((text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      utterance.pitch = 1.1;
      window.speechSynthesis.speak(utterance);
    }
  }, []);

  useEffect(() => {
    speakWord(word.word);
    setInput('');
    setShowHint(false);
    setFeedback(null);
    inputRef.current?.focus();
  }, [currentIndex, speakWord, word.word]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || feedback) return;

    const isCorrect = input.trim().toLowerCase() === word.word.toLowerCase();
    setFeedback(isCorrect ? 'correct' : 'wrong');

    if (isCorrect) {
      setScore((s) => s + 1);
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > bestStreak) setBestStreak(newStreak);
    } else {
      setStreak(0);
    }

    setTimeout(() => {
      if (currentIndex < totalQuestions - 1) {
        setCurrentIndex((i) => i + 1);
      } else {
        setCompleted(true);
      }
    }, 1500);
  };

  if (completed) {
    const stars = score >= 12 ? 3 : score >= 9 ? 2 : score >= 5 ? 1 : 0;
    return (
      <div className="kv-page flex flex-col items-center justify-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="kv-card text-center py-12 px-8">
          <h1 className="text-4xl font-display text-kv-yellow mb-4">🐝 Spelling Bee Complete!</h1>
          <p className="text-6xl mb-4" aria-hidden="true">{'⭐'.repeat(stars)}{'☆'.repeat(3 - stars)}</p>
          <p className="text-xl text-kv-gray-700 mb-1">Score: <span className="font-bold text-kv-blue">{score}/{totalQuestions}</span></p>
          <p className="text-lg text-kv-gray-500 mb-6">Best Streak: <span className="font-bold text-kv-orange">{bestStreak}</span> 🔥</p>
          <div className="flex gap-4 justify-center">
            <button onClick={() => { setCurrentIndex(0); setScore(0); setStreak(0); setBestStreak(0); setCompleted(false); }} className="kv-button-base bg-kv-yellow text-kv-gray-800 px-6 py-3 font-display text-lg" aria-label="Play again">Play Again</button>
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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-display text-kv-yellow">Spelling Bee</h1>
            <p className="text-kv-gray-500 text-sm mt-1">Listen and spell the word!</p>
          </div>
          <div className="flex gap-3 text-sm font-bold text-kv-gray-600">
            <span>✅ {score}</span>
            <span>🔥 {streak}</span>
            <span>{currentIndex + 1}/{totalQuestions}</span>
          </div>
        </div>
        <div className="mt-3 w-full h-3 bg-kv-gray-100 rounded-full overflow-hidden" role="progressbar" aria-valuenow={Math.round((currentIndex / totalQuestions) * 100)} aria-valuemin={0} aria-valuemax={100}>
          <motion.div className="h-full rounded-full bg-kv-yellow" animate={{ width: `${(currentIndex / totalQuestions) * 100}%` }} />
        </div>
      </header>

      <motion.div key={currentIndex} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="kv-card text-center max-w-lg mx-auto">
        <button
          onClick={() => speakWord(word.word)}
          className="w-24 h-24 rounded-full bg-kv-yellow flex items-center justify-center mx-auto mb-4 shadow-button hover:shadow-button-hover transition-shadow"
          aria-label="Hear the word again"
        >
          <span className="text-4xl" aria-hidden="true">🔊</span>
        </button>
        <span className="text-6xl block mb-2" aria-hidden="true">{word.emoji}</span>
        <p className="text-sm text-kv-gray-400 mb-4">Category: {word.category}</p>

        {showHint && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-lg text-kv-orange mb-4 italic">{word.hint}</motion.p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full px-6 py-4 rounded-2xl border-2 border-kv-gray-200 focus:border-kv-yellow focus:outline-none text-2xl text-center font-bold tracking-widest"
            placeholder="Type the word..."
            autoComplete="off"
            autoCapitalize="none"
            disabled={feedback !== null}
            aria-label="Type the word you hear"
          />
          <div className="flex gap-3 justify-center">
            {!showHint && (
              <button type="button" onClick={() => setShowHint(true)} className="kv-button-base bg-kv-gray-200 text-kv-gray-600 px-4 py-2 text-sm" aria-label="Show hint">💡 Hint</button>
            )}
            <button type="submit" disabled={!input.trim() || feedback !== null} className="kv-button-base bg-kv-yellow text-kv-gray-800 px-8 py-3 font-display text-lg disabled:opacity-50" aria-label="Submit your answer">
              Submit
            </button>
          </div>
        </form>

        {feedback && (
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`text-xl font-bold mt-4 ${feedback === 'correct' ? 'text-kv-green' : 'text-kv-red'}`}>
            {feedback === 'correct' ? '🎉 Correct!' : `The word was: ${word.word}`}
          </motion.p>
        )}
      </motion.div>
    </div>
  );
}
