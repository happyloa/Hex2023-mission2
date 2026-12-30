import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import styles from "./AiToolsFilterMenu.module.css";

export default function AiToolsFilterMenu({ groups }) {
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const menuId = useId();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnOutsideClick = (event) => {
      if (!containerRef.current.contains(event.target)) setIsOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      triggerRef.current.focus();
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  // 每組的第一個選項是「所有…」，不算入已選條件
  const selectedLabels = groups
    .flatMap(({ options, activeValue }) =>
      options.slice(1).filter(({ value }) => value === activeValue),
    )
    .map(({ label }) => label);
  const selectedText = selectedLabels.join("、");

  return (
    <div
      ref={containerRef}
      className={styles.container}
      onBlur={({ relatedTarget }) => {
        if (relatedTarget && !containerRef.current.contains(relatedTarget)) setIsOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        aria-label={selectedText ? `篩選：${selectedText}` : "篩選"}
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        onClick={() => setIsOpen(!isOpen)}
      >
        {selectedText ? (
          <>
            <span className={styles.selected}>
              {selectedText}
              <span className={styles["active-icon"]}>
                <Image src="/image/icons/filter.svg" width={16} height={16} alt="" />
              </span>
            </span>
            <span className={styles.summary}>
              篩選
              <span className={styles.count}>{selectedLabels.length}</span>
            </span>
          </>
        ) : (
          <>
            篩選
            <Image src="/image/icons/filter.svg" width={16} height={16} alt="" />
          </>
        )}
      </button>

      {isOpen && (
        <div id={menuId} className={styles.menu}>
          {groups.map(({ label, options, activeValue, onSelect }) => (
            <div key={label} className={styles.group} role="group" aria-label={label}>
              <p>{label}</p>
              <ul>
                {options.map((option, index) => {
                  const isActive = option.value === activeValue;

                  return (
                    <li key={option.value}>
                      <button
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => onSelect(option.value)}
                      >
                        {option.label}
                        {isActive && index > 0 && (
                          <Image src="/image/icons/check.svg" width={16} height={16} alt="" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
