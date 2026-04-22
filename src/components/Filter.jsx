import styles from "./Filter.module.css";

const PRIORITIES = ["All", "High", "Medium", "Low"];

const Filter = ({ activeFilter, onFilterChange }) => {
  return (
    <div className={styles.filterWrapper}>
      <span className={styles.label}>Filter by Priority:</span>
      <div className={styles.btnGroup}>
        {PRIORITIES.map((p) => (
          <button
            key={p}
            className={`${styles.filterBtn} ${activeFilter === p ? styles[`active${p}`] || styles.activeAll : ""}`}
            onClick={() => onFilterChange(p)}
          >
            {p !== "All" && <span className={`${styles.dot} ${styles[`dot${p}`]}`} />}
            {p}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Filter;
