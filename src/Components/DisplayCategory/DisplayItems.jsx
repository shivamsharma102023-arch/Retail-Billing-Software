import React, {  useContext, useState } from 'react'
import AppContext, { AppContextProvider } from '../../Context/AppContext'
import Item from './Item';

const DisplayItems = ({selectedCategory}) => {

  const {items} = useContext(AppContext); 
  
const [searchTerm , setSearchTerm] = useState("");

const filteredCategories = items.filter((item)=>{
  if(!selectedCategory) return true;
  return item.categoryId === selectedCategory;
}).filter(item =>
(item.name || "").toLowerCase().includes(searchTerm.toLowerCase())
);
  return (
    <div className="h-full  p-2 w-[100%]" >

       <div className="flex justify-end  h-[40%] lg:h-[30%]  w-full ">
                    <input
                        type="text"
                        name="keyword"
                        id="keyword"
                        placeholder="Search by Item name"
                        className="bg-white w-[100%]   h-[80%] md:w-[35%] md:h-[37%] lg:w-[35%] lg:h-full text-black p-2  rounded-l-sm rounded-r-none"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />

                    <span className="bg-yellow-400 h-[80%] md:h-[37%] lg:h-full text-black   w-10 flex justify-center items-center  rounded-r-sm rounded-l-none">
                        <i className="bi bi-search"></i>
                    </span>

                </div>
      
<div className="flex overflow-x-auto h-[12%] md:h-[17%] lg:h-[20%]  absolute md:bottom-[35px] lg:bottom-[50px]  shrink-0 gap-2 overflow-y-hidden w-[84%] md:w-[61%] lg:w-[62%] ">{
                filteredCategories.map((item)=>(
                  <Item
                   key={item.itemId}
                   itemBg = {item.bgColor }
                  itemName = {item.name}
                  itemPrice = {item.price}
                  itemImage = {item.image}
                  itemId = {item.itemId}
                
                  />
                ))
              }

    </div>
    </div>
  
  )
}

export default DisplayItems
