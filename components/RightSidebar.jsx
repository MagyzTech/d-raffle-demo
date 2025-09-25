import { useContext } from "react";
import AuthContext from "../context/AuthContext";
import LoginForm from "./LoginForm";
import Wallet from "./Wallet";

const RightSidebar = () => {
  const { user } = useContext(AuthContext);

  // const { data } = useSelector((state) => state.user);
  return (
    <div>
      <div classNameName="w-full rounded-lg border border-gray-700 mb-9 overflow-hidden p-5">
        {user && <Wallet />}
        {!user && <LoginForm />}
      </div>
    </div>
  );
};

export default RightSidebar;
