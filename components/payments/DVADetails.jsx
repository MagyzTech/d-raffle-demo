import React, { useState, useEffect } from "react";
import { useAuthContext } from "../../context/AuthContext";
import { BiCopy } from "react-icons/bi";
import Image from "next/image";
import { Formik, Form } from "formik";
import TextFieldLite from "../TextFieldLite";
import { useMoney } from "../../libs/common";
import CreateDVA, { Error } from "./CreateDVA";
import { FcRefresh } from "react-icons/fc";
import copy from "copy-to-clipboard";
import FadeIn from "react-fade-in";

const BankList = [
  {
    name: "Access Bank",
    code: "*901*",
    logo: "/bank_logos/access_bank.svg",
  },
  {
    name: "First Bank",
    code: "*894*",
    logo: "/bank_logos/first_bank.svg",
  },
  {
    name: "FCMB Bank",
    code: "*329*",
    logo: "/bank_logos/fcmb.svg",
  },
  {
    name: "Fidelty",
    code: "*770*",
    logo: "/bank_logos/fidelity_bank.svg",
  },

  {
    name: "GT Bank",
    code: `*737*50*`,
    logo: "/bank_logos/guaranty_trust_bank.svg",
  },
  {
    name: "Polaris Bank",
    code: "*833*",
    logo: "/bank_logos/polaris_bank.svg",
  },
  {
    name: "Sterling Bank",
    code: "*822*5*",
    logo: "/bank_logos/sterling_bank.svg",
  },
  {
    name: "Zenith Bank",
    code: "*966*",
    logo: "/bank_logos/zenith_bank.svg",
  },

  // {
  //   name: "First Bank",
  //   code: 891,
  //   logo: "/bank_logos/mainstreet_bank.svg",
  // },
  // {
  //   name: "First Bank",
  //   code: 891,
  //   logo: "/bank_logos/polaris_bank.svg",
  // },
  // {
  //   name: "First Bank",
  //   code: 891,
  //   logo: "/bank_logos/stanbic_ibtc.svg",
  // },
  // {
  //   name: "First Bank",
  //   code: 891,
  //   logo: "/bank_logos/sterling_bank.svg",
  // },
  // {
  //   name: "First Bank",
  //   code: 891,
  //   logo: "/bank_logos/union_bank.svg",
  // },
  // {
  //   name: "First Bank",
  //   code: 891,
  //   logo: "/bank_logos/united_bank_for_africa.svg",
  // },
  // {
  //   name: "First Bank",
  //   code: 891,
  //   logo: "/bank_logos/wema_bank.svg",
  // },
  // {
  //   name: "First Bank",
  //   code: 891,
  //   logo: "/bank_logos/zenith_bank.svg",
  // },
];

const UssdItem = ({ item }) => {
  const { amount, dva } = useAuthContext();
  const number = dva?.dedicated_account?.account_number;
  const [dialumber, setDialumber] = useState("");
  const [copy, setCopy] = useState(false);

  const _handleCopy = () => {
    setCopy(true);
    setDialumber(item?.code + amount + "*" + number + "#");
  };

  return (
    <>
      <li
        className="cursor-pointer transition-all hover:bg-slate-50 p-2 -ml-2 rounded"
        onClick={_handleCopy}
      >
        <div
          className="grid gap-x-4"
          style={{ gridTemplateColumns: "auto 1fr" }}
        >
          <div className="flex  justify-center items-center  relative">
            <div className="relative w-[40px] h-[40px] bg-white ">
              <Image
                src={item?.logo}
                alt={item?.name}
                quality={50}
                layout="fill"
                objectFit="contain"
              />
            </div>
          </div>
          <p>
            <span className="block text-sm font-semibold text-slate-500">
              {item?.name}
            </span>
            <span className="text-lg font-semibold">
              {item?.code + amount + "*" + number + "#"}
            </span>
          </p>
        </div>
      </li>
      {copy && (
        <div className="fixed w-screen h-screen top-0 left-0 z-[999]  grid place-content-center">
          <div
            className="absolute w-full h-full top-0 left-0 bg-black/40"
            onClick={() => setCopy(false)}
          ></div>
          <div className="w-[85vw] lg:w-[300px] bg-white relative z-10 rounded-md shadow p-5">
            <p className="text-center font-semibold">Dial {dialumber}</p>
            <div className="p-3 flex items-center gap-x-5">
              <button
                type="button"
                onClick={() => setCopy(false)}
                className="bg-slate-100 text-slate-700 font-semibold py-2 px-4 rounded"
              >
                Cancel
              </button>
              <a
                className="bg-pink-600 text-white font-semibold py-2 px-4 rounded"
                href={`tel:${item?.code + amount + "*" + number + "%23"}`}
              >
                Dial
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const DVADetails = () => {
  const {
    setSelectedMethod,
    amount,
    setAmount,
    sumBalance,
    bank,
    dva,
    dvaLoading,
    refreshLoading,
    _check_dva_status,
    get_user_dedicated_visual_account,
  } = useAuthContext();

  const [dvaStatus, setDvaStatus] = useState("");
  const [errorMessage, setErrorMessage] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleCopyClick = async () => {
    try {
      copy(dva?.dedicated_account?.account_number);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 1500);
    } catch (error) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (dva) {
      const { status } = dva;
      if (status === "Verified") {
        setDvaStatus("Verified");
      } else if (status === "Failed") {
        setDvaStatus("Failed");
      } else {
        setDvaStatus("Processing");
      }
    }
    return () => {
      setDvaStatus(null);
    };
  }, [dva]);
  const handle_refresh = async () => {
    await _check_dva_status();
    await get_user_dedicated_visual_account();
    setErrorMessage(response?.message);
    return;
  };

  return (
    <div className="w-full">
      <FadeIn>
        <div className="py-4 border-b border-slate-100">
          <h3 className="text-gray-700 font-semibold text-lg">
            Top Up with DVA
          </h3>
        </div>
        <div className="py-5 w-full">
          <p className="text-sm text-gray-600">
            Fund your D-Raffles Deposit Wallet using your DVA number, either
            from your bank app, a deposit slip or via USSD.
          </p>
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
          {dvaLoading && (
            <div className="flex justify-center">
              <p>Fetching DVA details...</p>
            </div>
          )}
          {dvaStatus === "Verified" ? (
            <>
              <dl
                className="lg:grid gap-2 space-y-2"
                style={{ gridTemplateColumns: "auto 1fr" }}
              >
                <dt className="lg:w-[200px] font-semibold text-slate-600">
                  Account Details
                </dt>
                <dd>
                  <div className="border-2 border-slate-300 rounded-md p-5 space-y-2">
                    <dl className="flex gap-x-2 items-center">
                      <dt className="font-semibold text-slate-600 lg:w-[200px] text-sm">
                        Account Number
                      </dt>
                      <dd className="font-semibold flex items-center">
                        <p>{dva?.dedicated_account?.account_number}</p>
                        <button
                          type="button"
                          className="flex items-ceter"
                          onClick={() => handleCopyClick()}
                        >
                          <BiCopy
                            className={`text-[1.2rem] ml-4 ${
                              copied ? "text-green-600" : "text-slate-400"
                            }`}
                          />
                          {copied && (
                            <span className="text-green-500 text-xs ml-2">
                              Copied!
                            </span>
                          )}
                        </button>
                      </dd>
                    </dl>
                    <dl className="flex gap-x-2 items-center">
                      <dt className="font-semibold text-slate-600 lg:w-[200px] text-sm">
                        Account Name
                      </dt>
                      <dd className="font-semibold">
                        {dva?.dedicated_account?.account_name}
                      </dd>
                    </dl>
                    <dl className="flex gap-x-2 items-center">
                      <dt className="font-semibold text-slate-600 lg:w-[200px] text-sm">
                        Bank Name
                      </dt>
                      <dd className="font-semibold">
                        {dva?.dedicated_account?.bank?.name}
                      </dd>
                    </dl>
                  </div>
                </dd>
              </dl>
              <dl
                className="lg:grid gap-2 space-y-2"
                style={{ gridTemplateColumns: "auto 1fr" }}
              >
                <dt className="lg:w-[200px] font-semibold text-slate-600">
                  Deposit with USSD
                </dt>
                <dd className="w-full">
                  <div>
                    <Formik
                      enableReinitialize
                      initialValues={{
                        amount: amount > 0 ? amount : "",
                      }}
                    >
                      {(formik) => (
                        <Form>
                          <div className="relative flex items-center">
                            <span className="absolute flex items-center justify-center top-[20px] left-0  h-[35px] border-r border-slate-300 mt-[7px] w-[40px]">
                              ₦
                            </span>
                            <TextFieldLite
                              onChange={(e) => setAmount(e.target.value)}
                              name="amount"
                              placeholder="Amount"
                              label="How much do you want to deposit ?"
                              type="number"
                              style={{ paddingLeft: "3rem" }}
                            />
                          </div>
                        </Form>
                      )}
                    </Formik>
                    <div className="mt-5 space-y-3">
                      <p>
                        Make sure to select Wema Bank as bank when using USSD.
                      </p>
                      <ul className="flex flex-col gap-y-3">
                        {BankList.map((item, index) => (
                          <UssdItem key={index} item={item} />
                        ))}
                      </ul>
                    </div>
                  </div>
                </dd>
              </dl>
            </>
          ) : dvaStatus === "Failed" ? (
            <dl
              className="lg:grid gap-2"
              style={{ gridTemplateColumns: "auto 1fr" }}
            >
              <dt className="lg:w-[200px] mb-3 font-semibold text-slate-600">
                Try Again
              </dt>
              <dd className="w-full">
                <div className="flex justify-center">
                  <div>
                    <div className="bg-red-100 py-1 px-4 rounded">
                      <p className="text-red-600 flex flex-col">
                        <span className="font-semibold">
                          Failed to create a DVA account for you!{" "}
                        </span>
                        <span className="text-xs">
                          Please enter your correct details and retry.{" "}
                        </span>
                      </p>
                    </div>
                    <div className="my-4">
                      <p>Possible reasons for the failure:</p>
                      <ul className="my-3 space-y-2">
                        <li className="flex flex-col text-sm">
                          <p>Incorrect BVN</p>
                          <span className="text-xs text-slate-500">
                            Please make sure you enter your correct BVN
                          </span>
                        </li>
                        <li className="flex flex-col text-sm">
                          <p>Wrong Bank Selected</p>
                          <span className="text-xs text-slate-500">
                            Make sure the bank you select is same as the one for
                            the account number {bank?.accountNumber}
                          </span>
                        </li>
                        <li className="flex flex-col text-sm">
                          <p>Wrong Names</p>
                          <span className="text-xs text-slate-500">
                            The first name and last name field must be thesame
                            with the one for account {bank?.accountNumber}
                          </span>
                        </li>
                      </ul>
                    </div>

                    <CreateDVA inComponent={true} />
                  </div>
                </div>
              </dd>
            </dl>
          ) : (
            <dl
              className="lg:grid gap-2"
              style={{ gridTemplateColumns: "auto 1fr" }}
            >
              <dt className="lg:w-[200px] font-semibold text-slate-600">
                DVA Status
              </dt>
              <dd className="w-full">
                <div className="flex flex-col space-y-3">
                  <dl className="flex items-center">
                    <dt className="mr-5 text-slate-400">Status:</dt>
                    <dd>{dva?.status}</dd>
                  </dl>
                  <dl className="flex items-center">
                    <dt className="mr-5 text-slate-400">Message:</dt>
                    <dd>{dva?.message}</dd>
                  </dl>
                  <div>{errorMessage && <Error message={errorMessage} />}</div>
                  <div>
                    <button
                      type="buton"
                      className="flex items-center"
                      onClick={handle_refresh}
                    >
                      <span className="text-sm text-slate-500 bg-slate-200 p-2 rounded-full ">
                        <FcRefresh
                          className={`${refreshLoading ? "animate-spin" : ""}`}
                        />
                      </span>
                      <span className="text-sm text-slate-500 ml-3">
                        Refresh Status
                      </span>
                    </button>
                  </div>
                </div>
              </dd>
            </dl>
          )}
          <div className="flex gap-x-2 my-5">
            <button
              onClick={() => setSelectedMethod(null)}
              className="bg-white text-gray-600 font-semibold rounded-md py-2 transition-all hover:text-pink-700 hover:underline"
              type="button"
            >
              Back
            </button>
          </div>
        </div>
      </FadeIn>
    </div>
  );
};

export default DVADetails;
