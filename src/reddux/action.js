import {
  ADD_TASK,
  COMPLETE_TASK,
  DELETE_TASK,
  EDIT_TASK,
  FILTER_TASK,
} from "./actionTypes";

export const deletTask = (TaskId) => {
  return {
    type: DELETE_TASK,
    payload: TaskId,
  };
};

export const compTask = (id) => {
  return {
    type: COMPLETE_TASK,
    payload: id,
  };
};

export const filterTask = () => {
  return {
    type: FILTER_TASK,
  };
};

export const addTask = (newTask) => {
  return {
    type: ADD_TASK,
    payload: newTask,
  };
};

export const editTask = (editedTask) => {
  return {
    type: EDIT_TASK,
    payload: editedTask,
  };
};
