import React from 'react'

const Child = ({data}) => {
    console.log("child")
  return (
    <div>
      <h1>Child</h1>
      <button className='p-5 bg-red-500 cursor-pointer' onClick={data}>Delete</button>
    </div>
  )
}

export default React.memo(Child)