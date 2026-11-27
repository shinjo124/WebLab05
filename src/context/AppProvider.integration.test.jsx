/** @vitest-environment jsdom */
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { AppProvider, useAppDispatch, useAppState } from './AppProvider.jsx';

afterEach(() => { cleanup(); delete document.documentElement.dataset.theme; });

it('provides state and dispatch and synchronizes theme changes to the document', () => {
  function Consumer() {
    const { theme } = useAppState();
    const dispatch = useAppDispatch();
    return <button onClick={() => dispatch({ type: 'SET_THEME', payload: 'light' })}>{theme}</button>;
  }
  render(<AppProvider><Consumer /></AppProvider>);
  expect(document.documentElement.dataset.theme).toBe('dark');
  fireEvent.click(screen.getByRole('button', { name: 'dark' }));
  expect(screen.getByRole('button', { name: 'light' })).toBeTruthy();
  expect(document.documentElement.dataset.theme).toBe('light');
});
