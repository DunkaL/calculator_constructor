import React, { useState } from "react";
import { Palette, Canvas, Calculator } from "./components";
import { Toggle } from "./elements";
import styles from "./App.module.scss";

const App: React.FC = () => {
  const [toggle, setToggle] = useState(true);

  return (
    <div className={styles.container}>
      <div className={styles.Toggle}>
        <Toggle state={toggle} setState={setToggle} />
      </div>
      {!toggle ? (
        <div className={styles.Constructor}>
          <Palette />
          <Canvas />
        </div>
      ) : (
        <div className={styles.Runtime}>
          <Calculator />
        </div>
      )}
    </div>
  );
};

export default App;
