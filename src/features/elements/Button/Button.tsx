import React from "react";
import cs from "classnames";
import styles from "./Button.module.scss";

interface Props {
  title: string;
  color?: "outlineLight" | "primary";
  classes?: string;
  active?: boolean;
}

const Button: React.FC<Props> = ({ title, color = "outlineLight", classes, active }) => {
  return (
    <button className={cs(styles.button, styles[color], classes, { [styles.hover]: active })}>
      {title}
    </button>
  );
};

export default Button;
