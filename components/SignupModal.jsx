import SignupForm from "./SignupForm";
import FadeIn from "react-fade-in";
import { toggleAuth, toggleSignUp } from "../libs/features/domSlice";
import { useDispatch } from "react-redux";

const SignupModal = () => {
  const dispatch = useDispatch();
  return (
    <div className="modal">
      <FadeIn>
        <div className="modal-wrapper">
          <div className="modal-container">
            <h2 className="font-bold text-black mb-7 text-[1.5rem]">
              Create your account
            </h2>
            <SignupForm />

            <button
              type="button"
              onClick={(e) => dispatch(toggleSignUp(false))}
              className="btn btn-cancel"
            >
              Cancel
            </button>
          </div>
        </div>
      </FadeIn>
    </div>
  );
};

export default SignupModal;
