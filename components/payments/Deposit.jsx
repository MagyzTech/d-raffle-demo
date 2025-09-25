import React from "react";
import { useAuthContext } from "../../context/AuthContext";
import Method from "./Method";
import Options from "./Options";

const Deposit = () => {
  const { selectedMethod, method } = useAuthContext();
  return (
    <div className="w-full p-4 lg:max-w-[800px] mx-auto">
      {/* step one */}
      {/* if no selected method shoe Method */}
      {!selectedMethod && <Method />}

      {/* step two */}
      {/* if method show options */}
      {selectedMethod && <Options />}
    </div>
  );
};

export default Deposit;
