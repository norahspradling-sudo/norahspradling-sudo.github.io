export type PhotoCategory = 'headshots' | 'body' | 'production';

export type PhotoFile =
  | 'headshot-primary'
  | 'performance-01'
  | 'performance-02'
  | 'performance-03'
  | 'performance-04'
  | 'performance-05'
  | 'performance-06'
  | 'performance-07'
  | 'performance-08'
  | 'performance-09'
  | 'performance-10'
  | 'performance-11'
  | 'performance-12'
  | 'performance-13';

export type PhotoItem = {
  file: PhotoFile;
  alt: string;
  category: PhotoCategory;
  /** Tailwind aspect classes; defaults by category on the photos page */
  aspectClass?: string;
  /** Extra classes on the image (e.g. object position for crops) */
  imgClass?: string;
};

/**
 * Raster files live under `src/assets/images/photos/`. Add images and entries here.
 */
export const photos: PhotoItem[] = [
  {
    file: 'headshot-primary',
    alt: 'Norah Spradling — black and white studio portrait in a dynamic crouched pose, leopard-print top.',
    category: 'headshots',
    imgClass: 'object-[center_28%]',
  },
  {
    file: 'performance-01',
    alt: 'Two contemporary dancers on stage in a dramatic pose, hands covering the front dancer’s eyes.',
    category: 'production',
  },
  {
    file: 'performance-02',
    alt: 'Five dancers on a blue-lit stage in a connected group pose.',
    category: 'production',
  },
  {
    file: 'performance-03',
    alt: 'Five dancers in black on a dark stage with a bold red backdrop.',
    category: 'production',
  },
  {
    file: 'performance-04',
    alt: 'Contemporary dancer in a light jacket reaching upward on a dark stage.',
    category: 'production',
  },
  {
    file: 'performance-05',
    alt: 'Norah Spradling in a side-tilt dance pose in the studio, leopard-print top and black trousers.',
    category: 'production',
    aspectClass: 'aspect-[3/4] sm:aspect-[4/5]',
  },
  {
    file: 'performance-06',
    alt: 'Black-and-white studio shot of a dancer in leopard print arching back, seen from behind.',
    category: 'production',
  },
  {
    file: 'performance-07',
    alt: 'Performer in a spotlight with a white armchair on a dark stage; Cleveland Dance Fest branding.',
    category: 'production',
    aspectClass: 'aspect-[3/4] sm:aspect-[4/5]',
  },
  {
    file: 'performance-08',
    alt: 'Ensemble of contemporary dancers on a dark stage; two central dancers lean in face to face.',
    category: 'production',
  },
  {
    file: 'performance-09',
    alt: 'Four dancers on a stage scattered with newspapers under cool theatrical lighting.',
    category: 'production',
  },
  {
    file: 'performance-10',
    alt: 'Group of dancers reaching upward, lit against a black background.',
    category: 'production',
  },
  {
    file: 'performance-11',
    alt: 'Large ensemble in grey and white clustered in a sculptural pose on a dark stage.',
    category: 'production',
  },
  {
    file: 'performance-12',
    alt: 'Eight dancers in colorful loose costumes in a wide choreographed formation.',
    category: 'production',
  },
  {
    file: 'performance-13',
    alt: 'Nine dancers in earthy tones in low, grounded poses on a reflective dark stage.',
    category: 'production',
  },
];
