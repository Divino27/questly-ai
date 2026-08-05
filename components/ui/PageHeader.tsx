"use client";

import React from "react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  breadcrumbs?: React.ReactNode;
}

export default function PageHeader({
  title,
  subtitle,
  action,
  breadcrumbs,
}: PageHeaderProps) {
  return (
    <div className="mb-8">

      {breadcrumbs && (
        <div className="mb-3 text-sm text-gray-500">
          {breadcrumbs}
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold text-gray-900">
            {title}
          </h1>

          {subtitle && (
            <p className="mt-2 text-gray-500">
              {subtitle}
            </p>
          )}

        </div>

        {action && (
          <div className="flex items-center gap-3">
            {action}
          </div>
        )}

      </div>

    </div>
  );
}