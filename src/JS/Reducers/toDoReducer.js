// Import des constantes d'action depuis le dossier ActionsType
import { ADD_TASK, DELETE_TASK, DONE_TASK, EDIT_TASK } from "../ActionsType/toDoActionType";




// État initial du reducer contenant un tableau de tâches
const initialState = {
    // Tableau des tâches avec quelques exemples par défaut
    tasksArray: [

        {
            // Identifiant unique basé sur la date courante
            id: Date.now(),
            // Description de la tâche
            description: "Aller en salle de sport",
            // Indicateur si la tâche est terminée
            isDone: false
        },
         {
            // Un autre objet tâche avec un id proche
            id: Date.now()-1,
            description: "Faire les courses",
            isDone: false
        },
    ],
};


// Reducer pur pour gérer les actions liées aux tâches
const toDoReducer = (state = initialState,{type, payload}) => {
    // Sélection de l'action
    switch (type) {
        // Ajout d'une nouvelle tâche
        case ADD_TASK: return {
            ...state,
            tasksArray: [...state.tasksArray, payload]
        }
        // Suppression d'une tâche par id
        case DELETE_TASK : return{
            ...state,
            tasksArray: state.tasksArray.filter(task => task.id !== payload)

        }
        // Édition de la description d'une tâche
        case EDIT_TASK : return{
            ...state,
            tasksArray: state.tasksArray.map(task =>
                task.id === payload.id ? { ...task, description: payload.descriptionToEdit } : task
            )
        }
        // Basculer l'état 'isDone' d'une tâche
        case DONE_TASK : return{
            ...state,
            tasksArray: state.tasksArray.map(task =>
                task.id === payload ? { ...task, isDone: !task.isDone } : task
            )
        }
        // Retourner l'état inchangé si l'action n'est pas reconnue
        default:
            return state;
    }
};


// Export par défaut du reducer
export default toDoReducer;