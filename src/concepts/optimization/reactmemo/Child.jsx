import React from 'react'

const Child = ({name}) => {
    // React.memo is a HOC which takes a component as parameter and it will allow that component to re-render if the props value is updating and if it is constatnt it wont allow to re-render
    console.log("child")
  return (
    <div>
        <h1>{name}</h1>
    </div>
  )
}

export default React.memo(Child)