import './Register.css';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

function Register({ currentUser, onRegister }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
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

    if (formData.username.trim().length < 2) {
      setMessage('Please enter a username with at least 2 characters.');
      setMessageType('error');
      return;
    }

    if (formData.password.length < 6) {
      setMessage('Password must be at least 6 characters.');
      setMessageType('error');
      return;
    }

    const result = onRegister(formData);

    setMessage(result.message);
    setMessageType(result.ok ? 'success' : 'error');

    if (result.ok) {
      setTimeout(() => navigate('/reader'), 500);
    }
  }

  if (currentUser) {
    return (
      <div className="register auth-page">
        <h1>You are signed in</h1>

        <p className="auth-copy">
          You are already signed in as {currentUser.username}.
        </p>

        <Link
          className="auth-link"
          to="/reader"
        >
          Go to Reader
        </Link>
      </div>
    );
  }

  return (
    <div className="register auth-page">
      <h1>Create Account</h1>

      <p className="auth-copy">
        Build your Pocket Bible profile and keep your reading space personal.
      </p>

      <form onSubmit={handleSubmit}>
        <label>
          Username
          <input
            name="username"
            type="text"
            placeholder="Michael"
            value={formData.username}
            onChange={handleChange}
            required
          />
        </label>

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
            placeholder="At least 6 characters"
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
          Create Account
        </button>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}

export default Register;
