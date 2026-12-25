import React from 'react'
import ItemForm from '../../Components/ItemForm/ItemForm'
import ItemList from '../../Components/ItemForm/ItemList/ItemList'

const ManageItems = () => {
  return (
     <div className=" text-white pt-2 fixed  gap-3 w-[100%]  lg:h-[85vh] h-[100vh]  border-black lg:grid lg:grid-cols-5 bg-[#2C3335]">
      <div className=" border-white lg:h-full h-[40vh]  rounded-xl lg:col-span-3 border-1 "><ItemForm/></div>
      <div className="lg:col-span-2 p-2 lg:h-full h-[75vh] w-full  border-white rounded-xl border-1 "><ItemList/></div>
    </div>
  )
}

export default ManageItems
