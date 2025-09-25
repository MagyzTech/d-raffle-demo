import TicketPurchase from "./TicketPurchase";
import Image from "next/image";
import {
  LightningBoltIcon,
  ScissorsIcon,
  SupportIcon,
} from "@heroicons/react/solid";
import Banners from "./Banners";
import FeatureItem from "./FeatureItem";
import { ShareIcon, ChevronRightIcon } from "@heroicons/react/outline";

import { useContext } from "react";
import { useDispatch } from "react-redux";
import { toggleBuyTicket, toggleSignUp } from "../libs/features/domSlice";
import AuthContext from "../context/AuthContext";
import AuthInitiator from "./AuthInitiator";
import Countdown from "react-countdown";
import ReviewList from "./ReviewList";
import { RWebShare } from "react-web-share";
import WinnersList from "./WinnersList";
import RecentVideo from "./RecentVideo";

import useWindowDimensions from "./useWindowDimension";
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import WinnersSlide from "./WinnersSlide";
import { imageSize } from "../libs/common";

const Center = () => {
  const { width } = useWindowDimensions();
  const router = useRouter();

  const dispatch = useDispatch();

  const { user } = useContext(AuthContext);
  const [isMobile, setIsMobile] = useState(false);

  // if device is mobile setIsMobile to true
  useEffect(() => {
    if (width < 1024) {
      return setIsMobile(true);
    }
    return setIsMobile(false);
  }, [width]);

  // get 6th of june 2022
  const date = new Date(2022, 5, 6);

  // if today is before 6th of june 2022
  const renderer = () => {
    if (date < new Date()) {
      return <HandleTicketToggle_2 />;
    } else {
      return (
        <button
          type="button"
          className="bg-green-500 hover:bg-green-700 drop-shadow-sm transition py-4 px-[1rem] rounded w-full sm:w-[unset] shadow"
        >
          <span className="drop-shadow-sm text-sm sm:text-[16px] font-semibold">
            {" "}
            Buy Ticket on: <Countdown date={date} />
            {""} (June 6TH)
          </span>
        </button>
      );
    }
  };

  const HandleTicketToggle = () => {
    if (user) {
      return (
        <Link
          href="/?page=ticket"
          as={`/buy-ticket`}
          className="bg-pink-700 text-white rounded-lg px-4 py-2 inline-flex items-center border-[2px] border-gray-900 transition-all ease-in-out hover:shadow-lg"
        >
          <span>Start Playing</span>
          <span className="ml-4 rounded-lg text-gray-300 flex justify-center items-center bg-pink-800 w-[30px] h-[30px]">
            <ChevronRightIcon width={20} height={20} />
          </span>
        </Link>
      );
    } else {
      return (
        <Link
          href="/?page=register"
          as={`/account/register`}
          className="bg-pink-700 text-white rounded-lg px-4 py-2 inline-flex items-center border-[2px] border-gray-900 transition-all ease-in-out hover:shadow-lg"
        >
          <span>Start Playing</span>
          <span className="ml-4 rounded-lg text-gray-300 flex justify-center items-center bg-pink-800 w-[30px] h-[30px]">
            <ChevronRightIcon width={20} height={20} />
          </span>
        </Link>
      );
    }
  };

  const HandleTicketClick = () => {
    if (user) {
      return (
        <Link
          href="/?page=ticket"
          as={`/buy-ticket`}
          className="mt-2 text-sm sm:text-[16px] w-full bg-gray-800 rounded-lg px-4 py-2 border shadow-sm border-slate-600 transition-all ease-in-out hover:bg-slate-900 text-center block"
        >
          Buy Tickets
        </Link>
      );
    } else {
      return (
        <Link
          href="/?page=register"
          as={`/account/register`}
          className="mt-2 text-sm sm:text-[16px] w-full bg-gray-800 rounded-lg px-4 py-2 border shadow-sm border-slate-600 transition-all ease-in-out hover:bg-slate-900 text-center block "
        >
          Buy Tickets
        </Link>
      );
    }
  };

  const HandleTicketToggle_2 = () => {
    if (user) {
      return (
        <Link
          href="/?page=ticket"
          as={`/buy-ticket`}
          className="bg-green-500 text-center hover:bg-green-700 transition py-4 px-[2rem] sm:px-[6rem] rounded w-full sm:w-[unset] shadow"
        >
          Buy Tickets
        </Link>
      );
    } else {
      return (
        <Link
          href="/?page=register"
          as={`/account/register`}
          className="bg-green-500 text-center hover:bg-green-700 transition py-4 px-[2rem] sm:px-[6rem] rounded w-full sm:w-[unset] shadow inline-block"
        >
          Buy Tickets
        </Link>
      );
    }
  };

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
    <div className="text-slate-200">
      <div className="banners">
        {/* ticket purchase */}
        <TicketPurchase />
        <div className="overflow-auto lg:pt-2 flex-1 w-full lg:w-[650px] xl:w-[750px]">
          {/* banner */}
          <Banners />
        </div>
      </div>
      <div className="fixed bottom-0 lg:relative w-full sm:py-2  sm:px-7 sm:pr-0 bg-[#333f50] z-[15] sm:z-10 shadow-md  border-t sm:border-t-0 border-gray-900 ">
        <div className="lg:sticky top-0 w-full">
          <div className="flex w-full justify-between items-center">
            <div className="grow -mb-2 md:mb-0">
              {/* share button */}
              <RWebShare
                data={{
                  text: "Hey! Check out this awsome raffle draws ticketing platform, where you can buy raffle tickets and win amazing prizes!",
                  url: "https://www.d-raffles.com/",
                  title: "D-Raffles",
                }}
              >
                <button
                  type="button"
                  className="text-white px-4 md:px-2 font-normal font-inherit flex items-center space-x-3 transition rounded py-2 hover:bg-slate-700"
                >
                  <ShareIcon width={20} height={20} />
                  <span className="hidden sm:block">Share with friends</span>
                </button>
              </RWebShare>
            </div>

            {user ? (
              <div className="flex py-2 px-4 items-center w-full sm:w-[auto] flex-col sm:flex-row justify-center sm:justify-between sm:space-x-5 text-white">
                <h4 className="text-md">₦100</h4>

                {renderer()}
              </div>
            ) : (
              <AuthInitiator />
            )}
          </div>
        </div>
      </div>

      {isMobile && (
        <div>
          <div className="pt-[2rem] mb-[1rem] border-b border-slate-900">
            <WinnersList />
          </div>
          <div className="pt-[2rem] mb-[1rem] border-b border-slate-900">
            <WinnersSlide />
          </div>
          {/* <RecentVideo /> */}
          <div className="relative p-2">
            <button
              type="button"
              onClick={handleReferral}
              className="relative block overflow-hidden mt-3 bg-gray-500 rounded-lg shadow-lg text-left bg-gradient-to-r from-slate-900 to-gray-800 w-[90%] lg:w-full"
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
          <div className="p-2">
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
        </div>
      )}

      <div className="grid bg-gray-800  px-8 py-2 lg:py-[4rem] rounded  grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 
      ">
        <FeatureItem />
      </div>

      <div className="w-full py-8 lg:py-[2rem] px-3 lg:px-8 bg-gradient-to-b from-gray-800 to-slate-700 grid grid-cols-1 sm:grid-cols-2">
        <div className="sm:pr-[2rem] mb-[15px] sm:mb-0">
          <div className="text-2xl lg:text-4xl sm:mt-6 font-[900] mb-2">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-300 to-white shadow-sm">
              One Ticket, three Chances.
            </span>
          </div>
          <h4 className="text-[16px] sm:text-[24px] font-light text-slate-300 leading-[26px] sm:leading-[42px]">
            Buy tickets and win prizes. Every Day, Every Week.
          </h4>
          <p className="sm:leading-7 text-xs sm:text-[16px] text-gray-300">
            D-Raffles gives you three chances to win different prices with one
            ticket.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-2 sm:gap-x-7">
          <div className="flex items-center flex-col">
            <div className="relative rounded-lg w-full sm:h-[150px] h-[100px] overflow-hidden">
              <Image
                src="/images/money-package.jpg"
                alt="1 Million Naira Ticket type"
                fill
                object-fit="contain"
                sizes={imageSize({ sm: "50vw", lg: "33vw" })}
              />
            </div>
            <HandleTicketClick />
          </div>
          <div className="flex items-center flex-col">
            <div className="relative rounded-lg w-full sm:h-[150px] h-[100px] overflow-hidden">
              <Image
                src="/images/land-package.jpg"
                alt="A Plot of land ticket type"
                fill
                object-fit="contain"
                sizes={imageSize({ sm: "50vw", lg: "33vw" })}
              />
            </div>
            <HandleTicketClick />
          </div>
        </div>
      </div>

      <div className="px-2 sm:px-7">
        {/* features */}

        {/* why us 0c0916 */}
        <div className="text-3xl sm:text-5xl font-extrabold mt-10 mb-6">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-violet-500">
            Why Choose Us?
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
          {/* item */}
          <div className="w-full rounded-lg bg-[#0c0916] p-4 shadow-xl">
            <div className="flex items-center w-full">
              <div className="w-[60px] h-[60px] relative">
                <Image
                  src="/images/dubai.png"
                  alt="5K Daily Draws Image"
                  fill
                  object-fit="contain"
                  sizes={imageSize({ sm: "60px", lg: "60px" })}
                />
              </div>
              <h4 className=" ml-3 flex-1 text-gray-200 font-semibold text-lg">
                Biggest Lottery Jackpot
              </h4>
            </div>
            <div className="space-y-6 mt-4 pb-4">
              <p className="leading-7 text-gray-400">
                D-Raffles promises to fulfil all obligations as to the winnings
                promised our esteemed lottery players/participants. This sets
                D-Raffles as one of the biggest lottery outfit in Nigeria today.
                With three(3) winners being sent to Dubai every week for A
                1-Week holiday (All Expense Paid including Passport processing,
                feeding, accommodation and other fun-seeking activities) with
                500,000 naira for each winner and other cash prizes being won
                every day and every week.
              </p>
              <div className="block mt-4">
                <HandleTicketToggle />
              </div>
            </div>
          </div>

          {/* item */}
          <div className="w-full rounded-lg bg-[#0f0d14] p-4 shadow-xl">
            <div className="flex items-center w-full">
              <div className="w-[50px] h-[60px] relative flex items-center text-red-500">
                <ScissorsIcon width="40" height="40" />
              </div>
              <h4 className=" ml-3 flex-1 text-gray-200 font-semibold text-lg">
                No Commision on Winning
              </h4>
            </div>
            <div className="space-y-6 mt-4 pb-4">
              <p className="leading-7 text-gray-400">
                D-Raffles handles all charges internally. So, there is no
                commission back-charged to our esteemed winners. This means
                every penny won on D-Raffles is credited to the winner without
                hidden charges whatsoever. Our esteemed winners should be more
                relaxed choosing D-Raffles as we are among the very few who
                offer this No Commission on Winnings.
              </p>
            </div>
          </div>

          {/* item */}
          <div className="w-full rounded-lg bg-[#0f0d14] p-4 shadow-xl">
            <div className="flex items-center w-full">
              <div className="w-[50px] h-[60px] relative flex items-center text-blue-500">
                <SupportIcon width="40" height="40" />
              </div>
              <h4 className=" ml-3 flex-1 text-gray-200 font-semibold text-lg">
                Dedicated Support/ Performance
              </h4>
            </div>
            <div className="space-y-6 mt-4 pb-4">
              <p className="leading-7 text-gray-400">
                Our team of experts are available 24/7 to assist you with any
                issues encountered while using our website. We’ll work with you
                until all issues are completely resolved.
              </p>
            </div>
          </div>

          {/* item */}
          <div className="w-full rounded-lg bg-[#0f0d14] p-4 shadow-xl">
            <div className="flex items-center w-full">
              <div className="w-[50px] h-[60px] relative flex items-center text-green-500">
                <LightningBoltIcon width="40" height="40" />
              </div>
              <h4 className=" ml-3 flex-1 text-gray-200 font-semibold text-lg">
                Quick Payout System
              </h4>
            </div>
            <div className="space-y-6 mt-4 pb-4">
              <p className="leading-7 text-gray-400">
                Our withdrawals takes within 6 hours of request, all withdraws
                are paid directly to your bank account at no extra charges to
                you.
              </p>
            </div>
          </div>
        </div>

        {/* how it works */}
        <div className="text-3xl sm:text-5xl font-extrabold mt-10 mb-3">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-pink-500">
            How it works
          </span>
        </div>
        <p className="sm:w-3/5 mb-4 text-sm text-gray-300">
          D-Raffles is a raffle draw game that gives players 3 different chances
          of becoming a winner with the same ticket.
        </p>
        <div className="mt-8 relative flex justify-center">
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-y-4 sm:gap-x-4 sm:gap-y-0 sm:h-[200px]">
            <div className="w-full relative p-6 rounded-lg border border-gray-700 bg-gradient-to-r from-[#241c2e]/60 to-[#190633]/10 shadow-lg">
              <h4 className="text-white text-lg font-semibold">Sign Up</h4>
              <span className="flex justify-center items-center w-[40px] h-[40px] absolute right-[1rem] shadow-2xl top-[-1rem] bg-indigo-900 rounded-full font-bold">
                1
              </span>
              <p>
                Getting started with us is easy, Click on the signup button to
                register.
              </p>
            </div>

            <div className="w-full relative p-6 rounded-lg border border-gray-700 bg-gradient-to-r from-[#241c2e]/60 to-[#190633]/10 shadow-lg ">
              <h4 className="text-white text-lg font-semibold">Fund Wallet</h4>
              <span className="flex justify-center items-center w-[40px] h-[40px] absolute right-[1rem] shadow-2xl top-[-1rem] bg-green-900 rounded-full font-bold">
                2
              </span>
              <p>
                After registering, fund your wallet by making a deposite via one
                of our deposite options.
              </p>
            </div>

            <div className="w-full p-6 relative rounded-lg border border-gray-700 bg-gradient-to-r from-[#241c2e]/60 to-[#190633]/10 shadow-lg ">
              <h4 className="text-white text-lg font-semibold">
                Buy Tickets &amp; Starting Winning
              </h4>
              <span className="flex justify-center items-center w-[40px] h-[40px] absolute right-[1rem] shadow-2xl top-[-1rem] bg-pink-900 rounded-full font-bold">
                3
              </span>
              <p>Buy a ticket and start winning.</p>
            </div>
          </div>
          <div className="hidden sm:inline-block sm:w-[300px] p-7">
            <div className="relative w-full h-[250px]">
              <Image
                src="/images/man-jumping.png"
                alt="Illustration Image"
                fill
                object-fit="contain"
                sizes={imageSize({ sm: "0px", lg: "25vw" })}
              />
            </div>
          </div>
        </div>
        <ReviewList />
      </div>
    </div>
  );
};

export default Center;
