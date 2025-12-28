import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import RecipeList from './pages/recipes'
import CommentLists from './pages/comments'
import { Link, Route, Routes, useNavigate } from 'react-router-dom'
import RecipeDetailsPage from './pages/recipe-details'
import NotFoundPage from './pages/not-found'
import Layout from './components/layout'

function App() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>React Routing, Custom Hooks and more</h1>
      <div>
        <Link to={"/recipe-list"}>Alternative way to navigate to recipe list page</Link>
      </div>
      <button onClick={() => navigate("/recipe-list")}>Recipe List</button>
      <button onClick={() => navigate("/comments-list")}>Comments List</button>
      <Routes>
        <Route path='/home' element={<Layout/>} >
          <Route path='recipe-list' element={<RecipeList />}></Route>
          <Route path='comments-list' element={<CommentLists />}></Route>
          <Route path='recipe-list/:id' element={<RecipeDetailsPage />} />
        </Route>
        <Route path='*' element={<NotFoundPage />} />
      </Routes>

    </div>
  )
}

export default App
