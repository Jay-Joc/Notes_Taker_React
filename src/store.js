import { configureStore } from "@reduxjs/toolkit";
import reduxReducer from "./redux/reduxSlice";
export const store = configureStore({
  reducer: {
    redux: reduxReducer,
  },
});
