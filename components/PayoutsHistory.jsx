import PayoutTable from "./PayoutTable";
import { useContext, useEffect } from "react";
import AuthContext from "../context/AuthContext";
import { useState } from "react";
import { PreLoader } from "../libs/common";
const PayoutHistory = () => {
  const { payouts, isLoading } = useContext(AuthContext);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    setHistory(payouts?.filter((item) => item.status !== "Pending"));
  }, [payouts]);

  return (
    <div className="w-full">
      {isLoading ? (
        <PreLoader />
      ) : (
        <PayoutTable isPaid={true} payouts={history} />
      )}
    </div>
  );
};

export default PayoutHistory;
