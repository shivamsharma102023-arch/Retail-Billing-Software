
import React from 'react';

const ReceiptPopup = ({ orderDetails, onClose, onPrint }) => {




  if (!orderDetails) return null;

  console.log(orderDetails.orderId);
  console.log(orderDetails.customerName);
  console.log(orderDetails.phoneNumber);
  console.log(orderDetails.tax);
  console.log(orderDetails.grandTotal);
  console.log(orderDetails.cartItems);

  return (
    <div className="fixed inset-0 text-black w-full h-full flex justify-center items-center z-[1000] bg-black/50 p-3">

      <div className="bg-white p-5 rounded-lg w-[400px] max-w-[90%] max-h-[90vh] overflow-y-auto">

        <div className="text-center">
          <i className="bi bi-check-circle-fill text-success fs-1"></i>
        </div>

        <h3 className="text-center mb-4">Order Receipt</h3>
        <div className="">
           <p className='p-0 m-0'>
          <strong>Order ID:</strong> {orderDetails.orderId}
        </p>

        <p className='p-0 m-0'>
          <strong>Name:</strong> {orderDetails.customerName}
        </p>

        <p className='p-0 m-0'>
          <strong>Phone:</strong> {orderDetails.phoneNumber}
        </p>
        </div>

       

        <hr className="my-1 " />

        <h5 className="mb-1">Items Ordered</h5>

        <div className="max-h-[200px] overflow-y-auto mb-3">

          {orderDetails.items?.map((item, index) => (
            <div
              key={index}
              className="flex justify-between mb-2"
            >
              <span>
                {item.name} x {item.quantity}
              </span>

              <span>
                ₹{(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}

        </div>

        <hr className="my-3" />

        <div className="flex justify-between mb-2">
          <strong>Subtotal:</strong>
          <span>₹{orderDetails.subtotal?.toFixed(2)}</span>
        </div>

        <div className="flex justify-between mb-2">
          <strong>Tax (1%):</strong>
          <span>₹{orderDetails.tax?.toFixed(2)}</span>
        </div>

        <div className="flex justify-between mb-3">
          <strong>Grand Total:</strong>
          <span>₹{orderDetails.grandTotal?.toFixed(2)}</span>
        </div>

        <p>
          <strong>Payment Method:</strong> {orderDetails.paymentMethod}
        </p>

        {orderDetails.paymentMethod === "UPI" && (
          <>
            <p className="break-all">
              <strong>Razorpay Order ID:</strong>
              {orderDetails.razorpayOrderId}
            </p>

            <p className="break-all">
              <strong>Razorpay Payment ID:</strong>
              {orderDetails.razorpayPaymentId}
            </p>
          </>
        )}

        <div className="flex justify-end gap-3 mt-4">

          <button
            className="bg-yellow-400 px-3 py-2 rounded"
            onClick={onPrint}
          >
            Print Receipt
          </button>

          <button
            className="bg-red-500 text-white px-3 py-2 rounded"
            onClick={onClose}
          >
            Close
          </button>

        </div>

      </div>
    </div>
  );
};

export default ReceiptPopup;
