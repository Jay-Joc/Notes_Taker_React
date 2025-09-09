import { GoX } from "react-icons/go";

function AddNote({ setAddNote }) {
  return (
    <div
      // onClick={() => {
      //   setAddNote("true");
      // }}
      className="addContainer"
    >
      <div className="note">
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
          <input type="text" placeholder="Title" className="getInput"></input>
          <textarea
            placeholder="enter your note"
            className="textArea"
          ></textarea>
        </div>

        <div className="btns">
          <button className="clearBtn">clear</button>
          <button className="saveBtn">save</button>
        </div>
      </div>
    </div>
  );
}

export default AddNote;
