import React from "react";
import { Formik, Form } from "formik";
import { string, object } from "yup";
import { useEffect, useState } from "react";
import LoadingButton from "../LoadingButton";
import TextFieldLite from "../TextFieldLite";
import { useAuthContext } from "../../context/AuthContext";
import FadeIn from "react-fade-in";
const PersonalDetails = () => {
  const { user, bank, _create_investment } = useAuthContext();
  const [fullname, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [bank_name, setBank_name] = useState("");
  const [account_number, setAccount_number] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setFullName(`${user?.firstName} ${user?.lastName}` || user?.full_name);
    setAddress(user?.address?.address_line1 || "");
    setState(user?.address?.state || "");
    setCity(user?.address?.lga || "");
    setPhone(user?.phone || "");
    setEmail(user?.email || "");
    setBank_name(bank?.bank || "");
    setAccount_number(bank?.accountNumber || "");
  }, [user, bank]);

  const validate = object({
    full_name: string().required("Full name is required"),
    address: string().required("Adress is required"),
    state: string().required("State is required"),
    city: string().required("City is required"),
    phone: string().required("Phone is required"),
    email: string().required("Email is required"),
    next_of_kin_full_name: string().required("Field is required"),
    next_of_kin_address: string().required("Field is required"),
    relationship: string().required("Field is required"),
    next_of_kin_phone: string().required("Field is required"),
    bank_name: string().required("Field is required"),
    account_name: string().required("Field is required"),
    account_number: string().required("Field is required"),
  });
  return (
    <div className="relative">
      <FadeIn>
        <div className="w-full min-h-full flex flex-col justify-center relative">
          <div className="p-[1rem] lg:p-[4rem] flex flex-col space-y-2 lg:space-y-4">
            <h4 className="mb-4 font-semibold text-lg text-slate-600">
              02. Personal Details
            </h4>
            <div className="bg-white rounded w-[700px] shadow max-w-full p-[2rem]">
              <Formik
                enableReinitialize
                initialValues={{
                  title: "Mr",
                  full_name: fullname,
                  address: address,
                  state: state,
                  city: city,
                  phone: phone,
                  phone2: "",
                  email: email,
                  next_of_kin_full_name: "",
                  next_of_kin_address: "",
                  relationship: "",
                  next_of_kin_phone: "",
                  bank_name: bank_name,
                  account_name: fullname,
                  account_number: account_number,
                }}
                validationSchema={validate}
                onSubmit={async (values) => {
                  setLoading(true);
                  await _create_investment(values);
                  setLoading(false);
                }}
              >
                {(formik) => (
                  <Form>
                    <div
                      className="grid gap-x-4"
                      style={{ gridTemplateColumns: "auto 1fr" }}
                    >
                      <div>
                        <TextFieldLite name="title" label="Title" as="select">
                          <option value="Mr">Mr</option>
                          <option value="Mrs">Mrs</option>
                          <option value="Miss">Miss</option>
                        </TextFieldLite>
                      </div>
                      <div>
                        <TextFieldLite
                          name="full_name"
                          label="Full Name"
                          type="text"
                          placeholder="Enter Full Name"
                        />
                      </div>
                    </div>
                    <TextFieldLite
                      name="address"
                      label="Home/Stree Address"
                      type="text"
                      placeholder="Enter Home Address"
                    />
                    <div className="grid lg:grid-cols-2 gap-x-4">
                      <div>
                        <TextFieldLite
                          name="state"
                          label="State of Residence"
                          type="text"
                          placeholder="Enter State"
                        />
                      </div>
                      <div>
                        <TextFieldLite
                          name="city"
                          label="City of Residence"
                          type="text"
                          placeholder="Enter City"
                        />
                      </div>
                    </div>
                    <div className="grid lg:grid-cols-2 gap-x-4">
                      <div>
                        <TextFieldLite
                          name="phone"
                          label="Phone"
                          type="tel"
                          placeholder="Enter Phone Number"
                        />
                      </div>
                      <div>
                        <TextFieldLite
                          name="phone2"
                          label="Phone 2"
                          type="tel"
                          placeholder="Enter Alternative Phone Numbr"
                        />
                      </div>
                    </div>
                    <TextFieldLite
                      name="email"
                      label="Email Address"
                      type="email"
                      placeholder="Enter Email Adress"
                    />

                    <hr className="my-7 bg-slate-200 h-3" />
                    <h4 className="mb-4 font-semibold text-lg text-slate-700">
                      03. Next Kin
                    </h4>

                    <TextFieldLite
                      name="next_of_kin_full_name"
                      label="Next of Kin Full Name"
                      type="text"
                      placeholder="Enter Next of Kin Full Name"
                    />
                    <TextFieldLite
                      name="next_of_kin_address"
                      label="Next of Kin address"
                      type="text"
                      placeholder="Enter Next of Kin address"
                    />
                    <div className="grid lg:grid-cols-2 gap-x-4">
                      <div>
                        <TextFieldLite
                          name="relationship"
                          label="Relationship"
                          type="text"
                          placeholder="What is your relationship him/her"
                        />
                      </div>
                      <div>
                        <TextFieldLite
                          name="next_of_kin_phone"
                          label="Phone Number"
                          type="tel"
                          placeholder="Enter Next of Kin Phone Numbr"
                        />
                      </div>
                    </div>

                    <hr className="my-7 bg-slate-200 h-3" />
                    <h4 className="mb-4 font-semibold text-lg text-slate-700">
                      04. Bank Details
                    </h4>

                    <TextFieldLite
                      name="account_name"
                      label="Name on Account"
                      type="text"
                    />
                    <div className="grid lg:grid-cols-2 gap-x-4">
                      <div>
                        <TextFieldLite
                          name="account_number"
                          label="Account Number"
                          type="text"
                        />
                      </div>
                      <div>
                        <TextFieldLite
                          name="bank_name"
                          label="Bank Name"
                          type="text"
                        />
                      </div>
                    </div>
                    <div className="my-5 flex justify-end">
                      {loading ? (
                        <LoadingButton text="Saving..." width={true} />
                      ) : (
                        <button type="submit" className="btn btn-primary">
                          Save and Continue{" "}
                        </button>
                      )}
                    </div>
                  </Form>
                )}
              </Formik>
            </div>
          </div>
        </div>
      </FadeIn>
    </div>
  );
};

export default PersonalDetails;
