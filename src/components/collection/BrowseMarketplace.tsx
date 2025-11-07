"use client";

import { useState } from "react";
import Image from "next/image";
import { Input } from "@/components/ui/Input";
import search from "@/assets/collection/search.png";

export default function BrowseMarketplace() {
  const [activeTab, setActiveTab] = useState<"NFTs" | "Collections">("NFTs");

  const tabs = [
    { name: "NFTs", count: 302 },
    { name: "Collections", count: 67 },
  ];

  return (
    <section className="w-full bg-[#2B2B2B] text-white px-6 md:px-12 lg:px-20 py-12">
      {/* Header */}
      <div className="max-w-5xl mx-auto text-center md:text-left mb-8">
        <h1 className="text-h4 md:text-h3 lg:text-h2 font-bold mb-2">
          Browse Marketplace
        </h1>
        <p className="text-[#CCC]">
          Browse through more than 50k NFTs on the NFT Marketplace.
        </p>
      </div>

      {/* Search Bar */}
      <div className="max-w-3xl mx-auto mb-10">
        <Input
          placeholder="Search your favourite NFTs"
          variant="dark"
          className="rounded-2xl py-4"
        />
      </div>
    </section>
  );
}