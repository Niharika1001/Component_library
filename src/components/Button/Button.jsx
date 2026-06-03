import styles from "./Button.module.css";

function Button({
  variant = "primary",
  size = "medium",
  disabled,
  onClick,
  children,
}) {
  return (
    <button
      className={`${styles.button} ${styles[variant]} ${styles[size]}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;