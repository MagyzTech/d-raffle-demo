import Head from "next/head";
import { useAuthContext } from "../../context/AuthContext";
import Navigations from "./Navigations";

export default function Layout({ children, title }) {
  const { stepFive } = useAuthContext();
  // logics
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        <meta property="og:image" content="" />
        <meta name="og:title" content={title} />

        <meta name="title" content="D-Raffles" />
        <meta name="description" content="D-Raffles Open Investment." />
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
      </Head>

      {/* content */}
      <div
        className="lg:grid w-full lg:h-screen lg:overflow-hidden"
        style={{ gridTemplateColumns: stepFive ? "1fr" : "auto 1fr" }}
      >
        {!stepFive && <Navigations />}
        <main className="h-full lg:overflow-y-auto bg-[#fcfcfc]">
          {children}
        </main>
      </div>
    </>
  );
}
