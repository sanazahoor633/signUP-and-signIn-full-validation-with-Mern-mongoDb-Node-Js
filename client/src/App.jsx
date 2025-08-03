import React from 'react'
import { Route, Routes } from 'react-router-dom'
import SignInPage from './pages/SignInPage'
import Login from './pages/Login'
import { ToastContainer } from 'react-toastify'
import Validation from './pages/Validation'

const App = () => {
  return (
    <div>
      <ToastContainer/>
      
      <Routes>
        <Route  path='/' element={<SignInPage/> }  />
          <Route  path='/login' element={<Login/> }  />
      </Routes>
    </div>
  )
}

export default App
