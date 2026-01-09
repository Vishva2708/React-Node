import axios from 'axios'
import React, { useState } from 'react'

const Login = () => {
    const [form,setForm]=useState({})
    
        const handlechange=(e)=>{
            setForm({...form,[e.target.name]:e.target.value})
        }
        const handlesubmit=async(e)=>{
        e.preventDefault()
          const res=  await axios.post("http://localhost:2300/data/login",form)
            localStorage.setItem("token",res.data.token)
            alert("login success")
        }
  return (
    <div>
       <h2>Login</h2>
      <form onSubmit={handlesubmit}>
        <input type="email" name="email" placeholder='email'  onChange={handlechange}/>
        <input type="text" name="password" placeholder='password' onChange={handlechange} />
        <input type="submit"/>
      </form>
    </div>
  )
}

export default Login

