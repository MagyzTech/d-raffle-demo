import { XIcon } from "@heroicons/react/outline";
import confetti from "canvas-confetti";
import Image from "next/image";
import { useEffect } from "react";
import { useAuthContext } from "../context/AuthContext";
import dayjs from "dayjs";
import { useMoney } from "../libs/common";

const WinnerBanner = () => {
  const { latestWinner, handle_archive } = useAuthContext();
  let end = Date.now() + 5 * 1000;

  const type = (drawType) => {
    if (drawType === "today") {
      return "Daily";
    } else if (drawType === "weekly") {
      return "Weekly";
    } else if (drawType === "dubai") {
      return "Dubai";
    }
  };

  // go Buckeyes!
  let colors = ["#bb0000", "#ffffff"];

  const runConfetti = () => {
    (function frame() {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 30,
        origin: { x: 0 },
        colors: colors,
        zIndex: 9999,
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 30,
        origin: { x: 1 },
        colors: colors,
        zIndex: 9999,
      });
      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  };

  // async function load and play audio

  useEffect(() => {
    // run confetti if window ducument is not null
    const document = window.document;
    if (document) {
      return runConfetti();
    }
    return () => {};
  }, []);

  return (
    <div className="fixed w-full h-full z-[999] inset-0 grid place-content-center">
      <div className="w-full h-full absolute inset-0 bg-black/50"></div>
      <div className="bg-[#fdd9e5] w-full mx-auto lg:w-[500px] max-w-[90%] aspect-[2/2] relative z-1 flex flex-col justify-center items-center rounded">
        <button
          type="button"
          className="absolute right-2 top-2 z-10"
          onClick={() => handle_archive()}
        >
          <XIcon width={20} height={20} color="black" />
        </button>
        <div className="relative sm:w-[200px] sm:h-[200px] w-[150px] h-[150px]">
          <Image
            src="/images/box.png"
            alt="Winner"
            sizes="(max-width: 768px) 60vw, (max-width: 1200px) 200px, 200px"
            fill
            object-fit="contain"
            className="animate-pulse"
          />
        </div>

        <div className="flex flex-col justify-center items-center p-3 pb-5">
          <h3 className="text-2xl font-bold text-center">You have won!</h3>
          <p className="flex flex-col items-center p-10 text-center">
            {" "}
            Congratulations!{" "}
            <span className="text-sm text-gray-700">
              You have won {useMoney(latestWinner?.amount)} on our{" "}
              {type(latestWinner?.drawType)}{" "}
              {latestWinner?.drawType.includes("today", "weekly") &&
                "Consolation"}{" "}
              Draws, {`(${dayjs(latestWinner?.drawDate).format("MMM D")})`} .
            </span>{" "}
          </p>
        </div>
      </div>
    </div>
  );
};

export default WinnerBanner;
