import { useEffect, useState } from "react";
import { NftCard } from "@/components/collection/NFTCard";
import { Button } from "@/components/ui/Button";
import {fetchMoreNfts} from "@/lib/fetchers";
import {useQuery} from "@tanstack/react-query";

export default function ArtistMoreCards() {
  const { data: nfts = [], isLoading, isError } = useQuery({
    queryKey: ["more-nfts"],
    queryFn: fetchMoreNfts,
  });

  return (
    <section className="bg-[#2B2B2B] text-white min-h-screen pb-16">
      <div className="flex justify-between gap-6 border-b border-[#3B3B3B] py-4 text-[#858584] text-lg">
        <h2 className="text-h5 md:text-h3 font-bold">More from this artist</h2>
        <Button
          variant="secondary"
          filled={false}
          text="Go To Artist Page"
          className="w-full md:w-auto"
        />
      </div>

      <div
        className="
          max-w-[1280px] mx-auto px-6 md:px-12 lg:px-24
          grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3
          overflow-y-scroll
          h-[1500px]
          no-scrollbar
        "
      >
        {nfts.map((nft, index) => (
          <NftCard key={index} nft={nft} size="sm" />
        ))}
      </div>
    </section>
  );
}