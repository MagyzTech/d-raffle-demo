import Head from "next/head";
import Layout from "../components/Layout";
const AboutUs = () => {
  const title = "About Us | D-Raffles";

  return (
    <>
      <div className="application">
        <div className="application h-screen overflow-y-scroll">
          <Layout title={title}>
            <Head>
              <title>About | D-Raffle</title>
            </Head>
            <div className="w-full flex justify-center text-slate-300 px-4 pb-3">
              <div className="w-full sm:w-[80%]">
                <div className="text-3xl sm:text-5xl font-extrabold mt-10 mb-6">
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-violet-500">
                    About D-Raffles
                  </span>
                </div>
                <div>
                  <p>
                    D-Raffles is a lottery company that gives you a chance to
                    win a trip to Dubai plus NGN500,000 every week. D-Raffles
                    offers a consolation prize of N5,000 daily. And every week,
                    20 lucky people will win N20,000 each if they buy at least
                    one ticket per day for the 7 days of the week.
                  </p>
                </div>
              </div>
            </div>
          </Layout>
        </div>
      </div>
    </>
  );
};

export default AboutUs;
