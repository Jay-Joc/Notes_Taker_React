import { VscColorMode } from "react-icons/vsc";
import { IoMdAddCircleOutline } from "react-icons/io";
import { useContext } from "react";
import Note_Store from "../public/Note_Store";

function Navbar() {
  const { setAddNote } = useContext(Note_Store);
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
