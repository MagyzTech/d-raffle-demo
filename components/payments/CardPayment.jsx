import React, { useState, useEffect } from "react";
import { useAuthContext } from "../../context/AuthContext";
import { BiCheckbox, BiCheckboxChecked } from "react-icons/bi";
import { Formik, Form } from "formik";
import { string, object } from "yup";
import { usePaystackPayment } from "react-paystack";
import TextFieldLite from "../TextFieldLite";
import FadeIn from "react-fade-in";
import Image from "next/image";
import { CheckCircleIcon, XIcon } from "@heroicons/react/outline";
import Axios from "axios";
import { imageSize, useMoney } from "../../libs/common";
import LoadingButton from "../LoadingButton";
import { useRouter } from "next/router";
import Script from "next/script";

const CardPayment = () => {
  const router = useRouter();
  const {
    setSelectedMethod,
    fund_wallet,
    amount,
    user,
    setAmount,
    sumBalance,
  } = useAuthContext();
  const [showPromotion, setShowPromotion] = useState("NO");
  const [paystackLoading, setPaystackLoading] = useState(false);
  const [interswitchLoading, setInterswitchLoading] = useState(false);
  const [isPromoLoading, setIsPromoLoading] = useState(false);

  const [promo, setPromo] = useState("");
  const [promoData, setPromoData] = useState(null);
  const [promoError, setPromoError] = useState("");
  const [promoSuccess, setPromoSuccess] = useState("");
  const [errorMessage, setErrorMassage] = useState(false);
  const [successMessage, setSuccessMassage] = useState(false);
  const [isValidPromo, setIsValidPromo] = useState(false);

  // ==========================================================*//
  //   paystack
  // ==========================================================*//
  // const config = {
  //   reference: new Date().getTime().toString(),
  //   email: user?.email,
  //   amount: amount * 100,
  //   publicKey: process.env.PAYSTCK_KEY,
  // };

  const config = {
    reference: new Date().getTime().toString(),
    email: user?.email,
    amount: amount * 100, //Amount is in the country's lowest currency. E.g Kobo, so 20000 kobo = N200
    publicKey: process.env.PAYSTCK_KEY,
  };

  const initializePayment = usePaystackPayment(config);

  // create a middleware to check if amount is greater or equal to 500 before you open the Paystack dialog only if the promo code is valid
  const checkAmountPromoPaystack = async (values) => {
    if (isValidPromo && values >= 500) {
      setPaystackLoading(true);
      return true;
    }
    setErrorMassage(true);
    setPromoError("Amount must be greater or equal to 500 to use promo code");
    return false;
  };

  // handle paystack payment
  async function handlePaystackPayment() {
    if (amount >= 100) {
      if (promo && isValidPromo) {
        const checkPromo = await checkAmountPromoPaystack(amount);
        if (checkPromo) initializePayment(onSuccess, onClose);
      } else initializePayment(onSuccess, onClose);
    } else {
      setErrorMassage(true);
      setPromoError("Amount must be greater or equal to 100");
    }
  }

  // you can call this function anything
  const onSuccess = (response) => {
    console.log(response);
    const data = {
      reference: response?.reference,
      chanel: "Paystack",
      amount: amount,
      promoCode: promo.trim(),
    };
    fund_wallet(data);
    setPaystackLoading(false);
  };

  // you can call this function anytime
  const onClose = () => {
    // implementation for  whatever you want to do when the Paystack dialog closed.
    setPaystackLoading(false);
    console.log("Payment cancelled");
  };

  // ==========================================================*//
  //   interswitch
  // ==========================================================*//

  // create a middleware to check if amount is greater or equal to 500 before you open the Paystack dialog only if the promo code is valid
  const checkAmountPromoInterswitch = async (values) => {
    if (isValidPromo && values >= 500) {
      setInterswitchLoading(true);
      return true;
    }
    setErrorMassage(true);
    setPromoError("Amount must be greater or equal to 500 to use promo code");
    return false;
  };

  async function checkout() {
    let transRef = randomReference();
    let paymentRequest = {
      merchant_code: process.env.INTERSWITCH_MARCHANT_CODE, // merchant code
      pay_item_id: process.env.INTERSWITCH_PAYMENT_ID, // marchant payment id
      txn_ref: transRef,
      amount: amount * 100,
      cust_id: user?.email,
      currency: 566,
      site_redirect_url: window.location.origin,
      onComplete: paymentCallback,
      mode: "LIVE",
    };
    const openWebPay = async () => await window.webpayCheckout(paymentRequest);
    await openWebPay();
  }

  // handle paystack payment
  async function handle_pay_with_interswitch() {
    if (promo && isValidPromo) {
      const checkPromo = await checkAmountPromoInterswitch(amount);
      if (checkPromo) {
        checkout();
      }
    } else {
      checkout();
    }
  }

  //generate a random transaction ref
  function randomReference() {
    let length = 10;
    let chars =
      "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let result = "";
    for (let i = length; i > 0; --i)
      result += chars[Math.floor(Math.random() * chars.length)];
    return result;
  }

  //callback function that gets triggered on payment success or failure
  async function paymentCallback(response) {
    if (response.amount !== undefined) {
      let transRef = randomReference();
      const data = {
        reference: transRef,
        chanel: "Interswitch",
        amount: amount,
        promoCode: promo,
      };
      await fund_wallet(data);
      setInterswitchLoading(false);
      return;
    }
    setInterswitchLoading(false);
    return;
  }

  // ==========================================================*//
  //   ispromo
  // ==========================================================*//

  const validate = object({
    amount: string()
      .required("Amount can't be null")
      .min(3, "Must be minimum N100"),
  });

  // validate promo
  async function validatePromo() {
    if (!promo) {
      setPromoError("Please enter a valid promotion code.");
      setErrorMassage(true);
      return;
    }
    try {
      setIsPromoLoading(true);
      const res = await Axios.post(`${process.env.NEXT_URL}/promo`, {
        promoCode: promo.trim(),
      });

      if (!res?.data?.success) {
        setPromoError(res.data.message);
        setErrorMassage(true);
        setIsPromoLoading(false);
        return;
      }
      setPromoSuccess(res.data.message);
      setPromoData(res.data.data);
      setErrorMassage(false);
      setSuccessMassage(true);
      setIsValidPromo(true);
      setIsPromoLoading(false);
      return;
    } catch (error) {
      setPromoError("Something went wrong, please try again");
      setErrorMassage(true);
      setIsPromoLoading(false);
    }
    // Please enter a valid promotion code.
  }

  const RESET_PROMO = () => {
    setPromo("");
    setIsValidPromo(false);
    setPromoError("");
    setPromoSuccess("");
    setErrorMassage(false);
    setSuccessMassage(false);
    setIsPromoLoading(false);
  };

  // ==========================================================*//

  const LoadingScreen = () => {
    return (
      <div className="fixed w-full h-full flex flex-col justify-center items-center inset-0 bg-black/50  text-yellow-50 text-sm z-[40]">
        <svg
          role="status"
          className="w-8 h-8  text-gray-200 animate-spin dark:text-gray-600 fill-blue-600"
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
        <p className="text-center">Please wait...</p>
      </div>
    );
  };

  return (
    <div className="w-full">
      <Script src="https://newwebpay.interswitchng.com/inline-checkout.js" />
      {paystackLoading && <LoadingScreen />}
      <FadeIn>
        <div className="py-4 border-b border-slate-100">
          <h3 className="text-gray-700 font-semibold text-lg">
            Top Up with other options
          </h3>
        </div>
        <Formik
          enableReinitialize
          initialValues={{
            amount: amount > 0 ? amount : "",
            promo: promo,
          }}
          validationSchema={validate}
        >
          {() => (
            <Form>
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
                  className="lg:grid gap-2 space-y-2"
                  style={{ gridTemplateColumns: "auto 1fr" }}
                >
                  <dt className="lg:w-[200px] font-semibold text-slate-600">
                    Amount to Add (₦){" "}
                  </dt>
                  <dd className="w-full">
                    <div className="relative flex items-center">
                      <span className="absolute flex items-center justify-center top-[20px] left-0  h-[35px] border-r border-slate-300 mt-[7px] w-[40px]">
                        ₦
                      </span>
                      <TextFieldLite
                        onChange={(e) => setAmount(parseInt(e.target.value))}
                        name="amount"
                        placeholder="Amount"
                        label="How much do you want to deposit ?"
                        type="number"
                        style={{ paddingLeft: "3rem" }}
                      />
                    </div>
                  </dd>
                </dl>
                <dl
                  className="lg:grid gap-2 space-y-2"
                  style={{ gridTemplateColumns: "auto 1fr" }}
                >
                  <dt className="lg:w-[200px] font-semibold text-slate-600">
                    Promo Code
                  </dt>
                  <dd>
                    <div>
                      <label
                        className="flex items-center gap-x-2 select-none cursor-pointer"
                        onClick={() =>
                          setShowPromotion(
                            showPromotion === "YES" ? "NO" : "YES"
                          )
                        }
                      >
                        {showPromotion === "NO" ? (
                          <BiCheckbox className="text-[1.8rem] text-slate-400" />
                        ) : (
                          <BiCheckboxChecked className="text-[1.8rem] text-indigo-600" />
                        )}

                        <span className="font-semibold text-slate-600">
                          {" "}
                          Have a promo Code?
                        </span>
                      </label>
                    </div>
                    {showPromotion === "YES" && (
                      <div>
                        {errorMessage && (
                          <div className="flex rounded relative bg-[#fbf4ae] text-[#4c4d50] p-2">
                            <p className="pr-5 text-[12px]">
                              <strong>ERROR: </strong>
                              {promoError}
                            </p>
                            <button
                              type="button"
                              className="absolute top-2 right-3"
                              onClick={() => setErrorMassage(false)}
                            >
                              <XIcon width={15} height={15} />
                            </button>
                          </div>
                        )}

                        {isValidPromo ? (
                          <div className="rounded border border-dashed border-black overflow-hidden mt-7 bg-[#f5fffa]">
                            <div className="p-[20px]">
                              <div className="flex items-center pb-4">
                                <p className="flex-1 font-bold text-black">
                                  [{promoData?.code}]
                                </p>
                                <button
                                  onClick={() => RESET_PROMO()}
                                  className="text-red-700 text-xs flex items-center space-x-3 font-semibold cursor-pointer ml-4"
                                >
                                  <XIcon width={15} height={15} />
                                  REMOVE
                                </button>
                              </div>

                              {/*  */}
                              {promoData?.promoAmountType === "Flat" ? (
                                <>
                                  <span>
                                    {useMoney(promoData?.promoAmount || 0)}
                                  </span>
                                  <span>
                                    bonus when you deposit {useMoney(5000)}.
                                  </span>
                                </>
                              ) : (
                                <>
                                  <div className="flex flex-col mt-5">
                                    <dl className="flex justify-between sm:flex-row flex-col border-t border-gray-300 py-3">
                                      <dd className="font-bold text-lg leading-[20px]">
                                        {promoData?.minPercent}%
                                        <span className="block text-[11px] font-semibold text-black/60 uppercase">
                                          percent bonus
                                        </span>
                                      </dd>
                                      <dd className="sm:text-right text-[14px] text-black/80">
                                        Deposit between{" "}
                                        <span className="font-semibold">
                                          {useMoney(500)}
                                        </span>{" "}
                                        and{" "}
                                        <span className="font-semibold">
                                          {useMoney(2000)}.
                                        </span>{" "}
                                      </dd>
                                    </dl>
                                    <dl className="flex justify-between sm:flex-row flex-col  border-t border-gray-300 py-3">
                                      <dd className="font-bold text-lg leading-[20px]">
                                        {promoData?.midPercent}%
                                        <span className="block text-[11px] font-semibold text-black/60 uppercase">
                                          percent bonus
                                        </span>
                                      </dd>
                                      <dd className="sm:text-right text-[14px] text-black/80">
                                        Deposit between{" "}
                                        <span className="font-semibold">
                                          {useMoney(2001)}
                                        </span>{" "}
                                        and{" "}
                                        <span className="font-semibold">
                                          {useMoney(4999)}.
                                        </span>{" "}
                                      </dd>
                                    </dl>
                                    <dl className="flex justify-between sm:flex-row flex-col  border-t border-gray-300 py-3">
                                      <dd className="font-bold text-lg leading-[20px]">
                                        {promoData?.maxPercent}%
                                        <span className="block text-[11px] font-semibold text-black/60 uppercase">
                                          percent bonus
                                        </span>
                                      </dd>
                                      <dd className="sm:text-right text-[14px] text-black/80">
                                        Deposit of{" "}
                                        <span className="font-semibold">
                                          {useMoney(5000)}
                                        </span>{" "}
                                        and above.
                                      </dd>
                                    </dl>
                                  </div>
                                </>
                              )}

                              {/*  */}
                              {successMessage && (
                                <div className="flex text-green-700 items-center border-t border-gray-200 pt-4">
                                  <p className="pr-5 text-xs">{promoSuccess}</p>
                                  <CheckCircleIcon width={20} height={20} />
                                </div>
                              )}
                            </div>
                          </div>
                        ) : (
                          <div className="flex relative items-end space-x-2">
                            <div className="-mb-4">
                              <TextFieldLite
                                onChange={(e) => setPromo(e.target.value)}
                                name="promo"
                                placeholder="Promo code"
                                label="Promo Code"
                                type="text"
                              />
                            </div>
                            {isPromoLoading ? (
                              <LoadingButton width={true} />
                            ) : (
                              <button
                                type="button"
                                disabled={isPromoLoading}
                                onClick={() => validatePromo()}
                                className="h-[40px] bg-purple-500 flex items-center px-5 rounded relative mt-2 font-semibold text-white shadow-sm transition hover:bg-purple-600"
                              >
                                Apply
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </dd>
                </dl>
                <dl
                  className="lg:grid gap-2 space-y-2"
                  style={{ gridTemplateColumns: "auto 1fr" }}
                >
                  <dt className="lg:w-[200px] font-semibold text-slate-600">
                    Payment Option
                  </dt>
                  <dd>
                    <div className="grid gap-2 lg:grid-cols-2">
                      <div>
                        <button
                          onClick={() => handlePaystackPayment()}
                          disabled={paystackLoading}
                          type="button"
                          className="w-full bg-white rounded border-2 border-gray-300  flex items-center text-left text-black p-3 px-6 hover:bg-white hover:text-gray-700 hover:shadow-lg transition-all ease-in"
                        >
                          <div className="h-[28px] w-[28px] relative">
                            <Image
                              src="/images/paystack.svg"
                              alt="Paystack"
                              object-fit="cover"
                              priority
                              fill
                              sizes="30px"
                            />
                          </div>
                          <div className="flex-1 ml-2 pl-2 border-l border-slate-200">
                            <span className="block text-xs">
                              {paystackLoading
                                ? "Processing your Payment With"
                                : "Complete Payment With"}
                            </span>
                            {paystackLoading ? "Paystack..." : "Paystack"}
                          </div>
                        </button>
                      </div>
                      <div>
                        <button
                          onClick={handle_pay_with_interswitch}
                          disabled={interswitchLoading}
                          className="w-full relative bg-white border-2 border-slate-300 flex items-center rounded text-left text-gray-700 p-3 px-6  shadow-sm hover:shadow-lg transition-all ease-in  hover:text-gray-800"
                        >
                          <div className="h-[28px] w-[28px] relative">
                            <Image
                              src="https://paymentgateway.interswitchgroup.com/paymentgateway/public/images/isw_paynow_btn.png"
                              alt="Interswitch"
                              object-fit="cover"
                              priority={true}
                              fill
                              sizes="28px"
                            />
                          </div>
                          <div className="flex-1 ml-2">
                            <span className="block text-xs">
                              {interswitchLoading
                                ? "Processing your Payment With"
                                : "Complete Payment With"}
                            </span>
                            <span>
                              {interswitchLoading
                                ? "Interswitch..."
                                : "Interswitch"}
                            </span>
                          </div>
                        </button>
                      </div>
                    </div>
                    <div className="flex gap-x-2 mt-5">
                      <button
                        onClick={() => setSelectedMethod(null)}
                        className="bg-white text-gray-600 font-semibold rounded-md py-2 transition-all hover:text-pink-700 hover:underline"
                        type="button"
                      >
                        Back
                      </button>
                    </div>
                  </dd>
                </dl>
              </div>
            </Form>
          )}
        </Formik>
      </FadeIn>
    </div>
  );
};

export default CardPayment;
