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

export default function ArtistNftsPage() {
  return (
    <section className="bg-[#2B2B2B] text-white min-h-screen pb-16">
      {/* Tabs */}
      <div className="flex justify-center gap-6 border-b border-[#3B3B3B] py-4 text-[#858584] text-lg">
        <button className="text-white border-b-2 border-[#A259FF] pb-2 cursor-pointer">
          Created
        </button>
        <button className="hover:text-white transition cursor-pointer">Owned</button>
        <button className="hover:text-white transition cursor-pointer">Collection</button>
      </div>

      {/* Scrollable NFT Grid */}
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