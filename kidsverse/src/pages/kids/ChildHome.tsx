import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';

interface Section {
  title: string;
  emoji: string;
  color: string;
  gradient: string;
  path: string;
  audioLabel: string;
}

const sections: Section[] = [
  { title: 'Learn', emoji: '📚', color: 'bg-kv-blue', gradient: 'kv-gradient-blue', path: 'learn/alphabet', audioLabel: 'Learn new things' },
  { title: 'Play', emoji: '🎮', color: 'bg-kv-green', gradient: 'kv-gradient-green', path: 'play/memory-match', audioLabel: 'Play fun games' },
  { title: 'Watch', emoji: '📺', color: 'bg-kv-purple', gradient: 'kv-gradient-purple', path: 'watch', audioLabel: 'Watch videos' },
  { title: 'Create', emoji: '🎨', color: 'bg-kv-orange', gradient: 'kv-gradient-orange', path: 'create/draw', audioLabel: 'Be creative' },
  { title: 'Stories', emoji: '📖', color: 'bg-kv-pink', gradient: 'kv-gradient-pink', path: 'stories', audioLabel: 'Read stories' },
];

export default function ChildHome() {
  const navigate = useNavigate();
  const { profileId } = useParams<{ profileId: string }>();

  const handleSectionClick = (section: Section) => {
    navigate(`/${section.path}/${profileId}`);
  };

  return (
    <div className="kv-page bg-gradient-to-b from-kv-blue/5 to-kv-cream min-h-screen">
      {/* Header with mascot area */}
      <header className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          {/* Animated mascot */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-14 h-14 rounded-full bg-kv-blue flex items-center justify-center shadow-card"
            aria-hidden="true"
          >
            <span className="text-2xl">🦉</span>
          </motion.div>
          <div>
            <h1 className="text-2xl md:text-3xl font-display text-kv-blue">KidsVerse</h1>
            <p className="text-kv-gray-500 text-sm">What would you like to do?</p>
          </div>
        </div>

        {/* Profile Switcher */}
        <button
          onClick={() => navigate('/parent')}
          className="kv-button-base bg-white text-kv-gray-600 px-4 py-2 text-sm shadow-card"
          aria-label="Switch to parent mode"
        >
          👤 Parent
        </button>
      </header>

      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="kv-card mb-8 bg-gradient-to-r from-kv-blue to-kv-cyan text-white"
      >
        <h2 className="text-2xl md:text-3xl font-display">Welcome back!</h2>
        <p className="text-white/80 mt-1 text-lg">Choose an activity to start the fun</p>
      </motion.div>

      {/* Section Navigation Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
        {sections.map((section, index) => (
          <motion.button
            key={section.title}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSectionClick(section)}
            className="kv-card-interactive flex flex-col items-center gap-3 py-6 px-4"
            aria-label={section.audioLabel}
          >
            <div className={`w-20 h-20 ${section.gradient} rounded-3xl flex items-center justify-center shadow-button`}>
              <span className="text-4xl" aria-hidden="true">{section.emoji}</span>
            </div>
            <span className="font-display text-lg text-kv-gray-700">{section.title}</span>
          </motion.button>
        ))}
      </div>

      {/* Quick Stats Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 kv-card flex items-center justify-around py-4"
        aria-label="Today's progress summary"
      >
        <div className="text-center">
          <p className="text-2xl font-display font-bold text-kv-blue">3</p>
          <p className="text-xs text-kv-gray-500">Stars Today</p>
        </div>
        <div className="w-px h-8 bg-kv-gray-200" />
        <div className="text-center">
          <p className="text-2xl font-display font-bold text-kv-green">2</p>
          <p className="text-xs text-kv-gray-500">Lessons Done</p>
        </div>
        <div className="w-px h-8 bg-kv-gray-200" />
        <div className="text-center">
          <p className="text-2xl font-display font-bold text-kv-orange">1</p>
          <p className="text-xs text-kv-gray-500">New Badge</p>
        </div>
        <div className="w-px h-8 bg-kv-gray-200" />
        <div className="text-center">
          <p className="text-2xl font-display font-bold text-kv-purple">15m</p>
          <p className="text-xs text-kv-gray-500">Time Left</p>
        </div>
      </motion.div>
    </div>
  );
}
