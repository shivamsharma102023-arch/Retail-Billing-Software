import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import { fetchDashboardData } from '../../Service/Dashboard';
import { FaCartShopping } from "react-icons/fa6";
import { MdAccessTime } from "react-icons/md";

const Dashboard = () => {
  const [data , setData] = useState(null);
  const [loading , setLoading] = useState(true);
 useEffect(()=>{
  const loadData = async()=>{
    try{
      const response = await fetchDashboardData();
        console.log("Full response:", response);
      console.log("Response data:", response.data);

      setData(response.data);
     
    } catch(error){
      console.error(error); 
      toast.error("Unable to view the data");
    }finally{
      setLoading(false);
    }
  }
  loadData();
 },[]);

 if(loading){
  return <div className="loading">Loading dashboard....</div>
 }

 if(!data){
  return <div className="error">Failed to load the dashboard data....</div>
 }


  return (
    <div className="text-black max-w-full min-h-[100vh] pt-3 ">
<div className=' gap-2  flex justify-center'>
  <div className="p-2 lg:w-1/2 w-1/3   items-center rounded flex lg:gap-3  bg-[#F8FAFC] border ">
    <i className="h-[35px] w-[35px] rounded-2xl items-center justify-center flex bg-blue-200">₹</i>
    <div className="">
      <p className='leading-0 m-1 lg:text-[17px] sm:text-[10px] font-bold text-[8px]'>Today's Sales</p>
      <p className='m-2 lg:text-[17px] text-[10px] '>₹{data.todaySales.toFixed(2)}</p>
    </div>
    </div>
     <div className="p-1 lg:w-1/2 w-1/3  items-center flex rounded  bg-[#F8FAFC] border">
    <i className="lg:h-[35px] lg:w-[35px] h:[25px] w:[25px] rounded-2xl items-center p-2 justify-center flex bg-blue-200"><FaCartShopping /></i>
    <div className="">
      <p className='leading-0 m-1 lg:text-[17px] sm:text-[10px] font-bold text-[8px]'>Today's Orders</p>
      <p className='m-2 lg:text-[17px] text-[10px]'>{data.todayOrderCount}</p>
    </div>
    </div>
</div>
      <div className=' h-[50vh] p-3 '>
        <div className="flex w-[90%] lg:h-15 h-10 mb-1 m-auto rounded-t border-2  gap-1">
           <i className=" text-shadow-blue-950 flex-col justify-center flex text-xl lg:text-3xl"><MdAccessTime /></i>
      <p className="lg:text-[22px] pt-2  sm:text-[10px] text-center  h-full  text-[12px]">Recent Orders</p>
        </div>
     <table className="w-[90%] m-auto border-2 rounded leading-8 text-center" >
      <thead className="">
      <tr className=" bg-[#0F172A] lg:text-[17px] sm:text-[10px] text-[8px] p-2  text-white ">
        <th>Order Id</th>
        <th>Customer</th>
        <th>Amount</th>
        <th>Payment</th>
        <th>Status</th>
        <th>Time</th>
      </tr>
      </thead>
      <tbody>
      {data.recentOrders.map((order)=>(
        <tr className="bg-[#F8FAFC] hover:bg-amber-200 lg:text-[17px] sm:text-[10px] text-[7px] cursor-pointer" key={order.orderId}>
        <td>{order.orderId.substring(0,8)}...</td>
        <td>{order.customerName}</td>
        <td>₹{order.grandTotal.toFixed(2)}</td>
        <td>
          <span className={`payment-method ${order.paymentMethod.toLowerCase()}`}>
            {order.paymentMethod}
          </span>
        </td>
        <td>
        <span className={`status-badge ${order.paymentDetails.status.toLowerCase()}`}>
  {order.paymentDetails.status}
</span>
        </td>
        <td>
          {new Date(order.createdAt).toLocaleDateString([],{
            hour: '2-digit',
            minute: '2-digit'
          })}
        </td>
        </tr>
))}
    </tbody>
     </table>
     </div>
    </div>
  )
}

export default Dashboard
