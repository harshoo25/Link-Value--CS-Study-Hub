import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import ResourceCard from '../components/ResourceCard';

const resource = {
  id: 'res-9',
  title: 'MDN Web Docs',
  description: 'Reference for HTML and CSS',
  category: 'Web Dev',
  semester: 'Weeks 1–6',
  url: 'developer.mozilla.org',
  status: 'To Read',
  tags: ['HTML']
};

function renderCard(handlers = {}) {
  const props = {
    onStatusToggle: jest.fn(),
    onTagClick: jest.fn(),
    onDelete: jest.fn(),
    ...handlers
  };
  render(
    <MemoryRouter>
      <ResourceCard resource={resource} {...props} />
    </MemoryRouter>
  );
  return props;
}

describe('ResourceCard', () => {
  it('shows the title, status and the hostname without www', () => {
    renderCard();
    expect(screen.getByRole('heading', { name: 'MDN Web Docs' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /to read/i })).toBeInTheDocument();
    expect(screen.getByText('developer.mozilla.org')).toBeInTheDocument();
  });

  it('calls onStatusToggle with the resource id when the status pill is clicked', () => {
    const props = renderCard();
    fireEvent.click(screen.getByRole('button', { name: /to read/i }));
    expect(props.onStatusToggle).toHaveBeenCalledWith('res-9');
  });

  it('calls onTagClick with the tag text', () => {
    const props = renderCard();
    fireEvent.click(screen.getByRole('button', { name: '#HTML' }));
    expect(props.onTagClick).toHaveBeenCalledWith('HTML');
  });

  it('links to the resource detail route', () => {
    renderCard();
    expect(screen.getByRole('link', { name: 'Notes' })).toHaveAttribute('href', '/dashboard/resource/res-9');
  });
});
