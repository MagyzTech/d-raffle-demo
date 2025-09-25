import React, { useRef, useState, useEffect } from "react";
import { useRouter } from "next/router";
import { IoCloseOutline } from "react-icons/io5";

const Modal = ({ children, title, size }) => {
  const router = useRouter();
  const bodyRef = useRef();

  const [isTop, setIsTop] = useState(false);

  // go back to previous page
  const _handleClose = (e) => {
    router.replace("/");
  };

  // if size is small, then return a classname of "modal-small" or if mdium, return "modal-medium" or if large, return "modal-large"
  const _handleSize = () => {
    if (size === "small") {
      return "modal-small";
    } else if (size === "medium") {
      return "modal-medium";
    } else if (size === "large") {
      return "modal-large";
    } else if (size === "full") {
      return "modal-full";
    } else {
      return "modal-medium";
    }
  };

  // if bodyRef has scrolled 50px, then set isTop to true and vice versa
  useEffect(() => {
    const current = bodyRef.current;
    const handleScroll = () => {
      if (current.scrollTop > 30) {
        setIsTop(true);
      } else {
        setIsTop(false);
      }
    };
    current.addEventListener("scroll", handleScroll);
    return () => {
      current.removeEventListener("scroll", handleScroll);
    };
  }, [bodyRef]);

  return (
    <div className="fixed w-full h-screen max-h-full flex justify-center items-end lg:items-center inset-0 z-[899]">
      {router.query.v === "update" ? (
        <div className="modal-overlay fadeIn"></div>
      ) : (
        <div className="modal-overlay fadeIn" onClick={_handleClose}></div>
      )}
      <div
        style={{ gridTemplateRows: "auto 1fr" }}
        className={`${_handleSize()} relative modal_wrap slide_In bottom-0 lg:relative bg-white lg:rounded-md w-full lg:min-w-[400px] h-screen max-h-[95%]  lg:h-auto lg:max-h-[90vh] overflow-y-auto grid z-10 `}
      >
        <div
          className=" py-2 px-2 flex justify-between items-center z-10"
          style={{
            boxShadow: `${isTop ? "rgb(0 0 0 / 10%) 0px 0px 8px" : ""}`,
          }}
        >
          <h3 className="font-semibold pl-2 text-[22px]">{title}</h3>
          {router.query.v === "update" ? null : (
            <button
              className="p-2 text-black hover:text-gray-700 rounded-full transition hover:bg-gray-100 "
              onClick={_handleClose}
            >
              <IoCloseOutline className="text-[1.8rem]" />
            </button>
          )}
        </div>
        <div
          ref={bodyRef}
          className="min-h-[300px] w-full overflow-auto modal-body pb-7"
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
