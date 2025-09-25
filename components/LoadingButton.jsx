import Image from "next/image";

const LoadingButton = ({ text, width }) => {
  return (
    <button
      disabled
      className={`btn grid place-content-center h-[40px] p-[10px] ${
        width ? "w-auto" : "w-full"
      } button_loading`}
    >
      <div className="flex items-center">
        <Image width={30} height={30} src="/images/spinner.gif" alt="Loading" />
        {text && <span className="ml-2">{text}</span>}
      </div>
    </button>
  );
};
export default LoadingButton;
