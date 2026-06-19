import { useState } from 'react';
import './BibleReader.css';

const BOOKS = [
  { name: 'Genesis', chapters: 50 },
  { name: 'Exodus', chapters: 40 },
  { name: 'Leviticus', chapters: 27 },
  { name: 'Numbers', chapters: 36 },
  { name: 'Deuteronomy', chapters: 34 },
  { name: 'Joshua', chapters: 24 },
  { name: 'Judges', chapters: 21 },
  { name: 'Ruth', chapters: 4 },
  { name: '1 Samuel', chapters: 31 },
  { name: '2 Samuel', chapters: 24 },
  { name: '1 Kings', chapters: 22 },
  { name: '2 Kings', chapters: 25 },
  { name: '1 Chronicles', chapters: 29 },
  { name: '2 Chronicles', chapters: 36 },
  { name: 'Ezra', chapters: 10 },
  { name: 'Nehemiah', chapters: 13 },
  { name: 'Esther', chapters: 10 },
  { name: 'Job', chapters: 42 },
  { name: 'Psalms', chapters: 150 },
  { name: 'Proverbs', chapters: 31 },
  { name: 'Ecclesiastes', chapters: 12 },
  { name: 'Song of Solomon', chapters: 8 },
  { name: 'Isaiah', chapters: 66 },
  { name: 'Jeremiah', chapters: 52 },
  { name: 'Lamentations', chapters: 5 },
  { name: 'Ezekiel', chapters: 48 },
  { name: 'Daniel', chapters: 12 },
  { name: 'Hosea', chapters: 14 },
  { name: 'Joel', chapters: 3 },
  { name: 'Amos', chapters: 9 },
  { name: 'Obadiah', chapters: 1 },
  { name: 'Jonah', chapters: 4 },
  { name: 'Micah', chapters: 7 },
  { name: 'Nahum', chapters: 3 },
  { name: 'Habakkuk', chapters: 3 },
  { name: 'Zephaniah', chapters: 3 },
  { name: 'Haggai', chapters: 2 },
  { name: 'Zechariah', chapters: 14 },
  { name: 'Malachi', chapters: 4 },
  { name: 'Matthew', chapters: 28 },
  { name: 'Mark', chapters: 16 },
  { name: 'Luke', chapters: 24 },
  { name: 'John', chapters: 21 },
  { name: 'Acts', chapters: 28 },
  { name: 'Romans', chapters: 16 },
  { name: '1 Corinthians', chapters: 16 },
  { name: '2 Corinthians', chapters: 13 },
  { name: 'Galatians', chapters: 6 },
  { name: 'Ephesians', chapters: 6 },
  { name: 'Philippians', chapters: 4 },
  { name: 'Colossians', chapters: 4 },
  { name: '1 Thessalonians', chapters: 5 },
  { name: '2 Thessalonians', chapters: 3 },
  { name: '1 Timothy', chapters: 6 },
  { name: '2 Timothy', chapters: 4 },
  { name: 'Titus', chapters: 3 },
  { name: 'Philemon', chapters: 1 },
  { name: 'Hebrews', chapters: 13 },
  { name: 'James', chapters: 5 },
  { name: '1 Peter', chapters: 5 },
  { name: '2 Peter', chapters: 3 },
  { name: '1 John', chapters: 5 },
  { name: '2 John', chapters: 1 },
  { name: '3 John', chapters: 1 },
  { name: 'Jude', chapters: 1 },
  { name: 'Revelation', chapters: 22 },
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
