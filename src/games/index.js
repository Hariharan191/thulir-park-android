import {lazy} from 'react';

// Game id (must match the API's GameCatalog) -> component. Each game calls
// onFinish({score, durationSeconds}) once, when the round ends.
export const gameComponents = {
  'count-the-stars': lazy(() => import('./CountTheStars')),
  'colour-splash': lazy(() => import('./ColourSplash')),
  'memory-garden': lazy(() => import('./MemoryGarden')),
  'quick-sums': lazy(() => import('./QuickSums')),
  'word-builder': lazy(() => import('./WordBuilder')),
  'pattern-train': lazy(() => import('./PatternTrain')),
};
