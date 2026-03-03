import React from "react";
import { MdDelete } from "react-icons/md";
const Card4=({userData,deleteUser})=>{
    const {category,description,id,image,price,rating:{rate,count},title}=userData
    return(
        <div className="card" >
            <div className="profile">
                <img src={image} alt={category} />
            </div>
            <div className="text">
                <p>{title}</p>
                <p>{description}</p>
                <p className="price"><span>Price: ${price}</span> <span>Rating:{rate},({count})</span></p>
            </div>
            <MdDelete size={30} onClick={()=>deleteUser(id)} cursor="pointer"/>
        </div>
    )
}
export default Card4