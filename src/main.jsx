import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import App from "./App.jsx";
import "./assets/css/Note.css";
import "./App.css";
import "./assets/css/AddNote.css";
import "./assets/css/NoteDetails.css";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
