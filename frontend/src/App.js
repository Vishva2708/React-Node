import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./Comp/Login";
import Register from "./Comp/Register";
// import { Login } from "./Comp/Login";
// import { Register } from "./Comp/Register";
const App = () => {
  return (
    <div>
      <Routes>
        {/* <Route path='/' element={<Login/>}/> */}
        {/* <Route path='/signup' element={<Register/>}/> */}
        <Route path="/" element={<Login/>} />
        <Route path="/signup" element={<Register/>} />
      </Routes>
    </div>
  );
};

export default App;
