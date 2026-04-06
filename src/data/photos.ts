export type PhotoCategory = 'headshot-commercial' | 'headshot-dramatic' | 'body' | 'production';

export type PhotoFile = 'placeholder-1' | 'placeholder-2' | 'placeholder-3' | 'placeholder-4';

export type PhotoItem = {
  /** Key matching `src/assets/images/photos/placeholder-N.svg` */
  file: PhotoFile;
  alt: string;
  category: PhotoCategory;
};

/**
 * Add raster or SVG files under src/assets/images/photos/ and update `file` keys.
 */
export const photos: PhotoItem[] = [
  {
    file: 'placeholder-1',
    alt: 'Commercial headshot (replace)',
    category: 'headshot-commercial',
  },
  {
    file: 'placeholder-2',
    alt: 'Dramatic headshot (replace)',
    category: 'headshot-dramatic',
  },
  {
    file: 'placeholder-3',
    alt: 'Body shot — lines (replace)',
    category: 'body',
  },
  {
    file: 'placeholder-4',
    alt: 'Production still (replace)',
    category: 'production',
  },
];
