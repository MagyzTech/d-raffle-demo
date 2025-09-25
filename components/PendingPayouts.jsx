import { useContext, useEffect } from "react";
import AuthContext from "../context/AuthContext";
import { useState } from "react";
import PayoutTable from "./PayoutTable";
import { PreLoader } from "../libs/common";
const PendingPayouts = () => {
  const { payouts, isLoading } = useContext(AuthContext);
  const [active, setActive] = useState([]);

  useEffect(() => {
    setActive(payouts?.filter((item) => item.status === "Pending"));
  }, [payouts]);

  return (
    <div className="w-full">
      {isLoading ? <PreLoader /> : <PayoutTable payouts={active} />}
    </div>
  );
};

export default PendingPayouts;
