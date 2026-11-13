import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { FaRegClock, FaUtensils } from "react-icons/fa";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Recipes",
  description: "Explore featured recipes.",
};

export const runtime = "edge";

const recipe = {
  title: "Gnocchi with White Beans & Kale in Garlic Cream Sauce",
  description:
    "Soft gnocchi, white beans, and kale come together in a creamy garlic sauce. A comforting recipe for an easy dinner.",
  href: "/recipes/gnocchi-white-beans-kale",
};

export default function RecipesPage() {
  return (
    <main className={styles.recipesPage}>
      <h1 className={styles.pageTitle}>Recipes</h1>

      <div className={styles.layout}>
        <section
          className={styles.recipeGrid}
          aria-label="Recipe previews"
        >
          {Array.from({ length: 8 }, (_, index) => (
            <Link
              key={index}
              href={recipe.href}
              className={styles.recipeCard}
            >
              <div className={styles.imagePlaceholder}>
                <FaUtensils size={32} aria-hidden="true" />
                <span>Recipe photo coming soon</span>
              </div>

              <h2 className={styles.recipeTitle}>
                {recipe.title}
              </h2>

              <span className={styles.timeBadge}>
                <FaRegClock aria-hidden="true" />
                20 min. · sample
              </span>

              <p className={styles.description}>
                {recipe.description}
              </p>

              <span className={styles.viewRecipe}>
                <FaUtensils aria-hidden="true" />
                View recipe
              </span>
            </Link>
          ))}
        </section>

        <aside
          className={styles.adColumn}
          aria-label="Advertisements"
        >
          {[1, 2, 3].map((slot) => (
            <div className={styles.adSlot} key={slot}>
              <ins
                data-type="broadstreet"
                data-zone-id="174930"
                data-click-url-empty=""
              />
            </div>
          ))}
        </aside>
      </div>

      <Script
        src="https://cdn.broadstreetads.com/init-2.min.js"
        strategy="afterInteractive"
      />
    </main>
  );
}