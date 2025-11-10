"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { AuctionTimer } from "@/components/ui/Timer";
import ArtistMoreCards from "@/components/collection/ArtistMoreCards";

export default function NftPage() {
  const { id } = useParams();

  // React Query: fetch NFT details
  const { data: nft, isLoading, isError } = useQuery({
    queryKey: ["nft", id],
    queryFn: async () => {
      const res = await fetch(`http://localhost:3100/api/nft/1`);
      if (!res.ok) throw new Error("Failed to fetch NFT");
      return res.json();
    },
  });

  const auctionEndTime = new Date().getTime() + 3 * 60 * 60 * 1000 + 42 * 60 * 1000 + 15 * 1000;

  if (isLoading)
    return <div className="text-center text-white mt-20">Loading NFT...</div>;
  if (isError)
    return <div className="text-center text-red-500 mt-20">Failed to load NFT</div>;

  return (
    <main className="bg-[#2B2B2B] text-white min-h-screen pb-16">
      {/* Banner */}
      <div className="relative w-full h-[350px] md:h-[400px] lg:h-[500px]">
        <Image
          src={nft.banner || "/default-banner.jpg"}
          alt={nft.title}
          fill
          className="object-cover"
        />
      </div>

      {/* Content */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-24 py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {/* Left: Description */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          <div>
            <h1 className="text-h4 md:text-h2 font-bold mb-2">{nft.title}</h1>
            <p className="text-[#858584] text-sm mb-6">
              Minted on {nft.minted || "Unknown"}
            </p>
            <div>
              <p className="uppercase text-[#858584] text-sm mb-1">Created By</p>
              <div className="flex items-center gap-2">
                <Image
                  src={nft.creatorAvatar || "/default-avatar.png"}
                  alt="Creator avatar"
                  width={32}
                  height={32}
                  className="rounded-full"
                />
                <span className="font-semibold text-white">
                  {nft.creator || "Unknown"}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="uppercase text-[#858584] text-sm mb-2">Description</h3>
            <p className="text-[#CCC] text-base leading-relaxed">{nft.description}</p>
          </div>

          {/* Details */}
          <div>
            <h3 className="uppercase text-[#858584] text-sm mb-3">Details</h3>
            <div className="flex flex-col gap-3 text-[#CCC]">
              <a href={nft.etherscanUrl} className="hover:text-white">
                View on Etherscan
              </a>
              <a href={nft.originalUrl} className="hover:text-white">
                View Original
              </a>
            </div>
          </div>

          {/* Tags */}
          {nft.tags?.length > 0 && (
            <div>
              <h3 className="uppercase text-[#858584] text-sm mb-3">Tags</h3>
              <div className="flex flex-wrap gap-3">
                {nft.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-[#3B3B3B] text-white py-2 px-4 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Auction timer */}
        <div className="flex flex-col justify-start items-center bg-[#3B3B3B] rounded-2xl p-6 h-fit">
          <AuctionTimer endTime={auctionEndTime} />
          <Button variant="secondary" filled text="Place Bid" className="w-full" />
        </div>
      </section>

      <ArtistMoreCards />
    </main>
  );
}