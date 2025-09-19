import React from 'react'
import { groceries } from '../utils/GroceryData'
import GroceriesCard from './GroceriesCard'
function GroceryOption() {
  return (
    <div className='w-[80%] container mx-auto mt-20'>  
    <h1 className='text-2xl font-bold'>Shop Groceries on Instamart</h1>
      <div className='container mx-auto flex flex-no-wrap overflow-x-auto gap-5 mt-5'> 
        {
       groceries.map((foodData) => <GroceriesCard key={foodData.id} foodData={foodData}></GroceriesCard>
        
      )}

    </div>
    </div>
  )
}

export default GroceryOption