import React, { Fragment } from "react";
const ListAndkeys=()=>{
    //key props we need for faster reconcilation process
    //keys will always accept unique values


    //if the rea

    let arr=['sundari','leela','sheela','mala']
    return(
        <div>
            {
                arr.map((ele,index)=>{
                    return(
                        <Fragment key={index}>
                            <h1>{ele}</h1>
                            <p>hii</p>
                        </Fragment>
                    )
                })
            }
        </div>
    )
}
export default ListAndkeys