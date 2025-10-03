import styles from "./ProfileCard.module.css";

export default function ProfileCard() {
  return (
    <div className={styles.card}>
      <img src="me.jpg" alt="Profile" className={styles.image} />
      <h2 className={styles.name}>Michelle Capitan</h2>
      <p className={styles.age}>Age: 21</p>
      <p className={styles.description}>Aspiring IT professional and business owner.</p>
    </div>
  );
}
