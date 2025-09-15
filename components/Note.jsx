import { FaRegEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { useContext } from "react";
import Note_Store from "../Store/Note_Store";

function Note() {
  const { setViewNote, setUpdateNote, deleteNote, setNoteSelected, Notes } =
    useContext(Note_Store);

  return (
    <>
      {Notes.map((data) => (
        <div
          key={data.id}
          className="cardContainer"
          onClick={(e) => {
            setViewNote(true);
            setNoteSelected(data);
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
              onClick={(e) => {
                setViewNote(true);
                e.stopPropagation();
                setNoteSelected(data);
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
                    setUpdateNote(data.id);
                    e.stopPropagation();
                  }}
                >
                  <FaRegEdit />
                </button>
                <button
                  className="delete"
                  onClick={(e) => {
                    deleteNote(data.id);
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
