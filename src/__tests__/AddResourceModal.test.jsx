import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import AddResourceModal from '../components/AddResourceModal';

describe('AddResourceModal', () => {
  it('shows nothing when closed', () => {
    const { container } = render(
      <AddResourceModal isOpen={false} onClose={jest.fn()} onAddResource={jest.fn()} />
    );
    expect(container).toBeEmptyDOMElement();
  });

  it('blocks submit when title or URL is missing', () => {
    const onAddResource = jest.fn();
    render(<AddResourceModal isOpen onClose={jest.fn()} onAddResource={onAddResource} />);

    fireEvent.click(screen.getByRole('button', { name: /save resource/i }));

    expect(screen.getByText(/provide both a title and a url/i)).toBeInTheDocument();
    expect(onAddResource).not.toHaveBeenCalled();
  });

    it('submits a resource with split tags and chosen status', () => {
      const onAddResource = jest.fn();
      const onClose = jest.fn();
      render(<AddResourceModal isOpen onClose={onClose} onAddResource={onAddResource} />);

      const fill = (role, label, value) =>
        fireEvent.change(screen.getByRole(role, { name: label }), { target: { value } });

      fill('textbox', /resource title/i, 'Hooks guide');
      fill('textbox', /resource url/i, 'https://react.dev');
      fill('textbox', /tags/i, 'React, Hooks');
      fill('combobox', /initial status/i, 'Mastered');

      fireEvent.click(screen.getByRole('button', { name: /save resource/i }));

    expect(onAddResource).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'Hooks guide',
        url: 'https://react.dev',
        tags: ['React', 'Hooks'],
        status: 'Mastered'
      })
    );
    expect(onClose).toHaveBeenCalled();
  });
});
