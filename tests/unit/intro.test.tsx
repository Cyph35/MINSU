import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { Intro } from '@/components/Intro';

let path = '/';
vi.mock('next/navigation', () => ({ usePathname: () => path }));
afterEach(cleanup);

test('home shows the splash; a click starts the fade-out', () => {
  path = '/';
  render(<Intro />);
  const d = screen.getByRole('dialog');
  fireEvent.click(d);
  // jsdom has no CSS animations, so the unmount on animationend is checked in the browser
  expect(d.className).toContain('intro-leave');
});

test('splash does not show on other pages', () => {
  path = '/class';
  render(<Intro />);
  expect(screen.queryByRole('dialog')).toBeNull();
});
