'use client';

import { useQuery } from '@tanstack/react-query';
import Image from "next/image";
import Link from "next/link";
import Carousel from "react-multi-carousel";
import { fetchTrending } from "@/lib/fetchers";

const responsive = {
  desktop: { breakpoint: { max: 3000, min: 1280 }, items: 3, partialVisibilityGutter: 20 },
  tablet: { breakpoint: { max: 1280, min: 834 }, items: 2, partialVisibilityGutter: 20 },
  mobile: { breakpoint: { max: 834, min: 0 }, items: 1 },
};

const TrendingCard = ({ item }: { item: any }) => (
  <div className="bg-[#3B3B3B] rounded-2xl overflow-hidden shadow-md flex flex-col gap-3 p-4">
    <Link href="/nft-page-desktop" className="w-full rounded-xl overflow-hidden">
      <Image
        src={item.bigImage}
        alt={item.title}
        className="w-full object-cover"
        width={512}
        height={512}
      />
    </Link>

    <div className="flex justify-between gap-2">
      {item.smallImages.map((img: string, i: number) => (
        <Link key={i} href="/nft-page-desktop" className="flex-1 rounded-xl overflow-hidden">
          <Image src={img} alt={`${item.title}-${i}`} width={160} height={160} className="w-full object-cover" />
        </Link>
      ))}
      <div className="flex-1 rounded-xl bg-[#A259FF] flex items-center justify-center text-white font-semibold text-h6">
        {item.count}
      </div>
    </div>

    <div className="flex flex-col gap-2 mt-2">
      <h3 className="text-h6 font-semibold">{item.title}</h3>
      <div className="flex items-center gap-2">
        <Image src={item.avatar} alt={item.creator} width={24} height={24} className="rounded-full" />
        <span className="text-body text-[#CCC]">{item.creator}</span>
      </div>
    </div>
  </div>
);

export const TrendingCollection = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['trending'],
    queryFn: fetchTrending,
    staleTime: 1000 * 60 * 10,
  });

  return (
    <section className="py-16 px-6 md:px-12 lg:px-[115px] max-w-[1280px] mx-auto">
      <div className="mb-10 text-left">
        <h2 className="text-h4 md:text-h3 lg:text-h2 font-bold">Trending Collection</h2>
        <p className="text-body mt-2">Checkout Our Weekly Updated Trending Collection.</p>
      </div>

      <Carousel
        ssr
        responsive={responsive}
        infinite={false}
        arrows
        showDots={false}
        draggable
        keyBoardControl
        itemClass="px-2"
        containerClass="gap-4"
      >
        {data.map((item: any, i: number) => (
          <TrendingCard key={i} item={item} />
        ))}
      </Carousel>
    </section>
  );
};