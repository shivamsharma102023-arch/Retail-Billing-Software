import axios from "axios";

const BASE_URL = "https://retail-billing-software-backend.onrender.com/payments";

const getAuthHeaders = () => ({
  Authorization: `Bearer ${localStorage.getItem("jwt")}`,
});

export const createRazarpayOrder = async (data) => {
  return await axios.post(
    `${BASE_URL}/create-order`,
    data,
    {
      headers: getAuthHeaders(),
    }
  );
};

export const verifyPayment = async (paymentData) => {
  return await axios.post(
    `${BASE_URL}/verify`,
    paymentData,
    {
      headers: getAuthHeaders(),
    }
  );
};