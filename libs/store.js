import { configureStore } from "@reduxjs/toolkit";
import { combineReducers } from "redux";
import userReducer from "./features/userSlice";
import domReducer from "./features/domSlice";
import ticketsReducer from "./features/ticketSlice";
import { userApi } from "./services/userGetApi";

const reducer = combineReducers({
  user: userReducer,
  domStates: domReducer,
  tickets: ticketsReducer,
  // [userApi.reducerPath]: userApi.reducer,
});

const store = configureStore({
  reducer,
});

export default store;
