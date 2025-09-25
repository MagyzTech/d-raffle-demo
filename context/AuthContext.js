import { useState, useEffect, createContext } from "react";
import { useRouter } from "next/router";
import Axios from "axios";
import { useDispatch } from "react-redux";
import {
  changeNotificationType,
  toggleSignUp,
  togglePopup,
  updateNotificationMessage,
  toggleDeposite,
  toggleBuyTicket,
  toggleFund,
  toggleAuth,
} from "../libs/features/domSlice";
import { getAdmin } from "../libs/common";
import { useContext } from "react";
import { sum } from "../libs/common";
import { createAvatar } from "@dicebear/avatars";
import * as style from "@dicebear/adventurer-neutral";
import googleOneTap from "google-one-tap";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [wallet, setWallet] = useState(null);
  const [bank, setBank] = useState(null);
  const [tickets, setTickets] = useState(null);
  const [error, setError] = useState(null);
  const [payouts, setPayouts] = useState(null);
  const [activities, setActivities] = useState(null);
  const [wonTickets, setWonTickets] = useState(null);

  const [menu, setMenu] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [facebookLoading, setFacebookLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [delayInfo, setDelayInfo] = useState(false);
  const [admin, setAdmin] = useState(null);
  const [isVerified, setIsVerified] = useState(false);
  const [latestWinner, setLatestWinner] = useState(null);
  const [referrals, setReferrals] = useState(null);
  const [showCountDown, setShowCountDown] = useState(false);

  const [balance, setBalance] = useState(0);
  const [witthdraw, setWitthdraw] = useState(0);
  const [bonus, setBonus] = useState(0);
  const [consent, setConsent] = useState(false);
  const [isConsented, setIsConsented] = useState(false);
  const [stepOne, setStepOne] = useState(false);
  const [stepTwo, setStepTwo] = useState(false);
  const [stepThree, setStepThree] = useState(false);
  const [stepFour, setStepFour] = useState(false);
  const [stepFive, setStepFive] = useState(false);
  const [investmentLoading, setInvestmentLoading] = useState(false);
  const [investment, setInvestment] = useState(null);
  const [topUp, setTopUp] = useState(false);
  const [seletedWallet, setSelectedWallet] = useState({});
  const [token, setToken] = useState(null);

  useEffect(() => {
    const isConsent = sessionStorage.getItem("invst_consent");
    setConsent(isConsent || false);
  }, []);

  useEffect(() => {
    setStepOne(investment?.full_name ? true : false);
    setStepTwo(investment?.next_of_kin?.name ? true : false);
    setStepThree(investment?.payment_account?.name ? true : false);
    setStepFour(
      investment?.status === "Waiting" ||
        investment?.status === "Verifying" ||
        investment?.status === "Verified"
        ? true
        : false
    );
    setStepFive(investment?.hasPaid ? true : false);
    setIsConsented(consent || investment?.consent);
  }, [investment, consent]);

  //*=========================================================*//
  const [method, setMethod] = useState("dva");
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [dva, setDva] = useState(null);
  const [amount, setAmount] = useState(1000);
  const [dvaLoading, setDvaLoading] = useState(false);
  const [refreshLoading, setRefreshLoading] = useState(false);
  const [avatar, setAvatar] = useState("");

  useEffect(() => {
    let svg = createAvatar(style, {
      seed: user?.username || "smile",
      dataUri: true,
      radius: 10,
      // ... and other options
    });
    setAvatar(svg);
  }, [user]);

  //*===================== DEPOSIT =====================*//

  useEffect(() => {
    if (wallet) {
      setBalance(wallet?.Main_wallet);
      setWitthdraw(wallet?.Cash_wallet);
      setBonus(wallet?.Bonus_wallet);
    }
  }, [wallet]);

  const sumBalance = sum([balance, witthdraw, bonus]);

  const router = useRouter();
  const dispatch = useDispatch();

  useEffect(() => {
    const cookies = document.cookie;
    const notify = cookies.includes("notify");
    if (notify) return setDelayInfo(false);
    else return setDelayInfo(true);
  }, []);

  useEffect(() => {
    check_user_is_logged_in();
    return;
  }, []);

  const doGet = async () => {
    const adminData = await getAdmin();
    setAdmin(adminData);
  };

  useEffect(() => {
    doGet();
  }, []);

  // google one tap signin options
  const googleOneTapSigninOption = {
    client_id: process.env.googleClintID,
    auto_select: false, //optional
    cancel_on_tap_outside: false, //optional
    context: "signin", //optional
  };

  const loginAction = (data) => {
    const investmentRoute = sessionStorage.getItem("_rdrct");
    if (investmentRoute) {
      router.replace(`"${investmentRoute}"`);
      sessionStorage.removeItem("_rdrct");
    } else {
      router.replace("/");
    }
    sessionStorage.setItem("user", JSON.stringify(data.UserData));
    setUser(data.UserData);

    // dispatch(toggleAuth(false));
    setIsLoading(false);
    setError(null);
  };

  const handle_login_with_google = async () => {
    googleOneTap(googleOneTapSigninOption, async (response) => {
      const googleLoginResponse = await fetch(
        `${process.env.NEXT_URL}/loginWithGoogle`,
        {
          method: "POST",
          body: JSON.stringify({
            client_id: response.client_id,
            token: response.credential,
          }),
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await googleLoginResponse.json();
      loginAction(data);
    });
  };

  let TheRoute = router?.route;

  useEffect(() => {
    if (user) {
      if (!user?.isVerified && !bank) {
        router.replace("/?v=update");
      } else {
        const investmentRoute = sessionStorage.getItem("_rdrct");
        if (investmentRoute) {
          router.replace(investmentRoute);
          sessionStorage.removeItem("_rdrct");
        } else {
          router.replace(router.route);
        }
      }
    } else if (!user && router.query.v === "update") {
      router.replace("/");
    }
  }, [user, TheRoute, bank]);

  useEffect(() => {
    if (admin) setUser(admin);
  }, [admin]);

  const fetchData = async () => {
    if (user) {
      const getWallet = get_user_wallet();
      const getWinners = get_latest_winner();
      const getInvestment = _get_investment();

      await Promise.all([getWallet, getWinners, getInvestment]);
    }
  };

  // google oneTap login
  useEffect(() => {
    const data = sessionStorage.getItem("user");
    if (data) setToken(data);
    else handle_login_with_google();
  }, [token]);

  useEffect(() => {
    fetchData();
  }, [user]);

  useEffect(() => {
    if (user?.isVerified) setIsVerified(true);
  }, [user]);

  function handleWhenSuccess(message) {
    dispatch(updateNotificationMessage(message));
    dispatch(changeNotificationType("success"));
    dispatch(togglePopup(true));
  }

  function handleError(message) {
    dispatch(updateNotificationMessage(message));
    dispatch(changeNotificationType("error"));
    dispatch(togglePopup(true));
  }

  // handleArchive
  const handle_archive = async () => {
    setLatestWinner(null);
    await archive_winner();
  };

  // Register user
  const register = async (props) => {
    setIsLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_URL}/register`, {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify({
          ...props,
        }),
      });
      const data = await res.json();
      if (!data.success) {
        setUser(null);
        setError(data.message);
        handleError(data.message);
        setIsLoading(false);
        sessionStorage.removeItem("user");
      } else {
        sessionStorage.setItem("user", JSON.stringify(data.UserData));
        setUser(data.UserData);
        setIsLoading(false);
        setError(null);
        handleWhenSuccess(data.message);
        setMenu(false);
        dispatch(toggleSignUp(false));
        router.replace("/");
      }
    } catch (error) {
      setError(error.message);
      setError(null);
      setIsLoading(false);
    }
  };

  // Login user
  const login = async ({ email, password }) => {
    setIsLoading(true);

    try {
      const res = await fetch(`${process.env.NEXT_URL}/login`, {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });
      const data = await res.json();
      if (!data.success) {
        sessionStorage.removeItem("user");
        setError(data.message);
        setIsLoading(false);
        handleError(data.message);
      } else {
        loginAction(data);
        return;
      }
    } catch (error) {
      setError(error.message);
      setError(null);
      setIsLoading(false);
    }
  };

  // Login user
  const observe = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_URL}/observer`, {
        method: "POST",
      });
    } catch (error) {
      console.log(error);
    }
  };

  // Login user
  const login_with_facebook = async ({ email }) => {
    setFacebookLoading(true);

    try {
      const res = await fetch(`${process.env.NEXT_URL}/loginFacebook`, {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify({
          email,
        }),
      });
      const data = await res.json();
      if (!data.success) {
        sessionStorage.removeItem("user");
        setError(data.message);
        setFacebookLoading(false);
        handleError(data.message);
      } else {
        sessionStorage.setItem("user", JSON.stringify(data.UserData));
        setUser(data.UserData);
        router.push("/");
        setFacebookLoading(false);
        setError(null);
        dispatch(toggleAuth(false));
        return;
      }
    } catch (error) {
      setError(error.message);
      setError(null);
      setFacebookLoading(false);
    }
  };

  // logout user
  const logout = async () => {
    const res = await fetch(`${process.env.NEXT_URL}/logout`, {
      method: "POST",
    });
    if (res.ok) {
      sessionStorage.removeItem("user");
      setUser(null);
      setWallet(null);
      setPayouts(null);
      setBank(null);
      setTickets(null);
      setActivities(null);
      setMenu(false);
      setReferrals(false);
      setIsVerified(false);
      setDva(null);
      setBalance(0);
      router.push("/");
    }
  };

  // fund wallet
  const fund_wallet = async ({ reference, amount, chanel, promoCode }) => {
    setIsLoading(true);
    try {
      const res = await Axios.post(`${process.env.NEXT_URL}/fund`, {
        reference,
        chanel,
        amount,
        promoCode,
      });

      if (res.data.success === true) {
        await get_user_wallet();
        setIsLoading(false);
        handleWhenSuccess(res.data.message);
        dispatch(toggleDeposite(false));
      } else {
        handleError(res.data.message);
        setIsLoading(false);
      }
    } catch (error) {
      handleError(error.message);
      setIsLoading(false);
    }
  };

  // fund me
  const fund_me = async (props) => {
    try {
      const res = await Axios.post(`${process.env.NEXT_URL}/fundMe`, {
        ...props,
      });

      if (res.data.success === true) {
        await get_user_wallet();
        handleWhenSuccess(res.data.message);
        dispatch(toggleFund(false));
      } else {
        handleError(res.data.message);
      }
    } catch (error) {
      console.log(error.message);
      setIsLoading(false);
    }
  };

  // check if user is logged in
  const check_user_is_logged_in = async () => {
    try {
      if (user) {
        const res = await fetch(`${process.env.NEXT_URL}/user`);
        const data = await res.json();
        if (data.success) {
          sessionStorage.setItem("user", JSON.stringify(data.data));
          await doGet();
        } else {
          sessionStorage.removeItem("user");
          return;
        }
      }
      return;
    } catch (error) {
      console.log(error.message);
    }
    return;
  };

  // update account profile
  const update_profile = async (props) => {
    try {
      const res = await Axios.patch(`${process.env.NEXT_URL}/profile`, {
        ...props,
      });
      if (res?.data?.success) {
        await check_user_is_logged_in();
        handleWhenSuccess(res?.data?.message);
        return;
      } else {
        setUser(null);
        return;
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  // // change password
  const change_password = async (props) => {
    const [values, resetForm] = props;
    try {
      const res = await Axios.patch(`${process.env.NEXT_URL}/changePassword`, {
        ...values,
      });
      if (res?.data?.success) {
        handleWhenSuccess(res?.data?.message);
        resetForm();
        return;
      } else {
        handleError(res?.data?.message);
        return;
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  // request payout
  const request_fund = async (props) => {
    setIsLoading(true);
    try {
      const res = await Axios.post(`${process.env.NEXT_URL}/requestFund`, {
        ...props,
      });
      handleWhenSuccess(res.data.message);
      await get_payouts();
      await get_user_wallet();
      setIsLoading(false);
    } catch (error) {
      console.log(error.message);
      setIsLoading(false);
    }
  };

  // update account profile
  const update_bank = async (props) => {
    try {
      const res = await Axios.post(`${process.env.NEXT_URL}/bank/edit`, {
        ...props,
      });
      handleWhenSuccess(res.data.message);
      await get_user_bank_details();
    } catch (error) {
      console.log(error.message);
      setIsLoading(false);
    }
  };

  // buy ticket
  const buy_ticket = async (props) => {
    setIsLoading(true);
    try {
      const res = await Axios.post(`${process.env.NEXT_URL}/ticket/buy`, {
        ...props,
        user: user._id,
      });

      const { data } = res;
      const { success, data: newTickets, message, wallet } = data;
      if (success) {
        if (tickets !== null) {
          setTickets([...newTickets, ...tickets]);
        } else {
          setTickets(newTickets);
        }
        setWallet(wallet);
        setIsLoading(false);
        handleWhenSuccess(message);
        // dispatch(toggleBuyTicket(false));
        return;
      }
      handleError(message);
      setIsLoading(false);
      return;
    } catch (error) {
      console.log(error.message);
      setIsLoading(false);
    }
  };

  // get user wallet info
  const get_user_wallet = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_URL}/wallet`);
      const data = await res.json();

      if (data.success) {
        setWallet(data.data);
      } else {
        setWallet(null);
      }
    } catch (error) {
      setError(error.message);
    }
  };

  // get user bank info
  const get_user_bank_details = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_URL}/bank/get`);
      const data = await res.json();

      if (data.success) {
        setBank(data?.data);
      } else {
        setBank(null);
      }
    } catch (error) {
      setError(error.message);
    }
  };

  // get user bank info
  const get_activities = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_URL}/activities`);
      const data = await res.json();

      if (data.success) {
        setActivities(data?.data);
        setIsLoading(false);
      } else {
        setActivities(null);
        setIsLoading(false);
      }
    } catch (error) {
      setError(error.message);
      setIsLoading(false);
    }
  };

  // get user tickets
  const get_tickets = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_URL}/ticket/get`);
      const data = await res.json();

      if (data.success) {
        setTickets(data?.data);
        setIsLoading(false);
      } else {
        setTickets(null);
        setIsLoading(false);
      }
    } catch (error) {
      setError(error.message);
      setIsLoading(false);
    }
  };

  // gtet winning tickets _getWinner
  const _getWinner = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_URL}/ticket/winners`);
      const data = await res.json();
      setWonTickets(data?.data);
      setIsLoading(false);
    } catch (error) {
      setError(error.message);
      setIsLoading(false);
    }
  };

  // get user payouts
  const get_payouts = async () => {
    setIsLoading(true);
    try {
      const url = `${process.env.NEXT_URL}/payouts`;
      const res = await fetch(url);

      const data = await res.json();
      const success = await data.success;
      if (success) {
        setPayouts(data?.data);
        setIsLoading(false);
      } else {
        setPayouts(null);
        setIsLoading(false);
      }
      setIsLoading(false);
    } catch (error) {
      setError(error.message);
      setIsLoading(false);
    }
  };

  // get user wallet info
  const get_receiver_wallet = async (hash) => {
    try {
      const res = await fetch(`${process.env.NEXT_URL}/hash/${hash}`);
      const data = await res.json();
      return data;
    } catch (error) {
      setError(error.message);
    }
  };

  // get ticket with limit
  const get_ticket_with_limit = async (props) => {
    setIsLoading(true);
    try {
      const res = await Axios.get(`${process.env.NEXT_URL}/ticket/getLimit`, {
        ...props,
      });
      const data = await res.json();

      if (data.success) {
        setTickets(data?.data);
        setIsLoading(false);
      } else {
        setTickets(null);
        setIsLoading(false);
      }
    } catch (error) {
      setError(error.message);
      setIsLoading(false);
    }
  };

  // get user password on request
  const get_password = async ({ password }) => {
    try {
      const res = await Axios.post(`${process.env.NEXT_URL}/password`, {
        password,
      });

      return res?.data;
    } catch (error) {
      handleError("Incorrect Password");
    }
  };

  // contact support
  const send_support = async (props) => {
    setIsLoading(true);
    try {
      const res = await Axios.post(`${process.env.NEXT_URL}/support`, {
        ...props,
      });
      setIsLoading(false);
      return res?.data;
    } catch (error) {
      handleError("somthing went wrong");
      setIsLoading(false);
    }
  };

  // verify account
  const verify_account = async (props) => {
    setIsLoading(true);
    try {
      const res = await Axios.patch(`${process.env.NEXT_URL}/verify`, {
        ...props,
      });
      setIsLoading(false);
      setTimeout(async () => {
        await check_user_is_logged_in();
      }, 5000);
      return res?.data;
    } catch (error) {
      console.log(error.message);
      setIsLoading(false);
    }
  };

  // RESET PASWORD
  const forgot_password = async (props) => {
    setIsLoading(true);
    try {
      const res = await Axios.post(`${process.env.NEXT_URL}/forgetPassword`, {
        ...props,
      });
      setIsLoading(false);
      return res?.data;
    } catch (error) {
      handleError("somthing went wrong");
      setIsLoading(false);
    }
  };

  // GET ALL WINNERS
  const getWinners = async () => {
    setIsLoading(true);
    try {
      const res = await Axios.get(`${process.env.NEXT_URL}/winners`);
      setIsLoading(false);
      return res?.data;
    } catch (error) {
      console.log(error.message);
      setIsLoading(false);
    }
  };

  // GET LATEST WINNER
  const get_latest_winner = async () => {
    setIsLoading(true);
    try {
      const res = await Axios.get(`${process.env.NEXT_URL}/latest-winner`);
      setIsLoading(false);
      setLatestWinner(res?.data?.data);
      return;
    } catch (error) {
      console.log(error.message);
      setIsLoading(false);
    }
  };

  // ARCHIEVE WINNER
  const archive_winner = async () => {
    try {
      await Axios.patch(`${process.env.NEXT_URL}/archive-winner`);
      setLatestWinner(null);
      return;
    } catch (error) {
      console.log(error.message);
    }
  };

  // GET REFERRALS
  const get_referrals = async () => {
    setIsLoading(true);
    try {
      const res = await Axios.get(`${process.env.NEXT_URL}/referrals`);
      setIsLoading(false);
      setReferrals(res?.data?.data);
      return;
    } catch (error) {
      console.log(error.message);
      setIsLoading(false);
    }
  };

  // WITHDRAW REFERRAL EARNINGS TO CASH WALLET
  const _withdraw_earnings = async (props) => {
    try {
      const res = await Axios.post(`${process.env.NEXT_URL}/earnings`, {
        ...props,
      });
      return res?.data;
    } catch (error) {
      return console.log(error.message);
    }
  };

  // REGISTER FOR REFERRAL

  const _register_for_referral = async () => {
    try {
      const res = await Axios.post(`${process.env.NEXT_URL}/joinReferral`, {});
      return res?.data;
    } catch (error) {
      return console.log(error.message);
    }
  };

  // VALIDATE_EMAL
  const validate_email = async (props) => {
    try {
      const res = await Axios.post(
        `${process.env.NEXT_URL}/register/check-email`,
        {
          ...props,
        }
      );
      return res?.data;
    } catch (error) {
      return console.log(error.message);
    }
  };

  // VALIDATE_PHONE
  const validate_phone = async (props) => {
    try {
      const res = await Axios.post(
        `${process.env.NEXT_URL}/register/check-phone`,
        {
          ...props,
        }
      );
      return res?.data;
    } catch (error) {
      return console.log(error.message);
    }
  };

  // VALIDATE_USERNAME
  const validate_username = async (props) => {
    try {
      const res = await Axios.post(
        `${process.env.NEXT_URL}/register/check-username`,
        {
          ...props,
        }
      );
      return res?.data;
    } catch (error) {
      return console.log(error.message);
    }
  };

  // UPDATE_PHONE
  const update_phone = async (props) => {
    try {
      const res = await Axios.patch(`${process.env.NEXT_URL}/update-phone`, {
        ...props,
      });
      return res?.data;
    } catch (error) {
      return console.log(error.message);
    }
  };

  // VALIDATE_BANK
  const validate_bank = async ({ bank, bankName }) => {
    try {
      const res = await Axios.get(
        `${process.env.NEXT_URL}/register/validate-bank?number=${bank}&code=${bankName}`
      );
      return res?.data;
    } catch (error) {
      return console.log(error.message);
    }
  };

  // get user dedicated visual Account details
  const get_user_dedicated_visual_account = async () => {
    try {
      setDvaLoading(true);
      const res = await Axios.get(
        `${process.env.NEXT_URL}/dva/get-dva-details`
      );
      setDvaLoading(false);
      return setDva(res?.data?.data);
    } catch (error) {
      console.log(error.message);
      return;
    }
  };

  // CREATE DVA
  const _create_dva = async (props) => {
    try {
      setDvaLoading(true);
      const res = await Axios.post(`${process.env.NEXT_URL}/dva/create-dva`, {
        ...props,
      });
      setDvaLoading(false);
      return res?.data;
    } catch (error) {
      return console.log(error.message);
    }
  };

  // CREATE DVA
  const _check_dva_status = async (props) => {
    try {
      setRefreshLoading(true);
      const res = await Axios.post(`${process.env.NEXT_URL}/dva/refresh`, {
        ...props,
      });
      setRefreshLoading(false);
      return res?.data;
    } catch (error) {
      return console.log(error.message);
    }
  };

  // =================================================_INVESTMENT_=================================

  // CREATE INVESTMENT
  const _create_investment = async (props) => {
    try {
      const res = await Axios.post(
        `${process.env.NEXT_URL}/investment/create`,
        {
          ...props,
        }
      );
      return setInvestment(res?.data?.data);
    } catch (error) {
      return console.log(error.message);
    }
  };

  // GET INVESTMENT
  const _get_investment = async () => {
    setInvestmentLoading(true);
    try {
      const res = await Axios.get(`${process.env.NEXT_URL}/investment/get`);
      setInvestmentLoading(false);
      return setInvestment(res?.data?.data);
    } catch (error) {
      setInvestmentLoading(false);
      return console.log(error.message);
    }
  };

  // UPDTE INVESTMENT
  const _update_investment_slots = async (props) => {
    try {
      const res = await Axios.patch(
        `${process.env.NEXT_URL}/investment/slots`,
        {
          ...props,
        }
      );
      return setInvestment(res?.data?.data);
    } catch (error) {
      return console.log(error.message);
    }
  };

  // MAKE INVESTMENT PAYMENT
  const _pay_investment = async (props) => {
    try {
      const res = await Axios.patch(`${process.env.NEXT_URL}/investment/pay`, {
        ...props,
      });
      return setInvestment(res?.data?.data);
    } catch (error) {
      return console.log(error.message);
    }
  };

  // update account profile
  const enroll = async (props) => {
    try {
      const res = await Axios.post(`${process.env.NEXT_URL}/invest`, {
        ...props,
      });
      if(res?.data?.success){
        handleWhenSuccess(res.data.message);
        return res.data;
      }else{
        handleError(res.data.message ? res.data.message : "Somthing went wrong")
        return
      }
      
    } catch (error) {
       handleError(error.message)
    }
  };

  return (
    <AuthContext.Provider
      value={{
        register,
        login,
        logout,
        get_user_wallet,
        check_user_is_logged_in,
        setMenu,
        get_payouts,
        handleWhenSuccess,
        handleError,
        get_receiver_wallet,
        get_user_bank_details,
        get_tickets,
        change_password,
        get_activities,
        fund_wallet,
        buy_ticket,
        get_password,
        fund_me,
        update_profile,
        update_bank,
        setIsLoading,
        request_fund,
        login_with_facebook,
        observe,
        setDelayInfo,
        get_ticket_with_limit,
        _getWinner,
        send_support,
        verify_account,
        forgot_password,
        getWinners,
        handle_archive,
        setUser,
        get_referrals,
        _withdraw_earnings,
        _register_for_referral,
        update_phone,
        setReferrals,
        validate_email,
        validate_phone,
        validate_username,
        validate_bank,
        setShowCountDown,
        get_user_dedicated_visual_account,
        _create_dva,
        _check_dva_status,
        enroll,
        dvaLoading,
        showCountDown,
        latestWinner,
        wonTickets,
        sumBalance,
        isLoading,
        user,
        payouts,
        wallet,
        bank,
        tickets,
        activities,
        error,
        menu,
        facebookLoading,
        googleLoading,
        delayInfo,
        isVerified,
        referrals,
        avatar,
        isConsented,
        investment,
        investmentLoading,
        topUp,
        setSelectedWallet,
        seletedWallet,

        // ---/
        method,
        selectedMethod,
        refreshLoading,
        dva,
        amount,
        stepOne,
        stepTwo,
        stepThree,
        stepFour,
        stepFive,
        setTopUp,
        setMethod,
        setSelectedMethod,
        setAmount,
        setIsConsented,
        setStepFour,
        setStepFive,
        _get_investment,
        _create_investment,
        _update_investment_slots,
        _pay_investment,
        // ---/
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// useAuthContext
export const useAuthContext = () => useContext(AuthContext);

export default AuthContext;
