import { Route, BrowserRouter, Routes, Navigate } from 'react-router'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Register from './pages/Register'


import { useEffect, useState } from 'react'
import { authFirebase } from './firebase'

function App() {

  const [user, setUser] = useState("")  //de aqui viene la variable user q estamos suando mas abajo

  useEffect(() => {
      authFirebase.onAuthStateChanged((userFirebase)=>{setUser(userFirebase)})
  }, [])
  


  return (
    <>
      <BrowserRouter>
              <Routes>
                <Route index  element={<Landing  />} />

                <Route path="/dashboard" element={user ? <Dashboard user={user}/> : <Navigate to="/login"/> } />  //esta es la forma de pasar la informaicon entre componente padre a hijo mediante las props

                <Route path="/login" element={user ? <Navigate to="/dashboard"/> : <Login />} />
                
                
                <Route path="/registro" element={user ? <Navigate to="/dashboard"/>: <Register />} />


              </Routes>
      </BrowserRouter>
    </>
  )
}

export default App