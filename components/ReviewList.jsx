import Link from "next/link";
import React from "react";
import ReviewItem from "./ReviewItem";

const ReviewList = () => {
  const date = new Date();
  const testimonies = [
    {
      _id: "1",
      username: "Bigsam",
      winningType: "Daily Draws and Weekly",
      dateCreated: "21 June 2022",
      text: `I have won many times on D-Raffles, 5K X 4 and 20 X 1. But my plan is the Dubai trip. I am always a lucky man so i will win it too. thank you organizers of D-Raffles`,
    },
    {
      _id: "2",
      username: "Olips",
      winningType: "Daily/Weekly Draws",
      dateCreated: "13 June 2022",
      text: `Hello my name is Philip Enaowho, I won the Sundays draws and daily draws in D-Raffles on same day, I'm so excited to have won, as a matter of fact, I was almost giving up. I'm definitely continuing because I know I will win the Dubai draws soon.`,
    },
    {
      _id: "3",
      username: "Samson",
      winningType: "Daily Draws",
      dateCreated: "05 May 2022",
      text: `I can't wait to start buying tickets. The D-Raffle is the best thing I've seen in a long time. I'm so excited to be able to purchase it soon.`,
    },
  ];
  return (
    <div className="my-7">
      {/* header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-lg text-slate-200">
          Satisfactory Testimonies
        </h3>
        <Link href="/" className="text-pink-600 text-sm">
          View All
        </Link>
      </div>
      {/* body     margin-left: 1.93878%*/}
      <div>
        <div className="flex overflow-x-auto ml-[-1.97711%;]">
          {testimonies?.map((tesimony) => {
            return (
              <ReviewItem
                key={tesimony._id}
                username={tesimony.username}
                winningType={tesimony.winningType}
                dateCreated={tesimony.dateCreated}
                text={tesimony.text}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ReviewList;
