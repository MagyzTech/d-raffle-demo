import { EyeIcon, EyeOffIcon } from "@heroicons/react/outline";
const TogglePassword = (props) => {
  return (
    <div className="absolute right-2 top-8">
      <button
        type="button"
        className="w-[25px] h-[25px] flex justify-center items-center bg-gray-200 rounded-full transition-all ease-in-out text-gray-600 hover:text-gray-400"
        onClick={props.handleToggle}
      >
        {props.showPassword ? (
          <EyeOffIcon width="20" height="18" />
        ) : (
          <EyeIcon width="20" height="18" />
        )}
      </button>
    </div>
  );
};

export default TogglePassword;
