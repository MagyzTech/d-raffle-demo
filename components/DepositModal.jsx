import { Formik, Form } from "formik";
import { string, object } from "yup";
import { useDispatch } from "react-redux";
import { toggleDeposite } from "../libs/features/domSlice";
import { useEffect, useState } from "react";
import { usePaystackPayment } from "react-paystack";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";
import TextFieldLite from "./TextFieldLite";
import FadeIn from "react-fade-in";
import Image from "next/image";
import { CheckCircleIcon, XIcon } from "@heroicons/react/outline";
import Axios from "axios";
import { Spinner } from "../libs/common";
import LoadingButton from "./LoadingButton";

const DepositModal = () => {
  const dispatch = useDispatch();
  const [amount, setAmount] = useState(1000);
  const [fullName, setFullName] = useState();
  const [paystackLoading, setPaystackLoading] = useState(false);
  const [interswitchLoading, setInterswitchLoading] = useState(false);
  const [isPromoLoading, setIsPromoLoading] = useState(false);

  const [promo, setPromo] = useState("");
  const [promoError, setPromoError] = useState("");
  const [promoSuccess, setPromoSuccess] = useState("");
  const [errorMessage, setErrorMassage] = useState(false);
  const [successMessage, setSuccessMassage] = useState(false);
  const [isValidPromo, setIsValidPromo] = useState(false);

  const { user, fund_wallet, isLoading } = useContext(AuthContext);

  useEffect(() => {
    setFullName(`${user?.firstName} ${user?.lastName}` || user?.username);
  }, [user]);

  // ==========================================================*//
  //   paystack
  // ==========================================================*//
  const config = {
    reference: new Date().getTime().toString(),
    email: user?.email,
    amount: amount * 100,
    publicKey: process.env.PAYSTCK_KEY,
  };

  // you can call this function anytime
  const onSuccess = async (res) => {
    const data = {
      reference: res?.reference,
      chanel: "Paystack",
      amount: amount,
      promoCode: promo,
    };
    await fund_wallet(data);
    setPaystackLoading(false);
  };

  // you can call this function anytime
  const onClose = () => {
    // implementation for  whatever you want to do when the Paystack dialog closed.
    setPaystackLoading(false);
    console.log("Payment cancelled");
  };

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
        if (checkPromo) {
          initializePayment(onSuccess, onClose);
        }
      } else {
        initializePayment(onSuccess, onClose);
      }
    } else {
      setErrorMassage(true);
      setPromoError("Amount must be greater or equal to 100");
    }
  }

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

  const initializePayment = usePaystackPayment(config);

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
        promoCode: promo,
      });

      if (!res?.data?.success) {
        setPromoError(res.data.message);
        setErrorMassage(true);
        setIsPromoLoading(false);
        return;
      }
      setPromoSuccess(res.data.message);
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
    <div className="modal z-[499]">
      <div className="modal-inner">
        <FadeIn>
          {paystackLoading && <LoadingScreen />}
          <div className="modal-wrapper overflow-visible">
            <div className="modal-container relative rounded-md">
              <button
                type="button"
                onClick={(e) => dispatch(toggleDeposite(false))}
                className="absolute right-2 top-2 z-[4] bg-slate-700 w-[25px] h-[25px] rounded-full flex sm:hidden justify-center items-center text-white"
              >
                <XIcon width={15} height={15} />
              </button>
              <div className="text-center  flex flex-col items-center mt-[-30px] sm:mt-[-50px] mb-7">
                <div className="rounded-full w-[55px] h-[55px] shadow flex justify-center items-center bg-white">
                  <Image
                    height="50"
                    width="50"
                    src="/images/avatar.png"
                    quality="100"
                    alt="user"
                  />
                </div>
                <h4 className="font-semibold text-slate-800">{fullName}</h4>
                <p className="text-sm text-slate-600"> {user?.email}</p>
              </div>
              <h2 className="text-center mb-7 text-xl">Deposit</h2>
              <div className="my-7">
                <Formik
                  enableReinitialize
                  initialValues={{
                    amount: amount > 0 ? amount : "",
                    promo: promo,
                  }}
                  validationSchema={validate}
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
                        <div>
                          <p>Promo Code</p>
                          <div className="flex items-center space-x-4">
                            <span>{promo}</span>
                            <span
                              onClick={() => RESET_PROMO()}
                              className="text-red-700 text-xs flex items-center space-x-3 font-semibold cursor-pointer"
                            >
                              <XIcon width={15} height={15} />
                              REMOVE
                            </span>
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

                      {successMessage && (
                        <div className="flex text-green-700 items-center">
                          <p className="pr-5 text-xs">{promoSuccess}</p>
                          <CheckCircleIcon width={20} height={20} />
                        </div>
                      )}

                      <div className="my-7 space-y-4">
                        <button
                          onClick={handlePaystackPayment}
                          disabled={paystackLoading}
                          type="button"
                          className="w-full bg-slate-100 rounded border-gray-200  flex items-center text-left text-black p-3 px-6 hover:bg-white hover:text-gray-700 hover:shadow-2xl transition-all ease-in"
                        >
                          <img
                            width={40}
                            height={45}
                            src="/images/paystack.svg"
                            alt="Paystack_icon"
                            className="border-r border-slate-300 pr-2"
                          />
                          <div className="flex-1 ml-2">
                            <span className="block text-xs">
                              {paystackLoading
                                ? "Processing your Payment With"
                                : "Complete Payment With"}
                            </span>
                            {paystackLoading ? "Paystack..." : "Paystack"}
                          </div>
                        </button>

                        <button
                          onClick={handle_pay_with_interswitch}
                          disabled={interswitchLoading}
                          className="w-full relative bg-white border border-gray-200 flex items-center rounded text-left text-gray-700 p-3 px-6  shadow-sm hover:shadow-2xl transition-all ease-in  hover:text-gray-800"
                        >
                          <img
                            width={40}
                            height={40}
                            alt="Interswitch_logo"
                            src="https://paymentgateway.interswitchgroup.com/paymentgateway/public/images/isw_paynow_btn.png"
                          />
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
                    </Form>
                  )}
                </Formik>
              </div>

              <button
                type="button"
                onClick={(e) => dispatch(toggleDeposite(false))}
                className="btn btn-cancel"
              >
                Cancel
              </button>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default DepositModal;
