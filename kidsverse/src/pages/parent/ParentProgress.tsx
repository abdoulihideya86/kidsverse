import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface SubjectProgress {
  name: string;
  emoji: string;
  percent: number;
  stars: number;
  lastAccessed: string;
}

interface BadgeItem {
  name: string;
  emoji: string;
  earnedAt: string;
  description: string;
}

export default function ParentProgress() {
  const navigate = useNavigate();
  const [selectedChild, setSelectedChild] = useState('0');

  const subjects: SubjectProgress[] = [
    { name: 'Alphabet & Phonics', emoji: '🔤', percent: 85, stars: 12, lastAccessed: 'Today' },
    { name: 'Numbers & Counting', emoji: '🔢', percent: 60, stars: 8, lastAccessed: 'Yesterday' },
    { name: 'Colors & Shapes', emoji: '🎨', percent: 100, stars: 15, lastAccessed: '2 days ago' },
    { name: 'Science Facts', emoji: '🔬', percent: 30, stars: 3, lastAccessed: 'Last week' },
  ];

  const badges: BadgeItem[] = [
    { name: 'First Lesson', emoji: '🌟', earnedAt: 'Mar 15', description: 'Completed your first lesson' },
    { name: 'Perfect Score', emoji: '💯', earnedAt: 'Mar 18', description: 'Got all answers correct' },
    { name: '3-Day Streak', emoji: '🔥', earnedAt: 'Mar 20', description: 'Learned 3 days in a row' },
    { name: 'Bookworm', emoji: '📖', earnedAt: 'Mar 22', description: 'Read 5 stories' },
    { name: 'Explorer', emoji: '🗺️', earnedAt: 'Mar 25', description: 'Tried all subject areas' },
  ];

  const gameScores = [
    { game: 'Memory Match', bestScore: 950, plays: 12, emoji: '🃏' },
    { game: 'Puzzle Builder', bestScore: 100, plays: 8, emoji: '🧩' },
    { game: 'Spelling Bee', bestScore: 750, plays: 15, emoji: '🐝' },
    { game: 'Math Challenge', bestScore: 500, plays: 10, emoji: '🧮' },
  ];

  return (
    <div className="kv-page">
      <header className="mb-8">
        <button
          onClick={() => navigate('/parent')}
          className="kv-button-base bg-kv-gray-200 text-kv-gray-600 px-4 py-2 text-sm mb-4"
          aria-label="Back to dashboard"
        >
          ← Back
        </button>
        <h1 className="text-3xl font-display text-kv-green">Progress Reports</h1>
        <p className="text-kv-gray-500 mt-1">Track learning achievements and milestones</p>
      </header>

      {/* Child Selector */}
      <div className="mb-8">
        <label htmlFor="child-select" className="block text-sm font-bold text-kv-gray-700 mb-2">
          Select Child
        </label>
        <select
          id="child-select"
          value={selectedChild}
          onChange={(e) => setSelectedChild(e.target.value)}
          className="px-4 py-3 rounded-2xl border-2 border-kv-gray-200 focus:border-kv-blue focus:outline-none text-lg bg-white min-w-[200px]"
          aria-label="Select a child to view progress"
        >
          <option value="0">Emma (Age 5)</option>
          <option value="1">Liam (Age 8)</option>
        </select>
      </div>

      {/* Subject Progress */}
      <section className="mb-10" aria-label="Subject area progress">
        <h2 className="text-2xl font-display text-kv-gray-800 mb-4">Learning Progress</h2>
        <div className="space-y-4">
          {subjects.map((subject) => (
            <div key={subject.name} className="kv-card">
              <div className="flex items-center gap-4 mb-3">
                <span className="text-3xl" aria-hidden="true">{subject.emoji}</span>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-kv-gray-800">{subject.name}</h3>
                  <p className="text-sm text-kv-gray-400">Last: {subject.lastAccessed}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-2xl font-display font-bold text-kv-blue">{subject.percent}%</p>
                  <p className="text-sm text-kv-yellow">⭐ {subject.stars} stars</p>
                </div>
              </div>
              <div className="w-full h-3 bg-kv-gray-100 rounded-full overflow-hidden" role="progressbar" aria-valuenow={subject.percent} aria-valuemin={0} aria-valuemax={100} aria-label={`${subject.name} progress`}>
                <div className="h-full rounded-full bg-kv-blue transition-all duration-700" style={{ width: `${subject.percent}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Badges */}
      <section className="mb-10" aria-label="Earned badges">
        <h2 className="text-2xl font-display text-kv-gray-800 mb-4">Badges Earned ({badges.length})</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {badges.map((badge) => (
            <div key={badge.name} className="kv-card text-center py-4">
              <span className="text-4xl block mb-2" aria-hidden="true">{badge.emoji}</span>
              <p className="font-bold text-sm text-kv-gray-800">{badge.name}</p>
              <p className="text-xs text-kv-gray-400 mt-1">{badge.earnedAt}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Game Scores */}
      <section aria-label="Game scores summary">
        <h2 className="text-2xl font-display text-kv-gray-800 mb-4">Game Scores</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {gameScores.map((game) => (
            <div key={game.game} className="kv-card flex items-center gap-4">
              <span className="text-3xl" aria-hidden="true">{game.emoji}</span>
              <div className="flex-1">
                <h3 className="font-bold text-kv-gray-800">{game.game}</h3>
                <p className="text-sm text-kv-gray-400">{game.plays} games played</p>
              </div>
              <div className="text-right">
                <p className="text-xl font-display font-bold text-kv-purple">{game.bestScore}</p>
                <p className="text-xs text-kv-gray-400">Best Score</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
