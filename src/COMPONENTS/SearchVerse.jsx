import { useState } from 'react';
import './SearchVerse.css';

function SearchVerse({ onSearch }) {
  const [reference, setReference] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    if (!reference.trim()) return;

    onSearch(reference);
  }

  return (
    <form
      className="search-container"
      onSubmit={handleSubmit}
    >
      <input
        type="text"
        placeholder="John 3:16"
        value={reference}
        onChange={(e) =>
          setReference(e.target.value)
        }
      />

      <button type="submit">
        Search
      </button>
    </form>
  );
}

export default SearchVerse;