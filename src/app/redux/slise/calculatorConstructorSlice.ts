import { createSlice, PayloadAction } from "@reduxjs/toolkit";
// import { RootState } from "../store";
import { CalculatorElement } from "../../types";

const initialState = {
  palette: [
    { type: "Display" },
    { type: "Operations" },
    { type: "DigitalBlock" },
    { type: "Equality" }
  ] as CalculatorElement[],
  canvas: [{ type: "Display" }, { type: "DigitalBlock" }] as CalculatorElement[]
};

export const calculatorConstructorSlice = createSlice({
  name: "calculatorConstructor",
  initialState,
  reducers: {
    setCanvas: (state, action: PayloadAction<CalculatorElement[]>) => {
      state.canvas = action.payload;
    }
  }
});

export const { setCanvas } = calculatorConstructorSlice.actions;

// export const getCalculatorConstructorPalette = (state: RootState) =>
//   state.calculatorConstructor.palette;
// export const getCalculatorConstructorCanvas = (state: RootState) =>
//   state.calculatorConstructor.canvas;

export default calculatorConstructorSlice.reducer;
