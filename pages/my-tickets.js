import Layout from "../components/Layout";
import { useEffect, useState } from "react";
import WithAuth from "../libs/configRoute/withAuth";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";
import FadeIn from "react-fade-in";
import ActiveTickets from "../components/ActiveTickets";
import TicketHistory from "../components/TicketHistory";
import Link from "next/link";

const Tickets = () => {
  const { user, tickets, get_tickets, _getWinner, wonTickets } =
    useContext(AuthContext);

  const fetchData = async () => {
    if (user) {
      const getTickets = get_tickets();
      const getWinner = _getWinner();

      await Promise.all([getTickets, getWinner]);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  const title = "My Tickets | D-Raffles";

  const [current, setCurrent] = useState("tab1");

  return (
    <div>
      <div className="h-full lg:h-screen overflow-y-scroll scrollbar-hide">
        <Layout title={title}>
          <div className="flex w-full h-full overflow-hidden text-gray-300">
            <div className="w-full min-h-full flex flex-wrap mx-auto">
              <div className="flex-1">
                <div className="bg-gray-700">
                  <div className="border-b border-gray-600 py-4 px-7 flex justify-between items-cente">
                    <h4 className="text-white text-center sm:text-left text-lg">
                      My Tickets
                    </h4>
                    {/* <button
                      type="button"
                      onClick={(e) => dispatch(toggleBuyTicket(true))}
                      className="btn shadow rounded bg-green-500 transition hover:bg-green-600 text-white font-semibold"
                    >
                      Buy Ticket
                    </button> */}
                    <Link
                      href="/?page=ticket"
                      as={`/buy-ticket`}
                      className="btn shadow rounded bg-green-500 transition hover:bg-green-600 text-white font-semibold"
                    >
                      Buy Tickets
                    </Link>
                  </div>
                  <FadeIn>
                    {/* tabs */}
                    <div className="pb-4 flex flex-col">
                      <div className="relative w-full border-b space-x-4 border-gray-800 flex justify-center items-center shadow-md">
                        <button
                          onClick={(e) => setCurrent("tab1")}
                          className={`py-3 text-center text-sm transition-all ease-in ${
                            current === "tab1"
                              ? "text-pink-500  border-b-2 border-pink-500  font-semibold"
                              : ""
                          }`}
                        >
                          Active Tickets{" "}
                          <span className="ml-2 badge">{tickets?.length}</span>
                        </button>
                        <button
                          onClick={(e) => setCurrent("tab2")}
                          className={`py-3 text-center text-sm ${
                            current === "tab2"
                              ? "text-pink-500  border-b-2 border-pink-500 font-semibold"
                              : ""
                          }`}
                        >
                          Won Tickets{" "}
                          <span className="ml-2 badge bg-slate-500">
                            {wonTickets?.length}
                          </span>
                        </button>
                      </div>
                      <div className="w-full min-h-[400px]">
                        {current === "tab1" && <ActiveTickets />}
                        {current === "tab2" && <TicketHistory />}
                      </div>
                    </div>
                  </FadeIn>
                </div>
              </div>
            </div>
          </div>
        </Layout>
      </div>
    </div>
  );
};

export default WithAuth(Tickets);
