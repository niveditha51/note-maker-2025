import React, { useEffect, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchNotes, createNote, updateNote, deleteNote } from "../redux/notesSlice";
import { logout } from "../redux/authSlice";
import NoteCard from "../components/NoteCard";
import NoteForm from "../components/NoteForm";

export default function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items: notes, status } = useSelector((state) => state.notes);
  const { user } = useSelector((state) => state.auth);

  const [search, setSearch] = useState("");
  const [editingNote, setEditingNote] = useState(null);

  useEffect(() => {
    dispatch(fetchNotes());
  }, [dispatch]);

  const handleSearch = useCallback(
    (value) => {
      setSearch(value);
      dispatch(fetchNotes(value));
    },
    [dispatch]
  );

  const handleSave = (noteData) => {
    if (editingNote) {
      dispatch(updateNote({ id: editingNote._id, noteData }));
      setEditingNote(null);
    } else {
      dispatch(createNote(noteData));
    }
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this note?")) {
      dispatch(deleteNote(id));
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>📝 Note Maker</h1>
        <div className="header-right">
          <span>Hi, {user?.name}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <input
        type="text"
        className="search-bar"
        placeholder="Search notes..."
        value={search}
        onChange={(e) => handleSearch(e.target.value)}
      />

      <NoteForm
        existingNote={editingNote}
        onSave={handleSave}
        onCancel={() => setEditingNote(null)}
      />

      {status === "loading" && <p>Loading notes...</p>}

      <div className="notes-grid">
        {notes.length === 0 && status !== "loading" && (
          <p className="empty-state">No notes yet. Create your first one above!</p>
        )}
        {notes.map((note) => (
          <NoteCard
            key={note._id}
            note={note}
            onEdit={setEditingNote}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}
