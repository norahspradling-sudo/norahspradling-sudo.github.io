export type PerformanceVideo = {
  title: string;
  credit: string;
  /** Optional dancer credit shown under the choreographer line */
  dancers?: string;
  /** Optional music credit shown under the dancer line */
  music?: string;
  /** Path under `public/`, for example `/videos/performance/clip.mp4` */
  src?: string;
  poster?: string;
  /** YouTube video ID — used when the clip is hosted on YouTube */
  youtubeId?: string;
};

/** Performance videos shown in the same paired gallery layout as the photo gallery. */
export const performanceVideos: PerformanceVideo[] = [
  {
    title: 'Obsessionem',
    credit: 'A work by Norah Spradling (All Rights Reserved)',
    dancers:
      'Dancers: Claire Decker, Faith Delmonaco, Gianna Dobrich, Katie Esch, Kendyl Kelley, Sydnee Staylee, Adelaide Voss',
    music: 'Music: Original Composition by Andy Hasenpflug',
    src: '/videos/performance/obsessionem.mp4',
    poster: '/videos/performance/obsessionem.jpg',
  },
  {
    title: 'Islands of Coherence (excerpt)',
    credit: 'A work by Jennifer Keller (All Rights Reserved)',
    dancers: 'Featured Dancers: Shea Cooper, Norah Spradling',
    src: '/videos/performance/islands-of-coherence.mp4',
    poster: '/videos/performance/islands-of-coherence.jpg',
  },
  {
    title: 'Equilibrium',
    credit: 'A collaboration with Annalese Isenberg (All Rights Reserved)',
    dancers: 'Dancers: Annalese Isenberg, Norah Spradling',
    music: 'Music: Max Richter',
    youtubeId: 'ekREdcsLH0o',
  },
  {
    title: 'Out of Orbit',
    credit: 'A work by Rayna Halper (All Rights Reserved)',
    dancers:
      'Featured Dancers: Andrea Oakes, Ava Peters, Norah Spradling, Makayla Ulrey, Chris Warner, Diana Zenzano-Cabrera',
    src: '/videos/performance/out-of-orbit.mp4',
    poster: '/videos/performance/out-of-orbit.jpg',
  },
];
