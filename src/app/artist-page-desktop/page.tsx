"use client";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { useArtistQuery } from "@/hooks/useArtistQuery";
import ArtistNftsPage from "@/components/collection/ArtistCards";

import TwitterIcon from "@/assets/icons/TwitterLogo.svg";
import InstagramIcon from "@/assets/icons/InstagramLogo.svg";
import WebsiteIcon from "@/assets/icons/Globe.svg";
import DiscordIcon from "@/assets/icons/DiscordLogo.svg";
import bannerImg from "@/assets/collection/banner.png";
import avatarImg from "@/assets/hero/avatar.png";

export default function ArtistPage() {
  const { data: artist, isLoading, error } = useArtistQuery("Animakid");

  if (isLoading)
    return <p className="text-white text-center mt-20">Loading artist...</p>;
  if (error)
    return <p className="text-red-500 text-center mt-20">Failed to load artist.</p>;

  const bannerSrc = artist?.banner || bannerImg;
  const avatarSrc = artist?.avatar || avatarImg;

  return (
    <main className="bg-[#2B2B2B] text-white min-h-screen pb-16">
      {/* Banner Section */}
      <div className="relative w-full h-[300px] md:h-[350px] lg:h-[400px]">
        <Image
          src={bannerSrc}
          alt="Artist banner"
          fill
          className="object-cover"
          unoptimized
        />

        {/* Avatar */}
        <div className="absolute top-60 left-30 md:left-12 md:top-70 bottom-[-60px]">
          <Image
            src={avatarSrc}
            alt="Artist avatar"
            width={120}
            height={120}
            className="rounded-2xl border-4 border-[#2B2B2B]"
            unoptimized
          />
        </div>
      </div>

      {/* Info */}
      <section className="px-6 md:px-12 lg:px-24 flex flex-col gap-6 max-w-[1280px] mt-20">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <h1 className="text-h4 md:text-h2 font-bold">{artist?.name}</h1>

          <div className="flex flex-col md:flex-row gap-3">
            <Button
              variant="secondary"
              filled
              text={artist?.wallet || ""}
              className="w-full md:w-auto border-[#A259FF] text-[#A259FF]"
            />
            <Button
              variant="secondary"
              filled={false}
              text="Follow"
              className="w-full md:w-auto"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="flex justify-around md:justify-start md:gap-10 text-center md:text-left">
          <div>
            <p className="text-h5 font-bold">{artist?.volume}</p>
            <p className="text-[#CCC] text-body">Volume</p>
          </div>
          <div>
            <p className="text-h5 font-bold">{artist?.sold}</p>
            <p className="text-[#CCC] text-body">NFTs Sold</p>
          </div>
          <div>
            <p className="text-h5 font-bold">{artist?.followers}</p>
            <p className="text-[#CCC] text-body">Followers</p>
          </div>
        </div>

        {/* Bio */}
        <div>
          <h3 className="font-semibold text-h6 mb-2">Bio</h3>
          <p className="text-[#CCC] text-body">{artist?.bio}</p>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-semibold text-h6 mb-2">Links</h3>
          <div className="flex gap-4">
            <Link href={artist?.links?.twitter || "#"} target="_blank">
              <TwitterIcon className="w-8 h-8 hover:opacity-80 transition" />
            </Link>
            <Link href={artist?.links?.instagram || "#"} target="_blank">
              <InstagramIcon className="w-8 h-8 hover:opacity-80 transition" />
            </Link>
            <Link href={artist?.links?.discord || "#"} target="_blank">
              <DiscordIcon className="w-8 h-8 hover:opacity-80 transition" />
            </Link>
            <Link href={artist?.links?.website || "#"} target="_blank">
              <WebsiteIcon className="w-8 h-8 hover:opacity-80 transition" />
            </Link>
          </div>
        </div>
      </section>

      <ArtistNftsPage artistName={artist?.name || "Animakid"} />
    </main>
  );
}