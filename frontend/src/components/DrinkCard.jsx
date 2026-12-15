export default function DrinkCard({ drink, onSelect }) {
  return (
    <article className="drink-card">
      <h2>{drink.name}</h2>
      <p>{drink.category}</p>
      <button type="button" onClick={() => onSelect(drink.id)}>
        View detail
      </button>
    </article>
  );
}
