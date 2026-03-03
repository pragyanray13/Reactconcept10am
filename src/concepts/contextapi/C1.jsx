import React, { useContext } from 'react'
import C2 from './C2'
import { GlobalContext } from './ContextApi'
    
const C1 = () => {
    // const res=useContext(GlobalContext)
    // console.log(res)
  return (
    <div>
        <C2/>
        {/* <h1>c1</h1> */}
    </div>
  )
}

export default C1