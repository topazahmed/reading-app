import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders app title', () => {
  render(<App />);
  const titleElements = screen.getAllByText(/Mr. Pintu Pant/i);
  expect(titleElements.length).toBeGreaterThan(0);
});
