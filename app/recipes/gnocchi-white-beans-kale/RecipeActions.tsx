"use client";

import { useState } from "react";
import styles from "./page.module.css";

export default function RecipeActions({ title }: { title: string }) {
  const [message, setMessage] = useState("");

  async function shareRecipe() {
    setMessage("");

    try {
      if (navigator.share) {
        await navigator.share({
          title,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setMessage("Recipe link copied.");
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return;
      }

      setMessage("Please copy the address from your browser to share.");
    }
  }

  return (
    <div className={styles.actionsArea}>
      <div className={styles.actions}>
        <button type="button" onClick={shareRecipe}>
          Share
        </button>
        <button type="button" onClick={() => window.print()}>
          Print
        </button>
      </div>

      <p role="status" className={styles.status}>
        {message}
      </p>
    </div>
  );
}