import { FaArrowLeft } from "react-icons/fa";

function NoteDetails({ setViewNote }) {
  return (
    <div className="noteDetails">
      <div className="details">
        <div className="detail">
          <FaArrowLeft
            onClick={() => {
              setViewNote(false);
            }}
            className="arrow"
          />
          <h1>Note Details</h1>
        </div>
        <div className="titleDetails">
          <h1 className="viewTitle">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Inventore,
            veniam.
          </h1>
          <span>{new Date().toDateString()}</span>
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eaque
            nostrum dolor optio quas esse? Eligendi nihil quod odio numquam
            aspernatur?
          </p>
        </div>
      </div>
    </div>
  );
}

export default NoteDetails;
