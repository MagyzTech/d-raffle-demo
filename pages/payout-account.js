import Layout from "../components/Layout";
import { useState, useEffect } from "react";
import WithAuth from "../libs/configRoute/withAuth";
import { useAuthContext } from "../context/AuthContext";
import FadeIn from "react-fade-in";
import Link from "next/link";
import { Formik, Form } from "formik";
import { string, object } from "yup";
import TextField from "../components/TextField";

const PayoutAccount = () => {
  const { bank, user, get_user_bank_details } = useAuthContext();
  const title = "Payout Account | D-Raffles";
  const [bankLoading, setBankoading] = useState(false);

  const fetchBank = async () => {
    setBankoading(true);
    if (!bank) await get_user_bank_details();
    setBankoading(false);
  };
  useEffect(() => {
    fetchBank();
  }, [user]);

  return (
    <div className="application">
      <div className="application h-screen overflow-y-scroll">
        <Layout title={title}>
          <div className="flex w-full h-full overflow-hidden text-gray-300">
            <div className="w-full min-h-full flex flex-wrap mx-auto">
              <div className="w-full">
                <div className="bg-gray-700">
                  <div className="w-full relative">
                    <div className="w-full border-b border-gray-800 p-4">
                      <h3 className="text-lg text-center sm:text-left font-sembold">
                        Account Settings
                      </h3>
                    </div>
                    <div className="w-full border-b border-gray-800 px-4 flex justify-center items-center space-x-4">
                      <Link
                        href="/profile"
                        className="py-4 transition hover:text-pink-600"
                      >
                        Profile
                      </Link>
                      <Link
                        href="/payout-account"
                        className="py-4 transition border-b-2 border-pink-600 text-white hover:text-pink-600 font-semibold"
                      >
                        Payout Account
                      </Link>
                      <Link
                        href="/change-password"
                        className="py-4 transition hover:text-pink-600 "
                      >
                        Change Password
                      </Link>
                    </div>
                    {bankLoading ? (
                      <div className="absolute z-[200] inset-0 grid place-content-center">
                        <div className="w-[200px] h-[200px] text-black  bg-white/50 grid place-content-center text-sm rounded-lg">
                          <p>Please wait...</p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex justify-center bg-gray-600 sm:p-4">
                        <div className="w-full sm:w-[90%] md:w-[1000px] lg:w-[800px] mx-auto rounded bg-gray-700 border border-gray-800 min-h-[200px]">
                          <FadeIn>
                            <div className="p-5 flex justify-center item-center flex-col sm:px-[10rem]">
                              <h4 className="text-center  mb-5">{title}</h4>
                              <div className="w-full">
                                <div className="grid place-content-center gap-4 text-center">
                                  <div>
                                    <p>Account Number</p>
                                    <h4 className="text-[1.5rem]">
                                      {bank?.accountNumber}
                                    </h4>
                                  </div>
                                  <div>
                                    <p>Bank</p>
                                    <h4 className="text-[1.5rem]">
                                      {bank?.bank}
                                    </h4>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </FadeIn>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Layout>
      </div>
    </div>
  );
};

export default WithAuth(PayoutAccount);
