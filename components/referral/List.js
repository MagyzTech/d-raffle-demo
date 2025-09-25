import React, {useState, useEffect} from "react";
import { useAuthContext } from "../../context/AuthContext";
import EmptyList from "./EmptyList";
import { createAvatar } from "@dicebear/avatars";
import * as style from "@dicebear/adventurer-neutral";
import Image from "next/image";
import {imageSize} from "../../libs/common"

const Item = ({ item, index }) => {
  const [avatar, setAvatar] = useState("");
  const [earnings, setEarnings] = useState(0);

    const { user, earned } = item;

  useEffect(() => {
    if(item){
        let svg = createAvatar(style, {
        seed: user?.username || "smile",
        dataUri: true,
        radius: 10,
      });
      setAvatar(svg);
      setEarnings(earned)
    }
  }, []);


  return (
    <li className="referal_card w-full px-4 py-2 shadow-sm rounded-lg bg-slate-800 mb-2">
      <div className="referal_left flex items-center border-b border-slate-600 lg:border-b-0 mb-2 pb-2 lg:pb-0 lg:mb-0">
        <span className="rounded-lg overflow-hidden relative border-slate-500 w-[34px] h-[34px] bg-slate-900 text-late-500">
          <Image
            src={avatar}
            alt={user?.username}
            fill
            object-fit="cover"
            sizes={imageSize({ sm: "34px", lg: "34px" })}
          />
        </span>
        <div className="truncate text-sm text-[aliceblue] font-semibold rounded-lg border border-slate-900 px-2 py-[2px] bg-slate-700 ml-4">
          {user?.username}
        </div>
      </div>
      <div className="referal_center flex flex-col lg:text-left">
        <span className="text-[#a9a9a9] text-sm">Amount Deposited</span>
        <p className="font-semibold text-white">
          {`₦${earnings * 10}`}{" "}
          {earnings === 0 && (
            <span className="text-xs text-slate-500 lg:ml-4">No deposit</span>
          )}{" "}
        </p>
      </div>
      <div className="referal_right flex justify-end items-end flex-col text-right">
        <span className="text-[#a9a9a9] text-sm">Amount Earned</span>
        <p className="font-semibold text-white">
          <span className={`${earnings > 0 ? "text-[#09cb7b]" :"text-slate-200"}`}>₦{earnings}</span>{" "}
          <span className="text-xs text-slate-500 font-bold ml-1">[10%]</span>
        </p>
      </div>
    </li>
  );
};

const List = () => {
  const { referrals } = useAuthContext();
  const { referrals: data } = referrals;
  return (
    <>
     <div className=" ">
          <h4 className="text-lg text-center mb-[2rem] font-semibold text-slate-200">
            Referral History
          </h4>
          {data?.length ? (
            <div className="relative">
              <ul className="lg:max-h-[550px] overflow-y-auto">
              {data?.map((item, index) => (
                <Item key={index} item={item} index={index} />
              ))}
            </ul>
        </div>
        ) : (
          <EmptyList />
        )}
        </div>
      
    </>
  );
};

export default List;
