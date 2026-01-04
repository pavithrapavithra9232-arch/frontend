import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Muicard from './components/Muicard'
import Form from './components/Form'
import View from './pages/View'
import Card from './components/Card'
import Table from './components/DenseTable'
import FloatButton from'./components/FloatButton'
import Edit from './pages/Edit'

import { ToastContainer, toast } from 'react-toastify';

import './App.css'
import{BrowserRouter,Routes,Route} from 'react-router-dom'
import Tab from '@mui/material/Tab'
import Add from './pages/Add'

function App() {
  const [count, setCount] = useState(0)
   return (
    
    
    <div> 
       <ToastContainer />
<BrowserRouter>
<Routes>
 
  
  <Route path="/Add" element={<Add/>}/>
  {/* <Route path="/Muicard" element={<Muicard/>}/> */}
  {/* <Route path="/Card" element={<Card/>}/> */}
  {/* <Route path="/FloatButton" element={<FloatButton/>}/> */}
  <Route path="/" element={<View/>}/>
  <Route path="/DenseTable" element={<Table/>}/>
  <Route path="/edit/:id" element={<Edit/>}/>
  
</Routes>
</BrowserRouter>
</div>

  )
}

export default App
