import React from 'react'
import GroceryOption from './GroceryOption'

function GroceriesCard({foodData}) {
  return (
             
         <div className = ' h-[180px] aspect-[4/5] object-cover' >
          {
        <a href={foodData?.action?.link}>
        <img className='h-full w-full object-cover' src={"https://media-assets.swiggy.com/swiggy/image/upload/"+foodData?.imageId} alt="" />
        </a>
        
          } 
        <h2>{foodData?.action?.text}</h2>
        </div> 
      
   
  )
}

export default GroceriesCard
