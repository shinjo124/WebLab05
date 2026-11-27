/** @vitest-environment jsdom */
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import App from './App.jsx';

let observers;
beforeEach(() => {
  observers = [];
  vi.stubGlobal('IntersectionObserver', class {
    constructor(callback) { this.callback = callback; this.disconnect = vi.fn(); observers.push(this); }
    observe(element) { this.element = element; }
  });
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

it('opens a video feed and filters clips by player', () => {
  render(<App />);
  expect(screen.getAllByLabelText(/video for/i)).toHaveLength(12);
  fireEvent.click(screen.getByRole('button', { name: 'TanVuu' }));
  expect(screen.getAllByLabelText(/video for/i)).toHaveLength(6);
  expect(screen.queryByRole('heading', { name: 'Himass clip 1' })).toBeNull();
});

it('plays only visible clips and releases observers on unmount', () => {
  const { unmount } = render(<App />);
  const observer = observers[0];
  observer.callback([{ isIntersecting: true }]);
  expect(observer.element.play).toHaveBeenCalledTimes(1);
  observer.callback([{ isIntersecting: false }]);
  expect(observer.element.pause).toHaveBeenCalled();
  unmount();
  expect(observer.disconnect).toHaveBeenCalledTimes(1);
});

it('lets viewers mute and save a clip without changing other clips', () => {
  render(<App />);
  const clips = screen.getAllByRole('article');
  fireEvent.click(within(clips[0]).getByRole('button', { name: 'Unmute video' }));
  expect(within(clips[0]).getByLabelText(/video for/i).muted).toBe(false);
  fireEvent.click(within(clips[0]).getByRole('button', { name: 'Save clip' }));
  expect(within(clips[0]).getByRole('button', { name: 'Unsave clip' }).getAttribute('aria-pressed')).toBe('true');
  expect(within(clips[1]).getByRole('button', { name: 'Save clip' }).getAttribute('aria-pressed')).toBe('false');
});

it('keeps the evidence library and theme control available', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Evidence library' }));
  expect(screen.getByRole('navigation', { name: 'Evidence pages' })).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: /switch to light theme/i }));
  expect(document.documentElement.dataset.theme).toBe('light');
});
