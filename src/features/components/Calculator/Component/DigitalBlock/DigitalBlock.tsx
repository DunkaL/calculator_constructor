import React from "react";
import { Button } from "../../../../elements";
import styles from "./DigitalBlock.module.scss";

const DigitalBlock: React.FC = () => {
  return (
    <div className={styles.wrapper}>
      <Button title="7" />
      <Button title="8" />
      <Button title="9" />
      <Button title="4" />
      <Button title="5" />
      <Button title="6" />
      <Button title="1" />
      <Button title="2" />
      <Button title="3" />
      <Button title="0" />
      <Button title="," />
    </div>
  );
};

export default DigitalBlock;
