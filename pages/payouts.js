import Layout from "../components/Layout";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import WithAuth from "../libs/configRoute/withAuth";
import AuthContext from "../context/AuthContext";
import FadeIn from "react-fade-in";
import PendingPayouts from "../components/PendingPayouts";
import PayoutHistory from "../components/PayoutsHistory";
import { toggleWithdraw } from "../libs/features/domSlice";
import { useContext } from "react";

const Payouts = () => {
  const dispatch = useDispatch();
  const { payouts, user, get_payouts } = useContext(AuthContext);
  const [activePayout, setActivePayout] = useState([]);
  const [historyPayout, setHistoryPayout] = useState([]);

  const fetchPayouts = async () => {
    if (!payouts) await get_payouts();
  };
  useEffect(() => {
    fetchPayouts();
  }, [user]);

  useEffect(() => {
    if (payouts) {
      setActivePayout(payouts?.filter((item) => item.status === "Pending"));
      setHistoryPayout(payouts?.filter((item) => item.status !== "Pending"));
    }
  }, [payouts]);

  const title = "Payout History | D-Raffles";

  const [current, setCurrent] = useState("tab1");

  return (
    <div>
      <div className="h-full lg:h-screen overflow-y-scroll scrollbar-hide">
        <Layout title={title}>
          <div className="flex w-full h-full overflow-hidden text-gray-300">
            <div className="w-full min-h-full flex flex-wrap mx-auto">
              <div className="flex-1">
                <div className="bg-gray-700">
                  <div className="border-b border-gray-600 py-4 px-7 flex justify-between items-center">
                    <h4 className="text-white text-lg">Payouts</h4>
                    <button
                      type="button"
                      onClick={(e) => dispatch(toggleWithdraw(true))}
                      className="btn btn-sm shadow rounded bg-green-500 transition hover:bg-green-600 text-white font-semibold"
                    >
                      Request Payout
                    </button>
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
                          Pending{" "}
                          <span className="ml-2 badge">
                            {activePayout?.length}
                          </span>
                        </button>
                        <button
                          onClick={(e) => setCurrent("tab2")}
                          className={`py-3 text-center text-sm ${
                            current === "tab2"
                              ? "text-pink-500  border-b-2 border-pink-500 font-semibold"
                              : ""
                          }`}
                        >
                          History{" "}
                          <span className="ml-2 badge bg-slate-500">
                            {historyPayout?.length}
                          </span>
                        </button>
                      </div>
                      <div className="w-full min-h-[400px]">
                        {current === "tab1" && <PendingPayouts />}
                        {current === "tab2" && <PayoutHistory />}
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

export default WithAuth(Payouts);
