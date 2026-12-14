import initialResources from '../data/initialResources.json';

const STORAGE_KEY = 'linkvalue_resources_v5';
const PREVIOUS_STORAGE_KEY = 'linkvalue_resources_v4';
const OLDER_STORAGE_KEY = 'linkvalue_resources_v3';
const API_KEY_STORAGE = 'linkvalue_mistral_api_key';
const DEFAULT_RESOURCES = initialResources;

const removeRoadmapResources = (resources) =>
  resources.filter((resource) => resource.category !== 'Learning Roadmap');

export function getStoredResources() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const previousRaw =
        localStorage.getItem(PREVIOUS_STORAGE_KEY) || localStorage.getItem(OLDER_STORAGE_KEY);
      const storedResources = previousRaw ? JSON.parse(previousRaw) : DEFAULT_RESOURCES;
      const migratedResources = Array.isArray(storedResources)
        ? removeRoadmapResources(storedResources)
        : [];
      const availableResources = migratedResources.length > 0 ? migratedResources : DEFAULT_RESOURCES;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(availableResources));
      return availableResources;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return DEFAULT_RESOURCES;

    const availableResources = removeRoadmapResources(parsed);
    if (availableResources.length !== parsed.length) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(availableResources));
    }
    return availableResources.length > 0 ? availableResources : DEFAULT_RESOURCES;
  } catch (err) {
    console.error('Failed to read from localStorage:', err);
    return DEFAULT_RESOURCES;
  }
}

export function saveResources(resources) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(resources));
  } catch (err) {
    console.error('Failed to save to localStorage:', err);
  }
}

export function getDefaultResources() {
  return [...DEFAULT_RESOURCES];
}

export function getStoredApiKey() {
  return localStorage.getItem(API_KEY_STORAGE) || '';
}

export function saveStoredApiKey(key) {
  if (!key) {
    localStorage.removeItem(API_KEY_STORAGE);
  } else {
    localStorage.setItem(API_KEY_STORAGE, key.trim());
  }
}
