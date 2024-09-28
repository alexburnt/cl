import React from "react";
import styles from "./styles.module.css";
const Waves = ({ icon }: { icon: React.ReactNode }) => {
  return (
    <div className={styles.wavesContainer}>
      <div className={`${styles.circle} ${styles.outerCircle}`}></div>
      <div className={`${styles.circle} ${styles.innerCircle}`}></div>
      <div className={styles.iconContainer}>{icon}</div>
    </div>
  );
};

export default Waves;
