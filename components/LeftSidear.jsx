import { useState, useEffect } from "react";
import { useAuthContext } from "../context/AuthContext";
import Wallet from "./Wallet";
import { Login } from "./AuthModal";
import WinnersList from "./WinnersList";
import useWindowDimensions from "./useWindowDimension";
import Image from "next/image";
import { useRouter } from "next/router";
import RecentVideo from "./RecentVideo";
import WinnersSlide from "./WinnersSlide";
import { imageSize } from "../libs/common";
import { ChevronRightIcon } from "@heroicons/react/outline";
const LeftSidear = () => {
  const { user } = useAuthContext();
  const { width } = useWindowDimensions();
  const [isDesktop, setIsDesktop] = useState(false);
  const router = useRouter();
  // if device is mobile setIsMobile to true
  useEffect(() => {
    if (width > 1024) {
      return setIsDesktop(true);
    }
    return setIsDesktop(false);
  }, [width]);

  const handleReferral = () => {
    if (user) {
      router.replace("/referrals");
    } else {
      router.replace("/?page=register");
    }
  };

  // naivigate to investment
  const handleInvestment = () => {
    if (user) {
      router.replace("/investment");
    } else {
      window.sessionStorage.setItem("_rdrct", "/investment");
      router.replace("/?page=login");
    }
  };
  return (
    <div className="w-full overflow-auto h-full  pr-7">
      <div className="p-2">
        {user && <Wallet />}

        {!user && (
          <div className="bg-white p-4 rounded mb-7">
            <h4 className="text-center text-slate-800 font-semibold text-[1.2rem] mb-4">
              Log in
            </h4>
            <Login />
          </div>
        )}
      </div>

      {isDesktop && (
        <div className="pl-2 pt-5 mb-5 space-y-4">
          <WinnersSlide />
          <div className="my-5">
            <WinnersList />
          </div>
          {/* <RecentVideo /> */}
          <div className="relative mt-3">
            <button
              type="button"
              onClick={handleReferral}
              className="relative block overflow-hidden mt-3  bg-gray-500 rounded-lg shadow-lg text-left bg-gradient-to-r from-gray-800 to-slate-900 w-[90%] lg:w-full"
            >
              <div className="p-5">
                <h4 className="text-[24px] leading-[32px] font-bold text-[#0bcbff]">
                  Earn 10% refering friends
                </h4>
                <div className="flex mt-7 items-center">
                  <p className="pr-2 max-w-[80%] text-sm text-gray-300">
                    Make money from refering your friends and families to
                    D-Raffles. It's easy and fun.{" "}
                  </p>
                  <div className="relative">
                    <span className="rounded-lg text-slate-900 flex justify-center items-center bg-[#0bcbff] w-[40px] h-[40px]">
                      <ChevronRightIcon width={24} height={24} />
                    </span>
                  </div>
                </div>
              </div>
            </button>
          </div>
          {/* investment button */}
          <div className="rounded-lg border-[3px] shadow border-slate-900 p-4 space-y-4 bg-gradient-to-r from-gray-900 to-slate-800">
            <h4 className="text-[24px] leading-[32px] font-bold ">
              D-Raffles Investments
            </h4>
            <p className="text-sm">
              Make 10% on ROI monthly with our limited slots of packaged
              investment{" "}
            </p>
            <button
              type="button"
              onClick={handleInvestment}
              className="bg-pink-700 text-white rounded-lg px-4 py-2 flex items-center border-[2px] border-gray-900 transition-all ease-in-out hover:shadow-lg"
            >
              <span>Get Started</span>
              <span className="ml-4 rounded-lg text-gray-300 flex justify-center items-center bg-pink-800 w-[30px] h-[30px]">
                <ChevronRightIcon width={20} height={20} />
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeftSidear;
