import './App.css';

import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './COMPONENTS/Navbar';

import Home from './PAGES/Home';
import Login from './PAGES/Login';
import Register from './PAGES/Register';
import Favorites from './PAGES/Favorites';
import Reader from './PAGES/Reader';

const USERS_STORAGE_KEY = 'pocketBibleUsers';
const SESSION_STORAGE_KEY = 'pocketBibleSession';

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

function getPublicUser(user) {
  return {
    id: user.id,
    username: user.username,
    email: user.email,
  };
}

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(SESSION_STORAGE_KEY));
    } catch {
      return null;
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'));
  }

  function handleRegister({ username, email, password }) {
    const users = readUsers();
    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = users.find((user) => user.email === normalizedEmail);

    if (existingUser) {
      return {
        ok: false,
        message: 'An account with that email already exists. Try logging in.',
      };
    }

    const newUser = {
      id: crypto.randomUUID(),
      username: username.trim(),
      email: normalizedEmail,
      password,
      createdAt: new Date().toISOString(),
    };
    const publicUser = getPublicUser(newUser);

    saveUsers([...users, newUser]);
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(publicUser));
    setCurrentUser(publicUser);

    return {
      ok: true,
      message: 'Account created. Welcome in.',
    };
  }

  function handleLogin({ email, password }) {
    const normalizedEmail = email.trim().toLowerCase();
    const user = readUsers().find((savedUser) => {
      return savedUser.email === normalizedEmail && savedUser.password === password;
    });

    if (!user) {
      return {
        ok: false,
        message: 'Email or password is incorrect.',
      };
    }

    const publicUser = getPublicUser(user);

    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(publicUser));
    setCurrentUser(publicUser);

    return {
      ok: true,
      message: 'Logged in.',
    };
  }

  function handleLogout() {
    localStorage.removeItem(SESSION_STORAGE_KEY);
    setCurrentUser(null);
  }

  return (
    <BrowserRouter>
      <Navbar
        currentUser={currentUser}
        theme={theme}
        onLogout={handleLogout}
        onToggleTheme={toggleTheme}
      />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/reader" element={<Reader />} />

        <Route path="/favorites" element={<Favorites />} />

        <Route
          path="/login"
          element={(
            <Login
              currentUser={currentUser}
              onLogin={handleLogin}
            />
          )}
        />

        <Route
          path="/register"
          element={(
            <Register
              currentUser={currentUser}
              onRegister={handleRegister}
            />
          )}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
