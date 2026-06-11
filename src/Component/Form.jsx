import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import {v4 as uuidv4} from "uuid"

function Form() {
    const[name,setName]=useState("");
    const[age,setAge]=useState("");
    const[email,setEmail]=useState("");

    const handleSubmit=(e)=>{
        e.preventDefault();

        let obj={
            id:uuidv4(),
            name,
            age,
            email,
           
        }
        console.log(obj);

        fetch("http://localhost:3000/obj",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(obj)
        })
        .then((res)=>res.json())
        .then((data)=>{
            console.log(data);
        })
        .catch((err)=>{
            console.log(err);
            
        })
        
    }
  return (
    <div>
        <h1>add your data </h1>
      <form action="" onSubmit={handleSubmit} method='post'>
        <input type="text" name="name" value={name} id="" placeholder='name' onChange={(e)=>setName(e.target.value)}/>
        <br /><br />
        <input type="text" name="age" value={age} id="" placeholder='age' onChange={(e)=>setAge(e.target.value)}/>
        <br /><br />
        <input type="text" name="email" value={email} id="" placeholder='email' onChange={(e)=>setEmail(e.target.value)}/>
        <br /><br />
        
        <button>add data</button>
        <button><Link to={"/show"}>show data</Link></button>
      </form>
    </div>
  )
}

export default Form
