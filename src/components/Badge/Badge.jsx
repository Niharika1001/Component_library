import styles from "./Badge.module.css";

function Badge({ text, color = "green", size = "medium" }) {
  return (
    <span
      className={`${styles.badge} ${styles[size]}`}
      style={{ backgroundColor: color }}
    >
      {text}
    </span>
  );
}

export default Badge;