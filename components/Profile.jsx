import {
  ClipboardCheckIcon,
  ClipboardIcon,
  DuplicateIcon,
} from "@heroicons/react/outline";
import { CheckCircleIcon } from "@heroicons/react/solid";
import { useState, useContext, useEffect } from "react";
import copy from "copy-to-clipboard";
import {
  ArrowNarrowDownIcon,
  QuestionMarkCircleIcon,
} from "@heroicons/react/solid";

import { useDispatch, useSelector } from "react-redux";
import { toggleDeposite, toggleFund } from "../libs/features/domSlice";
import { sum } from "../libs/common";
import AuthContext from "../context/AuthContext";
import { useMoney } from "../libs/common";
import Image from "next/image";
import Link from "next/link";
import { VerifiedBadge } from "../libs/common";
export default function MainProfile() {
  const dispatch = useDispatch();
  const { user, avatar, wallet, isVerified } = useContext(AuthContext);

  const [balance, setBalance] = useState(0);
  const [witthdraw, setWitthdraw] = useState(0);
  const [bonus, setBonus] = useState(0);
  const [copied, setCopied] = useState(false);
  const [fullName, setFullName] = useState(
    `${user?.firstName} ${user?.lastName}`
  );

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
    if (wallet) {
      setBalance(wallet?.Main_wallet);
      setWitthdraw(wallet?.Cash_wallet);
      setBonus(wallet?.Bonus_wallet);
    }
  }, [wallet]);

  const sumBalance = sum([balance, witthdraw, bonus]);

  return (
    <>
      <div className="w-full sm:w-[500px] mx-auto bg-[#141f2d] sm:rounded-lg  sm:my-5">
        <div className="flex items-center border-b border-slate-700 py-2 px-4">
          <div className="flex-1">
            <p className="text-[11px] sm:text-[13px]">WALLET ID</p>
            <h4 className="text-[14px] sm:text-lg font-bold">
              {" "}
              {wallet?.accountID}
            </h4>
            <p className="text-[11px] sm:text-[13px]">
              You can send and receive fund using Wallet ID
            </p>
          </div>
          <div className="flex flex-col items-center  ml-3 text-xs sm:text-sm">
            <button
              onClick={handleCopyClick}
              type="button"
              className={`${
                copied ? "bg-green-200 text-green-600" : "bg-slate-600"
              }  flex items-center justify-center  space-x-3 rounded-full w-[30px] h-[30px]`}
            >
              {copied ? (
                <ClipboardCheckIcon width={18} height={18} />
              ) : (
                <ClipboardIcon width={18} height={18} />
              )}
            </button>
            <span className="w-[60px] text-center">
              {copied ? "Copied" : "Copy"}
            </span>
          </div>
        </div>
        <div className="flex items-center px-4 py-2">
          <div className="relative">
            <img
              className="w-[50px] h-[50px] rounded-full"
              src={avatar}
              alt={user?.username}
            />
          </div>
          <div className="flex-1 ml-4">
            <p className="text-[16px]sm:text-[22px] flex items-center">
              {user?.full_name ? user?.full_name : fullName}
              {isVerified && (
                <span className="ml-2 relative">
                  {isVerified && <VerifiedBadge />}
                </span>
              )}
            </p>

            <div className="flex justify-between items-center">
              <p className="text-[14px] text-slate-400">@{user?.username}</p>
              <Link
                href="profile"
                className="text-indigo-500 underline text-sm  font-semibold"
              >
                <span>Edit Account</span>
              </Link>
            </div>
          </div>
        </div>
        <div className="flex flex-col border-t border-slate-700 justify-center items-center px-4 pt-4">
          <p>Account Balance</p>
          <h3 className="text-[20px] font-semibold text-white">
            {useMoney(sumBalance)}
          </h3>
        </div>
        <div className="flex justify-center items-center px-4 py-2">
          <div className="p-4 flex space-x-2 justify-center">
            <button
              onClick={(e) => dispatch(toggleDeposite(true))}
              type="button"
              className="btn btn-md bg-slate-800 transition hover:bg-slate-700 flex items-center"
            >
              Deposite{" "}
              <ArrowNarrowDownIcon className="ml-2" width="15" height="15" />
            </button>
            <button
              onClick={(e) => dispatch(toggleFund(true))}
              type="button"
              className="btn btn-md bg-slate-800 transition hover:bg-slate-700 flex items-center"
            >
              Send{" "}
              <ArrowNarrowDownIcon
                className="ml-2 transform rotate-[-150deg]"
                width="15"
                height="15"
              />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
