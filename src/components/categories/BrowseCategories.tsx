import Image from "next/image";
import Link from "next/link";
import Wallet from "@/assets/icons/Wallet.svg";
import CollectionImg1 from "@/assets/collection/dog.png";

// Example category data — replace icons & images with your assets
const categories = [
  { title: "Art", icon: Wallet, bg: CollectionImg1 },
  { title: "Collectibles", icon: Wallet, bg: CollectionImg1 },
  { title: "Music", icon: Wallet, bg: CollectionImg1 },
  { title: "Photography", icon: Wallet, bg: CollectionImg1 },
  { title: "Video", icon: Wallet, bg: CollectionImg1 },
  { title: "Utility", icon: Wallet, bg: CollectionImg1 },
  { title: "Sport", icon: Wallet, bg: CollectionImg1 },
  { title: "Virtual Worlds", icon: Wallet, bg: CollectionImg1 },
];

export const BrowseCategories = () => {
  return (
    <section className="py-16 px-6 md:px-12 lg:px-[115px] max-w-[1280px] mx-auto">
      {/* Header */}
      <h2 className="text-h4 md:text-h3 lg:text-h2 font-bold mb-10 text-white">
        Browse Categories
      </h2>

      {/* Grid */}
      <div
        className="
          grid
          lg:grid-cols-4 md:grid-cols-4 grid-cols-2
          gap-6
        "
      >
        {categories.map((cat, i) => (
          <Link
            href="/marketplace-desktop"
            key={i}
            className="
              relative overflow-hidden rounded-2xl group
              bg-[#3B3B3B]
              transition-transform duration-300
              hover:scale-[1.05]
              aspect-square flex flex-col justify-end
              shadow-md hover:shadow-lg lg:w-[240px] lg:h-[316px]
              md:w-[150px] md:h-[209px]
              w-[150px] h-[209px]
            "
          >
            {/* Background with blur overlay */}
            <div className="absolute inset-0">
              <Image
                src={cat.bg}
                alt={cat.title}
                fill
                className="
                  object-cover blur-sm brightness-75
                  transition-transform duration-300
                  group-hover:scale-110
                "
              />
              <div className="absolute inset-0 bg-black/30" />
            </div>

            {/* Center Icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <cat.icon
                className="z-10 w-[60px] h-[60px] transition-transform duration-300 group-hover:scale-110"
              />
            </div>

            {/* Bottom Text */}
            <div className="relative z-10 bg-[#3B3B3B]/80 backdrop-blur-sm text-center py-4">
              <p className="font-semibold text-white text-base">
                {cat.title}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};