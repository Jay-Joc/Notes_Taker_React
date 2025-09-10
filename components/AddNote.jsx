import { useContext } from "react";
import { GoX } from "react-icons/go";
import Note_Store from "../public/Note_Store";
function AddNote() {
  const { setAddNote, saveNote, title, note, setTitle, setNote } =
    useContext(Note_Store);

  console.log(title, " " + note);
  const clear = () => {
    setTitle("");
    setNote("");
  };
  return (
    <div
      // onClick={() => {
      //   setAddNote(false);
      // }}
      className="addContainer"
    >
      <div className="note1">
        <div className="head">
          <h1>Add Note</h1>
          <GoX
            onClick={() => {
              setAddNote(false);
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
            className="clearBtn"
            onClick={() => {
              clear();
            }}
          >
            clear
          </button>
          <button
            className="saveBtn"
            onClick={() => {
              saveNote();
            }}
          >
            save
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddNote;
