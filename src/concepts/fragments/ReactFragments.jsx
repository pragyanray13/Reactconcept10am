import React, { Fragment } from "react";
const ReactFragments=()=>{
    //Empty fragment will act like a parent or wrapper container and it will not create a node in the DOM.
    //syntax is <> </>
    //Empty fragments will not accept any attributes.
    //there are 2 types of fragments 1.Empty fragments   2.React Fragment Components
    //empty frag will not accept any attribute but react component frag will accept only one attribute which is key props

    let arr=['sundar','leela','mala','sheela']
    return(
        <>
            {/* <ul>
                {
                    arr.map((ele)=>{
                        return(
                            <>
                                <li>{ele}</li>
                                <a href="">{ele}</a>
                            </>
                        )
                    })
                }
            </ul> */}

            <Fragment>
                <h1>hii</h1>
            </Fragment>



        </>
    )
}
export default ReactFragments