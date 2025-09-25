import { Formik, Form } from "formik";
import * as Yup from "yup";
import TogglePassword from "./TogglePassword";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";
import TextFieldLite from "./TextFieldLite";
import LoadingButton from "./LoadingButton";
import { toggleSignUp } from "../libs/features/domSlice";
import { useDispatch } from "react-redux";
import {
  IoAlertCircleSharp,
  IoCheckmarkCircle,
  IoMailOutline,
  IoCallOutline,
} from "react-icons/io5";

import { createAvatar } from "@dicebear/avatars";
import * as style from "@dicebear/adventurer-neutral";

export const Spinner = () => {
  return (
    <div>
      <svg
        role="status"
        className="w-4 h-4  text-gray-200 animate-spin dark:text-gray-600 fill-blue-600"
        viewBox="0 0 100 101"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
          fill="currentColor"
        />
        <path
          d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
          fill="currentFill"
        />
      </svg>
    </div>
  );
};

export const ErrorMessage = ({ message }) => {
  return (
    <div className="text-red-600 bg-red-200 text-xs italic p-2 rounded-sm mt-[-12px] mb-2">
      <span>{message}</span>
    </div>
  );
};

const SignupForm = ({ isPartner }) => {
  const dispatch = useDispatch();
  const {
    register,
    isLoading,
    validate_email,
    validate_phone,
    validate_username,
  } = useContext(AuthContext);

  // input fields
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [username, setUsername] = useState("");

  // input touched states
  const [emailTouched, setEmailTouched] = useState(false);
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [usernameTouched, setUsernameTouched] = useState(false);

  const [avatar, setAvatar] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // fields valid states
  const [emailValid, setEmailValid] = useState(undefined);
  const [phoneValid, setPhoneValid] = useState(undefined);
  const [usernameValid, setUsernameValid] = useState(undefined);

  // input loading states
  const [emailLoading, setEmailLoading] = useState(false);
  const [phoneLoading, setPhoneLoading] = useState(false);
  const [usernameLoading, setUsernameLoading] = useState(false);

  // input error states
  const [emailError, setEmailError] = useState(null);
  const [phoneError, setPhoneError] = useState(null);
  const [usernameError, setUsernameError] = useState(null);

  // run api for email
  async function validateEmail() {
    try {
      setEmailLoading(true);
      const res = await validate_email({ email });
      setEmailLoading(false);
      const { message, success, responseType, sugessted } = res;
      if (success) {
        setEmailValid(true);
        setEmailError(null);
      } else {
        if (responseType === "WRONG_FORMAT") {
          setEmailValid(false);
          setEmailError(`${message} ${sugessted && "Suggested: " + sugessted}`);
        } else {
          setEmailValid(false);
          setEmailError(message);
        }
      }
    } catch (error) {
      setEmailLoading(false);
      setEmailValid(false);
    }
  }

  // run api for phone
  async function validatePhone() {
    try {
      setPhoneLoading(true);
      const res = await validate_phone({ phone });
      setPhoneLoading(false);
      const { message, success } = res;
      if (success) {
        setPhoneValid(true);
        setPhoneError(null);
      } else {
        setPhoneValid(false);
        setPhoneError(message);
      }
    } catch (error) {
      setPhoneLoading(false);
      setPhoneValid(false);
    }
  }

  // run api for username
  async function validateUsername() {
    try {
      setUsernameLoading(true);
      const res = await validate_username({ username });
      setUsernameLoading(false);
      const { message, success } = res;
      if (success) {
        setUsernameValid(true);
        setUsernameError(null);
      } else {
        setUsernameValid(false);
        setUsernameError(message);
      }
    } catch (error) {
      setUsernameLoading(false);
      setUsernameValid(false);
    }
  }

  useEffect(() => {
    if (email && emailTouched) {
      validateEmail();
    }
    return;
  }, [emailTouched]);

  useEffect(() => {
    if (phoneTouched && phone.length === 11) {
      validatePhone();
    }
    return;
  }, [phoneTouched]);

  useEffect(() => {
    if (usernameTouched && username.length >= 3) {
      validateUsername();
    }
    return;
  }, [usernameTouched]);

  const useAvatar = () => {
    let avatar = createAvatar(style, {
      seed: username || "smile",
      dataUri: true,
      radius: 10,
      // ... and other options
    });
    setAvatar(avatar);
  };

  useEffect(() => {
    useAvatar();
  }, []);

  useEffect(() => {
    if (usernameTouched) {
      useAvatar();
    }
  }, [usernameTouched]);

  // get referal code from localStorage and set it to state
  const [referralCode, setReferralCode] = useState("");

  useEffect(() => {
    setReferralCode(localStorage.getItem("referral") || "");
  }, []);

  const validate = Yup.object({
    new_email: Yup.string()
      .email("Email is invalid")
      .required("Email is required"),
    phone: Yup.string()
      .required("This field is Required")
      .min(11, "Must be a 11 digits numbers")
      .matches(
        /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/,
        "Phone number is not valid"
      ),
    username: Yup.string().required("Unsername is required"),
    password: Yup.string()
      .min(4, "Must be at least 4 characters")
      .required("Password is required"),
  });

  const handleToggle = () => {
    setShowPassword(showPassword ? false : true);
  };

  const handleFieldChange = (e, setField, setTouched) => {
    setField(e.target.value);
    setTouched(false);
  };

  return (
    <div className="w-full relative flex flex-col">
      {!isPartner && (
        <div className="mb-7">
          <p className="text-lg text-slate-600">
            Welcome to the home of huge winnings.
          </p>
        </div>
      )}

      <Formik
        enableReinitialize
        initialValues={{
          new_email: email,
          phone: phone,
          username: username,
          password: "",
          referral: referralCode,
        }}
        validationSchema={validate}
        onSubmit={async (values) => {
          if (!emailValid) {
            if (emailLoading) {
              return;
            }
            return setEmailError(
              emailError || "Please enter a valid email address"
            );
          }
          if (!phoneValid) {
            if (phoneLoading) {
              return;
            }
            return setPhoneError(
              phoneError || "Please enter a valid phone number"
            );
          }
          if (!usernameValid) {
            if (usernameLoading) {
              return;
            }
            return setUsernameError(
              usernameError || "Please enter a valid username"
            );
          }
          const url = localStorage.getItem("url");
          await register({
            email: values.new_email,
            phone: values.phone,
            username: values.username,
            password: values.password,
            referral: values.referral,
            url: url || "",
          });
        }}
      >
        {(errors, touched) => (
          <Form>
            <div>
              <div style={{ gridTemplateColumns: "1fr auto" }} className="grid">
                <div className="relative flex items-center transition-all">
                  <span className="absolute text-slate-400 flex items-center justify-center top-[20px] left-0  h-[35px] mt-[7px] w-[40px]">
                    <IoMailOutline className="text-[1.2rem]" />
                  </span>
                  <TextFieldLite
                    style={{ paddingLeft: "2.2rem" }}
                    name="new_email"
                    placeholder="Enter yoru email address"
                    label="Email Address"
                    type="email"
                    autoComplete="off"
                    onChange={(e) =>
                      handleFieldChange(e, setEmail, setEmailTouched)
                    }
                    onBlur={() => setEmailTouched(true)}
                  />
                </div>

                {emailLoading ? (
                  <div className="h-full grid place-content-center p-3 fadeIn slide_In transition-all">
                    <Spinner />
                  </div>
                ) : (
                  emailValid !== undefined && (
                    <div className="h-full grid place-content-center p-3 fadeIn slide_In transition-all">
                      {emailValid ? (
                        <span>
                          <IoCheckmarkCircle className="text-[1.2rem] text-green-600" />
                        </span>
                      ) : (
                        <span>
                          <IoAlertCircleSharp className="text-[1.2rem] text-red-500" />
                        </span>
                      )}
                    </div>
                  )
                )}
              </div>
              {emailError && <ErrorMessage message={emailError} />}
            </div>

            <div>
              <div
                style={{ gridTemplateColumns: "1fr auto" }}
                className=" grid"
              >
                <div className="relative flex items-center transition-all">
                  <span className="absolute text-slate-400 flex items-center justify-center top-[20px] left-0  h-[35px] mt-[7px] w-[40px]">
                    <IoCallOutline className="text-[1.2rem]" />
                  </span>
                  <TextFieldLite
                    style={{ paddingLeft: "2.2rem" }}
                    name="phone"
                    placeholder="Phone Number"
                    label="Phone"
                    type="tel"
                    autoCorrect="off"
                    autoCapitalize="off"
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setPhoneTouched(false);
                    }}
                    onBlur={() => setPhoneTouched(true)}
                  />
                </div>

                {phoneLoading ? (
                  <div className="h-full grid place-content-center p-3 fadeIn slide_In transition-all">
                    <Spinner />
                  </div>
                ) : (
                  phoneValid !== undefined && (
                    <div className="h-full grid place-content-center p-3 fadeIn slide_In transition-all">
                      {phoneValid ? (
                        <span>
                          <IoCheckmarkCircle className="text-[1.2rem] text-green-600" />
                        </span>
                      ) : (
                        <span>
                          <IoAlertCircleSharp className="text-[1.2rem] text-red-500" />
                        </span>
                      )}
                    </div>
                  )
                )}
              </div>
              {phoneError && <ErrorMessage message={phoneError} />}
            </div>
            <div
              style={{ gridTemplateColumns: "1fr auto" }}
              className="mt-4 grid gap-x-2"
            >
              <div>
                <div
                  style={{ gridTemplateColumns: "1fr auto" }}
                  className=" grid"
                >
                  <TextFieldLite
                    style={{ resize: "none" }}
                    rows="1"
                    as="textarea"
                    name="username"
                    placeholder="Username"
                    label="Create a username"
                    onChange={(e) => {
                      setUsername(e.target.value);
                      setUsernameTouched(false);
                    }}
                    autoComplete="none"
                    autoCorrect="off"
                    autoCapitalize="off"
                    onBlur={() => setUsernameTouched(true)}
                  />
                  {usernameLoading ? (
                    <div className="h-full grid place-content-center p-3 fadeIn slide_In transition-all">
                      <Spinner />
                    </div>
                  ) : (
                    usernameValid !== undefined && (
                      <div className="h-full grid place-content-center p-3 fadeIn slide_In transition-all">
                        {usernameValid ? (
                          <span>
                            <IoCheckmarkCircle className="text-[1.2rem] text-green-600" />
                          </span>
                        ) : (
                          <span>
                            <IoAlertCircleSharp className="text-[1.2rem] text-red-500" />
                          </span>
                        )}
                      </div>
                    )
                  )}
                </div>
                {usernameError && <ErrorMessage message={usernameError} />}
              </div>

              <div className="space-y-1">
                <label
                  className="font-semibold text-gray-800 text-sm"
                  htmlFor=""
                >
                  Avatar
                </label>
                <img
                  className="w-[50px] h-[50px] lg:w-[80px] lg:h-[80px] fadeIn transition"
                  alt="avatar"
                  src={avatar}
                />
              </div>
            </div>

            <div className="relative">
              <TextFieldLite
                name="password"
                placeholder="Password"
                label="Password"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                type={showPassword ? "text" : "password"}
              />
              <TogglePassword
                handleToggle={handleToggle}
                showPassword={showPassword}
              />
            </div>
            {!isPartner && (
              <>
                <hr className="border-slate-200 my-8" />
                <TextFieldLite
                  name="referral"
                  placeholder="Enter Referral Code"
                  label="Referral Code"
                  type="text"
                  readOnly={referralCode ? true : false}
                />
              </>
            )}

            <div
              className="text-gray-700 text-[12px] space-y-2 my-5"
              onClick={(e) => dispatch(toggleSignUp(false))}
            >
              <p>
                By clicking the "Sign Up" button bellow, you agree to
                D-Raffles's {""}
                <Link href="/terms" className="hover:text-gray-600 underline">
                  Terms of Use
                </Link>{" "}
                {""}. Read our
                <Link href="/privacy" className="hover:text-gray-600 underline">
                  Privacy Policy.
                </Link>
              </p>

              <p>
                Already signed up?{" "}
                <span className=" cursor-pointer text-indigo-500 hover:text-indigo-600 underline">
                  <Link href="/?page=login" as={`/account/login`}>
                    Sign In
                  </Link>
                </span>{" "}
              </p>
            </div>

            {!isLoading && (
              <button className="btn btn-primary w-full" type="submit">
                Sign Up
              </button>
            )}
            {isLoading && <LoadingButton text="Creating Account..." />}
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default SignupForm;
