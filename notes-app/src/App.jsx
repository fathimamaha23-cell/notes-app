import { useState } from "react";
import "./App.css";

function App() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState("");

  const addNote = () => {
    if (note.trim() === "") return;

    setNotes(prev => [...prev, note]);
    setNote("");
  };
  const deleteNote = (indexToDelete) => {
  setNotes(notes.filter((_, index) => index !== indexToDelete));
  };
  
  const startEdit = (index) => {
  setEditIndex(index);
  setEditText(notes[index]);
};
const saveEdit = () => {
  const updatedNotes = [...notes];
  updatedNotes[editIndex] = editText;

  setNotes(updatedNotes);
  setEditIndex(null);
  setEditText("");
};
const cancelEdit = () => {
  setEditIndex(null);
  setEditText("");
};
  return (
    <div style={{ padding: "20px" }}>
      <h1 className="title">
  📝 My Notes App
</h1>
      <input
  className="input-box"
  type="text"
  placeholder="Write a note..."
  value={note}
  onChange={(e) => setNote(e.target.value)}
/>

     <button className="add-btn" onClick={addNote}>
  Add Note
</button>

      <div style={{ marginTop: "20px" }}>
        {notes.map((item, index) => (
  <div key={index} className="note-card">
        <div>
  {editIndex === index ? (
  <input
    className="edit-input"
    value={editText}
    onChange={(e) => setEditText(e.target.value)}
  />
) : (
  <span>{item}</span>
)}
</div>

<div
  style={{
    display: "flex",
    gap: "3px",
  }}
>
  {editIndex === index ? (
  <>
    <button className="save-btn" onClick={saveEdit}>Save</button>
    <button className="cancel-btn" onClick={cancelEdit}>Cancel</button>
  </>
) : (
  <>
    <button
      onClick={() => startEdit(index)}
      style={{
        padding: "5px 8px",
        border: "none",
        borderRadius: "10px",
        background: "#87ceeb",
        color: "black",
        cursor: "pointer",
      }}
    >
      Edit
    </button>

    <button
      onClick={() => deleteNote(index)}
      style={{
        padding: "5px 8px",
        border: "none",
        borderRadius: "10px",
        background: "#ff6b6b",
        color: "white",
        cursor: "pointer",
      }}
    >
      Delete
    </button>
  </>
)}
</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;