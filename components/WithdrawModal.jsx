import { useContext, useEffect, useState, useMemo } from "react";
import FadeIn from "react-fade-in";
import AuthContext from "../context/AuthContext";
import { CreditCardIcon, XIcon } from "@heroicons/react/outline";
import { useDispatch } from "react-redux";
import { toggleWithdraw } from "../libs/features/domSlice";
import { ArrowNarrowRightIcon } from "@heroicons/react/solid";
import Link from "next/link";
import { numberWithComas, useMoney } from "../libs/common";
import debounce from "lodash/debounce";
import { Formik, Form } from "formik";
import { number, object } from "yup";
import TextFieldLite from "./TextFieldLite";
import Image from "next/image";

const WithdrawModal = () => {
  const {
    wallet,
    bank,
    isLoading,
    setIsLoading,
    get_password,
    handleError,
    request_fund,
    user,
    avatar,
    get_user_bank_details,
  } = useContext(AuthContext);
  const dispatch = useDispatch();
  const [amount, setAmount] = useState(null);
  const [password, setPassword] = useState(null);
  const [final, setFanal] = useState(false);
  const [approved, setApproved] = useState(false);
  const [insufficient, setInsufficient] = useState(true);
  const [fullName, setFullName] = useState("");
  const [bankLoading, setBankoading] = useState(false);

  const DEBOUNCE_DELAY = 1000;

  const debouncedPasswordHandler = useMemo(
    () => debounce((userInput) => fetchPassword(userInput), DEBOUNCE_DELAY),
    []
  );

  const fetchBank = async () => {
    if (!bank) {
      setBankoading(true);
      await get_user_bank_details();
      setBankoading(false);
    }
  };

  useEffect(() => {
    fetchBank();
    setFullName(`${user?.firstName} ${user?.lastName}` || user?.username);
  }, [user]);

  useEffect(() => {
    if (amount > wallet?.Cash_wallet) {
      setInsufficient(true);
      handleError("insuficient fund!");
    } else {
      setInsufficient(false);
    }
  }, [amount]);

  function handleUserPasswordChange(e) {
    setPassword(e.target.value);
    debouncedPasswordHandler(e.target.value);
  }

  async function fetchPassword(pass) {
    if (pass) {
      try {
        setIsLoading(true);
        const response = await get_password({ password: pass });

        if (response?.success) {
          setApproved(true);
          setIsLoading(false);
          return;
        }
        setApproved(false);
        handleError(response.message);
        setIsLoading(false);
        return;
      } catch (error) {
        return handleError(error.message);
      }
    } else {
      return null;
    }
  }

  const validate = object({
    amount: number()
      .required("Amount can't be null")
      .min(1000, "Must be minimum N1000"),
  });

  const stepOne = (
    <div>
      <TextFieldLite
        onChange={(e) => setAmount(e.target.value)}
        name="amount"
        placeholder="Enter amount"
        label="Amount"
        type="number"
      />

      <div className="my-7 space-y-4">
        {amount && !insufficient ? (
          <button
            onClick={() => setFanal(true)}
            type="button"
            className="btn btn-primary btn-md w-full"
          >
            Continue
          </button>
        ) : (
          <button
            type="button"
            disabled
            className="btn btn-muted btn-md w-full"
          >
            Continue
          </button>
        )}
      </div>
    </div>
  );

  const nextStep = (
    <div>
      <TextFieldLite
        onChange={handleUserPasswordChange}
        value={password}
        name="current_password"
        placeholder="Enter your password"
        label="Password"
        type="password"
      />
      <div className="my-7 space-y-4">
        {
          <button
            type={isLoading ? "button" : "submit"}
            disabled={!approved}
            className={`btn ${
              approved ? "btn-primary" : "btn-muted"
            } btn-md w-full`}
          >
            {isLoading ? "Processing..." : "Confirm Transfer"}
          </button>
        }
      </div>
    </div>
  );

  return (
    <div className="modal">
      <div className="modal-inner">
        <FadeIn>
          <div className="modal-wrapper overflow-visible">
            {bankLoading ? (
              <div className="absolute z-[200] inset-0 grid place-content-center">
                <div className="w-[200px] h-[200px] text-black  bg-white/50 grid place-content-center text-sm rounded-lg">
                  <p>Please wait...</p>
                </div>
              </div>
            ) : wallet?.Cash_wallet < 1000 ? (
              <div className="modal-container relative rounded-md">
                <button
                  type="button"
                  onClick={(e) => dispatch(toggleWithdraw(false))}
                  className="absolute right-2 top-2 z-[4] bg-slate-700 w-[25px] h-[25px] rounded-full flex sm:hidden justify-center items-center text-white"
                >
                  <XIcon width={15} height={15} />
                </button>
                <div className="w-full bg-red-200 text-red-600 p-8 rounded flex flex-col items-center text-center">
                  <img
                    className="w-[50px] h-[50px] rounded-full"
                    src={avatar}
                    alt="avatar"
                  />
                  <h4 className="text-ms font-semibold">
                    You do not have enough money for withdraw.
                  </h4>
                  <p className="text-sm">
                    The minimum amount for withdrawal is N1000
                  </p>
                </div>
                <button
                  type="button"
                  onClick={(e) => dispatch(toggleWithdraw(false))}
                  className="btn btn-cancel"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <div className="modal-container relative rounded-md">
                <button
                  type="button"
                  onClick={(e) => dispatch(toggleWithdraw(false))}
                  className="absolute right-2 top-2 z-[4] bg-slate-700 w-[25px] h-[25px] rounded-full flex sm:hidden justify-center items-center text-white"
                >
                  <XIcon width={15} height={15} />
                </button>
                <div></div>
                <div className="text-center  flex flex-col items-center sm:mt-[-30px] lg:mt-[-50px] mb-7">
                  <div className="rounded-full w-[55px] h-[55px] shadow flex justify-center items-center bg-white">
                    <img
                      className="w-[50px] h-[50px] rounded-full"
                      src={avatar}
                      alt="avatar"
                    />
                  </div>
                  <h4 className="font-semibold text-slate-800">{fullName}</h4>
                  <p className="text-sm text-slate-600"> {user?.email}</p>
                  <h3 className="text-xl font-semibold text-gray-800 my-1">
                    {useMoney(wallet?.Cash_wallet || 0)}
                  </h3>
                </div>
                <div className="flex flex-col space-y-3 items-center">
                  <h2 className="text-xl">Withdraw</h2>
                  <div className="p-3 bg-[#faebd7] rounded-lg flex text-[#778899]">
                    <CreditCardIcon width={24} height={24} />
                    <p className="text-sm flex-1 pl-2">
                      Minimum amount for withdrawal is {useMoney(1000)}
                    </p>
                  </div>
                </div>

                <div className="w-full py-3 flex flex-col items-center">
                  {!bank || !bank.accountNumber ? (
                    <div className="flex flex-col items-center my-2 space-y-3">
                      <span className="text-sm text-gray-600 text-center">
                        Add a bank account so we can pay you.
                      </span>

                      <Link
                        href="/payout-account"
                        className="py-1 px-3 flex items-center border-2 border-indigo-400 bg-indigo-200 text-indigo-600 rounded-full text-sm font-semibold"
                      >
                        <span onClick={(e) => dispatch(toggleWithdraw(false))}>
                          Go to bank settings{" "}
                          <ArrowNarrowRightIcon
                            className="ml-2"
                            width="15"
                            height="15"
                          />
                        </span>
                      </Link>
                    </div>
                  ) : (
                    <div className=" w-full">
                      <Formik
                        enableReinitialize
                        initialValues={{
                          amount: amount,
                          current_password: password,
                        }}
                        validationSchema={validate}
                        onSubmit={async (values) => {
                          try {
                            await request_fund({
                              amount: parseInt(values.amount),
                            });
                            dispatch(toggleWithdraw(false));
                            return;
                          } catch (error) {
                            return handleError(error.message);
                          }
                        }}
                      >
                        {(formik) => (
                          <Form>
                            {!final && stepOne}
                            {final && nextStep}

                            {/* step two */}
                          </Form>
                        )}
                      </Formik>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={(e) => dispatch(toggleWithdraw(false))}
                  className="btn btn-cancel bg-transparent rounded-lg"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default WithdrawModal;
