import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { Button } from 'react-bootstrap';
import { getEvents } from '../../api/eventData';
import EventCard from '../../components/event/EventCard';
import Loading from '../../components/Loading';

function Home() {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true); // Added for loading state
  const [error, setError] = useState(null); // Added for error handling
  const router = useRouter();

  const fetchEvents = () => {
    setIsLoading(true);
    setError(null);
    getEvents()
      .then((data) => {
        setEvents(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch events:', err);
        setError('Failed to load events. Please try again later.');
        setIsLoading(false);
      });
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  if (isLoading) {
    return <Loading />; // Or a spinner component
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <article className="events">
      <h1>Events</h1>
      <Button
        onClick={() => {
          router.push('/events/new');
        }}
        className="mb-3"
      >
        Register New Event
      </Button>
      {events.length === 0 && !isLoading && <p>No events found.</p>}
      {events.map((event) => (
        <section key={`event--${event.id}`} className="event">
          {/* Pass fetchEvents as onUpdate prop */}
          <EventCard event={event} onUpdate={fetchEvents} /> {/* Pass the full event object */}
        </section>
      ))}
    </article>
  );
}

export default Home;
