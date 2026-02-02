import React from 'react'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Login from './Common/Login'
import Register from './Common/Register'
import Navbar from './Common/Navbar'
import Hero from './Allpage/Hero'
import AboutUs from './Allpage/AboutUs'
// import Heroone from './Allpage/Heroone'
import Menu from "./Allpage/Menu"
import Allmenu from "./Allpage/Allmenu"
import Booktable from "./Allpage/Extra"
import ProtectedRoute from './ProtectedRoute'


const App = () => {
  return (
    <>
    <BrowserRouter>
     <Navbar/>
   <Routes>
    <Route path='/' element={<Hero/>}/>
    <Route path='/login' element={<Login/>}/>
    <Route path='/register' element={<Register/>}/>
    <Route path='/aboutus' element={ <AboutUs/> }/>
    <Route path='/menu' element={ <Menu/>}/>
    <Route path='/booktable' element={ <Booktable/> }/> 
       {/* <Route
          path="/menu"
          element={
            <ProtectedRoute>
              <Menu />
            </ProtectedRoute>
          }
        /> */}
        <Route
          path="/allmenu"
          element={
            <ProtectedRoute>
              <Allmenu />
            </ProtectedRoute>
          }
        />
        {/* <Route
          path="/booktable"
          element={
            <ProtectedRoute>
              <Booktable />
            </ProtectedRoute>
          }
        /> */}
    {/* <Route path='/menu' element={ <Menu/> }/>
     <Route path='/allmenu' element={ <Allmenu/> }/>
      <Route path='/booktable' element={ <Booktable/> }/> */}
    
   </Routes>
   </BrowserRouter>
  
    </>
  )
}

export default App
