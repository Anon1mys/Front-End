import { createSlice } from '@reduxjs/toolkit';

export const taskReducerSlice = createSlice({
  name: 'taskReducer',
  initialState: {
    value: 0,
    text: 'privet'
  },
  reducers: {
    add: (state, data) => {
      state.value += +data.payload;
    },
    minus: (state, data) => {
      state.value -= +data.payload;
    },
    multi: (state, data) => {
      state.value *= +data.payload;
    },
    division: (state, data) => {
      const num = +data.payload;
      state.value = num !== 0 ? state.value / num : state.value;
    },
    addText: (state, data) => {
      state.text += data.payload;
    }
  },
});

export const { add, minus, multi, division, addText } =
  taskReducerSlice.actions;

export const selectValue = state =>
  state.taskReducer.value;

export const selectTest = state =>
  state.taskReducer.text;

export default taskReducerSlice.reducer;
