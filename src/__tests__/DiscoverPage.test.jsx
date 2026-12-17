import React from 'react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import DiscoverPage from '../pages/DiscoverPage';
import { appReducer } from '../store/appSlice';
import { clearDiscoverCache } from '../utils/discoverApi';

const makeStore = (resources = []) =>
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

const makeRepo = (overrides = {}) => ({
  id: 101,
  full_name: 'trekhleb/javascript-algorithms',
  description: 'Algorithms and data structures implemented in JavaScript',
  html_url: 'https://github.com/trekhleb/javascript-algorithms',
  owner: { login: 'trekhleb' },
  stargazers_count: 185000,
  language: 'JavaScript',
  topics: ['algorithms', 'javascript'],
  ...overrides
});

const mockFetchJson = (data, status = 200) => ({
  ok: status >= 200 && status < 300,
  status,
  json: async () => data
});

const renderDiscover = (resources = []) => {
  const store = makeStore(resources);
  render(
    <Provider store={store}>
      <MemoryRouter>
        <DiscoverPage />
      </MemoryRouter>
    </Provider>
  );
  return store;
};

describe('DiscoverPage', () => {
  beforeEach(() => {
    clearDiscoverCache();
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  it('fetches GitHub repos and saves a chosen repo to Redux', async () => {
    global.fetch.mockResolvedValue(mockFetchJson({ items: [makeRepo()] }));
    const store = renderDiscover();

    expect(await screen.findByText('trekhleb/javascript-algorithms')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /save to dashboard/i }));

    await waitFor(() => expect(screen.getByRole('button', { name: /saved/i })).toBeDisabled());
    expect(store.getState().app.resources[0]).toMatchObject({
      title: 'trekhleb/javascript-algorithms',
      status: 'To Read'
    });
  });

  it('marks already-saved GitHub URLs as Saved', async () => {
    const reactRepo = makeRepo({
      id: 202,
      full_name: 'facebook/react',
      html_url: 'https://github.com/facebook/react',
      stargazers_count: 225000
    });
    global.fetch.mockResolvedValue(mockFetchJson({ items: [reactRepo] }));

    renderDiscover([{ id: '1', title: 'React', description: '', url: 'https://github.com/facebook/react/', category: 'Web Dev', tags: [], status: 'In Progress' }]);

    expect(await screen.findByText('facebook/react')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /saved/i })).toBeDisabled();
  });

  it('shows a clear message when GitHub rate limit is hit', async () => {
    global.fetch.mockResolvedValue(mockFetchJson({ message: 'API rate limit exceeded' }, 403));
    renderDiscover();

    expect(await screen.findByRole('alert')).toHaveTextContent(/rate limit reached/i);
  });
});
