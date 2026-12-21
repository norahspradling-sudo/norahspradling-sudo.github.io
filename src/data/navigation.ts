export type NavChild = { href: string; label: string };

export type NavItem =
  | { href: string; label: string }
  | { label: string; children: NavChild[] };

export const mainNav: NavItem[] = [
  { href: '/', label: 'Home' },
  {
    label: 'My Work',
    children: [
      { href: '/media', label: 'Performance' },
      { href: '/media/photography', label: 'Photography' },
      { href: '/media/videography', label: 'Videography' },
    ],
  },
  { href: '/resume', label: 'Resume & CV' },
  { href: '/about', label: 'About Me' },
  { href: '/contact', label: 'Contact' },
];

export const site = {
  name: 'Norah Spradling',
  /** Public contact email (mailto + contact page) */
  email: 'norah.spradling@gmail.com',
  /** One-sentence pitch on the landing hero */
  logline:
    'Creative Marketing | Dance & Arts | Digital Media',
  /** Short line for footer */
  tagline: 'Dancer · Performer · Commercial & contemporary',
  copyright: 'Norah Spradling',
};
