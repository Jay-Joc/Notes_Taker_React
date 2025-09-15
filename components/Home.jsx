import { useEffect, useState } from "react";
import { CiSearch } from "react-icons/ci";
import Navbar from "./Navbar";
import Note from "./Note";
import AddNote from "./AddNote";
import NoteDetails from "./NoteDetails";
import UpdateNote from "./UpdateNote";
import Note_Store from "../Store/Note_Store";
import { useContext } from "react";

function Home() {
  const { addNote, updateNote, viewNote, search, setSearch, filterNotes } =
    useContext(Note_Store);
  console.log(search);

  return (
    <>
      <Navbar />
      <div className="hero">
        <div className="searchWrapper">
          <input
            id="takeInput"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
            }}
            type="text"
            placeholder="Search..."
          />
          <button>
            <CiSearch className="search" />
          </button>
        </div>
      </div>
      <div className="noteContainer">
        <Note />
      </div>
      {addNote && <AddNote />}
      {viewNote && <NoteDetails />}
      {updateNote !== null && <UpdateNote />}
    </>
  );
}

export default Home;
