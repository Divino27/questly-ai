"use client";

import React from "react";

import StatCard from "../ui/StatCard";

type StatColor =
  | "blue"
  | "green"
  | "yellow"
  | "red"
  | "purple";

interface StatItem {
  title: string;
  value: string | number;
  subtitle?: string;
  color?: StatColor;
  icon?: React.ReactNode;
  onClick?: () => void;
}

interface StatsRowProps {
  stats: StatItem[];
}

export default function StatsRow({
  stats,
}: StatsRowProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

      {stats.map((stat, index) => (

        <StatCard
          key={index}
          title={stat.title}
          value={stat.value}
          subtitle={stat.subtitle}
          color={stat.color}
          icon={stat.icon}
          onClick={stat.onClick}
        />

      ))}

    </div>
  );
}