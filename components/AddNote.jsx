import { GoX } from "react-icons/go";

function AddNote() {
  return (
    <div className="addContainer">
      <div className="note">
        <div className="head">
          <h1>Add Note</h1>
          <GoX  className="remove"/>
        </div>
        <div className="contain">
          <input type="text" placeholder="Title" className="getInput"></input>
          <textarea placeholder="enter your note" className="textArea"></textarea>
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
