// ──────────────────────────────────────────────
// KidsVerse — React Router Configuration
// ──────────────────────────────────────────────
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppLayout } from '@/app/AppLayout';

// ── Lazy-loaded pages ──
import { lazy, Suspense } from 'react';

// Parent pages
const ParentLogin = lazy(() => import('@/pages/parent/ParentLogin'));
const ParentRegister = lazy(() => import('@/pages/parent/ParentRegister'));
const ParentDashboard = lazy(() => import('@/pages/parent/ParentDashboard'));
const ParentChildProfiles = lazy(() => import('@/pages/parent/ParentChildProfiles'));
const ParentScreenTime = lazy(() => import('@/pages/parent/ParentScreenTime'));
const ParentProgress = lazy(() => import('@/pages/parent/ParentProgress'));
const ParentSubscription = lazy(() => import('@/pages/parent/ParentSubscription'));
const ParentVideoManager = lazy(() => import('@/pages/parent/ParentVideoManager'));

// Child pages
const ChildHome = lazy(() => import('@/pages/kids/ChildHome'));

// Learning modules
const AlphabetModule = lazy(() => import('@/pages/learn/AlphabetModule'));
const NumbersModule = lazy(() => import('@/pages/learn/NumbersModule'));
const ColorsShapesModule = lazy(() => import('@/pages/learn/ColorsShapesModule'));
const ScienceModule = lazy(() => import('@/pages/learn/ScienceModule'));

// Games
const MemoryMatch = lazy(() => import('@/pages/play/MemoryMatch'));
const PuzzleBuilder = lazy(() => import('@/pages/play/PuzzleBuilder'));
const SpellingBee = lazy(() => import('@/pages/play/SpellingBee'));
const MathChallenge = lazy(() => import('@/pages/play/MathChallenge'));

// Stories
const StoriesLibrary = lazy(() => import('@/pages/stories/StoriesLibrary'));
const StoryViewer = lazy(() => import('@/pages/stories/StoryViewer'));

// Creative Studio
const DrawingCanvas = lazy(() => import('@/pages/create/DrawingCanvas'));
const ColoringPages = lazy(() => import('@/pages/create/ColoringPages'));
const DrawingGallery = lazy(() => import('@/pages/create/DrawingGallery'));

// Video section
const VideoPlayer = lazy(() => import('@/pages/watch/VideoPlayer'));
const VideoCategories = lazy(() => import('@/pages/watch/VideoCategories'));

// ── Loading fallback ──
function LazyFallback() {
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-kv-cream"
      role="status"
      aria-label="Loading KidsVerse"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-full border-4 border-kv-blue border-t-transparent animate-spin" />
        <p className="text-kv-gray-500 font-sans text-lg">Loading...</p>
      </div>
    </div>
  );
}

function SuspenseWrapper({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<LazyFallback />}>{children}</Suspense>;
}

// ── Router ──
export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      // ── Redirect to parent dashboard ──
      { index: true, element: <Navigate to="/parent/login" replace /> },

      // ── Parent Auth ──
      {
        path: 'parent/login',
        element: <SuspenseWrapper><ParentLogin /></SuspenseWrapper>,
      },
      {
        path: 'parent/register',
        element: <SuspenseWrapper><ParentRegister /></SuspenseWrapper>,
      },

      // ── Parent Dashboard (protected) ──
      {
        path: 'parent',
        element: <SuspenseWrapper><ParentDashboard /></SuspenseWrapper>,
      },
      {
        path: 'parent/children',
        element: <SuspenseWrapper><ParentChildProfiles /></SuspenseWrapper>,
      },
      {
        path: 'parent/screen-time',
        element: <SuspenseWrapper><ParentScreenTime /></SuspenseWrapper>,
      },
      {
        path: 'parent/progress',
        element: <SuspenseWrapper><ParentProgress /></SuspenseWrapper>,
      },
      {
        path: 'parent/subscription',
        element: <SuspenseWrapper><ParentSubscription /></SuspenseWrapper>,
      },
      {
        path: 'parent/videos',
        element: <SuspenseWrapper><ParentVideoManager /></SuspenseWrapper>,
      },

      // ── Child Home Screen ──
      {
        path: 'kids/:profileId',
        element: <SuspenseWrapper><ChildHome /></SuspenseWrapper>,
      },

      // ── Learning Modules ──
      {
        path: 'learn/alphabet/:profileId',
        element: <SuspenseWrapper><AlphabetModule /></SuspenseWrapper>,
      },
      {
        path: 'learn/numbers/:profileId',
        element: <SuspenseWrapper><NumbersModule /></SuspenseWrapper>,
      },
      {
        path: 'learn/colors-shapes/:profileId',
        element: <SuspenseWrapper><ColorsShapesModule /></SuspenseWrapper>,
      },
      {
        path: 'learn/science/:profileId',
        element: <SuspenseWrapper><ScienceModule /></SuspenseWrapper>,
      },

      // ── Games ──
      {
        path: 'play/memory-match/:profileId',
        element: <SuspenseWrapper><MemoryMatch /></SuspenseWrapper>,
      },
      {
        path: 'play/puzzle/:profileId',
        element: <SuspenseWrapper><PuzzleBuilder /></SuspenseWrapper>,
      },
      {
        path: 'play/spelling-bee/:profileId',
        element: <SuspenseWrapper><SpellingBee /></SuspenseWrapper>,
      },
      {
        path: 'play/math-challenge/:profileId',
        element: <SuspenseWrapper><MathChallenge /></SuspenseWrapper>,
      },

      // ── Stories ──
      {
        path: 'stories/:profileId',
        element: <SuspenseWrapper><StoriesLibrary /></SuspenseWrapper>,
      },
      {
        path: 'stories/:profileId/:storyId',
        element: <SuspenseWrapper><StoryViewer /></SuspenseWrapper>,
      },

      // ── Creative Studio ──
      {
        path: 'create/draw/:profileId',
        element: <SuspenseWrapper><DrawingCanvas /></SuspenseWrapper>,
      },
      {
        path: 'create/coloring/:profileId',
        element: <SuspenseWrapper><ColoringPages /></SuspenseWrapper>,
      },
      {
        path: 'create/gallery/:profileId',
        element: <SuspenseWrapper><DrawingGallery /></SuspenseWrapper>,
      },

      // ── Video Section ──
      {
        path: 'watch/:profileId',
        element: <SuspenseWrapper><VideoCategories /></SuspenseWrapper>,
      },
      {
        path: 'watch/:profileId/:videoId',
        element: <SuspenseWrapper><VideoPlayer /></SuspenseWrapper>,
      },

      // ── 404 ──
      {
        path: '*',
        element: (
          <div className="kv-page flex flex-col items-center justify-center gap-6">
            <h1 className="text-6xl font-display text-kv-blue">404</h1>
            <p className="text-xl text-kv-gray-500">Oops! This page went on an adventure.</p>
            <a
              href="/"
              className="kv-button-base bg-kv-blue text-white px-8 py-3 text-lg"
            >
              Go Home
            </a>
          </div>
        ),
      },
    ],
  },
]);
