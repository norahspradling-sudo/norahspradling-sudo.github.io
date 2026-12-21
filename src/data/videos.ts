export type VideoCategory =
  | 'Rumination'
  | 'Jazz'
  | 'Commercial'
  | 'Projection Commission'
  | 'Music video'
  | 'Concept film';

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
    title: 'Rumination',
    category: 'Rumination',
    youtubeId: 'BQPRtHuuMX0',
  },
  {
    title: 'Opening Image Projection Film',
    category: 'Projection Commission',
    youtubeId: 'yhhJRemXh6s',
  },
  {
    title: 'Projection Film for Solo',
    category: 'Projection Commission',
    youtubeId: 'KJVqyWRvDqQ',
  },
  {
    title: 'Projection Film for Spoken Word',
    category: 'Projection Commission',
    youtubeId: 'W3L89rGJdG0',
  },
];

export const videoCategories: VideoCategory[] = [
  'Rumination',
  'Jazz',
  'Commercial',
  'Projection Commission',
  'Music video',
  'Concept film',
];

export const projectionCommissionProject = {
  href: '/media/videography/projection-commission',
  title: 'Enkindled and Consumed',
  summary:
    'Created in collaboration with Claire Decker, these films were projected for Enkindled and Consumed, a work by Gianna Dobrich. Together, Claire and I filmed and edited this series of films to be projected during a live performance.',
  posterId: 'yhhJRemXh6s',
};

export const ruminationProject = {
  href: '/media/videography/rumination',
  title: 'Rumination',
  summary:
    'Rumination is a screendance that navigates cyclical thoughts, memories, and emotional reflection. Through the lens, we see the dancer grapple with holding on and letting go. The film uses simplicity to draw attention to breath, weight and intention, inviting quiet reflection. Rumination prompts viewers to witness how movement can bring light to the silent and unseen.',
  posterId: 'BQPRtHuuMX0',
};
