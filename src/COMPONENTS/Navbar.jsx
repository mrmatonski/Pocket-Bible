import './Navbar.css';
import { Link } from 'react-router-dom';

function Navbar({ currentUser, theme, onLogout, onToggleTheme }) {
  const isDark = theme === 'dark';

  return (
    <nav className="navbar">
      <Link
        to="/"
        className="brand-mark"
      >
        <span className="brand-icon" aria-hidden="true">✚</span>
        <span>Pocket Bible</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/reader">Reader</Link>

        <Link to="/favorites">Favorites</Link>

        {currentUser ? (
          <button
            className="nav-logout"
            type="button"
            onClick={onLogout}
          >
            Logout
          </button>
        ) : (
          <>
            <Link to="/login">Login</Link>

            <Link to="/register">Register</Link>
          </>
        )}
      </div>

      {currentUser && (
        <span className="user-pill">
          {currentUser.username}
        </span>
      )}

      <button
        className="theme-toggle"
        type="button"
        onClick={onToggleTheme}
        aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      >
        <span className="toggle-track">
          <span className="toggle-thumb">
            {isDark ? '☾' : '☼'}
          </span>
        </span>
      </button>
    </nav>
  );
}

export default Navbar;
