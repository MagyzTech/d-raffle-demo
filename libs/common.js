import { InformationCircleIcon } from "@heroicons/react/outline";
import { ChevronDownIcon } from "@heroicons/react/solid";
import { useEffect, useState, useRef } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import DropList from "./../components/DropList";
import { updateQuantity } from "./features/ticketSlice";
import Axios from "axios";
import cookie from "cookie";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { ExclamationIcon } from "@heroicons/react/solid";
import Image from "next/image";

export const InsuficientFund = () => {
  return (
    <p className="text-sm text-red-500 flex flex items-center font-semibold space-x-4">
      <ExclamationIcon width={20} height={20} />
      <span> You don't have sufficient fund </span>
    </p>
  );
};

export function useClickOutside(show, ref, setShow) {
  useEffect(() => {
    const checkIfClickedOutside = (e) => {
      if (show && ref.current && !ref.current.contains(e.target)) {
        setShow(false);
      }
    };

    document.addEventListener("mousedown", checkIfClickedOutside);
    return () => {
      // Cleanup the event listener
      document.removeEventListener("mousedown", checkIfClickedOutside);
    };
  }, [show]);
}

const listNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 20, 25, 30, 40, 50, 99];
export const TicketPurchseModule = () => {
  const ref = useRef();
  const dispatch = useDispatch();
  const { quantity } = useSelector((state) => state.tickets);
  const [showDrop, setShowDrop] = useState(false);

  useClickOutside(showDrop, ref, setShowDrop);

  const quantity_dropdown = (
    <div
      ref={ref}
      className={` bg-white shadow-xl absolute w-full left-1/2 transform -translate-x-1/2  rounded z-10 overflow-y-scroll scrollbar-hide quatyDrop`}
    >
      {listNumbers?.map((val) => {
        return <DropList key={val} setShowDrop={setShowDrop} val={val} />;
      })}
    </div>
  );
  return (
    <div
      className={` grid items-center `}
      style={{ gridTemplateColumns: "1fr auto" }}
    >
      <div className="flex items-center justify-between">
        <div
          className={`inputWrap bg-white  px-4 flex select-none cursor-pointer items-center relative`}
        >
          <input
            type="number"
            value={quantity}
            min={1}
            max={99}
            onChange={(e) => dispatch(updateQuantity(e.target.value))}
            className={`quanty p-2 flex  justify-center transition outline-none text-center items-center text-[22px] font-semibold`}
            style={{ outline: "none", boxShadow: "none", width: "50px" }}
          />
          <span onClick={(e) => setShowDrop((oldState) => !oldState)}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18.307"
              height="9.153"
              viewBox="0 0 18.307 9.153"
            >
              <path
                id="Icon_ionic-md-arrow-dropdown"
                data-name="Icon ionic-md-arrow-dropdown"
                d="M9,13.5l9.153,9.153L27.307,13.5Z"
                transform="translate(-9 -13.5)"
                fill="#a7a7a7"
              />
            </svg>
          </span>

          {/* dropdown menu */}
          {showDrop && quantity_dropdown}
        </div>
      </div>
    </div>
  );
};

// export const Spinner = () => {
//   return (
//     <span>
//       <svg className="spinner" viewBox="0 0 50 50">
//         <circle
//           className="path"
//           cx="25"
//           cy="25"
//           r="20"
//           fill="none"
//           strokeWidth="5"
//         ></circle>
//       </svg>
//     </span>
//   );
// };

export const PreLoader = () => {
  return (
    <div
      className="w-full relative flex justify-center items-center"
      style={{ height: 200 }}
    >
      <div className="w-[30px] h-[30px] sm:w-[40px] sm:h-[40px] relative">
        <Spinner />
      </div>
    </div>
  );
};

export const getAdmin = () => {
  if (typeof window !== "undefined") {
    try {
      const userString = sessionStorage.getItem("user");
      if (userString) return JSON.parse(userString);
      else return;
    } catch (error) {
      console.log(error);
    }
  }

  // If we are on server, return null
  return null;
};

export const timeAgo = (x) => {
  dayjs.extend(relativeTime);
  return dayjs(x).fromNow();
};

export const getSum = (amount, data) => {
  const total = data?.map((trans) => trans.amount);
  return (amount = total?.reduce((acc, item) => (acc += item), 0).toFixed(2));
};

export const Nodata = () => {
  return <div className="p-4 text-center text-slate-500">No Result</div>;
};

export const VerifiedBadge = () => {
  return <Image height={16} width={16} src="/verified.png" alt="verified" />;
};

// verify user token
export const verifyUserToken = async () => {
  try {
    const response = await Axios.post(`post/checkAuthentication`, {
      withCredentials: true,
    });

    if (response.status === 200) {
      const datas = response.data.isAuth;
      return window.sessionStorage.setItem("isAuth", JSON.stringify(datas));
    } else {
      return (
        window.sessionStorage.removeItem("isAuth"),
        window.sessionStorage.removeItem("user")
      );
    }
  } catch (error) {
    console.log(error);
    return (
      sessionStorage.removeItem("isAuth"),
      window.sessionStorage.removeItem("user")
    );
  }
};

export function numberWithComas(x) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export const useToken = async (req, res, uri) => {
  if (!req.headers.cookie) {
    res.status(403).json({ mesage: "No Authorized" });
    return;
  }
  // destructure form inputs
  const { token } = cookie.parse(req.headers.cookie);

  if (token) {
    // making a post request to hit our backend api-endpoint
    const apiRes = await fetch(`${process.env.SERVER_HOST}${uri}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        access_token: token,
      },
    });
    return apiRes;
  }

  return;
};
export const _handleServerError = async (error) => {
  if (error.response) {
    const data = error.response.data;
    return data?.error?.message;
  }
  return;
};

// use all APIs
export const useQuery = async (options) => {
  const { token } = cookie.parse(req.headers.cookie);
  const query = {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      access_token: token,
    },
  };
  if (token) {
    try {
      const res = await Axios(query);
      return res?.data;
    } catch (error) {
      const data = error.response ? error.response.data.message : error.message;
      console.log(data);
      return data;
    }
  }
  return;
};

// use all APIs
export const useEndPoint = async (options) => {
  const query = {
    ...options,
    headers: {
      "Content-type": "application/json",
    },
  };
  try {
    const res = await Axios(query);
    return res?.data;
  } catch (error) {
    const data = error.response ? error.response.data.message : error.message;
    return data;
  }
};

export const usePostToken = async (req, res, url, body) => {
  if (!req.headers.cookie) {
    res.status(403).json({ mesage: "Not Authorized" });
    return;
  }
  // destructure form inputs
  const { token } = cookie.parse(req.headers.cookie);

  if (token) {
    // making a post request to hit our backend api-endpoint
    const apiRes = await fetch(`${process.env.SERVER_HOST}${url}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        access_token: token,
        "Content-type": "application/json",
      },
      body: JSON.stringify(body),
    });

    return apiRes;
  }
  return {
    success: false,
    message: "No token sent",
    data: {},
  };
};

export const usePatchToken = async (req, res, url, body) => {
  if (!req.headers.cookie) {
    res.status(403).json({ mesage: "Not Authorized" });
    return;
  }
  // destructure form inputs
  const { token } = cookie.parse(req.headers.cookie);

  // making a post request to hit our backend api-endpoint
  const apiRes = await fetch(`${process.env.SERVER_HOST}${url}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
      access_token: token,
      "Content-type": "application/json",
    },
    body: JSON.stringify(body),
  });

  return apiRes;
};

export const Spinner = ({ width, height, color }) => {
  return (
    <svg
      role="status"
      className="inline mr-2 text-gray-200 animate-spin"
      viewBox="0 0 100 101"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: width, height: height }}
    >
      <path
        d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
        fill="currentColor"
      />
      <path
        d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
        fill={color}
      />
    </svg>
  );
};

// no data component with icon
export const NoDateWithIcon = ({ message }) => {
  return (
    <div className="flex flex-col justify-center items-center text-slate-200 space-y-2 py-10 h-[300px] px-5">
      <InformationCircleIcon width={60} height={60} />
      <h3 className="text-lg font-light text-white">No Data!</h3>
      <p> {message} </p>
    </div>
  );
};

export const LineLoader = () => {
  return (
    <div className="loader">
      <div className="loader__element"></div>
    </div>
  );
};
export const useMoney = (value) => {
  //new Intl.NumberFormat with locale and currenySymbol
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "NGN",
  }).format(value);
};

// export a function to sum all the values in an object
export const sum = (obj) => {
  return Object.values(obj).reduce((a, b) => a + b, 0);
};

// get 7:PM today
export const get7PM = () => {
  let date = new Date();
  date.setHours(18, 58, 0, 0);
  return date;
};

// get date
export const getTime = () => {
  let date = new Date();
  return date;
};

// compare two time
export const compareTime = (time1, time2) => {
  let time1_hour = time1.getHours();
  let time1_min = time1.getMinutes();
  let time1_sec = time1.getSeconds();

  let time2_hour = time2.getHours();
  let time2_min = time2.getMinutes();
  let time2_sec = time2.getSeconds();

  if (time1_hour > time2_hour) {
    return true;
  } else if (time1_hour < time2_hour) {
    return false;
  } else if (time1_hour == time2_hour) {
    if (time1_min > time2_min) {
      return true;
    } else if (time1_min < time2_min) {
      return false;
    } else if (time1_min == time2_min) {
      if (time1_sec > time2_sec) {
        return true;
      } else if (time1_sec < time2_sec) {
        return false;
      } else if (time1_sec == time2_sec) {
        return true;
      }

      return false;
    }
  }
};

export const CircleSpiner = () => {
  return (
    <div className="SpinOverlay">
      <div style={{ postion: "relative" }}>
        <div className="loaderNew"></div>
      </div>
    </div>
  );
};

export const imageSize = ({ sm, lg }) => `(max-width: 768px) ${sm}, ${lg}`;
