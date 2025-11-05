import { useEffect, useState } from 'react';
import api from '../api/axiosConfig';

interface SwapItem {
  id: string;
  name: string;
  description?: string;
  price?: number;
}

const Marketplace = () => {
  const [items, setItems] = useState<SwapItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const response = await api.get<SwapItem[]>('/swaps'); // Updated endpoint
      setItems(response.data);
    } catch (err: any) {
      console.error('Failed to fetch swaps:', err);
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  if (loading) return <p>Loading Marketplace...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1>Marketplace</h1>
      {items.length === 0 ? (
        <p>No items available.</p>
      ) : (
        <ul>
          {items.map(item => (
            <li key={item.id}>
              <strong>{item.name}</strong> - {item.description} {item.price && `($${item.price})`}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Marketplace;