import React, { useEffect, useState } from "react";
import WithAuth from "../../libs/configRoute/withAuth";
import Layout from "../../components/invesment/Layout";
import Agreement from "../../components/invesment/Agreement";
import PersonalDetails from "../../components/invesment/PersonDetails";
import Payment from "../../components/invesment/Payment";
import Slots from "../../components/invesment/Slots";
import Dashboard from "../../components/invesment/Dashboard";
import { useAuthContext } from "../../context/AuthContext";
import FadeIn from "react-fade-in";
import { PreLoader } from "../../libs/common";

const form = () => {
  const { isConsented, stepOne, stepFour, stepFive, investmentLoading } =
    useAuthContext();

  return (
    <Layout title="Investment Form | D-Raffles">
      {investmentLoading ? (
        <PreLoader />
      ) : (
        <FadeIn>
          {}
          {isConsented ? (
            stepOne ? (
              stepFour ? (
                stepFive ? (
                  <Dashboard />
                ) : (
                  <Payment />
                )
              ) : (
                <Slots />
              )
            ) : (
              <PersonalDetails />
            )
          ) : (
            <Agreement />
          )}
        </FadeIn>
      )}
    </Layout>
  );
};

export default WithAuth(form);
