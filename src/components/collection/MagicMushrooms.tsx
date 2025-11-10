"use client";

import Image from "next/image";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { fetchFeaturedNFT } from "@/lib/fetchers";
import { AuctionTimer } from "@/components/ui/Timer";

export const MagicMushrooms = () => {
  const { data: nft, isLoading, isError } = useQuery({
    queryKey: ["featuredNFT"],
    queryFn: fetchFeaturedNFT,
  });

  const auctionEndTime =
    new Date().getTime() + 3 * 60 * 60 * 1000 + 42 * 60 * 1000 + 15 * 1000;

  if (isLoading)
    return (
      <section className="py-16 px-6 text-center text-[#CCC]">
        Loading featured NFT...
      </section>
    );

  if (isError || !nft)
    return (
      <section className="py-16 px-6 text-center text-red-400">
        Failed to load featured NFT 😢
      </section>
    );

  return (
    <section className="relative w-full bg-[#3B3B3B] rounded-[20px] overflow-hidden mt-20">
      {/* Background Image */}
      <div className="relative w-full h-[480px] md:h-[520px] lg:h-[600px]">
        <Image
          src={nft.image}
          alt={nft.title}
          fill
          priority
          className="object-cover"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#A259FF]/90 via-[#A259FF]/40 to-transparent" />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 flex flex-col md:flex-row md:items-end md:justify-between">
          {/* Left side — Info */}
          <div>
            <div className="flex items-center mb-3">
              <Image
                src={nft.avatar}
                alt={nft.creator}
                width={40}
                height={40}
                className="rounded-full mr-3"
              />
              <span className="text-white text-sm font-medium">{nft.creator}</span>
            </div>

            <h2 className="text-white text-3xl md:text-5xl font-bold mb-6">
              {nft.title}
            </h2>

            <Link
              href={`/nft/${nft.id}`}
              className="inline-flex items-center bg-white text-black font-semibold px-6 py-3 rounded-xl hover:bg-gray-200 transition"
            >
              <span className="mr-2">👁️</span> See NFT
            </Link>
          </div>

          {/* Right side — Timer */}
          <AuctionTimer endTime={auctionEndTime} />
        </div>
      </div>
    </section>
  );
};