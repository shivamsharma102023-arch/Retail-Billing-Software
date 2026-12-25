
import React, { useContext } from 'react';
import { RiDeleteBin6Line } from 'react-icons/ri';
import AppContext from '../../Context/AppContext';

const DisplayAddItems = () => {
  const { cartItems ,  removeFromCart,  updateQuantity } = useContext(AppContext);

  return (
    <div className="p-2 h-[20%]  w-[93%] lg:h-[35%] flex lg:block border lg:w-[30%] absolute shrink-0  gap-2  overflow-x-auto overflow-y-hidden  lg:overflow-y-auto lg:overflow-x-hidden  ">

      {cartItems.length === 0 ? (
        <p className="text-center text-gray-500">
          Cart is Empty
        </p>
      ) : (
        cartItems.map((items) => (
          <div
            key={items.itemId}
            className="p-1 border rounded h-[70px] w-full  flex justify-between mb-2 shrink-0"
            style={{ backgroundColor: items.itemBg || '#2C3335' }}
          >
            <div className="p-1">
              <p className="m-0 pb-1">{items.name}</p>

              <div className="flex gap-2 items-center">
                <button
                  type="button"
                  className="bg-red-800 rounded flex justify-center items-center w-[22px] h-[22px] text-white"
                onClick={() => updateQuantity(items.itemId, items.quantity - 1)}
                >
                  -
                </button>

                <span>{items.quantity}</span>

                <button
                  type="button"
                  className="bg-blue-800 rounded flex justify-center items-center w-[22px] h-[22px] text-white"
               onClick={() => updateQuantity(items.itemId, items.quantity + 1)}
               >
                  +
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-center items-end">
              <p className="m-0">
                ₹{items.price * items.quantity}/-
              </p>

              <RiDeleteBin6Line className="bg-red-500 text-2xl cursor-pointer rounded m-1 " onClick={()=>{ removeFromCart(items.itemId)}}/>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default DisplayAddItems;
