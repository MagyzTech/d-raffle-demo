import { useContext, useState } from "react";
import {
  ArrowNarrowDownIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  XIcon,
} from "@heroicons/react/outline";
import { useDispatch, useSelector } from "react-redux";
import { toggleBuyTicket, toggleDeposite } from "../libs/features/domSlice";
import dayjs from "dayjs";
import { InsuficientFund, TicketPurchseModule } from "../libs/common";
import { useEffect } from "react";
import AuthContext from "../context/AuthContext";
import FadeIn from "react-fade-in";
import { useMoney, sum, get7PM, getTime, compareTime } from "../libs/common";
import Countdown from "react-countdown";

const BuyTicket = () => {
  const dispatch = useDispatch();

  const [amount, setAmount] = useState(0);

  const { quantity } = useSelector((state) => state.tickets);

  const {
    buy_ticket,
    tickets,
    isLoading,
    wallet = [],
  } = useContext(AuthContext);

  const [seletedWallet, setSelectedWallet] = useState(null);
  const [balance, setBalance] = useState(0);
  const [witthdraw, setWitthdraw] = useState(0);
  const [bonus, setBonus] = useState(0);
  const [insuficient, setInsufcient] = useState(false);
  const [handleDropDown, setHandleDropDown] = useState(false);

  useEffect(() => {
    if (wallet) {
      setBalance(wallet?.Main_wallet);
      setWitthdraw(wallet?.Cash_wallet);
      setBonus(wallet?.Bonus_wallet);
    }
  }, [wallet]);

  const sumBalance = sum([balance, witthdraw, bonus]);

  useEffect(() => {
    setAmount(quantity * 100);
  }, [quantity]);

  useEffect(() => {
    if (amount > sumBalance || amount > seletedWallet?.amount) {
      setInsufcient(true);
    } else {
      setInsufcient(false);
    }
  }, [sumBalance, amount, seletedWallet]);

  const now = getTime();
  const isSevenPm = get7PM();
  const compare = compareTime(isSevenPm, now);

  const selectWallet = (props) => {
    if (props.amount < 100) {
      return;
    }
    setSelectedWallet(props);
    setHandleDropDown(false);
  };

  const today = new Date();

  return (
    <div className="modal">
      <div className="modal-inner">
        <FadeIn>
          <div className="modal-wrapper large">
            <div className="modal-container p-0">
              <div className="checkout">
                <div className="relative checkout_body">
                  <div className="border-b border-slate-200 px-2 py-3 text-center">
                    {/* header */}
                    <h2 className=" mb-0 text-xl"> Buy Ticket</h2>
                    <p className="text-sm text-slate-600">
                      {" "}
                      {dayjs(today).format("dddd, MMMM D, YYYY")}
                    </p>
                  </div>
                  <div className="sm:px-7 py-2 px-3">
                    {/* current total Balance */}

                    <div className="flex justify-center flex-col items-center my-2">
                      <p>Account Balance</p>
                      <h4 className="text-xl font-semibold text-[#1e0a3c] ">
                        {" "}
                        {useMoney(sumBalance)}
                      </h4>

                      {insuficient && (
                        <div className="my-3">
                          <div className="flex flex-col items-center my-2 space-y-2">
                            <InsuficientFund />
                            <span className="text-sm text-gray-600 text-center">
                              You need total of {useMoney(amount)} to buy this
                              tickets
                            </span>
                            <button
                              onClick={(e) => dispatch(toggleDeposite(true))}
                              type="button"
                              className="btn btn-md btn-secondary mt-3 flex items-center"
                            >
                              Deposite{" "}
                              <ArrowNarrowDownIcon
                                className="ml-2"
                                width="15"
                                height="15"
                              />
                            </button>
                          </div>
                        </div>
                      )}

                      <div className="my-5 w-full">
                        <div className="py-3">
                          <div className="shadow-sm z-[20] bg-white border border-slate-300 transition hover:bg-slate-50  w-full flex justify-between rounded select-none cursor-pointer items-center relative">
                            {!seletedWallet ? (
                              <div
                                onClick={() => setHandleDropDown((c) => !c)}
                                className="flex justify-between items-center w-full h-[50px] px-4"
                              >
                                <p>Select wallet</p>
                                {handleDropDown ? (
                                  <ChevronUpIcon width={15} height={15} />
                                ) : (
                                  <ChevronDownIcon width={15} height={15} />
                                )}
                              </div>
                            ) : (
                              <div
                                onClick={() => setHandleDropDown((c) => !c)}
                                className="flex justify-between items-center w-full h-full px-4"
                              >
                                <div className="py-2">
                                  <p className="text-sm">
                                    {seletedWallet?.title}
                                  </p>
                                  <p className="font-semibold text-indigo-600">
                                    {useMoney(seletedWallet?.amount)}
                                  </p>
                                </div>
                                {handleDropDown ? (
                                  <ChevronUpIcon width={15} height={15} />
                                ) : (
                                  <ChevronDownIcon width={15} height={15} />
                                )}
                              </div>
                            )}
                            {handleDropDown && (
                              <div className="absolute shadow border border-slate-300 rounded-b left-0 top-full bg-white min-h-[50px] w-full z-5">
                                <dl
                                  onClick={() =>
                                    selectWallet({
                                      amount: balance,
                                      title: "Deposit Wallet",
                                      wallet: "Main_wallet",
                                    })
                                  }
                                  className="w-full flex justify-between items-center px-4 py-3 border-b border-slate-100 transition hover:bg-slate-50"
                                >
                                  <dd className="text-[13px] font-semibold text-slate-600">
                                    Deposit Wallet
                                  </dd>
                                  <dd className="text-indigo-600 font-semibold text-[14px] rounded-lg px-3 py-1">
                                    {useMoney(balance)}
                                  </dd>
                                </dl>
                                <dl
                                  onClick={() =>
                                    selectWallet({
                                      amount: witthdraw,
                                      title: "Withdraw Wallet",
                                      wallet: "Cash_wallet",
                                    })
                                  }
                                  className="w-full flex justify-between items-center px-4 py-3 border-b border-slate-100 transition hover:bg-slate-50"
                                >
                                  <dd className="text-[13px] font-semibold text-slate-600">
                                    Withdraw Wallet
                                  </dd>
                                  <dd className="text-indigo-600 font-semibold text-[14px] rounded-lg px-3 py-1">
                                    {useMoney(witthdraw)}
                                  </dd>
                                </dl>
                                <dl
                                  onClick={() =>
                                    selectWallet({
                                      amount: bonus,
                                      title: "Bonus Wallet",
                                      wallet: "Bonus_wallet",
                                    })
                                  }
                                  className="w-full flex justify-between items-center px-4 py-3  transition hover:bg-slate-50"
                                >
                                  <dd className="text-[13px] font-semibold text-slate-600">
                                    Bonus Wallet
                                  </dd>
                                  <dd className="text-indigo-600 font-semibold text-[14px] rounded-lg px-3 py-1">
                                    {useMoney(bonus)}
                                  </dd>
                                </dl>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* select list option */}
                        {seletedWallet && (
                          <div className="sm:space-y-10 space-y-4 my-3">
                            <div className="flex justify-between items-center ">
                              <h3 className="flex text-slate-600 flex-col space-y-2 font-semibold text-sm">
                                Add Quantity
                                <span className="text-[18px] text-[#1e0a3c]">
                                  {useMoney(100)}
                                </span>
                              </h3>
                              <div>
                                <TicketPurchseModule />
                              </div>
                            </div>
                            <div className="text-sm text-slate-600 flex flex-col space-y-2 ">
                              {compare ? (
                                <div className="flex flex-col border border-green-500 rounded p-4 bg-green-50">
                                  <span className="font-[500]">
                                    Today Ticket Sales will end in:{" "}
                                  </span>
                                  <Countdown
                                    date={isSevenPm}
                                    className="text-green-500 text-lg font-semibold"
                                  />
                                </div>
                              ) : (
                                <div className="flex flex-col border border-amber-500 rounded p-4 bg-amber-100">
                                  <span className="font-[500] text-amber-600">
                                    Today's Ticket Sales has ended.{" "}
                                  </span>
                                  <span className="text-sm">
                                    Tickets you buy now will be rollover to
                                    tomorrow's draw.{" "}
                                  </span>
                                </div>
                              )}

                              <span className="text-[12px]">
                                This ticket qualifies you for our Daily
                                Consolation Draws, Weekly Consolation Draws and
                                Dubai Draws. T&C applies on the weekly draws.
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="buy_button">
                    <div>
                      <p>Subtotal</p>
                      <h3 className="font-semibold">{useMoney(amount)}</h3>
                    </div>
                    {seletedWallet && !insuficient ? (
                      <button
                        type="button"
                        disabled={isLoading}
                        onClick={(e) =>
                          buy_ticket({
                            quantity,
                            amount,
                            seletedWallet: seletedWallet?.wallet,
                          })
                        }
                        className={`${
                          isLoading
                            ? "bg-[#cabbc5] hover:bg-[#b3b3b3] text-slate-400"
                            : "bg-[#ac3c86] hover:bg-[#872d69] text-white"
                        }  transition-all   font-bold py-3 px-8 text-sm rounded`}
                      >
                        {isLoading ? "Processing..." : "Buy Ticket"}
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="bg-[#cabbc5] hover:bg-[#b3b3b3] text-slate-400 transition-all font-bold py-3 px-8 text-sm rounded"
                      >
                        Buy Ticket
                      </button>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => dispatch(toggleBuyTicket(false))}
                  className="absolute right-2 top-2 rounded-full bg-white/50 p-3 text-[#1e0a3c] transition-all hover:bg-white/80"
                >
                  <XIcon width={18} height={18} />
                </button>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default BuyTicket;
