import styles from "./Card.module.css";

function Card({ title, children, footer }) {
  return (
    <div className={styles.card}>
      <h2>{title}</h2>

      <div>{children}</div>

      {footer && <div className={styles.footer}>{footer}</div>}
    </div>
  );
}

export default Card;