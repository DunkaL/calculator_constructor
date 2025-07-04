import React from "react";
import { Button } from "../../../../elements";
import { useDispatch } from "react-redux";
import { setNumber } from "../../../../../app/redux/slise/calculatorSlice";
import styles from "./DigitalBlock.module.scss";

const DigitalBlock: React.FC = () => {
  const dispatch = useDispatch();

  return (
    <div className={styles.wrapper}>
      <Button title="7" active click={() => dispatch(setNumber("7"))} />
      <Button title="8" active click={() => dispatch(setNumber("8"))} />
      <Button title="9" active click={() => dispatch(setNumber("9"))} />
      <Button title="4" active click={() => dispatch(setNumber("4"))} />
      <Button title="5" active click={() => dispatch(setNumber("5"))} />
      <Button title="6" active click={() => dispatch(setNumber("6"))} />
      <Button title="1" active click={() => dispatch(setNumber("1"))} />
      <Button title="2" active click={() => dispatch(setNumber("2"))} />
      <Button title="3" active click={() => dispatch(setNumber("3"))} />
      <Button title="0" active click={() => dispatch(setNumber("0"))} />
      <Button title="," active click={() => dispatch(setNumber(","))} />
    </div>
  );
};

export default DigitalBlock;
