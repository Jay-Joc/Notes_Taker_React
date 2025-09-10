import { useContext, useEffect } from "react";
import { GoX } from "react-icons/go";
import Note_Store from "../public/Note_Store";
function UpdateNote() {
  const {
    setUpdateNote,
    updateNote,
    notes,
    title,
    setTitle,
    note,
    setNote,
    Update,
  } = useContext(Note_Store);

  useEffect(() => {
    updateNote !== null && setTitle(notes[updateNote].title);
    setNote(notes[updateNote].body);
  }, [updateNote, notes]);

  return (
    <div className="addContainer">
      <div className="note1">
        <div className="head">
          <h1>Update Note</h1>
          <GoX
            onClick={() => {
              setUpdateNote(null);
            }}
            className="remove"
          />
        </div>
        <div className="contain">
          <input
            type="text"
            placeholder="Title"
            className="getInput"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
            }}
          ></input>
          <textarea
            value={note}
            onChange={(e) => {
              setNote(e.target.value);
            }}
            placeholder="enter your note"
            className="textArea"
          ></textarea>
        </div>

        <div className="btns">
          <button
            className="saveBtn"
            onClick={() => {
              Update();
            }}
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
}

export default UpdateNote;
