/* eslint-disable react/function-component-definition */
import { useRouter } from 'next/router'; // Added for navigation
import PropTypes from 'prop-types';
import { Button, Card } from 'react-bootstrap';
import { deleteEvent } from '../../api/eventData'; // Import deleteEvent
import { useAuth } from '../../utils/context/authContext'; // Import useAuth

const EventCard = ({ event, onUpdate }) => {
  const router = useRouter();
  const { user } = useAuth(); // Get the current user

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete the event "${event.description}"?`)) {
      deleteEvent(event.id)
        .then(() => {
          if (onUpdate) {
            onUpdate(); // Call onUpdate to refresh the list
          }
        })
        .catch(console.error);
    }
  };

  return (
    <Card className="text-center event-card">
      <Card.Header>{event.game.title}</Card.Header>
      <Card.Body>
        <Card.Title>Organized by: {event.organizer.bio}</Card.Title>
        <Card.Text>{event.description}</Card.Text>
        <Card.Text>Date: {event.date}</Card.Text>
        <Card.Text>Time: {event.time}</Card.Text>
      </Card.Body>
      <Card.Footer className="text-muted">
        <Button variant="info" onClick={() => router.push(`/events/edit/${event.id}`)} className="mr-2" style={{ marginRight: '8px' }}>
          Edit
        </Button>
        {/* Conditionally render Delete button */}
        {user && event.organizer && user.id === event.organizer.id && (
          <Button variant="danger" onClick={handleDelete}>
            Delete
          </Button>
        )}
      </Card.Footer>
    </Card>
  );
};

EventCard.propTypes = {
  event: PropTypes.shape({
    id: PropTypes.number.isRequired,
    description: PropTypes.string.isRequired,
    date: PropTypes.string.isRequired,
    time: PropTypes.string.isRequired,
    game: PropTypes.shape({
      id: PropTypes.number,
      title: PropTypes.string,
    }).isRequired,
    organizer: PropTypes.shape({
      id: PropTypes.number,
      bio: PropTypes.string,
    }).isRequired,
  }).isRequired,
  onUpdate: PropTypes.func, // Added propType for onUpdate
};

EventCard.defaultProps = {
  onUpdate: () => {}, // Default empty function for onUpdate
};

export default EventCard;
