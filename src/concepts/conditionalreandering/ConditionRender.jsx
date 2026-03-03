import React from "react";
const ConditionRender=()=>{


    //it helps to render the elements and components based on conditions.

    let value=false
    if(value){
        return(
            <div>
                <h1>Hello</h1>
            </div>
        )
    }
    else{
        return(
            <div>
                <h1>Byee</h1>
            </div>
        )
    }



    
}
export default ConditionRender