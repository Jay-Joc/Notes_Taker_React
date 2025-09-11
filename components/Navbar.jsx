import { VscColorMode } from "react-icons/vsc";
import { IoMdAddCircleOutline } from "react-icons/io";
import { useContext, useState } from "react";
import Note_Store from "../public/Note_Store";

function Navbar() {
  const { setAddNote, colorHover, setColorHover, colorPalette, handleMode } =
    useContext(Note_Store);

  return (
    <div className="navbar">
      <h1>Notes</h1>
      <div className="mode">
        {colorHover ? (
          <div className="darkMode">
            {colorPalette.map((palette) => {
              return (
                <span
                  key={palette.id}
                  id={palette.id}
                  onClick={(e) => {
                    handleMode(palette);
                  }}
                  className={`palette ${palette.colorName}`}
                ></span>
              );
            })}
          </div>
        ) : (
          ""
        )}

        <VscColorMode
          className="icons dark"
          onClick={() => {
            setColorHover(!colorHover);
          }}
        />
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
