// Import de React et du hook (le hook 'use' est importé mais rarement utilisé)
import React, { use } from 'react'
// Import du fichier de styles pour la liste des tâches
import './listTask.css'
// Import du composant Task qui représente une seule tâche
import Task from '../task/Task'
// Import du hook useSelector depuis react-redux pour lire l'état global
import { useSelector } from 'react-redux'
// Import du composant Button depuis react-bootstrap pour les boutons stylés
import { Button } from 'react-bootstrap'
// Déclaration du composant fonctionnel ListTask
const ListTask = () => {
  // Récupère le tableau des tâches depuis le reducer toDoReducer
  const tasks = useSelector((state) => state.toDoReducer.tasksArray)
  // État local pour le filtre : 'All' | 'Done' | 'UnDone'
  const [filter, setFilter] = React.useState('All');
  // Retourne le JSX du composant
  return (
    // Conteneur principal du composant
    <div>
      {/* Conteneur des boutons de filtre */}
      <div>
        {/* Bouton: affiche toutes les tâches (réinitialise le filtre sur 'All') */}
        <Button variant="secondary" size="lg" active className='m-3'onClick={()=>{setFilter('All')}}>All </Button>
        {/* Bouton: affiche uniquement les tâches terminées (filtre 'Done') */}
        <Button variant="info" size="lg" active className='m-3'onClick={()=>{setFilter('Done')}}>Done </Button>
        {/* Bouton: affiche uniquement les tâches non terminées (filtre 'UnDone') */}
        <Button variant="success" size="lg" active className='m-3'onClick={()=>{setFilter('UnDone')}}>UnDone </Button>
      </div>
      {/* Ancienne ligne commentée qui affichait un titre pour la liste */}
           {/* <h1>listTask</h1>  */}
      {/* Rendu conditionnel: si le filtre est 'Done' on affiche les tâches terminées,
          si 'UnDone' on affiche les tâches non terminées, sinon on affiche tout */}
{filter === 'Done' 

      ?tasks.filter((task) => task.isDone).map((task, index) => <Task key={index} task={task} />)
      : filter === 'UnDone' 
      ?tasks.filter((task) => !task.isDone).map((task, index) => <Task key={index} task={task} />)
      :tasks.map((task, index) => <Task key={index} task={task} />)}
    </div>
  )
}

// Export par défaut du composant ListTask
export default ListTask
