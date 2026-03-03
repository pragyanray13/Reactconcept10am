import React from 'react'
import C1 from './C1'

const PropsDrilling = () => {
    // sending the data from the top most component to to the target component passing every inner most components even if they don't need the data.
    // context API : To avoid props drilling it is implemented.
    // Global state, permission: the data is stored in the global state 
    const data={
        username:"sundari",
        message:"Hello sunadri."
    }
  return (
    <div>
        <C1 data={data}/>
    </div>
  )
}

export default PropsDrilling