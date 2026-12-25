import { useContext, useState } from "react"
import AppContext from "../../Context/AppContext";
import DisplayCategory from "../../Components/DisplayCategory/DisplayCategory";
import DisplayItems from "../../Components/DisplayCategory/DisplayItems";
import CustomerProfile from "../../Components/DisplayCategory/CustomerProfile";
import DisplayAddItems from "../../Components/DisplayCategory/DisplayAddItems";
import DisplayTotal from "../../Components/DisplayCategory/DisplayTotal";


const Explore = () => {
const [selectedCategory , setSelectedCategory] = useState("");
const [selectedItem , setSelectedItem] = useState("");
const [customerName, setCustomerName] = useState("");
const [customerMobile, setMobileNumber] = useState("");



  return (
    <div className=" pt-2 min-h-[85vh] border-3   border bg-[#2C3335]  text-white ">
      
        <div className="lg:grid   lg:grid-cols-6 gap-3">
             <div className="border-1  lg:grid h-[45vh] lg:h-[85vh]  lg:grid-rows-[47%_5%_47%]  lg:col-span-4 col-span-3 p-3 rounded-xl ">
                <div className=" border h-[30%] lg:h-full"><DisplayCategory
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}/></div>
                <hr className="border-white min-h-0 "/>
                <div className="  h-[60%] lg:min-h-0 "><DisplayItems
                selectedCategory={selectedCategory}
                /></div>
             </div>
   <div className="lg:col-span-2  h-[100vh]  lg:h-[85vh] lg:grid lg:grid-rows-[25%_45%_30%] gap-2 rounded-xl border border-red-700 p-2">

  <div className="min-h-0 rounded border">
    <CustomerProfile
      customerName={customerName}
      customerMobile={customerMobile}
      setCustomerName={setCustomerName}
      setMobileNumber={setMobileNumber}
    />
  </div>

  <div className="lg:min-h-0 h-[30%]  rounded ">
    <DisplayAddItems
      selectedItem={setSelectedItem}
    />
  </div>

  <div className="min-h-0 rounded border">
    <DisplayTotal
      customerName={customerName}
      customerMobile={customerMobile}
      setCustomerName={setCustomerName}
      setMobileNumber={setMobileNumber}
    />
  </div>

</div>
        </div>
      </div>
  )
}

export default Explore
