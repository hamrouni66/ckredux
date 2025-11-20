// Import de la bibliothèque React
import React from 'react'
// Import des styles globaux de l'application
import './App.css'
// Import du composant pour ajouter une tâche
import AddTask from './components/addTask/AddTask'
// Import du composant qui affiche la liste des tâches
import ListTasks from './components/listTask/ListTask'
// Définition du composant principal App
function App() {
  // Rendu JSX du composant App
  return (
    <>
      {/* Titre principal de l'application */}
      <h1>TO DO LIST REDUX</h1>
      {/* Composant pour ajouter une nouvelle tâche */}
      <AddTask />
      {/* Composant pour afficher toutes les tâches */}
      <ListTasks />
    </>
  )
}

// Export par défaut du composant App
export default App
