import React from "react";
import EditTask from "./EditTask";
import { useDispatch } from "react-redux";
import { compTask, deletTask } from "../reddux/action";
import { Button } from "react-bootstrap";

const TodoCard = ({ el }) => {
  const dispatch = useDispatch();
  return (
    <div
      className="form-box"
      style={{
        display: "flex",
        justifyContent: "space-evenly",
        alignItems: "center",
        width: "600px",
        height: "70px",

        border: "1px solid black",
        borderRadius: "50px",
        margin: "30px",
      }}
    >
      <h2
        id={el.isDone ? "comp" : "uncomp"}
        style={{ fontFamily: "italc", width: "200px" }}
      >
        {el.action}
      </h2>
      <div
        style={{
          display: "flex",
          justifyContent: "space-evenly",
          alignItems: "center",
          marginRight: "5px",
        }}
      >
        <Button
          variant="outline"
          style={{
            border: "none",
          }}
          onClick={() => dispatch(deletTask(el.id))}
        >
          <img
            src="https://img.icons8.com/?size=100&id=P46lrVvs4kgI&format=png&color=000000"
            alt=""
            width={"40px"}
            height={"40px"}
          />
        </Button>
        <Button
          variant="outline"
          style={{ border: "none" }}
          onClick={() => dispatch(compTask(el.id))}
        >
          <img
            src="https://img.icons8.com/?size=100&id=Wm9eFrq6HvkE&format=png&color=000000"
            alt=""
            width={"40px"}
            height={"40px"}
          />
          {/* {el.isDone ? "Undo" : "Complete"}  */}
        </Button>
        <EditTask el={el} />
      </div>
    </div>
  );
};

export default TodoCard;
