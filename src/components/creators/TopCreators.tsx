"use client";

import Image from "next/image";
import Link from "next/link";
import Carousel from "react-multi-carousel";

import avatar1 from "@/assets/hero/avatar.png";

// Example creators (replace with real data)
const creators = Array.from({ length: 30 }).map((_, i) => ({
  name: `Creator ${i + 1}`,
  sales: `${(Math.random() * 50).toFixed(2)} ETH`,
  avatar: avatar1,
}));

const CreatorCard = ({
                       item,
                       index,
                     }: {
  item: (typeof creators)[0];
  index: number;
}) => (
  <Link
    href="/artist-page-desktop"
    className="bg-[#3B3B3B] rounded-2xl shadow-md relative
      flex md:flex-row flex-row lg:flex-col
      items-center lg:items-center justify-start lg:justify-center
      text-left lg:text-center
      lg:w-[240px] lg:h-[240px] lg:p-6
      md:w-[330px] md:h-[100px] md:p-4
      w-full h-auto p-4
      transition-all duration-300"
  >
    {/* Index number */}
    <span className="absolute top-3 left-3 bg-[#2B2B2B] text-white w-6 h-6 flex items-center justify-center text-sm rounded-full">
      {index + 1}
    </span>

    {/* Image */}
    <Image
      src={item.avatar}
      alt={item.name}
      width={120}
      height={120}
      className="
        rounded-full
        lg:w-[120px] lg:h-[120px]
        md:w-[60px] md:h-[60px]
        w-[60px] h-[60px]
        lg:mb-4 lg:mr-0 md:mr-4 mr-4
      "
    />

    {/* Info */}
    <div className="flex flex-col items-start lg:items-center">
      <h3 className="text-h6 font-semibold">{item.name}</h3>
      <p className="text-body text-[#CCC]">
        Total Sales:{" "}
        <span className="text-white font-semibold">{item.sales}</span>
      </p>
    </div>
  </Link>
);

export const TopCreators = () => {
  return (
    <section className="py-16 px-6 md:px-12 lg:px-[115px] max-w-[1280px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <div className="text-left">
          <h2 className="text-h4 md:text-h3 lg:text-h2 font-bold">Top Creators</h2>
          <p className="text-body mt-2">
            Checkout Top Rated Creators On The NFT Marketplace
          </p>
        </div>
        <Link
          href="/rankings-desktop"
          className="hidden md:inline-flex border border-[#A259FF] text-[#FFF] hover:bg-[#A259FF]/20 px-6 py-2 rounded-xl font-semibold text-sm transition"
        >
          🏆 View Rankings
        </Link>
      </div>

      {/* Large screens — 3 visible rows, height 775px */}
      <div className="hidden lg:block overflow-y-scroll no-scrollbar max-h-[775px]">
        <div className="grid grid-cols-4 gap-6">
          {creators.map((item, i) => (
            <CreatorCard key={i} item={item} index={i} />
          ))}
        </div>
      </div>

      {/* Medium screens — 3 visible rows, height 360px */}
      <div className="hidden md:block lg:hidden overflow-y-scroll no-scrollbar max-h-[360px]">
        <div className="grid grid-cols-2 gap-6">
          {creators.map((item, i) => (
            <CreatorCard key={i} item={item} index={i} />
          ))}
        </div>
      </div>

      {/* Small screens — 5 visible elements, height 580px */}
      <div className="block md:hidden overflow-y-scroll no-scrollbar max-h-[580px] space-y-4">
        {creators.map((item, i) => (
          <CreatorCard key={i} item={item} index={i} />
        ))}
      </div>

      {/* Mobile "View Rankings" button */}
      <div className="mt-8 flex justify-center md:hidden">
        <Link
          href="/rankings"
          className="border border-[#A259FF] text-[#FFF] hover:bg-[#A259FF]/20 px-6 py-2 rounded-xl font-semibold text-sm transition"
        >
          🏆 View Rankings
        </Link>
      </div>
    </section>
  );
};