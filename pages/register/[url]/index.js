import Head from "next/head";
import Link from "next/link";
import React, { useEffect } from "react";
import { useMoney } from "../../../libs/common";
import fetchApi from "../../api/fetchApi";
import SignupForm from "./../../../components/SignupForm";

const index = ({ details }) => {
  const { success, data } = details;

  //   update link open
  async function sendLinkOpen() {
    try {
      await fetchApi(
        { url: data?.customUrl },
        `post/partner/update-click`,
        "POST",
        ""
      );
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    if (success) {
      setPartner(data);
      const alreadyLoaded = localStorage.getItem("url");
      if (alreadyLoaded) {
        if (alreadyLoaded !== data?.customUrl) {
          sendLinkOpen();
        } else {
          return;
        }
      } else {
        sendLinkOpen(data?.customUrl);
      }
      localStorage.setItem("url", data?.customUrl);
    } else {
      window.location.href = "/";
    }
    return () => {
      setPartner(null);
    };
  }, []);

  if (success)
    return (
      <>
        <Head>
          <meta name="viewport" content="width=device-width, initial-scale=1" />

          <meta property="og:image" content="" />
          <meta name="og:title" content="D-Raffles || Registration" />

          <meta name="title" content="D-Raffles" />
          <meta name="description" content="D-Raffles || Registration" />
          <meta
            name="keywords"
            content="D-Raffles, draffles, d-raffles, D-Raffle, d-raffle, d-raffles.com, d-raffle.com D-raffles Games, D-Raffles online gaming, D Raffle, D Raffles, Online gaming, Online gaming in Nigeria, Online Ticketing, Buy Ticket and Win a Trip to Dubai,  "
          />
          <meta name="robots" content="index, follow" />
          <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
          <meta name="language" content="English" />
          <meta name="author" content="Humms and Life Gaming Limited" />

          <meta name="theme-color" content="#703153" />
          <title>D-Raffles || Registration</title>
          <link rel="icon" href="./images/logo.png" />
        </Head>
        <div className="referralRegistrationPortal">
          <div className="regBoxLeft">
            <Link href="/" className="relative mb-[2rem] block">
              <img
                src="/images/logo.png"
                alt="D-Raffle"
                className="w-[70px] md:w-[80px] h-auto "
              />
            </Link>
            <div className="flex flex-col space-y-[45px]">
              <h2 className="textBig">
                {" "}
                <span>Welcome to the home of huge winnings! </span> Buy tickets
                and win prizes. Every Day, Every Week.
              </h2>
              <div className="promo">
                <div>
                  Use the promo code
                  <span className="promoCode">{partner?.promoCode}</span> on
                  your first deposit and get an additional:{" "}
                  <div className="promoAmount">
                    {partner?.promoAmountType === "Flat" ? (
                      <>
                        <span>{useMoney(partner?.promoAmount || 0)}</span>
                        <span>bonus when you deposit {useMoney(5000)}.</span>
                      </>
                    ) : (
                      <>
                        <div className="flex flex-col mt-5">
                          <dl className="flex justify-between sm:flex-row flex-col border-t border-gray-300 py-3">
                            <dd className="font-bold text-lg leading-[20px]">
                              {partner?.minPercent}%
                              <span className="block text-[11px] font-semibold text-black/60 uppercase">
                                percent bonus
                              </span>
                            </dd>
                            <dd className="sm:text-right text-[14px] text-black/80">
                              Deposit between{" "}
                              <span className="font-semibold">
                                {useMoney(500)}
                              </span>{" "}
                              and{" "}
                              <span className="font-semibold">
                                {useMoney(2000)}.
                              </span>{" "}
                            </dd>
                          </dl>
                          <dl className="flex justify-between sm:flex-row flex-col  border-t border-gray-300 py-3">
                            <dd className="font-bold text-lg leading-[20px]">
                              {partner?.midPercent}%
                              <span className="block text-[11px] font-semibold text-black/60 uppercase">
                                percent bonus
                              </span>
                            </dd>
                            <dd className="sm:text-right text-[14px] text-black/80">
                              Deposit between{" "}
                              <span className="font-semibold">
                                {useMoney(2001)}
                              </span>{" "}
                              and{" "}
                              <span className="font-semibold">
                                {useMoney(4999)}.
                              </span>{" "}
                            </dd>
                          </dl>
                          <dl className="flex justify-between sm:flex-row flex-col  border-t border-gray-300 py-3">
                            <dd className="font-bold text-lg leading-[20px]">
                              {partner?.maxPercent}%
                              <span className="block text-[11px] font-semibold text-black/60 uppercase">
                                percent bonus
                              </span>
                            </dd>
                            <dd className="sm:text-right text-[14px] text-black/80">
                              Deposit of{" "}
                              <span className="font-semibold">
                                {useMoney(5000)}
                              </span>{" "}
                              and above.
                            </dd>
                          </dl>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="regBox bg-white shadow-lg">
            <SignupForm isPartner />
          </div>
        </div>
      </>
    );
  return null;
};

export const getServerSideProps = async (context) => {
  const res = await fetch(
    `${process.env.SERVER_HOST}get/partner/${context.params.url}`
  );

  const details = await res.json();

  if (!details) {
    return {
      notFound: true,
    };
  }
  return {
    props: {
      details,
    },
  };
};

export default index;
