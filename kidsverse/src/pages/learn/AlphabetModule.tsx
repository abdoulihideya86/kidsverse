import { useState, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';

interface LetterData {
  letter: string;
  word: string;
  emoji: string;
}

const alphabet: LetterData[] = [
  { letter: 'A', word: 'Apple', emoji: '🍎' }, { letter: 'B', word: 'Ball', emoji: '⚽' },
  { letter: 'C', word: 'Cat', emoji: '🐱' }, { letter: 'D', word: 'Dog', emoji: '🐶' },
  { letter: 'E', word: 'Elephant', emoji: '🐘' }, { letter: 'F', word: 'Fish', emoji: '🐟' },
  { letter: 'G', word: 'Grape', emoji: '🍇' }, { letter: 'H', word: 'House', emoji: '🏠' },
  { letter: 'I', word: 'Ice Cream', emoji: '🍦' }, { letter: 'J', word: 'Jump', emoji: '🦘' },
  { letter: 'K', word: 'Kite', emoji: '🪁' }, { letter: 'L', word: 'Lion', emoji: '🦁' },
  { letter: 'M', word: 'Moon', emoji: '🌙' }, { letter: 'N', word: 'Nut', emoji: '🥜' },
  { letter: 'O', word: 'Orange', emoji: '🍊' }, { letter: 'P', word: 'Panda', emoji: '🐼' },
  { letter: 'Q', word: 'Queen', emoji: '👑' }, { letter: 'R', word: 'Rain', emoji: '🌧️' },
  { letter: 'S', word: 'Star', emoji: '⭐' }, { letter: 'T', word: 'Tree', emoji: '🌳' },
  { letter: 'U', word: 'Umbrella', emoji: '☂️' }, { letter: 'V', word: 'Violin', emoji: '🎻' },
  { letter: 'W', word: 'Whale', emoji: '🐋' }, { letter: 'X', word: 'Xylophone', emoji: '🎵' },
  { letter: 'Y', word: 'Yarn', emoji: '🧶' }, { letter: 'Z', word: 'Zebra', emoji: '🦓' },
];

export default function AlphabetModule() {
  const navigate = useNavigate();
  const { profileId } = useParams<{ profileId: string }>();
  const [activeLetter, setActiveLetter] = useState<LetterData | null>(null);
  const [completedLetters, setCompletedLetters] = useState<Set<string>>(new Set());

  const playPhonicsSound = useCallback((letter: string) => {
    try {
      const ctx = new AudioContext();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      // Different frequencies for different letters to create variety
      const charCode = letter.charCodeAt(0);
      const baseFreq = 200 + (charCode - 65) * 15;

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(baseFreq, ctx.currentTime);
      oscillator.frequency.linearRampToValueAtTime(baseFreq * 1.5, ctx.currentTime + 0.1);
      oscillator.frequency.linearRampToValueAtTime(baseFreq * 0.8, ctx.currentTime + 0.2);

      gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);
      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + 0.3);
    } catch {
      // Web Audio API not available
    }
  }, []);

  const handleLetterClick = (item: LetterData) => {
    setActiveLetter(item);
    playPhonicsSound(item.letter);
    setCompletedLetters((prev) => new Set([...prev, item.letter]));
  };

  const progress = Math.round((completedLetters.size / alphabet.length) * 100);

  return (
    <div className="kv-page">
      <header className="mb-6">
        <button
          onClick={() => navigate(`/kids/${profileId}`)}
          className="kv-button-base bg-kv-gray-200 text-kv-gray-600 px-4 py-2 text-sm mb-4"
          aria-label="Back to home"
        >
          ← Home
        </button>
        <h1 className="text-3xl font-display text-kv-blue">Alphabet & Phonics</h1>
        <p className="text-kv-gray-500 mt-1">Tap a letter to hear its sound!</p>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex justify-between text-sm text-kv-gray-500 mb-1">
            <span>{completedLetters.size} of {alphabet.length} letters explored</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full h-4 bg-kv-gray-100 rounded-full overflow-hidden" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} aria-label="Alphabet learning progress">
            <motion.div
              className="h-full rounded-full bg-kv-blue"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </header>

      {/* Active Letter Detail */}
      {activeLetter && (
        <motion.div
          key={activeLetter.letter}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="kv-card mb-6 text-center bg-gradient-to-r from-kv-blue to-kv-cyan text-white"
          aria-live="polite"
        >
          <span className="text-7xl block mb-2">{activeLetter.emoji}</span>
          <p className="text-6xl font-display mb-1">{activeLetter.letter}</p>
          <p className="text-2xl font-bold opacity-90">is for {activeLetter.word}</p>
        </motion.div>
      )}

      {/* Letter Grid */}
      <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-13 gap-3">
        {alphabet.map((item) => {
          const isCompleted = completedLetters.has(item.letter);
          const isActive = activeLetter?.letter === item.letter;
          return (
            <motion.button
              key={item.letter}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleLetterClick(item)}
              className={`kv-card-interactive flex flex-col items-center gap-1 py-3 ${
                isActive
                  ? 'ring-4 ring-kv-blue bg-kv-blue/10'
                  : isCompleted
                  ? 'bg-kv-green/10'
                  : ''
              }`}
              aria-label={`Letter ${item.letter}, ${item.word}${isCompleted ? ', completed' : ''}`}
            >
              <span className="text-3xl font-display font-bold text-kv-gray-800">{item.letter}</span>
              <span className="text-xl" aria-hidden="true">{item.emoji}</span>
              <span className="text-xs text-kv-gray-500">{item.word}</span>
              {isCompleted && <span className="text-xs text-kv-green">✓</span>}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
