import React from 'react'
import { BrowserRouter as ReactRouter, Routes, Route } from "react-router-dom"
import Navbar from './components/Navbar'
import Product from './pages/Product'
import Login from './pages/Login'
import Register from './pages/Register'
import { AuthProvider } from './context/Auth_context'

function App() {

  return (
    <AuthProvider>

  
      <ReactRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Product />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={ <Register/> } />
        </Routes>
      </ReactRouter>
    
    </AuthProvider>
  )

}

export default App
