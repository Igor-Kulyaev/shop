"use client";

import { useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from "@tanstack/react-table";
import Image from "next/image";

import dog from "@/assets/collection/dog.png";
import {cn} from "@/lib/utils";

const creatorsData = [
  {
    rank: 1,
    name: "Jaydon Ekstrom Bothman",
    avatar: dog,
    change: "+1.41%",
    nftsSold: 602,
    volume: "12.4 ETH",
  },
  {
    rank: 2,
    name: "Ruben Carder",
    avatar: dog,
    change: "+1.41%",
    nftsSold: 602,
    volume: "12.4 ETH",
  },
  {
    rank: 3,
    name: "Alfredo Septimus",
    avatar: dog,
    change: "+1.41%",
    nftsSold: 602,
    volume: "12.4 ETH",
  },
];

const columnHelper = createColumnHelper<(typeof creatorsData)[0]>();

const columns = [
  columnHelper.accessor("rank", {
    header: "#",
    cell: (info) => (
      <span className="font-semibold text-[#858584] w-6 text-center">
        {info.getValue()}
      </span>
    ),
  }),
  columnHelper.accessor("name", {
    header: "Artist",
    cell: (info) => {
      const { avatar, name } = info.row.original;
      return (
        <div className="flex items-center gap-3">
          <Image
            src={avatar}
            alt={name}
            width={40}
            height={40}
            className="rounded-full"
          />
          <span className="font-semibold">{name}</span>
        </div>
      );
    },
  }),
  columnHelper.accessor("change", {
    header: "Change",
    cell: (info) => (
      <span className="text-[#00AC4F] font-semibold">
        {info.getValue()}
      </span>
    ),
  }),
  columnHelper.accessor("nftsSold", {
    header: "NFTs Sold",
    cell: (info) => <span>{info.getValue()}</span>,
  }),
  columnHelper.accessor("volume", {
    header: "Volume",
    cell: (info) => (
      <span className="font-semibold">{info.getValue()}</span>
    ),
  }),
];

export default function TopCreatorsPage() {
  const [activeTab, setActiveTab] = useState("Today");

  const isSmallScreen =
    typeof window !== "undefined" && window.innerWidth < 768;

  const columns = isSmallScreen
    ? [
      columnHelper.accessor("name", {
        header: "Artist",
        cell: (info) => {
          const { avatar, name } = info.row.original;
          return (
            <div className="flex items-center gap-3">
              <Image
                src={avatar}
                alt={name}
                width={40}
                height={40}
                className="rounded-full"
              />
              <span className="font-semibold">{name}</span>
            </div>
          );
        },
      }),
      columnHelper.accessor("volume", {
        header: "Volume",
        cell: (info) => (
          <span className="font-semibold">{info.getValue()}</span>
        ),
      }),
    ]
    : [
      columnHelper.accessor("rank", {
        header: "#",
        cell: (info) => (
          <span className="font-semibold text-[#858584] w-6 text-center">
              {info.getValue()}
            </span>
        ),
      }),
      columnHelper.accessor("name", {
        header: "Artist",
        cell: (info) => {
          const { avatar, name } = info.row.original;
          return (
            <div className="flex items-center gap-3">
              <Image
                src={avatar}
                alt={name}
                width={40}
                height={40}
                className="rounded-full"
              />
              <span className="font-semibold">{name}</span>
            </div>
          );
        },
      }),
      columnHelper.accessor("change", {
        header: "Change",
        cell: (info) => (
          <span className="text-[#00AC4F] font-semibold">
              {info.getValue()}
            </span>
        ),
      }),
      columnHelper.accessor("nftsSold", {
        header: "NFTs Sold",
        cell: (info) => <span>{info.getValue()}</span>,
      }),
      columnHelper.accessor("volume", {
        header: "Volume",
        cell: (info) => (
          <span className="font-semibold">{info.getValue()}</span>
        ),
      }),
    ];

  const table = useReactTable({
    data: creatorsData,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const tabs = ["Today", "This Week", "This Month", "All Time"];

  return (
    <section className="w-full bg-[#2B2B2B] text-white px-6 md:px-12 lg:px-20 py-12 min-h-screen">
      {/* Header */}
      <div className="max-w-5xl mx-auto mb-10">
        <h1 className="text-h4 md:text-h3 lg:text-h2 font-bold mb-2">
          Top Creators
        </h1>
        <p className="text-[#CCC]">
          Check out top ranking NFT artists on the NFT Marketplace.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-8 border-b border-[#3B3B3B] mb-6 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-3 text-sm md:text-base font-medium ${
              activeTab === tab
                ? "text-white border-b-2 border-[#858584]"
                : "text-[#858584]"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl">
        <table className="w-full border-separate border-spacing-y-3">
          <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id} className="text-[#858584] text-sm">
              {headerGroup.headers.map((header) => (
                <th key={header.id} className="py-3 px-4 font-medium">
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                </th>
              ))}
            </tr>
          ))}
          </thead>
          <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr
              key={row.id}
              className="bg-[#3B3B3B]/60 hover:bg-[#3B3B3B]/80 transition rounded-2xl overflow-hidden"
              style={{
                borderRadius: "16px",
              }}
            >
              {row.getVisibleCells().map((cell, i) => (
                <td key={cell.id} className={cn(
                  "px-6 py-4",
                  i === 0 && "rounded-l-2xl",
                  i === row.getVisibleCells().length - 1 && "rounded-r-2xl"
                )}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}