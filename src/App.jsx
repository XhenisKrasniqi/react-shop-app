import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import LogIn from './pages/LogIn'
import Register from './pages/Register'
import Products from './pages/Products'
import Card from './pages/Cart'
import NotFounded from './pages/NotFounded'
import NavBar from './components/NavBar'


function App() {


  return (
    <div className='flex min-h-screen flex-col bg-slate-50 text-slate-900'>
      <NavBar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<LogIn />} />
        <Route path='/register' element={<Register />} />
        <Route path='/products' element={<Products />} />
        <Route path='/card' element={<Card />} />
        <Route path='*' element={<NotFounded />} />
      </Routes>
    </div>
  )
}

export default App
