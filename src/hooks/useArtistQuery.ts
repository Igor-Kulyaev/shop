"use client";
import { useQuery } from "@tanstack/react-query";
import { fetchArtist } from "@/lib/fetchers";

export const useArtistQuery = (name: string) => {
  return useQuery({
    queryKey: ["artist", name],
    queryFn: () => fetchArtist(name),
    enabled: !!name, // only run if name exists
  });
};