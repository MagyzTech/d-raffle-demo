import { Formik, Form } from "formik";
import { string, object } from "yup";
import { useState } from "react";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";
import TextFieldLite from "./TextFieldLite";
import LoadingButton from "./LoadingButton";
import { CheckCircleIcon, XCircleIcon } from '@heroicons/react/outline';

const ForgetPasswordForm = () => {
  const { forgot_password, isLoading } = useContext(AuthContext);
  const [errorMessage, setErrorMessage] = useState("")
     const [successMessage, setSuccessMessage] = useState("")
     const [sent, setSent] = useState(false)


  const validate = object({
    user_email: string().email("Email is invalid").required("Email is required"),
  });



  return (
    <div className="w-full relative flex flex-col">
      {successMessage && (
          <div className="flex mb-4 p-3 rounded border border-green-300 bg-green-200 text-green-600">
            <CheckCircleIcon width={20} height={20} color="green" />
            <p className="flex-1 pl-2">{successMessage}</p>
        </div>
        )}
        
        {errorMessage && (
          <div className="flex mb-4  p-3 rounded border border-red-300 bg-red-200 text-red-600">
              <XCircleIcon width={20} height={20} color="red" />
              <p className="flex-1 pl-2">{errorMessage}</p>
          </div>
        )}
        
        {!sent && (
          <Formik
          initialValues={{
            user_email: "",
          }}
          validationSchema={validate}
          onSubmit={async (values) => {
            const res = await forgot_password({
              email: values.user_email,
            });
            const {success, message, token:newToken} = res
            if(success) {
                setSuccessMessage(message)
                setErrorMessage("")
                setSent(true)
                return
            }
            setErrorMessage("This email address does not exist in our records")
            setSuccessMessage("")
          }}
        >
          {(formik) => (
            <Form>
              <TextFieldLite
                name="user_email"
                placeholder="Email"
                label="Email Address"
                type="email"
              />
  
              {!isLoading && (
                <button className="btn btn-primary w-full" type="submit">
                  Reset Password
                </button>
              )}
              {isLoading && <LoadingButton text="Please wait..." />}
            </Form>
          )}
        </Formik>
        )}
      
    </div>
  );
};

export default ForgetPasswordForm;
