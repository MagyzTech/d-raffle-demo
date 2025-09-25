import { useState, useEffect } from "react";
import TextFieldLite from "../TextFieldLite";
import FadeIn from "react-fade-in";
import { Formik, Form } from "formik";
import { string, object } from "yup";
import {
  IoSearchOutline,
  IoLocationSharp,
  IoCheckmarkCircle,
  IoAlertCircleSharp,
  IoPencilOutline,
} from "react-icons/io5";
import { ErrorMessage, Spinner } from "../SignupForm";
import { RiBankLine } from "react-icons/ri";
import { HiBadgeCheck } from "react-icons/hi";
import { useAuthContext } from "../../context/AuthContext";
import LoadingButton from "../LoadingButton";

const Update = () => {
  const { validate_bank, update_profile } = useAuthContext();

  // field states
  const [address, setAddress] = useState("");
  const [bank, setBank] = useState("");
  const [bankName, setBankName] = useState("");
  const [locationList, setLocationList] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [sellectedAddress, setSellectedAddress] = useState(null);
  const [bankList, setBankList] = useState([]);
  const [bankInfo, setBankInfo] = useState(null);
  const [bank_name, setBank_name] = useState("");
  const [bank_account_number, setBank_account_number] = useState("");
  const [bank_account_name, setBank_account_name] = useState("");

  // input touched states
  const [addressTouched, setAddressTouched] = useState(false);
  const [bankTouched, setBankTouched] = useState(false);
  const [bankNameTouched, setBankNameTouched] = useState(false);

  // input loading states
  const [locationLoading, setLocationLoading] = useState(false);
  const [bankLoading, setBankLoading] = useState(false);
  const [bankNamesLoading, setBankNamesLoading] = useState(false);
  const [loading, setLoading] = useState(false);

  // fields valid states
  const [addressValid, setAddressValid] = useState(undefined);
  const [bankValid, setBankValid] = useState(undefined);

  // input error states
  const [addressError, setAddressError] = useState("");
  const [bankError, setBankError] = useState("");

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
    const banks = data.data.filter(
      (bank) => bank.active === true && bank.code !== ""
    );

    setBankList(banks);
    setBankNamesLoading(false);
  };
  useEffect(() => {
    getBankList();
  }, []);

  let requestOptions = {
    method: "GET",
  };
  const getLocation = async () => {
    setLocationLoading(true);
    try {
      const response = await fetch(
        `https://api.geoapify.com/v1/geocode/autocomplete?text=${address}&apiKey=${process.env.PLACES_API_KEY}`,
        requestOptions
      );
      const data = await response.json();
      if (data?.features?.length > 0) {
        setLocationList(data?.features);
        setLocationLoading(false);
        setShowResult(true);
        setAddressError("");
      } else {
        setLocationList(null);
        setLocationLoading(false);
        setShowResult(false);
        setAddressError("No results found");
      }
    } catch (error) {
      console.log(error);
      setLocationLoading(false);
      setShowResult(false);
      setAddressError("There was an error fetching the location");
    }
  };

  // get user location
  const getUserLocations = async () => {
    if (addressTouched && address.length >= 3) {
      await getLocation();
    }
  };

  useEffect(() => {
    getUserLocations();
  }, [addressTouched]);

  const handleSelectAddress = (data) => {
    setAddress(data?.formatted);
    setShowResult(false);
    setAddressValid(true);
    setSellectedAddress(data);
  };

  // search item
  const SearchItem = ({ data }) => {
    const { properties } = data;
    const addressData = {
      address_line1: properties?.address_line1,
      address_line2: properties?.address_line2,
      category: properties?.category,
      country: properties?.country,
      country_code: properties?.country_code,
      lga: properties?.county,
      formatted: properties?.formatted,
      lat: properties?.lat,
      lon: properties?.lon,
      name: properties?.name,
      result_type: properties?.result_type,
      state: properties?.state,
      state_code: properties?.state_code,
    };

    return (
      <li
        onClick={() => handleSelectAddress(addressData)}
        className="flex items-center border-b last:border-b-0 text-slate-600 hover:bg-slate-50 hover:text-indigo-500 border-gray-100 py-2 px-5 cursor-pointer transition hover:opacity-90"
      >
        <span>
          {" "}
          <IoSearchOutline className="text-[0.9rem]" />
        </span>
        <p className="flex-1 pl-7 text-[14px] ">
          {properties?.formatted}
          <span className="block text-[12px] opacit-8">
            {properties?.state} {properties?.state_code}, {properties?.country}
          </span>
        </p>
      </li>
    );
  };

  // run api for bank validation
  async function validateBank() {
    if (bankName && bank.length === 10) {
      try {
        setBankLoading(true);
        const res = await validate_bank({ bank, bankName });
        setBankLoading(false);
        const { message, success, data } = res;
        if (success) {
          setBankValid(true);
          setBankError(null);
          setBankInfo(data);

          let bank_name = "";
          // get the bank name from the bank list where the bank id is bankInfo?.bank_id
          if (data?.bank_id) {
            bank_name = bankList.find(
              (bank) => bank.id === data?.bank_id
            )?.name;
          }
          setBank_name(bank_name);
          setBank_account_name(data?.account_name);
          setBank_account_number(data?.account_number);
          return;
        } else {
          setBankValid(false);
          setBankError(message);
          setBankInfo(null);
          setBank_name("");
          setBank_account_name("");
          setBank_account_number("");
          return;
        }
      } catch (error) {
        setBankLoading(false);
        setBankValid(undefined);
        setBankError("There was an error fetching your bank details");
        return;
      }
    }
    return;
  }

  useEffect(() => {
    if (bank && bankTouched) {
      validateBank();
    }
    return;
  }, [bank, bankTouched]);

  // location result component
  const ResultComp = () => {
    return (
      <>
        {showResult && (
          <div className="absolute w-full top-[100%] z-[30] left-0 bg-white -mt-[15px] rounded-b border border-slate-100 shadow-sm">
            <div className="w-full">
              <div>
                <ul>
                  {locationList?.map((location, index) => (
                    <SearchItem key={index} data={location} />
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </>
    );
  };

  const profileValidation = object({
    address: string().required("Please enter your location"),
    bank_account_number: string().required("Field is required"),
    bankName: string().required("Field is required"),
  });

  return (
    <div className="p-4">
      <div className="lg:px-[2rem] lg:pb-[2rem]">
        <Formik
          enableReinitialize
          initialValues={{
            address: address,
            bank_account_number: bank,
            bankName: bankName,
          }}
          validationSchema={profileValidation}
          onSubmit={async (values) => {
            if (!bankValid) {
              return setBankError(
                bankError || "Please enter a valid bank number"
              );
            }

            try {
              const newData = {
                address: sellectedAddress,
                bank_account_number: bank_account_number,
                bank_account_name: bank_account_name,
                bankName: bank_name,
              };
              setLoading(true);
              await update_profile(newData);
              setLoading(false);
            } catch (error) {
              setLoading(false);
              console.log(error);
            }
          }}
        >
          {(formik) => (
            <Form>
              <FadeIn>
                <div>
                  <div
                    style={{ gridTemplateColumns: "1fr auto" }}
                    className=" grid relative"
                  >
                    <div className="relative flex items-center transition-all">
                      <span className="absolute text-slate-400 flex items-center justify-center top-0 mt-[27px] left-0  h-[35px]  w-[40px]">
                        <IoLocationSharp className="text-[1.2rem]" />
                      </span>
                      <TextFieldLite
                        style={{ paddingLeft: "2.4rem" }}
                        name="address"
                        placeholder="example: GRA Benin City"
                        label="Location"
                        type="text"
                        onChange={(e) => {
                          setAddress(e.target.value);
                          setAddressTouched(false);
                        }}
                        onBlur={() => setAddressTouched(true)}
                      />
                    </div>

                    {locationLoading ? (
                      <div className="h-full grid place-content-center p-3 fadeIn slide_In transition-all">
                        <Spinner />
                      </div>
                    ) : (
                      addressValid !== undefined && (
                        <div className="h-full grid place-content-center p-3 fadeIn slide_In transition-all">
                          {addressValid ? (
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
                    {locationList && <ResultComp />}
                  </div>
                  {addressError && <ErrorMessage message={addressError} />}
                </div>

                {/* bank  */}
                <div>
                  {/* bank lists */}
                  <div className="relative flex items-center transition-all">
                    <span className="absolute text-slate-400 flex items-center justify-center top-[20px] left-0  h-[35px] mt-[7px] w-[40px]">
                      <RiBankLine className="text-[1.2rem]" />
                    </span>
                    <TextFieldLite
                      style={{ paddingLeft: "2.4rem" }}
                      name="bankName"
                      label="Slect Bank Name"
                      as="select"
                      onChange={(e) => {
                        setBankName(e.target.value);
                        setBankNameTouched(false);
                      }}
                      onBlur={() => setBankNameTouched(true)}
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

                  {/* bank account nuumber */}
                  <div>
                    <div
                      style={{ gridTemplateColumns: "1fr auto" }}
                      className=" grid"
                    >
                      <div className="relative flex items-center transition-all">
                        <span className="absolute text-slate-400 flex items-center justify-center top-[20px] left-0  h-[35px] mt-[7px] w-[40px]">
                          <IoPencilOutline className="text-[1.2rem]" />
                        </span>
                        <TextFieldLite
                          style={{ paddingLeft: "2.4rem" }}
                          name="bank_account_number"
                          placeholder="example: 0123456789"
                          label="Bank Account Number"
                          type="text"
                          pattern="[0-9]{10,}"
                          inputMode="numeric"
                          autoComplete="off"
                          autoCorrect="off"
                          autoCapitalize="off"
                          onChange={(e) => {
                            setBank(e.target.value);
                            setBankTouched(false);
                          }}
                          onBlur={() => setBankTouched(true)}
                        />
                      </div>

                      {bankLoading ? (
                        <div className="h-full grid place-content-center p-3 fadeIn slide_In transition-all">
                          <Spinner />
                        </div>
                      ) : (
                        bankValid !== undefined && (
                          <div className="h-full grid place-content-center p-3 fadeIn slide_In transition-all">
                            {bankValid ? (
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
                    {bankError && <ErrorMessage message={bankError} />}
                  </div>
                </div>
                {bankValid && (
                  <div className="mt-4">
                    <div
                      className="grid gap-x-1"
                      style={{ gridTemplateColumns: "auto 1fr" }}
                    >
                      <span className="text-green-500">
                        <HiBadgeCheck className="text-[1.2rem]" />
                      </span>
                      <div>
                        <p className="text-green-600 font-semibold text-sm mb-1">
                          Account details has been verified
                        </p>
                        <p className="text-xs text-slate-600">
                          We will use these informations to process your
                          payments whenever you request a payout.
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 space-y-2 border rounded border-slate-200 p-2">
                      <p className="text-xs text-slate-600 flex items-center space-x-2">
                        <span className="italic">Full Name:</span>
                        <span className="font-semibold text-slate-800">
                          {bank_account_name}
                        </span>
                      </p>
                      <p className="text-xs text-slate-600 flex items-center space-x-2">
                        <span className="italic">Account details:</span>
                        <span className="font-semibold text-slate-800">
                          {bank_account_number} - {bank_name}
                        </span>
                      </p>
                    </div>
                  </div>
                )}
              </FadeIn>

              <div className="py-4 mt-5">
                {!loading && (
                  <button className="btn btn-primary w-full" type="submit">
                    Update Profile
                  </button>
                )}
                {loading && <LoadingButton text="Updating profile..." />}
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default Update;
