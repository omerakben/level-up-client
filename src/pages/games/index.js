import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { Button } from 'react-bootstrap';
import { getGames } from '../../api/gameData';
import GameCard from '../../components/game/GameCard';
import Loading from '../../components/Loading'; // Import Loading component

function GamesPage() {
  // Renamed component to GamesPage for clarity
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true); // Added loading state
  const [error, setError] = useState(null); // Added error state
  const router = useRouter();

  const fetchGames = () => {
    setLoading(true);
    setError(null);
    getGames()
      .then((data) => {
        setGames(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch games:', err);
        setError('Failed to load games. Please try again later.');
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchGames();
  }, []);

  if (loading) return <Loading />;
  if (error) return <p>{error}</p>;

  return (
    <article className="games">
      <h1>Games</h1>
      <Button
        onClick={() => {
          router.push('/games/new');
        }}
        className="mb-3" // Added margin bottom for spacing
      >
        Register New Game
      </Button>
      {games.map((game) => (
        <section key={`game--${game.id}`} className="game" style={{ marginBottom: '20px' }}>
          {' '}
          {/* Added margin for spacing between cards */}
          <GameCard game={game} onUpdate={fetchGames} /> {/* Pass full game object and fetchGames as onUpdate */}
        </section>
      ))}
    </article>
  );
}

export default GamesPage; // Renamed export
