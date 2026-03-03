import React, { createContext } from 'react'
import C1 from './C1'
import A1 from './A1'

export const GlobalContext=createContext()

// if a parent component is accessing then all the child components can access 
// GlobalContext.Provider acts as a wrapping element and which ever the component will wrapped inside this will given the permission to access the data.

const ContextApi = () => {
    const data={
        username:"sundari",
        message:"hello sundar."
    }
  return (
    <div>
        <GlobalContext.Provider value={data}>
            <C1/>
        </GlobalContext.Provider>
        <A1/>
    </div>
  )
}

export default ContextApi