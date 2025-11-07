import Image from "next/image";
import { Button } from "@/components/ui/Button";
import bannerImg from "@/assets/collection/banner.png";
import creatorAvatar from "@/assets/hero/avatar.png";
import Link from "next/link";
import {AuctionTimer} from "@/components/ui/Timer";
import ArtistMoreCards from "@/components/collection/ArtistMoreCards";

export default function NftPage() {
  const auctionEndTime = new Date().getTime() + 3 * 60 * 60 * 1000 + 42 * 60 * 1000 + 15 * 1000; // example: +3h42m15s

  return (
    <main className="bg-[#2B2B2B] text-white min-h-screen pb-16">
      {/* Banner */}
      <div className="relative w-full h-[350px] md:h-[400px] lg:h-[500px]">
        <Image
          src={bannerImg}
          alt="NFT banner"
          fill
          priority
          className="object-cover"
        />
      </div>

      {/* Content */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-24 py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {/* Left: Description */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          <div>
            <h1 className="text-h4 md:text-h2 font-bold mb-2">
              The Orbitains
            </h1>
            <p className="text-[#858584] text-sm mb-6">
              Minted on Sep 30, 2022
            </p>
            <div>
              <p className="uppercase text-[#858584] text-sm mb-1">Created By</p>
              <div className="flex items-center gap-2">
                <Image
                  src={creatorAvatar}
                  alt="Creator avatar"
                  width={32}
                  height={32}
                  className="rounded-full"
                />
                <span className="font-semibold text-white">Orbitian</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="uppercase text-[#858584] text-sm mb-2">Description</h3>
            <p className="text-[#CCC] text-base leading-relaxed">
              The Orbitains is a collection of 10,000 unique NFTs on the Ethereum
              blockchain. <br />
              <br />
              There are all sorts of beings in the NFT Universe. The most
              advanced and friendly of the bunch are Orbitains.
              <br />
              <br />
              They live in metal space machines, high up in the sky and only have
              one foot on Earth. These Orbitains are a peaceful race, but they
              have been at war with a group of invaders for many generations.
              <br />
              <br />
              The invaders are called Upside-Downs, because of their inverted
              bodies that live on the ground, yet do not know any other way to
              be. Upside-Downs believe they will be able to win this war if they
              could only get an eye into Orbitain territory.
            </p>
          </div>

          {/* Details */}
          <div>
            <h3 className="uppercase text-[#858584] text-sm mb-3">Details</h3>
            <div className="flex flex-col gap-3 text-[#CCC]">
              <Link href="#" className="flex items-center gap-2 hover:text-white">
                View on Etherscan
              </Link>
              <Link href="#" className="flex items-center gap-2 hover:text-white">
                View Original
              </Link>
            </div>
          </div>

          {/* Tags */}
          <div>
            <h3 className="uppercase text-[#858584] text-sm mb-3">Tags</h3>
            <div className="flex flex-wrap gap-3">
              {["Animation", "Illustration", "Moon", "Space"].map((tag) => (
                <span
                  key={tag}
                  className="bg-[#3B3B3B] text-white py-2 px-4 rounded-full text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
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