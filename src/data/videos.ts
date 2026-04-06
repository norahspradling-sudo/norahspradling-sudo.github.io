export type VideoCategory =
  | 'Contemporary'
  | 'Jazz'
  | 'Commercial'
  | 'Stage'
  | 'Music video'
  | 'Concept film'
  | 'Raw studio';

export type VideoItem = {
  title: string;
  category: VideoCategory;
  note?: string;
  /** YouTube video ID — used with lite-youtube-embed */
  youtubeId: string;
};

/** Replace youtubeId values with your real clips. */
export const videos: VideoItem[] = [
  {
    title: 'Performance clip (placeholder)',
    category: 'Contemporary',
    note: 'Replace with your reel excerpt or project.',
    youtubeId: 'dQw4w9WgXcQ',
  },
  {
    title: 'Stage excerpt (placeholder)',
    category: 'Stage',
    youtubeId: 'dQw4w9WgXcQ',
  },
  {
    title: 'Raw studio (placeholder)',
    category: 'Raw studio',
    note: 'Unedited studio footage.',
    youtubeId: 'dQw4w9WgXcQ',
  },
];

export const videoCategories: VideoCategory[] = [
  'Contemporary',
  'Jazz',
  'Commercial',
  'Stage',
  'Music video',
  'Concept film',
  'Raw studio',
];
