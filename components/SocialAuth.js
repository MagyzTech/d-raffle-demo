import FacebookLogin from "@greatsumini/react-facebook-login";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";
import { Spinner } from "../libs/common";
const SocialAuth = () => {
  const { login_with_facebook, facebookLoading, handleError } =
    useContext(AuthContext);

  const id = process.env.facebookId;

  return (
    <div className="space-y-2 relative">
      {facebookLoading && (
        <div className="w-full h-full grid place-content-center fixed">
          <Spinner width={20} height={20} color={"#1C64F2"} />
        </div>
      )}

      <FacebookLogin
        appId={id}
        onSuccess={(response) => {
          console.log("logged in");
        }}
        onFail={(error) => {
          handleError(error);
        }}
        onProfileSuccess={async (response) => {
          await login_with_facebook({ email: response?.email });
        }}
        render={({ onClick }) => (
          <button
            onClick={onClick}
            disabled={facebookLoading}
            className="w-full bg-gray-100  flex items-center rounded text-left text-gray-700 p-2 px-3 hover:bg-gray-200 hover:shadow transition-all ease-in  hover:text-gray-800"
          >
            <svg
              fill="none"
              height="24"
              viewBox="0 0 24 24"
              width="24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M21.5 12.058c0-5.28-4.253-9.558-9.5-9.558s-9.5 4.279-9.5 9.558c0 4.771 3.473 8.725 8.016 9.442v-6.68H8.104v-2.762h2.412V9.952c0-2.395 1.417-3.718 3.588-3.718 1.04 0 2.126.186 2.126.186v2.352h-1.198c-1.18 0-1.548.738-1.548 1.494v1.792h2.635l-.421 2.763h-2.214V21.5c4.543-.717 8.016-4.67 8.016-9.442z"
                fill="#1877f2"
              ></path>
            </svg>
            <span className="flex-1 text-sm ml-3 font-semibold">
              Log in with Facebook
            </span>
          </button>
        )}
      />

      <div className="flex relative justify-center w-full mb-3 mt-3 text-center">
        <span className="absolute top-[50%] translate-y-[-50%] h-[1px] bg-gray-100 w-full"></span>
        <span className="w-[30px] h-[30px] relative z-[2] flex bg-white text-slate-400 text-[12px] rounded-full justify-center items-center">
          OR
        </span>
      </div>
    </div>
  );
};

export default SocialAuth;
