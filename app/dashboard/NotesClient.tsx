"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export default function NotesClient() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newNoteTitle, setNewNoteTitle] = useState("");
  const [newNoteContent, setNewNoteContent] = useState("");
  const [loading, setLoading] = useState(true);

  // ✅ Fetch all notes once
  useEffect(() => {
    const fetchNotes = async () => {
      const res = await fetch("/api/notes");
      if (res.ok) {
        const data = await res.json();
        setNotes(data);
      }
      setLoading(false);
    };
    fetchNotes();
  }, []);

  // ✅ Add note
  const addNote = async () => {
    if (!newNoteTitle && !newNoteContent) return;
    const res = await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newNoteTitle, content: newNoteContent }),
    });
    if (!res.ok) return;
    const note = await res.json();
    setNotes((prev) => [note, ...prev]);
    setNewNoteTitle("");
    setNewNoteContent("");
  };

  // ✅ Save note edit + update UI in real-time
  const saveEdit = async (id: string, title: string, content: string) => {
    const res = await fetch(`/api/notes/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });

    const updated = await res.json();

    if (!res.ok) {
      console.error(updated.error || "Failed to update note");
      return;
    }

    // 🔥 Update the note immediately in state
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, ...updated } : n))
    );

    // ✅ Exit edit mode after saving
    setEditingId(null);
  };

  // ✅ Delete note
  const deleteNote = async (id: string) => {
    const res = await fetch(`/api/notes/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) {
      console.error(data.error);
      return;
    }
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  if (loading) return <p className="text-gray-500">Loading notes...</p>;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">Your Notes</h1>
      <div className="mb-6 flex flex-col gap-2">
        <input
          value={newNoteTitle}
          onChange={(e) => setNewNoteTitle(e.target.value)}
          placeholder="New note title"
          className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white p-2 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <textarea
          value={newNoteContent}
          onChange={(e) => setNewNoteContent(e.target.value)}
          placeholder="New note content"
          className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white p-2 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <button onClick={addNote} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition-colors">
          Add Note
        </button>
      </div>

      {/* List notes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <AnimatePresence>
          {notes.map((note) => (
            <motion.div
              key={note.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md border border-gray-200 dark:border-gray-700"
            >
              {editingId === note.id ? (
                <>
                  <input
                    value={note.title}
                    onChange={(e) =>
                      setNotes((prev) =>
                        prev.map((n) =>
                          n.id === note.id ? { ...n, title: e.target.value } : n
                        )
                      )
                    }
                    className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white p-1 w-full rounded mb-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <textarea
                    value={note.content}
                    onChange={(e) =>
                      setNotes((prev) =>
                        prev.map((n) =>
                          n.id === note.id ? { ...n, content: e.target.value } : n
                        )
                      )
                    }
                    className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white p-1 w-full rounded mb-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <div className="flex gap-2 justify-end">
                    <button
                      onClick={() => saveEdit(note.id, note.title, note.content)}
                      className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded transition-colors"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <h2 className="font-bold text-lg text-gray-900 dark:text-white">{note.title}</h2>
                  <p className="mt-2 text-gray-700 dark:text-gray-300">{note.content}</p>
                  <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                    Updated: {new Date(note.updatedAt).toLocaleString()}
                  </p>
                  <div className="flex gap-2 mt-2">
                    <button
                      onClick={() => setEditingId(note.id)}
                      className="bg-yellow-600 hover:bg-yellow-700 px-3 py-1 rounded text-white transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteNote(note.id)}
                      className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-white transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
