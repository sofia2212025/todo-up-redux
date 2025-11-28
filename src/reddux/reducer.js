import {
  ADD_TASK,
  COMPLETE_TASK,
  DELETE_TASK,
  EDIT_TASK,
  FILTER_TASK,
} from "./actionTypes";

const intialState = {
  tasks: [
    { id: Math.random(), action: "learn React", isDone: true },
    { id: Math.random(), action: "learn Props", isDone: true },
    { id: Math.random(), action: "learn Python", isDone: false },
  ],

  filter: false,
};

const reducer = (state = intialState, { type, payload }) => {
  switch (type) {
    case DELETE_TASK:
      return { ...state, tasks: state.tasks.filter((el) => el.id !== payload) };

    case COMPLETE_TASK:
      return {
        ...state,
        tasks: state.tasks.map((el) =>
          el.id === payload ? { ...el, isDone: !el.isDone } : el
        ),
      };
    case FILTER_TASK:
      return { ...state, filter: !state.filter };
    case ADD_TASK:
      return { ...state, tasks: [...state.tasks, payload] };
    case EDIT_TASK:
      return {
        ...state,
        tasks: state.tasks.map((el) => (el.id === payload.id ? payload : el)),
      };
    default:
      return state;
  }
};

export default reducer;
