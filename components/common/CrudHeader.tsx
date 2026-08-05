"use client";

import React from "react";

interface CrudHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export default function CrudHeader({
  title,
  subtitle,
  action,
}: CrudHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

      <div>

        <h1 className="text-3xl font-bold text-gray-900">
          {title}
        </h1>

        {subtitle && (
          <p className="text-gray-500 mt-2">
            {subtitle}
          </p>
        )}

      </div>

      {action && (
        <div>
          {action}
        </div>
      )}

    </div>
  );
}