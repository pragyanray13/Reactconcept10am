import axios from 'axios'
import React, { useEffect, useState } from 'react'

const AxiosConcept = () => {
    //!axios is a third party library . it is used to handle the API request in frontend.
    //http methods:- GET(IT IS USED TO GET THE DATA FOM SERVER)
    // POST:send the data to server.
    // PUT: update the data. remove the old object and replace a whole new object(fully update)
    // PATCH: partially update. update only specific parts.
    // DELETE: deletes or removes data from the server.

    const [products,setProducts]=useState([])

    const fdata= async ()=>{
        const {data}= await axios.get("https://fakestoreapi.com/products")
        console.log(data)
        setProducts(data)
    }
    useEffect(()=>{
        fdata()
    },[])
  return (
    <div>
        <h1>AxiosConcept</h1>
        {
            products.length===0? <h1>Loading.....</h1>:products.map((ele,index)=>{
                return(
                    <h3 key={index}>{ele.title}</h3>
                )
            })
        }
    </div>
  )
}

export default AxiosConcept