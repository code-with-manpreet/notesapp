import { useState, useRef, useEffect } from 'react';

export default function NoteForm({ addNote, editingNote, updateNote, cancelEdit }) {
  const [text, setText] = useState('');
  const maxChars = 500;
  const ref = useRef(null);

  useEffect(() => {
    setText(editingNote ? editingNote.content : '');
  }, [editingNote]);

  useEffect(() => {
    ref.current?.focus();
  }, []);

  const submit = (e) => {
    e.preventDefault();
    const val = text.trim();
    if (!val) return;
    if (editingNote) updateNote(editingNote.id, val);
    else addNote(val);
    setText('');
    ref.current?.focus();
  };

  return (
    <form onSubmit={submit} className="card flex flex-col gap-3">
      <textarea
        ref={ref}
        className="w-full resize-none bg-transparent text-[15px] leading-relaxed outline-none min-h-[64px] placeholder:text-ink-muted dark:placeholder:text-[#64748b]"
        placeholder={editingNote ? 'Edit your note...' : 'Write a new note...'}
        value={text}
        onChange={(e) => {
          if (e.target.value.length <= maxChars) setText(e.target.value);
        }}
        rows={3}
      />
      <div className="flex items-center justify-between gap-3">
        <span className={`text-xs transition-colors ${text.length > maxChars * 0.9 ? 'text-red-500' : 'text-ink-muted dark:text-[#64748b]'}`}>
          {text.length}/{maxChars}
        </span>
        <div className="flex gap-2">
          {editingNote && (
            <button type="button" className="btn btn-ghost" onClick={() => { setText(''); cancelEdit(); ref.current?.focus(); }}>
              Cancel
            </button>
          )}
          <button type="submit" className="btn btn-primary" disabled={!text.trim()}>
            {editingNote ? 'Update' : 'Add Note'}
          </button>
        </div>
      </div>
    </form>
  );
}
