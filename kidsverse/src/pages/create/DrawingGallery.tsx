import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

interface DrawingItem {
  id: string;
  title: string;
  dataURL: string;
  createdAt: string;
}

export default function DrawingGallery() {
  const navigate = useNavigate();
  const { profileId } = useParams<{ profileId: string }>();
  const [drawings] = useState<DrawingItem[]>([]);
  const [selectedDrawing, setSelectedDrawing] = useState<DrawingItem | null>(null);

  return (
    <div className="kv-page">
      <header className="mb-6">
        <button onClick={() => navigate(`/kids/${profileId}`)} className="kv-button-base bg-kv-gray-200 text-kv-gray-600 px-4 py-2 text-sm mb-4" aria-label="Back to home">← Home</button>
        <h1 className="text-2xl md:text-3xl font-display text-kv-purple">My Gallery</h1>
        <p className="text-kv-gray-500 mt-1">All your amazing creations in one place!</p>
      </header>

      {/* Action Buttons */}
      <div className="flex gap-3 mb-6">
        <button onClick={() => navigate(`/create/draw/${profileId}`)} className="kv-button-base bg-kv-orange text-white px-5 py-2 text-sm" aria-label="Create new drawing">
          🖌️ New Drawing
        </button>
        <button onClick={() => navigate(`/create/coloring/${profileId}`)} className="kv-button-base bg-kv-pink text-white px-5 py-2 text-sm" aria-label="Color a new page">
          🎨 New Coloring Page
        </button>
      </div>

      {drawings.length === 0 ? (
        <div className="kv-card text-center py-16">
          <span className="text-6xl block mb-4" aria-hidden="true">🖼️</span>
          <h2 className="text-xl font-bold text-kv-gray-700 mb-2">No Drawings Yet</h2>
          <p className="text-kv-gray-500 max-w-md mx-auto mb-6">
            Your saved drawings and coloring pages will appear here. Start creating to fill your gallery!
          </p>
          <div className="flex gap-3 justify-center">
            <button onClick={() => navigate(`/create/draw/${profileId}`)} className="kv-button-base bg-kv-orange text-white px-6 py-3 font-display" aria-label="Start drawing">Start Drawing</button>
            <button onClick={() => navigate(`/create/coloring/${profileId}`)} className="kv-button-base bg-kv-pink text-white px-6 py-3 font-display" aria-label="Start coloring">Start Coloring</button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {drawings.map((drawing) => (
            <motion.div
              key={drawing.id}
              whileHover={{ y: -4 }}
              className="kv-card-interactive cursor-pointer"
              onClick={() => setSelectedDrawing(drawing)}
              aria-label={`View drawing: ${drawing.title}`}
            >
              <div className="w-full aspect-square rounded-xl bg-kv-gray-100 flex items-center justify-center mb-2 overflow-hidden">
                <img src={drawing.dataURL} alt={drawing.title} className="w-full h-full object-cover" />
              </div>
              <p className="text-sm font-bold text-kv-gray-700 truncate">{drawing.title}</p>
              <p className="text-xs text-kv-gray-400">{drawing.createdAt}</p>
            </motion.div>
          ))}
        </div>
      )}

      {/* Full-view modal */}
      <AnimatePresence>
        {selectedDrawing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedDrawing(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Drawing full view"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="bg-white rounded-3xl shadow-modal p-4 max-w-2xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-kv-gray-800">{selectedDrawing.title}</h2>
                <button
                  onClick={() => setSelectedDrawing(null)}
                  className="w-10 h-10 rounded-full bg-kv-gray-100 flex items-center justify-center"
                  aria-label="Close full view"
                >
                  ✕
                </button>
              </div>
              <img src={selectedDrawing.dataURL} alt={selectedDrawing.title} className="w-full rounded-xl" />
              <p className="text-sm text-kv-gray-400 mt-3 text-center">{selectedDrawing.createdAt}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
