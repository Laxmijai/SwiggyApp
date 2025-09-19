import React from 'react'
import { Link } from 'react-router'

// w-1:4px
// for putting in center on more way -- make container and mx-auto
function Header() {
  return (
    <div>
      <header className='bg-[#ff5200] font-sarif'>
        <div  className="flex justify-around py-8">
         <img className ='w-40 h-12' src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png" alt="" />
          <div className=' text-white text-base font-bold flex gap-16 items-center'>
            <a target='_blank' href="https://www.swiggy.com/corporate/">Swiggy Corporate</a>
            <a target='_blank' href="https://partner.swiggy.com/login#/swiggy/">Partner with us</a>
            <a className='border border-white py-3 px-4 rounded-2xl' target='_blank' href="https://www.swiggy.com/corporate/">Get the App</a>
            <a className='border border-black py-3 px-4 bg-black rounded-2xl'  target='_blank' href="https://www.swiggy.com/corporate/">Sign in</a>
        </div>
        </div>  

       <div className='pt-16 pb-8'>
        <div className='flex justify-center text-center  relative'>
            <img className="w-60 h-110 absolute top-0 left-0" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png" alt="" />
            <img className="w-60 h-110 absolute top-0 right-0" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png" alt="" />
            <div className='max-w-[60%] text-5xl text-white font-bold'>Order food and groceries. Discover best restaurant. Swiggy it!</div>
        </div>
        <div className='max-w-[60%] container mx-auto flex gap-5 mt-5'>
            <input className ="bg-white w-[40%]  px-6 py-4 rounded-2xl"type="text" placeholder='Delhi,India'/>
            <input  className ="bg-white w-[55%] px-6 py-4 rounded-2xl"  type="text" placeholder='Search item and restaurant for more'/>
        </div>
   </div>
       
      
        <div className='max-w-[80%] conatainer mx-auto flex'>

           <Link to="/restaurant">
            <img className="h-80" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/faa6d07d-e43c-4aa1-90d8-eda6c14e467d_Food2BU.png" alt="Food" />
           </Link>
           <a href="https://www.swiggy.com/instamart?entryId=1234&entryName=mainTileEntry4&v=1">
            <img className="h-80" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/7a7904a7-e0a9-4466-8226-715999664e83_IM2BU.png" alt="Food" />
           </a>
          

        </div>
      </header>
    </div>
  )
}

export default Header
// yha anchor tag hta ke link tag lga diya h bcs vo bhi a ki trh hi kamm krta h and path bhi de deta h for different page using router