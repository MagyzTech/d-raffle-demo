import { CreditCardIcon } from "@heroicons/react/solid";
import { useContext } from "react";
import { useDispatch } from "react-redux";
import AuthContext from "../context/AuthContext";
import { toggleWithdraw } from "../libs/features/domSlice";
import { useMoney } from "../libs/common";

const Wallets = () => {
  const dispatch = useDispatch();
  const { wallet } = useContext(AuthContext);
  return (
    <div className="grid w-full gap-4 sm:grid-cols-3 p-4">
      {/* deposit balance */}
      <div className="border border-gray-600 rounded-lg px-3 py-6 bg-gray-800">
        <div className="flex items-center">
          <div className="bg-white/10 rounded-[40px] flex w-[40px] h-[40px] justify-center items-center">
            <CreditCardIcon width="30" height="30" color="#03A9F4" />
          </div>
          <div className="flex-1 flex items-center ml-3">
            <div className="flex-1">
              <h5 className="font-semibold text-[13px]">Deposit Balance</h5>
              <h3 className="font-semibold text-[16px] text-white text-lg">
                {useMoney(wallet?.Main_wallet)}
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* withdrawable balance */}
      <div className="border border-gray-600 rounded-lg px-3 py-6 bg-gray-800">
        <div className="flex items-center">
          <div className="bg-white/10 rounded-[40px] flex w-[40px] h-[40px] justify-center items-center">
            <CreditCardIcon width="30" height="30" color="#62ca66" />
          </div>
          <div className="flex-1 flex items-center ml-3">
            <div className="flex-1">
              <h5 className="font-semibold text-[13px]">Cash Balance</h5>
              <h3 className="font-semibold text-[16px] text-white text-lg">
                {useMoney(wallet?.Cash_wallet)}
              </h3>
            </div>
            <div className="ml-2">
              <button
                type="button"
                onClick={(e) => dispatch(toggleWithdraw(true))}
                className="btn btn-secondary btn-sm"
              >
                Withdraw
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* bonus balance */}
      <div className="border border-gray-700 rounded-lg px-3 py-6 bg-gray-800">
        <div className="flex items-center">
          <div className="bg-white/10 rounded-[40px] flex w-[40px] h-[40px] justify-center items-center">
            <CreditCardIcon width="30" height="30" color="#be4c89" />
          </div>
          <div className="flex-1 ml-3">
            <h5 className="font-semibold text-[13px]">Bonus Balance</h5>
            <h3 className="font-semibold text-[16px] text-white text-lg">
              {useMoney(wallet?.Bonus_wallet)}
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wallets;
