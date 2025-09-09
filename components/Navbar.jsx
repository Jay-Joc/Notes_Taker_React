import { VscColorMode } from "react-icons/vsc";
import { IoMdAddCircleOutline } from "react-icons/io";

function Navbar({ setAddNote }) {
  return (
    <div className="navbar">
      <h1>Notes</h1>
      <div className="mode">
        <VscColorMode className="icons" />
        <IoMdAddCircleOutline
          className="icons"
          onClick={() => {
            setAddNote(true);
          }}
        />
      </div>
    </div>
  );
}

export default Navbar;
