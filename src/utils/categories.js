export const CATEGORY_ROUTES = [
  { slug: 'all', name: 'All Resources' },
  { slug: 'core-cs', name: 'Core CS' },
  { slug: 'ai-ml', name: 'AI/ML' },
  { slug: 'web-dev', name: 'Web Dev' },
  { slug: 'academics', name: 'Academics' }
];

export function categoryFromSlug(slug) {
  return CATEGORY_ROUTES.find((item) => item.slug === slug) ?? null;
}

export function pathForCategory(name) {
  const match = CATEGORY_ROUTES.find((item) => item.name === name);
  return match && match.slug !== 'all' ? `/dashboard/category/${match.slug}` : '/dashboard';
}
