import Image from "next/image";
import {Hero} from "@/components/hero/Hero";
import {TrendingCollection} from "@/components/collection/TrendingCollection";
import {TopCreators} from "@/components/creators/TopCreators";
import {BrowseCategories} from "@/components/categories/BrowseCategories";
import {DiscoverMoreNFTs} from "@/components/collection/DiscoverMoreNFTs";
import {MagicMushrooms} from "@/components/collection/MagicMushrooms";
import {HowItWorks} from "@/components/categories/HowItWorks";
import {JoinOurWeeklyDigest} from "@/components/categories/JoinOurWeeklyDigest";

export default function Home() {
  return (
    <div>
      <Hero />
      <TrendingCollection />
      <TopCreators />
      <BrowseCategories />
      <DiscoverMoreNFTs />
      <MagicMushrooms />
      <HowItWorks />
      <JoinOurWeeklyDigest />

    </div>
  );
}
