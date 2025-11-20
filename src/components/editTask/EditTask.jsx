import { useState } from 'react';
import { Form } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { useDispatch } from 'react-redux';
import { editTask } from '../../JS/Actions/toDoAction';


function EditTask( {task} ) {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
const [descriptionEdited, setdescriptionEdited] = useState(task.description);
const dispatch = useDispatch();
const handelEditTask = (e) => {
    e.preventDefault();
     //dispatch edit action
    dispatch(editTask(task.id, descriptionEdited));
   
    handleClose();
}
  return (
    <>
      <Button variant="primary" onClick={handleShow}>
        Edit
      </Button>

      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title>Edit Task</Modal.Title>
        </Modal.Header>
         <Form className='row' onSubmit={handelEditTask}>
        <Modal.Body>
         
      <Form.Group className="col-8 m-auto" >
       
        <Form.Control type="text"  required value={descriptionEdited} onChange={(e) => setdescriptionEdited(e.target.value)}/>
        <Form.Text className="text-muted">
       
        </Form.Text>
      </Form.Group>

   
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" type='submit'>Save changes</Button>
        </Modal.Footer>
         </Form>
      </Modal>
    </>
  );
}

export default EditTask;