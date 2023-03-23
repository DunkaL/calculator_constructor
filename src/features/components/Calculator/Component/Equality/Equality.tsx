import React from "react";
import { Button } from "../../../../elements";
import styles from "./Equality.module.scss";

const Equality: React.FC = () => {
  return (
    <div className={styles.wrapper}>
      <Button color="primary" classes={styles.button} title="=" />
    </div>
  );
};

export default Equality;
