import { useState } from "react";
import "./App.css";
import Home from "../components/Home";
import { NoteProvider } from "../public/Note_Store";

function App() {
  return (
    <NoteProvider>
      <Home />
    </NoteProvider>
  );
}

export default App;
