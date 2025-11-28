import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask, filterTask } from "../reddux/action";
import { Button, Form } from "react-bootstrap";

const AddTask = () => {
  const [text, setText] = useState("");
  const { filter } = useSelector((state) => state);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    const newTask = {
      id: Math.random(),
      action: text,
      isDone: false,
    };
    text.trim() === ""
      ? alert("please fill the input")
      : dispatch(addTask(newTask));
    setText("");
  };
  return (
    <div>
      <h1
        id="title"
        style={{ fontFamily: "	Lucida Handwriting", fontSize: "50px" }}
      >
        TODO LIST
      </h1>
      <Form
        id="form-add"
        style={{
          display: "flex",
          justifyContent: "space-evenly",
          alignItems: "center",
          marginTop: "30px",
        }}
        action=""
        onSubmit={handleSubmit}
      >
        <Form.Control
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{ width: "300px" }}
        />
        <Button variant="outline" type="submit" style={{ border: "none" }}>
          <img
            src="https://img.icons8.com/?size=100&id=102544&format=png&color=000000"
            alt=""
            width={"40px"}
            height={"40px"}
          />
        </Button>
      </Form>

      <Button
        id="button-filter"
        variant="secondary"
        style={{ marginTop: "30px", width: "150px" }}
        onClick={() => dispatch(filterTask())}
      >
        <span style={{ fontSize: "20px", marginRight: "25px" }}>Filter</span>
        <img
          src="https://img.icons8.com/?size=100&id=sYBmCL26gfhP&format=png&color=000000"
          alt=""
          width={"30px"}
          height={"30px"}
        />
        {/* {filter ? "Show All" : "Show Uncompleted"} */}
      </Button>
    </div>
  );
};

export default AddTask;
