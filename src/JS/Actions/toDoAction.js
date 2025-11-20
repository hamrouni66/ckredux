import { ADD_TASK, DELETE_TASK, DONE_TASK, EDIT_TASK } from '../ActionsType/toDoActionType';

export const addTask = (newTask) => {
    return {
        type: ADD_TASK,
        payload: newTask
    }
}

export const deleteTask=(id)=> { 

    return {
        type: DELETE_TASK,
        payload: id
    }
     
}
 export const editTask=(id,descriptionToEdit)=> { 

    return {
        type: EDIT_TASK,
        payload: { id, descriptionToEdit }
    } 
}
export const doneTask=(id)=> { 

    return {
        type: DONE_TASK,
        payload: id
    } 
}