import {Hero} from "@/components/hero/Hero";
import {TrendingCollection} from "@/components/collection/TrendingCollection";
import {TopCreators} from "@/components/creators/TopCreators";
import {BrowseCategories} from "@/components/categories/BrowseCategories";
import {DiscoverMoreNFTs} from "@/components/collection/DiscoverMoreNFTs";
import {MagicMushrooms} from "@/components/collection/MagicMushrooms";
import {HowItWorks} from "@/components/categories/HowItWorks";
import {JoinOurWeeklyDigest} from "@/components/categories/JoinOurWeeklyDigest";
import {fetchCreators, fetchFeaturedNFT, fetchHero, fetchNFTs, fetchTrending} from "@/lib/fetchers";
import {dehydrate, HydrationBoundary} from "@tanstack/react-query";
import {getServerQueryClient} from "@/lib/getServerQueryClient";

export default async function Home() {
  const queryClient = getServerQueryClient();

  await Promise.all([
    queryClient.prefetchQuery({
      queryKey: ["hero"],
      queryFn: fetchHero,
    }),
    queryClient.prefetchQuery({
      queryKey: ["trending"],
      queryFn: fetchTrending,
    }),
    queryClient.prefetchQuery({ queryKey: ["creators"], queryFn: fetchCreators }),
    queryClient.prefetchQuery({ queryKey: ["nfts"], queryFn: fetchNFTs }),
    queryClient.prefetchQuery({ queryKey: ["featuredNFT"], queryFn: fetchFeaturedNFT }),
  ]);

  const dehydratedState = dehydrate(queryClient);

  return (
    <div>
      <HydrationBoundary state={dehydratedState}>
        <Hero />
        <TrendingCollection />
        <TopCreators />
        <BrowseCategories />
        <DiscoverMoreNFTs />
        <MagicMushrooms />
        <HowItWorks />
        <JoinOurWeeklyDigest />
      </HydrationBoundary>
    </div>
  );
}
