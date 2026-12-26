  import axios from "axios";

  const BASE_URL = "https://retail-billing-software-backend.onrender.com/orders";

  const getAuthHeaders = () => ({
    Authorization: `Bearer ${localStorage.getItem("jwt")}`,
  });

  // Get latest orders
  export const latestOrders = async () => {
    const response = await axios.get(`${BASE_URL}/latest`, {
      headers: getAuthHeaders(),
    });

    return response.data;
  };

  // Create order
  export const addOrder = async (order) => {
    const response = await axios.post(BASE_URL, order, {
      headers: getAuthHeaders(),
    });

    return response.data;
  };

  // Delete order
  export const deleteOrder = async (orderId) => {
    const response = await axios.delete(`${BASE_URL}/${orderId}`, {
      headers: getAuthHeaders(),
    });

    return response.data;
  };