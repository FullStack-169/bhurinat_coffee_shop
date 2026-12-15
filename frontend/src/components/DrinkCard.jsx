export default function DrinkCard({ drink, onSelect }) {
  return (
    <article className="drink-card">
      {drink.image && <img src={drink.image} alt={drink.name} />}
      <div className="drink-card-body">
        <h3>{drink.name}</h3>
        <p>{drink.description || drink.category}</p>
        {drink.price && <p className="price">{drink.price} Baht</p>}
        <button type="button" onClick={() => onSelect(drink.id)}>
          Select {drink.name}
        </button>
      </div>
    </article>
  );
}
