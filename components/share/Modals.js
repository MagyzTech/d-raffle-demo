import React from "react";
import { useRouter } from "next/router";
import { Join, Login, Update } from "../user";
import Deposit from "../payments/Deposit";
import Modal from "./Modal";
import BuyTicketComponent from './../BuyTicketComponent';
const Modals = () => {
  const router = useRouter();
  return (
    <>
      {router.query.page === "login" && (
        <Modal title="Login" size="small">
          <Login />
        </Modal>
      )}
      {router.query.page === "register" && (
        <Modal title="Register" size="medium">
          <Join />
        </Modal>
      )}
      {router.query.v === "update" && (
        <Modal title="Update Account Details" size="medium">
          <Update />
        </Modal>
      )}
      {router.query.page === "deposit" && (
        <Modal title="Deposit" size="full">
          <Deposit />
        </Modal>
      )}

      {/* buy tickets */}
      {router.query.page === "ticket" && (
        <BuyTicketComponent />
      )}
    </>
  );
};

export default Modals;
