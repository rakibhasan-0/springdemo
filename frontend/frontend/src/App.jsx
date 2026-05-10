import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");
  // This is the new "switch" for our visibility
  const [showList, setShowList] = useState(false);

  const fetchNotes = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/notes");
      setNotes(response.data);
    } catch (error) {
      console.error("Error fetching notes:", error);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;

    try {
      await axios.post("http://localhost:8080/api/notes", {
        content: newNote,
      });
      setNewNote("");
      fetchNotes();
      // Optional: Automatically show the list when a new note is added
      setShowList(true);
    } catch (error) {
      console.error("Error adding note:", error);
    }
  };

  return (
    <div className="container">
      <h1>My Note App</h1>

      <form onSubmit={handleSubmit} className="note-form">
        <input
          type="text"
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          placeholder="Write a new note..."
        />
        <button type="submit">Add Note</button>
      </form>

      {/* NEW BUTTON: Toggles between "Show" and "Hide" */}
      <button className="toggle-btn" onClick={() => setShowList(!showList)}>
        {showList ? "Hide Notes" : "Show Saved Notes"}
      </button>

      {/* CONDITIONAL RENDERING: Only shows if showList is true */}
      {showList && (
        <div className="notes-list">
          {notes.length === 0 ? (
            <p>No notes found in database.</p>
          ) : (
            notes.map((note) => (
              <div key={note.id} className="note-card">
                <p>{note.content}</p>
                <small>{new Date(note.createdAt).toLocaleString()}</small>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default App;
