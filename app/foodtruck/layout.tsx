// This file overrides the global styling and removes the bodywrap from the Food Truck Tracker page

import styles from "./layout.module.css"

export default function FoodTruckLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        {children}
      </div>
    </div>
  );
}