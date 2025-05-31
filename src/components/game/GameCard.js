/* eslint-disable react/function-component-definition */
import { useRouter } from 'next/router';
import PropTypes from 'prop-types';
import { Button, Card } from 'react-bootstrap';

const GameCard = ({
  game, // Changed to accept a full game object
}) => {
  const router = useRouter();
  // const { user } = useAuth(); // Will be needed for conditional rendering of Edit/Delete

  // Placeholder for delete handler
  const handleDelete = () => {
    // if (window.confirm(`Delete ${game.title}?`)) {
    //   deleteGame(game.id).then(() => onUpdate());
    // }
    console.warn(`Delete action for ${game.title} not implemented yet.`);
  };

  return (
    <Card className="text-center game-card">
      <Card.Header>{game.title}</Card.Header>
      <Card.Body>
        <Card.Title>By: {game.maker}</Card.Title>
        <Card.Text>{game.number_of_players} players needed</Card.Text>
        <Card.Text>Game Type: {game.game_type?.label}</Card.Text> {/* Assuming game_type has a label */}
      </Card.Body>
      <Card.Footer className="text-muted">
        Skill Level: {game.skill_level}
        <div style={{ marginTop: '10px' }}>
          <Button variant="info" onClick={() => router.push(`/games/edit/${game.id}`)} className="mr-2" style={{ marginRight: '8px' }}>
            Edit
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Delete
          </Button>
        </div>
      </Card.Footer>
    </Card>
  );
};

GameCard.propTypes = {
  game: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    maker: PropTypes.string.isRequired,
    number_of_players: PropTypes.number.isRequired,
    skill_level: PropTypes.number.isRequired,
    game_type: PropTypes.shape({
      id: PropTypes.number,
      label: PropTypes.string,
    }),
  }).isRequired,
};

export default GameCard;
