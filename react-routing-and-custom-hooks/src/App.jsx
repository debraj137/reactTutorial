import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import RecipeList from './pages/recipes'
import CommentLists from './pages/comments'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h1>React Routing, Custom Hooks and more</h1>
      <RecipeList/>
      <CommentLists/>
    </div>
  )
}

export default App
