import { useContext, useState, useEffect } from "react";
import AuthContext from "../context/AuthContext";
import FadeIn from "react-fade-in";
import Layout from "../components/Layout";
import TextField from "../components/TextField";
import TextArea from "../components/TextArea";

import { string, object } from "yup";
import { Formik, Form } from "formik";
import {
  ChevronDownIcon,
  ChevronUpIcon,
  CheckCircleIcon,
  XCircleIcon,
} from "@heroicons/react/outline";
const Terms = () => {
  const title = "Contact Support  | D-Raffles";

  const { user, send_support, isLoading } = useContext(AuthContext);

  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState("");
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [firstName, setFrstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isShown, setIsShown] = useState(false);
  const [hasNames, setHasNames] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    setEmail(user?.email || "");
    setPhone(user?.phone || "");
    setFrstName(user?.firstName || "");
    setLastName(user?.lastName || "");
    setIsShown(user?.firstName && user?.lastName ? false : true);
    setHasNames(user?.firstName && user?.lastName ? true : false);
  }, [user]);

  const supportValidation = object({
    user_email: string()
      .email("Invalid Email Address")
      .required("Please enter valid email address"),
    phone: string().required("Please enter a phone number"),
    firstName: string().required("Please enter Your first name"),
    lastName: string().required("Please enter Your last name"),
    subject: string().required("Please enter a subject"),
    category: string().required("Please select a category"),
    message: string().required("Please enter Your Message"),
  });

  const _handleShowContactForm = () => {
    setIsShown(!isShown);
  };

  return (
    <div className="application">
      <div className="application h-screen overflow-y-scroll">
        <Layout title={title}>
          <div className="w-[500px] max-w-full py-7 mx-auto bg-gray-700 border border-slate-600 rounded sm:my-4">
            <div className="p-4 text-slate-300">
              <FadeIn>
                <div className="p-2 text-2xl text-white">
                  <h3>Contact Support</h3>
                </div>
                <div className="my-7 p-2">
                  <Formik
                    enableReinitialize
                    initialValues={{
                      firstName: firstName,
                      lastName: lastName,
                      user_email: email,
                      phone: phone,
                      subject: subject,
                      category: category,
                      message: message,
                    }}
                    validationSchema={supportValidation}
                    onSubmit={async (values) => {
                      const newData = {
                        firstName: values.firstName,
                        lastName: values.lastName,
                        email: values.user_email,
                        phone: values.phone,
                        subject: values.subject,
                        category: values.category,
                        message: values.message,
                      };
                      const response = await send_support(newData);
                      const { success, message } = response;
                      if (success) {
                        setSuccessMessage(message);
                        setErrorMessage("");
                        setSubject("");
                        setCategory("");
                        setMessage("");
                        return;
                      }
                      setErrorMessage(message);
                      setSuccessMessage("");
                      return;
                    }}
                  >
                    {(formik) => (
                      <Form>
                        {/* contact information */}

                        <div className="mb-7">
                          {successMessage && (
                            <div className="flex mb-4 items-center p-3 rounded border border-green-300 bg-green-200 text-green-600">
                              <CheckCircleIcon
                                width={20}
                                height={20}
                                color="green"
                              />
                              <p className="flex-1 pl-2">{successMessage}</p>
                            </div>
                          )}

                          {errorMessage && (
                            <div className="flex mb-4 items-center p-3 rounded border border-red-300 bg-red-200 text-red-600">
                              <XCircleIcon width={20} height={20} color="red" />
                              <p className="flex-1 pl-2">{errorMessage}</p>
                            </div>
                          )}

                          <div className="mb-2 flex justify-between items-center">
                            <h4 className="mb-3">Contact Information</h4>
                            {hasNames && (
                              <button
                                type="button"
                                className="p-2"
                                onClick={_handleShowContactForm}
                              >
                                {isShown ? (
                                  <ChevronUpIcon
                                    width={20}
                                    height={20}
                                    color="silver"
                                  />
                                ) : (
                                  <ChevronDownIcon
                                    width={20}
                                    height={20}
                                    color="silver"
                                  />
                                )}
                              </button>
                            )}
                          </div>

                          {isShown ? (
                            <div>
                              <div className="flex items-center space-x-2">
                                <TextField
                                  name="firstName"
                                  placeholder="Enter First Name"
                                  label="First Name"
                                  type="text"
                                  onChange={(e) => setFrstName(e.target.value)}
                                />
                                <TextField
                                  name="lastName"
                                  placeholder="Enter Last Name"
                                  label="Last Name"
                                  type="text"
                                  onChange={(e) => setLastName(e.target.value)}
                                />
                              </div>
                              <div className="flex items-center space-x-2">
                                <TextField
                                  name="user_email"
                                  placeholder="Enter Email Address"
                                  label="Email Address"
                                  type="email"
                                  onChange={(e) => setEmail(e.target.value)}
                                />
                                <TextField
                                  name="phone"
                                  placeholder="Enter your Phone"
                                  label="Phone"
                                  type="tel"
                                  onChange={(e) => setPhone(e.target.value)}
                                />
                              </div>
                            </div>
                          ) : (
                            <div>
                              <p className="text-sm font-semibold">
                                Contact Names
                              </p>
                              <h4 className="text-lg">
                                {firstName} {lastName}
                              </h4>
                            </div>
                          )}
                        </div>

                        {/* message body */}
                        <div>
                          <h4 className="mb-3">Your Message</h4>
                          <TextField
                            name="subject"
                            placeholder="Enter Subject"
                            label="Subject"
                            type="text"
                            onChange={(e) => setSubject(e.target.value)}
                          />
                          <TextField
                            name="category"
                            placeholder="Select Category"
                            label="Category"
                            as="select"
                            onChange={(e) => setCategory(e.target.value)}
                          >
                            <option value="">Select Support Category</option>
                            <option value="General Consultation">
                              General Consultation
                            </option>
                            <option value="Issue Regarding Deposit">
                              Issue Regarding Deposit
                            </option>
                            <option value="Issue Regarding Withdraw">
                              Issue Regarding Withdraw
                            </option>
                            <option value="Issue Regarding Buying of Tickets">
                              Issue Regarding Buying of Tickets
                            </option>
                            <option value="Account Login/Register Issues">
                              Account Login/Register Issues
                            </option>
                            <option value="Issue Regarding Transfers">
                              Issue Regarding Transfers
                            </option>
                            <option value="Others">Others</option>
                          </TextField>
                          <TextArea
                            name="message"
                            placeholder="Your message..."
                            label="Message"
                            onChange={(e) => setMessage(e.target.value)}
                          />
                        </div>
                        <button
                          type={isLoading ? "button" : "submit"}
                          disabled={isLoading}
                          className={`${
                            isLoading ? "btn-muted" : "btn-primary"
                          } btn `}
                        >
                          {isLoading ? "Sending..." : "Send Message"}
                        </button>
                      </Form>
                    )}
                  </Formik>
                </div>
              </FadeIn>
            </div>
          </div>
        </Layout>
      </div>
    </div>
  );
};

export default Terms;
