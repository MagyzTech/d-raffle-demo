import { updateQuantity } from "../libs/features/ticketSlice";
import { useDispatch } from "react-redux";

const DropList = ({ setShowDrop, val }) => {
  const dispatch = useDispatch();
  const handleSelect = (val) => {
    dispatch(updateQuantity(val));
    setShowDrop(false);
  };
  return (
    <div
      onClick={(e) => handleSelect(val)}
      className="border-gray-100 hover:bg-slate-300 w-full flex items-center cursor-auto justify-center p-2 border-b "
    >
      {val}
    </div>
  );
};

export default DropList;
