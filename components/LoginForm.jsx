import { Formik, Form } from "formik";
import { string, object } from "yup";
import TogglePassword from "./TogglePassword";
import AuthContext from "../context/AuthContext";
import { useContext, useState } from "react";
import TextFieldLite from "./TextFieldLite";
import LoadingButton from "./LoadingButton";

const LoginForm = () => {
  const { login, isLoading } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);

  const validate = object({
    email: string().required("Please enter Your Email or Username"),
    password: string()
      .min(4, "Must be at least 4 characters")
      .required("Password is required"),
  });

  const handleToggle = () => {
    setShowPassword(showPassword ? false : true);
  };
  return (
    <div className="w-full relative flex flex-col">
      <div className="relative">
        <div className="relative">
          <Formik
            initialValues={{
              email: "",
              password: "",
            }}
            validationSchema={validate}
            onSubmit={async (values) => {
              login({
                email: values.email,
                password: values.password,
              });
            }}
          >
            {(formik) => (
              <Form>
                <TextFieldLite
                  name="email"
                  placeholder="Email or Username"
                  label="Email/Username"
                  type="text"
                />
                <div className="relative">
                  <TextFieldLite
                    name="password"
                    placeholder="Password"
                    label="Password"
                    type={showPassword ? "text" : "password"}
                  />
                  <TogglePassword
                    handleToggle={handleToggle}
                    showPassword={showPassword}
                  />
                </div>

                {!isLoading && (
                  <button className="btn btn-primary w-full" type="submit">
                    Log in
                  </button>
                )}
                {isLoading && <LoadingButton text="Authenticating..." />}
              </Form>
            )}
          </Formik>
        </div>
      </div>

      {/* credential login */}
    </div>
  );
};

export default LoginForm;
