import React from "react";
import styles from "./styles.module.css";
const Waves = ({
  icon,
  children,
}: {
  icon?: React.ReactNode;
  children?: React.ReactNode;
}) => {
  return (
    <div className={styles.wavesContainer}>
      <div className={`${styles.circle} ${styles.outerCircle}`}></div>
      <div className={`${styles.circle} ${styles.innerCircle}`}></div>
      {!!icon && <div className={styles.iconContainer}>{icon}</div>}
      {children}
    </div>
  );
};

export default Waves;
