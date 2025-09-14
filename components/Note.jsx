import { FaRegEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { useContext } from "react";
import Note_Store from "../Store/Note_Store";

function Note() {
  const { setViewNote, notes, setNotes, setUpdateNote } =
    useContext(Note_Store);
  const deleteNote = (index) => {
    const newNotes = notes.filter((_, noteIndex) => index !== noteIndex);
    setNotes(newNotes);
  };

  return (
    <>
      {notes.map((data, index) => (
        <div
          key={index}
          className="cardContainer"
          onClick={() => {
            // is also working when i am clicking on updatenote logo
            setViewNote(true);
            e.stopPropagation();
          }}
        >
          <div>
            <div className="titleContainer">
              <h1 className="title">{data.title}</h1>
            </div>

            <div className="cardBody">
              <p>{data.body}</p>
            </div>
            <span
              className="read"
              onClick={() => {
                setViewNote(true);
                e.stopPropagation();
              }}
            >
              read more
            </span>
            <div className="cardFooter">
              <span className="time">{new Date().toDateString()}</span>
              <div className="cardFuncions">
                <button
                  className="edit"
                  onClick={(e) => {
                    setUpdateNote(index);
                    e.stopPropagation();
                  }}
                >
                  <FaRegEdit />
                </button>
                <button
                  className="delete"
                  onClick={(e) => {
                    deleteNote(index);
                    e.stopPropagation();
                  }}
                >
                  <MdDelete />
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}

export default Note;
