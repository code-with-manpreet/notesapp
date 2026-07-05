import { useState } from 'react';

export default function NoteCard({ note, onEdit, onDelete }) {
  const [confirming, setConfirming] = useState(false);

  return (
    <>
      <div className="card card-hover flex flex-col gap-3 group">
        <p className="text-[15px] leading-relaxed whitespace-pre-wrap break-words">
          {note.content}
        </p>
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs text-ink-muted dark:text-[#64748b]">
            {new Date(note.timestamp).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}
          </span>
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
            <button
              className="p-1.5 rounded-lg text-ink-muted hover:bg-accent-50 hover:text-accent-600 dark:hover:bg-[rgba(34,197,94,0.12)] dark:hover:text-accent-400 transition-colors"
              onClick={() => onEdit(note)}
              title="Edit"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
            </button>
            <button
              className="p-1.5 rounded-lg text-ink-muted hover:bg-red-50 hover:text-red-500 dark:hover:bg-[rgba(239,68,68,0.12)] dark:hover:text-red-400 transition-colors"
              onClick={() => setConfirming(true)}
              title="Delete"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {confirming && (
        <div
          className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 backdrop-blur-sm"
          onClick={() => setConfirming(false)}
        >
          <div
            className="bg-surface dark:bg-[#12122a] rounded-2xl p-6 min-w-[280px] shadow-xl border border-[#e9edf2] dark:border-[#1e1e3a]"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-base font-semibold text-center mb-4">Delete this note?</p>
            <div className="flex gap-2 justify-center">
              <button className="btn btn-ghost" onClick={() => setConfirming(false)}>Cancel</button>
              <button className="btn !bg-red-500 !text-white hover:!bg-red-600 active:scale-[0.97]" onClick={() => { onDelete(note.id); setConfirming(false); }}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
