import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface ChildTimeConfig {
  id: string;
  name: string;
  avatar: string;
  limitMinutes: number;
  todayUsed: number;
}

export default function ParentScreenTime() {
  const navigate = useNavigate();
  const [children] = useState<ChildTimeConfig[]>([
    { id: '1', name: 'Emma', avatar: '🐰', limitMinutes: 60, todayUsed: 25 },
    { id: '2', name: 'Liam', avatar: '🦁', limitMinutes: 45, todayUsed: 45 },
  ]);

  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const weeklyData = [30, 45, 20, 60, 40, 90, 25]; // sample minutes per day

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
        <h1 className="text-3xl font-display text-kv-orange">Screen Time</h1>
        <p className="text-kv-gray-500 mt-1">Set daily limits and monitor usage per child</p>
      </header>

      {/* Per-child screen time settings */}
      <section className="space-y-6 mb-10" aria-label="Screen time settings per child">
        {children.map((child) => {
          const percentUsed = Math.min(100, Math.round((child.todayUsed / child.limitMinutes) * 100));
          const isOver = child.todayUsed >= child.limitMinutes;

          return (
            <div key={child.id} className="kv-card">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-4xl" aria-hidden="true">{child.avatar}</span>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-kv-gray-800">{child.name}</h2>
                  <p className={`text-sm ${isOver ? 'text-kv-red font-bold' : 'text-kv-gray-500'}`}>
                    {isOver ? 'Time is up for today!' : `${child.limitMinutes - child.todayUsed} minutes remaining today`}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-display font-bold text-kv-gray-800">{child.todayUsed}</p>
                  <p className="text-xs text-kv-gray-400">of {child.limitMinutes} min</p>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full h-4 bg-kv-gray-100 rounded-full overflow-hidden" role="progressbar" aria-valuenow={percentUsed} aria-valuemin={0} aria-valuemax={100} aria-label={`${child.name}'s screen time usage`}>
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    isOver ? 'bg-kv-red' : percentUsed > 75 ? 'bg-kv-orange' : 'bg-kv-green'
                  }`}
                  style={{ width: `${percentUsed}%` }}
                />
              </div>

              {/* Limit slider */}
              <div className="mt-4">
                <label htmlFor={`limit-${child.id}`} className="block text-sm font-bold text-kv-gray-700 mb-1">
                  Daily Limit: {child.limitMinutes} minutes
                </label>
                <input
                  id={`limit-${child.id}`}
                  type="range"
                  min={15}
                  max={180}
                  step={5}
                  defaultValue={child.limitMinutes}
                  className="w-full h-3 rounded-full bg-kv-gray-200 accent-kv-orange"
                  aria-label={`Set ${child.name}'s daily screen time limit`}
                />
                <div className="flex justify-between text-xs text-kv-gray-400 mt-1">
                  <span>15 min</span>
                  <span>1 hour</span>
                  <span>2 hours</span>
                  <span>3 hours</span>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Weekly Overview */}
      <section aria-label="Weekly screen time overview">
        <h2 className="text-2xl font-display text-kv-gray-800 mb-4">This Week&apos;s Overview</h2>
        <div className="kv-card">
          <div className="flex items-end gap-2 h-48 px-4">
            {weekDays.map((day, i) => {
              const maxMinutes = 120;
              const height = Math.min(100, Math.round(((weeklyData[i] ?? 0) / maxMinutes) * 100));
              return (
                <div key={day} className="flex-1 flex flex-col items-center gap-1">
                  <span className="text-xs font-bold text-kv-gray-600">{weeklyData[i] ?? 0}m</span>
                  <div className="w-full bg-kv-gray-100 rounded-t-lg relative" style={{ height: '140px' }}>
                    <div
                      className={`absolute bottom-0 w-full rounded-t-lg transition-all duration-700 ${
                        (weeklyData[i] ?? 0) >= 90 ? 'bg-kv-red' : (weeklyData[i] ?? 0) >= 60 ? 'bg-kv-orange' : 'bg-kv-green'
                      }`}
                      style={{ height: `${height}%` }}
                      aria-hidden="true"
                    />
                  </div>
                  <span className="text-xs text-kv-gray-500 font-bold">{day}</span>
                </div>
              );
            })}
          </div>
          <div className="flex items-center gap-4 mt-4 px-4 text-xs text-kv-gray-500">
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-kv-green inline-block" /> Under limit</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-kv-orange inline-block" /> Approaching limit</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-kv-red inline-block" /> Over limit</span>
          </div>
        </div>
      </section>
    </div>
  );
}
