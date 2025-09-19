import { useEffect, useState } from "react";
import { useParams } from "react-router";
import MenuCard from "./MenuCard"
import { Link } from "react-router";
import ShimmerCard from "./ShimmerCard";


export default function RestMenu(){
   
    let {id} = useParams();
    const [selected, setSelected] = useState(null);
    const [RestData, setRestData] = useState([]);

    useEffect(()=>{
    
        async function fetchData() {
           
           const proxyServer = "https://cors-anywhere.herokuapp.com/"
           const swiggyAPI = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`;
           const response = await fetch(proxyServer+swiggyAPI);
           const data = await response.json();
           const tempData = data?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards;
           const filterData = tempData.filter((items)=> 'title' in items?.card?.card)
           setRestData(filterData);
        }
   
        fetchData();
       },[])

       

    return(
        <div>

        <div className="w-[80%] mx-auto mt-20 mb-20">
          <Link to={`/city/delhi/${id}/search`}>
          <p className="w-full text-center py-4 rounded-4xl bg-gray-200 text-2xl">Search for Dishes</p>
          </Link>
        </div>  

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-10 mb-10 max-w-4xl flex items-center justify-center">
        {/* Veg/Non-veg toggle buttons */}
        <div className="flex items-center space-x-4 p-2 bg-gray-200 rounded-full">
          <button
            className={`flex items-center space-x-2 py-2 px-6 rounded-full transition-all duration-300 ease-in-out ${
              selected === "veg"
                ? "bg-white text-green-600 shadow-md transform scale-105"
                : "text-gray-600 hover:bg-white/50"
            }`}
            onClick={() => setSelected(selected === "veg" ? null : "veg")}
          >
            <div className={`w-3 h-3 rounded-full ${selected === 'veg' ? 'bg-green-600' : 'bg-gray-400'}`}></div>
            <span className="font-semibold text-lg">Veg</span>
          </button>
          <button
            className={`flex items-center space-x-2 py-2 px-6 rounded-full transition-all duration-300 ease-in-out ${
              selected === "nonveg"
                ? "bg-white text-red-500 shadow-md transform scale-105"
                : "text-gray-600 hover:bg-white/50"
            }`}
            onClick={() => setSelected(selected === "nonveg" ? null : "nonveg")}
          >
            <div className={`w-3 h-3 rounded-full ${selected === 'nonveg' ? 'bg-red-500' : 'bg-gray-400'}`}></div>
            <span className="font-semibold text-lg">Non-veg</span>
          </button>
        </div>
      </div>
       
        <div className="w-[80%] mx-auto mt-20">
          {
            RestData.map((menuItems)=><MenuCard key={menuItems?.card?.card?.title} menuItems={menuItems?.card?.card} foodselected={selected}></MenuCard>)
          }
        </div>
        </div>
    )

}