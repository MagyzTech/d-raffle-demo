import { useAuthContext } from "../../context/AuthContext";
import CardPayment from "./CardPayment";
import DVAPayment from "./DVAPayment";
const Options = () => {
  const { method } = useAuthContext();
   
  return (
    <>
      {/* if methos is === card show CardPayment */}
      {method === "card" && <CardPayment />}
      {/* if methos is === dva show DVAPayment */}
      {method === "dva" && <DVAPayment />}
    </>
  );
};

export default Options;
