"use client";

import type { Ad, Story } from "@/sanity.types";
import PaginatedResults from "./PaginatedResults";
import styles from "./PaginatedSearch.module.css";

interface PaginatedProps {
  stories: Story[];
  search: string | string[] | undefined;
  ads: Ad[];
  lastDate: string | null;
}

export default function PaginatedSearch({
  stories,
  search,
  ads,
  lastDate,
}: PaginatedProps) {
  const query = Array.isArray(search) ? search[0] ?? "" : search ?? "";

  return (
    <PaginatedResults
      key={query}
      stories={stories}
      ads={ads}
      lastDate={lastDate}
      query={query}
      mode="search"
      desktopClass={styles.pc}
      mobileClass={styles.mobile}
    />
  );
}