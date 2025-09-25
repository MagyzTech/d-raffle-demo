import { useState, useEffect } from "react";
import WithAuth from "../libs/configRoute/withAuth";
import { useRouter } from "next/router";
import Layout from "../components/Layout";
import Deposit from "../components/payments/Deposit";
import Modal from "../components/share/Modal";

const DepositPage = () => {
  return (
    <Layout title="Deposit | D-Raffles">
      <Modal title="Deposit" size="full">
        <Deposit />
      </Modal>
    </Layout>
  );
};

export default WithAuth(DepositPage);
