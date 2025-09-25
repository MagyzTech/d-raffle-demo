import { ShareIcon } from "@heroicons/react/outline";
import { InformationCircleIcon } from "@heroicons/react/solid";
import { useState, useEffect } from "react";
import { useAuthContext } from "../../context/AuthContext";
import { useMoney } from "../../libs/common";
import LoadingButton from "../LoadingButton";
import { RWebShare } from "react-web-share";

const Wallet = () => {
  const { referrals, _withdraw_earnings, get_user_wallet } = useAuthContext();
  const { slug, available_total, earned_total, referralCode, created_at } =
    referrals;

  const [amount, setAmount] = useState(0);
  const [status, setStatus] = useState("success");
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [balance, setBanlance] = useState(0);
  const [copied, setCopied] = useState(false);
  const [copiedTwo, setCopiedTwo] = useState(false);

  useEffect(() => {
    setAmount(earned_total || 0);
    setBanlance(available_total || 0);
  }, [referrals]);


  // function to copy to clipboard and highlight the text
  const copyToClipboard = (text, setAction) => {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand("copy");
    document.body.removeChild(textArea);
    setAction(true);
    setTimeout(() => {
      setAction(false);
    }, 3000);
  };
  return (
    <div className="lg:py-5 py-[10px] px-[10px] lg:p-10">
      <div className="flex flex-col items-center mb-[3rem] text-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 100 80"
          fill="none"
          stroke="#f7f7f7"
          className="w-[100px] h-[100px]"
        >
          <path
            d="M28.5 71.5L29.4 58C30 55.3 32.5 53.4 35.3 53.4H37.3C48.5 53.4 56.3 48.1 56.3 41.2C56.3 36.7 53.1 33.1 48.7 32.5C43.3 31.8 38.8 36 38.8 41.2C38.8 46.7 45 53.4 57.9 53.4H60.2C62.8 53.4 65.1 55.1 65.9 57.6L67.7 64"
            strokeWidth="2"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M33.5 27C34.4 26.3 35.6 25.8 36.9 25.8H38.7C49.2 25.8 56.3 20.7 55.8 14.2C55.5 10.6 52.6 7.50001 49 7.00001C44.1 6.30001 40 10.1 40 14.8C40 19.8 45.6 25.8 57.2 25.8H60C62.9 25.8 65.5 28.1 65.8 31L66.2 34.4"
            strokeWidth="2"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M38.8 42.3C23 42.3 17.7 36 17.7 30.8C17.7 25.9 22 22 27.1 22.7C30.8 23.2 33.8 26.4 34.1 30.1C34.7 36.8 27.2 42.2 16.4 42.2C13.6 42.2 11.3 44.3 11.1 47L9.5 63.2"
            strokeWidth="2"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M39.6 39.1C39.6 39.1 44.6 39.5 47.8 36.3C50.8 39.3 55.2 39.2 55.2 39.2"
            strokeWidth="2"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M31.6 25C31.6 25 28.4 27.4 24.2 28.7C20 29.9 18.1 29.9 18.1 29.9"
            strokeWidth="2"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M88.6 35.2H80.8V27.4C80.8 26.3 79.9 25.3 78.7 25.3H74.6C73.5 25.3 72.5 26.2 72.5 27.4V35.2H64.7C63.6 35.2 62.6 36.1 62.6 37.3V41.4C62.6 42.5 63.5 43.5 64.7 43.5H72.5V51.3C72.5 52.4 73.4 53.4 74.6 53.4H78.7C79.8 53.4 80.8 52.5 80.8 51.3V43.5H88.6C89.7 43.5 90.7 42.6 90.7 41.4V37.3C90.7 36.1 89.8 35.2 88.6 35.2Z"
            strokeWidth="2"
            strokeMiterlimit="10"
          />
          <path
            d="M40.6 16.8L44.2 12.4C44.8 11.7 45.7 11.2 46.6 11.2H49.1C50 11.2 50.9 11.6 51.5 12.3L55.1 16.7"
            strokeWidth="2"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <h2 className="text-[26px] pt-4 mb-4 text-white lg:text-[28px] font-bold flex flex-col leading-[28px] lg:leading-[32px]">
          <span>Invite Friends, Get 10% of their first deposit</span>
        </h2>
        <p className="text-[16px] lg:text-[18px] leading-[22px] lg:leading-[24px]">
          You get 10% of every first deposit of the friend you refer to our
          platform. You also get an additional ₦100 bonus for every referal, to buy our tickets.
        </p>
      </div>
     
      <div className="space-y-2">
        <h4 className="text-sm text-center">
          Here's your invite link or code
        </h4>
        <ul className="flex flex-col gap-y-2">
          <li
            className="flex items-center relative gap-1"
            style={{ gridTemplateColumns: "auto 1fr" }}
          >
            <div className="py-2 px-4 flex-1 rounded bg-slate-600 lg:text-[17px] truncate">
              https://www.d-raffles.com/t/{slug}
            </div>
            <button
              onClick={() =>
                copyToClipboard(
                  `https://www.d-raffles.com/t/${slug}`,
                  setCopiedTwo
                )
              }
              className="flex-none bg-[#6e4f8b] text-white font-semibold rounded w-[80px] lg:w-[100px] py-2"
            >
              {copiedTwo ? "Copied" : "Copy"}
            </button>
          </li>
          <li className="flex items-center space-x-1">
            <div className="py-2 px-4 flex-1 rounded bg-slate-600 lg:text-[17px]">
              {referralCode}
            </div>
            <button
              type="button"
              onClick={() => copyToClipboard(referralCode, setCopied)}
              className="flex-none bg-[#6e4f8b] text-white font-semibold rounded w-[80px] lg:w-[100px] py-2"
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </li>
          <li>
            <RWebShare
              data={{
                text: "Hey! Check out this awsome raffle draws ticketing platform, where you can buy raffle tickets and win amazing prizes! Signup is free.",
                url: `https://www.d-raffles.com/t/${slug}`,
                title: referralCode,
              }}
            >
              <button className="w-full text-[#b385e6] p-3 font-semibold rounded hover:bg-slate-600 transition flex items-center space-x-3 justify-center">
                <ShareIcon width={20} height={20} />
                <span>Invite friends by sharing</span>
              </button>
            </RWebShare>
          </li>
        </ul>
      </div>

      <div className="mt-4 border-t border-slate-600 grid lg:grid-cols-2 gap-2 py-4">
        <div className="bg-slate-800 border border-slate-600 p-4 rounded">
           <p className="text-sm text-slate-200">Total Referred</p>
            <h4 className="text-[1rem] lg:text-[2rem] font-bold leading-[1.1rem] pt-2 lg:leading-[2.1rem]">
              {referrals?.referrals?.length}
            </h4>
        </div>
        <div className="bg-slate-800 border border-slate-600 p-4 rounded grid gap-1">
          <p className="text-sm text-slate-200">Total Earned</p>
          <h4 className="text-lg font-semibold">{useMoney(amount)}</h4>
        </div>
      </div>
    </div>
  );
};

export default Wallet;
