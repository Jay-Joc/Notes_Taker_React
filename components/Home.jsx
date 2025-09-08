import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import Navbar from "./Navbar";
import Note from "./Note";
import AddNote from "./AddNote";
import NoteDetails from "./NoteDetails";
function Home() {
  return (
    <>
      <Navbar />
      <div className="hero">
        <div className="searchWrapper">
          <input id="takeInput" type="text" placeholder="Search..." />
          <button>
            <CiSearch className="search" />
          </button>
        </div>
      </div>

      <div className="noteContainer">
        <Note />
        <Note />
        <Note />
        <Note />
        <Note />
        <Note />
        <Note />
        <Note />
        <Note />
        <Note />
        <Note />
        <Note />
        <Note />
      </div>
      {/* <AddNote />
      <NoteDetails /> */}
    </>
  );
}

export default Home;
