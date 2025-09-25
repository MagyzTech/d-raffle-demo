import { XIcon } from "@heroicons/react/outline";
import { StarIcon } from "@heroicons/react/solid";
import { useState, useEffect } from "react";

const ReviewItem = ({ username, winningType, dateCreated, text }) => {
  // count text and save it in state
  const [content, setContent] = useState(text);
  const [showEllipsis, setShowEllipsis] = useState(false);
  const [open, setOpen] = useState(false);

  // count text, if its more than 100 characters, set count to 100
  useEffect(() => {
    if (text.length > 180) {
      setShowEllipsis(true);
    } else {
      setShowEllipsis(false);
    }
  }, [content]);

  // toggle open state
  const toggleOpen = () => {
    setOpen(!open);
  };

  return (
    <>
      <div className="flex-none pb-3 lg:pb-0  ml-[1.93878%] flex-shrink-0 w-[87.5vw] max-w-[87.5vw] md:w-[50%] md:max-w-[50%] xl:w-[31.39456%]  xl:max-w-[31.39456%] rounded bg-slate-900">
        <div className="p-5">
          {/* for stars */}
          <div className="flex items-center gap-x-2">
            <StarIcon width="30" height="30" className="text-amber-600" />
            <StarIcon width="30" height="30" className="text-amber-600" />
            <StarIcon width="30" height="30" className="text-amber-600" />
            <StarIcon width="30" height="30" className="text-amber-600" />
            <StarIcon width="30" height="30" className="text-slate-400" />
          </div>
          <div>
            <p className="text-[14px] font-semibold text-gray-300">
              {username}, <span>{dateCreated}</span>{" "}
            </p>
          </div>
          <div className="mt-4">
            <p className="font-semibold text-[15px]">{winningType}</p>
            <div className="relative">
              <p className="text-gray-400 text-sm">
                {" "}
                {showEllipsis ? text.substring(0, 180) + "..." : text}
              </p>
              {showEllipsis && (
                <button
                  onClick={toggleOpen}
                  type="button"
                  className="absolute p-1 right-0 bottom-0 bg-slate-900 text-pink-600 text-sm cursor-pointer after:bg-slate-900 after:blure-md"
                >
                  more
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      {/* modal to display whole text */}
      {open && (
        <div className="fixed inset-0 z-[999] flex justify-center items-center bg-black/50">
          <div className="w-[85.5vw] max-w-[85.5vw] lg:w-[50vw] rounded bg-slate-900">
            <div className="p-5 lg:p-10 relative">
              <div className="flex items-center gap-x-2">
                <StarIcon width="30" height="30" className="text-amber-600" />
                <StarIcon width="30" height="30" className="text-amber-600" />
                <StarIcon width="30" height="30" className="text-amber-600" />
                <StarIcon width="30" height="30" className="text-amber-600" />
                <StarIcon width="30" height="30" className="text-slate-400" />
              </div>
              <button
                type="button"
                onClick={toggleOpen}
                className="absolute right-2 top-2"
              >
                <XIcon width="20" height="20" className="text-white" />
              </button>
              <div>
                <p className="text-[14px] font-semibold text-gray-300">
                  {username}, <span>{dateCreated}</span>{" "}
                </p>
              </div>
              <div className="mt-4">
                <p className="font-semibold text-[15px]">{winningType}</p>
                <div className="relative">
                  <p className="text-gray-400 text-sm"> {text} </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ReviewItem;
