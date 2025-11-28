import { useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { editTask } from "../reddux/action";

const EditTask = ({ el }) => {
  const [show, setShow] = useState(false);
  const [newText, setNewText] = useState(el.action);
  const dispatch = useDispatch();

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const handleEdit = (e) => {
    e.preventDefault();
    if (newText.trim() !== "") {
      const editedTask = {
        id: el.id,
        action: newText,
        isDone: el.isDone,
      };
      dispatch(editTask(editedTask));
      handleClose();
    }
  };
  return (
    <div>
      <Button variant="outline" style={{ border: "none" }} onClick={handleShow}>
        <img
          src="https://img.icons8.com/?size=100&id=IQwdXd0kulpV&format=png&color=000000"
          alt=""
          width={"40px"}
          height={"40px"}
        />
      </Button>

      <Modal style={{borderRadius:"20px"}} show={show} onHide={handleClose}>
        <div id="box-edit">
        <Modal.Header style={{marginTop:"30px"}} closeButton>
          <Modal.Title>EDIT</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form
            style={{
              display: "flex",
              justifyContent: "space-evenly",
              alignItems: "center",
            }}
            onSubmit={handleEdit}
          >
            <Form.Control
              style={{ width: "250px" }}
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
            />
            <Button variant="success" type="submit">
              Save changes
            </Button>
            <Button variant="danger" onClick={handleClose}>
              Close
            </Button>
          </Form>
        </Modal.Body>
        </div>
      </Modal>
    </div>
  );
};

export default EditTask;
