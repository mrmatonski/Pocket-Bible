import './Login.css';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

function Login({ currentUser, onLogin }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const result = onLogin(formData);

    setMessage(result.message);
    setMessageType(result.ok ? 'success' : 'error');

    if (result.ok) {
      setTimeout(() => navigate('/reader'), 400);
    }
  }

  if (currentUser) {
    return (
      <div className="login auth-page">
        <h1>Welcome back</h1>

        <p className="auth-copy">
          You are signed in as {currentUser.username}.
        </p>

        <Link
          className="auth-link"
          to="/reader"
        >
          Continue Reading
        </Link>
      </div>
    );
  }

  return (
    <div className="login auth-page">
      <h1>Login</h1>

      <p className="auth-copy">
        Sign in to return to your reading space.
      </p>

      <form onSubmit={handleSubmit}>
        <label>
          Email
          <input
            name="email"
            type="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Password
          <input
            name="password"
            type="password"
            placeholder="Your password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </label>

        {message && (
          <p className={`auth-message auth-message--${messageType}`}>
            {message}
          </p>
        )}

        <button type="submit">
          Login
        </button>

        <p className="auth-switch">
          Need an account? <Link to="/register">Create one</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
