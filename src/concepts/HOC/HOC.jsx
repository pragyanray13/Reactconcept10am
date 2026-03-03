import React from 'react'
import Bike from './Bike'
import PetrolPump from './PetrolPump'

const HOC = () => {
  
    // A component which can take another component as arguement.
    // Hoc can add extra features but cant change the existing feature.
    // Mainly they are used for private Routing.
  return (
    <div>
        <PetrolPump>
            <Bike name="RX100"/>
        </PetrolPump>
        <Bike name="splender"/>
    </div>
  )
}

export default HOC