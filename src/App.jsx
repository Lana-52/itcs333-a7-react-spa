
import React, { useState, useEffect } from 'react';
import ItemList from './components/ItemList';
import ItemDetails from './components/ItemDetails';
import AddItemForm from './components/AddItemForm';

function App() {
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/items')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to load items');
        }
        return response.json();
      })
      .then((data) => {
        setItems(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Error loading items');
        setLoading(false);
      });
  }, []);

  async function addItem(name) {
    try {
      const response = await fetch('/api/items', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name })
      });

      if (!response.ok) {
        throw new Error('Failed to add item');
      }

      const newItem = await response.json();
      setItems((oldItems) => [...oldItems, newItem]);
    } catch (error) {
      setError('Error adding item');
    }
  }

  if (loading) {
    return <p role="status">Loading...</p>;
  }

  if (error && items.length === 0) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h1>Items</h1>

      {error && <p>{error}</p>}

      <ItemList
        items={items}
        onSelect={setSelectedItem}
      />

      <ItemDetails item={selectedItem} />

      <AddItemForm onAdd={addItem} />
    </div>
  );
}

export default App;
