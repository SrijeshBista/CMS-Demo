import React from 'react';
import { render, screen } from '@testing-library/react';
import App from '../../src/App';

describe('App Component', () => {
  test('renders the home page', () => {
    render(<App />);
    const linkElement = screen.getByText(/home/i);
    expect(linkElement).toBeInTheDocument();
  });
});