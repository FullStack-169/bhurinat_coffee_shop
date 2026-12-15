import { useState, useEffect } from 'react';
import DrinkList from './components/DrinkList';
import OrderForm from './components/OrderForm';
import { orderApi } from './api/orderApi';

const MENU_DRINKS = [
  {
    id: 'latte-iced',
    name: 'Latte',
    category: 'Coffee',
    description: 'Espresso, Milk and Ice',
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
    image: '/images/americano.jpg'
  },
  {
    id: 'cappuccino-iced',
    name: 'Cappuccino',
    category: 'Coffee',
    description: 'Espresso, Steamed Milk and Milk Foam',
    hotPrice: 60,
    price: 65,
    image: '/images/cappuccino.jpg'
  },
  {
    id: 'mocha-iced',
    name: 'Mocha',
    category: 'Coffee',
    description: 'Espresso, Rich Cocoa and Milk',
    hotPrice: 65,
    price: 70,
    image: '/images/mocha.jpg'
  },
  {
    id: 'matcha-latte',
    name: 'Matcha Latte',
    category: 'Non-Coffee',
    description: 'Premium Matcha Green Tea and Milk',
    hotPrice: 65,
    price: 70,
    image: '/images/matcha-latte.jpg'
  },
  {
    id: 'thai-tea',
    name: 'Thai Milk Tea',
    category: 'Non-Coffee',
    description: 'Classic Thai Tea, Milk and Ice',
    hotPrice: 50,
    price: 55,
    image: '/images/thai-milk-tea.jpg'
  }
];

export default function App() {
  const [selectedDrinkId, setSelectedDrinkId] = useState('');
  const [orders, setOrders] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [theme, setTheme] = useState('light');
  const [showBgGuard, setShowBgGuard] = useState(() => window.innerWidth > 1420);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleResize = () => setShowBgGuard(window.innerWidth > 1420);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    orderApi.list({ signal: controller.signal })
      .then((data) => setOrders(data))
      .catch((err) => {
        if (err.name !== 'AbortError') console.error('Failed to load orders:', err);
      });
    return () => controller.abort();
  }, []);

  function handleSelectDrink(drinkId) {
    setSelectedDrinkId(drinkId);
    document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' });
  }

  async function handleCreateOrder(normalizedDraft) {
    const created = await orderApi.create(normalizedDraft);
    setOrders((prev) => [...prev, created]);
    return created;
  }

  async function handleCompleteOrder(orderId) {
    await orderApi.remove(orderId);
    setOrders((prev) => prev.filter((order) => order.id !== orderId));
  }

  const filteredOrders = orders.filter((order) =>
    order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.drinkName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalAmount = orders.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <header className="site-header" style={{ position: 'relative', zIndex: 1 }}>
        <h1 style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <img
            src="/mr-x.png"
            alt="Mr. X-presso"
            style={{
              height: '42px',
              width: '36px',
              borderRadius: '8px',
              objectFit: 'cover',
              objectPosition: 'top'
            }}
          />
          Mr. X-presso Coffee
        </h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <nav aria-label="Main Navigation">
            <a href="#menu">Beverage list</a>
            <a href="#order">Order Beverage</a>
          </nav>
          <button
            type="button"
            className="theme-toggle"
            onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
          >
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
        </div>
      </header>

      {/* Mr. X ตัวใหญ่ยืนเฝ้าหน้าร้านตรง Background ขวามือ (ซ่อนอัตโนมัติเมื่อ Zoom เข้าหรือจอแคบ) */}
      {showBgGuard && (
        <img
          src="/mr-x.png"
          alt=""
          aria-hidden="true"
          style={{
            position: 'fixed',
            right: '2rem',
            bottom: '0',
            height: '460px',
            width: 'auto',
            opacity: theme === 'light' ? 0.9 : 0.85,
            pointerEvents: 'none',
            zIndex: 0
          }}
        />
      )}

      <main style={{ position: 'relative', zIndex: 1 }}>
        <div id="menu">
          <DrinkList drinks={MENU_DRINKS} onSelect={handleSelectDrink} />

          <div className="menu-details">
            <h3>Our Ingredients</h3>
            <ul>
              <li>100% Arabica Espresso (2 Shots)</li>
              <li>Fresh Pasteurized Milk &amp; Rich Cocoa</li>
              <li>Premium Uji Matcha &amp; Classic Thai Tea Leaves</li>
            </ul>

            <h3>How to Order &amp; Pick Up</h3>
            <ol>
              <li>Select your drink, temperature, and sweetness level below</li>
              <li>Check your queue number on the Current Queue screen</li>
              <li>Verify your drink and sweetness level before pickup</li>
            </ol>

            <table>
              <caption>Price by Temperature</caption>
              <thead>
                <tr>
                  <th scope="col">Beverage</th>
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
                <tr>
                  <th scope="row">Cappuccino</th>
                  <td>60 Baht</td>
                  <td>65 Baht</td>
                </tr>
                <tr>
                  <th scope="row">Mocha</th>
                  <td>65 Baht</td>
                  <td>70 Baht</td>
                </tr>
                <tr>
                  <th scope="row">Matcha Latte</th>
                  <td>65 Baht</td>
                  <td>70 Baht</td>
                </tr>
                <tr>
                  <th scope="row">Thai Milk Tea</th>
                  <td>50 Baht</td>
                  <td>55 Baht</td>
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
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                <h3>Current Queue ({orders.length})</h3>
                <span className="price">Total: {totalAmount} Baht</span>
              </div>

              <div className="field" style={{ marginTop: '0.75rem' }}>
                <input
                  type="text"
                  placeholder="🔍 Search customer or drink in queue..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <ul className="queue-list">
                {filteredOrders.map((order) => (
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

      <hr style={{ position: 'relative', zIndex: 1 }} />
      <footer className="store-footer" style={{ position: 'relative', zIndex: 1, marginTop: '2.5rem' }}>
        <div
          style={{
            maxWidth: '960px',
            margin: '0 auto',
            padding: '1.25rem 1.5rem',
            borderRadius: '12px',
            border: '1px solid var(--border-color, rgba(128,128,128,0.25))',
            backgroundColor: 'var(--card-bg, rgba(128,128,128,0.06))',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem'
          }}
        >
          <div>
            <strong style={{ fontSize: '1.05rem' }}>🕒 Store Hours — Mr. X-presso Coffee</strong>
            <div style={{ marginTop: '0.35rem', opacity: 0.9 }}>
              <strong>Open:</strong> Monday – Friday &nbsp;|&nbsp; <strong>Time:</strong> 07:30 – 16:30
            </div>
            <div style={{ marginTop: '0.2rem', opacity: 0.75, fontSize: '0.9rem' }}>
              <strong>Closed:</strong> Saturday – Sunday &amp; University Holidays
            </div>
          </div>

          {(() => {
            const now = new Date();
            const day = now.getDay(); // 0 = Sun, 6 = Sat
            const mins = now.getHours() * 60 + now.getMinutes();
            const isOpen = day >= 1 && day <= 5 && mins >= 7 * 60 + 30 && mins < 16 * 60 + 30;
            return (
              <span
                style={{
                  padding: '0.4rem 0.85rem',
                  borderRadius: '999px',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  backgroundColor: isOpen ? 'rgba(46, 194, 126, 0.18)' : 'rgba(224, 27, 36, 0.15)',
                  color: isOpen ? '#2ec27e' : '#e01b24'
                }}
              >
                {isOpen ? '🟢 Open Now' : '🔴 Closed Now'}
              </span>
            );
          })()}
        </div>
      </footer>
    </>
  );
}
