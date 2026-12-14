import React from 'react';
import { render, screen } from '@testing-library/react';
import { AuthProvider } from '../context/AuthContext';
import ProtectedRoute from '../components/ProtectedRoute';

jest.mock('../context/ApiContext', () => ({ useApi: () => ({ request: jest.fn() }) }));

beforeEach(() => localStorage.clear());

describe('ProtectedRoute', () => {
  it('shows a login gate instead of the page for a logged-out user', () => {
    render(
      <AuthProvider>
        <ProtectedRoute>
          <p>Secret study page</p>
        </ProtectedRoute>
      </AuthProvider>
    );
    expect(screen.queryByText('Secret study page')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /log in to open your study space/i })).toBeInTheDocument();
  });

  it('renders the page when a user is stored', () => {
    localStorage.setItem('linkvalue_user', JSON.stringify({ name: 'Ada', email: 'ada@example.com' }));
    render(
      <AuthProvider>
        <ProtectedRoute>
          <p>Secret study page</p>
        </ProtectedRoute>
      </AuthProvider>
    );
    expect(screen.getByText('Secret study page')).toBeInTheDocument();
  });
});
