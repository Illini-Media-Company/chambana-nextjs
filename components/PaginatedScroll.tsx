"use client";

import type { Ad, Story } from "@/sanity.types";
import PaginatedResults from "./PaginatedResults";
import styles from "./PaginatedScroll.module.css";

interface PaginatedProps {
  stories: Story[];
  filter: string;
  ads: Ad[];
  lastDate: string | null;
}

export default function PaginatedScroll({
  stories,
  filter,
  ads,
  lastDate,
}: PaginatedProps) {
  return (
    <PaginatedResults
      key={filter}
      stories={stories}
      ads={ads}
      lastDate={lastDate}
      query={filter}
      mode="stories"
      desktopClass={styles.pc}
      mobileClass={styles.mobile}
    />
  );
}