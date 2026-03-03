import React from 'react'

const TailwindCssConcept = () => {
    const arr=[1,2,3,4,5,6,,7,8,9,10]
  return (
    <div className='w-screen h-auto flex flex-wrap gap-25 justify-evenly padd'>
        {/* <h1 className='bg-red-500'>Tailwind concept</h1>
        <h2 className='bg-[#8be08b] text-red-500 text-[50px] font-extrabold underline uppercase'>Heyy there!</h2> */}
        {
            arr.map((ele,index)=>{
                return(
                    <div className='w-[300px] h-[300px] bg-gray-300 border-2 border-amber-600 rounded-lg flex flex-items-center justify-center hover:bg-pink-400 tra'>{ele}</div>
                )
            })
        }
    </div>
  )
}

export default TailwindCssConcept