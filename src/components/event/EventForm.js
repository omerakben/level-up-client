import { useRouter } from 'next/router';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import { createEvent, updateEvent } from '../../api/eventData'; // Added updateEvent
import { getGames } from '../../api/gameData';

const initialState = {
  description: '',
  date: '',
  time: '',
  game: '',
};

// Added eventObj prop
function EventForm({ user, eventObj }) {
  const [games, setGames] = useState([]);
  const [currentEvent, setCurrentEvent] = useState(initialState);
  const router = useRouter();

  useEffect(() => {
    getGames().then(setGames).catch(console.error);

    if (eventObj && eventObj.id) {
      setCurrentEvent({
        description: eventObj.description || '',
        date: eventObj.date || '',
        time: eventObj.time || '',
        game: eventObj.game?.id || '', // Ensure game ID is correctly accessed
      });
    }
  }, [eventObj]); // Depend on eventObj

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCurrentEvent((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const eventPayload = {
      description: currentEvent.description,
      date: currentEvent.date,
      time: currentEvent.time,
      game: Number(currentEvent.game),
      organizer: user.id,
    };

    if (eventObj && eventObj.id) {
      // Update existing event
      updateEvent(eventObj.id, eventPayload).then(() => router.push('/events'));
    } else {
      // Create new event
      createEvent(eventPayload).then(() => router.push('/events'));
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3">
        <Form.Label>Game:</Form.Label>
        <Form.Select name="game" required value={currentEvent.game} onChange={handleChange}>
          <option value="">Select a Game</option>
          {games.map((game) => (
            <option key={game.id} value={game.id}>
              {game.title}
            </option>
          ))}
        </Form.Select>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Description:</Form.Label>
        <Form.Control name="description" required value={currentEvent.description} onChange={handleChange} type="text" />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Date:</Form.Label>
        <Form.Control name="date" required value={currentEvent.date} onChange={handleChange} type="date" />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Time:</Form.Label>
        <Form.Control name="time" required value={currentEvent.time} onChange={handleChange} type="time" />
      </Form.Group>

      {/* Organizer field is removed as it's automatically set */}

      <Button variant="primary" type="submit">
        {eventObj && eventObj.id ? 'Update Event' : 'Create Event'} {/* Dynamic button text */}
      </Button>
    </Form>
  );
}

EventForm.propTypes = {
  user: PropTypes.shape({
    uid: PropTypes.string.isRequired,
    id: PropTypes.number.isRequired,
  }).isRequired,
  eventObj: PropTypes.shape({
    // Added propType for eventObj
    id: PropTypes.number,
    description: PropTypes.string,
    date: PropTypes.string,
    time: PropTypes.string,
    game: PropTypes.shape({
      id: PropTypes.number,
      title: PropTypes.string,
    }),
    organizer: PropTypes.shape({
      id: PropTypes.number,
      bio: PropTypes.string,
    }),
  }),
};

EventForm.defaultProps = {
  // Added defaultProps for eventObj
  eventObj: null,
};

export default EventForm;
