import type { Metadata } from "next";
import Link from "next/link";
import Newsletter from "@/components/newsletter";
import RecipeActions from "./RecipeActions";
import styles from "./page.module.css";

const title =
  "Gnocchi with White Beans & Kale in Garlic Cream Sauce";

export const metadata: Metadata = {
  title,
  description:
    "Gnocchi, white beans, and kale in a creamy garlic sauce.",
};

export const runtime = "edge";

/* SAMPLE CONTENT: replace with the approved recipe before publishing. */
const ingredients = [
  "Butter",
  "Garlic",
  "All-purpose flour",
  "Milk",
  "Vegetable broth",
  "Parmesan cheese",
  "Gnocchi",
  "White beans, drained and rinsed",
  "Kale, chopped",
  "Salt and pepper",
];

const steps = [
  {
    title: "Prepare the gnocchi",
    text: "Cook the gnocchi according to the package directions.",
  },
  {
    title: "Make the sauce",
    text: "The tested sauce quantities and preparation instructions will be added here.",
  },
  {
    title: "Add the vegetables",
    text: "The instructions for adding the kale and white beans will be added here.",
  },
  {
    title: "Finish and serve",
    text: "The final cooking steps and serving suggestions will be added here.",
  },
];

export default function GnocchiRecipePage() {
  const recaptchaKey = process.env.GOOGLE_RECAPTCHA_KEY;

  return (
    <main className={styles.page}>
      <div className={styles.topAd}>Advertisement space</div>

      <div className={styles.layout}>
        <article className={styles.article}>
          <Link href="/recipes" className={styles.backLink}>
            ← All recipes
          </Link>

          <h1 className={styles.title}>{title}</h1>

          <div className={styles.badges}>
            <span>Recipe preview</span>
            <span>20 minutes · sample</span>
          </div>

          <p className={styles.byline}>By Chambana Eats</p>
          <p className={styles.previewNotice}>
            Layout preview — recipe details and photos are coming soon.
          </p>

          <a href="#recipe" className={styles.jumpLink}>
            ↓ Jump to recipe
          </a>

          <figure className={styles.figure}>
            <div className={styles.heroPlaceholder}>
              Recipe photo coming soon
            </div>
            <figcaption>Photo credit will appear here.</figcaption>
          </figure>

          <div className={styles.articleText}>
            <p>
              Soft gnocchi, white beans, and kale come together in a
              creamy garlic sauce.
            </p>
            <p>
              This space will introduce the recipe, its creator, and
              any helpful preparation tips.
            </p>
          </div>

          <section
            id="recipe"
            className={styles.recipeSection}
            aria-labelledby="recipe-title"
          >
            <div className={styles.recipeSummary}>
              <div className={styles.recipeImagePlaceholder}>
                Recipe photo coming soon
              </div>

              <h2 id="recipe-title">{title}</h2>

              <div className={styles.summaryBadges}>
                <span>Servings: to come</span>
                <span>Total time: to come</span>
                <span>Prep time: to come</span>
                <span>Cook time: to come</span>
              </div>
            </div>

            <RecipeActions title={title} />

            <p className={styles.previewNotice}>
              Sample layout only. Ingredient quantities and tested
              instructions have not been added yet.
            </p>

            <div className={styles.recipeDetails}>
              <section className={styles.panel}>
                <h3>Ingredients</h3>

                <ul className={styles.checklist}>
                  {ingredients.map((ingredient) => (
                    <li key={ingredient}>
                      <label>
                        <input type="checkbox" />
                        <span>{ingredient}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </section>

              <div className={styles.detailsStack}>
                <section className={styles.panel}>
                  <h3>Tools &amp; utensils</h3>

                  <ul className={styles.checklist}>
                    {["Large saucepan", "Whisk"].map((tool) => (
                      <li key={tool}>
                        <label>
                          <input type="checkbox" />
                          <span>{tool}</span>
                        </label>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className={styles.panel}>
                  <h3>Notes</h3>
                  <p>
                    Add substitutions, storage instructions, and
                    cooking tips here once the recipe is ready.
                  </p>
                </section>
              </div>
            </div>

            <section className={styles.panel}>
              <h3>Instructions</h3>

              <ol className={styles.instructions}>
                {steps.map((step) => (
                  <li key={step.title}>
                    <h4>{step.title}</h4>
                    <p>{step.text}</p>
                  </li>
                ))}
              </ol>
            </section>
          </section>

          <section className={styles.categories}>
            <h2>Categories</h2>
            <Link href="/recipes">Recipes</Link>
          </section>

          <section className={styles.moreRecipes}>
            <h2>More recipes</h2>
            <p>More recipes are on the way.</p>
            <Link href="/recipes">Browse all recipe previews →</Link>
          </section>
        </article>

        <aside className={styles.sidebar} aria-label="Related content">
          {recaptchaKey && (
            <div className={styles.newsletter}>
              <Newsletter recaptchaKey={recaptchaKey} />
            </div>
          )}

          <section className={styles.panel}>
            <h2>Meet the collaborator</h2>
            <p>
              Collaborator information and a logo will appear here
              when confirmed.
            </p>
          </section>

          <section className={styles.panel}>
            <div className={styles.videoPlaceholder}>
              Video coming soon
            </div>
            <h2>Cooking along</h2>
            <p>
              A cooking video can be added here when it is available.
            </p>
          </section>

          <div className={styles.sideAd}>Advertisement space</div>

          <section className={styles.panel}>
            <h2>Explore more recipes</h2>
            <Link href="/recipes">Visit the recipe collection →</Link>
          </section>
        </aside>
      </div>
    </main>
  );
}