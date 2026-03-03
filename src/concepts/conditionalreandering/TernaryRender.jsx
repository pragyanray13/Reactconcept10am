const TernaryRender=()=>{
    let value=true
    let per=60
    let theme="dark"
    // let theme1="light"
    return(
        <div>
            {value?<h1>Hello</h1>:<h1>Byee</h1>}

            {(per>70)?<p>A Grade</p>:(per>50 && per<70)?<p>B Grade</p>:<p>Fail</p>}
            
            <h1 style={theme==="dark"?{backgroundColor:"red"}:{backgroundColor:"blue"}}>Sundari</h1>

            <div className={`box ${theme==="dark"?"dark":"light"}`}>hi</div>
        </div>
    )
}
export default TernaryRender