import React from "react";
import { useRouter } from "next/router";
import { useAuthContext } from "../../context/AuthContext";

const Agreement = () => {
  const Route = useRouter();
  const { setIsConsented } = useAuthContext();
  function handleConsent() {
    sessionStorage.setItem("invst_consent", true);
    setIsConsented(true);
  }
  function handleBack() {
    Route.push("/");
  }
  return (
    <div className="w-full min-h-full flex flex-col justify-center">
      <div className="p-[1rem] lg:p-[4rem] flex flex-col space-y-2 lg:space-y-4">
        <div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={0.5}
            stroke="currentColor"
            className="w-[3rem] h-[3rem] lg:w-[6rem] lg:h-[6rem] text-pink-300"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z"
            />
          </svg>
        </div>
        <div>
          <h2 className="text-[1.3rem] text-gray-800 font-bold">
            D-Raffles Crowd Funding/Investment Forum
          </h2>
          <h4 className="text-[0.8rem] text-pink-600 font-semibold">
            (Owned and Run by HUUMS AND LIFE GAMING Rc: 1773553)
          </h4>
          <p className="mt-4 text-slate-600 w-[500px] max-w-full">
            Invest in our growing business, ("D-Raffles") and get 10% ROI every
            month for 24 months + your capital back at the end of the 24th month
            (2 Years).{" "}
          </p>
        </div>
        <div className="flex space-x-6">
          <button
            type="button"
            className="text-indigo-600 text-sm font-semibold"
          >
            Know How it works
          </button>
          <button
            type="button"
            className="text-indigo-600 text-sm font-semibold"
          >
            View our terms and conditions
          </button>
        </div>
        <p className="text-sm text-slate-500">
          By clicking the Accept button bellow, you agree to our Terms and
          Conditions.
        </p>
        <div className="flex gap-x-3">
          <button
            onClick={handleConsent}
            type="button"
            className="btn btn-primary border-2 border-[#aa4179]"
          >
            Accept and Contiune{" "}
          </button>
          <button
            onClick={handleBack}
            type="button"
            className="btn bg-white border-2 border-slate-300 px-[2rem]"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default Agreement;
