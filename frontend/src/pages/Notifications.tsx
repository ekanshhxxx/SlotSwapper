import { useEffect, useState } from 'react';
import api from '../api/axiosConfig';

interface EventItem {
  id: string;
  title: string;
  date?: string;
  description?: string;
}

const Notifications = () => {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const response = await api.get<EventItem[]>('/events'); // Updated endpoint
      setEvents(response.data);
    } catch (err: any) {
      console.error('Failed to fetch events:', err);
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  if (loading) return <p>Loading Notifications...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1>Notifications</h1>
      {events.length === 0 ? (
        <p>No events found.</p>
      ) : (
        <ul>
          {events.map(event => (
            <li key={event.id}>
              <strong>{event.title}</strong> {event.date && `(${event.date})`}
              {event.description && <p>{event.description}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Notifications;