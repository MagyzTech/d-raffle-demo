import React, { useState, useEffect } from "react";
import { useAuthContext } from "../../context/AuthContext";
import { Formik, Form } from "formik";
import { string, object } from "yup";
import TextFieldLite from "../TextFieldLite";
import FadeIn from "react-fade-in";
import LoadingButton from "../LoadingButton";

export const Error = ({ message }) => {
  return (
    <div className="bg-red-200 rounded-md p-2 border border-red-500">
      <p className="text-xs font-semibold text-red-600">{message}</p>
    </div>
  );
};
const CreateDVA = ({ inComponent }) => {
  const {
    setSelectedMethod,
    bank,
    user,
    _create_dva,
    get_user_dedicated_visual_account,
  } = useAuthContext();

  //*=========================================================*//
  //   bvn, first_name, last_name, bank_code, account_number,
  //*=========================================================*//
  const [bankNamesLoading, setBankNamesLoading] = useState(false);
  const [loading, setLoading] = useState(false);

  const [errorMessage, setErrorMessage] = useState(null);
  const [bankList, setBankList] = useState([]);
  const [names, setNames] = useState({
    first_name: "",
    last_name: "",
  });

  useEffect(() => {
    if (user?.firstName && user?.lastName) {
      setNames({
        first_name: user.firstName,
        last_name: user.lastName,
      });
    }
    return () =>
      setNames({
        first_name: "",
        last_name: "",
      });
  }, [user]);

  const validate = object({
    first_name: string()
      .required("Field is required")
      .min(3, "First name must be at least 3 characters")
      .max(20, "First name must be less than 20 characters"),
    last_name: string()
      .required("Field is required")
      .min(3, "Last name must be at least 3 characters")
      .max(20, "Last name must be less than 20 characters"),
    bvn: string("Number only")
      .required("Field is required")
      .min(11, "BVN must be 11 characters")
      .max(11, "BVN must can't be more than 11 characters"),
    bank_code: string().required("Field is required"),
  });

  const url = "https://api.paystack.co/bank";
  const options = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  };
  // get list of banks from paystack
  const getBankList = async () => {
    setBankNamesLoading(true);
    const res = await fetch(url, options);
    const data = await res.json();

    // return bank.name and bank.code from data with status active is true and code is not  empty string
    const banks = data?.data.filter(
      (bank) => bank.active === true && bank.code !== ""
    );
    setBankNamesLoading(false);
    return banks;
  };

  useEffect(() => {
    const getBanksNow = async () => {
      const allBanks = await getBankList();
      setBankList(allBanks);
    };
    getBanksNow();
    return () => setBankList([]);
  }, []);

  return (
    <div className="w-full">
      {!inComponent && (
        <div className="py-4 border-b border-slate-100">
          <h3 className="text-gray-700 font-semibold text-lg">
            Create a DVA (Dedicated Visual Account)
          </h3>
        </div>
      )}

      <div className="flex flex-col gap-y-7 w-full lg:w-[600px]">
        <Formik
          enableReinitialize
          initialValues={{
            first_name: names.first_name,
            last_name: names.last_name,
            bank_code: "",
            account_number: bank?.accountNumber,
            bvn: "",
          }}
          validationSchema={validate}
          onSubmit={async (values) => {
            try {
              const response = await _create_dva(values);
              setLoading(true);
              await _create_dva(values);
              setLoading(false);
              if (response.success) {
                await get_user_dedicated_visual_account();
                console.log(response?.data);
                return;
              }
              if (response?.error) {
                setErrorMessage(response?.error);
              } else {
                setErrorMessage(response?.message);
              }

              return;
            } catch (error) {
              setLoading(false);
              console.log("error", error);
              return;
            }
          }}
        >
          {() => (
            <Form>
              <FadeIn>
                <div className="flex flex-col gap-x-4 mb-5 pt-[2rem] ">
                  {/* section for names */}
                  <div>
                    <p className="mb-4">
                      Enter First and Last name for account{" "}
                      {`${bank?.accountNumber}`}
                      <span className="block text-xs text-slate-500">
                        Please enter it in the fashion that it is assigned by
                        your bank
                      </span>
                    </p>
                    <div className="grid grid-cols-2 gap-x-3">
                      <TextFieldLite
                        name="first_name"
                        placeholder="Enter first name"
                        label="Your First Name"
                        type="text"
                      />
                      <TextFieldLite
                        name="last_name"
                        placeholder="Enter last name"
                        label="Your Last Name"
                        type="text"
                      />
                    </div>
                  </div>
                </div>
                {/* section for bank */}
                <div className="flex flex-col gap-x-4 mb-5 pt-[2rem]">
                  <div className="grid gap-y-3">
                    <div className="relative flex items-center transition-all">
                      <TextFieldLite
                        name="bank_code"
                        label={`Slect the Bank for this account number  (${bank?.accountNumber})`}
                        as="select"
                      >
                        {bankNamesLoading ? (
                          <option>Loading Banks...</option>
                        ) : (
                          <>
                            <option>Select your bank.</option>
                            {bankList.map((bank) => (
                              <option key={bank?.name} value={bank?.code}>
                                {bank?.name}
                              </option>
                            ))}
                          </>
                        )}
                      </TextFieldLite>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-x-4 mb-5 pt-[2rem]">
                  {/* section for bvn */}
                  <div>
                    <p className="mb-4">
                      Your BVN is only used to validate your account details
                      before creating a DVA for you.
                      <span className="block text-xs font-semibold text-slate-600">
                        Paystack requires that customer provides the BVN and a
                        bank account connected to that BVN, for account
                        validation. <strong>Note:</strong> D-Raffles does not
                        save your BVN in her database.
                      </span>
                    </p>
                    <div className="grid gap-x-3">
                      <TextFieldLite
                        name="bvn"
                        placeholder="BVN"
                        label="Bank Verification Number"
                        type="text"
                        pattern="[0-9]{10,}"
                        inputMode="numeric"
                        autoComplete="off"
                        autoCorrect="off"
                        autoCapitalize="off"
                      />
                    </div>
                  </div>
                </div>
                {errorMessage && <Error message={errorMessage} />}
                <div className="flex gap-x-2 mt-5">
                  <div className="relative">
                    {!loading && (
                      <button
                        type="submit"
                        className="bg-pink-600 text-white rounded-md py-2 px-5 border-2 border-pink-700 transition-all hover:bg-pink-700"
                      >
                        Create
                      </button>
                    )}
                    {loading && <LoadingButton text="Creating DVA..." />}
                  </div>
                  {!inComponent && (
                    <button
                      onClick={() => setSelectedMethod(null)}
                      className="bg-white text-gray-600 font-semibold rounded-md py-2 px-5 transition-all hover:text-pink-700 hover:underline"
                      type="button"
                    >
                      Back
                    </button>
                  )}
                </div>
              </FadeIn>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default CreateDVA;
