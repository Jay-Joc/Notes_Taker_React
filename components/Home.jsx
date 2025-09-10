import { useEffect, useState } from "react";
import { CiSearch } from "react-icons/ci";
import Navbar from "./Navbar";
import Note from "./Note";
import AddNote from "./AddNote";
import NoteDetails from "./NoteDetails";
import UpdateNote from "./UpdateNote";

function Home() {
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

  return (
    <>
      <Navbar setAddNote={setAddNote} />
      <div className="hero">
        <div className="searchWrapper">
          <input id="takeInput" type="text" placeholder="Search..." />
          <button>
            <CiSearch className="search" />
          </button>
        </div>
      </div>
      <div className="noteContainer">
        <Note
          viewCard={setViewNote}
          notes={notes}
          setNotes={setNotes}
          update={updateNote}
          setUpdate={setUpdateNote}
        />
      </div>
      {addNote && (
        <AddNote
          saveNote={saveNote}
          title={title}
          setTitle={setTitle}
          note={note}
          setNote={setNote}
          setAddNote={setAddNote}
        />
      )}
      {viewNote && (
        <NoteDetails
          setViewNote={setViewNote}
          notes={notes}
          setNote={setNote}
        />
      )}
      {updateNote !== null && (
        <UpdateNote
          setUpdate={setUpdateNote}
          updateIndex={updateNote}
          notes={notes}
          setNotes={setNotes}
          title={title}
          setTitle={setTitle}
          note={note}
          setNote={setNote}
        />
      )}
    </>
  );
}

export default Home;
