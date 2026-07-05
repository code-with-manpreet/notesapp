import { useState, useRef, useEffect } from 'react';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';

const STORAGE_KEY = 'notes-data';
let nextId = 1;

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    parsed.forEach((n) => { if (n.id >= nextId) nextId = n.id + 1; });
    return parsed;
  } catch {
    return [];
  }
}

export default function App() {
  const [notes, setNotes] = useState(load);
  const [editing, setEditing] = useState(null);
  const [query, setQuery] = useState('');
  const [dark, setDark] = useState(() => localStorage.getItem('dark') === 'true');
  const inputRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('dark', dark);
  }, [dark]);

  const add = (content) => {
    setNotes((prev) => [{ id: nextId++, content, timestamp: Date.now() }, ...prev]);
  };
  const remove = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    if (editing?.id === id) setEditing(null);
  };
  const update = (id, content) => {
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, content, timestamp: Date.now() } : n)));
    setEditing(null);
  };

  return (
    <div className="max-w-[640px] mx-auto px-5 py-8 pb-20">
      <header className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-2.5">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent-500">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
          </svg>
          <h1 className="text-2xl font-bold tracking-tight">Notes</h1>
        </div>
        <button className="btn-icon" onClick={() => setDark((d) => !d)} title="Toggle theme">
          {dark ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>
      </header>

      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-2.5 bg-surface dark:bg-[#12122a] border border-[#e9edf2] dark:border-[#1e1e3a] rounded-2xl px-4 py-2.5 transition-colors focus-within:border-accent-500 focus-within:shadow-[0_0_0_3px_rgba(34,197,94,0.12)]">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-ink-muted dark:text-[#64748b] shrink-0">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            className="w-full bg-transparent text-sm outline-none placeholder:text-ink-muted dark:placeholder:text-[#64748b]"
            placeholder="Search notes..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <NoteForm
          addNote={add}
          editingNote={editing}
          updateNote={update}
          cancelEdit={() => setEditing(null)}
          inputRef={inputRef}
        />

        <NoteList
          notes={notes}
          onEdit={setEditing}
          onDelete={remove}
          searchQuery={query}
        />
      </div>
    </div>
  );
}
