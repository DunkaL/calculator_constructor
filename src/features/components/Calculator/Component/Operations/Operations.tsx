import React from "react";
import { Button } from "../../../../elements";
import { useDispatch } from "react-redux";
import { setOperation } from "../../../../../app/redux/slise/calculatorSlice";
import styles from "./Operations.module.scss";

const Operations: React.FC = () => {
  const dispatch = useDispatch();

  return (
    <div className={styles.wrapper}>
      <Button title="/" active click={() => dispatch(setOperation("/"))} />
      <Button title="x" active click={() => dispatch(setOperation("x"))} />
      <Button title="-" active click={() => dispatch(setOperation("-"))} />
      <Button title="+" active click={() => dispatch(setOperation("+"))} />
    </div>
  );
};

export default Operations;
