import TicketTable from "./TicketTable";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";
import { PreLoader, NoDateWithIcon } from "../libs/common";
const ActiveTickets = () => {
  const { tickets, isLoading } = useContext(AuthContext);
  return (
    <div className="w-full sm:pl-4">
      {isLoading ? (
        <PreLoader />
      ) : tickets?.length ? (
        <TicketTable tickets={tickets} />
      ) : (
        <div className="py-7">
          <NoDateWithIcon message="Your Active Tickets will appear here" />
        </div>
      )}
    </div>
  );
};

export default ActiveTickets;
