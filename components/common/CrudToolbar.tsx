"use client";

import React from "react";

import SearchBox from "../ui/SearchBox";
import Button from "../ui/Button";

interface CrudToolbarProps {
  search: string;
  setSearch: (value: string) => void;

  actionLabel?: string;
  onAction?: () => void;

  children?: React.ReactNode;
}

export default function CrudToolbar({
  search,
  setSearch,
  actionLabel,
  onAction,
  children,
}: CrudToolbarProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">

      <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">

        <div className="flex-1">

          <SearchBox
            value={search}
            onChange={setSearch}
          />

        </div>

        <div className="flex items-center gap-3">

          {children}

          {actionLabel && onAction && (

            <Button onClick={onAction}>
              {actionLabel}
            </Button>

          )}

        </div>

      </div>

    </div>
  );
}