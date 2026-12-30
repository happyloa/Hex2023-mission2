"use client";

import Image from "next/image";

import Link from "next/link";
import styles from "./Footer.module.css";
import SocialLinks from "@/components/ui/SocialLinks";
import { navLinks } from "@/data/navLinks";

export default function Footer() {
  return (
    <footer className={styles.padding}>
      <section className={styles.container}>
        <nav className={styles["footer-nav"]} aria-label="頁尾導覽">
          <div className={styles["links-wrapper"]}>
            {navLinks.map(({ href, label }) => (
              <Link key={href} href={href}>
                <span className={styles["link-underlined"]}>{label}</span>
              </Link>
            ))}
          </div>
          <Link href="/" className={styles["site-logo"]}>
            <Image
              width={245}
              height={40}
              unoptimized
              src="/image/logo.webp"
              alt="AI 工具王網站標誌"
            />
          </Link>
        </nav>
      </section>
      <section className={styles["site-infos"]}>
        <p>AI工具王 © 2023</p>
        <SocialLinks className={styles["social-links"]} />
        <button
          onClick={() => {
            const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
          }}
          className={styles["back-to-top"]}
          type="button"
        >
          Back to top
          <Image
            width={16}
            height={16}
            unoptimized
            src="/image/icons/arrow upward.webp"
            alt=""
          />
        </button>
      </section>
    </footer>
  );
}
