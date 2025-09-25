import Head from "next/head";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import DepositModal from "./DepositModal";
import Header from "./Header";
import LeftSidear from "./LeftSidear";
import Popup from "./Popup";
import SendFundModal from "./SendFundModal";
import SignupModal from "./SignupModal";
import ForgetPasswordModal from "./ForgetPasswordModal";

import WithdrawModal from "./WithdrawModal";
import AuthModal from "./AuthModal";
import Menu from "./Menu";
import BuyTicket from "./BuyTicket";
import { useAuthContext } from "../context/AuthContext";
import NewFooter from "./NewFooter";
import WinnerBanner from "./WinnerBanner";
import Modals from "./share/Modals";

// import TawkTo from "tawkto-react";

export default function Layout({ children, title }) {
  const { latestWinner, menu } = useAuthContext();
  const {
    signupModal,
    depositeModal,
    fundModal,
    authModal,
    withdrawModal,
    buyTicketModal,
    forgetPasswordModal,
  } = useSelector((state) => state.domStates);

  // useEffect(() => {
  //   new TawkTo(process.env.propertyId, process.env.tawkId);
  // }, []);

  return (
    <>
      <Head>
        {/* <meta
          name="description"
          content="D-Raffle is a raffle draw game that gives players 3 different chances of becoming a winner with the same ticket. It is a system where all raffle tickets sold for the day and the week are pooled together in a daily and weekly draw."
        /> */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        <meta property="og:image" content="" />
        <meta name="og:title" content={title} />

        <meta name="title" content="D-Raffles" />
        <meta
          name="description"
          content="D-Raffles buy tickets and win prizes. Every Day, Every Week."
        />
        <meta
          name="keywords"
          content="D-Raffles, d-raffles, D-Raffle, d-raffle, d-raffles.com, d-raffle.com D-raffles Games, D-Raffles online gaming, D Raffle, D Raffles, Online gaming, Online gaming in Nigeria, Online Ticketing, Buy Ticket and Win a Trip to Dubai,  "
        />
        <meta name="robots" content="index, follow" />
        <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
        <meta name="language" content="English" />
        <meta name="author" content="Humms and Life Gaming Limited" />

        <meta name="theme-color" content="#703153" />
        <title>{title}</title>
        <link rel="icon" href="./images/logo.png" />
        {/*  <link rel="manifest" href="/manifest.json" /> */}
        
      </Head>

      <div className="scroll-smooth overflow-hidden">
        <Header />

        <main className="gridLayout relative w-full">
          <div className="sm:h-full sm:overflow-hidden bg-gray-800 sm:overflow-y-scroll sm:scrollbar-hide">
            <div>{children}</div>
          </div>
          <div className="navigations hidden lg:block border-r  border-slate-700">
            <LeftSidear />
          </div>
        </main>
        {latestWinner && <WinnerBanner />}

        <NewFooter />

        {forgetPasswordModal && <ForgetPasswordModal />}
        {signupModal && <SignupModal />}
        {depositeModal && <DepositModal />}
        {fundModal && <SendFundModal />}
        {withdrawModal && <WithdrawModal />}
        {authModal && <AuthModal />}
        {menu && <Menu />}
        {buyTicketModal && <BuyTicket />}
        <Popup />
      </div>
      <Modals />
    </>
  );
}
