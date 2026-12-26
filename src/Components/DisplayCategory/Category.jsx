import React, { useContext } from 'react'
import AppContext from '../../Context/AppContext'

const Category = ({ categoryId ,categoryName , imgUrl , numberOfItems  , bgColor , isSelected , onClick}) =>{
  return (
    <div
          key={categoryId}
          className="bg-amber-500 flex cursor-pointer shrink-0  items-center rounded p-1   w-[30%] h-[100%] md:w-[28%] md:h-[40%] lg:w-[30%] lg:h-[40%] gap-1"
          style={{
            backgroundColor: bgColor || "#2C3335",
          }}
             onClick={onClick}
        >
          <img
            src={`https://retail-billing-software-backend.onrender.com/uploads/${imgUrl}`}
            alt={categoryName}
            className="w-[35%] h-[90%] md:w-[30%]  md:h-[40%] lg:w-[30%] lg:h-[70%] cursor-pointer shrink-0 rounded object-cover"
          />

          <div className="w-full ">
            <p className=" lg:text-[17px] md:text-[15px] text-[8px] font-bold m-0  ">
              {categoryName}
            </p>
            <p className="m-0 lg:text-[17px] sm:text-[10px] text-[6px]  leading-tight">
               Total Items: {numberOfItems ?? 0}
            </p>
          </div>
          
        </div>
  )
}

export default Category
