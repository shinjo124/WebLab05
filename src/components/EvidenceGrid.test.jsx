/** @vitest-environment jsdom */
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import EvidenceGrid from './EvidenceGrid.jsx';
import { AppProvider } from '../context/AppProvider.jsx';
import { evidenceSeed } from '../data/evidenceSeed.js';
afterEach(cleanup);

it('filters evidence by tag and returns to the first page', () => {
  render(<AppProvider><EvidenceGrid /></AppProvider>);
  fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
  fireEvent.change(screen.getByLabelText('Filter by tag'), { target: { value: 'Himass' } });
  expect(screen.getByText('Page 1 of 1')).toBeTruthy();
  const list = screen.getByRole('list', { name: 'Evidence' });
  expect(within(list).getAllByRole('listitem')).toHaveLength(6);
  expect(within(list).queryByText('TanVuu clip 1')).toBeNull();
});

it('paginates 12 seed items into two pages', () => {
  expect(evidenceSeed).toHaveLength(12);
  render(<AppProvider><EvidenceGrid /></AppProvider>);
  expect(screen.getByText('Page 1 of 2')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
  expect(screen.getByText('Page 2 of 2')).toBeTruthy();
  expect(screen.getByText('TanVuu clip 1')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Next page' }).disabled).toBe(true);
});

it('shows an empty state when no evidence matches', () => {
  render(<AppProvider><EvidenceGrid items={[]} /></AppProvider>);
  expect(screen.getByText('No evidence found.')).toBeTruthy();
  expect(screen.getByText('Page 1 of 1')).toBeTruthy();
});
