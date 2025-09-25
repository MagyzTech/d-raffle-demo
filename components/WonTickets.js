import dayjs from "dayjs";
import { useMoney } from "../libs/common";

function WonTickets({ ticket }) {
  const { amount, drawDate, drawType, number } = ticket;
  return (
    <div className="flex sm:items-center justify-between border-b border-slate-900 bg-slate-800 p-4">
      <div className="flex flex-col sm:flex-row sm:justify-between w-[50%]">
        <h3 className="text-lg text-white flex flex-col">
          <span className="text-sm">Ticket Number</span>
          {number}
        </h3>
        <p className="capitalize flex flex-col">
          <span className="text-sm">Draw Type</span>
          <span className="font-semibold">{drawType} draws</span>
        </p>
      </div>
      <div className="flex flex-col items-end">
        <p>{dayjs(drawDate).format("ddd, MMM D, YYYY")}</p>
        <h4 className="text-green-500 text-lg font-bold">{useMoney(amount)}</h4>
      </div>
    </div>
  );
}

export default WonTickets;
