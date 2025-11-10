"use client";

import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import BrowseMarketplace from "@/components/collection/BrowseMarketplace";
import { NftCard } from "@/components/collection/NFTCard";

export default function MarketplaceDesktop() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const [tab, setTab] = useState("nfts"); // "nfts" | "collections"

  // Debounce search input (400ms)
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(handler);
  }, [search]);

  const { data = [], isLoading } = useQuery({
    queryKey: ["nfts", debouncedSearch, tab],
    queryFn: async () => {
      const res = await fetch(
        `http://localhost:3100/api/nfts?search=${encodeURIComponent(
          debouncedSearch
        )}&type=${tab}`
      );
      if (!res.ok) throw new Error("Failed to fetch NFTs");
      return res.json();
    },
  });

  return (
    <main className="bg-[#2B2B2B] text-white min-h-screen pb-16">
      <BrowseMarketplace search={search} setSearch={setSearch} />

      {/* Tabs */}
      <div className="flex justify-center gap-6 border-b border-[#3B3B3B] py-4 text-[#858584] text-lg">
        <button
          className={`pb-2 cursor-pointer ${
            tab === "nfts"
              ? "text-white border-b-2 border-[#A259FF]"
              : "hover:text-white"
          }`}
          onClick={() => setTab("nfts")}
        >
          NFTs
        </button>
        <button
          className={`pb-2 cursor-pointer ${
            tab === "collections"
              ? "text-white border-b-2 border-[#A259FF]"
              : "hover:text-white"
          }`}
          onClick={() => setTab("collections")}
        >
          Collections
        </button>
      </div>

      {/* Content */}
      <div
        className="
          max-w-[1280px] mx-auto px-6 md:px-12 lg:px-24
          grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3
          overflow-y-scroll
          h-[1500px]
          no-scrollbar
        "
      >
        {isLoading ? (
          <p>Loading...</p>
        ) : data.length > 0 ? (
          data.map((nft, i) => <NftCard key={i} nft={nft} size="sm" />)
        ) : (
          <p className="col-span-full text-center text-gray-400">
            No {tab === "nfts" ? "NFTs" : "collections"} found
          </p>
        )}
      </div>
    </main>
  );
}