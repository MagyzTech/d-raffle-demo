import Link from "next/link";
import { MenuIcon, XIcon } from "@heroicons/react/outline";
import { useContext, useState, useEffect } from "react";
import AuthContext from "../context/AuthContext";
import { VerifiedBadge } from "../libs/common";
import Countdown, { zeroPad } from "react-countdown";
import Image from "next/image";
import {imageSize} from "../libs/common"

const Header = () => {
  // get 6th of june 2022
  const date = new Date(2022, 6, 10, 19);
  const { user, avatar, setMenu, isVerified, showCountDown, setShowCountDown } =
    useContext(AuthContext);

  const NavLink = (
    <>
      <Link href="/" className="hover:text-gray-200">
        Home
      </Link>
      <Link href="/about-us" className="hover:text-gray-200">
        About Us
      </Link>
      <Link href="/videos" className="hover:text-gray-200">
        Videos
      </Link>
    </>
  );

  // Random component
  const Completionist = () => (
    <span className="font-bold text-black">
      Time for our first draw is here!
    </span>
  );

  // Renderer callback with condition
  const renderer = ({ days, hours, minutes, seconds, completed }) => {
    if (completed) {
      // Render a completed state
      return <Completionist />;
    } else {
      // Render a countdown
      return (
        <div className="grid grid-cols-4 gap-x-1 text-slate-200 mt-2 lg:mt-0">
          <dl
            className="rounded py-1 px-2 flex flex-col items-center shadow-sm"
            style={{
              backgroundColor: "#9C27B0",
            }}
          >
            <dd
              className="text-[1.1rem] lg:text-[1.4rem] font-[900] text-white"
              style={{ lineHeight: 1 }}
            >
              {days}
            </dd>
            <dd className="text-xs">Days</dd>
          </dl>
          <dl
            className="rounded py-1 px-2 flex flex-col items-center shadow-sm"
            style={{
              backgroundColor: "#9C27B0",
            }}
          >
            <dd
              className="text-[1.1rem] lg:text-[1.4rem] font-[900] text-white"
              style={{ lineHeight: 1 }}
            >
              {hours}
            </dd>
            <dd className="text-xs">Hours</dd>
          </dl>
          <dl
            className="rounded py-1 px-2 flex flex-col items-center shadow-sm"
            style={{
              backgroundColor: "#9C27B0",
            }}
          >
            <dd
              className="text-[1.1rem] lg:text-[1.4rem] font-[900] text-white"
              style={{ lineHeight: 1 }}
            >
              {minutes}
            </dd>
            <dd className="text-xs">Mins</dd>
          </dl>
          <dl
            className="rounded py-1 px-2 flex flex-col items-center shadow-sm"
            style={{
              backgroundColor: "#9C27B0",
            }}
          >
            <dd
              className="text-[1.1rem] lg:text-[1.4rem] font-[900] text-white"
              style={{ lineHeight: 1 }}
            >
              {seconds}
            </dd>
            <dd className="text-xs">Sec</dd>
          </dl>
        </div>
      );
    }
  };

  return (
    <div className="relative">
      {/* header countdown */}
      {showCountDown && (
        <div
          className="px-4 lg:px-10 py-2 items-center flex flex-col lg:flex-row justify-evenly gap-x-4 relative"
          style={{
            backgroundColor: "rgb(250, 241, 229)",
          }}
        >
          <div className="text-center lg:text-left">
            <h3
              className="text-[1.2rem] lg:text-[2.4rem] font-[900] m-0"
              style={{ color: "rgb(117, 0, 70)", lineHeight: 1 }}
            >
              Our First Dubai Draw
            </h3>
            <p style={{ lineHeight: 1 }} className="text-[14px] lg:text-[17px]">
              Starts in a bit! Buy more tickets to increase your chances of
              winning.
            </p>
          </div>
          <div>
            <Countdown date={date} renderer={renderer} />
          </div>
          <button
            onClick={() => setShowCountDown(false)}
            className="absolute right-3 margin-y-auto"
          >
            <XIcon width={18} height={18} />
          </button>
        </div>
      )}

      {/* main header */}
      <div className="sticky top-0 z-40 w-full backdrop-blur flex-none bg-[#1c1924] px-2 md:px-0 transition-colors duration-500 lg:z-50 md:bg-gradient-to-t from-[#211f2a]/50 to-[#510449]/50 supports-backdrop-blur:bg-white">
        <div className="cs-container header-wrap">
          <div className="flex-start p-2">
            <div className="relative">
              <Link href="/">
                  <div className="relative w-[70px] sm:w-[100px] h-[35px] sm:h-[60px]">
                    <Image
                      src="/images/logo.png"
                      alt="D-Raffles"
                      fill
                      object-fit="cover"
                      sizes={imageSize({ sm: "60px", lg: "100px" })}
                    />
                  </div>
              </Link>
            </div>
          </div>
          <div className="flex-1 text-gray-400  space-x-7 hidden sm:flex justify-center align-middle">
            {NavLink}
          </div>
          <div className="flex-end hidden sm:inline-block">
            {user ? (
              <>
                <button
                  onClick={(e) => setMenu(true)}
                  className=" md:hidden w-[30px] h-[30px] flex  justify-center item-center text-white"
                >
                  <MenuIcon width={24} height={24} />
                </button>
                <Link
                  href="/my-account"
                  className="relative items-center hidden sm:flex justify-end mb-3"
                >
                  <p className="text-sm relative text-gray-300 py-1 px-3 font-semibold rounded-full bg-[#510449]/50 mr-1 shadow-xl border border-[#64275e] ">
                    {user?.email}
                    {isVerified && (
                      <span className="ml-2 absolute right-0  -top-1 rounded-full">
                        <VerifiedBadge />
                      </span>
                    )}
                  </p>
                  <div className="relative w-[50px] h-[50px] rounded-full overflow-hidden">
                    <Image
                      src={avatar}
                      alt="user avatar"
                      fill
                      object-fit="cover"
                      sizes={imageSize({ sm: "50px", lg: "50px" })}
                    />
                  </div>
                </Link>
              </>
            ) : (
              <Link
                href="/?page=register"
                as={`/account/register`}
                className="btn btn-primary"
              >
                Sign up
              </Link>
            )}
          </div>
          <div
            className="sm:hidden flex items-center"
            onClick={(e) => setMenu(true)}
          >
            {user && (
              <span className="text-sm text-gray-300 mr-2">
                {user?.username}
              </span>
            )}
            {user ? (
              <button className=" md:hidden w-[30px] relative h-[30px] flex  justify-center border-2 border-slate-200 rounded-full items-center text-white">
                <img
                  className="w-full h-full rounded-full"
                  src={avatar}
                  alt="avatar"
                />
                

                <span className="absolute z-[5] bottom-[-4px] right-[-4px] bg-slate-600 border-2 brder-slate-600 rounded-full p-[2px]">
                  <MenuIcon width={10} height={10} />
                </span>
              </button>
            ) : (
              <button className=" md:hidden w-[30px] h-[30px] flex  justify-center items-center text-white">
                <MenuIcon width={24} height={24} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
