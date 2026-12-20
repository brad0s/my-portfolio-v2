import React from 'react';
import { render, screen, cleanup, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Nav from './Nav';
import { ThemeContextProvider } from '../../context/ThemeContext';

const renderNavigation = () => render(
  <ThemeContextProvider>
    <Nav />
  </ThemeContextProvider>
);

beforeEach(() => {
  sessionStorage.clear();
  delete document.documentElement.dataset.theme;
  jest.useFakeTimers();
});

afterEach(() => {
  cleanup();
  jest.clearAllTimers();
  jest.useRealTimers();
});

test('the theme control stays synchronized with the selected theme', () => {
  renderNavigation();
  const toggle = screen.getByRole('checkbox');

  expect(toggle).not.toBeChecked();
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark');

  act(() => userEvent.click(toggle));
  expect(toggle).toBeChecked();
  expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  expect(sessionStorage.getItem('bradenTheme')).toBe('light');

  act(() => userEvent.click(toggle));
  expect(toggle).not.toBeChecked();
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  expect(sessionStorage.getItem('bradenTheme')).toBe('dark');
});

test('a saved light theme is restored when the navigation mounts', () => {
  sessionStorage.setItem('bradenTheme', 'light');
  renderNavigation();

  expect(screen.getByRole('checkbox')).toBeChecked();
  expect(document.documentElement).toHaveAttribute('data-theme', 'light');
});
