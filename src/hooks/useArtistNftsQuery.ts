"use client";
import { useQuery } from "@tanstack/react-query";
import { fetchArtistNfts } from "@/lib/fetchers";

export const useArtistNftsQuery = (name: string, type: string) => {
  return useQuery({
    queryKey: ["artist-nfts", name, type],
    queryFn: () => fetchArtistNfts(name, type),
    enabled: !!name,
  });
};