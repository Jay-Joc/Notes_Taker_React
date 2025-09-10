import { FaArrowLeft } from "react-icons/fa";

function NoteDetails({ setViewNote, notes }) {
  return (
    <>
      {notes.map((data, index) => (
        <div className="noteDetails" key={index}>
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
              <h1 className="viewTitle">{data.title}</h1>
              <p>{data.body}</p>
              <span>{new Date().toDateString()}</span>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}

export default NoteDetails;
