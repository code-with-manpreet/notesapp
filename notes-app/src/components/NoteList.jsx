import NoteCard from './NoteCard';

export default function NoteList({ notes, onEdit, onDelete, searchQuery }) {
  const filtered = searchQuery
    ? notes.filter((n) => n.content.toLowerCase().includes(searchQuery.toLowerCase()))
    : notes;

  if (notes.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-16 text-center">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-[#d0d5dd] dark:text-[#2a2a4a]">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
        </svg>
        <h3 className="text-base font-semibold text-ink-secondary dark:text-[#94a3b8]">No notes yet</h3>
        <p className="text-sm text-ink-muted dark:text-[#64748b]">Create your first note above to get started.</p>
      </div>
    );
  }

  if (filtered.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-16 text-center">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-[#d0d5dd] dark:text-[#2a2a4a]">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <h3 className="text-base font-semibold text-ink-secondary dark:text-[#94a3b8]">No matches</h3>
        <p className="text-sm text-ink-muted dark:text-[#64748b]">Try a different keyword.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {filtered.map((note) => (
        <NoteCard key={note.id} note={note} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
