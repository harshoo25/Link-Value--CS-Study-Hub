import React from 'react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { render, screen, waitFor } from '@testing-library/react';
import App from '../App';
import { AuthProvider } from '../context/AuthContext';
import { store } from '../store/store';

jest.mock('../context/ApiContext', () => ({ useApi: () => ({ request: jest.fn() }) }));

const renderAt = (path) =>
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[path]}>
        <AuthProvider>
          <App />
        </AuthProvider>
      </MemoryRouter>
    </Provider>
  );

beforeEach(() => localStorage.clear());

describe('route table', () => {
  it('shows the dashboard for the index route and the category named in the URL', async () => {
    renderAt('/dashboard/category/ai-ml');
    expect(await screen.findByRole('heading', { level: 1, name: 'AI/ML' })).toBeInTheDocument();
  });

  it('shows a 404 page for an unknown category slug', async () => {
    renderAt('/dashboard/category/learning-roadmap');
    expect(await screen.findByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  });

  it('opens a resource detail page from the dynamic :resourceId param', async () => {
    renderAt('/dashboard/resource/res-1');
    expect(await screen.findByRole('heading', { name: 'MDN Web Docs' })).toBeInTheDocument();
    expect(screen.getByLabelText('My notes')).toBeInTheDocument();
  });

  it('shows a not-found page for a resource id that does not exist', async () => {
    renderAt('/dashboard/resource/nope');
    expect(await screen.findByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  });

  it('redirects unknown top-level URLs to the 404 page', async () => {
    renderAt('/random/path');
    await waitFor(() =>
      expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
    );
  });

  it('guards /my-study behind login', async () => {
    renderAt('/my-study');
    expect(await screen.findByRole('heading', { name: /log in to open your study space/i })).toBeInTheDocument();
  });
});
