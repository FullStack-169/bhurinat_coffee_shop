import { useState } from 'react';
import DrinkList from './components/DrinkList';
import OrderForm from './components/OrderForm';

const MENU_DRINKS = [
  {
    id: 'latte-iced',
    name: 'Latte',
    category: 'Coffee',
    description: 'Espresso Milk and Ice',
    hotPrice: 60,
    price: 65,
    image: '/images/iced-latte.jpg'
  },
  {
    id: 'americano-iced',
    name: 'Americano',
    category: 'Coffee',
    description: 'Espresso 2 Shot, Cold Water and Ice',
    hotPrice: 50,
    price: 55,
    image: '/images/iced-latte.jpg'
  }
];

export default function App() {
  const [selectedDrinkId, setSelectedDrinkId] = useState('');
  const [orders, setOrders] = useState([]);
  const [nextQueueNumber, setNextQueueNumber] = useState(1);

  function handleSelectDrink(drinkId) {
    setSelectedDrinkId(drinkId);
    document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' });
  }

  async function handleCreateOrder(normalizedDraft) {
    const drink = MENU_DRINKS.find((d) => d.id === normalizedDraft.drinkId);
    const finalPrice = drink
      ? (normalizedDraft.temperature === 'Hot' ? drink.hotPrice : drink.price)
      : 0;

    const newOrder = {
      id: nextQueueNumber,
      customerName: normalizedDraft.customerName,
      drinkName: drink ? `${normalizedDraft.temperature} ${drink.name}` : normalizedDraft.drinkId,
      price: finalPrice,
      sweetness: normalizedDraft.sweetness
    };

    setOrders((prev) => [...prev, newOrder]);
    setNextQueueNumber((n) => n + 1);
    return newOrder;
  }

  function handleCompleteOrder(orderId) {
    setOrders((prev) => prev.filter((order) => order.id !== orderId));
  }

  const totalAmount = orders.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <header className="site-header">
        <h1>Coffee shop in University</h1>
        <nav aria-label="Main Navigation">
          <a href="#menu">Beverage list</a>
          <a href="#order">Order Beverage</a>
        </nav>
      </header>

      <main>
        <div id="menu">
          <DrinkList drinks={MENU_DRINKS} onSelect={handleSelectDrink} />

          <div className="menu-details">
            <h3>Ingredient</h3>
            <ul>
              <li>Espresso 2 Shot</li>
              <li>Cold Water</li>
              <li>Ice</li>
            </ul>

            <h3>How to get a drink</h3>
            <ol>
              <li>Check queue on screen</li>
              <li>Notify the cup owner to barista</li>
              <li>Check your drink and sweet level before serve</li>
            </ol>

            <table>
              <caption>Price is up to size</caption>
              <thead>
                <tr>
                  <th scope="col">Beverage have</th>
                  <th scope="col">Hot</th>
                  <th scope="col">Cold</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Americano</th>
                  <td>50 Baht</td>
                  <td>55 Baht</td>
                </tr>
                <tr>
                  <th scope="row">Latte</th>
                  <td>60 Baht</td>
                  <td>65 Baht</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <section id="order" className="order-section" aria-labelledby="order-title">
          <h2 id="order-title">Order Beverage</h2>
          <OrderForm
            drinks={MENU_DRINKS}
            selectedDrinkId={selectedDrinkId}
            onSubmit={handleCreateOrder}
          />

          {orders.length > 0 && (
            <div style={{ marginTop: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3>Current Queue ({orders.length})</h3>
                <span className="price">Total: {totalAmount} Baht</span>
              </div>
              <ul className="queue-list">
                {orders.map((order) => (
                  <li key={order.id} className="queue-item">
                    <span>
                      <strong>#{order.id} {order.customerName}</strong> — {order.drinkName} (Sweet: {order.sweetness}%)
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span className="price">{order.price} Baht</span>
                      <button
                        type="button"
                        style={{ margin: 0, padding: '0.3rem 0.7rem', fontSize: '0.85rem' }}
                        onClick={() => handleCompleteOrder(order.id)}
                      >
                        Serve ✓
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </main>

      <hr />
      <footer>
        Open from Monday - Friday<br />
        Time: 07:30 - 16:30
      </footer>
    </>
  );
}
