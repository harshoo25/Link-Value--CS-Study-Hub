import { configureStore } from '@reduxjs/toolkit';
import {
  addResource,
  appReducer,
  closeAddModal,
  deleteResource,
  openAddModal,
  selectCategoryCounts,
  selectFilteredResources,
  setSearchQuery,
  setSelectedCategory,
  toggleResourceStatus
} from '../store/appSlice';

const sample = [
  { id: 'a', title: 'React docs', description: 'Hooks and components', category: 'Web Dev', status: 'To Read', tags: ['React'] },
  { id: 'b', title: 'Operating systems', description: 'Processes and threads', category: 'Core CS', status: 'To Read', tags: ['OS'] },
  { id: 'c', title: 'Fast.ai', description: 'Neural networks', category: 'AI/ML', status: 'Mastered', tags: ['DL'] }
];

const makeStore = (resources = sample) =>
  configureStore({
    reducer: { app: appReducer },
    preloadedState: {
      app: {
        resources,
        selectedCategory: 'All Resources',
        selectedSemester: 'All Semesters',
        selectedTag: null,
        searchQuery: '',
        isAddModalOpen: false
      }
    }
  });

describe('toggleResourceStatus', () => {
  it('cycles To Read -> In Progress -> Mastered -> To Read', () => {
    const store = makeStore();
    store.dispatch(toggleResourceStatus('a'));
    expect(store.getState().app.resources[0].status).toBe('In Progress');
    store.dispatch(toggleResourceStatus('a'));
    expect(store.getState().app.resources[0].status).toBe('Mastered');
    store.dispatch(toggleResourceStatus('a'));
    expect(store.getState().app.resources[0].status).toBe('To Read');
  });

  it('ignores an unknown id', () => {
    const store = makeStore();
    const before = store.getState().app.resources;
    store.dispatch(toggleResourceStatus('does-not-exist'));
    expect(store.getState().app.resources).toBe(before);
  });
});

describe('addResource and deleteResource', () => {
  it('adds new resources to the front of the list', () => {
    const store = makeStore();
    store.dispatch(addResource({ id: 'new', title: 'New', description: '', category: 'Core CS', status: 'To Read', tags: [] }));
    expect(store.getState().app.resources[0].id).toBe('new');
    expect(store.getState().app.resources).toHaveLength(4);
  });

  it('removes a resource by id', () => {
    const store = makeStore();
    store.dispatch(deleteResource('b'));
    expect(store.getState().app.resources.map((r) => r.id)).toEqual(['a', 'c']);
  });
});

describe('modal state', () => {
  it('opens and closes the add-resource modal', () => {
    const store = makeStore();
    store.dispatch(openAddModal());
    expect(store.getState().app.isAddModalOpen).toBe(true);
    store.dispatch(closeAddModal());
    expect(store.getState().app.isAddModalOpen).toBe(false);
  });
});

describe('selectFilteredResources', () => {
  const filter = (state) => selectFilteredResources({ app: state });
  const base = makeStore().getState().app;

  it('returns everything for "All Resources" with no search', () => {
    expect(filter(base)).toHaveLength(3);
  });

  it('filters by category', () => {
    const result = filter({ ...base, selectedCategory: 'Core CS' });
    expect(result.map((r) => r.id)).toEqual(['b']);
  });

  it('matches search text case-insensitively across title and description', () => {
    expect(filter({ ...base, searchQuery: '  HOOKS ' }).map((r) => r.id)).toEqual(['a']);
    expect(filter({ ...base, searchQuery: 'fast' }).map((r) => r.id)).toEqual(['c']);
  });

  it('counts resources per category', () => {
    const counts = selectCategoryCounts({ app: base });
    expect(counts['All Resources']).toBe(3);
    expect(counts['Web Dev']).toBe(1);
    expect(counts.Academics).toBe(0);
    expect(counts).not.toHaveProperty('Learning Roadmap');
  });
});

describe('filter actions', () => {
  it('stores the selected category and search query', () => {
    const store = makeStore();
    store.dispatch(setSelectedCategory('AI/ML'));
    store.dispatch(setSearchQuery('neural'));
    expect(store.getState().app.selectedCategory).toBe('AI/ML');
    expect(store.getState().app.searchQuery).toBe('neural');
  });
});
