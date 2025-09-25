import React, { useEffect } from "react";
import { useAuthContext } from "../../context/AuthContext";
import CreateDVA from "./CreateDVA";
import DVADetails from "./DVADetails";

const DVAPayment = () => {
  const { get_user_dedicated_visual_account, dva, dvaLoading } =
    useAuthContext();

  useEffect(() => {
    const _getDva = async () => {
      await get_user_dedicated_visual_account();
    };
    if (!dva) _getDva();
  }, [dva]);

  return (
    <>
      {dvaLoading ? (
        <div className="h-[200px] grid place-content-center">
          <p className="text-slate-400 text-center">Please wait...</p>
        </div>
      ) : dva ? (
        <DVADetails />
      ) : (
        <CreateDVA inComponent={false} />
      )}
    </>
  );
};

export default DVAPayment;
