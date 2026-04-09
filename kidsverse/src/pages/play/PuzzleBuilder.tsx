import { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';

interface PuzzlePiece {
  id: number;
  correctIndex: number;
  currentIndex: number;
  color: string;
  label: number;
}

const COLORS = ['#FF6B6B', '#4D96FF', '#6BCB77', '#FFD93D', '#9B59B6', '#FFA94D', '#00CED1', '#FF69B4', '#2DD4BF'];

function createPuzzle(): PuzzlePiece[] {
  return COLORS.map((color, i) => ({
    id: i,
    correctIndex: i,
    currentIndex: i,
    color,
    label: i + 1,
  }));
}

function shufflePuzzle(pieces: PuzzlePiece[]): PuzzlePiece[] {
  const shuffled = [...pieces];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i]!, shuffled[j]!] = [shuffled[j]!, shuffled[i]!];
  }
  return shuffled.map((piece, index) => ({ ...piece, currentIndex: index }));
}

export default function PuzzleBuilder() {
  const navigate = useNavigate();
  const { profileId } = useParams<{ profileId: string }>();
  const [pieces, setPieces] = useState<PuzzlePiece[]>(() => shufflePuzzle(createPuzzle()));
  const [selectedPiece, setSelectedPiece] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const [timer, setTimer] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const isSolved = pieces.every((p) => p.currentIndex === p.correctIndex);

  useEffect(() => {
    if (isSolved && isPlaying) {
      setIsComplete(true);
      setIsPlaying(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  }, [isSolved, isPlaying]);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => setTimer((t) => t + 1), 1000);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [isPlaying]);

  const handlePieceClick = (pieceId: number) => {
    if (!isPlaying) {
      setIsPlaying(true);
    }

    if (selectedPiece === null) {
      setSelectedPiece(pieceId);
    } else if (selectedPiece === pieceId) {
      setSelectedPiece(null);
    } else {
      // Swap the two pieces
      setPieces((prev) => {
        const newPieces = prev.map((p) => ({ ...p }));
        const first = newPieces.find((p) => p.id === selectedPiece)!;
        const second = newPieces.find((p) => p.id === pieceId)!;
        const tempIndex = first.currentIndex;
        first.currentIndex = second.currentIndex;
        second.currentIndex = tempIndex;
        return newPieces.sort((a, b) => a.currentIndex - b.currentIndex);
      });
      setMoves((m) => m + 1);
      setSelectedPiece(null);
    }
  };

  const handleNewGame = () => {
    setPieces(shufflePuzzle(createPuzzle()));
    setSelectedPiece(null);
    setMoves(0);
    setTimer(0);
    setIsComplete(false);
    setIsPlaying(false);
  };

  const formatTime = (seconds: number) => `${Math.floor(seconds / 60)}:${(seconds % 60).toString().padStart(2, '0')}`;

  if (isComplete) {
    const stars = moves <= 10 ? 3 : moves <= 20 ? 2 : 1;
    return (
      <div className="kv-page flex flex-col items-center justify-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="kv-card text-center py-12 px-8">
          <h1 className="text-4xl font-display text-kv-teal mb-4">🧩 Puzzle Complete!</h1>
          <p className="text-6xl mb-4" aria-hidden="true">{'⭐'.repeat(stars)}{'☆'.repeat(3 - stars)}</p>
          <p className="text-xl text-kv-gray-700 mb-1">Moves: <span className="font-bold">{moves}</span></p>
          <p className="text-xl text-kv-gray-700 mb-6">Time: <span className="font-bold">{formatTime(timer)}</span></p>
          <div className="flex gap-4 justify-center">
            <button onClick={handleNewGame} className="kv-button-base bg-kv-teal text-white px-6 py-3 font-display text-lg" aria-label="Play new puzzle">New Puzzle</button>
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
            <h1 className="text-2xl md:text-3xl font-display text-kv-teal">Puzzle Builder</h1>
            <p className="text-kv-gray-500 text-sm mt-1">Tap two pieces to swap them. Arrange in order 1-9!</p>
          </div>
          <div className="flex gap-3 text-sm font-bold text-kv-gray-600">
            <span>⏱️ {formatTime(timer)}</span>
            <span>🔄 {moves}</span>
          </div>
        </div>
      </header>

      <div className="flex justify-center">
        <div className="grid grid-cols-3 gap-2 md:gap-3 w-full max-w-sm md:max-w-md">
          {pieces.map((piece) => {
            const isSelected = selectedPiece === piece.id;
            const isCorrect = piece.currentIndex === piece.correctIndex;
            return (
              <motion.button
                key={piece.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => handlePieceClick(piece.id)}
                className={`aspect-square rounded-2xl flex flex-col items-center justify-center text-white text-2xl md:text-4xl font-display font-bold shadow-button transition-all duration-200 ${
                  isSelected ? 'ring-4 ring-white scale-110 shadow-card-hover' : ''
                } ${isCorrect && isPlaying ? 'opacity-75' : ''}`}
                style={{ backgroundColor: piece.color }}
                aria-label={`Puzzle piece ${piece.label}, currently in position ${piece.currentIndex + 1}${isSelected ? ', selected' : ''}${isCorrect ? ', correct position' : ''}`}
              >
                <span>{piece.label}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="text-center mt-6">
        <button onClick={handleNewGame} className="kv-button-base bg-kv-gray-200 text-kv-gray-600 px-6 py-2 text-sm" aria-label="Shuffle and start new puzzle">
          🔀 Shuffle
        </button>
      </div>
    </div>
  );
}
