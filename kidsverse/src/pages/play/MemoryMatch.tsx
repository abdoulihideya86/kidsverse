import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { DifficultyLevel } from '@/types';

const EMOJIS = ['🐱', '🐶', '🦊', '🐼', '🦁', '🐸', '🐵', '🦋', '🐬', '🦉', '🐝', '🌸'];

interface Card {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

function createCards(count: number): Card[] {
  const pairs = count / 2;
  const selected = EMOJIS.slice(0, pairs);
  const cards = [...selected, ...selected].map((emoji, i) => ({
    id: i,
    emoji,
    isFlipped: false,
    isMatched: false,
  }));
  // Fisher-Yates shuffle
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i]!, cards[j]!] = [cards[j]!, cards[i]!];
  }
  return cards;
}

const difficultyConfig: Record<DifficultyLevel, { cols: string; pairs: number; label: string }> = {
  easy: { cols: 'grid-cols-3 sm:grid-cols-4', pairs: 6, label: 'Easy (4×3)' },
  medium: { cols: 'grid-cols-4 sm:grid-cols-4', pairs: 8, label: 'Medium (4×4)' },
  hard: { cols: 'grid-cols-4 sm:grid-cols-6', pairs: 12, label: 'Hard (6×4)' },
};

export default function MemoryMatch() {
  const navigate = useNavigate();
  const { profileId } = useParams<{ profileId: string }>();
  const [difficulty, setDifficulty] = useState<DifficultyLevel | null>(null);
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [timer, setTimer] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const totalPairs = difficulty ? difficultyConfig[difficulty].pairs : 0;
  const isComplete = totalPairs > 0 && matches === totalPairs;

  const startGame = (level: DifficultyLevel) => {
    setDifficulty(level);
    setCards(createCards(difficultyConfig[level].pairs * 2));
    setFlippedIds([]);
    setMoves(0);
    setMatches(0);
    setTimer(0);
    setIsPlaying(true);
    setIsChecking(false);
  };

  useEffect(() => {
    if (isPlaying && !isComplete) {
      timerRef.current = setInterval(() => setTimer((t) => t + 1), 1000);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [isPlaying, isComplete]);

  useEffect(() => {
    if (isComplete && timerRef.current) clearInterval(timerRef.current);
  }, [isComplete]);

  const handleCardClick = useCallback((id: number) => {
    if (isChecking || flippedIds.length >= 2) return;
    const card = cards.find((c) => c.id === id);
    if (!card || card.isFlipped || card.isMatched) return;

    const newFlipped = [...flippedIds, id];
    setCards((prev) => prev.map((c) => c.id === id ? { ...c, isFlipped: true } : c));
    setFlippedIds(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((m) => m + 1);
      setIsChecking(true);
      const [first, second] = newFlipped;
      const card1 = cards.find((c) => c.id === first)!;
      const card2 = cards.find((c) => c.id === second)!;

      if (card1.emoji === card2.emoji) {
        setMatches((m) => m + 1);
        setCards((prev) => prev.map((c) =>
          c.id === first || c.id === second ? { ...c, isMatched: true } : c
        ));
        setFlippedIds([]);
        setIsChecking(false);
      } else {
        setTimeout(() => {
          setCards((prev) => prev.map((c) =>
            c.id === first || c.id === second ? { ...c, isFlipped: false } : c
          ));
          setFlippedIds([]);
          setIsChecking(false);
        }, 800);
      }
    }
  }, [cards, flippedIds, isChecking]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  // Difficulty selection screen
  if (!difficulty) {
    return (
      <div className="kv-page flex flex-col items-center justify-center">
        <button onClick={() => navigate(`/kids/${profileId}`)} className="kv-button-base bg-kv-gray-200 text-kv-gray-600 px-4 py-2 text-sm mb-8 self-start" aria-label="Back to home">← Home</button>
        <h1 className="text-4xl font-display text-kv-blue mb-2">Memory Match</h1>
        <p className="text-kv-gray-500 text-lg mb-8 text-center">Find all matching pairs!</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-lg">
          {(Object.keys(difficultyConfig) as DifficultyLevel[]).map((level) => (
            <motion.button
              key={level}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => startGame(level)}
              className="kv-card-interactive flex flex-col items-center gap-2 py-8"
              aria-label={`Start ${difficultyConfig[level].label} game`}
            >
              <span className="text-4xl" aria-hidden="true">{level === 'easy' ? '😊' : level === 'medium' ? '🤔' : '🧠'}</span>
              <span className="font-display font-bold text-kv-gray-700">{difficultyConfig[level].label}</span>
              <span className="text-sm text-kv-gray-400">{difficultyConfig[level].pairs} pairs</span>
            </motion.button>
          ))}
        </div>
      </div>
    );
  }

  // Completion screen
  if (isComplete) {
    const stars = moves <= totalPairs + 2 ? 3 : moves <= totalPairs + 6 ? 2 : 1;
    return (
      <div className="kv-page flex flex-col items-center justify-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="kv-card text-center py-12 px-8">
          <h1 className="text-4xl font-display text-kv-blue mb-4">🎉 You Won!</h1>
          <p className="text-6xl mb-4" aria-hidden="true">{'⭐'.repeat(stars)}{'☆'.repeat(3 - stars)}</p>
          <p className="text-xl text-kv-gray-700 mb-1">Moves: <span className="font-bold">{moves}</span></p>
          <p className="text-xl text-kv-gray-700 mb-6">Time: <span className="font-bold">{formatTime(timer)}</span></p>
          <div className="flex gap-4 justify-center">
            <button onClick={() => startGame(difficulty)} className="kv-button-base bg-kv-blue text-white px-6 py-3 font-display text-lg" aria-label="Play again">Play Again</button>
            <button onClick={() => setDifficulty(null)} className="kv-button-base bg-kv-gray-200 text-kv-gray-600 px-6 py-3 font-display text-lg" aria-label="Change difficulty">Change Level</button>
            <button onClick={() => navigate(`/kids/${profileId}`)} className="kv-button-base bg-kv-gray-200 text-kv-gray-600 px-6 py-3 font-display text-lg" aria-label="Go home">Home</button>
          </div>
        </motion.div>
      </div>
    );
  }

  const config = difficultyConfig[difficulty];

  return (
    <div className="kv-page">
      <header className="mb-4">
        <button onClick={() => { setDifficulty(null); setIsPlaying(false); }} className="kv-button-base bg-kv-gray-200 text-kv-gray-600 px-4 py-2 text-sm mb-4" aria-label="Back to difficulty selection">← Back</button>
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-display text-kv-blue">Memory Match</h1>
          <div className="flex gap-4 text-sm font-bold text-kv-gray-600">
            <span>⏱️ {formatTime(timer)}</span>
            <span>🔄 {moves} moves</span>
            <span>✅ {matches}/{totalPairs}</span>
          </div>
        </div>
      </header>

      <div className={`grid ${config.cols} gap-2 md:gap-3 max-w-2xl mx-auto`}>
        {cards.map((card) => (
          <motion.button
            key={card.id}
            whileHover={!card.isMatched ? { scale: 1.05 } : {}}
            whileTap={!card.isFlipped && !card.isMatched ? { scale: 0.9 } : {}}
            onClick={() => handleCardClick(card.id)}
            disabled={card.isFlipped || card.isMatched}
            className={`aspect-square rounded-2xl text-3xl md:text-5xl flex items-center justify-center transition-all duration-300 cursor-pointer ${
              card.isMatched
                ? 'bg-kv-green/20 shadow-none opacity-60'
                : card.isFlipped
                ? 'bg-white shadow-card-hover ring-2 ring-kv-blue/30'
                : 'bg-kv-blue shadow-button hover:shadow-card-hover'
            }`}
            aria-label={card.isFlipped || card.isMatched ? card.emoji : 'Hidden card, tap to flip'}
          >
            {card.isFlipped || card.isMatched ? (
              <motion.span initial={{ rotate: 0 }} animate={{ rotate: 360 }} transition={{ duration: 0.3 }}>{card.emoji}</motion.span>
            ) : (
              <span className="text-white text-2xl font-bold" aria-hidden="true">?</span>
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
