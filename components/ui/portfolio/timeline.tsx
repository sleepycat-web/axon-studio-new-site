"use client";
import React, { useEffect, useState } from "react";

// "2026-06" as a running month number. Split by hand, so no time zone can shift the month
const toMonth = (value: string) => {
  const [year, month] = value.split("-").map(Number);
  return year * 12 + month - 1;
};

const duration = (months: number) => {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return [
    years > 0 && `${years} ${years === 1 ? "year" : "years"}`,
    rest > 0 && `${rest} ${rest === 1 ? "month" : "months"}`,
  ]
    .filter(Boolean)
    .join(" ");
};

// Shows only how long the project has run, never its dates: "6 months, ongoing"
// To close a project, add its last month: <Timeline start="2026-06" end="2027-03" /> shows "9 months"
export default function Timeline({ start, end }: { start: string; end?: string }) {
  const [now, setNow] = useState<number | null>(null);

  // The page is built ahead of time, so today's month is only read in the visitor's browser
  useEffect(() => {
    const today = new Date();
    setNow(today.getFullYear() * 12 + today.getMonth());
  }, []);

  const from = toMonth(start);
  const to = end ? toMonth(end) : now;
  const length = to !== null && to > from ? duration(to - from) : "";

  if (end) return <>{length || "Under a month"}</>;
  return <>{length ? `${length}, ongoing` : "Ongoing"}</>;
}
