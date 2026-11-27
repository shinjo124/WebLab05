/** @vitest-environment jsdom */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import App from './App.jsx';
import { useAppDispatch } from './context/AppProvider.jsx';

vi.mock('./context/AppProvider.jsx', async (importOriginal) => {
  const original = await importOriginal();
  return { ...original, useAppDispatch: vi.fn(original.useAppDispatch) };
});
afterEach(() => { cleanup(); vi.mocked(useAppDispatch).mockClear(); });

it('shows the dashboard and changes the theme', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /lab 5/i })).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: /switch to light theme/i }));
  expect(document.documentElement.dataset.theme).toBe('light');
});

it('does not render the theme toggle when the page changes', () => {
  render(<App />);
  vi.mocked(useAppDispatch).mockClear();
  fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
  expect(screen.getByText('Page 2 of 2')).toBeTruthy();
  // The grid reads dispatch on its render; the toggle would read it again if it rendered.
  expect(useAppDispatch).toHaveBeenCalledTimes(1);
});
