import { useContext, useEffect } from "react";
import AuthContext from "../context/AuthContext";
import { PreLoader } from "../libs/common";
import ActivitiyItem from "./ActivitiyItem";
const Activities = () => {
  const { activities, user, isLoading, get_activities } = useContext(AuthContext);

  const fetchActivities = async()=>{
    if(!activities) await get_activities();
  }
  useEffect(() => {
   fetchActivities();
  }, [user]);

  return (
    <div className="relative w-full flex flex-col space-y-4">
      <div className="w-full h-full">
        <div className="grid sticky z-[5] grid-cols-3  text-center w-full border-b border-gray-600 bg-gray-600 text-sm">
          <div className="th text-left">Type</div>
          <div className="th inline-block w-full">Date</div>
          <div className="th text-right lg:pr-7">Amount</div>
        </div>

        {isLoading ? (
          <PreLoader />
        ) : (
          activities?.map((activity) => (
            <ActivitiyItem activity={activity} key={activity._id} />
          ))
        )}
      </div>
    </div>
  );
};

export default Activities;
