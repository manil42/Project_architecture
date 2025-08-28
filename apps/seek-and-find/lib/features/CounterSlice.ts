// CounterSlice.ts
"use client";

import { createSlice, type PayloadAction, type Slice } from "@reduxjs/toolkit";

export interface CounterState {
  value: number;
}

const initialState: CounterState = {
  value: 0,
};

export const CounterSlice: Slice<CounterState> = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment: (state, action: PayloadAction<number | undefined>) => {
      const incrementBy = action.payload !== undefined ? action.payload : 1;
      state.value += incrementBy;
    },
    decrement: (state, action: PayloadAction<number | undefined>) => {
      const incrementBy = action.payload !== undefined ? action.payload : 1;
      state.value -= incrementBy;
    },
    resetState: (state) => {
      state.value = 0;
    },
  },
});

// 👇 export actions (named)
export const { increment, decrement, resetState } = CounterSlice.actions;

// 👇 export reducer (default)
export default CounterSlice.reducer;
