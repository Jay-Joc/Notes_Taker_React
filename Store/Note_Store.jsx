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
      }}
    >
      {children}
    </Note_Store.Provider>
  );
};

export default Note_Store;
