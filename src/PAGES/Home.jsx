import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <h1>Pocket Bible</h1>

      <p>
        Read the Bible chapter by chapter,
        save favorite verses, and keep track
        of your reading.
      </p>

      <Link to="/reader">
        <button>Start Reading</button>
      </Link>
    </div>
  );
}

export default Home;