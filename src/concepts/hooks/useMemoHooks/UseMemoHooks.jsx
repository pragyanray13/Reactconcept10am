import React, { useMemo, useState } from 'react'

const UseMemoHooks = () => {

    // usememo is a hook that will memorise the function return values.
    // useMemo is a React Hook that memoizes expensive calculations to optimize performance by caching results between re-renders.

    const [count,setCount]=useState(0)
    const expensiveCalculation=useMemo(()=>{
        let sum=0
        for(let i=1; i<=1000000000;i++){
            sum+=i
        }
        return sum
    },[])
    console.log(expensiveCalculation)
  return (
    <div>
        <h1>{count}</h1>
        <button onClick={()=>{setCount(count+1)}} className='p-5 bg-amber-300 cursor-pointer'>Update</button>
    </div>
  )
}

export default UseMemoHooks