import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import AddResourceModal from '../components/AddResourceModal';

describe('AddResourceModal', () => {
  it('shows nothing when closed', () => {
    const { container } = render(<AddResourceModal isOpen={false} onClose={jest.fn()} onAddResource={jest.fn()} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('blocks submit when title or URL is missing', () => {
    const onAdd = jest.fn();
    render(<AddResourceModal isOpen onClose={jest.fn()} onAddResource={onAdd} />);
    fireEvent.click(screen.getByRole('button', { name: /save resource/i }));
    expect(screen.getByText(/provide both a title and a url/i)).toBeInTheDocument();
    expect(onAdd).not.toHaveBeenCalled();
  });

  it('submits a resource with split tags and the chosen status', () => {
    const onAdd = jest.fn();
    const onClose = jest.fn();
    render(<AddResourceModal isOpen onClose={onClose} onAddResource={onAdd} />);

    fireEvent.change(screen.getByRole('textbox', { name: /resource title/i }), { target: { value: 'Hooks guide' } });
    fireEvent.change(screen.getByRole('textbox', { name: /resource url/i }), { target: { value: 'https://react.dev' } });
    fireEvent.change(screen.getByRole('textbox', { name: /tags/i }), { target: { value: 'React, Hooks' } });
    fireEvent.change(screen.getByRole('combobox', { name: /initial status/i }), { target: { value: 'Mastered' } });
    fireEvent.click(screen.getByRole('button', { name: /save resource/i }));

    expect(onAdd).toHaveBeenCalledTimes(1);
    const saved = onAdd.mock.calls[0][0];
    expect(saved).toMatchObject({
      title: 'Hooks guide',
      url: 'https://react.dev',
      tags: ['React', 'Hooks'],
      status: 'Mastered',
      category: 'Core CS',
      description: 'Custom computer science study resource.'
    });
    expect(onClose).toHaveBeenCalled();
  });
});
