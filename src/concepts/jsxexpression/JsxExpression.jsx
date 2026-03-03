import React from "react";
const JsxExpression=()=>{
    
    // jsx expression is used to access the JS variable inside the jsx| html
    // syntax:----> {}

    // !Note---> Inside the jsx expression it is not possible to declare a variable but initialization is possible
    //!If a function is returning a jsx element then only we called it as a component. If its not returning any jsx element then it is a JS function.
    
    //How to use and call a function in jsx
    //react use synthetic events because of that we use camelcase but html uses dom/window events.
    //!if you want to use conditional statements inside jsx then we should use ternary operator.
    //!if you want to use any looping statement we should go for map method.

    // let username="sundari"

    let demo=()=>{
        console.log("Demo function")
    }
    let is_active=true
    if(is_active===true){
        console.log("true block")
    }
    else{
        console.log("false block")
    }

    let arr=["sundari","sheela","mala"]

    return(
        <div>
            {/* <h1>{username}</h1>
            {username="leela"} */}

            {/* <button onClick={demo}>Click</button>

            {
                is_active?<h1>I am safe</h1>: <h1>I am dead</h1>
            } */}


            {/* {
                arr.map((ele)=>{
                    return <h1>{ele}</h1>
                })
            } */}
        </div>
    )
}
export default JsxExpression