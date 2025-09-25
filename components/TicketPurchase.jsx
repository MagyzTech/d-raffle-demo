import { useState } from "react";

const TicketPurchase = () => {
  return (
    <>
      <div className="lg:px-7 lg:py-4 px-2 py-2 text-white bg-[#333f50]  h-[auto] lg:h-[300px] xl:h-[400px] overflow-hidden overflow-y-scroll scrollbar-hide">
        
        <div className="relative">
          <div className="mb-4 text-slate-300 p-4 border border-slate-500 rounded-lg relative">
            <h2 className="text-slate-100 text-[15px] sm:text-[17px] font-semibold mb-2">
              Major Weekly draws.
            </h2>
            <p className="text-[13.3px] font-normal">
              Win a one week <strong>All Expense Paid</strong> trip to Dubai
              plus <strong>N500,000</strong> cash, a 1 million naira cash, or a
              plot of land for <strong>three (3)</strong> winners every week. .
            </p>
          </div>

          <div className="mb-4 text-slate-300 p-4 border border-slate-500 rounded-lg relative">
            <h2 className="text-slate-100 text-[15px] sm:text-[17px] font-semibold mb-2">
              Weekly consolation prize
            </h2>
            <p className="text-[13.3px] font-normal">
              Buy at least one ticket every day of the week and qualify for the
              weekly consolation prize of <strong> N20,000</strong> for 20
              persons.
            </p>
          </div>

          <div className="mb-4 text-slate-300 p-4 border border-slate-500 rounded-lg relative">
            <h2 className="text-slate-100 text-[15px] sm:text-[17px] font-semibold mb-2">
              Daily Consolation Prize
            </h2>
            <p className="text-[13.3px] font-normal">
              Win <strong>N5,000</strong> daily with D-Raffles Daily Draws.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default TicketPurchase;
