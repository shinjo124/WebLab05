/** @vitest-environment jsdom */
import { render, screen } from '@testing-library/react';
import { test, expect } from 'vitest';
import App from './App';
test('shows the lab title', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /lab 5/i })).toBeTruthy();
});
