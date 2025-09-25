import Link from "next/link";
import React, { useContext, useState } from "react";
import AuthContext from "../context/AuthContext";
import Wallet from "./Wallet";

const Menu = () => {
  const { user, avatar, setMenu } = useContext(AuthContext);
  const [fadeOut, setFadeOut] = useState(false);

  const closeMenu = () => {
    setFadeOut(true);
    setTimeout(() => {
      setMenu(false);
    }, 800);
  };

  return (
    <div
      className="fixed inset-0 z-[99] overflow-hidden"
      aria-labelledby="slide-over-title"
      role="dialog"
      aria-modal="true"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div
          onClick={closeMenu}
          className={`${
            fadeOut ? "bg-opacity-0" : "bg-opacity-75"
          } absolute inset-0 bg-gray-500  transition-opacity`}
          aria-hidden="true"
        ></div>
        <div className="fixed inset-y-0 right-0 max-w-full flex">
          <div className="relative w-screen max-w-xs">
            <div className="absolute top-0 left-0 -ml-8 pt-4 pr-2 flex sm:-ml-10 sm:pr-4">
              <button
                onClick={closeMenu}
                type="button"
                className={`${
                  fadeOut ? "hidden" : ""
                } rounded-md text-gray-300 hover:text-white focus:outline-none focus:ring-2 focus:ring-white`}
              >
                <svg
                  className="h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div
              className={`h-full flex flex-col py-6 transition-all  shadow-xl overflow-y-scroll ${
                fadeOut ? "slideOut" : "slideIn"
              } ${user ? "bg-slate-800 text-slate-100" : "bg-white"}`}
            >
              <div className="relative flex-1 px-4 sm:px-6">
                <div className="absolute inset-0 px-4 sm:px-6 flex flex-col justify-between">
                  {user ? (
                    <>
                      <div>
                        <Link
                          href="/my-account"
                          className="rounded-full items-center flex flex-col justify-center mb-3"
                        >
                          <span className="w-[55px] h-[55px] flex justify-center items-center bg-slate-600 rounded-full">
                            <img
                              className="w-[50px] h-[50px] rounded-full"
                              src={avatar}
                              alt="avatar"
                            />
                          </span>
                          <span className="text-sm text-gray-300 py-1 px-3 font-semibold  ">
                            {user?.email}
                          </span>
                        </Link>
                        <Wallet />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="mt-6" onClick={closeMenu}>
                        <div className="flex flex-col space-y-4">
                          <Link
                            href="/"
                            className="hover:text-gray-300 transition-all ease-in text"
                          >
                            Home
                          </Link>
                          <Link
                            href="/about-us"
                            className="hover:text-gray-300 transition-all ease-in text"
                          >
                            About us
                          </Link>
                          <Link
                            href="/videos"
                            className="hover:text-gray-300 transition-all ease-in text"
                          >
                            Videos
                          </Link>
                          <Link
                            href="/terms"
                            className="hover:text-gray-300 transition-all ease-in text"
                          >
                            Terms of Sevices
                          </Link>
                          <Link
                            href="/privacy"
                            className="hover:text-gray-300 transition-all ease-in text"
                          >
                            Privacy Policy
                          </Link>
                          <Link
                            href="/faq"
                            className="hover:text-gray-300 transition-all ease-in text"
                          >
                            FAQ
                          </Link>
                          <Link
                            href="/support"
                            className="hover:text-gray-300 transition-all ease-in text"
                          >
                            Contact Support
                          </Link>
                        </div>
                      </div>

                      {/* buttons */}
                      <div className="space-y-3 mb-10">
                        <Link
                          href="/?page=login"
                          as={`/account/login`}
                          className="btn w-full btn-md border shadow border-pink-400 btn-primary block text-center"
                        >
                          Log in
                        </Link>
                        <Link
                          href="/?page=register"
                          as={`/account/register`}
                          className="btn w-full block text-center btn-md border  shadow border-indigo-400 btn-secondary hover:bg-[#7b42ba]"
                        >
                          Sign up
                        </Link>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;
