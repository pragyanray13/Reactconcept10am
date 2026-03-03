import React from "react";
import DefaultCard from "./DefaultCard";
const DefaultProps=()=>{

    // default props are used to assign a default value to the props when no value is passed from the parent component.
    //it is used to prevent undefined errors.
    //it only works when the prop is undefined not when it is other falsy values like false,0,NaN,"",null.
    const data=[
        {
            username:"sundari",
            age:22

        },
        {
            age:27
        },
        {
            username:"sheela"
        }
    ]
    return(
        <div>
            {
                data.map((ele)=>{
                    return <DefaultCard user={ele}/>
                })
            }
        </div>
    )
}
export default DefaultProps