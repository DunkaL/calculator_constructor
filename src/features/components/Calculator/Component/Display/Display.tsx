import React from "react";
import { useSelector } from "react-redux";
import { getCalculator } from "../../../../../app/redux/slise/calculatorSlice";
import styles from "./Display.module.scss";

const Display: React.FC = () => {
  const { firstNumber, secontNumber, operation } = useSelector(getCalculator);

  return (
    <div className={styles.wrapper}>
      <div className={styles.count}>
        &nbsp;{firstNumber} {operation} {secontNumber}
      </div>
    </div>
  );
};

export default Display;
