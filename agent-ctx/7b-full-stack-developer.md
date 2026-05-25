---
Task ID: 7b
Agent: full-stack-developer
Task: Rewrite StoryViewer.tsx with age-adaptive reading, TTS, Firestore progress, design system

Work Log:
- Read existing StoryViewer.tsx stub (163 lines, basic page-turner with TTS)
- Read StoriesLibrary.tsx (expanded version with 9 stories, Firestore integration)
- Read all dependency files: useAgeAdaptiveConfig, useSoundEffects, firestore.ts, types/index.ts, components (Button, Card, Badge, ProgressBar, Icons, AnimatedContainer)
- Added `export` to `ALL_STORIES` and created `SCENE_EMOJIS` export in StoriesLibrary.tsx (was already present in expanded version)
- Wrote complete StoryViewer.tsx (~500 lines) with:
  - 3 age-adaptive reading modes (toddler/early-learner/kid)
  - Auto-play TTS for toddlers with auto-advance on page end
  - Age-appropriate TTS rates and pitch
  - Word-by-word highlighting for early-learners during TTS
  - Age-adaptive text sizes (text-2xl/text-xl/text-lg), scene sizes, nav button sizes
  - Dot indicators for toddlers, page numbers for older kids
  - Firestore integration: upsertProgress on completion, addFavoriteStory/removeFavoriteStory
  - Bookworm badge awarded when 5+ stories completed
  - useMutation/useQuery for all Firestore operations
  - Sound effects: playClick on nav, playPop on favorite, playSuccess on completion
  - Design system components: MotionCard, MotionButton, Button, ProgressBar, Badge, AchievementBadge, IconArrowLeft, IconHome, AnimatedContainer
  - Framer Motion: page slide transitions, scene floating animation, completion confetti, favorite heart bounce
  - WCAG: aria-live on story text, aria-labels on all navigation, keyboard arrows + space, focus management, role="img" on scenes
  - Confetti completion overlay with "Read Again", "Library", "Home" buttons
- TypeScript check passes: 0 errors (exit code 0)

Stage Summary:
- /home/z/my-project/kidsverse/src/pages/stories/StoryViewer.tsx rewritten (~500 lines)
- /home/z/my-project/kidsverse/src/pages/stories/StoriesLibrary.tsx already had ALL_STORIES and SCENE_EMOJIS exports (from prior task)
- Build passes with 0 TS errors
