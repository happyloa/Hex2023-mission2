import Image from "next/image";
import Link from "next/link";
import styles from "./StartUsingBtn.module.css";

export default function StartUsingBtn({ withIcon = false }) {
  return (
    <Link href="/pricing" className={`${styles.button} ${withIcon ? styles["with-icon"] : ""}`}>
      開始使用
      {withIcon && (
        <Image
          width={24}
          height={24}
          unoptimized
          src="/image/icons/call made.webp"
          alt=""
          className={styles.icon}
        />
      )}
    </Link>
  );
}
