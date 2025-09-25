import React from "react";
import { useAuthContext } from "../../context/AuthContext";
import Image from "next/image";
import { CgRadioChecked, CgRadioCheck } from "react-icons/cg";
import { BsFillPatchCheckFill } from "react-icons/bs";
import { useRouter } from "next/router";
import { useMoney } from "../../libs/common";
import { FcFlashOn } from "react-icons/fc";
import FadeIn from "react-fade-in";

export const TopupInfo = () => {
  return (
    <div className="bg-indigo-50 p-2 rounded-sm flex">
      <FcFlashOn className="text-[2rem] mr-2" />
      <p className="text-sm text-slate-700 flex-1">
        You can speed up your deposit process by using our new integrated
        Dedicated Visual Account (DVA) number. With your DVA, you can top-up
        your account balance using Direct bank transfer and USSD any where, any
        time. No Redirect, No OTP, No Debit or Credit Card Details needed.
      </p>
    </div>
  );
};

const Method = () => {
  const router = useRouter();
  const { setSelectedMethod, setMethod, method, sumBalance } = useAuthContext();
  // go back to previous page
  const _handleClose = (e) => {
    router.replace("/");
  };

  return (
    <div className="w-full">
      <FadeIn>
        <div className="py-4 border-b border-slate-100">
          <h3 className="text-gray-700 font-semibold text-lg">
            Top Up Account Balance
          </h3>
        </div>
        <div className="py-5 w-full">
          <TopupInfo />
        </div>
        <div className="flex flex-col gap-y-7">
          <dl
            className="grid gap-2"
            style={{ gridTemplateColumns: "auto 1fr" }}
          >
            <dt className="lg:w-[200px] font-semibold text-slate-600">
              Current Banlance{" "}
            </dt>
            <dd className="font-bold ">{useMoney(sumBalance)}</dd>
          </dl>
          <dl
            className="lg:grid space-y-2"
            style={{ gridTemplateColumns: "auto 1fr" }}
          >
            <dt className="lg:w-[200px] font-semibold text-slate-600">
              Payment Method
            </dt>
            <dd>
              <ul className="flex flex-col gap-y-5">
                <li>
                  <div>
                    <input
                      id="dva"
                      type="radio"
                      name="paymentMethod"
                      value={method}
                      onChange={() => setMethod("dva")}
                      className="hidden"
                    />
                    <label
                      htmlFor="dva"
                      className="cursor-pointer relative select-none"
                    >
                      <div className="absolute right-4 top-4 flex flex-col">
                        <div className="flex items-center">
                          <BsFillPatchCheckFill className="text-[1rem] text-indigo-600" />
                          <p
                            className="ml-2 font-semibold text-xs lg:text-sm text-slate-700"
                            style={{ lineHeight: 1 }}
                          >
                            <span className="hidden lg:block">Highly</span>{" "}
                            Recommended
                          </p>
                        </div>
                        <span className="hidden lg:block text-slate-400 text-xs">
                          Make your deposit with a relaxed mind.
                        </span>
                      </div>
                      <div
                        className={`reative rounded border-2 border-slate-100 shadow-sm p-4 transition-all hover:border-indigo-500 ${
                          method === "dva" ? "border-indigo-500  shadow-md" : ""
                        }`}
                      >
                        <p
                          className="text-lg text-slate-700 font-semibold grid gap-x-2"
                          style={{ gridTemplateColumns: "auto 1fr" }}
                        >
                          <span className="">
                            {method === "dva" ? (
                              <CgRadioChecked
                                className={`text-[1.2rem] text-indigo-600`}
                              />
                            ) : (
                              <CgRadioCheck
                                className={`text-[1.2rem] text-slate-400`}
                              />
                            )}
                          </span>

                          <span style={{ lineHeight: 1 }}>
                            Pay with DVA
                            <span className="block text-sm text-slate-600 mt-1">
                              Dedicated Visual Account
                            </span>
                            <span className="block text-xs text-slate-500 mt-2 lg:w-[400px] max-w-full">
                              Fund your D-Raffles Deposit Wallet using your DVA
                              number, either from your bank app, a deposit slip
                              or via USSD.
                            </span>
                          </span>
                        </p>
                      </div>
                    </label>
                  </div>
                </li>
                <li>
                  <div>
                    <input
                      id="card"
                      type="radio"
                      name="paymentMethod"
                      value={method}
                      onChange={() => setMethod("card")}
                      className="hidden"
                    />
                    <label
                      htmlFor="card"
                      className="cursor-pointer select-none"
                    >
                      <div
                        className={`reative rounded border-2 border-slate-100 shadow-sm p-4 transition-all hover:border-indigo-500 ${
                          method === "card"
                            ? "border-indigo-500  shadow-md"
                            : ""
                        }`}
                      >
                        <p
                          className="text-lg text-slate-700 font-semibold grid gap-x-2 items-center"
                          style={{ gridTemplateColumns: "auto 1fr" }}
                        >
                          <span className="">
                            {method === "card" ? (
                              <CgRadioChecked
                                className={`text-[1.2rem] text-indigo-600`}
                              />
                            ) : (
                              <CgRadioCheck
                                className={`text-[1.2rem] text-slate-400`}
                              />
                            )}
                          </span>
                          Pay with Other Options
                        </p>
                        <div
                          className="flex flex-col lg:grid gap-x-3 mt-2"
                          style={{ gridTemplateColumns: "1fr auto" }}
                        >
                          <p className="text-sm lg:text-[16px]">
                            Available options are{" "}
                          </p>
                          <div className="flex items-center gap-x-3 mt-2">
                            <div className="relative">
                              <Image
                                src="/paystack-logo-vector.svg"
                                alt="Paystack"
                                width={120}
                                height={40}
                                objectFit="cover"
                                priority={true}
                                quality={70}
                              />
                            </div>
                            <div className="relative ">
                              <Image
                                src="/interswitch-logo-png.png"
                                alt="Interswitch"
                                width={120}
                                height={30}
                                objectFit="contain"
                                priority={true}
                                quality={70}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </label>
                  </div>
                </li>
              </ul>
              <div className="flex gap-x-2 mt-5">
                <button
                  onClick={() => setSelectedMethod(method)}
                  type="button"
                  className="bg-pink-600 text-white rounded-md py-2 px-5 border-2 border-pink-700 transition-all hover:bg-pink-700"
                >
                  Next
                </button>
                <button
                  onClick={_handleClose}
                  className="bg-white text-gray-600 font-semibold rounded-md py-2 px-5 transition-all hover:text-pink-700 hover:underline"
                  type="button"
                >
                  Cancel
                </button>
              </div>
            </dd>
          </dl>
        </div>
      </FadeIn>
    </div>
  );
};

export default Method;
