export default function CategoryPicker({ categories, onSelect }) {
  function selectRandom() {
    onSelect(categories[Math.floor(Math.random() * categories.length)]);
  }

  return (
    <main className="screen picker">
      <header className="title">
        <h1>
          <span>$20</span> Bet
        </h1>
        <p>Pick a category</p>
      </header>

      <button className="button button-yellow" onClick={selectRandom}>
        🎲 Surprise me
      </button>

      <ul className="grid">
        {categories.map((category, index) => (
          <li key={category.id}>
            <button className={`tile color-${index % 6}`} onClick={() => onSelect(category)}>
              <span className="tile-emoji" aria-hidden="true">
                {category.emoji}
              </span>
              <span>{category.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
