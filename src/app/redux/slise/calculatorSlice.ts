import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store";

const initialState = {
  firstNumber: "0",
  secontNumber: "",
  operation: "",
  finish: 0
};

const count = (firstNumber: string, operation: string, secontNumber: string) => {
  let res = 0;
  firstNumber = firstNumber.replace(/,/g, ".");
  secontNumber = secontNumber.replace(/,/g, ".");

  switch (operation) {
    case "/":
      res = +firstNumber / +secontNumber;
      break;
    case "x":
      res = +firstNumber * +secontNumber;
      break;
    case "-":
      res = +firstNumber - +secontNumber;
      break;
    case "+":
      res = +firstNumber + +secontNumber;
      break;
  }

  return String(Math.round(res * 1000) / 1000).replace(/\./g, ",");
};

export const calculatorSlice = createSlice({
  name: "calculator",
  initialState,
  reducers: {
    setNumber: (state, action: PayloadAction<string>) => {
      if (state.finish == 1 || state.finish == 2) {
        if (state.operation && state.secontNumber && state.finish == 2) {
          state.firstNumber += action.payload;
          return;
        }
        state.firstNumber = action.payload == "," ? "0" + action.payload : action.payload;
        state.finish = 2;
        return;
      }

      if (!state.operation) {
        if (action.payload == "," && state.firstNumber.indexOf(",") != -1) {
          return;
        }

        if (state.firstNumber == "0") {
          state.firstNumber = action.payload == "," ? "0" + action.payload : action.payload;
          return;
        }
        state.firstNumber += action.payload;
      } else {
        if (action.payload == "," && state.secontNumber.indexOf(",") != -1) {
          return;
        }

        if (state.secontNumber == "") {
          state.secontNumber = action.payload == "," ? "0" + action.payload : action.payload;
          return;
        }
        state.secontNumber += action.payload;
      }
    },
    setOperation: (state, action: PayloadAction<string>) => {
      if (state.secontNumber && state.finish == 0) {
        state.firstNumber = count(state.firstNumber, state.operation, state.secontNumber);
      }

      state.finish = 0;
      state.secontNumber = "";
      state.operation = action.payload;
    },
    getResult: (state) => {
      if (!state.operation) {
        return;
      }

      if (!state.secontNumber) {
        state.secontNumber = state.firstNumber;
      }

      state.firstNumber = count(state.firstNumber, state.operation, state.secontNumber);
      state.finish = 1;
    }
  }
});

export const { setNumber, setOperation, getResult } = calculatorSlice.actions;

export const getCalculator = (state: RootState) => state.calculator;

export default calculatorSlice.reducer;
