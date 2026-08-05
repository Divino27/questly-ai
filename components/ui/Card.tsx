"use client";

import React from "react";

interface CardProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
  noPadding?: boolean;
}

export default function Card({
  title,
  subtitle,
  children,
  footer,
  className = "",
  noPadding = false,
}: CardProps) {
  return (
    <div
      className={`
        bg-white
        rounded-xl
        border
        border-gray-200
        shadow-sm
        overflow-hidden
        ${className}
      `}
    >
      {(title || subtitle) && (
        <div className="border-b border-gray-200 px-6 py-5">

          {title && (
            <h2 className="text-xl font-semibold text-gray-900">
              {title}
            </h2>
          )}

          {subtitle && (
            <p className="text-sm text-gray-500 mt-1">
              {subtitle}
            </p>
          )}

        </div>
      )}

      <div className={noPadding ? "" : "p-6"}>
        {children}
      </div>

      {footer && (
        <div className="border-t border-gray-200 px-6 py-4 bg-gray-50">
          {footer}
        </div>
      )}
    </div>
  );
}