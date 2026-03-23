import { useTheme } from '../../contexts/ThemeContext.jsx';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label="Toggle dark mode">
      <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
      <span className="theme-toggle__thumb" />
    </button>
  );
};

export default ThemeToggle;

