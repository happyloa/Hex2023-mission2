import styles from "./AiToolsFilter.module.css";
import AiToolsFilterMenu from "./AiToolsFilterMenu";

const filterOptions = [
  { label: "全部", value: "全部" },
  { label: "聊天", value: "#聊天" },
  { label: "影像辨識", value: "#影像辨識" },
  { label: "翻譯", value: "#翻譯" },
  { label: "行銷", value: "#行銷" },
  { label: "客服", value: "#客服" },
  { label: "生產力", value: "#生產力" },
];

export default function AiToolsFilter({
  modelNames,
  activeModel,
  activeTag,
  sortBy,
  onModelFilter,
  onFilter,
  onSort,
}) {
  const [allTypes, ...types] = filterOptions;
  const menuGroups = [
    {
      label: "AI 模型",
      options: ["所有模型", ...modelNames].map((name) => ({ label: name, value: name })),
      activeValue: activeModel,
      onSelect: onModelFilter,
    },
    {
      label: "類型",
      options: [{ ...allTypes, label: "所有類型" }, ...types],
      activeValue: activeTag,
      onSelect: onFilter,
    },
  ];

  return (
    <div className={styles["filter-container"]}>
      <AiToolsFilterMenu groups={menuGroups} />

      <nav className={styles.navigation} aria-label="AI 工具分類">
        <ul>
          {filterOptions.map(({ label, value }) => {
            const isActive = activeTag === value;

            return (
              <li key={value}>
                <button
                  type="button"
                  className={isActive ? styles.active : ""}
                  aria-pressed={isActive}
                  onClick={() => onFilter(value)}
                >
                  {label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <select
        className={styles["dropdown-filter"]}
        aria-label="AI 工具排序"
        value={sortBy}
        onChange={(event) => onSort(event.target.value)}
      >
        <option value="由新到舊">由新到舊</option>
        <option value="由舊到新">由舊到新</option>
      </select>
    </div>
  );
}
