import { createContext } from "react";
import { useState } from "react";
const Note_Store = createContext();

export const NoteProvider = ({ children }) => {
  const [addNote, setAddNote] = useState(false);
  const [viewNote, setViewNote] = useState(false);
  const [updateNote, setUpdateNote] = useState(null);
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");

  const saveNote = () => {
    if (!title?.trim() || !note?.trim()) return;
    const data = [...notes, { title: title, body: note }];
    setNotes(data);
    setTitle("");
    setNote("");
    setAddNote(false);
  };

  const Update = () => {
    const noteBefore = [...notes];
    noteBefore[updateNote] = { title: title, body: note };
    setNotes(noteBefore);
    setUpdateNote(null); //it will close the update model
    setTitle("");
    setNote("");
  };

  const clear = () => {
    setTitle("");
    setNote("");
  };

  return (
    <Note_Store.Provider
      value={{
        addNote,
        saveNote,
        setAddNote,
        viewNote,
        setViewNote,
        updateNote,
        setUpdateNote,
        notes,
        setNotes,
        title,
        setTitle,
        note,
        setNote,
        Update,
        clear,
      }}
    >
      {children}
    </Note_Store.Provider>
  );
};

export default Note_Store;
