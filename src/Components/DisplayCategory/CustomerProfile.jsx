
import React from 'react';

const CustomerProfile = ({
  customerName,
  customerMobile,
  setCustomerName,
 setMobileNumber

 
}) => {
  return (
    <div className="rounded">

      {/* Customer Name */}
      <div className="p-3 flex items-center gap-3">
        <label htmlFor="Name">Customer Name</label>

        <input
          className="bg-white text-black p-1 rounded w-[55%] border"
          type="text"
          id="Name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          placeholder="Enter customer name"  
          required
        />
      </div>

      {/* Mobile Number */}
      <div className="flex items-center p-3 gap-[24px]">
        <label htmlFor="mobile">Mobile Number</label>

        <input
          className="bg-white text-black p-1 rounded w-[55%] border"
          type="tel"
          id="mobile"
          value={customerMobile}
          onChange={(e) => setMobileNumber(e.target.value)}
          placeholder="Enter mobile number"
          required
        />
      </div>

    </div>
  );
};

export default CustomerProfile;
