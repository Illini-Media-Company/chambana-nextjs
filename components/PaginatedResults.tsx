"use client";

import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import fetchHelper from "@/app/helpers/fetchStories";
import type { Ad, Story } from "@/sanity.types";
import StoryScroll from "./storyScroll";

interface PaginatedResultsProps {
  stories: Story[];
  ads: Ad[];
  lastDate: string | null;
  query: string;
  mode: "stories" | "search";
  desktopClass: string;
  mobileClass: string;
}

export default function PaginatedResults({
  stories,
  ads,
  lastDate,
  query,
  mode,
  desktopClass,
  mobileClass,
}: PaginatedResultsProps) {
  const [items, setItems] = useState<Story[]>(stories);
  const [cursor, setCursor] = useState<string | null>(lastDate);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { ref, inView } = useInView({ threshold: 0.5 });
  const { ref: mobileRef, inView: mobileInView } = useInView({
    threshold: 0.5,
  });

  const isVisible = inView || mobileInView;

  useEffect(() => {
    if (!isVisible || !cursor || error) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function loadNextPage() {
      setLoading(true);

      try {
        const result =
          mode === "search"
            ? await fetchHelper.getSearchNext(query, cursor)
            : await fetchHelper.getNextPage(cursor, query);

        if (cancelled) return;

        if (!Array.isArray(result) || !Array.isArray(result[0])) {
          throw new Error("Unexpected pagination response.");
        }

        const nextStories = result[0] as Story[];
        const nextCursor =
          typeof result[1] === "string" ? result[1] : null;

        setItems((previous) => {
          const seen = new Set(previous.map((story) => story._id));
          const additions = nextStories.filter((story) => {
            if (seen.has(story._id)) return false;
            seen.add(story._id);
            return true;
          });

          return [...previous, ...additions];
        });

        // Stop if the response is empty or the cursor did not advance.
        setCursor(
          nextStories.length > 0 && nextCursor !== cursor
            ? nextCursor
            : null
        );
      } catch (cause) {
        if (!cancelled) {
          console.error("Could not load more stories:", cause);
          setError("Could not load more stories.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadNextPage();

    return () => {
      cancelled = true;
    };
  }, [isVisible, cursor, query, mode, error]);

  const rows: Story[][] = [];

  for (let index = 0; index < items.length; index += 6) {
    rows.push(items.slice(index, index + 6));
  }

  const loadingStatus = (
    <>
      <p role="status">
        {error ?? (loading ? "Loading more stories…" : "")}
      </p>

      {error && (
        <button type="button" onClick={() => setError(null)}>
          Try again
        </button>
      )}
    </>
  );

  return (
    <>
      <div className={desktopClass}>
        <StoryScroll stories={items} ads={ads} sticky={true} />

        {cursor && (
          <div ref={ref} style={{ minHeight: 48 }}>
            {loadingStatus}
          </div>
        )}
      </div>

      <div className={mobileClass}>
        {rows.map((row, index) => (
          <StoryScroll
            key={row[0]._id}
            stories={row}
            ads={ads.length > 0 ? [ads[index % ads.length]] : []}
            adslides={false}
          />
        ))}

        {cursor && (
          <div ref={mobileRef} style={{ minHeight: 48 }}>
            {loadingStatus}
          </div>
        )}
      </div>
    </>
  );
}