import {BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import Databoard from './pages/databoard'
import Login from './pages/login'
import Register from './pages/register'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path='/databoard' element={<Databoard></Databoard>}></Route>
        <Route path='/login' element={<Login></Login>}></Route>
        <Route path='/register' element={<Register></Register>}/>
      </Routes>
    </BrowserRouter>
    
  )
}

export default App
