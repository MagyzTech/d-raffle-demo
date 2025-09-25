import React from "react";
import { Login as LoginMdule } from "./../AuthModal";
const Login = () => {
  return (
    <div className="p-4">
      <div className="lg:px-[2rem] lg:pb-[2rem]">
        <LoginMdule />
      </div>
    </div>
  );
};

export default Login;
