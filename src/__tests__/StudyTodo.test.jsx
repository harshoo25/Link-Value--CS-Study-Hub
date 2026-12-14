import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import StudyTodo from '../components/StudyTodo';

beforeEach(() => localStorage.clear());

describe('StudyTodo', () => {
  it('adds a task, shows the remaining count and saves it', () => {
    render(<StudyTodo />);
    fireEvent.change(screen.getByLabelText('New task'), { target: { value: 'Learn Flexbox' } });
    fireEvent.click(screen.getByRole('button', { name: 'Add' }));

    expect(screen.getByText('Learn Flexbox')).toBeInTheDocument();
    expect(screen.getByText('1 left to do')).toBeInTheDocument();
    const saved = JSON.parse(localStorage.getItem('linkvalue_tasks'));
    expect(saved[0]).toMatchObject({ text: 'Learn Flexbox', done: false });
  });

  it('rejects an empty task with an alert', () => {
    render(<StudyTodo />);
    fireEvent.click(screen.getByRole('button', { name: 'Add' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Type a task first.');
  });

  it('marks a task done, then clears completed tasks', () => {
    render(<StudyTodo />);
    fireEvent.change(screen.getByLabelText('New task'), { target: { value: 'Read MDN' } });
    fireEvent.click(screen.getByRole('button', { name: 'Add' }));

    fireEvent.click(screen.getByRole('checkbox'));
    expect(screen.getByText('0 left to do')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Clear completed' }));
    expect(screen.queryByText('Read MDN')).not.toBeInTheDocument();
  });

  it('deletes a task from its row', () => {
    render(<StudyTodo />);
    fireEvent.change(screen.getByLabelText('New task'), { target: { value: 'Temp' } });
    fireEvent.click(screen.getByRole('button', { name: 'Add' }));
    const row = screen.getByText('Temp').closest('li');
    fireEvent.click(within(row).getByRole('button', { name: /delete task: temp/i }));
    expect(screen.getByText(/no tasks yet/i)).toBeInTheDocument();
  });
});
