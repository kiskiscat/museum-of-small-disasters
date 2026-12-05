import { useRoom } from './useRoom';
import { useState } from 'react';
import { exhibits, validCollection } from '../shared/collection';
import { Exhibit } from './Exhibit';
export function App() {
  const { view, busy, error, act, roomId, roomLink } = useRoom();
  const [title, setTitle] = useState('A difficult morning');
  const [collection, setCollection] = useState([0, 1, 2]);
  return (
    <main>
      <header>
        <small>Collection</small>
        <h1>Museum of Small Disasters</h1>
        <p>Curate a three-piece exhibition of everyday mishaps.</p>
      </header>
      {!roomId ? (
        <section className="stage">
          <h2>Curate a room</h2>
          <label>
            Exhibition title
            <input maxLength={64} value={title} onChange={(e) => setTitle(e.target.value)} />
          </label>
          <p>Choose three objects ({collection.length}/3).</p>
          <div className="grid">
            {exhibits.map((item, i) => (
              <button
                key={item.name}
                aria-pressed={collection.includes(i)}
                disabled={!collection.includes(i) && collection.length === 3}
                onClick={() =>
                  setCollection(
                    collection.includes(i)
                      ? collection.filter((x) => x !== i)
                      : [...collection, i],
                  )
                }
              >
                {item.icon} {item.name}
              </button>
            ))}
          </div>
          <p>
            <button
              disabled={busy || !title.trim() || !validCollection(collection)}
              onClick={() => act('', { title, collection })}
            >
              Open exhibition
            </button>
          </p>
        </section>
      ) : view ? (
        <>
          <section className="stage">
            <h2>{view.title}</h2>
            <div className="grid">
              {view.collection.map((i) => (
                <Exhibit key={i} index={i} />
              ))}
            </div>
          </section>
          <section className="panel">
            <a href={roomLink(roomId!)} target="_blank" rel="noreferrer">
              Gallery entrance
            </a>
          </section>
        </>
      ) : (
        <p>Opening room…</p>
      )}
      {error && <p role="alert">{error}</p>}
    </main>
  );
}
