import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { ChildProfile, AvatarAnimal, AgeRange } from '@/types';
import { getAvatarEmoji } from '@/lib/utils';

const MAX_PROFILES = 5;
const AVATARS: AvatarAnimal[] = [
  'bear', 'bunny', 'cat', 'dog', 'elephant', 'fox',
  'giraffe', 'koala', 'lion', 'monkey', 'panda', 'penguin',
];
const AGE_OPTIONS: AgeRange[] = [2, 3, 4, 5, 6, 7, 8, 9, 10];

export default function ParentChildProfiles() {
  const navigate = useNavigate();
  const [profiles, setProfiles] = useState<ChildProfile[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [age, setAge] = useState<AgeRange>(4);
  const [avatar, setAvatar] = useState<AvatarAnimal>('bear');
  const [screenTimeLimit, setScreenTimeLimit] = useState(30);

  const canAddMore = profiles.length < MAX_PROFILES;

  const handleAddProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newProfile: ChildProfile = {
      id: `profile-${Date.now()}`,
      parentId: 'current-parent',
      name: name.trim(),
      age,
      avatar,
      screenTimeLimitMinutes: screenTimeLimit,
      contentFilters: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setProfiles((prev) => [...prev, newProfile]);
    setShowForm(false);
    setName('');
    setAge(4);
    setAvatar('bear');
    setScreenTimeLimit(30);
  };

  const handleDeleteProfile = (id: string) => {
    setProfiles((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="kv-page">
      <header className="flex items-center justify-between mb-8">
        <div>
          <button
            onClick={() => navigate('/parent')}
            className="kv-button-base bg-kv-gray-200 text-kv-gray-600 px-4 py-2 text-sm mb-4"
            aria-label="Back to dashboard"
          >
            ← Back
          </button>
          <h1 className="text-3xl font-display text-kv-blue">Child Profiles</h1>
          <p className="text-kv-gray-500 mt-1">
            {profiles.length} of {MAX_PROFILES} profiles created
          </p>
        </div>
        {canAddMore && (
          <button
            onClick={() => setShowForm(true)}
            className="kv-button-base bg-kv-green text-white px-6 py-3 font-display"
            aria-label="Add a new child profile"
          >
            + Add Child
          </button>
        )}
      </header>

      {/* Add Profile Form Modal */}
      {showForm && (
        <div
          className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Add new child profile"
        >
          <div className="bg-white rounded-3xl shadow-modal p-6 md:p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-display text-kv-gray-800">New Child Profile</h2>
              <button
                onClick={() => setShowForm(false)}
                className="w-10 h-10 rounded-full bg-kv-gray-100 flex items-center justify-center text-kv-gray-500 hover:bg-kv-gray-200 transition-colors"
                aria-label="Close form"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddProfile} className="space-y-5">
              <div>
                <label htmlFor="child-name" className="block text-sm font-bold text-kv-gray-700 mb-1">
                  Child&apos;s Name
                </label>
                <input
                  id="child-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border-2 border-kv-gray-200 focus:border-kv-blue focus:outline-none text-lg"
                  placeholder="Enter your child's name"
                  maxLength={30}
                  required
                  aria-required="true"
                />
              </div>

              <div>
                <label htmlFor="child-age" className="block text-sm font-bold text-kv-gray-700 mb-1">
                  Age
                </label>
                <select
                  id="child-age"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value) as AgeRange)}
                  className="w-full px-4 py-3 rounded-2xl border-2 border-kv-gray-200 focus:border-kv-blue focus:outline-none text-lg bg-white"
                  aria-label="Select child's age"
                >
                  {AGE_OPTIONS.map((a) => (
                    <option key={a} value={a}>{a} years old</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-kv-gray-700 mb-2">
                  Choose an Avatar
                </label>
                <div className="grid grid-cols-6 gap-2" role="radiogroup" aria-label="Avatar selection">
                  {AVATARS.map((av) => (
                    <button
                      key={av}
                      type="button"
                      onClick={() => setAvatar(av)}
                      className={`w-full aspect-square rounded-2xl flex items-center justify-center text-3xl transition-all ${
                        avatar === av
                          ? 'bg-kv-blue ring-4 ring-kv-blue/30 scale-105'
                          : 'bg-kv-gray-100 hover:bg-kv-gray-200'
                      }`}
                      role="radio"
                      aria-checked={avatar === av}
                      aria-label={`${av} avatar`}
                    >
                      {getAvatarEmoji(av)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="screen-time-limit" className="block text-sm font-bold text-kv-gray-700 mb-1">
                  Daily Screen Time Limit: {screenTimeLimit} minutes
                </label>
                <input
                  id="screen-time-limit"
                  type="range"
                  min={15}
                  max={180}
                  step={5}
                  value={screenTimeLimit}
                  onChange={(e) => setScreenTimeLimit(Number(e.target.value))}
                  className="w-full h-3 rounded-full bg-kv-gray-200 accent-kv-blue"
                  aria-valuemin={15}
                  aria-valuemax={180}
                  aria-valuenow={screenTimeLimit}
                />
                <div className="flex justify-between text-xs text-kv-gray-400 mt-1">
                  <span>15 min</span>
                  <span>180 min</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={!name.trim()}
                className="w-full kv-button-base bg-kv-green text-white py-3 text-lg font-display disabled:opacity-50"
                aria-label="Create child profile"
              >
                Create Profile
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Profiles List */}
      {profiles.length === 0 ? (
        <div className="kv-card text-center py-16">
          <span className="text-6xl block mb-4" aria-hidden="true">👶</span>
          <h2 className="text-xl font-bold text-kv-gray-700 mb-2">No Profiles Yet</h2>
          <p className="text-kv-gray-500 max-w-md mx-auto">
            Create your first child profile to get started with KidsVerse. Each child gets their own personalized learning experience.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {profiles.map((profile) => (
            <div key={profile.id} className="kv-card">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full bg-kv-blue/10 flex items-center justify-center text-4xl flex-shrink-0" aria-hidden="true">
                  {getAvatarEmoji(profile.avatar)}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-kv-gray-800 truncate">{profile.name}</h3>
                  <p className="text-sm text-kv-gray-500">Age {profile.age}</p>
                  <p className="text-sm text-kv-gray-400">{profile.screenTimeLimitMinutes} min/day</p>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => navigate(`/kids/${profile.id}`)}
                  className="flex-1 kv-button-base bg-kv-blue text-white py-2 text-sm"
                  aria-label={`Go to ${profile.name}'s home screen`}
                >
                  Enter Kids Mode
                </button>
                <button
                  onClick={() => handleDeleteProfile(profile.id)}
                  className="kv-button-base bg-kv-gray-100 text-kv-gray-500 px-3 py-2 text-sm hover:bg-red-50 hover:text-kv-red"
                  aria-label={`Delete ${profile.name}'s profile`}
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
