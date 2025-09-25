import PayoutItem from "./PayoutItem";

const PayoutTable = ({ payouts, isPaid }) => {
  return (
    <div className="w-full h-full">
      <div className="grid sticky z-[5] grid-cols-2 lg:grid-cols-3  text-center w-full border-b border-gray-600 bg-gray-600 text-sm">
        <div className="th hidden lg:block text-left">Amount</div>
        <div className="th block lg:hidden text-left">Dates</div>
        <div className="th hidden lg:inline-block w-full ">Date</div>
        <div className="th text-right border-r-0 lg:pr-7">
          <span className="lg:hidden">Amount /</span> Status
        </div>
      </div>
      {payouts?.map((payout) => (
        <PayoutItem payout={payout} isPaid={isPaid} key={payout._id} />
      ))}
    </div>
  );
};

export default PayoutTable;
