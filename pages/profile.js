import Layout from "../components/Layout";
import { useState, useEffect } from "react";

import WithAuth from "../libs/configRoute/withAuth";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";
import FadeIn from "react-fade-in";
import Link from "next/link";
import { Formik, Form } from "formik";
import { timeAgo } from "../libs/common";
import TextField from "../components/TextField";
import { string, object } from "yup";

const Profile = () => {
  const { user, wallet, update_phone, handleWhenSuccess } =
    useContext(AuthContext);
  const title = "Profile | D-Raffles";

  const [phone, setPhone] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [fullName, setFullName] = useState(
    `${user?.firstName} ${user?.lastName}`
  );
  // input error states
  const [error, setError] = useState(null);

  useEffect(() => {
    setPhone(user?.phone);
  }, [user]);

  const profileValidation = object({
    phone: string().required("Please enter valid phone number"),
  });

  const ErrorMessage = ({ message }) => {
    return (
      <div className="text-red-600 bg-red-200 text-xs italic p-2 rounded-sm mt-[-12px] mb-2">
        <span>{message}</span>
      </div>
    );
  };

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
                        className="py-4 transition border-b-2 border-pink-600 text-white font-semibold"
                      >
                        Profile
                      </Link>
                      <Link
                        href="/payout-account"
                        className="py-4 transition hover:text-pink-600 "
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

                    <div className="flex justify-center bg-gray-600 sm:p-4">
                      <div className="w-full sm:w-[90%] md:w-[1000px] lg:w-[800px] mx-auto rounded bg-gray-700 border border-gray-800 min-h-[200px]">
                        <FadeIn>
                          <div className="p-5 flex justify-center item-center flex-col sm:px-[6rem]">
                            <h4 className="font-semibold mb-5">
                              {" "}
                              Update Profile Informaton
                            </h4>
                            <div className="w-full">
                              <div>
                                <Formik
                                  enableReinitialize
                                  initialValues={{
                                    phone: phone,
                                  }}
                                  validationSchema={profileValidation}
                                  onSubmit={async (values) => {
                                    setIsLoading(true);
                                    const res = await update_phone({
                                      phone: values.phone,
                                    });
                                    setIsLoading(false);
                                    const { success, message, UserData } = res;
                                    if (success) {
                                      setPhone(UserData?.phone);
                                      handleWhenSuccess(message);
                                      setError(null);
                                      return;
                                    } else {
                                      setError(message);
                                      return;
                                    }
                                  }}
                                >
                                  {(formik) => (
                                    <Form>
                                      <div>
                                        <p className="text-[14px]">Full Name</p>
                                        <p className="text-[20px] text-white font-semibold">
                                          {user?.full_name
                                            ? user?.full_name
                                            : fullName}
                                        </p>
                                        <p className="opacity-[.7] text-[14px]">
                                          This is the name connected with your
                                          bank.
                                        </p>
                                      </div>
                                      <div
                                        style={{
                                          gridTemplateColumns: "1fr auto",
                                        }}
                                        className=" grid mt-4 items-center"
                                      >
                                        <TextField
                                          name="phone"
                                          placeholder="Enter phone number"
                                          label="Phone"
                                          type="tel"
                                          onChange={(e) =>
                                            setPhone(e.target.value)
                                          }
                                        />
                                        <div className="ml-3 mt-2">
                                          <button
                                            type={
                                              isLoading ? "button" : "submit"
                                            }
                                            disabled={isLoading}
                                            className={`${
                                              isLoading
                                                ? "btn-muted"
                                                : "btn-primary"
                                            } btn `}
                                          >
                                            {isLoading ? "Saving..." : "Save"}
                                          </button>
                                        </div>
                                      </div>
                                      {error && (
                                        <ErrorMessage message={error} />
                                      )}

                                      <div>
                                        <div className="mb-10">
                                          <div className="flex justify-between items-center mb-3">
                                            <p className="text-sm">Location</p>
                                          </div>
                                          <div className="flex items-center">
                                            <p className="mr-3">
                                              <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-5 w-5"
                                                viewBox="0 0 20 20"
                                                fill="currentColor"
                                              >
                                                <path
                                                  fillRule="evenodd"
                                                  d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                                                  clipRule="evenodd"
                                                />
                                              </svg>
                                            </p>
                                            <h3 className="flex-1 text-md">
                                              {user?.address?.formatted}
                                            </h3>
                                          </div>
                                        </div>
                                      </div>

                                      <div className="mt-4">
                                        <dl className="dls">
                                          <dd>Email</dd>
                                          <dd>{user?.email}</dd>
                                        </dl>
                                        <dl className="dls">
                                          <dd>Username</dd>
                                          <dd>{user?.username}</dd>
                                        </dl>
                                        <dl className="dls">
                                          <dd>Account ID</dd>
                                          <dd>{wallet?.accountID}</dd>
                                        </dl>

                                        <dl className="dls">
                                          <dd>Joined</dd>
                                          <dd className="capitalize">
                                            {timeAgo(wallet?.createdAt)}
                                          </dd>
                                        </dl>
                                      </div>
                                    </Form>
                                  )}
                                </Formik>
                              </div>
                            </div>
                          </div>
                        </FadeIn>
                      </div>
                    </div>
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

export default WithAuth(Profile);
