import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const allStories: Record<string, { title: string; pages: { pageNumber: number; text: string; svgScene: string }[] }> = {
  'the-brave-little-star': {
    title: 'The Brave Little Star',
    pages: [
      { pageNumber: 1, text: 'Once upon a time, there was a little star named Twinkle who lived in the big night sky.', svgScene: 'star-sky-1' },
      { pageNumber: 2, text: 'All the other stars were big and bright, but Twinkle was small and dim.', svgScene: 'star-small-2' },
      { pageNumber: 3, text: '"I want to shine bright too!" said Twinkle. "I want to help children find their way home."', svgScene: 'star-wish-3' },
      { pageNumber: 4, text: 'One night, a little girl was lost in the dark. She looked up at the sky and saw Twinkle.', svgScene: 'star-girl-4' },
      { pageNumber: 5, text: 'Twinkle gathered all her courage and shone as bright as she could! She lit the path home.', svgScene: 'star-shine-5' },
      { pageNumber: 6, text: 'The girl found her way home safely. "Thank you, little star!" she said with a big smile.', svgScene: 'star-home-6' },
    ],
  },
  'the-counting-caterpillar': {
    title: 'The Counting Caterpillar',
    pages: [
      { pageNumber: 1, text: 'Cody the Caterpillar loved to count things. One sunny morning, he decided to count all the flowers in the garden.', svgScene: 'caterpillar-garden-1' },
      { pageNumber: 2, text: '"One red flower, two yellow flowers, three blue flowers..." Cody counted happily while crawling along.', svgScene: 'caterpillar-count-2' },
      { pageNumber: 3, text: 'He counted four butterflies dancing in the air and five ladybugs sitting on leaves.', svgScene: 'caterpillar-bugs-3' },
      { pageNumber: 4, text: '"Six drops of dew on the grass, seven pebbles on the path, eight clouds in the sky," Cody continued.', svgScene: 'caterpillar-nature-4' },
      { pageNumber: 5, text: 'He found nine seeds and ten petals that had fallen from a flower. What a wonderful day of counting!', svgScene: 'caterpillar-items-5' },
      { pageNumber: 6, text: '"I counted all the way to ten!" Cody said proudly. "Tomorrow I\'ll count to twenty!"', svgScene: 'caterpillar-sleep-6' },
    ],
  },
  'the-moon-adventure': {
    title: 'The Great Moon Adventure',
    pages: [
      { pageNumber: 1, text: 'Best friends Mia and Leo built a rocket ship from old boxes and bottles in Leo\'s backyard.', svgScene: 'rocket-build-1' },
      { pageNumber: 2, text: '"3, 2, 1... BLAST OFF!" They counted together as their rocket zoomed up into the starry night sky.', svgScene: 'rocket-launch-2' },
      { pageNumber: 3, text: 'They flew past twinkling stars and colorful planets. Jupiter was enormous and Saturn had beautiful rings.', svgScene: 'space-planets-3' },
      { pageNumber: 4, text: 'When they landed on the Moon, they bounced high in the low gravity. "This is amazing!" laughed Mia.', svgScene: 'moon-bounce-4' },
      { pageNumber: 5, text: 'They left a flag that said "Mia & Leo were here!" and collected moon rocks as souvenirs.', svgScene: 'moon-flag-5' },
      { pageNumber: 6, text: 'As morning came, they flew back home and landed safely in the backyard. "Same time tomorrow?" asked Leo.', svgScene: 'rocket-home-6' },
    ],
  },
};

const sceneEmojis: Record<string, string> = {
  'star-sky-1': '🌟✨🌑', 'star-small-2': '⭐🌟🌟💫', 'star-wish-3': '🌟💫✨🌟',
  'star-girl-4': '👧🌟🌙', 'star-shine-5': '🌟🌟🌟🌟', 'star-home-6': '🏠👧⭐',
  'caterpillar-garden-1': '🐛🌺🌷', 'caterpillar-count-2': '🐛1️⃣2️⃣3️⃣', 'caterpillar-bugs-3': '🐛🦋🐞',
  'caterpillar-nature-4': '🐛💧🪨☁️', 'caterpillar-items-5': '🐛9️⃣🔟🌸', 'caterpillar-sleep-6': '🐛💤🌙',
  'rocket-build-1': '👦👧📦🚀', 'rocket-launch-2': '🚀3️⃣2️⃣1️⃣', 'space-planets-3': '🪐🪐🌍✨',
  'moon-bounce-4': '👧👦🌙🦘', 'moon-flag-5': '🚩🌙🪨', 'rocket-home-6': '🏠🚀🌅👦',
};

export default function StoryViewer() {
  const navigate = useNavigate();
  const { profileId, storyId } = useParams<{ profileId: string; storyId: string }>();
  const story = storyId ? allStories[storyId] : null;
  const [currentPage, setCurrentPage] = useState(0);
  const [isReading, setIsReading] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const speakPage = useCallback((text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.75;
      utterance.pitch = 1.1;
      utterance.onend = () => setIsReading(false);
      setIsReading(true);
      window.speechSynthesis.speak(utterance);
    }
  }, []);

  useEffect(() => {
    if (story) speakPage(story.pages[currentPage]?.text || '');
    return () => { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); };
  }, [currentPage, story, speakPage]);

  if (!story) {
    return (
      <div className="kv-page flex flex-col items-center justify-center">
        <h1 className="text-3xl font-display text-kv-gray-700 mb-4">Story not found</h1>
        <button onClick={() => navigate(`/stories/${profileId}`)} className="kv-button-base bg-kv-pink text-white px-6 py-3 font-display" aria-label="Back to story library">Back to Library</button>
      </div>
    );
  }

  const totalPages = story.pages.length;
  const page = story.pages[currentPage];
  if (!page) return null;
  const sceneEmoji = sceneEmojis[page.svgScene] || '📖';

  const goNext = () => {
    if (currentPage < totalPages - 1) setCurrentPage((p) => p + 1);
  };
  const goPrev = () => {
    if (currentPage > 0) setCurrentPage((p) => p - 1);
  };

  return (
    <div className="kv-page flex flex-col min-h-screen">
      <header className="flex items-center justify-between mb-4">
        <button onClick={() => navigate(`/stories/${profileId}`)} className="kv-button-base bg-kv-gray-200 text-kv-gray-600 px-4 py-2 text-sm" aria-label="Back to story library">← Library</button>
        <h1 className="text-lg md:text-xl font-display text-kv-gray-800 text-center flex-1 mx-4 truncate">{story.title}</h1>
        <button onClick={() => setIsFavorite(!isFavorite)} className="w-10 h-10 flex items-center justify-center text-2xl" aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}>
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </header>

      {/* Story Content */}
      <div className="flex-1 flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="kv-card w-full max-w-2xl"
          >
            {/* Scene Illustration */}
            <div className="w-full h-48 md:h-64 rounded-xl bg-gradient-to-br from-kv-blue/20 to-kv-purple/20 flex items-center justify-center mb-6 text-6xl md:text-8xl tracking-wider" aria-hidden="true">
              {sceneEmoji}
            </div>

            {/* Text */}
            <p className="text-xl md:text-2xl text-kv-gray-800 leading-relaxed text-center font-sans mb-6">
              {page.text}
            </p>

            {/* Page indicator */}
            <p className="text-center text-sm text-kv-gray-400 mb-4">Page {currentPage + 1} of {totalPages}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <nav className="flex items-center justify-between max-w-2xl mx-auto w-full py-6" aria-label="Story navigation">
        <button
          onClick={goPrev}
          disabled={currentPage === 0}
          className="kv-button-base bg-kv-gray-200 text-kv-gray-600 px-6 py-3 text-lg disabled:opacity-30"
          aria-label="Previous page"
        >
          ← Previous
        </button>

        <button
          onClick={() => speakPage(page.text)}
          className={`kv-button-base px-6 py-3 text-lg ${isReading ? 'bg-kv-orange text-white' : 'bg-kv-blue text-white'}`}
          aria-label={isReading ? 'Stop reading aloud' : 'Read aloud'}
        >
          {isReading ? '🔊 Stop' : '🔊 Read Aloud'}
        </button>

        <button
          onClick={goNext}
          disabled={currentPage === totalPages - 1}
          className="kv-button-base bg-kv-gray-200 text-kv-gray-600 px-6 py-3 text-lg disabled:opacity-30"
          aria-label={currentPage === totalPages - 1 ? 'End of story' : 'Next page'}
        >
          {currentPage === totalPages - 1 ? 'THE END ✨' : 'Next →'}
        </button>
      </nav>
    </div>
  );
}
