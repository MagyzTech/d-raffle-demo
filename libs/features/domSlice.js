import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  signupModal: false,
  forgetPasswordModal: false,
  depositeModal: false,
  fundModal: false,
  withdrawModal: false,
  buyTicketModal: false,
  popup: false,
  authModal: false,
  notificationMessage: "",
  notificationType: "Success",
};

const domSlice = createSlice({
  name: "domStates",
  initialState: initialState,
  reducers: {
    toggleSignUp(state, action) {
      state.signupModal = action.payload;
    },
    toggleForgetPassword(state, action) {
      state.forgetPasswordModal = action.payload;
    },
    toggleDeposite(state, action) {
      state.depositeModal = action.payload;
    },
    toggleFund(state, action) {
      state.fundModal = action.payload;
    },
    toggleAuth(state, action) {
      state.authModal = action.payload;
    },
    toggleWithdraw(state, action) {
      state.withdrawModal = action.payload;
    },
    toggleBuyTicket(state, action) {
      state.buyTicketModal = action.payload;
    },
    togglePopup(state, action) {
      state.popup = action.payload;
    },
    updateNotificationMessage(state, action) {
      state.notificationMessage = action.payload;
    },
    changeNotificationType(state, action) {
      state.notificationType = action.payload;
    },
  },
});

export const {
  toggleSignUp,
  toggleDeposite,
  toggleFund,
  toggleWithdraw,
  toggleBuyTicket,
  togglePopup,
  toggleAuth,
  updateNotificationMessage,
  changeNotificationType,
  toggleForgetPassword
} = domSlice.actions;

export default domSlice.reducer;
