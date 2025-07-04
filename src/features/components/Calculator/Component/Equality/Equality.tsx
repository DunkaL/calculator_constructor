import React from "react";
import { Button } from "../../../../elements";
import { useDispatch } from "react-redux";
import { getResult } from "../../../../../app/redux/slise/calculatorSlice";
import styles from "./Equality.module.scss";

const Equality: React.FC = () => {
  const dispatch = useDispatch();

  return (
    <div className={styles.wrapper}>
      <Button
        color="primary"
        classes={styles.button}
        title="="
        active
        click={() => dispatch(getResult())}
      />
    </div>
  );
};

export default Equality;
