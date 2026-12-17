import { configureStore } from '@reduxjs/toolkit';
import {
  addResource,
  appReducer,
  deleteResource,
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

describe('appSlice', () => {
  it('adds and deletes resources', () => {
    const store = makeStore();
    store.dispatch(addResource({ id: 'new', title: 'New', description: '', category: 'Core CS', status: 'To Read', tags: [] }));
    expect(store.getState().app.resources[0].id).toBe('new');

    store.dispatch(deleteResource('b'));
    expect(store.getState().app.resources.map((r) => r.id)).toEqual(['new', 'a', 'c']);
  });

  it('cycles status through To Read -> In Progress -> Mastered -> To Read', () => {
    const store = makeStore();
    store.dispatch(toggleResourceStatus('a'));
    expect(store.getState().app.resources[0].status).toBe('In Progress');
    store.dispatch(toggleResourceStatus('a'));
    expect(store.getState().app.resources[0].status).toBe('Mastered');
    store.dispatch(toggleResourceStatus('a'));
    expect(store.getState().app.resources[0].status).toBe('To Read');
  });

  it('filters resources by category and search query and computes category counts', () => {
    const store = makeStore();
    store.dispatch(setSelectedCategory('Core CS'));
    expect(selectFilteredResources(store.getState()).map((r) => r.id)).toEqual(['b']);

    store.dispatch(setSelectedCategory('All Resources'));
    store.dispatch(setSearchQuery('  hooks '));
    expect(selectFilteredResources(store.getState()).map((r) => r.id)).toEqual(['a']);

    const counts = selectCategoryCounts(store.getState());
    expect(counts['All Resources']).toBe(3);
    expect(counts['Web Dev']).toBe(1);
  });
});
