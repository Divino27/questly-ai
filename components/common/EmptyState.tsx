"use client";

import React from "react";

import Button from "../ui/Button";

interface EmptyStateProps {
  title: string;
  description?: string;
  buttonText?: string;
  onButtonClick?: () => void;
}

export default function EmptyState({
  title,
  description,
  buttonText,
  onButtonClick,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50 py-16 px-6 text-center">

      <div className="mb-5 text-6xl">
        📂
      </div>

      <h2 className="text-2xl font-bold text-gray-900">
        {title}
      </h2>

      {description && (
        <p className="mt-3 max-w-md text-gray-500">
          {description}
        </p>
      )}

      {buttonText && onButtonClick && (
        <div className="mt-6">

          <Button onClick={onButtonClick}>
            {buttonText}
          </Button>

        </div>
      )}

    </div>
  );
}