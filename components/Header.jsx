import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>My Profile</h1>
      <h2 className={styles.subtitle}>Michelle Capitan</h2>
    </header>
  );
}
