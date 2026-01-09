import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router'

const Register = () => {
    const [form,setForm]=useState({})
    const navigate=useNavigate()

    const handlechange=(e)=>{
        setForm({...form,[e.target.name]:e.target.value})
    }
    const handlesubmit=async(e)=>{
        e.preventDefault()
        await axios.post("http://localhost:2300/data/signup",form)
        alert("signup successfully")
        navigate("/")
    }
  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={handlesubmit}>
        <input type="text" name="username" placeholder='username' onChange={handlechange} />
        <input type="email" name="email" placeholder='email'  onChange={handlechange}/>
        <input type="text" name="password" placeholder='password' onChange={handlechange} />
        <input type="submit"/>
      </form>
    </div>
  )
}

export default Register
