import React from 'react'
import CategoryForm from '../../Components/CategoryForm/CategoryForm'
import CategoryList from '../../Components/CategoryForm/CategoryList/CategoryList'

const ManageCategory = () => {
  return (
    <div className=" text-white p-3  gap-3 w-[100%] fixed  lg:h-[89vh] h-[120vh]  border-black  lg:grid lg:grid-cols-8 bg-[#2C3335]">
      <div className=" border-white p-2 rounded-xl lg:h-full h-[50vh] lg:col-span-5 border-1 "><CategoryForm/></div>
      <div className="lg:col-span-3 p-2  border-white lg:h-full h-[70vh] rounded-xl border-1 "><CategoryList/></div>

    </div>
  )
}

export default ManageCategory
