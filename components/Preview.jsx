import FadeIn from "react-fade-in";
import QRCode from "qrcode.react";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";
import { XIcon } from "@heroicons/react/outline";
import dayjs from "dayjs";
import { useState, useEffect } from "react";

export default function Preview({ ticket, setShow }) {
  const { number } = ticket;
  const { user } = useContext(AuthContext);

  return (
    <div className="modal">
      <div className="modal-inner">
        <FadeIn>
          <div className="modal-wrapper rounded-none bg-transparent shadow-none">
            <div className=" w-[95%] mx-auto sm:w-full text-slate-700 relative">
              {/* header */}
              <div>
                <button
                  type="button"
                  onClick={() => setShow(false)}
                  className="absolute right-1 top-1 z-[4] bg-slate-700 w-[25px] h-[25px] rounded-full flex justify-center items-center text-white"
                >
                  <XIcon width={15} height={15} />
                </button>
                <div className="w-full bg-white rounded-t flex flex-col items-center text-black">
                  <h2 className="text-center mb-4 pt-3 text-xl">Ticket</h2>
                  <div className="p-5 pt-0">
                    <QRCode value={number} bgColor="#fff" />
                  </div>
                </div>
                <div className="ticket">
                  <span className="ticket-number"> {number}</span>
                  <span className="line"></span>
                </div>

                <div className="bg-white p-3">
                  <dl className="mb-3">
                    <dd className="text-slate-500 text-sm">Ticket Holder</dd>
                    <dd className="text-black text-lg">{user?.full_name ? user?.full_name : user?.username}</dd>
                  </dl>

                  <dl className="mb-3">
                    <dd className="text-slate-700 text-sm mb-2">
                      Ticket Information
                    </dd>
                    <dd className="text-black text-xs">
                      This ticket qualifies you for our Daily Consolation Draws,
                      Weekly Consolation Draws and Dubai Draws. T&C applies on
                      the weekly draws.
                    </dd>
                  </dl>

                  <div className="grid grid-cols-2 gap-x-4 border-t border-gray-300 pt-3">
                    <dl className="mb-3">
                      <dd className="text-slate-700 text-sm">
                        Daily Draw Date
                      </dd>
                      <dd className="text-black text-xs">
                        {dayjs(ticket?.date?.dateString).format(
                          "ddd, MMM D, YYYY"
                        )}
                        {""} AT 7:00PM
                      </dd>
                    </dl>
                    <dl className="mb-3">
                      <dd className="text-slate-700 text-sm">
                        Expiring Date &amp; Time
                      </dd>
                      <dd className="text-black text-xs">
                        {dayjs(ticket?.date?.expDate).format(
                          "ddd, MMM D, YYYY"
                        )}{" "}
                        AT 7:00PM
                      </dd>
                    </dl>
                  </div>
                </div>
                {/* body */}
              </div>
              <div className="flex rounded-b bg-gray-100 text-center p-4 text-sm flex-col items-center justify-center">
                <p>Powered By:</p>
                <img width={50} src="./images/logo.png" alt="D-Raffles" />
              </div>
              {/* footer */}
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
