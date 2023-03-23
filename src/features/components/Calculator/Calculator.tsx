import React from "react";
import { Display, Operations, DigitalBlock, Equality } from "./Component";
import styles from "./Calculator.module.scss";

const Calculator: React.FC = () => {
  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <Display />
      </div>
      <div className={styles.wrapper}>
        <Operations />
      </div>
      <div className={styles.wrapper}>
        <DigitalBlock />
      </div>
      <div className={styles.wrapper}>
        <Equality />
      </div>
    </div>
  );
};

export default Calculator;
