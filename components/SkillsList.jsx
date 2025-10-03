import styles from "./SkillsList.module.css";

export default function SkillsList() {
  return (
    <div className={styles.skills}>
      <h3 className={styles.title}>Skills</h3>
      <ul className={styles.list}>
        <li className={styles.listItem}>JavaScript</li>
        <li className={styles.listItem}>React</li>
        <li className={styles.listItem}>Next.js</li>
      </ul>
    </div>
  );
}
