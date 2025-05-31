import { getSingleEvent } from '@/api/eventData'; // Corrected path
import EventForm from '@/components/event/EventForm'; // Corrected path
import Loading from '@/components/Loading'; // Assuming Loading component exists and might be needed
import { useAuth } from '@/utils/context/authContext'; // Corrected path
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

  // Ensure the user is the organizer before allowing edit
  useEffect(() => {
    if (event && user && event.organizer && user.id !== event.organizer.id) {
      // If not the organizer, redirect or show an error message
      // router.push('/events'); // Option: redirect
      setError('You are not authorized to edit this event.');
      // Or, you could prevent rendering the form and just show the error.
    }
  }, [event, user, router]);

  if (loading) return <Loading />;
  if (error) return <p className="text-danger text-center mt-5">{error}</p>;
  // Do not render form if event is null (still loading or error) or user is not organizer (if error is set)
  if (!event || (event && user && event.organizer && user.id !== event.organizer.id)) {
    // Error message is already handled above, or loading is true.
    // This check prevents rendering form if data is not ready or user is unauthorized.
    return null; // Or some other placeholder/message
  }

  return (
    <div>
      <h1 className="text-center my-4">Edit Event</h1>
      <EventForm eventObj={event} />
    </div>
  );
}

export default EditEventPage;
