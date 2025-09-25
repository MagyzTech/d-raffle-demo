import dayjs from "dayjs";
import { QrcodeIcon, XIcon } from "@heroicons/react/outline";
import {
  CheckCircleIcon,
  QuestionMarkCircleIcon,
} from "@heroicons/react/solid";
import { useState } from "react";
import Preview from "./Preview";

const TicketItem = ({ ticket }) => {
  const { number, date, dailyStatus, weeklyStatus, status } = ticket;
  const [show, setShow] = useState(false);
  const theStatus = (status, title, text) => {
    if (status && status === "Won") {
      return (
        <div className="td stats text-green-600">
          <span>
            <abbr title={text}>{title}</abbr>
          </span>
          <CheckCircleIcon width={15} height={15} />
        </div>
      );
    } else if (status && status === "Drawn") {
      return (
        <div className="td stats text-red-600">
          <span>
            <abbr title={text}>{title}</abbr>
          </span>
          <XIcon width={15} height={15} />
        </div>
      );
    } else {
      return (
        <div className="td stats text-slate-300">
          <span>
            <abbr title={text}>{title}</abbr>
          </span>
          <QuestionMarkCircleIcon width={15} height={15} />
        </div>
      );
    }
  };

  return (
    <>
      <div className="grid items-center  grid-cols-3  sm:grid-cols-5 w-full border-b border-slate-900 bg-slate-800">
        <div
          onClick={() => setShow(true)}
          className="td justify-start flex items-center cursor-pointer hover:text-indigo-400 transition"
        >
          <span className="flex-none">
            <QrcodeIcon width={20} height={20} />
          </span>
          <h4 className="ml-2 text-sm sm:text-lg overflow-hidden  text-ellipsis">
            {number}
          </h4>
        </div>
        <div className="td hidden sm:flex text-sm">
          {dayjs(date?.createdAt).format("MMM D, YYYY h:mm A")}
        </div>
        <div className="td hidden sm:flex text-sm">
          {" "}
          {dayjs(date?.expDate).format("ddd, MMM D, YYYY")} AT 7:00PM
        </div>
        <div className="text-center grid grid-cols-3">
          {theStatus(dailyStatus, "Daily", "Daily Consolation Draws")}

          {theStatus(weeklyStatus, "Weekly", "Weekly Consolation Draws")}

          {theStatus(status, "Dubai", "Dubai Draws")}
        </div>
        <div className="td justify-end lg:pr-7">
          <button
            onClick={() => setShow(true)}
            type="button"
            className="bg-green-500 text-white rounded-sm shadow transition hover:bg-green-600 hover:shadow-lg py-2 px-5 text-[12px] font-semibold"
          >
            View <span className="hidden sm:inline-block">Ticket</span>
          </button>
        </div>
      </div>
      {show && <Preview ticket={ticket} setShow={setShow} />}
    </>
  );
};

export default TicketItem;
