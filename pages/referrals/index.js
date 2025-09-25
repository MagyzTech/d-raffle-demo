import React, { useEffect } from "react";
import Layout from "../../components/Layout";
import { Wallet, List } from "../../components/referral";
import { useAuthContext } from "../../context/AuthContext";
import WithAuth from "../../libs/configRoute/withAuth";
import FadeIn from "react-fade-in";

const SkelletonView = () => {
  return (
    <div className="flex w-[95%] h-[400px] lg:gap-10 flex-col mx-auto bg-gray-700 border border-slate-600 rounded referral-wrap">
      <div className="lg:w-[500px] flex-none flex flex-col space-y-2 animate-pulse p-5">
        <div className="w-full bg-slate-800 h-1/2 rounded "></div>
        <div className="flex flex-col space-y-3 h-1/2">
          <div className="w-full bg-slate-800 h-1/2 rounded "></div>
          <div className="w-full bg-slate-800 h-1/2 rounded "></div>
        </div>
      </div>
      <div className="flex flex-col space-y-2 animate-pulse p-5">
        <div className="bg-slate-800 w-full h-5 rounded-sm"></div>
        <div className="bg-slate-800 w-full h-5 rounded-sm"></div>
        <div className="bg-slate-800 w-full h-5 rounded-sm"></div>
        <div className="bg-slate-800 w-full h-5 rounded-sm"></div>
      </div>
    </div>
  );
};

const Referral = () => {
  const { user, get_referrals, isLoading, referrals } = useAuthContext();

  const fetchReferals = async () => {
    await get_referrals();
  };

  useEffect(() => {
    fetchReferals();
  }, [user]);

  return (
    <>
      <div className="h-full lg:h-screen overflow-y-scroll scrollbar-hide">
        <Layout title="Referral | D-Raffles">
          <div className="lg:py-2 lg:py-7 text-slate-100">
            {isLoading ? (
              <SkelletonView />
            ) : referrals ? (
              <div>
                <FadeIn className="flex w-full lg:w-[95%] flex-col mx-auto bg-gray-700 border border-slate-600 rounded">
                  <div className="w-full lg:w-[700px] mx-auto">
                    <Wallet />
                  </div>
                  <div className="w-full p-[10px] lg:w-[1000px] mx-auto">
                    <List />
                  </div>
                </FadeIn>
              </div>
            ) : (
              <div className="h-[200px] w-full flex justify-center items-center">
                <p className="text-white">No referal created yet</p>
              </div>
            )}
          </div>
        </Layout>
      </div>
    </>
  );
};

export default WithAuth(Referral);
