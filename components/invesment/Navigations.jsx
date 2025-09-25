import React from "react";
import { useAuthContext } from "../../context/AuthContext";
import { CheckCircleIcon } from "@heroicons/react/solid";
import FadeIn from "react-fade-in";
import Link from "next/link";

const NavItem = ({ isChecked, title, list }) => {
  if (isChecked)
    return (
      <li className="flex items-center text-slate-600/[.5] font-sembold space-x-1 lg:space-x-4 text-sm lg:text-[1.1rem]">
        <span>{list}.</span>
        <div className="flex space-x-2 lg:space-x-0 lg:justify-between items-center lg:flex-row-reverse lg:flex-1">
          <CheckCircleIcon className="text-green-400 w-[15px] h-[15px] lg:w-[20px] lg:h-[20px]" />
          <span>{title}</span>
        </div>
      </li>
    );
  return (
    <li className="flex items-center space-x-1 lg:space-x-4 text-sm lg:text-[1.1rem]">
      <span>{list}.</span>
      <span classame="lg:flex-1">{title}</span>
    </li>
  );
};

const Navigations = () => {
  const { isConsented, stepOne, stepTwo, stepThree, stepFour, stepFive } =
    useAuthContext();
  return (
    <div
      className="lg:w-[300px] p-[1rem] lg:p-[0] w-[100%] lg:grid lg:h-full lg:py-[2rem] lg:px-[2rem] lg:border-r border-[#eee]"
      style={{ gridTemplateRows: "auto 1fr auto" }}
    >
      <div>
        <Link href="/">
          <img
            src="/images/logo.png"
            alt="D-Raffle"
            className="w-[70px] md:w-[100px] h-auto "
          />
        </Link>
      </div>
      <div className="lg:py-[3rem] flex flex-col justify-center mt-6 lg:mt-0 border-b border-[#ececec] lg:border-transparent">
        <FadeIn>
          <ol className="space-x-5 lg:space-x-0 lg:space-y-[1.5rem] text-slate-500 flex pb-4 lg:pb-0 flex-row  lg:flex-nowrap lg:flex-col w-full overflow-hidden overflow-x-auto lg:overflow:hidden whitespace-nowrap lg:whitespace-normal">
            <NavItem isChecked={isConsented} title="Agreement" list="1" />
            <NavItem isChecked={stepOne} title="Personal Details" list="2" />
            <NavItem isChecked={stepTwo} title="Next of Kin" list="3" />
            <NavItem isChecked={stepThree} title="Bank Details" list="4" />
            <NavItem isChecked={stepFour} title="Select Slots" list="5" />
            <NavItem isChecked={stepFive} title="Payment" list="6" />
          </ol>
        </FadeIn>
      </div>
      <div className="pb-[2rem] w-full hidden lg:block">
        <ul className="space-y-3 flex flex-col text-sm w-full text-gray-400">
          <li>Terms and conditions</li>
          <li>Privacy policy</li>
        </ul>
      </div>
    </div>
  );
};

export default Navigations;
