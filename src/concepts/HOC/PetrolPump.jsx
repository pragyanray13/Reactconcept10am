import React from 'react'
// it is HOC and children is a key to access the child components.
const PetrolPump = ({children}) => {
  return (
    <div className='w-full h-19.5 bg-red-500 text-white'>
        {
            children
        }
    </div>
  )
}

export default PetrolPump