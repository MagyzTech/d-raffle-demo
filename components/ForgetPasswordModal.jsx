import FadeIn from "react-fade-in";
import { toggleAuth,  toggleForgetPassword } from "../libs/features/domSlice";
import { useDispatch } from "react-redux";
import ForgetPasswordForm from "./ForgetPassword";

const ForgetPasswordModal = () => {
  const dispatch = useDispatch();
  
  return (
    <div className="modal">
      <FadeIn>
        <div className="modal-wrapper">
          <div className="modal-container">
            <div className="space-y-3 mb-5">
            <h2 className="font-bold text-black text-[1.5rem]">
              Reset your password
            </h2>
            <p>
              We will send you an email with instruction
              on resetting your account password. This may take up to 10 minutes.
            </p>
            </div>
            <ForgetPasswordForm />

            <button
              type="button"
              onClick={(e) => dispatch(toggleForgetPassword(false))}
              className="btn btn-cancel"
            >
              Close
            </button>
          </div>
        </div>
      </FadeIn>
    </div>
  );
};

export default ForgetPasswordModal;
