"use client";

import Image from "next/image";
import { Input } from "@/components/ui/Input";
import searchIcon from "@/assets/collection/search.png";

interface BrowseMarketplaceProps {
  search: string;
  setSearch: (search: string) => void;
}

export default function BrowseMarketplace({ search, setSearch }: BrowseMarketplaceProps) {
  return (
    <section className="w-full bg-[#2B2B2B] text-white px-6 md:px-12 lg:px-20 py-12">
      <div className="max-w-5xl mx-auto text-center md:text-left mb-8">
        <h1 className="text-h4 md:text-h3 lg:text-h2 font-bold mb-2">
          Browse Marketplace
        </h1>
        <p className="text-[#CCC]">
          Browse through more than 50k NFTs on the NFT Marketplace.
        </p>
      </div>

      <div className="max-w-3xl mx-auto mb-10 flex items-center gap-2 bg-[#3B3B3B] rounded-2xl p-3">
        <Image src={searchIcon} alt="Search" width={20} height={20} />
        <Input
          placeholder="Search your favourite NFTs"
          variant="dark"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded-2xl py-3 bg-transparent text-white border-none focus:outline-none"
        />
      </div>
    </section>
  );
}