export type Credit = { title: string; detail: string };

export const resumeData = {
  performance: {
    stage: [{ title: 'Show title (placeholder)', detail: 'Role · Venue · Year' }] as Credit[],
    filmTv: [{ title: 'Project (placeholder)', detail: 'Role · Director · Year' }] as Credit[],
    musicVideos: [{ title: 'Artist — Track (placeholder)', detail: 'Dancer · Year' }] as Credit[],
  },
  training: ['Studio / program (placeholder)', 'Intensive (placeholder)'],
  mentors: ['Mentor or choreographer name (placeholder)'],
  skills: ['Partnering', 'Floorwork', 'Acting (replace)'],
  stats: {
    height: '—',
    eyes: '—',
    hair: '—',
  },
};
