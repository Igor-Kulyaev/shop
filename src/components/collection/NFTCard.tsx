import Image, { StaticImageData } from "next/image";
import Link from "next/link";

interface Nft {
  title: string;
  creator: string;
  price: string;
  highestBid: string;
  image: StaticImageData;
  avatar: StaticImageData;
}

interface NftCardProps {
  nft: Nft;
  size: "lg" | "sm";
}

export const NftCard = ({ nft, size }: NftCardProps) => {
  const dimensions =
    size === "lg"
      ? { card: "w-[420px] h-[470px]", image: "h-[300px]" }
      : size === "sm"
        ? { card: "w-[315px] h-[400px]", image: "h-[240px]" }
        : { card: "w-[330px] h-[470px]", image: "h-[295px]" };

  return (
    <Link
      href="/nft-page-desktop"
      className={`
        bg-[#3B3B3B]
        rounded-2xl
        shadow-md
        overflow-hidden
        group
        transition-transform duration-300 hover:scale-[1.03]
        flex flex-col
        ${dimensions.card}
        mx-3 my-4
      `}
    >
      {/* Image with rounded top edges */}
      <div className={`relative w-full ${dimensions.image}`}>
        <Image
          src={nft.image}
          alt={nft.title}
          fill
          className="object-cover rounded-t-2xl"
        />
      </div>

      {/* Card content */}
      <div className="p-5 flex flex-col justify-between flex-grow bg-[#3B3B3B] rounded-b-2xl">
        <h3 className="text-lg font-semibold text-white mb-2">{nft.title}</h3>

        <div className="flex items-center mb-4">
          <Image
            src={nft.avatar}
            alt={nft.creator}
            width={32}
            height={32}
            className="rounded-full mr-2"
          />
          <p className="text-sm text-[#CCC]">{nft.creator}</p>
        </div>

        <div className="flex justify-between text-sm text-[#CCC]">
          <span>
            Price <br />
            <span className="text-white font-semibold">{nft.price}</span>
          </span>
          <span>
            Highest Bid <br />
            <span className="text-white font-semibold">{nft.highestBid}</span>
          </span>
        </div>
      </div>
    </Link>
  );
};