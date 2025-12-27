import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ClassBasedComponent from './components/class-based-component'
import FunctionalComponent from './components/functional-component'
import ProductList from './components/products'
import Users from './components/users'
import ContextButtonComponent from './components/context-concept/button'
import ContextTextComponent from './components/context-concept/text'
import UseReducerExample from './components/use-reducer-example'
import FormComponent from './components/form'
import LoginComponent from './components/login'
import RegisterComponent from './components/register'

function App() {
  const [count, setCount] = useState(0)
  const dummyProductData = ['Apple Watch','MacBook','IPad']
  return (
    <div>
      <h1>ReactJs Concepts 2024</h1>
      {/* <ClassBasedComponent/> */}
      {/* <FunctionalComponent/> */}
      {/* <ProductList name = 'dev' city='delhi' dummyProductData = {dummyProductData}/> */}
      {/* <Users/> */}
      {/* <ContextButtonComponent/>
      <ContextTextComponent/> */}
      {/* <UseReducerExample/> */}
      {/* <FormComponent/> */}
      <div style={{ display: "flex", gap: "20px" }}>
        <LoginComponent />
        <RegisterComponent />
      </div>
    </div>
  )
}

export default App
