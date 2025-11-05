import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

interface Event {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  status: 'BUSY' | 'SWAPPABLE' | 'SWAP_PENDING';
}

const Dashboard = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [newEvent, setNewEvent] = useState({ title: '', startTime: '', endTime: '' });

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.get('/api/events');
        setEvents(response.data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    if (user) fetchEvents();
  }, [user]);

  const handleAddEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post('/api/events', newEvent);
      setEvents([...events, response.data]);
      setNewEvent({ title: '', startTime: '', endTime: '' });
    } catch (error) {
      console.error(error);
    }
  };

  const containerStyle: React.CSSProperties = { maxWidth: '600px', margin: '2rem auto' };
  const cardStyle: React.CSSProperties = { backgroundColor: '#fff', padding: '1rem', borderRadius: '8px', marginBottom: '1rem', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' };
  const inputStyle: React.CSSProperties = { width: '100%', padding: '0.5rem', marginBottom: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' };
  const buttonStyle: React.CSSProperties = { padding: '0.5rem 1rem', border: 'none', borderRadius: '4px', backgroundColor: '#007bff', color: '#fff', cursor: 'pointer' };

  return (
    <div style={containerStyle}>
      <h1>My Calendar</h1>
      <div style={cardStyle}>
        <h2>Add New Event</h2>
        <form onSubmit={handleAddEvent}>
          <input type="text" placeholder="Title" value={newEvent.title} onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })} style={inputStyle} required />
          <input type="datetime-local" placeholder="Start Time" value={newEvent.startTime} onChange={(e) => setNewEvent({ ...newEvent, startTime: e.target.value })} style={inputStyle} required />
          <input type="datetime-local" placeholder="End Time" value={newEvent.endTime} onChange={(e) => setNewEvent({ ...newEvent, endTime: e.target.value })} style={inputStyle} required />
          <button type="submit" style={buttonStyle}>Add Event</button>
        </form>
      </div>

      {loading ? <p>Loading events...</p> :
        events.length === 0 ? <p>No events found.</p> :
        events.map((event) => (
          <div key={event.id} style={cardStyle}>
            <h3>{event.title}</h3>
            <p>{new Date(event.startTime).toLocaleString()} - {new Date(event.endTime).toLocaleTimeString()}</p>
            <p>Status: {event.status}</p>
          </div>
        ))
      }
    </div>
  );
};

export default Dashboard;