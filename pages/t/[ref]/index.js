import React from "react";
import { useEffect } from "react";

const index = ({ details }) => {
  const { success, data } = details;

  useEffect(() => {
    // Perform localStorage action
    if (success) {
      localStorage.setItem("referral", data.referralCode);
      window.location.href = "/";
    } else {
      window.location.href = "/";
    }
  }, []);

  return (
    <div className="grid w-screen h-screen place-content-center">
      {success ? (
        <h1 className="text-slate-500 text-sm">Redirecting...</h1>
      ) : (
        <h1 className="text-slate-500 text-sm">
          Link not valid! Rediracting...
        </h1>
      )}
    </div>
  );
};

export const getServerSideProps = async (context) => {
  const res = await fetch(
    `${process.env.SERVER_HOST}get/getSlugDetails/${context.params.ref}`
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
