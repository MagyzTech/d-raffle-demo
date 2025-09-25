import React, { useContext, useState, useEffect } from "react";
import { useAuthContext } from "../context/AuthContext";
import {
  ArrowLeftIcon,
  ShareIcon,
  XIcon,
  ArrowNarrowDownIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  ReceiptRefundIcon,
} from "@heroicons/react/outline";
import Countdown from "react-countdown";
import {
  useMoney,
  sum,
  get7PM,
  getTime,
  compareTime,
  CircleSpiner,
} from "../libs/common";
import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";
import { toggleBuyTicket, toggleDeposite } from "../libs/features/domSlice";
import { InsuficientFund, TicketPurchseModule } from "../libs/common";
import { SelectWallet } from "./SelectWallet";
import TicketTypes from "./TicketTypes";
import { RWebShare } from "react-web-share";
import { useRouter } from "next/router";
import { updateQuantity } from "../libs/features/ticketSlice";

const BuyTicketComponent = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  const [amount, setAmount] = useState(0);

  const { quantity } = useSelector((state) => state.tickets);

  const { seletedWallet, buy_ticket, wallet = [] } = useAuthContext();
  const today = new Date();

  const now = getTime();
  const isSevenPm = get7PM();
  const compare = compareTime(isSevenPm, now);

  const [balance, setBalance] = useState(0);
  const [witthdraw, setWitthdraw] = useState(0);
  const [bonus, setBonus] = useState(0);
  const [insuficient, setInsufcient] = useState(false);
  const [loading, setLoading] = useState(false);
  const [ticketType, setTicketType] = useState("dubai");

  useEffect(() => {
    if (wallet) {
      setBalance(wallet?.Main_wallet);
      setWitthdraw(wallet?.Cash_wallet);
      setBonus(wallet?.Bonus_wallet);
    }
  }, [wallet]);

  const sumBalance = sum([balance, witthdraw, bonus]);

  const handleBuyTicket = async (props) => {
    if (quantity < 1) return;
    setLoading(true);
    await buy_ticket(props);
    setLoading(false);
  };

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

  const TimerComponent = () => {
    if (compare) {
      return (
        <div className="flex sm:justify-end justify-center sm:mt-[40px] mt-[15px]">
          <div className="counter rounded-full flex py-[4px] px-4 items-center sm:text-[16px] sm:leading-[24px] text-[14px] leading-[20px] text-[#5328D7] bg-[#EEEAFB] font-semibold">
            <span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-5 h-5"
              >
                <path d="M13.92 3.845a19.361 19.361 0 01-6.3 1.98C6.765 5.942 5.89 6 5 6a4 4 0 00-.504 7.969 15.974 15.974 0 001.271 3.341c.397.77 1.342 1 2.05.59l.867-.5c.726-.42.94-1.321.588-2.021-.166-.33-.315-.666-.448-1.004 1.8.358 3.511.964 5.096 1.78A17.964 17.964 0 0015 10c0-2.161-.381-4.234-1.08-6.155zM15.243 3.097A19.456 19.456 0 0116.5 10c0 2.431-.445 4.758-1.257 6.904l-.03.077a.75.75 0 001.401.537 20.902 20.902 0 001.312-5.745 1.999 1.999 0 000-3.545 20.902 20.902 0 00-1.312-5.745.75.75 0 00-1.4.537l.029.077z" />
              </svg>
            </span>
            <span className="flex-1 px-3 text-[12px] sm:text-normal">
              Today's ticket sales ends in:
            </span>
            <div className="font-bold sm:ml-[40px] text-[14px] sm:text-[18px]">
              <Countdown date={isSevenPm} />
            </div>
          </div>
        </div>
      );
    }
    return (
      <div className="flex sm:justify-end justify-center sm:mt-[40px] mt-[15px]">
        <div className="counter rounded flex py-[4px] items-center px-4 sm:text-[16px] sm:leading-[24px] text-[14px] leading-[20px] text-amber-600 bg-amber-50 font-semibold">
          <span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="w-5 h-5"
            >
              <path d="M13.92 3.845a19.361 19.361 0 01-6.3 1.98C6.765 5.942 5.89 6 5 6a4 4 0 00-.504 7.969 15.974 15.974 0 001.271 3.341c.397.77 1.342 1 2.05.59l.867-.5c.726-.42.94-1.321.588-2.021-.166-.33-.315-.666-.448-1.004 1.8.358 3.511.964 5.096 1.78A17.964 17.964 0 0015 10c0-2.161-.381-4.234-1.08-6.155zM15.243 3.097A19.456 19.456 0 0116.5 10c0 2.431-.445 4.758-1.257 6.904l-.03.077a.75.75 0 001.401.537 20.902 20.902 0 001.312-5.745 1.999 1.999 0 000-3.545 20.902 20.902 0 00-1.312-5.745.75.75 0 00-1.4.537l.029.077z" />
            </svg>
          </span>
          <div className="flex-1 flex flex-col pl-3">
            <span className="font-semibold">
              Today's Ticket Sales has ended.
            </span>
            <span className="text-xs">
              Tickets you buy now will be rollover totomorrow's draw.
            </span>
          </div>
        </div>
      </div>
    );
  };

  const Info = () => (
    <div className="flex rounded-lg border border-indigo-300 text-[#40346c] p-4 mt-[20px]">
      <span className="p-3 flex w-[40px] h-[40px] justify-center items-center rounded-full bg-[#EEEAFB]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="27"
          height="36.004"
          viewBox="0 0 27 36.004"
        >
          <path
            id="Icon_awesome-receipt"
            data-name="Icon awesome-receipt"
            d="M25.2.225l-2.7,3.15L18.675.225a1.118,1.118,0,0,0-1.35,0L13.5,3.375,9.675.225a1.118,1.118,0,0,0-1.35,0L4.5,3.375,1.8.225a1.124,1.124,0,0,0-1.8.9v33.75a1.124,1.124,0,0,0,1.8.9l2.7-3.15,3.825,3.15a1.118,1.118,0,0,0,1.35,0l3.825-3.15,3.825,3.15a1.118,1.118,0,0,0,1.35,0l3.825-3.15,2.7,3.15a1.125,1.125,0,0,0,1.8-.9V1.125a1.124,1.124,0,0,0-1.8-.9ZM22.5,25.313a.564.564,0,0,1-.562.563H5.063a.564.564,0,0,1-.562-.562V24.188a.564.564,0,0,1,.563-.562H21.938a.564.564,0,0,1,.563.563Zm0-6.75a.564.564,0,0,1-.562.563H5.063a.564.564,0,0,1-.562-.562V17.438a.564.564,0,0,1,.563-.562H21.938a.564.564,0,0,1,.563.563Zm0-6.75a.564.564,0,0,1-.562.563H5.063a.564.564,0,0,1-.562-.562V10.688a.564.564,0,0,1,.563-.562H21.938a.564.564,0,0,1,.563.563Z"
            transform="translate(0 0.002)"
            fill="#5328d7"
          />
        </svg>
      </span>
      <p className="flex-1 text-sm pl-3">
        This ticket qualifies you for our Daily Consolation Draws, and Weekly
        Consolation Draws. T&C applies on the weekly draws.
      </p>
    </div>
  );

  return (
    <div className="hero-banner fixed inset-0 z-[100] bg-white w-full h-full overflow-y-auto">
      {loading && <CircleSpiner />}
      <div className="w-[1200px] max-w-[95%] mx-auto px-[15px] sm:px-[40px] py-[20px] bg-white rounded-[15px] sm:rounded-[30px]">
        <div className="w-full">
          <div className="relative ">
            <div className="flex sm:items-center">
              <button
                type="button"
                onClick={() => router.replace("/")}
                className="sm:hidden mr-2 sm:mr-0 w-[40px] h-[40px] rounded-full flex justify-center items-center transition-all hover:bg-slate-100"
              >
                <ArrowLeftIcon width={24} height={24} />
              </button>
              <div className="flex-1 flex flex-col items-center sm:items-start">
                <h3 className="text-[24px] sm:text-[38px] font-bold text-black">
                  Buy Ticket
                </h3>
                <p className="text-sm text-slate-600">
                  {dayjs(today).format("dddd, MMMM D, YYYY")}
                </p>
              </div>
              <div>
                <RWebShare
                  data={{
                    text: "Hey! Check out this awsome raffle draws ticketing platform, where you can buy raffle tickets and win amazing prizes!",
                    url: "https://www.d-raffles.com/",
                    title: "D-Raffles",
                  }}
                >
                  <button className="sm:hidden w-[40px] h-[40px] rounded-full flex justify-center items-center  transition-all hover:bg-slate-100">
                    <ShareIcon width={24} height={24} />
                  </button>
                </RWebShare>

                <button
                  type="button"
                  onClick={() => router.replace("/")}
                  className="hidden sm:flex w-[45px] h-[45px] rounded-full text-[#808080] bg-[#F4F2FA] justify-center items-center transition-all hover:text-black"
                >
                  <XIcon width={28} height={28} />
                </button>
              </div>
            </div>
            {/* counter */}
            <TimerComponent />
          </div>
          <div className="flex relative w-full mt-[40px] sm:mt-4 pb-[170px] sm:pb-2">
            <div className="flex-1 max-w-[580px] sm:mt-[-30px]">
              <div className="mb-[20px] sm:mb-[20px]">
                <h4 className="font-bold uppercase text-[16px] text-black">
                  Sellect Wallet
                </h4>
                <div className="py-3">
                  <SelectWallet />
                </div>
              </div>
              <div className=" mb-[40px] sm:mb-0 sm:pb-0 pb-[20px]">
                <h4 className="font-bold text-[16px] text-black">
                  <span className="uppercase">Sellect Ticket Type</span>
                  <span className="block font-normal text-slate-500 text-xs sm:text-sm">
                    Select one from the three (3) different ticket types.
                  </span>
                </h4>
                <div className="py-3">
                  <TicketTypes
                    ticketType={ticketType}
                    setTicketType={setTicketType}
                  />
                </div>
                <div className="relative">
                  <Info />
                </div>
              </div>
            </div>
            <div className="sm:relative fixed z-10 flex-1 sm:max-w-[360px] ml-auto pr-0">
              <div className="ticket-summary bg-white">
                <div className="sm:border border-[#E3E0E0] sm:rounded-[8px] sm:p-[24px] sm-c-p">
                  <div className="sm:rounded-[8px] sm:border-[2px] border-[#5328D7] sm:p-[16px] mb-4">
                    <div className="sm:mb-[15px] mb-[10px] flex items-center quantity-wrap">
                      <p className="flex-1 font-semibold text-[14px] sm:text-[16px] text-[#62615f]">
                        Quantity
                      </p>
                      <div className="flex justify-end items-center">
                        <button
                          type="button"
                          onClick={() => {
                            if (quantity > 1)
                              dispatch(updateQuantity(quantity - 1));
                          }}
                          className={`${
                            quantity > 1
                              ? "bg-[#E3EAED] text-[#62615f]"
                              : "bg-[#f6f6f6] text-[#ae96cc]"
                          } transition-all w-[32px] h-[32px] rounded-[8px] flex justify-center items-center`}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className="w-[24px] h-[24px]"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M19.5 12h-15"
                            />
                          </svg>
                        </button>
                        <div className="flex-1 mr-1">
                          <TicketPurchseModule />
                        </div>

                        <button
                          type="button"
                          onClick={() => dispatch(updateQuantity(quantity + 1))}
                          className="transition-all w-[32px] h-[32px] rounded-[8px] flex justify-center items-center bg-[#E3EAED] text-[#62615f]"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className="w-[24px] h-[24px]"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M12 4.5v15m7.5-7.5h-15"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                    <div className="relative sm:p-0 sm-px sm-px">
                      <h3 className="font-bold text-[#303240] text-[16px] sm:text-[16px]">
                        {useMoney(amount)}
                      </h3>
                    </div>
                  </div>
                  {wallet && seletedWallet !== {} && insuficient && (
                    <div className="my-3 sm:p-0 sm-px">
                      <div className="flex flex-col border border-red-400 rounded-lg px-4 py-3 w-full">
                        <InsuficientFund />
                        <span className="text-sm text-gray-600">
                          You need total of {useMoney(amount)} to buy this
                          tickets
                        </span>
                      </div>
                    </div>
                  )}
                  <div className="sm:p-0 sm-px">
                    {seletedWallet && !insuficient ? (
                      <button
                        type="button"
                        disabled={loading}
                        onClick={(e) =>
                          handleBuyTicket({
                            quantity,
                            amount,
                            seletedWallet: seletedWallet?.wallet,
                            ticketType,
                          })
                        }
                        className={`${
                          loading
                            ? "bg-[#e2e2e2] hover:bg-[#e2e2e2] text-[#6b6b6b]"
                            : "bg-[#993176] hover:bg-[#872d69] text-white"
                        }  transition-all   font-bold py-3 px-8 text-sm w-full rounded-[5px]`}
                      >
                        {loading ? "Processing..." : "Buy Ticket"}
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="bg-[#e2e2e2] hover:bg-[#e2e2e2] text-[#6b6b6b] transition-all font-bold py-3 px-8 text-sm w-full rounded-[5px]"
                      >
                        Buy Ticket
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuyTicketComponent;
