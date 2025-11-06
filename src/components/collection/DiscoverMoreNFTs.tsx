"use client";

import Image from "next/image";
import Link from "next/link";
import Carousel from "react-multi-carousel";

import nft1 from "@/assets/collection/dog.png";
import nft2 from "@/assets/collection/dog.png";
import nft3 from "@/assets/collection/dog.png";
import avatar from "@/assets/hero/avatar.png";
import {NftCard} from "@/components/collection/NFTCard";

const nfts = [
  {
    title: "Distant Galaxy",
    creator: "MoonDancer",
    price: "1.63 ETH",
    highestBid: "0.33 wETH",
    image: nft1,
    avatar: avatar,
  },
  {
    title: "Life On Edena",
    creator: "NebulaKid",
    price: "1.48 ETH",
    highestBid: "0.28 wETH",
    image: nft2,
    avatar: avatar,
  },
  {
    title: "Astrofiction",
    creator: "SpaceOne",
    price: "1.85 ETH",
    highestBid: "0.40 wETH",
    image: nft3,
    avatar: avatar,
  },
  {
    title: "Ocean Eyes",
    creator: "DeepBlue",
    price: "2.10 ETH",
    highestBid: "0.45 wETH",
    image: nft1,
    avatar: avatar,
  },
];

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1280 },
    items: 3,
    partialVisibilityGutter: 20,
  },
  tablet: {
    breakpoint: { max: 1280, min: 834 },
    items: 2,
    partialVisibilityGutter: 10,
  },
  mobile: {
    breakpoint: { max: 834, min: 0 },
    items: 1,
  },
};

export const DiscoverMoreNFTs = () => {
  return (
    <section className="py-16 px-6 md:px-12 lg:px-[115px] max-w-[1280px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <div className="text-left">
          <h2 className="text-h4 md:text-h3 lg:text-h2 font-bold">Discover More NFTs</h2>
          <p className="text-body mt-2 text-[#CCC]">Explore new trending NFTs</p>
        </div>
        <Link
          href="/marketplace-desktop"
          className="hidden md:inline-flex border border-[#A259FF] text-[#FFF] hover:bg-[#A259FF]/20 px-6 py-2 rounded-xl font-semibold text-sm transition"
        >
          👁️ See All
        </Link>
      </div>

      {/* Large & Medium Screens — Carousel */}
      <div className="hidden md:block">
        <Carousel
          ssr
          responsive={responsive}
          infinite={false}
          arrows
          showDots={false}
          draggable
          keyBoardControl
          containerClass="flex gap-6"
          itemClass="!flex-shrink-0"
        >
          {nfts.map((nft, i) => (
            <NftCard key={i} nft={nft} size="sm" />
          ))}
        </Carousel>
      </div>

      {/* Small Screens — Vertical Scroll */}
      <div className="block md:hidden max-h-[580px] overflow-y-auto space-y-6 no-scrollbar">
        {nfts.map((nft, i) => (
          <NftCard key={i} nft={nft} size="sm" />
        ))}
      </div>

      {/* Mobile “See All” Button */}
      <div className="mt-8 flex justify-center md:hidden">
        <Link
          href="/marketplace"
          className="border border-[#A259FF] text-[#FFF] hover:bg-[#A259FF]/20 px-6 py-2 rounded-xl font-semibold text-sm transition"
        >
          👁️ See All
        </Link>
      </div>
    </section>
  );
};