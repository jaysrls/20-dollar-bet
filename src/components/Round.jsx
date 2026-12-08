import { useState } from 'react';
import { shuffle } from '../lib/shuffle.js';

export default function Round({ category, onExit }) {
  // The whole pool is shuffled once per round, so no item shows up twice.
  const [deck, setDeck] = useState(() => shuffle(category.items));
  const [index, setIndex] = useState(0);

  const isLast = index === deck.length - 1;
  const history = deck.slice(0, index).reverse();

  // Ask before throwing away a round that already has a history.
  const mayDiscard = (question) => index === 0 || window.confirm(question);

  function newRound() {
    if (!mayDiscard('Start a new round? The history will be cleared.')) return;
    setDeck(shuffle(category.items));
    setIndex(0);
  }

  function exit() {
    if (mayDiscard('Leave this round? The history will be cleared.')) onExit();
  }

  return (
    <main className="screen round">
      <nav className="topbar">
        <button className="button button-small" onClick={exit}>
          ← Back
        </button>
        <button className="button button-small" onClick={newRound}>
          ↻ New round
        </button>
      </nav>

      <h1 className="round-title">
        {category.emoji} {category.name}
      </h1>

      <section className="card" aria-live="polite">
        <span className="badge">
          Item {index + 1} / {deck.length}
        </span>
        {/* The key restarts the pop animation for every new item. */}
        <p key={index} className="item">
          {deck[index]}
        </p>
      </section>

      <button className="button button-green button-next" onClick={() => setIndex(index + 1)} disabled={isLast}>
        {isLast ? 'No items left' : 'Next item ▶'}
      </button>

      <section className="history">
        <h2>History ({history.length})</h2>
        {history.length === 0 ? (
          <p className="empty">Past items show up here.</p>
        ) : (
          <ol>
            {history.map((item, i) => (
              <li key={item}>
                <span className="number">{index - i}</span>
                {item}
              </li>
            ))}
          </ol>
        )}
      </section>
    </main>
  );
}
