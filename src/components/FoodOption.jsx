import React from 'react'
import {imageGridCards} from "../utils/FoodData"
import FoodCard from './FoodCard'

function FoodOption() {
  return (
    <div className='w-[80%] container mx-auto flex flex-wrap gap-3 mt-20'>{
       imageGridCards.map((foodData) => <FoodCard key={foodData.id} foodData={foodData}></FoodCard>

 )}
    </div>
  )
}

export default FoodOption
