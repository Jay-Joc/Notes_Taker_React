import { FaRegEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

function Note({ viewCard }) {
  return (
    <div
      className="cardContainer"
      onClick={() => {
        viewCard(true);
      }}
    >
      <div className="titleContainer">
        <h1 className="title">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Est, dicta.
        </h1>
      </div>

      <div className="cardBody">
        <p>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Suscipit
          nobis distinctio repellendus obcaecati sit? Autem ducimus obcaecati
          aspernatur maxime inventore?
        </p>
      </div>
      <span
        className="read"
        onClick={() => {
          viewCard(true);
        }}
      >
        read more
      </span>
      <div className="cardFooter">
        <span className="time">{new Date().toDateString()}</span>
        <div className="cardFuncions">
          <button className="edit">
            <FaRegEdit />
          </button>
          <button className="delete">
            <MdDelete />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Note;
