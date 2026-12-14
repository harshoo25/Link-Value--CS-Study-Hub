import React from 'react';
import { render, screen } from '@testing-library/react';
import ResourceProgressGraph from '../components/ResourceProgressGraph';

const SAMPLE_RESOURCES = [
  { id: '1', title: 'DSA', category: 'Core CS', status: 'Mastered' },
  { id: '2', title: 'ML', category: 'AI/ML', status: 'In Progress' },
  { id: '3', title: 'React', category: 'Web Dev', status: 'Mastered' },
  { id: '4', title: 'OS', category: 'Academics', status: 'To Read' }
];

describe('ResourceProgressGraph', () => {
  it('renders mastery percentage, status counts, and category breakdown', () => {
    render(<ResourceProgressGraph resources={SAMPLE_RESOURCES} selectedCategory="All Resources" />);

    expect(screen.getByRole('region', { name: /resource progress graph/i })).toBeInTheDocument();
    expect(screen.getByText('50%')).toBeInTheDocument();
    expect(screen.getByText('2 of 4 resources mastered')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /2 mastered \(50%\), 1 in progress \(25%\), 1 to read \(25%\)/i })).toBeInTheDocument();
    expect(screen.queryByText('Roadmap')).not.toBeInTheDocument();
  });

  it('handles empty resources without NaN', () => {
    render(<ResourceProgressGraph resources={[]} selectedCategory="All Resources" />);

    expect(screen.getByText('0%')).toBeInTheDocument();
    expect(screen.getByText('0 of 0 resources mastered')).toBeInTheDocument();
  });

  it('is hidden for category-specific resource views', () => {
    render(<ResourceProgressGraph resources={SAMPLE_RESOURCES} selectedCategory="Core CS" />);

    expect(screen.queryByRole('region', { name: /resource progress graph/i })).not.toBeInTheDocument();
  });
});
