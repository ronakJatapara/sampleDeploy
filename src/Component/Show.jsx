import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Show() {

    const [data, setData] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3000/obj")
            .then((res) => res.json())
            .then((data) => {
                setData(data)
            })
            .catch((err) => {
                console.log(err);

            })
    }, [])


   
        
   const handleClick=(id)=>{
         fetch(`http://localhost:3000/obj/${id}`,{
           method:"DELETE" 
        })
        .then((res)=>res.json())
        .then((data)=>{
            console.log(data);
        })
        .catch((err)=>{
            console.log(err);
            
        })
   }

   fetch("http://localhost:3000/obj")
        .then((res)=>res.json())
        .then((data)=>{
            setData(data)
        })
        .catch((err)=>{
            console.log(err);
            
        })
    return (
        <div>

            {
                data.map((el,i) => (
                    <div key={el.id}>
                        <div className="card" style={{width: "18rem"}}>
                            {/* <img src={el.img} className="card-img-top" alt="..." /> */}
                            <div className="card-body">
                                <h5 className="card-title">Name:{el.name}</h5>
                                <p className="card-text">Email:{el.email}</p>
                                <a href="#" className="btn btn-primary me-3 text-decoration-none"><Link to={`/edit/${el.id}`}>Edit</Link></a>
                                <a href="#" className="btn btn-danger" onClick={()=>handleClick(el.id)}>Delete</a>

                            </div>
                        </div>
                    </div>
                ))
            }
            <Link to="/">add</Link>
        </div>
    )
}

export default Show
