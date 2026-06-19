import './VerseCard.css';

function VerseCard({ reference, text }) {
  return (
    <div className="verse-card">
      <h2>{reference}</h2>

      <p>{text}</p>
    </div>
  );
}

export default VerseCard;