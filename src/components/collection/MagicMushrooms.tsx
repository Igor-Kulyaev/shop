"use client";

import Image from "next/image";
import Link from "next/link";
import magicMushroom from "@/assets/collection/mushroom1.png";
import avatar from "@/assets/hero/avatar.png";
import {useEffect, useState} from "react";

export const MagicMushrooms = () => {
  const auctionEndTime = new Date().getTime() + 3 * 60 * 60 * 1000 + 42 * 60 * 1000 + 15 * 1000;

  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date().getTime();
      const distance = auctionEndTime - now;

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
  }, [auctionEndTime]);

  const format = (num: number) => num.toString().padStart(2, "0");
  return (
    <section className="relative w-full bg-[#3B3B3B] rounded-[20px] overflow-hidden mt-20">
      {/* Background Image */}
      <div className="relative w-full h-[480px] md:h-[520px] lg:h-[600px]">
        <Image
          src={magicMushroom}
          alt="Magic Mushrooms"
          fill
          priority
          className="object-cover"
        />

        {/* Gradient Overlay (purple → transparent) */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#A259FF]/90 via-[#A259FF]/40 to-transparent" />

        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 flex flex-col md:flex-row md:items-end md:justify-between">
          {/* Left side — Info */}
          <div>
            <div className="flex items-center mb-3">
              <Image
                src={avatar}
                alt="Shroomie"
                width={40}
                height={40}
                className="rounded-full mr-3"
              />
              <span className="text-white text-sm font-medium">Shroomie</span>
            </div>

            <h2 className="text-white text-3xl md:text-5xl font-bold mb-6">
              Magic Mushrooms
            </h2>

            <Link
              href="/nft-page-desktop"
              className="inline-flex items-center bg-white text-black font-semibold px-6 py-3 rounded-xl hover:bg-gray-200 transition"
            >
              <span className="mr-2">👁️</span> See NFT
            </Link>
          </div>

          {/* Right side — Timer */}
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
        </div>
      </div>
    </section>
  );
};