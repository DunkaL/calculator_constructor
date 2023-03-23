import React from "react";
import styles from "./Display.module.scss";

const Display: React.FC = () => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.count}>0</div>
    </div>
  );
};

export default Display;
