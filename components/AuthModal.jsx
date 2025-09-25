import { useDispatch } from "react-redux";
import { toggleAuth, toggleForgetPassword } from "../libs/features/domSlice";
import FadeIn from "react-fade-in";
import { XIcon } from "@heroicons/react/outline";
import SocialAuth from "./SocialAuth";
import LoginForm from "./LoginForm";
import Link from "next/link";
import { useRouter } from "next/router";

export const Login = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  const _handleforgetPass = () => {
    dispatch(toggleForgetPassword(true));
    dispatch(toggleAuth(false));
    router.replace("/");
  };
  return (
    <>
      <SocialAuth />

      <LoginForm />

      <div className="text-gray-500 text-[12px] space-y-2 my-5">
        <button
          type="button"
          onClick={_handleforgetPass}
          className="underline hover:text-gray-600"
        >
          Forgot password?
        </button>

        <p className="flex flex-col text-center">
          New to D-Raffles?{" "}
          <Link
            href="/?page=register"
            as={`/account/register`}
            className="text-indigo-600 font-semibold"
          >
            Register
          </Link>
        </p>
      </div>
    </>
  );
};

const AuthModal = () => {
  const dispatch = useDispatch();

  return (
    <div className="modal">
      <div className="modal-inner">
        {" "}
        <FadeIn>
          <div className="modal-wrapper overflow-visible">
            <div className="modal-container relative rounded-md">
              <button
                type="button"
                onClick={(e) => dispatch(toggleAuth(false))}
                className="absolute right-2 top-2 z-[4] bg-slate-700 w-[25px] h-[25px] rounded-full flex sm:hidden justify-center items-center text-white"
              >
                <XIcon width={15} height={15} />
              </button>

              <h2 className="font-bold text-black mb-7 text-[1.5rem]">
                Log in to your account
              </h2>

              <Login />

              <button
                type="button"
                onClick={(e) => dispatch(toggleAuth(false))}
                className="btn btn-cancel"
              >
                Cancel
              </button>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default AuthModal;
