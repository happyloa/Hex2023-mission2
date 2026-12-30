"use client";

import { useState } from "react";
import styles from "./SingleAccordion.module.css";

export default function SingleAccordion({ title, content }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`${styles["accordion-item"]} ${isOpen ? styles.open : ""}`}>
      <button
        className={styles["accordion-button"]}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        {title}
      </button>
      {isOpen && <div className={styles["accordion-body"]}>{content}</div>}
    </div>
  );
}
