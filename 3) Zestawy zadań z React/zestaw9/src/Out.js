import React from 'react';
import { useSelector } from 'react-redux';
import {
  selectValue,
  selectTest,
} from './app/taskReducerSlice';

export default function Out() {
  const task1 = useSelector(selectValue);
  const task1Text = useSelector(selectTest);

  return (
    <div>
      <hr />
      <h2>Task 1</h2>
      <p>{task1}</p>
      <h2>Text</h2>
      <p>{task1Text}</p>
    </div>
  );
}
