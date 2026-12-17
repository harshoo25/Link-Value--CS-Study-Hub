// Simple in-memory cache so repeating the same search avoids extra GitHub API calls.
const discoverCache = new Map();

export const DISCOVER_TOPICS = [
  { label: 'DSA', query: 'data structures algorithms' },
  { label: 'React', query: 'react' },
  { label: 'System Design', query: 'system design' },
  { label: 'Machine Learning', query: 'machine learning' },
  { label: 'Awesome Lists', query: 'awesome computer science' }
];

// Clean up URLs before comparing so trailing slashes or uppercase letters do not cause duplicates.
export function normalizeResourceUrl(url) {
  return url ? url.trim().toLowerCase().replace(/\/+$/, '') : '';
}

// Extract { owner, repo } from a GitHub URL like https://github.com/facebook/react.
export function parseGitHubRepoUrl(url) {
  if (!url || typeof url !== 'string') return null;
  try {
    const parsed = new URL(url.startsWith('http') ? url : `https://${url}`);
    if (parsed.hostname.replace(/^www\./, '').toLowerCase() !== 'github.com') return null;

    const [owner, rawRepo] = parsed.pathname.split('/').filter(Boolean);
    const repo = rawRepo?.replace(/\.git$/i, '');
    return owner && repo ? { owner, repo } : null;
  } catch {
    return null;
  }
}

// Pick a default Link Value category based on keywords in the repository text.
export function inferCategory(text = '') {
  const lower = text.toLowerCase();
  if (/(ai|ml|machine learning|deep learning|neural|llm|pytorch|tensorflow)/.test(lower)) {
    return 'AI/ML';
  }
  if (/(react|javascript|typescript|css|html|web|frontend|backend|node|nextjs)/.test(lower)) {
    return 'Web Dev';
  }
  if (/(course|lecture|university|mit|stanford|cs50|syllabus|textbook)/.test(lower)) {
    return 'Academics';
  }
  return 'Core CS';
}

function formatStars(count = 0) {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(count >= 10000 ? 0 : 1)}k stars`;
  }
  return `${count} stars`;
}

// Convert raw GitHub API repo objects into the simpler shape used by DiscoverPage cards.
function mapGitHubRepo(repo) {
  const topics = Array.isArray(repo.topics) ? repo.topics : [];
  const rawTags = [...topics, repo.language].filter(Boolean);
  const tags = [...new Set(rawTags)].slice(0, 4);

  return {
    id: `gh-${repo.id}`,
    title: repo.full_name,
    description: repo.description || 'Open-source computer science repository on GitHub.',
    url: repo.html_url,
    author: repo.owner?.login || 'github',
    metricLabel: formatStars(repo.stargazers_count),
    tags: tags.length > 0 ? tags : ['GitHub'],
    suggestedCategory: inferCategory(`${repo.full_name} ${repo.description || ''} ${tags.join(' ')}`)
  };
}

function throwGitHubError(status, notFoundMessage) {
  if (status === 403 || status === 429) {
    throw new Error('GitHub rate limit reached. Please wait a minute and try again.');
  }
  if (status === 404) {
    throw new Error(notFoundMessage);
  }
  throw new Error(`GitHub request failed (${status}).`);
}

// Search public GitHub repositories by keyword.
export async function searchPublicResources({ query, signal } = {}) {
  const trimmed = (query || '').trim();
  if (!trimmed) return [];

  const cacheKey = `search:${trimmed.toLowerCase()}`;
  if (discoverCache.has(cacheKey)) {
    return discoverCache.get(cacheKey);
  }

  const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(trimmed)}&sort=stars&order=desc&per_page=12`;
  const response = await fetch(url, {
    headers: { Accept: 'application/vnd.github+json' },
    signal
  });

  if (!response.ok) {
    throwGitHubError(response.status, 'No matching GitHub repositories found.');
  }

  const data = await response.json();
  const results = Array.isArray(data.items) ? data.items.map(mapGitHubRepo) : [];
  discoverCache.set(cacheKey, results);
  return results;
}

// Fetch the raw README text for a GitHub repository URL.
export async function fetchGitHubReadme({ url, signal } = {}) {
  const parsed = parseGitHubRepoUrl(url);
  if (!parsed) {
    throw new Error('This resource is not a GitHub repository.');
  }

  const cacheKey = `readme:${parsed.owner.toLowerCase()}/${parsed.repo.toLowerCase()}`;
  if (discoverCache.has(cacheKey)) {
    return discoverCache.get(cacheKey);
  }

  const apiUrl = `https://api.github.com/repos/${encodeURIComponent(parsed.owner)}/${encodeURIComponent(parsed.repo)}/readme`;
  const response = await fetch(apiUrl, {
    headers: { Accept: 'application/vnd.github.raw+json' },
    signal
  });

  if (!response.ok) {
    throwGitHubError(response.status, 'No README found for this repository.');
  }

  const text = await response.text();
  discoverCache.set(cacheKey, text);
  return text;
}

export function clearDiscoverCache() {
  discoverCache.clear();
}
