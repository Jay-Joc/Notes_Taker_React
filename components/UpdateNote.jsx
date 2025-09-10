import { useEffect } from "react";
import { GoX } from "react-icons/go";
function UpdateNote({
  setUpdate,
  updateIndex,
  notes,
  setNotes,
  title,
  setTitle,
  note,
  setNote,
}) {
  const Update = () => {
    const noteBefore = [...notes];
    noteBefore[updateIndex] = { title: title, body: note };
    setNotes(noteBefore);
    setUpdate(null);  //it will close the update model
    setTitle("");
    setNote("");
  };

  useEffect(() => {
    updateIndex !== null && setTitle(notes[updateIndex].title);
    setNote(notes[updateIndex].body);
  }, [updateIndex, notes]);

  return (
    <div className="addContainer">
      <div className="note1">
        <div className="head">
          <h1>Update Note</h1>
          <GoX
            onClick={() => {
              setUpdate(null);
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
