import { getSingleEvent } from '@/api/eventData';
import EventForm from '@/components/event/EventForm';
import Loading from '@/components/Loading';
import { useAuth } from '@/utils/context/authContext';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

function EditEventPage() {
  const router = useRouter();
  const { id } = router.query;
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      getSingleEvent(id)
        .then((data) => {
          setEvent(data);
          setLoading(false);
        })
        .catch((err) => {
          console.error('Failed to fetch event:', err);
          setError('Failed to load event details.');
          setLoading(false);
        });
    }
  }, [id]);

  useEffect(() => {
    if (event && user && event.organizer && user.id !== event.organizer.id) {
      setError('You are not authorized to edit this event.');
    }
  }, [event, user, router]);

  if (loading) return <Loading />;
  if (error) return <p className="text-danger text-center mt-5">{error}</p>;
  if (!event || (event && user && event.organizer && user.id !== event.organizer.id)) {
    console.warn('Unauthorized access or event not found');
    return null;
  }

  return (
    <div>
      <h1 className="text-center my-4">Edit Event</h1>
      <EventForm eventObj={event} />
    </div>
  );
}

export default EditEventPage;
