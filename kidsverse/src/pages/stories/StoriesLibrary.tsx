import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Story } from '@/types';

const stories: Story[] = [
  {
    id: 'the-brave-little-star',
    title: 'The Brave Little Star',
    ageSegment: 'toddler',
    pages: [
      { pageNumber: 1, text: 'Once upon a time, there was a little star named Twinkle who lived in the big night sky.', svgScene: 'star-sky-1', audioLabel: 'Once upon a time' },
      { pageNumber: 2, text: 'All the other stars were big and bright, but Twinkle was small and dim.', svgScene: 'star-small-2', audioLabel: 'Twinkle was small' },
      { pageNumber: 3, text: '"I want to shine bright too!" said Twinkle. "I want to help children find their way home."', svgScene: 'star-wish-3', audioLabel: 'I want to shine bright' },
      { pageNumber: 4, text: 'One night, a little girl was lost in the dark. She looked up at the sky and saw Twinkle.', svgScene: 'star-girl-4', audioLabel: 'A little girl was lost' },
      { pageNumber: 5, text: 'Twinkle gathered all her courage and shone as bright as she could! She lit the path home.', svgScene: 'star-shine-5', audioLabel: 'Twinkle shone bright' },
      { pageNumber: 6, text: 'The girl found her way home safely. "Thank you, little star!" she said with a big smile.', svgScene: 'star-home-6', audioLabel: 'The girl found her way' },
    ],
    category: 'adventure',
    totalDurationSeconds: 180,
  },
  {
    id: 'the-counting-caterpillar',
    title: 'The Counting Caterpillar',
    ageSegment: 'early-learner',
    pages: [
      { pageNumber: 1, text: 'Cody the Caterpillar loved to count things. One sunny morning, he decided to count all the flowers in the garden.', svgScene: 'caterpillar-garden-1' },
      { pageNumber: 2, text: '"One red flower, two yellow flowers, three blue flowers..." Cody counted happily while crawling along.', svgScene: 'caterpillar-count-2' },
      { pageNumber: 3, text: 'He counted four butterflies dancing in the air and five ladybugs sitting on leaves.', svgScene: 'caterpillar-bugs-3' },
      { pageNumber: 4, text: '"Six drops of dew on the grass, seven pebbles on the path, eight clouds in the sky," Cody continued.', svgScene: 'caterpillar-nature-4' },
      { pageNumber: 5, text: 'He found nine seeds and ten petals that had fallen from a flower. What a wonderful day of counting!', svgScene: 'caterpillar-items-5' },
      { pageNumber: 6, text: '"I counted all the way to ten!" Cody said proudly. "Tomorrow I\'ll count to twenty!" and he went to sleep in his cozy cocoon.', svgScene: 'caterpillar-sleep-6' },
    ],
    category: 'learning',
    totalDurationSeconds: 240,
  },
  {
    id: 'the-moon-adventure',
    title: 'The Great Moon Adventure',
    ageSegment: 'kid',
    pages: [
      { pageNumber: 1, text: 'Best friends Mia and Leo built a rocket ship from old boxes and bottles in Leo\'s backyard.', svgScene: 'rocket-build-1' },
      { pageNumber: 2, text: '"3, 2, 1... BLAST OFF!" They counted together as their rocket zoomed up into the starry night sky.', svgScene: 'rocket-launch-2' },
      { pageNumber: 3, text: 'They flew past twinkling stars and colorful planets. Jupiter was enormous and Saturn had beautiful rings.', svgScene: 'space-planets-3' },
      { pageNumber: 4, text: 'When they landed on the Moon, they bounced high in the low gravity. "This is amazing!" laughed Mia.', svgScene: 'moon-bounce-4' },
      { pageNumber: 5, text: 'They left a flag that said "Mia & Leo were here!" and collected moon rocks as souvenirs.', svgScene: 'moon-flag-5' },
      { pageNumber: 6, text: 'As morning came, they flew back home and landed safely in the backyard. "Same time tomorrow?" asked Leo with a grin.', svgScene: 'rocket-home-6' },
    ],
    category: 'adventure',
    totalDurationSeconds: 300,
  },
];

const categoryFilters = ['all', 'adventure', 'learning', 'bedtime', 'funny'] as const;
const ageFilters: { value: string; label: string }[] = [
  { value: 'all', label: 'All Ages' },
  { value: 'toddler', label: 'Ages 2-4' },
  { value: 'early-learner', label: 'Ages 5-7' },
  { value: 'kid', label: 'Ages 8-10' },
];

export default function StoriesLibrary() {
  const navigate = useNavigate();
  const { profileId } = useParams<{ profileId: string }>();
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [ageFilter, setAgeFilter] = useState<string>('all');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const filtered = stories.filter((story) => {
    if (categoryFilter !== 'all' && story.category !== categoryFilter) return false;
    if (ageFilter !== 'all' && story.ageSegment !== ageFilter) return false;
    if (showFavoritesOnly && !favorites.has(story.id)) return false;
    return true;
  });

  const toggleFavorite = (storyId: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(storyId)) next.delete(storyId);
      else next.add(storyId);
      return next;
    });
  };

  const categoryEmojis: Record<string, string> = {
    adventure: '🗺️', learning: '📚', bedtime: '🌙', funny: '😂',
  };

  return (
    <div className="kv-page">
      <header className="mb-6">
        <button onClick={() => navigate(`/kids/${profileId}`)} className="kv-button-base bg-kv-gray-200 text-kv-gray-600 px-4 py-2 text-sm mb-4" aria-label="Back to home">← Home</button>
        <h1 className="text-3xl font-display text-kv-pink">Story Library</h1>
        <p className="text-kv-gray-500 mt-1">Choose a story to read or listen to!</p>
      </header>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-4">
        {categoryFilters.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategoryFilter(cat)}
            className={`kv-button-base px-4 py-2 text-sm capitalize ${categoryFilter === cat ? 'bg-kv-pink text-white' : 'bg-white text-kv-gray-600 border-2 border-kv-gray-200'}`}
            aria-label={`Filter by ${cat} stories`}
            aria-pressed={categoryFilter === cat}
          >
            {cat !== 'all' && `${categoryEmojis[cat] || ''} `}{cat}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 mb-4">
        {ageFilters.map((af) => (
          <button
            key={af.value}
            onClick={() => setAgeFilter(af.value)}
            className={`kv-button-base px-4 py-2 text-sm ${ageFilter === af.value ? 'bg-kv-blue text-white' : 'bg-white text-kv-gray-600 border-2 border-kv-gray-200'}`}
            aria-label={`Filter by ${af.label}`}
            aria-pressed={ageFilter === af.value}
          >
            {af.label}
          </button>
        ))}
        <button
          onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
          className={`kv-button-base px-4 py-2 text-sm ${showFavoritesOnly ? 'bg-kv-yellow text-kv-gray-800' : 'bg-white text-kv-gray-600 border-2 border-kv-gray-200'}`}
          aria-label={showFavoritesOnly ? 'Show all stories' : 'Show favorites only'}
          aria-pressed={showFavoritesOnly}
        >
          ❤️ Favorites
        </button>
      </div>

      {/* Stories Grid */}
      {filtered.length === 0 ? (
        <div className="kv-card text-center py-16">
          <span className="text-6xl block mb-4" aria-hidden="true">📖</span>
          <h2 className="text-xl font-bold text-kv-gray-700">No stories found</h2>
          <p className="text-kv-gray-500">Try changing the filters to see more stories.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((story) => (
            <motion.div
              key={story.id}
              whileHover={{ y: -4 }}
              className="kv-card-interactive"
              onClick={() => navigate(`/stories/${profileId}/${story.id}`)}
              aria-label={`Read "${story.title}" — ${story.pages.length} pages`}
            >
              <div className="w-full h-40 rounded-xl bg-gradient-to-br from-kv-pink to-kv-purple flex items-center justify-center mb-4">
                <span className="text-6xl" aria-hidden="true">📖</span>
              </div>
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-lg text-kv-gray-800 truncate">{story.title}</h3>
                  <p className="text-sm text-kv-gray-500 mt-1">
                    {categoryEmojis[story.category]} {story.category} · {story.pages.length} pages
                  </p>
                  <p className="text-xs text-kv-gray-400 mt-1">
                    Ages {story.ageSegment === 'toddler' ? '2-4' : story.ageSegment === 'early-learner' ? '5-7' : '8-10'}
                  </p>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); toggleFavorite(story.id); }}
                  className="w-10 h-10 flex items-center justify-center text-2xl hover:scale-110 transition-transform"
                  aria-label={favorites.has(story.id) ? 'Remove from favorites' : 'Add to favorites'}
                >
                  {favorites.has(story.id) ? '❤️' : '🤍'}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
