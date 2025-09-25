import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  data: [],
  wallet: [],
};

const userSlice = createSlice({
  name: "user",
  initialState: initialState,
  reducers: {
    addUser(state, action) {
      state.data = action.payload;
    },
    removeUser(state) {
      state.data = initialState;
    },
    updateWallet(state, action) {
      state.wallet = action.payload;
    },
  },
});

export const { addUser, removeUser, updateWallet } = userSlice.actions;

export default userSlice.reducer;
