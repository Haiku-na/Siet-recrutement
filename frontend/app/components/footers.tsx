import React from "react";

export default function Footers() {
  return (
    <footer className="w-full bg-[#e5d6d6]/60 shadow-sm dark:bg-gray-900 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-base text-[#5c3a21] gap-4 md:gap-0 px-2">
        <div className="flex flex-row text-3xl items-center md:items-start gap-2">
          <img
            className="w-8 h-8 max-w-full object-contain inline-block"
            src="/bouclier.webp"
            alt="logo"
          />
          QuestJobs
        </div>
        <p className="text-center md:text-right text-sm md:text-base">
          Rejoignez-nous 🏰⚔️
        </p>
      </div>
    </footer>
  );
}
