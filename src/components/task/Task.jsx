// Import de React
import React from 'react'
// Import des styles locaux du composant Task
import './task.css'
// Import des composants Bootstrap utilisés (Accordion, Button)
import { Accordion, Button } from 'react-bootstrap'
// Import des actions pour supprimer et basculer l'état d'une tâche
import { deleteTask, doneTask } from '../../JS/Actions/toDoAction'
// Import du hook useDispatch pour dispatcher des actions Redux
import { useDispatch } from 'react-redux'
// Import du composant d'édition de tâche
import EditTask from '../editTask/EditTask'
// Composant Task qui reçoit une tâche en props
const Task = ({ task }) => {
  const dispatch = useDispatch();
  return (
    <div>
 < Accordion>
      <Accordion.Item eventKey="0">
        <Accordion.Header>
<h3 style={{textDecoration:task.isDone? "line-through":null}}>
  {task.description}
</h3>
         
         

          </Accordion.Header>
        <Accordion.Body>
          <div>
            <EditTask task={task}/>
            <Button variant="danger" className='mx-1' onClick={() =>dispatch(deleteTask(task.id))}>Delete</Button>
            <Button variant="info" className='mx-1' onClick={() => dispatch(doneTask(task.id))}>
              {task.isDone ? "Undo" : "Done"}
              </Button>
          </div>
        </Accordion.Body>
      </Accordion.Item>
   
    </Accordion>
    </div>
  )
}

export default Task
