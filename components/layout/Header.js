import Image from "next/image";
import Link from "next/link";
import styles from "./Header.module.css";
import MobileNav from "./MobileNav";
import { navLinks } from "@/data/navLinks";

export default function Header() {
  return (
    <header className={styles.container}>
      <div className={styles.wrapper}>
        <Link href="/">
          <Image
            width={245}
            height={40}
            unoptimized
            src="/image/logo.webp"
            className={styles["site-logo"]}
            alt="AI 工具王網站標誌"
          />
        </Link>
        <nav className={styles["desktop-nav"]} aria-label="主要導覽">
          {navLinks.map(({ href, label }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <MobileNav />
      </div>
    </header>
  );
}
