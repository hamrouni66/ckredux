import React, { useState } from 'react'
import './addTask.css'
import { Button, Form } from 'react-bootstrap'
import { useDispatch } from 'react-redux'
import { addTask } from '../../JS/Actions/toDoAction'
const AddTask = () => {
  const[newDescription,setNewDescription]=useState("");

  const dispatch=useDispatch();

  const handleAddTask=(e)=>{
    e.preventDefault();
    dispatch(addTask({
      id:Date.now(),
      description:newDescription.trim(),
      isDone:false}));
  }
  return (
    <div>
      

    <Form className='row' onSubmit={handleAddTask}>
      <Form.Group className="mb-3 col-8" >
       
        <Form.Control type="text" placeholder="description of your task"
        value={newDescription} onChange={(e) => setNewDescription(e.target.value)} 
        required/>
        <Form.Text className="text-muted">
        
        </Form.Text>
      </Form.Group>

      <Button className='col-4' variant="success" type="submit" style={{width:"100px",height:"35px"}}>
        Submit
      </Button>
    </Form>

    </div>
  )
}

export default AddTask
