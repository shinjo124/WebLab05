import { memo } from 'react';
import { useAppDispatch } from '../context/AppProvider.jsx';

function ThemeToggle({ theme }) {
  const dispatch = useAppDispatch();
  const nextTheme = theme === 'dark' ? 'light' : 'dark';
  return <button className="theme-toggle" type="button" onClick={() => dispatch({ type: 'SET_THEME', payload: nextTheme })}>Switch to {nextTheme} theme</button>;
}
export default memo(ThemeToggle);
