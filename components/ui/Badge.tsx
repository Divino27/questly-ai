"use client";

import React from "react";

type BadgeVariant =
  | "success"
  | "danger"
  | "warning"
  | "info"
  | "primary"
  | "secondary";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  rounded?: boolean;
}

export default function Badge({
  children,
  variant = "secondary",
  rounded = true,
}: BadgeProps) {
  const styles = {
    success: "bg-green-100 text-green-700",
    danger: "bg-red-100 text-red-700",
    warning: "bg-yellow-100 text-yellow-700",
    info: "bg-cyan-100 text-cyan-700",
    primary: "bg-blue-100 text-blue-700",
    secondary: "bg-gray-100 text-gray-700",
  };

  return (
    <span
      className={`
        inline-flex
        items-center
        px-3
        py-1
        text-sm
        font-medium
        ${rounded ? "rounded-full" : "rounded-md"}
        ${styles[variant]}
      `}
    >
      {children}
    </span>
  );
}