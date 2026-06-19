import './Favorites.css';

import FavoriteCard from '../COMPONENTS/FavoriteCard';

function Favorites() {
  return (
    <div className="favorites">
      <h1>Favorite Verses</h1>

      <FavoriteCard />
      <FavoriteCard />
      <FavoriteCard />
    </div>
  );
}

export default Favorites;