import { VscColorMode } from "react-icons/vsc";
import { IoMdAddCircleOutline } from "react-icons/io";

function Navbar() {
  return (
    <div className="navbar">
      <h1>Notes</h1>
      <div className="mode">
        <VscColorMode className="icons" />
        <IoMdAddCircleOutline className="icons" />
      </div>
    </div>
  );
}

export default Navbar;
