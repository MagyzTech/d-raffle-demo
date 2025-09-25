import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Layout from "../../components/Layout";
import FadeIn from "react-fade-in";
import Axios from "axios";
import { _handleServerError } from "./../../libs/common";
import TextField from "../../components/TextField";
import { Formik, Form } from "formik";
import { string, object, ref } from "yup";
import {
  ChevronDownIcon,
  ChevronUpIcon,
  CheckCircleIcon,
  XCircleIcon,
} from "@heroicons/react/outline";
const ResetPassword = () => {
  const router = useRouter();
  const { code } = router.query;
  const [invalidToken, setInvalidToken] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [token, setToken] = useState("");
  const title = "Reset Password | D-Raffles";
  // check if token is valid

  const _check_if_code_is_valid = async () => {
    if (code) {
      try {
        const res = await Axios.get("get/verifyToken", {
          headers: {
            Authorization: `Bearer ${code}`,
            access_token: code,
            "content-type": "application/json",
          },
        });
        const { success } = res?.data;
        if (success) {
          setInvalidToken(null);
          return;
        }
        return;
      } catch (error) {
        const mssg = await _handleServerError(error);
        setInvalidToken(mssg);
      }
    }
    return;
  };

  useEffect(() => {
    _check_if_code_is_valid();
  }, [code]);

  const validate = object({
    newPassword: string()
      .required("Password is required")
      .test("len", "Must be 8 characters an above", (val) => val?.length >= 8),
    confirmPass: string()
      .required("Please confirm password")
      .oneOf([ref("newPassword"), null], "Password do not match"),
  });

  return (
    <>
      <div className="application">
        <div className="application h-screen overflow-y-scroll">
          <Layout title={title}>
            <div className="w-[500px] max-w-full py-7 mx-auto bg-gray-700 border border-slate-600 rounded sm:my-4">
              <div className="p-4 text-slate-300">
                {successMessage && (
                  <div className="flex mb-4 items-center p-3 rounded border border-green-300 bg-green-200 text-green-600">
                    <CheckCircleIcon width={20} height={20} color="green" />
                    <p className="flex-1 pl-2">{successMessage}</p>
                  </div>
                )}

                {errorMessage && (
                  <div className="flex mb-4 items-center p-3 rounded border border-red-300 bg-red-200 text-red-600">
                    <XCircleIcon width={20} height={20} color="red" />
                    <p className="flex-1 pl-2">{errorMessage}</p>
                  </div>
                )}
                <FadeIn>
                  <div className="p-2 text-2xl text-white">
                    <h3>{title}</h3>
                  </div>
                  {invalidToken ? (
                    <p>{invalidToken}</p>
                  ) : (
                    <div className="my-7 p-2">
                      <Formik
                        enableReinitialize
                        initialValues={{
                          newPassword: "",
                          confirmPass: "",
                        }}
                        validationSchema={validate}
                        onSubmit={async (values, { resetForm }) => {
                          setIsLoading(true);
                          try {
                            const res = await Axios.patch(
                              `${process.env.NEXT_URL}/reset-password`,
                              {
                                password: values.newPassword,
                                token: code,
                              }
                            );
                            const { success, message } = res?.data;
                            if (success) {
                              setSuccessMessage(message);
                              setErrorMessage("");
                              resetForm();
                              setIsLoading(false);
                              localStorage.removeItem("resetToken");
                              return;
                            }
                            setIsLoading(false);
                            setErrorMessage(message);
                            setSuccessMessage("");
                            return;
                          } catch (error) {
                            const mssg = await _handleServerError(error);
                            setIsLoading(false);
                            setErrorMessage(mssg);
                          }
                        }}
                      >
                        {(formik) => (
                          <Form className="flex justify-center">
                            <div className="w-full sm:w-[350px]">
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
                                  isLoading ? "btn-muted" : "btn-primary"
                                } btn w-full `}
                              >
                                {isLoading ? "Saving..." : "Reset Password"}
                              </button>
                            </div>

                            {/* step two */}
                          </Form>
                        )}
                      </Formik>
                    </div>
                  )}
                </FadeIn>
              </div>
            </div>
          </Layout>
        </div>
      </div>
    </>
  );
};
export default ResetPassword;
