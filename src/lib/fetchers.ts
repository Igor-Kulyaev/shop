export const fetchHero = async () => {
  const res = await fetch("http://localhost:3100/api/hero");
  if (!res.ok) throw new Error("Failed to fetch hero");
  return res.json();
};

export const fetchTrending = async () => {
  const res = await fetch("http://localhost:3100/api/trending");
  if (!res.ok) throw new Error("Failed to fetch trending collections");
  return res.json();
};

export const fetchCreators = async () => {
  const res = await fetch("http://localhost:3100/api/creators");
  if (!res.ok) throw new Error("Failed to fetch creators");
  return res.json();
};

export const fetchNFTs = async () => {
  const res = await fetch("http://localhost:3100/api/nfts");
  if (!res.ok) throw new Error("Failed to fetch NFTs");
  return res.json();
};

export const fetchMoreNFTs = async (count = 3) => {
  const res = await fetch("http://localhost:3100/api/nfts/more", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ count }),
  });
  if (!res.ok) throw new Error("Failed to fetch more NFTs");
  return res.json();
};

export const fetchFeaturedNFT = async () => {
  const res = await fetch("http://localhost:3100/api/nft/featured", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch featured NFT");
  return res.json();
};

export async function subscribeEmail(email: string) {
  const res = await fetch("http://localhost:3100/api/subscribe", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Subscription failed");
  }

  return data;
}

export const fetchArtist = async (name: string) => {
  const res = await fetch(`http://localhost:3100/api/artist/${name}`);
  if (!res.ok) throw new Error("Failed to fetch artist");
  return res.json();
};

export const fetchArtistNfts = async (name: string, type: string = "created") => {
  const res = await fetch(`http://localhost:3100/api/artist/${name}/nfts?type=${type}`);
  if (!res.ok) throw new Error("Failed to fetch artist NFTs");
  return res.json();
};

export const fetchMoreNfts = async () => {
  const res = await fetch("http://localhost:3100/api/nfts/more");
  if (!res.ok) throw new Error("Failed to fetch more NFTs");
  return res.json();
};