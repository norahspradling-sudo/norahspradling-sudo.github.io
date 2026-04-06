export type NavChild = { href: string; label: string };

export type NavItem =
  | { href: string; label: string }
  | { label: string; children: NavChild[] };

export const mainNav: NavItem[] = [
  { href: '/', label: 'Home' },
  {
    label: 'My Work',
    children: [
      { href: '/media', label: 'Choreography' },
      { href: '/media/videos', label: 'Films' },
      { href: '/media/photos', label: 'Research' },
    ],
  },
  { href: '/resume', label: 'Resume' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export const site = {
  name: 'Norah Spradling',
  /** Public contact email (mailto + contact page) */
  email: 'norah.spradling@gmail.com',
  /** One-sentence pitch on the landing hero */
  logline:
    'Versatile contemporary and hip-hop artist specializing in floorwork and commercial performance.',
  /** Short line for footer */
  tagline: 'Dancer · Performer · Commercial & contemporary',
  copyright: 'Norah Spradling',
};
