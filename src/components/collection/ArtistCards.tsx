"use client";
import { useState } from "react";
import { NftCard } from "@/components/collection/NFTCard";
import { useArtistNftsQuery } from "@/hooks/useArtistNftsQuery";

export default function ArtistNftsPage({ artistName = "Animakid" }) {
  const [tab, setTab] = useState("created");
  const { data: nfts = [], isLoading } = useArtistNftsQuery(artistName, tab);

  const tabs = [
    { label: "Created", key: "created" },
    { label: "Owned", key: "owned" },
    { label: "Collection", key: "collection" },
  ];

  return (
    <section className="bg-[#2B2B2B] text-white min-h-screen pb-16">
      {/* Tabs */}
      <div className="flex justify-center gap-6 border-b border-[#3B3B3B] py-4 text-[#858584] text-lg">
        {tabs.map(({ label, key }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`pb-2 transition cursor-pointer ${
              tab === key ? "text-white border-b-2 border-[#A259FF]" : "hover:text-white"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* NFT Grid */}
      <div
        className="
          max-w-[1280px] mx-auto px-6 md:px-12 lg:px-24
          grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3
          overflow-y-scroll h-[1500px] no-scrollbar
        "
      >
        {isLoading ? (
          <p className="text-center col-span-3 mt-10 text-[#AAA]">Loading NFTs...</p>
        ) : nfts.length === 0 ? (
          <p className="text-center col-span-3 mt-10 text-[#AAA]">No NFTs found.</p>
        ) : (
          nfts.map((nft, index) => <NftCard key={index} nft={nft} size="sm" />)
        )}
      </div>
    </section>
  );
}