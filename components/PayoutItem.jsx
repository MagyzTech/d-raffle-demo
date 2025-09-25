import dayjs from "dayjs";
import { useMoney } from "./../libs/common";
const TicketItem = ({ payout, isPaid }) => {
  const { amount, createdAt, updatedAt, status } = payout;

  const getStatus = () => {
    if (status === "Pending") {
      return "bg-yellow-100 text-yellow-600";
    } else if (status === "Paid") {
      return "bg-green-100 text-green-600";
    } else if (status === "Cancelled") {
      return "bg-red-100 text-red-600";
    }
  };

  return (
    <>
      <div className="lg:grid items-center flex  lg:grid-cols-3  w-full border-b border-slate-900 bg-slate-800">
        <div className="td hidden lg:flex justify-start items-center cursor-pointer hover:text-indigo-400 transition">
          <h4 className="ml-2 text-sm sm:text-lg">{amount}</h4>
        </div>
        <div className="tdf flex text-sm flex-1 lg:flex-auto">
          <div className="text-left space-y-1 lg:space-x-0">
            <dl className="flex flex-col lg:flex-row lg:items-center">
              <dd className="lg:min-w-[100px]">Requested on:</dd>
              <dd className="text-xs">
                {dayjs(createdAt).format("ddd, MMM D, YYYY")}
                {""} AT {dayjs(createdAt).format("h:mm A")}
              </dd>
            </dl>
            {isPaid && (
              <dl className="flex flex-col lg:flex-row lg:items-center">
                <dd className="min-w-[100px]">Undated on:</dd>
                <dd className="text-xs">
                  {" "}
                  {dayjs(updatedAt).format("ddd, MMM D, YYYY")}
                  {""} AT {dayjs(updatedAt).format("h:mm A")}
                </dd>
              </dl>
            )}
          </div>
        </div>
        <div className="tdf  flex text-sm text-right text-slate-400 font-semibold  justify-end lg:pr-7">
          <div className="flex flex-col space-y-1">
            <h4 className="ml-2 lg:hidden sm:text-lg">{useMoney(amount)}</h4>
            <p
              className={`${getStatus()} text-sm font-semibold rounded-sm px-2 py-1`}
            >
              {status}
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default TicketItem;
