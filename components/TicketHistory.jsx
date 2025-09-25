import { useContext, useEffect } from "react";
import AuthContext from "../context/AuthContext";
import { NoDateWithIcon, PreLoader } from "../libs/common";
import WonTickets from "./WonTickets";

const TicketHistory = () => {
  const { isLoading, wonTickets: tickets } = useContext(AuthContext);

  const TicketItem = tickets?.map((ticket) => (
    <WonTickets key={ticket?._id} ticket={ticket} />
  ));

  return (
    <div className="w-full sm:pl-4">
      {isLoading ? (
        <PreLoader />
      ) : tickets?.length ? (
        TicketItem
      ) : (
        <div className="py-7">
          <NoDateWithIcon message="Your Won Tickets will appear here" />
        </div>
      )}
    </div>
  );
};

export default TicketHistory;
