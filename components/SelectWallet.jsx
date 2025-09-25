import { CheckCircleIcon } from "@heroicons/react/solid";
import React, { useEffect, useState, useMemo, useRef } from "react";
import { useAuthContext } from "../context/AuthContext";
import { useMoney } from "../libs/common";

export const SelectWallet = () => {
  const {
    setSelectedWallet,
    seletedWallet,
    wallet: severWallet = [],
  } = useAuthContext();

  const [wallet, setWallet] = useState(null);
  const [allWallets, setAllWallets] = useState(null);
  const [show, setShow] = useState(false);
  const walletREF = useRef();

  useMemo(() => {
    setWallet(severWallet);
  }, [severWallet]);

  useEffect(() => {
    const checkIfClickedOutside = (e) => {
      if (show && walletREF.current && !walletREF.current.contains(e.target)) {
        setShow(false);
      }
    };

    document.addEventListener("mousedown", checkIfClickedOutside);
    return () => {
      // Cleanup the event listener
      document.removeEventListener("mousedown", checkIfClickedOutside);
    };
  }, [show]);

  useEffect(() => {
    if (wallet) {
      // set selected wallet
      if (wallet?.Bonus_wallet > wallet?.Main_wallet) {
        setSelectedWallet({
          amount: wallet?.Bonus_wallet || 0,
          title: "Bonus Wallet",
          wallet: "Bonus_wallet",
        });
      } else if (wallet?.Bonus_wallet === 0 && wallet?.Main_wallet === 0) {
        setSelectedWallet({
          amount: wallet?.Main_wallet || 0,
          title: "Deposit Wallet",
          wallet: "Main_wallet",
        });
      } else {
        setSelectedWallet({
          amount: wallet?.Main_wallet || 0,
          title: "Deposit Wallet",
          wallet: "Main_wallet",
        });
      }

      // set wallet list
      setAllWallets([
        {
          amount: wallet?.Main_wallet,
          title: "Deposit Wallet",
          wallet: "Main_wallet",
        },
        {
          amount: wallet?.Cash_wallet,
          title: "Withdraw Wallet",
          wallet: "Cash_wallet",
        },
        {
          amount: wallet?.Bonus_wallet,
          title: "Bonus Wallet",
          wallet: "Bonus_wallet",
        },
      ]);
    }
  }, [wallet]);

  const handleSelectWallet = (slected) => {
    if (slected) {
      setSelectedWallet(slected);
      setShow((show) => !show);
    }
  };

  const WalletItem = (item) => {
    return (
      <button type="button" className="px-[10px] py-[15px] flex items-center transition hover:bg-slate-50 border-t border-slate-100 w-full text-left" onClick={() => handleSelectWallet(item)}>
        <div className="flex-1">
          <h4 className="sm:text-[16px] leading-[28px] font-semibold">
            {useMoney(item?.amount || 0)}
          </h4>
          <p className="text-slate-500 text-[13px] leading-[20px] font-semibold">
            {item?.title}
          </p>
        </div>
        {seletedWallet?.title === item?.title ? (
          <div className="flex text-[#5328d7] font-semibold items-center justify-end space-x-2">
            <span>Selected</span>
            <CheckCircleIcon width={15} height={15} />
          </div>
        ) : (
          <div
            
            className="text-sm border border-slate-300 py-2 px-4 rounded-lg bg-white hover:text-[#5328d7]"
           
          >
            <span>Select</span>
          </div>
        )}
      </button>
    );
  };

  return (
    <div className="relative sm:w-[380px] w-full">
      <button
        type="button"
        onClick={() => setShow((show) => !show)}
        className="flex flex-col text-left w-full cursor-pointer px-4 border-2 border-slate-300 rounded-[7px]"
      >
        <div className="py-2 w-full">
          {wallet && seletedWallet !== {} ? (
            <div>
              <h2 className="font-semibold text-[#5328d7] text-[22px] sm:text-[25px] leading-[32px] sm:leading-[38px]">
                {useMoney(seletedWallet?.amount || 0)}
              </h2>
              <div className="flex items-center justify-between w-full">
                <p className="text-[#6E6D6F] text-sm font-semibold flex-1">
                  {seletedWallet?.title}
                </p>
                <span className="w-[30px] h-[30px] rounded-full transition-all hover:bg-slate-100 flex justify-center items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18.307"
                    height="9.153"
                    viewBox="0 0 18.307 9.153"
                  >
                    <path
                      id="Icon_ionic-md-arrow-dropdown"
                      data-name="Icon ionic-md-arrow-dropdown"
                      d="M9,13.5l9.153,9.153L27.307,13.5Z"
                      transform="translate(-9 -13.5)"
                      fill="#5328d7"
                    />
                  </svg>
                </span>
              </div>
            </div>
          ) : (
            <div className="flex flex-col w-full">
              <span className="h-[22px] sm:h-[25px] rounded-sm bg-slate-400 w-[60%] mb-[7px]"></span>
              <div className="flex justify-between items-center">
                <span className="h-[16px] rounded-sm bg-slate-300 w-[100px]"></span>
                <span className="h-[16px] rounded-full bg-slate-200 w-[16px]"></span>
              </div>
            </div>
          )}
        </div>
      </button>
      {allWallets && show && (
        <div
          ref={walletREF}
          className="absolute w-full z-10 bg-white rounded shadow-lg top-[45px] left-0 min-h-[80px] pb-[30px]"
        >
          {allWallets?.map((item, index) => (
            <WalletItem key={index} {...item} />
          ))}
        </div>
      )}
    </div>
  );
};
