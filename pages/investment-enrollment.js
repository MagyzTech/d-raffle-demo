import Layout from "../components/Layout";
import { useState, useEffect } from "react";
import { useAuthContext } from "../context/AuthContext";
import FadeIn from "react-fade-in";
import Link from "next/link";
// import TextField from "../components/TextField";
import TextFieldLite from "../components/TextFieldLite";
import { Formik, Form, useFormik, useField } from "formik";
import * as Yup from "yup";
import { useMoney } from "../libs/common";

const FieldComponent = ({ label, error, helperText, ...props }) => {
  return (
    <div className="flex flex-col space-y-2 w-full mb-4">
      <label>{label}</label>
      <input
        {...props}
        className={`bg-white border ${
          error ? "border-[#ff3b3b]" : "border-slate-500"
        } `}
      />
      {helperText && (
        <p
          className="text-sm"
          style={{ color: `${error ? "#ff3b3b" : "#666"}` }}
        >
          {helperText}
        </p>
      )}
    </div>
  );
};

const validate = Yup.object({
  amount: Yup.string().required("Field is required"),
  title: Yup.string().required("Title is required"),
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  address: Yup.string().required("Address is required"),
  state: Yup.string().required("Field is required"),
  city: Yup.string().required("Field is required"),
  nextOf_kin_name: Yup.string().required("Field is required"),
  nextOf_kin_address: Yup.string().required("Field is required"),
  nextOf_kin_relationship: Yup.string().required("Field is required"),
  nextOf_kin_phone: Yup.string().required("Field is required"),
  referral: Yup.string().required("Field is required"),

  investment_unit: Yup.number()
    .max(500, "Maximum is 500 units")
    .min(1, "Must be more than 1 unit"),
  phone: Yup.string()
    .required("This field is Required")
    .matches(
      /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/,
      "Phone number is not valid"
    ),
  email: Yup.string().email("Email is invalid").required("Email is required"),
});

const InvestmentEnrollement = () => {
  const { enroll } = useAuthContext();
  const title = "Investment Enrollement | D-Raffles";

  const [amount, setAmount] = useState("");
  const [unit, setUnit] = useState(1);
  const [equity, setEquity] = useState(0);
  const [incomeProjecton, setincomeProjection] = useState(0);
  const [enrolled, setEnroled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [investmentType, setInvestmentType] = useState("equity"); //roi || equity

  // useFormik function
  const formik = useFormik({
    validationSchema: validate,
    enableReinitialize: true,
    initialValues: {
      title: "",
      firstName: "",
      lastName: "",
      middleName: "",
      address: "",
      state: "",
      city: "",
      phone: "",
      phone2: "",
      email: "",
      nextOf_kin_name: "",
      nextOf_kin_address: "",
      nextOf_kin_relationship: "",
      nextOf_kin_phone: "",
      investment_unit: 1,
      amount: "",
      equity: "",
      annualProjection: 30000000,
      referral: "",
      investmentType: "",
      roi: "",
      type: "equity",
    },
    onSubmit: async (values) => {
      try {
        setLoading(true);
        const response = await enroll({ ...values });
        if (response?.success) {
          setEnroled(true);
          setData(response?.data);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    },
  });

  const handleChange = () => {
    const shares = 30000000; //values at 300 and 33 million, 300 and 33 thousand, 300 and 33 naira
    const percent = (shares / 100) * 15; // 15% of total shares value at 50, million
    const units = percent / 500; // 15% split into 500 units
    const equityValue = (units / shares) * 100; // 1% of the 15% equivalent to a percent in total shares
    const equityOwned = equityValue * formik.values.investment_unit; // member quity share
    const amountToInvestment = formik.values.investment_unit * 100000; // total amount to invest

    setAmount(useMoney(amountToInvestment));
    setEquity(equityOwned);
    setincomeProjection((formik.values.annualProjection / 100) * equityOwned);
    formik.setFieldValue("amount", useMoney(amountToInvestment));
    formik.setFieldValue("equity", equityOwned);
    formik.setFieldValue("roi", useMoney(amountToInvestment * 2));
    //  formik.setFieldValue("unit", equityOwned);
  };

  const handleChangeType = (event) => {
    setInvestmentType(event.target?.value);
    formik.setFieldValue("type", event.target?.value);
  };

  useEffect(() => {
    if (formik.values.investment_unit > 0) {
      handleChange();
    }
  }, [formik.values.annualProjection, formik.values.investment_unit]);

  const Info = () => (
    <div className="py-7">
      <p>
        When your payment has been received, we will reach out to you via a
        phone call or email.
      </p>
      <p>
        You can also reach us from Monday till Friday on our service line,
        <br />
        <a href="tel:+2349049004943" className="text-indigo-600">
          {" "}
          +234 904 9004 943{" "}
        </a>{" "}
        or write us a mail @{" "}
        <a href="maito:info@d-raffles.com" className="text-indigo-600">
          info@d-raffles.com{" "}
        </a>
      </p>
    </div>
  );

  return (
    <div className="application">
      <div className="application h-screen overflow-y-scroll">
        <Layout title={title}>
          <div className="flex w-full h-full overflow-hidden text-gray-700">
            <div className="w-full min-h-full flex flex-wrap mx-auto">
              <div className="w-full">
                <div className="bg-white">
                  <div className="w-full relative">
                    <div className="w-full border-b border-gray-200 p-4">
                      <h3 className="text-2xl text-center font-sembold">
                        Investment Enrollment Form
                      </h3>
                    </div>
                    <div className="w-[800px] max-w-full mx-auto my-7 p-4">
                      {enrolled ? (
                        <div className="flex flex-col space-y-2 items-center text-center">
                          <h3 className="text-2xl font-semibold text-green-600">
                            Congratulations!
                          </h3>
                          {investmentType !== "equity" ? (
                            <p>
                              You have successfuly enrolled to invest
                              {useMoney(data?.amount) || 0} in D-RAFFLES for a
                              Return On Investment of {formik.values.roi}.
                            </p>
                          ) : (
                            <p>
                              You have successfuly enrolled to own{" "}
                              {data?.equity}% Equity shares in D-RAFFLES at{" "}
                              {useMoney(data?.amount) || 0}.
                            </p>
                          )}

                          <p>
                            Make your payment of {useMoney(data?.amount) || 0}{" "}
                            into the following account details.
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border border-slate-300 rounded-sm">
                            <div className="sm:border-l border-b lg:border-b-0 p-4">
                              <p className="text-gray-600">COMPANY NAME</p>
                              <h3 className="font-semibold text-lg">
                                HUUMS AND LIFE GAMING LIMITED
                              </h3>
                            </div>
                            <div className="border-b lg:border-b-0 sm:border-l p-4">
                              <p className="text-gray-600">ACCOUNT NUMBER</p>
                              <h3 className="font-semibold text-lg">
                                0157905806
                              </h3>
                            </div>
                            <div className="sm:border-l p-4">
                              <p className="text-gray-600">BANK</p>
                              <h3 className="font-semibold text-lg">
                                UNION BANK
                              </h3>
                            </div>
                          </div>
                          <Info />
                        </div>
                      ) : (
                        <form
                          onSubmit={formik.handleSubmit}
                          className="flex flex-col space-y-4 w-full"
                        >
                          <div className="flex flex-col space-y-4">
                            <div>
                              {/* TYPE OPTIONS */}
                              <div className="flex items-center space-x-7 mb-7">
                                {/*ROI SECTION */}

                                {/* radio for equity */}
                                <div className="flex items-center space-x-3">
                                  <input
                                    type="radio"
                                    name="investmentType"
                                    id="equity"
                                    value="equity"
                                    checked={investmentType === "equity"}
                                    onChange={(e) => handleChangeType(e)}
                                  />
                                  <label
                                    className="text-lg font-bold"
                                    htmlFor="equity"
                                  >
                                    Equity
                                  </label>
                                </div>

                                {/* radio input for roi */}
                                <div className="flex items-center space-x-3">
                                  <input
                                    type="radio"
                                    name="investmentType"
                                    id="roi"
                                    value="roi"
                                    checked={investmentType === "roi"}
                                    onChange={(e) => handleChangeType(e)}
                                  />
                                  <label
                                    className="text-lg font-bold"
                                    htmlFor="roi"
                                  >
                                    Return On Investment {`(ROI)`}
                                  </label>
                                </div>
                              </div>

                              {/* ROI SECTION */}
                              {investmentType !== "equity" ? (
                                <div>
                                  <legend className="mb-[20px] text-2xl font-semibold">
                                    Roi option
                                  </legend>
                                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-3 sm:gap-y-0 sm:gap-x-3 p-[1rem] rounded-sm border border-[#ccc] bg-[#fcfcfc]">
                                    <FieldComponent
                                      name="investment_unit"
                                      label="Units *"
                                      type="number"
                                      value={formik.values.investment_unit}
                                      onChange={formik.handleChange}
                                      error={
                                        formik.touched.investment_unit &&
                                        Boolean(formik.errors.investment_unit)
                                      }
                                      helperText={
                                        formik.touched.investment_unit &&
                                        formik.errors.investment_unit
                                      }
                                    />
                                    <FieldComponent
                                      name="amount"
                                      readOnly
                                      disabled
                                      label="Amount to Pay"
                                      type="text"
                                      value={formik.values.amount}
                                    />

                                    <FieldComponent
                                      name="roi"
                                      label="Total ROI"
                                      type="text"
                                      readOnly
                                      disabled
                                      value={formik.values.roi}
                                      onChange={formik.handleChange}
                                      error={
                                        formik.touched.roi &&
                                        Boolean(formik.errors.roi)
                                      }
                                      helperText={
                                        formik.touched.roi
                                          ? formik.errors.roi
                                          : `You will get ${formik.values.roi} Return On Investment
                                          after 12 months of investment. (i.e, + 100%)`
                                      }
                                    />
                                  </div>
                                </div>
                              ) : (
                                <div>
                                  {/* begin equity form */}
                                  <legend className="mb-[20px] text-2xl font-semibold">
                                    Investment Options/ Projections
                                  </legend>
                                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-3 sm:gap-y-0 sm:gap-x-3 p-[1rem] rounded-sm border border-[#ccc] bg-[#fcfcfc]">
                                    <FieldComponent
                                      name="investment_unit"
                                      label="Units *"
                                      type="number"
                                      value={formik.values.investment_unit}
                                      onChange={formik.handleChange}
                                      error={
                                        formik.touched.investment_unit &&
                                        Boolean(formik.errors.investment_unit)
                                      }
                                      helperText={
                                        formik.touched.investment_unit &&
                                        formik.errors.investment_unit
                                      }
                                    />
                                    <div>
                                      <FieldComponent
                                        name="amount"
                                        readOnly
                                        disabled
                                        label="Amount to Pay"
                                        type="text"
                                        value={formik.values.amount}
                                      />
                                    </div>
                                    <div>
                                      <div>
                                        <FieldComponent
                                          name="equity"
                                          label="Total Equity"
                                          type="number"
                                          readOnly
                                          disabled
                                          step="0.1"
                                          value={formik.values.equity}
                                          onChange={formik.handleChange}
                                          error={
                                            formik.touched.equity &&
                                            Boolean(formik.errors.equity)
                                          }
                                          helperText={
                                            formik.touched.equity
                                              ? formik.errors.equity
                                              : `You will own ${formik.values.equity} Equity
                                          shares in D-RAFFLES for life.`
                                          }
                                        />
                                      </div>
                                      <div className="flex flex-col text-sm space-y-2">
                                        <p> Monthly income projection:</p>
                                        <div className="border-t border-b border-dashed border-slate-400 py-2">
                                          <FieldComponent
                                            name="annualProjection"
                                            label="Company makes a profit of"
                                            type="number"
                                            value={
                                              formik.values.annualProjection
                                            }
                                            onChange={formik.handleChange}
                                            helperText={useMoney(
                                              formik.values?.annualProjection
                                            )}
                                          />
                                        </div>
                                        <span>
                                          You make:={" "}
                                          <strong>
                                            {useMoney(incomeProjecton)}
                                          </strong>
                                        </span>
                                      </div>
                                    </div>
                                  </div>

                                  {/* end of equity form */}
                                </div>
                              )}

                              <div className="mt-4">
                                <FieldComponent
                                  name="referral"
                                  label="Referral"
                                  type="text"
                                  value={formik.values.referral}
                                  onChange={formik.handleChange}
                                  error={
                                    formik.touched.referral &&
                                    Boolean(formik.errors.referral)
                                  }
                                  helperText={
                                    formik.touched.referral &&
                                    formik.errors.referral
                                  }
                                />
                              </div>
                            </div>
                            <div>
                              <legend className="mb-[20px] text-2xl font-semibold">
                                Investor Details
                              </legend>
                              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                                <FieldComponent
                                  name="title"
                                  placeholder="Mr/Mrs/Miss"
                                  label="Title *"
                                  type="text"
                                  value={formik.values.title}
                                  onChange={formik.handleChange}
                                  error={
                                    formik.touched.title &&
                                    Boolean(formik.errors.title)
                                  }
                                  helperText={
                                    formik.touched.title && formik.errors.title
                                  }
                                />
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-3">
                                <FieldComponent
                                  name="firstName"
                                  placeholder="First name"
                                  label="First Name *"
                                  type="text"
                                  value={formik.values.firstName}
                                  onChange={formik.handleChange}
                                  error={
                                    formik.touched.firstName &&
                                    Boolean(formik.errors.firstName)
                                  }
                                  helperText={
                                    formik.touched.firstName &&
                                    formik.errors.firstName
                                  }
                                />
                                <FieldComponent
                                  name="middleName"
                                  placeholder="Middle name"
                                  label="Middle Name"
                                  type="text"
                                  value={formik.values.middleName}
                                  onChange={formik.handleChange}
                                />
                                <FieldComponent
                                  name="lastName"
                                  placeholder="Last name"
                                  label="Last Name *"
                                  type="text"
                                  value={formik.values.lastName}
                                  onChange={formik.handleChange}
                                  error={
                                    formik.touched.lastName &&
                                    Boolean(formik.errors.lastName)
                                  }
                                  helperText={
                                    formik.touched.lastName &&
                                    formik.errors.lastName
                                  }
                                />
                              </div>
                              <FieldComponent
                                name="address"
                                placeholder="Home/Permanent address"
                                label="Address *"
                                type="text"
                                value={formik.values.address}
                                onChange={formik.handleChange}
                                error={
                                  formik.touched.address &&
                                  Boolean(formik.errors.address)
                                }
                                helperText={
                                  formik.touched.address &&
                                  formik.errors.address
                                }
                              />
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 sm:gap-y-0 sm:gap-x-3">
                                <FieldComponent
                                  name="state"
                                  placeholder="Enter state"
                                  label="State *"
                                  type="text"
                                  value={formik.values.state}
                                  onChange={formik.handleChange}
                                  error={
                                    formik.touched.state &&
                                    Boolean(formik.errors.state)
                                  }
                                  helperText={
                                    formik.touched.state && formik.errors.state
                                  }
                                />
                                <FieldComponent
                                  name="city"
                                  placeholder="Enter city"
                                  label="City *"
                                  type="text"
                                  value={formik.values.city}
                                  onChange={formik.handleChange}
                                  error={
                                    formik.touched.city &&
                                    Boolean(formik.errors.city)
                                  }
                                  helperText={
                                    formik.touched.city && formik.errors.city
                                  }
                                />
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 sm:gap-y-0 sm:gap-x-3">
                                <FieldComponent
                                  name="phone"
                                  placeholder="Enter phone"
                                  label="Phone *"
                                  type="tel"
                                  value={formik.values.phone}
                                  onChange={formik.handleChange}
                                  error={
                                    formik.touched.phone &&
                                    Boolean(formik.errors.phone)
                                  }
                                  helperText={
                                    formik.touched.phone && formik.errors.phone
                                  }
                                />
                                <FieldComponent
                                  name="phone2"
                                  placeholder="Alternative phone number"
                                  label="Phone 2"
                                  type="tel"
                                  value={formik.values.phone2}
                                  onChange={formik.handleChange}
                                />
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 sm:gap-y-0 sm:gap-x-3">
                                <FieldComponent
                                  name="email"
                                  placeholder="Enter email address"
                                  label="Email *"
                                  type="email"
                                  value={formik.values.email}
                                  onChange={formik.handleChange}
                                  error={
                                    formik.touched.email &&
                                    Boolean(formik.errors.email)
                                  }
                                  helperText={
                                    formik.touched.email && formik.errors.email
                                  }
                                />
                              </div>
                            </div>
                            <div>
                              <legend className="mb-[20px] text-2xl font-semibold">
                                Next of Kin Informations
                              </legend>
                              <FieldComponent
                                name="nextOf_kin_name"
                                placeholder="Full name"
                                label="Full Name"
                                type="text"
                                value={formik.values.nextOf_kin_name}
                                onChange={formik.handleChange}
                                error={
                                  formik.touched.nextOf_kin_name &&
                                  Boolean(formik.errors.nextOf_kin_name)
                                }
                                helperText={
                                  formik.touched.nextOf_kin_name &&
                                  formik.errors.nextOf_kin_name
                                }
                              />
                              <FieldComponent
                                name="nextOf_kin_address"
                                placeholder="Enter Address"
                                label="Address *"
                                type="text"
                                value={formik.values.nextOf_kin_address}
                                onChange={formik.handleChange}
                                error={
                                  formik.touched.nextOf_kin_address &&
                                  Boolean(formik.errors.nextOf_kin_address)
                                }
                                helperText={
                                  formik.touched.nextOf_kin_address &&
                                  formik.errors.nextOf_kin_address
                                }
                              />
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 sm:gap-y-0 sm:gap-x-3">
                                <FieldComponent
                                  name="nextOf_kin_relationship"
                                  placeholder="Wife/Husband/Son/Sister/"
                                  label="Relationship *"
                                  type="text"
                                  value={formik.values.nextOf_kin_relationship}
                                  onChange={formik.handleChange}
                                  error={
                                    formik.touched.nextOf_kin_relationship &&
                                    Boolean(
                                      formik.errors.nextOf_kin_relationship
                                    )
                                  }
                                  helperText={
                                    formik.touched.nextOf_kin_relationship &&
                                    formik.errors.nextOf_kin_relationship
                                  }
                                />
                                <FieldComponent
                                  name="nextOf_kin_phone"
                                  placeholder="Contact Phone"
                                  label="Phone *"
                                  type="tel"
                                  value={formik.values.nextOf_kin_phone}
                                  onChange={formik.handleChange}
                                  error={
                                    formik.touched.nextOf_kin_phone &&
                                    Boolean(formik.errors.nextOf_kin_phone)
                                  }
                                  helperText={
                                    formik.touched.nextOf_kin_phone &&
                                    formik.errors.nextOf_kin_phone
                                  }
                                />
                              </div>
                            </div>
                            <div>
                              <legend>Bank Details</legend>
                            </div>

                            <div>
                              <legend className="mb-[20px] text-2xl font-semibold">
                                Payment Details
                              </legend>

                              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border border-slate-300 rounded-sm">
                                <div className="sm:border-l border-b lg:border-b-0 p-4">
                                  <p className="text-gray-600">COMPANY NAME</p>
                                  <h3 className="font-semibold text-lg">
                                    HUUMS AND LIFE GAMING LIMITED
                                  </h3>
                                </div>
                                <div className="border-b lg:border-b-0 sm:border-l p-4">
                                  <p className="text-gray-600">
                                    ACCOUNT NUMBER
                                  </p>
                                  <h3 className="font-semibold text-lg">
                                    0157905806
                                  </h3>
                                </div>
                                <div className="sm:border-l p-4">
                                  <p className="text-gray-600">BANK</p>
                                  <h3 className="font-semibold text-lg">
                                    UNION BANK
                                  </h3>
                                </div>
                              </div>
                            </div>

                            <Info />
                          </div>
                          <button
                            disabled={loading}
                            type={loading ? "button" : "submit"}
                            className={`${
                              loading
                                ? "btn bg-gray-200 hover:bg-gray-300 py-[1rem] px-[3rem]"
                                : "btn btn-primary py-[1rem] px-[3rem]"
                            }`}
                          >
                            {loading ? "Submitting..." : "Submit"}
                          </button>
                        </form>
                      )}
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

export default InvestmentEnrollement;
