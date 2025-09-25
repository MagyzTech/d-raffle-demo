import Layout from "../components/Layout";
import Link from "next/link";
const Terms = () => {
  const title = "Privacy Policy | D-Raffles";

  return (
    <div className="application">
      <div className="application h-screen overflow-y-scroll">
        <Layout title={title}>
          <div className="w-full flex justify-center text-slate-300 sm:py-5 sm:px-7">
            <div className="w-full sm:w-[80%]">
              <div className="w-full bg-gray-700 rounded p-3 pt-5 sm:pt-[5rem] sm:pb-[5rem]">
                <div className="container">
                  <div className="flex flex-col w-full justify-center items-center">
                    <h4 className="text-[1.5rem] font-bold">
                      Frequently Asked Questions?
                    </h4>
                    <div className="w-full pt-6 space-y-3">
                      <details className="sm:w-[60%] p-4 mx-auto rounded-lg transition-all open:border open:border-gray-900 bg-slate-800 ease-in open:bg-slate-800  open:shadow-xl cursor-pointer">
                        <summary className="text-gray-300 w-full">
                          What is D-Raffles?
                        </summary>
                        <p className="text-gray-200 pt-3 text-sm leading-6">
                          D-Raffles is a raffle draw game that gives players 3
                          different chances of becoming a winner with the same
                          ticket. It is a system where all raffle tickets sold
                          for the day and the week are pooled together in a
                          daily and weekly draw.
                        </p>
                      </details>
                      <details className="sm:w-[60%] p-4 mx-auto rounded-lg transition-all open:border open:border-gray-900 bg-slate-800 ease-in open:bg-slate-800  open:shadow-xl cursor-pointer">
                        <summary className="text-gray-300 w-full">
                          How do I deposit money into my wallet?
                        </summary>
                        <p className="text-gray-200 pt-3 text-sm leading-6">
                          On <strong>Mobile,</strong> click on the menu icon on
                          the top right of the site header, a side menu will
                          open. Scroll down to where you will find a "Deposit"
                          button, click on it to open the deposit modal. Enter
                          your desired amount and select your prefered payment
                          option, which will open a payment modal where you can
                          select your method of payment from the list of
                          availble options. Once your paymet is successfull,
                          your wallet wll be automatically credited with the
                          amount you deposited.
                          <br />
                          <br />
                          on <strong>Desktop</strong> , click the deposit button
                          on the right side of the web page, bellow your wallet
                          summary to open the deposit modal.
                        </p>
                        <br />
                        <p className="text-gray-200 pt-3 text-sm leading-6">
                          While on the <strong>App, </strong> Click on the arrow
                          beside the available balance on the top side of the
                          home page, or Slide from left to right to open a
                          Drawer. Press on the "Add Money" button to open the
                          deposit modal.
                        </p>
                      </details>
                      <details className="sm:w-[60%] p-4 mx-auto rounded-lg transition-all open:border open:border-gray-900 bg-slate-800 ease-in open:bg-slate-800  open:shadow-xl cursor-pointer">
                        <summary className="text-gray-300 w-full">
                          How do you make draws?
                        </summary>
                        <p className="text-gray-200 pt-3 text-sm leading-6">
                          We have an AI that randomly picks winners when we make
                          our draws.
                        </p>
                      </details>
                      <details className="sm:w-[60%] p-4 mx-auto rounded-lg transition-all open:border open:border-gray-900 bg-slate-800 ease-in open:bg-slate-800  open:shadow-xl cursor-pointer">
                        <summary className="text-gray-300 w-full">
                          How do I know if I won?
                        </summary>
                        <p className="text-gray-200 pt-3 text-sm leading-6">
                          1. You will receive an email about your winning
                          immediatly a draw is made.
                          <br />
                          2. If you win our Dubai Draw, you will be contacted
                          via a call immediatly after the draws have been made.
                          <br />
                          3. Also, on your ticket page, tickets you won will
                          show a colour of Green.
                        </p>
                      </details>
                      <details className="sm:w-[60%] p-4 mx-auto rounded-lg transition-all open:border open:border-gray-900 bg-slate-800 ease-in open:bg-slate-800  open:shadow-xl cursor-pointer">
                        <summary className="text-gray-300 w-full">
                          How do I get my winnings
                        </summary>
                        <p className="text-gray-200 pt-3 text-sm leading-6">
                          <strong>
                            {" "}
                            1. Daily and Weekly Consolation Draws:
                          </strong>{" "}
                          When you win any of our consolation prizes, it
                          automatically reflect on your "Withdraw Wallet". You
                          can immediatly request for a payout, or Buy Tickets
                          with it.
                          <br />
                          <strong>2. Dubai Draws:</strong> You will be contacted
                          when you win our Dubai draws
                        </p>
                      </details>
                      <details className="sm:w-[60%] p-4 mx-auto rounded-lg transition-all open:border open:border-gray-900 bg-slate-800 ease-in open:bg-slate-800  open:shadow-xl cursor-pointer">
                        <summary className="text-gray-300 w-full">
                          How do I update my profile information?
                        </summary>
                        <p className="text-gray-200 pt-3 text-sm leading-6">
                          After you have logged in:
                          <br />
                          <strong>On Mobile, </strong>
                          click on the menu icon on the top right of the site
                          header to open the side nav, you will find a "Profile"
                          link, which will take you to your profile page. On the
                          profile page, you can update your personal details by
                          entering your Full Name wich is connected to your
                          Bank, and your phone number, or click on "Payout
                          Account" to update your bank details or "Change
                          Password" to change your password. Note: You can only
                          update your name updated once.
                          <br />
                          <strong>On Desktop, </strong> click on the "Profile"
                          link on the right side of the web page, which will
                          take you to your profile page.
                          <br />
                          <strong>While On the App, </strong> Click on your
                          account botton at the bottom navbar, and navigate
                          through to "Full Name", "Phone", Bank Details or
                          "Change Password".
                          <br />
                        </p>
                      </details>

                      <details className="sm:w-[60%] p-4 mx-auto rounded-lg transition-all open:border open:border-gray-900 bg-slate-800 ease-in open:bg-slate-800  open:shadow-xl cursor-pointer">
                        <summary className="text-gray-300 w-full">
                          Who is eligable to play?
                        </summary>
                        <ul className="w-full list-disc pl-10 my-5 text-sm space-y-4">
                          <li>
                            You're a citizen of the Federal Republic of Nigeria.
                          </li>
                          <li>You must be 18 years and above;</li>
                          <li>
                            Must not be a minor in the jurisdiction in which you
                            reside;
                          </li>
                          <li>You are mentaly fit;</li>
                          <li>
                            You have one of the following proof of Identity
                            (Permanent Voters Card, NIN, International Passport,
                            National Identity Card or Drivers Liscense);
                          </li>
                        </ul>
                      </details>
                      <details className="sm:w-[60%] p-4 mx-auto rounded-lg transition-all open:border open:border-gray-900 bg-slate-800 ease-in open:bg-slate-800  open:shadow-xl cursor-pointer">
                        <summary className="text-gray-300 w-full">
                          Are there any T&C for the Dubai Draws?
                        </summary>
                        <p className="text-gray-200 pt-3 text-sm leading-6">
                          Must have one of the following proof of
                          Identification: (Permanent Voters Card, NIN,
                          International Passport, National Identity Card or
                          Drivers Liscense);
                        </p>
                      </details>
                      <details className="sm:w-[60%] p-4 mx-auto rounded-lg transition-all open:border open:border-gray-900 bg-slate-800 ease-in open:bg-slate-800  open:shadow-xl cursor-pointer">
                        <summary className="text-gray-300 w-full">
                          When can I buy Tickets?
                        </summary>
                        <p className="text-gray-200 pt-3 text-sm leading-6">
                          Tickets starts from 12:00AM till 6:58PM every day.
                          <br />
                          Tickets bought by and after 7:00PM will automatically
                          roll to the next day.
                        </p>
                        <br />
                      </details>
                      <details className="sm:w-[60%] p-4 mx-auto rounded-lg transition-all open:border open:border-gray-900 bg-slate-800 ease-in open:bg-slate-800  open:shadow-xl cursor-pointer">
                        <summary className="text-gray-300 w-full">
                          When do you make draws?
                        </summary>
                        <p className="text-gray-200 pt-3 text-sm leading-6">
                          <strong>Daily Draws: </strong> Our Daily Draws are at
                          7:00PM West African Time (WAT)
                        </p>
                        <p className="text-gray-200 pt-3 text-sm leading-6">
                          <strong>Weekly Draws/ Dubai Draws: </strong> We do our
                          Weekly Consolation Draws and Dubai Draws every Sunday
                          at 7:00PM West African Time (WAT).
                        </p>
                      </details>

                      <details className="sm:w-[60%] p-4 mx-auto rounded-lg transition-all open:border open:border-gray-900 bg-slate-800 ease-in open:bg-slate-800  open:shadow-xl cursor-pointer">
                        <summary className="text-gray-300 w-full">
                          Is it Safe to use my card to make deposite?
                        </summary>
                        <p className="text-gray-200 pt-3 text-sm leading-6">
                          It is safe, because all transactions happen over
                          HTTPS, using TLS 1.2 (SSL).
                        </p>
                      </details>

                      <details className="sm:w-[60%] p-4 mx-auto rounded-lg transition-all open:border open:border-gray-900 bg-slate-800 ease-in open:bg-slate-800  open:shadow-xl cursor-pointer">
                        <summary className="text-gray-300 w-full">
                          Is D-raffles Registered?
                        </summary>
                        <p className="text-gray-200 pt-3 text-sm leading-6">
                          Yes.
                        </p>
                        <p className="text-gray-200 pt-3 text-sm leading-6">
                          We are registered under the Coperate Affairs
                          Commission (CAC) as Humms and Life Gaming Limited.
                        </p>
                        <p className="text-gray-200 pt-3 text-sm leading-6">
                          We are certified by the National Lottery Regulatory
                          Commision (NLRC) as an Online Gaming Platform
                        </p>
                      </details>

                      <details className="sm:w-[60%] p-4 mx-auto rounded-lg transition-all open:border open:border-gray-900 bg-slate-800 ease-in open:bg-slate-800  open:shadow-xl cursor-pointer">
                        <summary className="text-gray-300 w-full">
                          Who are behind D-Raffles
                        </summary>
                        <p className="text-gray-200 pt-3 text-sm leading-6">
                          D-Raffles is an online product of HUMMS and LIFE
                          GAMING LIMITED
                        </p>
                      </details>
                      <details className="sm:w-[60%] p-4 mx-auto rounded-lg transition-all open:border open:border-gray-900 bg-slate-800 ease-in open:bg-slate-800  open:shadow-xl cursor-pointer">
                        <summary className="text-gray-300 w-full">
                          How do I reach you?
                        </summary>
                        <p className="text-gray-200 pt-3 text-sm leading-6">
                          You can reach us via{" "}
                          <Link
                            href="mailto:info@d-raffles.com"
                            className="text-indigo-300"
                          >
                            info@d-raffles.com
                          </Link>{" "}
                          or through our{" "}
                          <Link href="/support" className="text-indigo-300">
                            support
                          </Link>{" "}
                          page. You can also reach us on any of our social
                          handles listed at the bottom of this page
                        </p>
                      </details>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Layout>
      </div>
    </div>
  );
};

export default Terms;
