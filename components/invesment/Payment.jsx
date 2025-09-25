import React from "react";
import { useEffect, useState } from "react";
import LoadingButton from "../LoadingButton";
import { useAuthContext } from "../../context/AuthContext";
import { useMoney } from "../../libs/common";
import { InformationCircleIcon } from "@heroicons/react/outline";
import FadeIn from "react-fade-in";
const Payment = () => {
  const { user, investment, _pay_investment, _get_investment } =
    useAuthContext();
  const [loading, setLoading] = useState(false);

  async function handlePay() {
    setLoading(true);
    await _pay_investment();
    setLoading(false);
  }

  async function handleRefresh() {
    await _get_investment();
  }
  return (
    <div className="relative">
      <FadeIn>
        <div className="w-full min-h-full flex flex-col justify-center relative">
          <div className="p-[1rem] lg:p-[4rem] flex flex-col space-y-2 lg:space-y-4">
            <h4 className="mb-4 font-semibold text-lg text-slate-600">
              06. Payment
            </h4>
            <div className="bg-white rounded w-[700px] shadow max-w-full p-[2rem]">
              <div className="my-4">
                <dl
                  className="border-b border-slate-300 py-4 flex flex-col lg:grid lg:gap-x-4"
                  style={{ gridTemplateColumns: "auto 1fr" }}
                >
                  <dt className="text-sm font-semibold text-slate-500 pr-3">
                    Account Name:
                  </dt>
                  <dd>HUUMS AND LIFE GAMING LIMITED</dd>
                </dl>
                <dl
                  className="border-b border-slate-300 py-4 flex flex-col lg:grid lg:gap-x-4"
                  style={{ gridTemplateColumns: "auto 1fr" }}
                >
                  <dt className="text-sm font-semibold text-slate-500 pr-3">
                    Account Number:
                  </dt>
                  <dd className="text-lg" style={{ letterSpacing: 1.5 }}>
                    0157905806
                  </dd>
                </dl>
                <dl
                  className="border-b border-slate-300 py-4 flex flex-col lg:grid lg:gap-x-4"
                  style={{ gridTemplateColumns: "auto 1fr" }}
                >
                  <dt className="text-sm font-semibold text-slate-500 pr-3">
                    Bank:
                  </dt>
                  <dd>UNION BANK</dd>
                </dl>

                <dl
                  className=" border-b border-slate-300 py-4 flex flex-col lg:grid lg:gap-x-4"
                  style={{ gridTemplateColumns: "auto 1fr" }}
                >
                  <dt className="text-sm font-semibold text-slate-500 pr-3">
                    Naration:
                  </dt>
                  <dd>DCFIF/{user?.username}</dd>
                </dl>
                <dl
                  className="bg-slate-50  p-4 flex runded flex-col lg:grid lg:gap-x-4 shadow-[0_1px_3px_rgba(15,23,42,0.03),0_1px_2px_rgba(15,23,42,0.06)]"
                  style={{ gridTemplateColumns: "auto 1fr" }}
                >
                  <dt>Amount to pay:</dt>
                  <dd className="font-bold">
                    {useMoney(investment?.amount || 0)}
                  </dd>
                </dl>
                <p className="mt-2 mb-4 text-sm text-slate-500">
                  Use the naration above when doing a bank transfer via your
                  bank mobile app.
                </p>
              </div>
              {investment?.status === "Waiting" && (
                <div className="my-5">
                  {loading ? (
                    <LoadingButton text="Updating Payment" width={true} />
                  ) : (
                    <button
                      type="button"
                      onClick={handlePay}
                      className="btn btn-primary"
                    >
                      I have made Payment
                    </button>
                  )}
                </div>
              )}

              {investment?.status === "Verifying" && (
                <>
                  <div
                    className="mb-5 bg-indigo-100 rounded p-4 grid gap-x-3 shadow-[0_1px_3px_rgba(15,23,42,0.03),0_1px_2px_rgba(15,23,42,0.06)]"
                    style={{ gridTemplateColumns: "auto 1fr" }}
                  >
                    <span className="text-indigo-600">
                      <InformationCircleIcon width={20} height={20} />
                    </span>
                    <div>
                      <h4 className="font-semibold text-indigo-600 leading-[1] mb-[7px]">
                        We are reviewing your payment!
                      </h4>
                      <p className="text-sm">
                        An email with your payment receipt will be sent to{" "}
                        {user?.email}, when we confirm your payment.
                      </p>
                    </div>
                  </div>
                  <div className="mb-b">
                    <button
                      onClick={handleRefresh}
                      type="button"
                      className="btn btn-secondary"
                    >
                      Check Status
                    </button>
                  </div>
                </>
              )}
            </div>
            <div className="mb-5 ">
              <p className="text-sm text-slate-500/[.91]">
                You can reach us directly on{" "}
                <a
                  href="tel:+2349078880846"
                  className="text-indigo-600 font-semibold"
                >
                  +234 (0)907 8880 846
                </a>{" "}
                or send an email to{" "}
                <a
                  href="mailto:info@d-raffles.com"
                  className="text-indigo-600 font-semibold"
                >
                  info@d-raffles.com
                </a>{" "}
              </p>
            </div>
          </div>
        </div>
      </FadeIn>
    </div>
  );
};

export default Payment;
