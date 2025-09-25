import React, { useEffect, useState } from "react";
import dayjs from "dayjs";
import { useAuthContext } from "../context/AuthContext";

const type = (drawType) => {
  if (drawType === "today") {
    return "Daily";
  } else if (drawType === "weekly") {
    return "Weekly";
  } else if (drawType === "dubai") {
    return "Dubai";
  }
};

// number with comma
const numberWithCommas = (x) => {
  if (x) {
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }
};

// winner item
export const WinnerItem = (props) => {
  const { drawType, number, drawDate, amount, user, tickets } = props;

  return (
    <li className="flex w-full py-2 px-3 border-b border-slate-700 last:border-b-0">
      <div className="w-[70%] grid grid-cols-2 ">
        <div>
          <p className="text-[13px] text-slate-400">
            {dayjs(drawDate).format("MMM D")}
          </p>
          <h2 className="text-[14px] text-slate-200">
            {drawType === "dubai"
              ? `Dubai Package + ₦${numberWithCommas(500000)}`
              : ` ₦${numberWithCommas(amount || 0)}`}
          </h2>
        </div>
        <div>
          <p className="text-[13px] text-slate-400 text-ellipsis overflow-hidden">
            {props?.username ? props?.username : user?.username}{" "}
          </p>
          <h2 className="text-[14px] text-slate-200"> {number}</h2>
        </div>
      </div>
      <div className="grow justify-end flex">
        <p className="text-[14px] text-slate-200 capitalize text-right">
          {type(drawType)}{" "}
          <span className="text-xs block text-slate-400">
            Bought {tickets} Ticket{tickets > 1 && "s"}
          </span>
        </p>
      </div>
    </li>
  );
};

const WinnersList = () => {
  const {
    getWinners
  } = useAuthContext();
  const [winnersData, setWinnersData] = useState(null);
  const [winnersWeeklyData, setWinnersWeeklyData] = useState(null);
  const [winnersDubaiData, setWinnersDubaiData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchWinners = async () => {
    setIsLoading(true);
    const { data } = await getWinners();
    setWinnersData(data?.daily);
    setWinnersWeeklyData(data?.weekly);
    setWinnersDubaiData(data?.dubai);
    setIsLoading(false);
  };


  useEffect(() => {
    fetchWinners();
  }, []);

  const SkeletonLoader = () => (
    <div className="flex justify-between items-center mb-4 p-4 ">
      <div className="flex flex-col w-[30%] space-y-1">
        <span className="w-[80%] h-[4px] sm:h-[8px] rounded bg-slate-900"></span>
        <span className="w-full h-[6px] sm:h-[10px] rounded bg-slate-900"></span>
      </div>
      <div className="flex flex-col w-[30%] space-y-1">
        <span className="w-[80%] h-[4px] sm:h-[8px] rounded bg-slate-900"></span>
        <span className="w-full h-[6px] sm:h-[10px] rounded bg-slate-900"></span>
      </div>
      <div className="flex flex-col w-[30%] space-y-1">
        <span className="w-[80%] h-[4px] sm:h-[8px] rounded bg-slate-900"></span>
        <span className="w-full h-[6px] sm:h-[10px] rounded bg-slate-900"></span>
      </div>
    </div>
  );

  return (
    <div>
      <div className="rounded bg-gray-800 shadow">
        <h3 className="text-[1rem] text-white px-3 py-2">Latest Winners</h3>
        <div className="flex w-full items-center border-t border-gray-700 py-2 px-3 text-pink-600 text-semibold text-[13px]">
          <div className="w-[70%] grid grid-cols-2 ">
            <div>
              <p>Winning</p>
            </div>
            <div>
              <p>Ticket</p>
            </div>
          </div>
          <div className="grow justify-end flex">Draw Type</div>
        </div>
        <div>
          <div>
              <div className="bg-gray-900 rounded-sm py-1 px-3 text-white">
                <p className="text-[13px] capitalize">Daily Draws</p>
              </div>
              {isLoading ? (
                  <SkeletonLoader />
                ) : winnersData?.length > 0 ? (
                  <div>
                    <ul>
                      {winnersData?.map((item, index) => (
                        <WinnerItem key={index} {...item} />
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="text-center p-3 text-xs text-slate-200">
                    No daily winners yet.
                  </p>
                )}
              
            </div>
          
        </div>

        <div>
          <div>
              <div className="bg-gray-900 rounded-sm py-1 px-3 text-white">
                <p className="text-[13px] capitalize">Weekly Draws</p>
              </div>
               {isLoading ? (
                  <SkeletonLoader />
                ) : (
                  winnersWeeklyData?.length > 0 ? (
                    <div>
                      <ul>
                        {winnersWeeklyData?.map((item, index) => (
                          <WinnerItem key={index} {...item} />
                        ))}
                      </ul>
                    </div>
                  ):(
                    <p className="text-center p-3 text-xs text-slate-200">
                      No weekly winners yet.
                    </p>
                  )
                )}
              
            </div>
         
        </div>

        <div>
          {isLoading ? (
            <SkeletonLoader />
          ) : (
            winnersDubaiData?.length > 0 && (
              <div>
                <div className="bg-gray-900 rounded-sm py-1 px-3 text-white">
                  <p className="text-[13px] capitalize">Dubai Draws</p>
                </div>
                <div>
                  <ul>
                    {winnersDubaiData?.map((item, index) => (
                      <WinnerItem key={index} {...item} />
                    ))}
                  </ul>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default WinnersList;
