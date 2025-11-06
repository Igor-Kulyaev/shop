import Image from "next/image";
import Link from "next/link";
import heroImg from "@/assets/hero/hero.png";
import avatarImg from "@/assets/hero/avatar.png";

const GetStartedLink = () => {
  return (
    <Link
      href="/create-account-desktop"
      className="bg-[#A259FF] hover:bg-[#8b3dff] text-white font-semibold py-3 px-6 rounded-xl inline-flex items-center justify-center gap-2 transition-colors"
    >
      🚀 Get Started
    </Link>
  )
}

const Stats = () => {
  return (
    <div className="flex justify-around gap-6 pt-4">
      <div>
        <p className="text-h5 font-bold">240k+</p>
        <p className="text-body text-[#CCC]">Total Sale</p>
      </div>
      <div>
        <p className="text-h5 font-bold">100k+</p>
        <p className="text-body text-[#CCC]">Auctions</p>
      </div>
      <div>
        <p className="text-h5 font-bold">240k+</p>
        <p className="text-body text-[#CCC]">Artists</p>
      </div>
    </div>
  )
}

export const Hero = () => {
  return (
    <section className="md:py-20 md:px-[72px] lg:px-[115px]">
      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row gap-10">
        {/* Left Side */}
        <div className="flex flex-col gap-6 max-w-[375px] lg:max-w-[550px] text-left">
          <h1 className="text-h4 md:text-h2 lg:text-h1 font-bold leading-tight">
            Discover Digital Art & Collect NFTs
          </h1>
          <p className="text-body lg:text-h5">
            NFT marketplace UI created with Anima for Figma. Collect, buy and sell art from
            more than 20k NFT artists.
          </p>
          <div className="hidden md:flex flex-col gap-6">
            <GetStartedLink />
            <Stats />
          </div>
        </div>

        {/* Right Side */}
        <div className="w-full max-w-[375px] lg:max-w-[550px]">
          <div className="bg-[#3B3B3B] rounded-2xl overflow-hidden shadow-lg">
            <Image
              src={heroImg}
              alt="NFT Artwork"
              className="w-full h-auto object-cover"
            />
            <div className="p-4 flex flex-col gap-2">
              <h3 className="font-semibold text-h6">Space Walking</h3>
              <div className="flex items-center gap-2">
                <Image
                  src={avatarImg}
                  alt="Artist avatar"
                  width={24}
                  height={24}
                  className="rounded-full"
                />
                <span className="text-body text-[#CCC]">Animakid</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-6 mt-6 md:hidden">
            <GetStartedLink />
            <Stats />
          </div>
        </div>
      </div>
    </section>
  );
};