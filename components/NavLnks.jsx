import Link from "next/link";
import { useRouter } from "next/router";
import { CreditCardIcon } from "@heroicons/react/solid";
import {
  CurrencyDollarIcon,
  LogoutIcon,
  TicketIcon,
  UserIcon,
} from "@heroicons/react/outline";
import { useAuthContext } from "../context/AuthContext";
import { BsPiggyBank } from "react-icons/bs";
const NavLinks = () => {
  const router = useRouter();

  const { logout, setMenu, stepOne } = useAuthContext();

  return (
    <div className="flex-col text-sm pb-7" onClick={(e) => setMenu(false)}>
      <Link
        href="/my-account"
        className={`flex text-white items-center py-3 px-4 ${
          router.pathname === "/my-account" &&
          "bg-gray-800 text-pink-500 font-semibold"
        }`}
      >
        <CreditCardIcon width="18" height="18" className="mr-2" />
        <span>My Account</span>
      </Link>
      <Link
        href="/my-tickets"
        className={`flex text-white items-center py-3 px-4 ${
          router.pathname === "/my-tickets" &&
          "bg-gray-800 text-pink-500 font-semibold"
        }`}
      >
        <TicketIcon width="18" height="18" className="mr-2" />
        <span>My Tickets</span>
      </Link>
      <Link
        href="/payouts"
        className={`flex text-white items-center py-3 px-4 ${
          router.pathname === "/payouts" &&
          "bg-gray-800 text-pink-500 font-semibold"
        }`}
      >
        <CurrencyDollarIcon width="18" height="18" className="mr-2" />
        <span>Payouts</span>
      </Link>
      <Link
        href="/profile"
        className={`flex text-white items-center py-3 px-4 ${
          router.pathname === "/profile" &&
          "bg-gray-800 text-pink-500 font-semibold"
        }${
          router.pathname === "/payout-account" &&
          "bg-gray-800 text-pink-500 font-semibold"
        }`}
      >
        <UserIcon width="18" height="18" className="mr-2" />
        <span>Profile</span>
      </Link>
      <Link
        href="/referrals"
        className={`flex text-white items-center py-3 px-4 ${
          router.pathname === "/referrals" &&
          "bg-gray-800 text-pink-500 font-semibold"
        }`}
      >
        <CurrencyDollarIcon width="18" height="18" className="mr-2" />
        <span>Invite frriends, earn money</span>
      </Link>
      {stepOne && (
        <Link
          href="/investment"
          className="flex text-white items-center py-3 px-4"
        >
          <BsPiggyBank className="mr-2 text-lg" />
          <span>Investment Portal</span>
        </Link>
      )}

      <button
        onClick={() => logout()}
        className="flex w-full text-white items-center py-3 px-4"
      >
        <LogoutIcon width="18" height="18" className="mr-2" />{" "}
        <span>Logout</span>
      </button>
    </div>
  );
};

export default NavLinks;
