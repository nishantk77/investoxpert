"use client";

import { ChevronDown, Search, Sparkles } from "lucide-react";
import { useState } from "react";

const tabs = ["Buy", "Rent", "AI"];

export default function PropertySearch() {
  const [activeTab, setActiveTab] = useState("Buy");

  const placeholder =
    activeTab === "AI"
      ? "Describe the home you want, like a 3 BHK in Noida"
      : "Search by location, project, builder, PIN code, or ask AI...";

  return (
    <div className="mt-10 lg:mt-[95px]">
      <div className="flex overflow-hidden rounded-t-lg lg:w-fit">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            aria-pressed={tab === activeTab}
            onClick={() => setActiveTab(tab)}
            className={`flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 text-lg font-medium lg:h-[68px] lg:w-[165px] lg:flex-none lg:text-2xl ${
              tab === activeTab ? "bg-white/40" : "bg-white/15 text-white/80"
            }`}
          >
            {tab}
            {tab === "AI" && <Sparkles size={22} />}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-5 rounded-b-lg bg-white p-5 text-heading lg:flex-row lg:items-center lg:gap-10 lg:rounded-tr-lg xl:gap-12 lg:px-8 lg:py-[42px]">
        <div className="border-b border-line pb-4 lg:w-[240px] lg:border-b-0 lg:border-r lg:pb-0 lg:pl-7 xl:w-[272px]">
          <label htmlFor="property-type" className="text-base text-body/70 lg:text-[22px]">
            Type
          </label>
          <div className="relative mt-1 w-fit">
            <select
              id="property-type"
              className="cursor-pointer appearance-none bg-white pr-10 text-xl lg:text-[26px]"
            >
              <option>Residential</option>
              <option>Commercial</option>
            </select>
            <ChevronDown
              size={26}
              className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2"
            />
          </div>
        </div>

        <div className="flex-1">
          <label htmlFor="property-search" className="text-base text-body/70 lg:text-[22px]">
            Where
          </label>
          <div className="mt-2 flex items-center gap-3 text-muted">
            <Search size={20} />
            <input
              id="property-search"
              type="text"
              placeholder={placeholder}
              className="w-full bg-transparent text-sm text-heading outline-none placeholder:text-muted"
            />
            <Sparkles size={18} />
          </div>
        </div>

        <a
          href="#projects"
          className="rounded-lg bg-primary px-6 py-4 text-center text-base font-medium text-white lg:px-[42px] lg:py-6 lg:text-xl"
        >
          Browse Properties
        </a>
      </div>
    </div>
  );
}
