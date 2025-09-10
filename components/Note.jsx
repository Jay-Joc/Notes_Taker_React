import { FaRegEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import AddNote from "./AddNote";

function Note({ viewCard, notes, setNotes, setUpdate }) {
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
            viewCard(true);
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
                viewCard(true);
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
                    setUpdate(index);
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
