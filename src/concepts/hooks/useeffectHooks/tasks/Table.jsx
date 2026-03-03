import React, { useState } from 'react'

const Table = ({data}) => {
    return (
    <table style={{border:"1px solid black"}}>
        <thead>
            <tr>
            <th>ID</th>
            <th>Product Name</th>
            <th>Product Image</th>
            <th>Action</th>
            </tr>
        </thead>
        <tbody>
            {
                [...data].sort((a, b) => a.id - b.id).map((ele,index)=>{
                    return(
                        <tr key={index}>
                            <td>{ele.id}</td>
                            <td>{ele.title}</td>
                            <td><img src={ele.image} alt="" width={100}/></td>
                            <td><button>Delete</button></td>
                        </tr>
                    )

                })
            }
        </tbody>
    </table>
  )
}

export default Table