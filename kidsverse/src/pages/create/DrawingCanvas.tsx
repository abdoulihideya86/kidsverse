import { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { DrawingTool } from '@/types';

const PRESET_COLORS = [
  '#FF6B6B', '#FFA94D', '#FFD93D', '#6BCB77', '#4D96FF',
  '#9B59B6', '#FF69B4', '#00CED1', '#2DD4BF', '#FFFFFF', '#000000',
];

const BRUSH_SIZES = [4, 8, 16, 24, 32];

export default function DrawingCanvas() {
  const navigate = useNavigate();
  const { profileId } = useParams<{ profileId: string }>();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [tool, setTool] = useState<DrawingTool>('brush');
  const [color, setColor] = useState('#000000');
  const [brushSize, setBrushSize] = useState(8);
  const [isDrawing, setIsDrawing] = useState(false);
  const [undoStack, setUndoStack] = useState<ImageData[]>([]);
  const lastPos = useRef<{ x: number; y: number } | null>(null);

  const saveState = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    setUndoStack((prev) => [...prev.slice(-20), ctx.getImageData(0, 0, canvas.width, canvas.height)]);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const container = canvas.parentElement;
    if (container) {
      canvas.width = container.clientWidth;
      canvas.height = Math.min(container.clientWidth * 0.6, 500);
    }

    // Fill white background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    saveState();
  }, [saveState]);

  const getCanvasPos = (e: React.MouseEvent | React.TouchEvent): { x: number; y: number } => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    if ('touches' in e && e.touches[0]) {
      return { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top };
    }
    if ('clientX' in e) {
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }
    return { x: 0, y: 0 };
  };

  const startDraw = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDrawing(true);
    lastPos.current = getCanvasPos(e);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || !lastPos.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pos = getCanvasPos(e);
    ctx.beginPath();
    ctx.moveTo(lastPos.current.x, lastPos.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.strokeStyle = tool === 'eraser' ? '#FFFFFF' : color;
    ctx.lineWidth = tool === 'eraser' ? brushSize * 3 : brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
    lastPos.current = pos;
  };

  const endDraw = () => {
    if (isDrawing) {
      saveState();
      setIsDrawing(false);
      lastPos.current = null;
    }
  };

  const handleUndo = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx || undoStack.length < 2) return;
    const newStack = [...undoStack];
    newStack.pop();
    const lastState = newStack[newStack.length - 1];
    if (!lastState) return;
    ctx.putImageData(lastState, 0, 0);
    setUndoStack(newStack);
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    saveState();
  };

  const handleSave = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataURL = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `kidsverse-drawing-${Date.now()}.png`;
    link.href = dataURL;
    link.click();
  };

  return (
    <div className="kv-page">
      <header className="mb-4">
        <button onClick={() => navigate(`/kids/${profileId}`)} className="kv-button-base bg-kv-gray-200 text-kv-gray-600 px-4 py-2 text-sm mb-4" aria-label="Back to home">← Home</button>
        <h1 className="text-2xl md:text-3xl font-display text-kv-orange">Drawing Canvas</h1>
        <p className="text-kv-gray-500 text-sm mt-1">Create your masterpiece!</p>
      </header>

      {/* Tool Bar */}
      <div className="kv-card mb-4 p-3">
        <div className="flex flex-wrap items-center gap-3">
          {/* Tools */}
          <div className="flex gap-2">
            {([['brush', '🖌️'], ['eraser', '🧹']] as [DrawingTool, string][]).map(([t, emoji]) => (
              <button
                key={t}
                onClick={() => setTool(t)}
                className={`kv-button-base w-12 h-12 flex items-center justify-center text-xl ${tool === t ? 'bg-kv-blue text-white ring-2 ring-kv-blue/50' : 'bg-white text-kv-gray-600 border-2 border-kv-gray-200'}`}
                aria-label={`Select ${t} tool`}
                aria-pressed={tool === t}
              >
                {emoji}
              </button>
            ))}
          </div>

          <div className="w-px h-8 bg-kv-gray-200" />

          {/* Colors */}
          <div className="flex flex-wrap gap-1" role="radiogroup" aria-label="Color picker">
            {PRESET_COLORS.map((c) => (
              <button
                key={c}
                onClick={() => { setColor(c); setTool('brush'); }}
                className={`w-8 h-8 rounded-full border-2 transition-transform ${color === c && tool === 'brush' ? 'border-kv-gray-800 scale-125' : 'border-kv-gray-200'}`}
                style={{ backgroundColor: c }}
                aria-label={`Color ${c}`}
                role="radio"
                aria-checked={color === c && tool === 'brush'}
              />
            ))}
          </div>

          <div className="w-px h-8 bg-kv-gray-200" />

          {/* Brush Size */}
          <div className="flex items-center gap-2" role="radiogroup" aria-label="Brush size">
            {BRUSH_SIZES.map((size) => (
              <button
                key={size}
                onClick={() => setBrushSize(size)}
                className={`w-10 h-10 rounded-full bg-kv-gray-100 flex items-center justify-center ${brushSize === size ? 'ring-2 ring-kv-blue' : ''}`}
                aria-label={`Brush size ${size} pixels`}
                role="radio"
                aria-checked={brushSize === size}
              >
                <span className="rounded-full bg-kv-gray-700" style={{ width: Math.min(size, 20), height: Math.min(size, 20) }} />
              </button>
            ))}
          </div>

          <div className="w-px h-8 bg-kv-gray-200" />

          {/* Actions */}
          <div className="flex gap-2 ml-auto">
            <button onClick={handleUndo} disabled={undoStack.length < 2} className="kv-button-base bg-kv-gray-100 text-kv-gray-600 px-3 py-2 text-sm disabled:opacity-30" aria-label="Undo last stroke">↩️ Undo</button>
            <button onClick={handleClear} className="kv-button-base bg-kv-gray-100 text-kv-gray-600 px-3 py-2 text-sm" aria-label="Clear canvas">🗑️ Clear</button>
            <button onClick={handleSave} className="kv-button-base bg-kv-green text-white px-3 py-2 text-sm" aria-label="Save drawing">💾 Save</button>
          </div>
        </div>
      </div>

      {/* Canvas */}
      <div className="kv-card p-2 overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full rounded-xl cursor-crosshair touch-none"
          onMouseDown={startDraw}
          onMouseMove={draw}
          onMouseUp={endDraw}
          onMouseLeave={endDraw}
          onTouchStart={startDraw}
          onTouchMove={draw}
          onTouchEnd={endDraw}
          aria-label="Drawing canvas — use your mouse or finger to draw"
          role="img"
        />
      </div>

      {/* Gallery Link */}
      <div className="text-center mt-4">
        <button onClick={() => navigate(`/create/gallery/${profileId}`)} className="kv-button-base bg-kv-purple text-white px-6 py-2 text-sm" aria-label="View saved drawings gallery">
          🖼️ View My Gallery
        </button>
      </div>
    </div>
  );
}
