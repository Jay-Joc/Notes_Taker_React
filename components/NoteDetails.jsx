import { FaArrowLeft } from "react-icons/fa";
import { useContext } from "react";
import Note_Store from "../Store/Note_Store";

function NoteDetails() {
  const { setViewNote, noteSelected } = useContext(Note_Store);
  return (
    <>
      <div className="noteDetails">
        <div className="details">
          <FaArrowLeft
            onClick={() => {
              setViewNote(false);
            }}
            className="arrow"
          />
          <div className="detail">
            <h1>Note Details</h1>
          </div>
          <div className="titleDetails">
            <h1 className="viewTitle">{noteSelected.title}</h1>
            <p>{noteSelected.body}</p>
            <span>{new Date().toDateString()}</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default NoteDetails;
