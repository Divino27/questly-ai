"use client";

import React from "react";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  color?: "blue" | "green" | "yellow" | "red" | "purple";
  onClick?: () => void;
}

export default function StatCard({
  title,
  value,
  subtitle,
  icon,
  color = "blue",
  onClick,
}: StatCardProps) {
  const colors = {
    blue: {
      bg: "bg-blue-50",
      icon: "bg-blue-600",
      text: "text-blue-700",
    },
    green: {
      bg: "bg-green-50",
      icon: "bg-green-600",
      text: "text-green-700",
    },
    yellow: {
      bg: "bg-yellow-50",
      icon: "bg-yellow-500",
      text: "text-yellow-700",
    },
    red: {
      bg: "bg-red-50",
      icon: "bg-red-600",
      text: "text-red-700",
    },
    purple: {
      bg: "bg-purple-50",
      icon: "bg-purple-600",
      text: "text-purple-700",
    },
  };

  return (
    <div
      onClick={onClick}
      className={`
        ${colors[color].bg}
        rounded-xl
        border
        border-gray-200
        p-6
        shadow-sm
        transition-all
        duration-200
        hover:shadow-lg
        hover:-translate-y-1
        ${onClick ? "cursor-pointer" : ""}
      `}
    >
      <div className="flex justify-between items-start">

        <div>

          <p className="text-sm text-gray-500">
            {title}
          </p>

          <h2 className="text-4xl font-bold mt-2 text-gray-900">
            {value}
          </h2>

          {subtitle && (
            <p className="text-sm mt-2 text-gray-600">
              {subtitle}
            </p>
          )}

        </div>

        {icon && (
          <div
            className={`
              ${colors[color].icon}
              text-white
              p-3
              rounded-lg
            `}
          >
            {icon}
          </div>
        )}

      </div>
    </div>
  );
}