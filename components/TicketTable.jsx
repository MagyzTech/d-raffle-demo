import TicketItem from "./TicketItem";

const TicketTable = ({ tickets }) => {
  return (
    <div className="w-full h-full">
      <div className="grid sticky z-[5] grid-cols-3  sm:grid-cols-5 text-center w-full border-b border-gray-600 bg-gray-600 text-sm">
        <div className="th text-left">Number</div>
        <div className="th hidden sm:inline-block w-full">Bought Date</div>
        <div className="th hidden sm:inline-block">Validation Period</div>
        <div className="th ">Status</div>
        <div className="th text-right lg:pr-7">Action</div>
      </div>
      {tickets?.map((ticket) => (
        <TicketItem ticket={ticket} key={ticket._id} />
      ))}
    </div>
  );
};

export default TicketTable;
