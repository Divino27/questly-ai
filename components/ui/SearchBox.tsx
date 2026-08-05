"use client";

import React from "react";
import { Search, X } from "lucide-react";

interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function SearchBox({
  value,
  onChange,
  placeholder = "Search...",
}: SearchBoxProps) {
  return (
    <div className="relative w-full">

      <Search
        size={18}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <input
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            onChange("");
          }
        }}
        className="
          w-full
          rounded-lg
          border
          border-gray-300
          bg-white
          py-3
          pl-11
          pr-10
          text-gray-900
          placeholder:text-gray-400
          focus:border-blue-500
          focus:ring-2
          focus:ring-blue-200
          outline-none
          transition-all
        "
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500 transition"
        >
          <X size={18} />
        </button>
      )}

    </div>
  );
}