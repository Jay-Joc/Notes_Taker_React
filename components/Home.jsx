import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import Navbar from "./Navbar";
import Note from "./Note";
import AddNote from "./AddNote";
import NoteDetails from "./NoteDetails";
function Home() {
  const [addNote, setAddNote] = useState(false);
  const [viewNote, setViewNote] = useState(false);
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
        <Note viewCard={setViewNote} />
      </div>
      {addNote && <AddNote setAddNote={setAddNote} />}
      {viewNote && <NoteDetails setViewNote={setViewNote} />}
    </>
  );
}

export default Home;
