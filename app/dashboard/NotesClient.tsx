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
  const [searchQuery, setSearchQuery] = useState("");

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

  const saveEdit = async (id: string, title: string, content: string) => {
    const res = await fetch(`/api/notes/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });
    if (!res.ok) return;
    const updated = await res.json();
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, ...updated } : n)));
    setEditingId(null);
  };

  const deleteNote = async (id: string) => {
    const res = await fetch(`/api/notes/${id}`, { method: "DELETE" });
    if (!res.ok) return;
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading)
    return <p className="text-gray-500 text-center mt-10">Loading notes...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-950 p-6 transition-colors">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center text-gray-900 dark:text-gray-100">
          Your Notes
        </h1>

        {/* Search Bar */}
        <motion.input
          type="text"
          placeholder="Search notes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full p-3 rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 outline-none transition mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        />

        {/* Add New Note Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg p-6 transition-all"
        >
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
            Add a New Note
          </h2>
          <input
            value={newNoteTitle}
            onChange={(e) => setNewNoteTitle(e.target.value)}
            placeholder="Note title..."
            className="w-full p-3 mb-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 outline-none transition"
          />
          <textarea
            value={newNoteContent}
            onChange={(e) => setNewNoteContent(e.target.value)}
            placeholder="Write your note..."
            className="w-full p-3 mb-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 outline-none transition"
          />
          <button
            onClick={addNote}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all"
          >
            Add Note
          </button>
        </motion.div>

        {/* Notes List */}
        {filteredNotes.length === 0 ? (
          <div className="flex flex-col items-center justify-center mt-10 text-gray-500 dark:text-gray-400">
            <svg
              className="w-24 h-24 mb-4 text-gray-300 dark:text-gray-600"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 14h-2v-2h2v2zm0-4h-2V6h2v6z" />
            </svg>
            <p className="text-lg">No notes found. Start by adding one!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence>
              {filteredNotes.map((note) => (
                <motion.div
                  key={note.id}
                  layout
                  whileHover={{ y: -4, boxShadow: "0 12px 20px rgba(0,0,0,0.12)" }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md p-5 flex flex-col justify-between transition-all"
                >
                  {editingId === note.id ? (
                    <div className="flex flex-col gap-3">
                      <input
                        value={note.title}
                        onChange={(e) =>
                          setNotes((prev) =>
                            prev.map((n) =>
                              n.id === note.id ? { ...n, title: e.target.value } : n
                            )
                          )
                        }
                        className="w-full p-2 rounded-md bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 outline-none transition"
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
                        className="w-full p-2 rounded-md bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 outline-none transition"
                      />
                      <div className="flex gap-3 justify-end mt-2">
                        <button
                          onClick={() =>
                            saveEdit(note.id, note.title, note.content)
                          }
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-md transition"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-2">
                      <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        {note.title}
                      </h2>
                      <p className="text-gray-700 dark:text-gray-300">{note.content}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Updated: {new Date(note.updatedAt).toLocaleString()}
                      </p>
                      <div className="flex gap-2 mt-3">
                        <button
                          onClick={() => setEditingId(note.id)}
                          className="flex-1 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteNote(note.id)}
                          className="flex-1 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
