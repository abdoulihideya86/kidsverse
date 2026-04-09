import { useNavigate } from 'react-router-dom';

interface NavCard {
  title: string;
  description: string;
  path: string;
  emoji: string;
  color: string;
}

const navCards: NavCard[] = [
  { title: 'Child Profiles', description: 'Manage your children\'s accounts and avatars', path: '/parent/children', emoji: '👶', color: 'bg-kv-blue' },
  { title: 'Screen Time', description: 'Set daily time limits per child', path: '/parent/screen-time', emoji: '⏰', color: 'bg-kv-orange' },
  { title: 'Progress Reports', description: 'View learning progress and earned badges', path: '/parent/progress', emoji: '📊', color: 'bg-kv-green' },
  { title: 'Subscription', description: 'Manage your plan and billing', path: '/parent/subscription', emoji: '⭐', color: 'bg-kv-purple' },
  { title: 'Video Manager', description: 'Approve and manage video playlists', path: '/parent/videos', emoji: '🎬', color: 'bg-kv-pink' },
];

export default function ParentDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/parent/login');
  };

  return (
    <div className="kv-page">
      {/* Header */}
      <header className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-display text-kv-blue">Parent Dashboard</h1>
          <p className="text-kv-gray-500 mt-1 text-lg">Manage your family&apos;s KidsVerse experience</p>
        </div>
        <button
          onClick={handleLogout}
          className="kv-button-base bg-kv-gray-200 text-kv-gray-700 px-5 py-2 text-sm font-bold hover:bg-kv-gray-300"
          aria-label="Sign out of your account"
        >
          Sign Out
        </button>
      </header>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Children', value: '0', emoji: '👨‍👧‍👦' },
          { label: 'Badges Earned', value: '0', emoji: '🏆' },
          { label: 'Stories Read', value: '0', emoji: '📖' },
          { label: 'Plan', value: 'Free', emoji: '🎁' },
        ].map((stat) => (
          <div key={stat.label} className="kv-card text-center py-4">
            <span className="text-3xl" aria-hidden="true">{stat.emoji}</span>
            <p className="text-2xl font-display font-bold text-kv-gray-800 mt-1">{stat.value}</p>
            <p className="text-sm text-kv-gray-500">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {navCards.map((card) => (
          <button
            key={card.path}
            onClick={() => navigate(card.path)}
            className="kv-card-interactive flex items-start gap-4 text-left"
            aria-label={`Go to ${card.title}: ${card.description}`}
          >
            <div className={`w-14 h-14 ${card.color} rounded-2xl flex items-center justify-center flex-shrink-0`}>
              <span className="text-2xl" aria-hidden="true">{card.emoji}</span>
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-lg font-bold text-kv-gray-800">{card.title}</h2>
              <p className="text-sm text-kv-gray-500 mt-1">{card.description}</p>
            </div>
            <span className="text-kv-gray-300 text-xl flex-shrink-0" aria-hidden="true">→</span>
          </button>
        ))}
      </div>

      {/* Footer Info */}
      <footer className="mt-12 text-center text-sm text-kv-gray-400">
        <p>KidsVerse is COPPA-compliant. No child data is collected without parental consent.</p>
      </footer>
    </div>
  );
}
