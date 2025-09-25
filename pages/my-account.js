import Layout from "../components/Layout";
import Wallets from "../components/Wallets";
import MainProfile from "../components/Profile";
import { useState } from "react";

import Activities from "../components/Activities";
import WithAuth from "./../libs/configRoute/withAuth";
import FadeIn from "react-fade-in";

const Account = () => {
  const title = "My Acoount | D-Raffles";
  const [current, setCurrent] = useState("tab1");

  return (
    <div>
      <div className="sm:h-screen overflow-y-scroll">
        <Layout title={title}>
          <div className="flex w-full h-full overflow-hidden text-gray-300">
            <div className="w-full min-h-full flex flex-wrap mx-auto">
              <div className="flex-1">
                <div className="bg-gray-800">
                  <FadeIn>
                    <MainProfile />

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
                          Wallets{" "}
                        </button>
                        <button
                          onClick={(e) => setCurrent("tab2")}
                          className={`py-3 text-center text-sm ${
                            current === "tab2"
                              ? "text-pink-500  border-b-2 border-pink-500 font-semibold"
                              : ""
                          }`}
                        >
                          Activities{" "}
                        </button>
                      </div>

                      <div>
                        {current === "tab1" ? <Wallets /> : <Activities />}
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

export default WithAuth(Account);
