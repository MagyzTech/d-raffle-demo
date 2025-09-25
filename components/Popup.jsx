import { BellIcon, CheckCircleIcon, XIcon } from "@heroicons/react/outline";
import { useDispatch, useSelector } from "react-redux";
import { togglePopup } from "../libs/features/domSlice";
import FadeIn from "react-fade-in";

const Popup = () => {
  const dispatch = useDispatch();
  const { popup } = useSelector((state) => state.domStates);
  const { notificationMessage, notificationType } = useSelector(
    (state) => state.domStates
  );

  if (popup === true) {
    setTimeout(() => {
      dispatch(togglePopup(false));
    }, 6000);
  }

  const animatedCheck = (
    <div className="checkWrapper">
      <svg
        className="checkmark"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 52 52"
      >
        <circle
          className="checkmark__circle"
          cx="26"
          cy="26"
          r="25"
          fill="none"
        />
        <path
          className="checkmark__check"
          fill="none"
          d="M14.1 27.2l7.1 7.2 16.7-16.8"
        />
      </svg>
    </div>
  );

  const animatedCancel = (
    <div className="cancelWrapper">
      <svg
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 130.2 130.2"
      >
        <circle className="path circle" cx="65.1" cy="65.1" r="62.1" />
        <line
          className="path line"
          strokeLinecap="round"
          x1="34.4"
          y1="37.9"
          x2="95.8"
          y2="92.3"
        />
        <line
          className="path line"
          strokeLinecap="round"
          x1="95.8"
          y1="38"
          x2="34.4"
          y2="92.2"
        />
      </svg>
    </div>
  );

  if (popup) {
    return (
      <div className="w-full max-w-[300px] fixed bottom-5 right-5 z-[999] text-white ">
        <FadeIn>
          <div
            className={` ${
              notificationType === "success"
                ? "bg-green-500 shadow-green-900 border-green-300"
                : "bg-red-500 shadow-red-900 border-red-300"
            } w-full relative rounded border-2  shadow-lg`}
          >
            <div className="flex justify-between items-center p-2 px-3 border-b border-white/40 ">
              <h4 className="flex items-center">
                {" "}
                <BellIcon width={20} height={20} />{" "}
                <span className="ml-2 font-semibold">Notification</span>
              </h4>
              <button
                type="btton"
                onClick={(e) => dispatch(togglePopup(false))}
                className={`${
                  notificationType === "success" ? "bg-green-800" : "bg-red-800"
                } w-[20px] h-[20px] flex justify-center items-center rounded-full`}
              >
                <XIcon width={15} height={15} />
              </button>
            </div>
            <div className="flex flex-col items-center py-4 px-3">
              {notificationType === "success" ? animatedCheck : animatedCancel}

              <div className="flex-1 text-center">
                <h4 className="font-semibold text-lg mb-2">
                  {" "}
                  {notificationType === "success"
                    ? "Successfull"
                    : "Failed"}{" "}
                </h4>
                <p className="text-slate-50">{notificationMessage}</p>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    );
  } else {
    return null;
  }
};

export default Popup;
