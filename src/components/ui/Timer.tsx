"use client";

import { useEffect, useState } from "react";

export const AuctionTimer = ({
                               endTime,
                             }: {
  endTime: number; // timestamp in ms
}) => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date().getTime();
      const distance = endTime - now;

      if (distance <= 0) {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((distance / (1000 * 60)) % 60);
      const seconds = Math.floor((distance / 1000) % 60);

      setTimeLeft({ hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [endTime]);

  const format = (num: number) => num.toString().padStart(2, "0");

  return (
    <div className="mt-8 md:mt-0 bg-[#3B3B3B]/70 backdrop-blur-md px-6 py-4 rounded-2xl text-white w-fit">
      <p className="text-sm text-[#CCC] mb-2">Auction ends in:</p>
      <div className="flex space-x-3">
        {[
          { value: format(timeLeft.hours), label: "Hours" },
          { value: format(timeLeft.minutes), label: "Minutes" },
          { value: format(timeLeft.seconds), label: "Seconds" },
        ].map((item, i, arr) => (
          <div key={i} className="text-center">
            <p className="text-3xl md:text-4xl font-bold leading-tight">
              <span>{item.value}</span>
              {i < arr.length - 1 && (
                <span className="font-bold"> :</span>
              )}
            </p>
            <p className="text-xs text-left">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};