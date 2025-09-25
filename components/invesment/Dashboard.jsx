import { useAuthContext } from "../../context/AuthContext";
import { useMoney } from "../../libs/common";
import Link from "next/link";

const Dashboard = () => {
  const { user, investment, avatar, setStepFour, setStepFive, setTopUp } =
    useAuthContext();
  function handleTopup() {
    setStepFour(false);
    setStepFive(false);
    setTopUp(true);
  }
  return (
    <div className="w-full bg-[#f7f7f7] h-full">
      <div className="sticky top-0 z-10 bg-white py-2 px-4 flex justify-between items-center shadow-[0_1px_3px_rgba(15,23,42,0.03),0_1px_2px_rgba(15,23,42,0.06)]">
        <div className="flex items-center space-x-3">
          <Link href="/">
            <img
              src="/images/logo.png"
              alt="D-Raffle"
              className="w-[50px] md:w-[70px] h-auto "
            />
          </Link>
          <span className="text-slate-200">|</span>
          <h4 className="leading-[1] text-[12px] lg:text-[16px]">
            CROWD FUNDING/INVESTMENT FORUM
          </h4>
        </div>
        <div className="flex items-center space-x-2">
          <div className="p-1 bg-white rounded-full shadow-[0_1px_3px_rgba(15,23,42,0.03),0_1px_2px_rgba(15,23,42,0.06)]">
            <img
              className="w-[30px] h-[30px] rounded-full"
              src={avatar}
              alt="avatar"
            />
          </div>
          <p className="text-slate-400 font-semibold text-sm">
            {user?.username}
          </p>
        </div>
      </div>
      <div className="w-full p-4">
        <div className="w-full lg:px-[100px] space-y-5">
          <div className="border-b border-slate-200 pb-4 mb-4 flex justify-between items-center">
            <h4 className="text-slate-700 font-bold">Investment Account</h4>
            <button
              onClick={handleTopup}
              type="button"
              className="btn btn-secondary"
            >
              Topup Investment
            </button>
          </div>
          <div className="w-full grid lg:grid-cols-2 gap-y-[1.2rem] gap-x-[1rem]">
            <div className="w-full bg-white border border-slate-200 rounded-sm p-4">
              <div className="mb-4 text-slate-700 font-bold border-b border-slate-200 pb-4">
                Investment{" "}
              </div>
              <div className="text-sm text-slate-600 space-y-4">
                <dl className="flex justify-between items-center font-semibold text-[16px]">
                  <dt>Investment </dt>
                  <dd>
                    {" "}
                    {investment?.slots?.quantity} Slot -{" "}
                    {useMoney(investment?.slots?.amount || 0)}
                  </dd>
                </dl>
                <dl className="flex justify-between items-center font-semibold">
                  <dt>Monthly Income </dt>
                  <dd className="text-slate-500">
                    <span className="text-[#2ecc84] font-bold">
                      {" "}
                      {useMoney((investment?.slots?.amount / 100) * 10)}{" "}
                    </span>
                    <span>(10%)</span>
                  </dd>
                </dl>
              </div>
            </div>
            <div className="w-full bg-white border border-slate-200 rounded-sm p-4">
              <div className="mb-4 text-black font-semibold">
                Payement Account{" "}
              </div>
              <div className="text-sm text-slate-600 grid grid-cols-2 gap-3">
                <p>{investment?.payment_account?.name}</p>
                <p>{investment?.payment_account?.number}</p>
                <p>{investment?.payment_account?.bank}</p>
              </div>
            </div>
            <div className="w-full bg-white border border-slate-200 rounded-sm p-4">
              <div className="mb-4 text-black font-semibold">
                Personal Data{" "}
              </div>
              <div className="text-sm text-slate-600 grid grid-cols-2 gap-3">
                <p>
                  {investment?.title} {investment?.full_name}
                </p>
                <p>{investment?.email}</p>
                <p>
                  {investment?.address.street}, <br />{" "}
                  {investment?.address.city}, <br /> {investment?.address.state}
                  , <br /> Nigeria{" "}
                </p>
                <p>
                  {investment?.phone} {`, ${investment?.phone_alt}`}
                </p>
              </div>
            </div>
            <div className="w-full bg-white border border-slate-200 rounded-sm p-4">
              <div className="mb-4 text-black font-semibold">Next of Kin </div>
              <div className="text-sm text-slate-600 grid grid-cols-2 gap-3">
                <p>{investment?.next_of_kin.name}</p>
                <p>{investment?.next_of_kin.relationship}</p>
                <p>{investment?.next_of_kin.address}</p>
                <p>{investment?.next_of_kin.phone}</p>
              </div>
            </div>
          </div>
          <div className="w-full bg-white border border-slate-200 rounded-sm p-4">
            <div className="mb-4 text-slate-700 font-bold border-b border-slate-200 pb-4">
              Payment History{" "}
            </div>
            <div className="text-sm text-slate-600 space-y-4">
              {/* <p>All Payment starts from December 31st.</p> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
