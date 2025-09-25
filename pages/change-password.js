import Layout from "../components/Layout";
import { useState } from "react";
import WithAuth from "../libs/configRoute/withAuth";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";
import FadeIn from "react-fade-in";
import Link from "next/link";
import { Formik, Form } from "formik";
import { string, object, ref } from "yup";
import TextField from "../components/TextField";

const ChangePassword = () => {
  const { handleError, change_password } = useContext(AuthContext);
  const [isLoading, setIsLoading] = useState(false);

  const title = "Change Password | D-Raffles";

  const validate = object({
    oldPassword: string().required("Field is required"),
    newPassword: string()
      .required("Password is required")
      .test("len", "Must be 8 characters an above", (val) => val?.length >= 8),
    confirmPass: string()
      .required("Please confirm password")
      .oneOf([ref("newPassword"), null], "Password do not match"),
  });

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
                        className="py-4 transition hover:text-pink-600"
                      ></Link>
                      <Link
                        href="/change-password"
                        className="py-4 transition  border-b-2 border-pink-600 text-white hover:text-pink-600 font-semibold"
                      >
                        Change Password
                      </Link>
                    </div>

                    <div className="flex justify-center bg-gray-600 sm:p-4">
                      <div className="w-full sm:w-[90%] md:w-[1000px] lg:w-[800px] mx-auto rounded bg-gray-700 border border-gray-800 min-h-[200px]">
                        <FadeIn>
                          <div className="p-5 flex justify-center item-center flex-col sm:px-[10rem]">
                            <h4 className="text-center  mb-5">{title}</h4>
                            <div className="w-full">
                              <div>
                                <Formik
                                  enableReinitialize
                                  initialValues={{
                                    oldPassword: "",
                                    newPassword: "",
                                    confirmPass: "",
                                  }}
                                  validationSchema={validate}
                                  onSubmit={async (values, { resetForm }) => {
                                    setIsLoading(true);
                                    try {
                                      await change_password([
                                        values,
                                        resetForm,
                                      ]);
                                      setIsLoading(false);
                                      return;
                                    } catch (error) {
                                      setIsLoading(false);
                                      return handleError(error.message);
                                    }
                                  }}
                                >
                                  {(formik) => (
                                    <Form className="flex justify-center">
                                      <div className="w-full sm:w-[350px]">
                                        <TextField
                                          name="oldPassword"
                                          placeholder="Enter Old Password"
                                          label="Old Password"
                                          type="password"
                                        />
                                        <TextField
                                          name="newPassword"
                                          placeholder="Enter New Password"
                                          label="New Password"
                                          type="password"
                                        />
                                        <TextField
                                          name="confirmPass"
                                          placeholder="Type new password again"
                                          label="Confirm Password"
                                          type="password"
                                        />
                                        <button
                                          type={isLoading ? "button" : "submit"}
                                          disabled={isLoading}
                                          className={`${
                                            isLoading
                                              ? "btn-muted"
                                              : "btn-primary"
                                          } btn w-full `}
                                        >
                                          {isLoading
                                            ? "Saving..."
                                            : "Change Password"}
                                        </button>
                                      </div>

                                      {/* step two */}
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

export default WithAuth(ChangePassword);
