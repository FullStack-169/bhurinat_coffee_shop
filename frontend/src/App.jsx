import { useState, useEffect } from 'react';
import './App.css';
import DrinkList from './components/DrinkList';
import { orderApi } from './api/orderApi';

const INITIAL_DRINKS = [
  { id: 'latte-1', name: 'Iced Latte', category: 'Coffee' },
  { id: 'matcha-1', name: 'Iced Matcha', category: 'Tea' },
  { id: 'mocha-1', name: 'Hot Mocha', category: 'Coffee' },
];

export default function App() {
  const [query, setQuery] = useState('');
  const [drinks, setDrinks] = useState(INITIAL_DRINKS);
  const [view, setView] = useState({ phase: "loading", orders: [], error: null });

  useEffect(() => {
    const controller = new AbortController();
    setView({ phase: "loading", orders: [], error: null });

    orderApi.list({ signal: controller.signal })
      .then((result) => {
        setView({ phase: "success", orders: result.data, error: null });
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          setView({ phase: "error", orders: [], error });
        }
      });

    return () => controller.abort();
  }, []);

  function addDrink(createdDrink) {
    setDrinks((current) => [...current, createdDrink]);
  }

  const visibleDrinks = drinks.filter((drink) =>
    drink.name
      .toLocaleLowerCase('en')
      .includes(query.trim().toLocaleLowerCase('en'))
  );

  return (
    <main>
      <h1>Coffee Shop</h1>

      <input
        type="text"
        placeholder="Search drinks..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <DrinkList
        drinks={visibleDrinks}
        onSelect={(id) => console.log('Selected drink:', id)}
      />
    </main>
  );
}
