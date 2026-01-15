import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import RecipeList from './pages/recipes'
import CommentLists from './pages/comments'
import { Link, Route, Routes, useNavigate, useRoutes } from 'react-router-dom'
import RecipeDetailsPage from './pages/recipe-details'
import NotFoundPage from './pages/not-found'
import Layout from './components/layout'
import ReactHookFormExamplePage from './pages/react-hook-form-example'
import Hooks from './pages/hooks'
import UseMemoExample from './pages/useMemo'
import UseCallbackExample from './pages/useCallback'

function CustomRoutes() {
  const element = useRoutes([
    {
      path: "/home",
      element: <Layout />,
      children: [
        {
          path: "recipe-list",
          element: <RecipeList />,
        },
        { path: "comments-list", element: <CommentLists /> },
        { path: "recipe-list/:id", element: <RecipeDetailsPage /> },
      ],
    },
    {
      path: "*",
      element: <NotFoundPage />,
    },
    {
      path: "/react-hook-form",
      element: <ReactHookFormExamplePage />,
    },
    {
      path: "/hooks",
      element: <Hooks />,
    },
    {
      path: "/memo",
      element: <UseMemoExample />,
    },
    {
      path: "/callback",
      element: <UseCallbackExample />,
    },
    // {
    //   path: "/react-hook-form",
    //   element: <ReactHookFormExamplePage />,
    // },
    // {
    //   path: "/hooks",
    //   element: <Hooks />,
    // },
    // {
    //   path: "/callback",
    //   element: <UseCallbackExample />,
    // },
    // {
    //   path: "/memo",
    //   element: <UseMemoExample />,
    // },
    // {
    //   path: "/react-query-demo",
    //   element: <ReactQueryDemo />,
    // },
  ]);

  return element;
}


function App() {
  const navigate = useNavigate();

  return (
    <div>
      {/* <h1>React Routing, Custom Hooks and more</h1> */}
      {/* <div>
        <Link to={"/recipe-list"}>Alternative way to navigate to recipe list page</Link>
      </div>
      <button onClick={() => navigate("/home/recipe-list")}>Recipe List</button>
      <button onClick={() => navigate("/home/comments-list")}>Comments List</button> */}
      {/* <Routes>
        <Route path='/home' element={<Layout/>} >
          <Route path='recipe-list' element={<RecipeList />}></Route>
          <Route path='comments-list' element={<CommentLists />}></Route>
          <Route path='recipe-list/:id' element={<RecipeDetailsPage />} />
        </Route>
        <Route path='*' element={<NotFoundPage />} />
      </Routes> */}
      <CustomRoutes />
    </div>
  )
}

export default App
