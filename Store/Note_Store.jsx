import { createContext } from "react";
import { useState, useEffect } from "react";
const Note_Store = createContext();

export const NoteProvider = ({ children }) => {
  const [addNote, setAddNote] = useState(false);
  const [viewNote, setViewNote] = useState(false);
  const [updateNote, setUpdateNote] = useState(null);
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [colorHover, setColorHover] = useState(false);
  const [colorMode, setColorMode] = useState("");
  const [search, setSearch] = useState("");
  const [noteSelected, setNoteSelected] = useState(null);

  const saveNote = () => {
    if (!title?.trim() || !note?.trim()) return;
    const data = [...notes, { id: Date.now(), title: title, body: note }];
    setNotes(data);
    setTitle("");
    setNote("");
    setAddNote(false);
  };

  const Update = () => {
    const updateNotes = notes.map((data) =>
      data.id === updateNote ? { ...data, title: title, body: note } : data
    );
    setNotes(updateNotes);
    setUpdateNote(null); //it will close the update model
    setTitle("");
    setNote("");
  };

  const clear = () => {
    setTitle("");
    setNote("");
  };

  const handleMode = (palette) => {
    setColorMode(palette.color);
  };

  useEffect(() => {
    document.body.style.backgroundColor = colorMode;
  }, [colorMode]);

  const colorPalette = [
    {
      id: 1,
      color: "#121212",
      colorName: "color1",
    },
    {
      id: 2,
      color: "#299dc7",
      colorName: "color2",
    },
    {
      id: 3,
      color: "rgba(59, 12, 117, 0.98)",
      colorName: "color3",
    },
    {
      id: 4,
      color: "#a663c3",
      colorName: "color4",
    },
  ];

  const deleteNote = (id) => {
    const newNotes = notes.filter((note) => id !== note.id);
    setNotes(newNotes);
  };

  const filterNotes = () =>
    notes.filter(
      (filterNote) =>
        filterNote.title.toLowerCase().includes(search.toLowerCase()) ||
        filterNote.body.toLowerCase().includes(search.toLowerCase())
    );

  const hasSearched = search.trim().length > 0;
  const Notes = hasSearched ? filterNotes() : notes;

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
        colorHover,
        setColorHover,
        colorPalette,
        colorMode,
        setColorMode,
        handleMode,
        search,
        setSearch,
        filterNotes,
        deleteNote,
        Notes,
        noteSelected,
        setNoteSelected,
      }}
    >
      {children}
    </Note_Store.Provider>
  );
};

export default Note_Store;
