import { ArrowNarrowDownIcon } from "@heroicons/react/solid";
// import dayjs from 'dayjs';
import dayjs from "dayjs";
import { useMoney } from "../libs/common";

const ActivitiyItem = ({
  activity: { amount, date, title, reference, transactionType },
}) => {
  return (
    <div className="grid items-center  grid-cols-3  w-full border-b border-slate-900 bg-slate-800">
      <div className="td justify-start flex items-center cursor-pointer hover:text-indigo-400 transition">
        <div className="flex items-center sm:space-x-3">
          <span
            className={`w-[25px] h-[25px] rounded-full flex justify-center items-center ${
              transactionType !== "Received"
                ? "bg-[#EF9E25]/10 text-[#EF9E25] transform rotate-[-150deg]"
                : "bg-[#4fdb90]/10 text-[#4fdb90]"
            }`}
          >
            <ArrowNarrowDownIcon width="15" height="15" />
          </span>
          <p className="text-sm capitalize text-left overflow-hidden text-ellipsis ml-1 w-[80px] sm:w-auto whitespace-nowrap">
            {title}
          </p>
          {/* <p className="text-sm text-left overflow-hidden text-ellipsis ml-1 w-[80px] sm:w-[100px] white-space-nowrap">{title}</p> */}
        </div>
      </div>
      <div className="text-left grid grid-cols-1 sm:grid-cols-2">
        <div className="td hidden sm:flex justify-start text-xs sm:text-sm">
          {dayjs(date).format("MMM D, YYYY h:mm A")}
        </div>
        <div className="td sm:hidden justify-start text-xs sm:text-sm">
          {dayjs(date).format(" MM/DD/YYYY h:mm A")}
        </div>

        <div className="td hidden sm:flex justify-start text-xs sm:text-sm">
          Ref: {reference}
        </div>
      </div>
      <div className={`td  flex text-sm text-right font-semibold items-center justify-end lg:pr-7
        ${transactionType !== "Received" ? "text-[#EF9E25]" : "text-[#4fdb90]"}`}>
        {useMoney(amount)}
      </div>
    </div>
  );
};

export default ActivitiyItem;
