import { useState } from 'react';
import './BibleReader.css';

const BOOKS = [
  { name: 'Genesis', chapters: 50 },
  { name: 'Exodus', chapters: 40 },
  { name: 'Leviticus', chapters: 27 },
  { name: 'Numbers', chapters: 36 },
  { name: 'Deuteronomy', chapters: 34 },
  { name: 'Matthew', chapters: 28 },
  { name: 'Mark', chapters: 16 },
  { name: 'Luke', chapters: 24 },
  { name: 'John', chapters: 21 },
];

function BibleReader() {
  const [book, setBook] = useState('Genesis');
  const [chapter, setChapter] = useState(1);
  const [passage, setPassage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const selectedBook = BOOKS.find((currentBook) => currentBook.name === book);
  const chapterCount = selectedBook?.chapters ?? 1;

  function handleBookChange(event) {
    setBook(event.target.value);
    setChapter(1);
    setPassage(null);
    setErrorMessage('');
  }

  async function handleLoadChapter() {
    setIsLoading(true);
    setErrorMessage('');
    setPassage(null);

    try {
      const reference = `${book} ${chapter}`;
      const response = await fetch(
        `https://bible-api.com/${encodeURIComponent(reference)}?translation=kjv`
      );
      const data = await response.json();

      if (!response.ok || data.error) {
        throw new Error(data.error || 'Unable to load that chapter.');
      }

      setPassage(data);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="bible-reader">
      <div className="reader-controls">
        <label>
          Book
          <select
            value={book}
            onChange={handleBookChange}
          >
            {BOOKS.map((currentBook) => (
              <option
                key={currentBook.name}
                value={currentBook.name}
              >
                {currentBook.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Chapter
          <select
            value={chapter}
            onChange={(event) => setChapter(Number(event.target.value))}
          >
            {Array.from({ length: chapterCount }, (_, index) => {
              const chapterNumber = index + 1;

              return (
                <option
                  key={chapterNumber}
                  value={chapterNumber}
                >
                  {chapterNumber}
                </option>
              );
            })}
          </select>
        </label>

        <button
          type="button"
          onClick={handleLoadChapter}
          disabled={isLoading}
        >
          {isLoading ? 'Loading...' : 'Load Chapter'}
        </button>
      </div>

      {errorMessage && (
        <p className="reader-message reader-message--error">
          {errorMessage}
        </p>
      )}

      {!passage && !errorMessage && (
        <p className="reader-message">
          Choose a book and chapter, then load it.
        </p>
      )}

      {passage && (
        <article className="chapter">
          <h2>{passage.reference}</h2>

          <div className="chapter-verses">
            {passage.verses.map((verse) => (
              <p key={verse.verse}>
                <sup>{verse.verse}</sup>
                {verse.text.trim()}
              </p>
            ))}
          </div>
        </article>
      )}
    </section>
  );
}

export default BibleReader;
