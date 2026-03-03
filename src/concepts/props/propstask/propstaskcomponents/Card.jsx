import React from "react";
const Card=({data})=>{
    const {name,age,specialist,img_url}=data
    return(
            <div className={`card ${specialist==="Batsman"?"bats":specialist==="Bowler"?"bowl":specialist==="All Rounder"?"all":specialist==="Wicketkeeper"?"wicket":"spin"}`}>
                <div className="img">
                    <img src={img_url} alt={name}/>
                    <button className="btn">Follow</button>
                </div>
                <div className="text">
                    <h3>{name}</h3>
                    <p>Age: {age}</p>
                    <p>Specialist: {specialist}</p>
                    <ul className="list">
                        <li>00 Following</li>
                        <li>00.0K Followers</li>
                    </ul>
                </div>
            </div>
    )
}
export default Card