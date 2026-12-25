"use client";

import { Search } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const tabs = ["Buy", "Rent", "AI"];

export default function PropertySearch() {
  const [activeTab, setActiveTab] = useState("Buy");

  const placeholder =
    activeTab === "AI"
      ? "Describe the home you want, like a 3 BHK in Noida"
      : "Search by location, project, builder, PIN code, or ask AI...";

  return (
    <div className="mt-10 lg:mt-[110px]">
      <div className="flex h-12 overflow-hidden rounded-t-lg border border-b-0 border-white/40 backdrop-blur-md lg:h-[68px] lg:w-fit">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            aria-pressed={tab === activeTab}
            onClick={() => setActiveTab(tab)}
            className={`flex flex-1 cursor-pointer items-center justify-center gap-2.5 text-lg font-medium lg:flex-none lg:px-14 lg:text-2xl ${
              tab === activeTab ? "bg-white/50" : "bg-white/20 text-white/70 last:bg-white/10"
            }`}
          >
            {tab}
            {tab === "AI" && (
              <Image
                src="/icons/sparkles.svg"
                alt=""
                width={24}
                height={26}
                className={`h-5 w-auto invert lg:h-[26px] ${tab === activeTab ? "" : "opacity-70"}`}
              />
            )}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-5 rounded-b-lg bg-white p-5 text-ink lg:h-40 lg:flex-row lg:items-center lg:gap-0 lg:rounded-tr-lg lg:px-8 lg:py-0">
        <div className="border-b border-line pb-4 lg:w-[230px] lg:border-b-0 lg:pb-0 lg:pl-4 xl:w-[271px] xl:pl-[29px]">
          <label
            htmlFor="property-type"
            className="block text-base font-medium text-ink/70 lg:text-[22px] lg:leading-[33px]"
          >
            Type
          </label>
          <div className="relative mt-1 w-fit lg:mt-2">
            <select
              id="property-type"
              className="cursor-pointer appearance-none bg-white pr-11 text-xl font-medium lg:text-2xl lg:leading-[35px]"
            >
              <option>Residential</option>
              <option>Commercial</option>
            </select>
            <Image
              src="/icons/chevron-down.svg"
              alt=""
              width={28}
              height={28}
              className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2"
            />
          </div>
        </div>

        <span className="hidden h-10 w-px bg-[#e3e2ec] lg:block" />

        <div className="lg:flex-1 lg:px-8 xl:pl-[50px] xl:pr-[52px]">
          <label
            htmlFor="property-search"
            className="block text-base font-medium text-ink/70 lg:text-[22px] lg:leading-[33px]"
          >
            Where
          </label>
          <div className="mt-2 flex h-[27px] items-center gap-4">
            <Search size={24} className="shrink-0 text-ink/80" />
            <input
              id="property-search"
              type="text"
              placeholder={placeholder}
              className="w-full bg-transparent text-xs outline-none placeholder:text-black/40"
            />
            <Image src="/icons/sparkles.svg" alt="" width={17} height={18} className="opacity-50" />
          </div>
        </div>

        <span className="hidden h-10 w-px bg-[#e3e2ec] lg:block" />

        <a
          href="#projects"
          className="rounded-lg bg-primary px-6 py-4 text-center text-base font-medium text-white lg:ml-[7px] lg:px-[42px] lg:py-[23px] lg:text-xl lg:leading-[30px]"
        >
          Browse Properties
        </a>
      </div>
    </div>
  );
}
