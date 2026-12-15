import DrinkCard from './DrinkCard';

export default function DrinkList({ drinks, onSelect }) {
  if (drinks.length === 0) {
    return <p role="status">No drink in the menu</p>;
  }

  return (
    <section aria-labelledby="menu-title">
      <h2 id="menu-title">Coffee Shop Menu</h2>
      <div className="drink-grid">
        {drinks.map((drink) => (
          <DrinkCard key={drink.id} drink={drink} onSelect={onSelect} />
        ))}
      </div>
    </section>
  );
}
