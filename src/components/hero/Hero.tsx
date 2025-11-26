'use client';

import Image from "next/image";
import Link from "next/link";
import { useQuery } from '@tanstack/react-query';
import { fetchHero } from '@/lib/fetchers';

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

interface StatsProps {
  totalSale: string;
  auctions: string;
  artists: string;
}

const Stats = ({totalSale, auctions, artists}: StatsProps) => {
  return (
    <div className="flex justify-around gap-6 pt-4">
      <div>
        <p className="text-h5 font-bold">{totalSale}</p>
        <p className="text-body text-[#CCC]">Total Sale</p>
      </div>
      <div>
        <p className="text-h5 font-bold">{auctions}</p>
        <p className="text-body text-[#CCC]">Auctions</p>
      </div>
      <div>
        <p className="text-h5 font-bold">{artists}</p>
        <p className="text-body text-[#CCC]">Artists</p>
      </div>
    </div>
  )
}

export const Hero = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['hero'],
    queryFn: fetchHero,
  });

  const { title, description, totalSale, auctions, artists, image, avatar, name } = data;

  return (
    <section className="md:py-20 md:px-[72px] lg:px-[115px]">
      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row gap-10">
        {/* Left Side */}
        <div className="flex flex-col gap-6 max-w-[375px] lg:max-w-[550px] text-left">
          <h1 className="text-h4 md:text-h2 lg:text-h1 font-bold leading-tight">
            {title}
          </h1>
          <p className="text-body lg:text-h5">
            {description}
          </p>
          <div className="hidden md:flex flex-col gap-6">
            <GetStartedLink />
            <Stats totalSale={totalSale} auctions={auctions} artists={artists}/>
          </div>
        </div>

        {/* Right Side */}
        <div className="w-full max-w-[375px] lg:max-w-[550px]">
          <div className="bg-[#3B3B3B] rounded-2xl overflow-hidden shadow-lg">
            <Image
              src={image}
              alt="NFT Artwork"
              width={550}
              height={400}
              className="w-full h-auto object-cover"
              priority
            />
            <div className="p-4 flex flex-col gap-2">
              <h3 className="font-semibold text-h6">Space Walking</h3>
              <div className="flex items-center gap-2">
                <Image
                  src={avatar}
                  alt="Artist avatar"
                  width={24}
                  height={24}
                  className="rounded-full"
                  priority
                />
                <span className="text-body text-[#CCC]">{name}</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-6 mt-6 md:hidden">
            <GetStartedLink />
            <Stats totalSale={totalSale} auctions={auctions} artists={artists} />
          </div>
        </div>
      </div>
    </section>
  );
};