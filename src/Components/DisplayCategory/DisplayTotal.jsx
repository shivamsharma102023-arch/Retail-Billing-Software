import React, { useContext, useState } from 'react'
import AppContext from '../../Context/AppContext'
import { addOrder, deleteOrder } from '../../Service/OrderService';
import toast from 'react-hot-toast';
import { createRazarpayOrder, verifyPayment } from '../../Service/PaymentService';
import ReceiptPopup from './ReceiptPopup/ReceiptPopup';

const DisplayTotal = ({ customerName ,customerMobile, setMobileNumber, setCustomerName }) => {
      
 
  
  const { cartItems , clearCart , RAZORPAY_KEY_ID  } = useContext(AppContext);

  const [isProcessing, setIsProcessing] = useState(false);
  const [OrderDetails, setOrderDetails] = useState(null);
  const [showPopup , setShowpopup] =  useState(false);




  const totalAmount = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  const tax = totalAmount * 0.01;
  const grandTotal = totalAmount + tax;

  const clearAll = () =>{
setCustomerName("");
setMobileNumber("");
clearCart();
  }

 const palceOrder = () =>{
  setShowpopup(true);
  clearAll();
}

  

  const handlePrintReceipt = () =>{
    window.print();
  }

  const loadRazarpayScript = () => {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const deleteOrderOnFailure = async (orderId) => {
    try {
      await deleteOrder(orderId);
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    }
  }

  const completePayment = async (paymentMode) => {
  // console.log("STEP 1: completePayment called", paymentMode);

  if (!customerName || !customerMobile) {
    toast.error("Please enter customer details");
    console.log("STEP ERROR: Customer details missing");
    return;
  }

  if (cartItems.length === 0) {
    toast.error("Your cart is empty");
    console.log("STEP ERROR: Cart is empty");
    return;
  }

  const orderData = {
    customerName,
    phoneNumber: customerMobile,
    cartItems,
    subtotal: totalAmount,
    tax,
    grandTotal,
    paymentMethod: paymentMode.toUpperCase()
  };

  // console.log("STEP 2: Order data", orderData);

  setIsProcessing(true);

  try {
    // console.log("STEP 3: Calling addOrder API");

   const savedData = await addOrder(orderData);
   
    // console.log("STEP 4: Order API response", response);
    // console.log("HTTP status:", response.status);


    if (paymentMode === "cash") {
      // console.log("STEP 5: Cash payment selected");

      setOrderDetails(savedData);
      toast.success("Cash received");
      clearAll();

    } else if (paymentMode === "upi") {
      // console.log("STEP 5: UPI payment selected");

      const razorpayLoaded = await loadRazarpayScript();

      // console.log("STEP 6: Razorpay script loaded?", razorpayLoaded);
      // console.log("Razorpay type:", typeof window.Razorpay);

      if (!razorpayLoaded || !window.Razorpay) {
        throw new Error("Razorpay Checkout script did not load");
      }

      // console.log("STEP 7: Creating Razorpay order");

      const razorpayResponse = await createRazarpayOrder({
        amount: grandTotal,
        currency: "INR"
      });

      // console.log("STEP 8: Razorpay API response", razorpayResponse.data);
      // console.log("Key ID available:", Boolean(RAZORPAY_KEY_ID));
      const options = {
        key: RAZORPAY_KEY_ID,
        amount: razorpayResponse.data.amount,
        currency: razorpayResponse.data.currency,
        order_id: razorpayResponse.data.id,

        name: "MY RETAIL SHOP",
        description: "Order Payment",

         
        handler: async (paymentResponse) => {
          // console.log("STEP 10: Payment handler called", paymentResponse);
          await verifyPyamentHandler(paymentResponse, savedData);
        },

        prefill: {
          name: customerName,
          contact: customerMobile
        },

        theme: {
          color: "#3399cc"
        }
      };

      // console.log("STEP 9: Opening Razorpay Checkout");

      const rzp = new window.Razorpay(options);

      rzp.on("payment.failed", (event) => {
        console.error("Razorpay payment failed:", event.error);
        toast.error("Payment failed");
      });

      rzp.open();

    } else {
      console.error("Unknown payment mode:", paymentMode);
    }

  } catch (error) {
    console.error("PAYMENT ERROR:", error);
    console.error("API ERROR RESPONSE:", error.response?.data);
    toast.error(
      error.response?.data?.message ||
      error.message ||
      "Payment processing failed"
    );

  } finally {
    setIsProcessing(false);
  }
};

  const verifyPyamentHandler = async (response, savedOreder) => {
     console.log("Razorpay Response:", response);
  console.log("Saved Order:", savedOreder);
  console.log("Saved Order ID:", savedOreder?.orderId);
    const paymentData = {
      razorpayOrderId: response.razorpay_order_id,
      razorpayPaymentId: response.razorpay_payment_id,
      razorpaySignature: response.razorpay_signature,
      orderId: savedOreder.orderId,
    };
   
    try {
      const paymentResponse = await verifyPayment(paymentData);
      if(paymentResponse.status === 200){
 toast.success("Payment successful");
setOrderDetails({
  ...savedOreder,
  paymentDetails: {
    razorpayOrderId:response.razorpay_order_id,
    razorpayPaymentId:response.razorpay_payment_id,
    razorpaySignature:response.razorpay_signature,
    orderId: savedOreder.orderId
  },
});
clearAll();
}else{

  toast.error("Payment processing failed");
}
    }catch(error){
      console.error(error);
   toast.error("Payment failed");
    }
};


  return (
    <div className="p-2 h-full overflow-x-auto overflow-y-scroll">
      <div className="cart-summary-details">
        <div className="d-flex justify-content-between ">
          <span className="text-light">Item:</span>
          <span className="text-light">${totalAmount.toFixed(2)}</span>

        </div>
        <div className="d-flex justify-content-between mb-2">
          <span className="text-light">Tax (1%):</span>
          <span className="text-light">${tax.toFixed(2)}</span>
        </div>
        <div className="d-flex justify-content-between mb-4">
          <span className="text-light">Total:</span>
          <span className="text-light">${grandTotal.toFixed(2)}</span>
        </div>
      </div>
      <div className="flex w-[100%] gap-3  justify-center ">
        <div className="gap-3 bg-green-500 flex justify-center rounded p-2 w-[45%]">
          <button className="" onClick={()=>
            completePayment("cash")
          } disabled={isProcessing}>
            {isProcessing ? "processing...":"Cash"}
          </button>
        </div>
        <div className="gap-3 p-2 flex justify-center w-[45%] rounded bg-blue-500">
          <button className="" onClick={()=>
            completePayment("upi")
          } disabled={isProcessing}>
             {isProcessing ? "processing...":"UPI"}
          </button>
        </div>
      </div>
      <div className="w-full flex justify-center items-center">
        <button className="w-[90%]  bg-amber-300 p-2 cursor-pointer text-black flex justify-center items-center rounded m-2" onClick={palceOrder} disabled={isProcessing}>Place Oreder</button>
      </div>
    
    {
  showPopup && OrderDetails && (
    <ReceiptPopup
      orderDetails={{
        ...OrderDetails,
        razorpayOrderId: OrderDetails.paymentDetails?.razorpayOrderId,
        razorpayPaymentId: OrderDetails.paymentDetails?.razorpayPaymentId,
         
      }}
      
      onClose={() => setShowpopup(false)}
      onPrint={handlePrintReceipt}
    />
  )
}
    </div>
  )
}

export default DisplayTotal
