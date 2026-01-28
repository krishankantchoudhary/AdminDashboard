
import Login from './pages/Login'
import Users from './pages/Users'
import About from './pages/About'
import Dashboard from './pages/Dashboard'
import { Routes,Route } from 'react-router-dom'
import Home from './pages/Home'
import Products from './pages/Products'
import Orders from './pages/Orders'

import './App.css'
import ProtectedRoute from './components/ProtectedRoute'

const App=()=> {
  

  return (
    <>
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>}>
           <Route path="home" element={<Home/>}/>
           <Route path="users" element={<Users/>}/>
           <Route path="about" element={<About/>}/>
           <Route path="products" element={<Products/>}/>
           <Route path="orders" element={<Orders/>}/>
        </Route>
       
      </Routes>
    </>
  )
}

export default App
