const EmptyList = () => {
  return (
    <div className="w-full relative rounded overflow-hidden min-h-[100px]">
      <div className="text-center w-full">
        <h3 className="text-lg lg:text-[1.5rem] font-semibold">
          Your Referral list is empty
        </h3>
        <p className="text-sm opacity-90">
          People who registered with your link or code will display here.
        </p>
      </div>
    </div>
  );
};

export default EmptyList;
