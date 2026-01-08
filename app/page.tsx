"use client";

import { useEffect, useState } from "react";

type Note = {
  _id: string;
  title: string;
  content: string;
  createdAt: string;
};

export default function Home() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchNotes = async () => {
    const res = await fetch("/api/notes");
    const data = await res.json();
    setNotes(data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleSubmit = async () => {
    if (!title || !content) return;

    setLoading(true);

    await fetch("/api/notes", {
      method: editId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(
        editId
          ? { id: editId, title, content }
          : { title, content }
      ),
    });

    setTitle("");
    setContent("");
    setEditId(null);
    setLoading(false);
    fetchNotes();
  };

  const handleDelete = async (id: string) => {
    await fetch("/api/notes", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    fetchNotes();
  };

  const handleEdit = (note: Note) => {
    setEditId(note._id);
    setTitle(note.title);
    setContent(note.content);
  };

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Ramyoz Notes App
      </h1>

      {/* Form */}
      <div className="border p-4 rounded mb-6">
        <input
          type="text"
          placeholder="Title"
          className="w-full border p-2 mb-3 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Content"
          className="w-full border p-2 mb-3 rounded"
          rows={4}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="bg-black text-white px-4 py-2 rounded"
        >
          {editId ? "Update Note" : "Add Note"}
        </button>
      </div>

      {/* Notes List */}
      <div className="space-y-4">
        {notes.length === 0 && (
          <p className="text-center text-gray-500">No notes available</p>
        )}

        {notes.map((note) => (
          <div key={note._id} className="border p-4 rounded">
            <h2 className="text-xl font-semibold">{note.title}</h2>
            <p className="mt-2">{note.content}</p>

            <p className="text-sm text-gray-500 mt-2">
              Created at: {new Date(note.createdAt).toLocaleString()}
            </p>

            <div className="flex gap-4 mt-3">
              <button
                onClick={() => handleEdit(note)}
                className="text-blue-600"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(note._id)}
                className="text-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
