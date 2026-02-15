import React from "react";
import Home from "./assets/Home";
import { Route, Routes } from "react-router-dom";
import Courses from "./course/Courses";
import Signup from "./Signup";
import Contact from "./course/Contact";
 const App=()=> {
  return(<div>
   {/* <Home/>
    <Course/> */}
     <Routes>

        <Route path='/' element={<Home/>}></Route>
        <Route path='/course' element={<Courses/>}></Route>
        <Route path='/about' ></Route>
        <Route path='/signup' element={<Signup/>}></Route>
        <Route path='/contact' element={<Contact/>}></Route>
        </Routes>
  </div>)
}
export default App;

