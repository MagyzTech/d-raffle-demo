import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  quantity: 1,
  data: [],
};

const ticketSlice = createSlice({
  name: "tickets",
  initialState: initialState,
  reducers: {
    updateQuantity(state, action) {
      state.quantity = action.payload;
    },
    // removeUser(state) {
    //   state.data = initialState;
    // },

    // updateUser(state, action) {
    //   state.data = action.payload;
    // },
  },
});

export const { updateQuantity } = ticketSlice.actions;

export default ticketSlice.reducer;
