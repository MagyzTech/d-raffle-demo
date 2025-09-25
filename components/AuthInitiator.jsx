import Link from "next/link";
const AuthInitiator = () => {
  return (
    <>
      <div className="bg-slate-700  sm:w-auto sm:bg-transparent  p-2 flex justify-between text-center items-center space-x-2">
        <p className="lg:w-[150px] text-left sm:w-auto text-xs sm:text-sm">
          <span className="hidden md:block">Login to buy Ticket</span>
          <span className="md:hidden">Buy Ticket</span>
        </p>
        <div className="relative flex grow-1 items-center space-x-3 text-slate-100 text-sm">
          <Link
            href="/?page=login"
            as={`/account/login`}
            className="btn btn-md border shadow border-pink-400 btn-primary"
          >
            Log in
          </Link>
          <Link
            href="/?page=register"
            as={`/account/register`}
            className="btn btn-md border  shadow border-[#c08ff5] btn-secondary hover:bg-[#7b42ba]"
          >
            Sign up
          </Link>
        </div>
      </div>
    </>
  );
};

export default AuthInitiator;
