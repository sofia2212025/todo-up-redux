import React from "react";
import { useSelector } from "react-redux";
import TodoCard from "./TodoCard";

const TodoList = () => {
  const { tasks, filter } = useSelector((state) => state);
  return (
    <div >
      {filter
        ? tasks
            .filter((el) => el.isDone === false)
            .map((el) => <TodoCard key={el.id} el={el} />)
        : tasks.map((el) => <TodoCard key={el.id} el={el} />)}
    </div>
  );
};

export default TodoList;
