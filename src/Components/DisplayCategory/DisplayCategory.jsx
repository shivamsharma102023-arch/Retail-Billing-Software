import React, { useContext, useEffect, useState } from "react";
import AppContext from "../../Context/AppContext";
import ItemList from "../ItemForm/ItemList/ItemList";
import Category from "./Category";

const DisplayCategory = ({selectedCategory , setSelectedCategory}) => {
  const {itemCounts , categories } = useContext(AppContext);  
  return (
    <div className="flex  h-full w-full gap-2 lg:gap-3 overflow-x-auto overflow-y-hidden p-2">

      {/* Default Card */}
      <div className="hover:-translate-y-[3px]  bg-amber-500 flex cursor-pointer shrink-0  items-center rounded p-1 hover:-translate-y-[3px]  w-[30%] h-[100%] md:w-[28%] md:h-[40%] lg:w-[30%] lg:h-[40%] gap-1"  onClick={()=>setSelectedCategory(null)}>
         <img
            src="https://tse4.mm.bing.net/th/id/OIP.Bxu6_gOWjnhmWDN26Tr98gHaHa?r=0&pid=Api&h=220&P=0"
            alt="m"
            className="w-[35%] h-[90%] md:w-[30%]  md:h-[40%] lg:w-[30%] lg:h-[70%] cursor-pointer shrink-0 rounded object-cover"
          />
          <div className="cursor-pointer">
            <p className=" lg:text-[17px] md:text-[15px] text-[8px] font-bold pt-3">All Items</p>
          </div>
      </div>

      {/* Items */}
      {categories.map((category) => ( 
     <Category
       key={category.categoryId}
     categoryId = {category.categoryId}
     categoryName = {category.name}
     imgUrl={category.image}
     bgColor={category.bgColor}
       numberOfItems={ 
         itemCounts[category.categoryId] ?? 0
    }
    isSelected={selectedCategory === category.categoryId}
    onClick={()=>setSelectedCategory(category.categoryId)}
     />
      ))}

    </div>
  );
};

export default DisplayCategory;
