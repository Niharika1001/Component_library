import styles from "./Input.module.css";

function Input({
  label,
  placeholder,
  type = "text",
  error,
  value,
  onChange,
}) {
  return (
    <div className={styles.container}>
      <label>{label}</label>

      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={error ? styles.errorInput : ""}
      />

      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
}

export default Input;