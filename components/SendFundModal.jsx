import { Formik, Form } from "formik";
import { string, object } from "yup";
import { useDispatch } from "react-redux";
import { useMemo, useEffect, useState } from "react";
import { useAuthContext } from "../context/AuthContext";
import { toggleFund } from "../libs/features/domSlice";
import TextFieldLite from "./TextFieldLite";
import { Spinner } from "../libs/common";

import debounce from "lodash/debounce";
import { parseInt } from "lodash";
import FadeIn from "react-fade-in";
import { useMoney } from "../libs/common";

const SendFundModal = () => {
  const dispatch = useDispatch();
  const [amount, setAmount] = useState(null);
  const [receiver, setReceiver] = useState(null);
  const [password, setPassword] = useState(null);
  const [senderWallet, setSenderWallet] = useState(null);
  const [walletBalance, setWalletBalance] = useState(null);

  const [queryResults, setQueryResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [nameisLoading, setNameIsLoading] = useState(false);
  const [reciverId, setReceiverId] = useState(null);
  const [final, setFanal] = useState(false);
  const [approved, setApproved] = useState(false);
  const [insufficient, setInsufficient] = useState(true);
  const [invalidReceiver, setInvalidReceiver] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (senderWallet) {
      if (senderWallet === "Main_wallet") {
        setWalletBalance(wallet?.Main_wallet);
      } else if (senderWallet === "Cash_wallet") {
        setWalletBalance(wallet?.Cash_wallet);
      }
      return;
    } else {
      return;
    }
  }, [senderWallet]);

  const { wallet, get_receiver_wallet, handleError, get_password, fund_me } =
    useAuthContext();

  const Transferable_wallets = [
    {
      name: "Deposit",
      title: "Main_wallet",
      value: wallet?.Main_wallet,
    },
    {
      name: "Withdraw",
      title: "Cash_wallet",
      value: wallet?.Cash_wallet,
    },
  ];
  const dataConfig = {
    wallet: receiver,
    hash: wallet?.hash,
    receiverID: reciverId,
    seletedWallet: senderWallet,
    amount: parseInt(amount),
  };

  const DEBOUNCE_DELAY = 2000;

  const debouncedChangeHandler = useMemo(
    () => debounce((userInput) => fetchQuery(userInput), DEBOUNCE_DELAY),
    []
  );

  const debouncedPasswordHandler = useMemo(
    () => debounce((userInput) => fetchPassword(userInput), DEBOUNCE_DELAY),
    []
  );

  useEffect(() => {
    setReceiverId(queryResults?._id);
  }, [queryResults]);

  useEffect(() => {
    if (amount > walletBalance) {
      setInsufficient(true);
    } else {
      setInsufficient(false);
    }
  }, [amount, walletBalance]);

  // Stop the invocation of the debounced function after unmounting
  useEffect(() => {
    return () => {
      debouncedChangeHandler.cancel();
    };
  }, [debouncedChangeHandler]);

  function handleUserInputChange(e) {
    setReceiver(e.target.value);
    debouncedChangeHandler(e.target.value);
  }

  function handleUserPasswordChange(e) {
    setPassword(e.target.value);
    debouncedPasswordHandler(e.target.value);
  }

  async function fetchQuery(accountID) {
    if (accountID && accountID.length >= 7) {
      try {
        setNameIsLoading(true);
        const data = await get_receiver_wallet(accountID);

        if (data.success) {
          setQueryResults(data.user);
          setNameIsLoading(false);
          setInvalidReceiver(false);

          return;
        } else {
          setNameIsLoading(false);
          setInvalidReceiver(true);
          setError(data.message);
          return;
        }
      } catch (error) {
        setInvalidReceiver(true);
        setError(error.message);
      }
    } else {
      return setInvalidReceiver(true);
    }
  }

  async function fetchPassword(pass) {
    if (pass && pass.length >= 4) {
      try {
        setIsLoading(true);
        const response = await get_password({ password: pass });

        if (response?.success) {
          setApproved(true);
          setIsLoading(false);
          return;
        }
        setApproved(false);
        setError(response.message);
        setInvalidReceiver(true);
        setIsLoading(false);
        return;
      } catch (error) {
        setIsLoading(false);
        setInvalidReceiver(true);
        setError(error.message);
        return;
      }
    } else {
      return setInvalidReceiver(true);
    }
  }

  const validate = object({
    amount: string()
      .required("Amount can't be null")
      .min(3, "Must be minimum N100"),
    receiver: string("Invalid input").required("Field is requied"),
  });

  const stepOne = (
    <div>
      <TextFieldLite
        name="wallet"
        label="Select Wallet"
        as="select"
        onChange={(e) => setSenderWallet(e.target.value)}
      >
        <option>Select a Wallet</option>
        {Transferable_wallets?.map((wallet, index) => {
          return (
            <option key={index} value={wallet?.title}>
              {wallet?.name} - {useMoney(wallet?.value)}
            </option>
          );
        })}
      </TextFieldLite>

      <TextFieldLite
        onChange={handleUserInputChange}
        name="receiver"
        placeholder="Receiver id"
        label="Enter Receiver wallet id"
        type="number"
      />
      {invalidReceiver && <p className="text-red-600 -mt-2 text-sm">{error}</p>}

      <div className="relative flex justify-end -mt-2 mb-3 items-center">
        <div className="relative flex-none h-3 w-3 mr-1">
          {nameisLoading && <Spinner />}
        </div>
        <p className="text-sm">
          {nameisLoading
            ? "Getting info..."
            : queryResults
            ? queryResults?.firstName
              ? `${queryResults?.firstName} ${queryResults?.lastName}`
              : `${queryResults?.username}`
            : ""}
        </p>
      </div>

      {queryResults && senderWallet && (
        <TextFieldLite
          onChange={(e) => setAmount(e.target.value)}
          name="amount"
          placeholder="Enter amount"
          label="Amount"
          type="number"
        />
      )}

      {insufficient && (
        <p className="text-red-600 text-sm">Insuficient Fund!</p>
      )}

      <div className="my-7 space-y-4">
        {reciverId && amount && !insufficient ? (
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
        {isLoading && (
          <button
            type="button"
            disabled
            className="btn btn-muted btn-md w-full"
          >
            Processing...
          </button>
        )}

        {!isLoading && (
          <button
            type="submit"
            disabled={!approved}
            className={`btn ${
              approved ? "btn-primary" : "btn-muted"
            } btn-md w-full`}
          >
            Confirm Transfer
          </button>
        )}
      </div>
    </div>
  );
  return (
    <div className="modal">
      <div className="modal-inner">
        <FadeIn>
          <div className="modal-wrapper">
            <div className="modal-container">
              <h2 className="text-center mb-7 text-xl">Transfer Fund</h2>
              <div className="my-7">
                <Formik
                  enableReinitialize
                  initialValues={{
                    amount: amount,
                    current_password: password,
                    receiver: receiver,
                    reciverID: queryResults?._id,
                  }}
                  validationSchema={validate}
                  onSubmit={async () => {
                    setIsLoading(true);
                    try {
                      await fund_me(dataConfig);
                      setIsLoading(false);
                      return;
                    } catch (error) {
                      setIsLoading(false);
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
              <button
                type="button"
                onClick={(e) => dispatch(toggleFund(false))}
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

export default SendFundModal;
