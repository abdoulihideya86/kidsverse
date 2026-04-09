import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';

interface ColoringPage {
  id: string;
  title: string;
  emoji: string;
  shapes: ColoringShape[];
}

interface ColoringShape {
  id: string;
  type: string;
  d: string;
  label: string;
  cx: number;
  cy: number;
}

const coloringPages: ColoringPage[] = [
  {
    id: 'flower',
    title: 'Garden Flower',
    emoji: '🌸',
    shapes: [
      { id: 'petal1', type: 'ellipse', d: '', label: 'Top Petal', cx: 200, cy: 80 },
      { id: 'petal2', type: 'ellipse', d: '', label: 'Right Petal', cx: 260, cy: 140 },
      { id: 'petal3', type: 'ellipse', d: '', label: 'Bottom Petal', cx: 200, cy: 200 },
      { id: 'petal4', type: 'ellipse', d: '', label: 'Left Petal', cx: 140, cy: 140 },
      { id: 'center', type: 'circle', d: '', label: 'Center', cx: 200, cy: 140 },
      { id: 'stem', type: 'rect', d: '', label: 'Stem', cx: 200, cy: 280 },
      { id: 'leaf1', type: 'ellipse', d: '', label: 'Left Leaf', cx: 160, cy: 250 },
      { id: 'leaf2', type: 'ellipse', d: '', label: 'Right Leaf', cx: 240, cy: 260 },
    ],
  },
  {
    id: 'house',
    title: 'Cozy House',
    emoji: '🏠',
    shapes: [
      { id: 'roof', type: 'polygon', d: '', label: 'Roof', cx: 200, cy: 80 },
      { id: 'wall', type: 'rect', d: '', label: 'Wall', cx: 200, cy: 180 },
      { id: 'door', type: 'rect', d: '', label: 'Door', cx: 200, cy: 230 },
      { id: 'window1', type: 'rect', d: '', label: 'Left Window', cx: 145, cy: 160 },
      { id: 'window2', type: 'rect', d: '', label: 'Right Window', cx: 255, cy: 160 },
      { id: 'chimney', type: 'rect', d: '', label: 'Chimney', cx: 260, cy: 55 },
      { id: 'sun', type: 'circle', d: '', label: 'Sun', cx: 340, cy: 50 },
    ],
  },
  {
    id: 'rocket',
    title: 'Space Rocket',
    emoji: '🚀',
    shapes: [
      { id: 'body', type: 'rect', d: '', label: 'Rocket Body', cx: 200, cy: 170 },
      { id: 'nose', type: 'polygon', d: '', label: 'Nose Cone', cx: 200, cy: 80 },
      { id: 'window', type: 'circle', d: '', label: 'Window', cx: 200, cy: 150 },
      { id: 'fin1', type: 'polygon', d: '', label: 'Left Fin', cx: 140, cy: 230 },
      { id: 'fin2', type: 'polygon', d: '', label: 'Right Fin', cx: 260, cy: 230 },
      { id: 'flame', type: 'ellipse', d: '', label: 'Flame', cx: 200, cy: 290 },
      { id: 'star1', type: 'circle', d: '', label: 'Star', cx: 80, cy: 60 },
      { id: 'star2', type: 'circle', d: '', label: 'Star', cx: 320, cy: 100 },
    ],
  },
];

const PAINT_COLORS = [
  '#FF6B6B', '#FFA94D', '#FFD93D', '#6BCB77', '#4D96FF',
  '#9B59B6', '#FF69B4', '#00CED1', '#8B4513', '#000000',
];

export default function ColoringPages() {
  const navigate = useNavigate();
  const { profileId } = useParams<{ profileId: string }>();
  const [selectedPage, setSelectedPage] = useState<ColoringPage>(() => coloringPages[0]!);
  const [selectedColor, setSelectedColor] = useState('#FF6B6B');
  const [filledShapes, setFilledShapes] = useState<Record<string, string>>({});

  const handleShapeClick = (shapeId: string) => {
    setFilledShapes((prev) => ({ ...prev, [shapeId]: selectedColor }));
  };

  const handleClear = () => {
    setFilledShapes({});
  };

  return (
    <div className="kv-page">
      <header className="mb-4">
        <button onClick={() => navigate(`/kids/${profileId}`)} className="kv-button-base bg-kv-gray-200 text-kv-gray-600 px-4 py-2 text-sm mb-4" aria-label="Back to home">← Home</button>
        <h1 className="text-2xl md:text-3xl font-display text-kv-pink">Coloring Pages</h1>
        <p className="text-kv-gray-500 text-sm mt-1">Pick a color, then tap a shape to fill it!</p>
      </header>

      {/* Page Selection */}
      <div className="flex gap-3 mb-4 overflow-x-auto kv-scroll-hidden pb-2">
        {coloringPages.map((page) => (
          <button
            key={page.id}
            onClick={() => { setSelectedPage(page); setFilledShapes({}); }}
            className={`kv-button-base px-5 py-3 flex items-center gap-2 flex-shrink-0 ${
              selectedPage.id === page.id ? 'bg-kv-pink text-white' : 'bg-white text-kv-gray-600 border-2 border-kv-gray-200'
            }`}
            aria-label={`Select ${page.title} coloring page`}
            aria-pressed={selectedPage.id === page.id}
          >
            <span className="text-2xl" aria-hidden="true">{page.emoji}</span>
            <span className="font-bold">{page.title}</span>
          </button>
        ))}
      </div>

      {/* Color Palette */}
      <div className="flex gap-2 mb-4 flex-wrap" role="radiogroup" aria-label="Color selection">
        {PAINT_COLORS.map((c) => (
          <button
            key={c}
            onClick={() => setSelectedColor(c)}
            className={`w-10 h-10 rounded-full border-3 transition-all ${
              selectedColor === c ? 'ring-4 ring-kv-gray-800 scale-110' : 'border-kv-gray-200'
            }`}
            style={{ backgroundColor: c }}
            aria-label={`Select paint color`}
            role="radio"
            aria-checked={selectedColor === c}
          />
        ))}
        <button
          onClick={handleClear}
          className="w-10 h-10 rounded-full bg-kv-gray-100 border-2 border-kv-gray-300 flex items-center justify-center text-sm"
          aria-label="Clear all colors"
        >
          🗑️
        </button>
      </div>

      {/* Coloring Area */}
      <motion.div
        key={selectedPage.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="kv-card"
      >
        <svg
          viewBox="0 0 400 320"
          className="w-full max-w-lg mx-auto"
          role="img"
          aria-label={`${selectedPage.title} coloring page — click shapes to color them`}
        >
          {/* Background */}
          <rect width="400" height="320" fill="#FFFFFF" />

          {/* Render shapes as SVG elements */}
          {selectedPage.id === 'flower' && (
            <>
              {/* Stem */}
              <rect x="190" y="200" width="20" height="100" fill={filledShapes['stem'] || 'none'} stroke="#333" strokeWidth="2" rx="4" onClick={() => handleShapeClick('stem')} style={{ cursor: 'pointer' }} aria-label="Stem" />
              {/* Petals */}
              <ellipse cx="200" cy="80" rx="35" ry="50" fill={filledShapes['petal1'] || 'none'} stroke="#333" strokeWidth="2" onClick={() => handleShapeClick('petal1')} style={{ cursor: 'pointer' }} aria-label="Top Petal" />
              <ellipse cx="260" cy="140" rx="35" ry="50" fill={filledShapes['petal2'] || 'none'} stroke="#333" strokeWidth="2" transform="rotate(72 260 140)" onClick={() => handleShapeClick('petal2')} style={{ cursor: 'pointer' }} aria-label="Right Petal" />
              <ellipse cx="200" cy="200" rx="35" ry="50" fill={filledShapes['petal3'] || 'none'} stroke="#333" strokeWidth="2" transform="rotate(144 200 200)" onClick={() => handleShapeClick('petal3')} style={{ cursor: 'pointer' }} aria-label="Bottom Petal" />
              <ellipse cx="140" cy="140" rx="35" ry="50" fill={filledShapes['petal4'] || 'none'} stroke="#333" strokeWidth="2" transform="rotate(216 140 140)" onClick={() => handleShapeClick('petal4')} style={{ cursor: 'pointer' }} aria-label="Left Petal" />
              {/* Center */}
              <circle cx="200" cy="140" r="25" fill={filledShapes['center'] || 'none'} stroke="#333" strokeWidth="2" onClick={() => handleShapeClick('center')} style={{ cursor: 'pointer' }} aria-label="Center" />
              {/* Leaves */}
              <ellipse cx="155" cy="240" rx="30" ry="15" fill={filledShapes['leaf1'] || 'none'} stroke="#333" strokeWidth="2" transform="rotate(-30 155 240)" onClick={() => handleShapeClick('leaf1')} style={{ cursor: 'pointer' }} aria-label="Left Leaf" />
              <ellipse cx="245" cy="250" rx="30" ry="15" fill={filledShapes['leaf2'] || 'none'} stroke="#333" strokeWidth="2" transform="rotate(30 245 250)" onClick={() => handleShapeClick('leaf2')} style={{ cursor: 'pointer' }} aria-label="Right Leaf" />
            </>
          )}

          {selectedPage.id === 'house' && (
            <>
              <rect x="110" y="110" width="180" height="150" fill={filledShapes['wall'] || 'none'} stroke="#333" strokeWidth="2" onClick={() => handleShapeClick('wall')} style={{ cursor: 'pointer' }} aria-label="Wall" />
              <polygon points="200,40 320,110 80,110" fill={filledShapes['roof'] || 'none'} stroke="#333" strokeWidth="2" onClick={() => handleShapeClick('roof')} style={{ cursor: 'pointer' }} aria-label="Roof" />
              <rect x="175" y="200" width="50" height="60" fill={filledShapes['door'] || 'none'} stroke="#333" strokeWidth="2" rx="3" onClick={() => handleShapeClick('door')} style={{ cursor: 'pointer' }} aria-label="Door" />
              <rect x="120" y="140" width="40" height="35" fill={filledShapes['window1'] || 'none'} stroke="#333" strokeWidth="2" rx="2" onClick={() => handleShapeClick('window1')} style={{ cursor: 'pointer' }} aria-label="Left Window" />
              <rect x="240" y="140" width="40" height="35" fill={filledShapes['window2'] || 'none'} stroke="#333" strokeWidth="2" rx="2" onClick={() => handleShapeClick('window2')} style={{ cursor: 'pointer' }} aria-label="Right Window" />
              <rect x="245" y="45" width="30" height="65" fill={filledShapes['chimney'] || 'none'} stroke="#333" strokeWidth="2" onClick={() => handleShapeClick('chimney')} style={{ cursor: 'pointer' }} aria-label="Chimney" />
              <circle cx="340" cy="50" r="25" fill={filledShapes['sun'] || 'none'} stroke="#333" strokeWidth="2" onClick={() => handleShapeClick('sun')} style={{ cursor: 'pointer' }} aria-label="Sun" />
            </>
          )}

          {selectedPage.id === 'rocket' && (
            <>
              <rect x="160" y="110" width="80" height="160" fill={filledShapes['body'] || 'none'} stroke="#333" strokeWidth="2" rx="10" onClick={() => handleShapeClick('body')} style={{ cursor: 'pointer' }} aria-label="Rocket Body" />
              <polygon points="200,40 240,110 160,110" fill={filledShapes['nose'] || 'none'} stroke="#333" strokeWidth="2" onClick={() => handleShapeClick('nose')} style={{ cursor: 'pointer' }} aria-label="Nose Cone" />
              <circle cx="200" cy="155" r="20" fill={filledShapes['window'] || 'none'} stroke="#333" strokeWidth="2" onClick={() => handleShapeClick('window')} style={{ cursor: 'pointer' }} aria-label="Window" />
              <polygon points="160,230 120,280 160,270" fill={filledShapes['fin1'] || 'none'} stroke="#333" strokeWidth="2" onClick={() => handleShapeClick('fin1')} style={{ cursor: 'pointer' }} aria-label="Left Fin" />
              <polygon points="240,230 280,280 240,270" fill={filledShapes['fin2'] || 'none'} stroke="#333" strokeWidth="2" onClick={() => handleShapeClick('fin2')} style={{ cursor: 'pointer' }} aria-label="Right Fin" />
              <ellipse cx="200" cy="290" rx="25" ry="25" fill={filledShapes['flame'] || 'none'} stroke="#333" strokeWidth="2" onClick={() => handleShapeClick('flame')} style={{ cursor: 'pointer' }} aria-label="Flame" />
              <polygon points="80,60 90,45 100,60 95,75 85,75" fill={filledShapes['star1'] || 'none'} stroke="#333" strokeWidth="1" onClick={() => handleShapeClick('star1')} style={{ cursor: 'pointer' }} aria-label="Star" />
              <polygon points="320,100 330,85 340,100 335,115 325,115" fill={filledShapes['star2'] || 'none'} stroke="#333" strokeWidth="1" onClick={() => handleShapeClick('star2')} style={{ cursor: 'pointer' }} aria-label="Star" />
            </>
          )}
        </svg>
      </motion.div>

      {/* Progress indicator */}
      <div className="mt-4 text-center text-sm text-kv-gray-500">
        {Object.keys(filledShapes).length} of {selectedPage.shapes.length} shapes colored
      </div>
    </div>
  );
}
