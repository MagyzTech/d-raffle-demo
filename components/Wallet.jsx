import { DuplicateIcon } from "@heroicons/react/outline";
import {
  CreditCardIcon,
  ArrowNarrowDownIcon,
  QuestionMarkCircleIcon,
} from "@heroicons/react/solid";
import { useContext, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import AuthContext from "../context/AuthContext";
import {
  toggleFund,
  toggleWithdraw,
} from "../libs/features/domSlice";
import NavLinks from "./NavLnks";
import copy from "copy-to-clipboard";
import { useMoney } from "../libs/common";
import ReactTooltip from "react-tooltip";
import Link from "next/link";

const remainingDays = (date) => {
  const days = new Date(date).getTime() - new Date().getTime();
  const remainingDays = days / (1000 * 3600 * 24);
  return remainingDays.toFixed(0);
};

const Wallet = () => {
  const dispatch = useDispatch();

  const { wallet:serverWallet } = useContext(AuthContext);

  const [wallet, setWallet] = useState(null);
  const [copied, setCopied] = useState(false);
  const [balance, setBalance] = useState(0);
  const [witthdraw, setWitthdraw] = useState(0);
  const [bonus, setBonus] = useState(0);

  const calculateBarPercentage = () => {
    const days =
      new Date(wallet?.remainingDays).getTime() - new Date().getTime();
    const remainingDays = days / (1000 * 3600 * 24);

    const percentage = Math.round((remainingDays.toFixed(4) * 100) / 3);
    return percentage;
  };

  const barBackground = () => {
    const percentage = calculateBarPercentage();
    if (percentage >= 50) return "bg-green-600";
    if (percentage <= 10) return "bg-red-600";
    else return "bg-red-600";
  };

  const handleCopyClick = async () => {
    try {
      copy(wallet?.accountID);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 1500);
    } catch (error) {
      console.log(err);
    }
  };

  useEffect(() => {
    setWallet(serverWallet)
  }, [serverWallet]);

  useEffect(() => {
    if (wallet) {
      setBalance(useMoney(wallet?.Main_wallet));
      setWitthdraw(useMoney(wallet?.Cash_wallet));
      setBonus(useMoney(wallet?.Bonus_wallet));
    }
  }, [wallet]);

  const SkeletonLoader = ()=> (
    <div className="flex items-center mb-5">
      <div className="w-[40px] h-[40px] rounded-full bg-slate-700"></div>
      <div className="pl-3 flex-1 flex flex-col space-y-2 relative">
        <span className="h-[12px] w-[40%] bg-slate-700 rounded"></span>
        <span className="h-[16px] w-[60%] bg-slate-600 rounded"></span>
      </div>
    </div>
  )

  return (
    <div>
      <div className="mb-3 hash w-full relative flex items-center overflow-hidden">
        <div className="flex relative items-center space-x-2 flex-1">
          <div className="text-[13px] font-semibold">WALLET ID:</div>
          <button data-tip="Send and receive fund using Wallet ID">
            <QuestionMarkCircleIcon width={20} height={20} color="pink" />
          </button>
          <span className="flex-1"> {wallet?.accountID}</span>
        </div>

        <button
          onClick={handleCopyClick}
          type="button"
          className={`${
            copied ? "border-green-200 text-green-600" : "border-gray-800"
          } text-xs sm:text-sm inline-flex ml-3 items-center  space-x-3 rounded border  py-1 px-2`}
        >
          <DuplicateIcon width={15} height={15} />
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <ReactTooltip />
      <div className="rounded-lg border bg-[#2b3441] border-slate-700 mb-10">
        <div className="flex flex-col p-3 space-y-5">
          {!wallet || wallet === {}  ? (
            <div className="mt-5">
              <SkeletonLoader />
              <SkeletonLoader />
              <SkeletonLoader />
            </div>
          ) :(
            <>
          {/* Total balaance */}
          <div className="flex">
            <div className="bg-white/10 rounded-[40px] flex w-[40px] h-[40px] justify-center items-center">
              <CreditCardIcon width="30" height="30" color="#03A9F4" />
            </div>
            <div className="flex-1 ml-3">
              <h5 className="font-semibold text-[13px]">Total Balance</h5>
              <h3 className="font-bold text-[1rem] text-white text-lg truncate">
                {balance}
              </h3>
            </div>
          </div>

          {/* withdrawable balaance */}
          
          <div className="flex">
            <div className="bg-white/10 rounded-[40px] flex w-[40px] h-[40px] justify-center items-center">
              <CreditCardIcon width="30" height="30" color="#62ca66" />
            </div>
            <div className="flex-1 ml-3 flex-col">
              <div className="flex-1">
                <h5 className="font-semibold text-[13px]">Cash Balance</h5>
                <h3 className="font-bold text-[1rem] text-white text-lg truncate">
                  {witthdraw}
                </h3>
              </div>
              <div className="mt-2">
                <button
                  type="button"
                  onClick={(e) => dispatch(toggleWithdraw(true))}
                  className="btn btn-secondary btn-sm w-[100px]"
                >
                  Withdraw
                </button>
              </div>
            </div>
          </div>

          {/* Bonus balaance */}
          <div className="flex">
            <div className="bg-white/10 rounded-[40px] flex w-[40px] h-[40px] justify-center items-center">
              <CreditCardIcon width="30" height="30" color="#be4c89" />
            </div>
            <div className="flex-1 ml-3">
              <h5 className="font-semibold text-[13px]">Bonus Balance</h5>
              <h3 className="font-bold text-[1rem] text-white text-lg truncate">
                {bonus}
              </h3>
              {wallet?.hasBonus && (
                <div className="mb-4">
                  <p className="text-[12px] leading-[20px]">
                    Your Promo bonus expires in{" "}
                    {remainingDays(wallet?.remainingDays)} days.
                  </p>
                  <div className="relative w-full h-[4px] rounded-lg bg-slate-300 overflow-hidden">
                    <span
                      className={`absolute h-full ${barBackground()} max-w-[100]`}
                      style={{ width: `${calculateBarPercentage()}%` }}
                    ></span>
                  </div>
                </div>
              )}

              <p className="text-xs p-3 bg-slate-900 text-slate-300 rounded-md mt-2">
                <span className="block">
                  You get ₦100 as a bonus when you refer a friend, and 10% of every referal first deposit.
                </span>
              </p>
            </div>
          </div>
            </>
          )}
          
         
        </div>
        <div className="border-t border-gray-600 p-4 flex space-x-2 w-full">
          <Link
            href="/?page=deposit"
            as={`/deposit`}
            className="btn btn-md bg-black/20 hover:bg-black/40 transition hover:shadow-md flex items-center"
          >
            <span> Deposit </span>
            <ArrowNarrowDownIcon className="ml-2" width="15" height="15" />
          </Link>
          <button
            type="button"
            className="btn btn-md bg-black/20 hover:bg-black/40 transition hover:shadow-md flex items-center"
            onClick={(e) => dispatch(toggleFund(true))}
          >
            <span>Send</span>
            <ArrowNarrowDownIcon
              className="ml-2"
              width="15"
              height="15"
              style={{ alignItems: "center", transform: "rotate(-150deg)" }}
            />
          </button>
        </div>
      </div>

      <div className="-ml-3">
        <NavLinks />
      </div>
    </div>
  );
};

export default Wallet;
