import React, { useContext } from 'react'
import { FaCartPlus } from 'react-icons/fa6'
import AppContext from '../../Context/AppContext'

const Item = ({itemName , itemPrice , itemImage , itemId , itemBg}) => {

const {addToCart} = useContext(AppContext);

 const handleAddtoCart =()=>{
  addToCart({
    name: itemName,
    price : itemPrice,
    quantity: 1,
    itemId: itemId,
    itemBg : itemBg
  

  });
 }


  return (
     <div className=" shrink-0 p-1 w-[40%] h-[80%] md:w-[30%]  md:h-[80%] lg:w-[25%] rounded lg:h-[80%] items-center justify-evenly border-1 flex gap-1"  style={{ backgroundColor: itemBg || "#2C3335" }}>
                        <img
            src={`https://retail-billing-software-backend.onrender.com/uploads/${itemImage}`}
            alt={itemName}
            className="w-[35%] h-[80%] md:w-[30%]  md:h-[70%] lg:w-[30%] lg:h-[70%] cursor-pointer shrink-0 rounded object-cover"
          />

          <div className=" md:p-2 w-full">
            <p className=" m-0  lg:text-[15px] md:text-[15px] text-[10px] ">{itemName}</p>
            <p className=" m-0  lg:text-[13px] md:text-[10px] text-[8px] ">₹ {itemPrice}/-</p>
          </div>

          <div className=" flex flex-col gap-2.5 md:gap-7 lg:gap-5 items-center justify-center h-full">
            <span className= 'text-yellow-400 cursor-pointer  lg:text-[20px] md:text-[14px] text-[15px]  '><FaCartPlus /></span>
            <span className="bg-green-600 w-4 md:w-4 lg:w-6 flex items-center justify-center cursor-pointer rounded-sm text-white lg:text-[16px] md:text-[14px] text-[10px] " onClick={()=>{handleAddtoCart()}} >+</span>
          </div>
                    </div>
  )
}

export default Item
