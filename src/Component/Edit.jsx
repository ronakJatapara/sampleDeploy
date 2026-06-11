import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

function Edit() {
    const { id } = useParams();
    console.log(id);
    const navigate = useNavigate()

    const [name, setName] = useState("")
    const [age, setAge] = useState("")
    const [email, setEmail] = useState("")

    useEffect(()=>{
        fetch(`http://localhost:3000/obj/${id}`)
    .then((res)=>res.json())
    .then((data)=>{
        // console.log(data);
        setName(data.name)
        setAge(data.age)
        setEmail(data.email)

        
    })
    .catch((err)=>{
        console.log(err);
        
    })
    },[id])
    const handleSubmit=(e)=>{
        e.preventDefault();
        fetch(`http://localhost:3000/obj/${id}`,{
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                name,
                age,
                email
            })
        })
        .then((res)=>res.json())
        .then((data)=>{
            console.log("updated");
            navigate("/show")
        })
        .catch((err)=>{
            console.log(err);
            
        })
    }


    return (
        <div>
            <form action="" onSubmit={handleSubmit}  method='post'>
                <input type="text" name="name" value={name}  id="" placeholder='name' onChange={(e) => setName(e.target.value)} />
                <br /><br />
                <input type="text" name="age" value={age} id="" placeholder='age' onChange={(e) => setAge(e.target.value)} />
                <br /><br />
                <input type="text" name="email" value={email} id="" placeholder='email' onChange={(e) => setEmail(e.target.value)} />
                <br /><br />

                <button>update data</button>
                
            </form>
        </div>
    )
}

export default Edit
